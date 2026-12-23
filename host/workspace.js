/**
 * Project inspection, changed-file discovery and small helpers for reading
 * MCP / tool results. All functions are deterministic and do not use DSH state.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFile, execFileSync } from 'node:child_process';

function isFile(file) {
  try {
    return fs.statSync(file).isFile();
  } catch {
    return false;
  }
}

export function inspectProject(projectPath) {
  if (typeof projectPath !== 'string' || projectPath.trim() === '') {
    return { path: null, name: null, exists: false, isDirectory: false, isDevEcoProject: false };
  }
  const resolved = path.resolve(projectPath);
  let stat = null;
  try {
    stat = fs.statSync(resolved);
  } catch {
    // A stale session can name a removed directory; report it instead of failing.
  }
  const exists = stat !== null;
  const isDirectory = exists && stat.isDirectory();
  return {
    path: resolved,
    name: path.basename(resolved),
    exists,
    isDirectory,
    isDevEcoProject: isDirectory && isFile(path.join(resolved, 'build-profile.json5')),
  };
}

/**
 * Parse `git status --porcelain=v1 -z --untracked-files=all` output.
 * @param {string} output
 * @returns {string[]} repository-relative paths
 */
export function parsePorcelainZ(output) {
  const tokens = String(output ?? '').split('\0');
  const paths = [];
  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (token.length < 4) continue;
    const status = token.slice(0, 2);
    const file = token.slice(3);
    if (file.length > 0) paths.push(file);
    // Rename/copy entries carry the original path in the following token.
    if (status.includes('R') || status.includes('C')) i += 1;
  }
  return paths;
}

export function changedEtsFiles(projectPath) {
  let output;
  try {
    output = execFileSync('git', ['status', '--porcelain=v1', '-z', '--untracked-files=all'], {
      cwd: projectPath,
      encoding: 'utf8',
      timeout: 5000,
      maxBuffer: 8 * 1024 * 1024,
    });
  } catch (error) {
    return { files: [], error: error instanceof Error ? error.message : String(error) };
  }
  const files = [...new Set(parsePorcelainZ(output))]
    .filter(file => file.toLowerCase().endsWith('.ets'))
    .filter(file => isFile(path.join(projectPath, file)))
    .sort();
  return { files, error: null };
}

/**
 * Turn a whitespace-separated list of project-relative paths into absolute
 * .ets files. Paths that escape the project or do not exist are rejected.
 */
export function resolveRequestedFiles(projectPath, input) {
  const root = path.resolve(projectPath);
  const parts = Array.isArray(input) ? input : String(input ?? '').trim().split(/\s+/);
  const files = [];
  const invalid = [];
  for (const raw of parts) {
    const trimmed = String(raw).trim();
    if (trimmed === '') continue;
    const absolute = path.resolve(root, trimmed);
    const relative = path.relative(root, absolute);
    const outside = relative === '' || relative.startsWith('..') || path.isAbsolute(relative);
    if (outside || !absolute.toLowerCase().endsWith('.ets') || !isFile(absolute)) {
      invalid.push(trimmed);
      continue;
    }
    files.push(absolute);
  }
  return { files: [...new Set(files)], invalid };
}

function blocksToText(blocks) {
  if (!Array.isArray(blocks)) return '';
  return blocks
    .map(block => {
      if (block === null || typeof block !== 'object') return '';
      if (block.type === 'text' && typeof block.text === 'string') return block.text;
      if (block.type === 'image') return '[image]';
      if (typeof block.text === 'string') return block.text;
      return '';
    })
    .filter(Boolean)
    .join('\n\n');
}

/**
 * Read the human-readable text out of a ToolExecutionResult. MCP results keep
 * their content blocks in `value.content`; normal tools use `content`.
 */
export function extractResultText(result) {
  if (result === null || typeof result !== 'object') return '';
  let text = blocksToText(result.value?.content);
  if (!text) text = blocksToText(result.content);
  if (!text && result.isError === false && result.value !== undefined) {
    try {
      text = JSON.stringify(result.value, null, 2);
    } catch {
      text = '';
    }
  }
  if (!text && typeof result.error?.message === 'string') text = result.error.message;
  return text;
}

export function clipText(text, limit = 20000) {
  const value = typeof text === 'string' ? text : String(text ?? '');
  if (value.length <= limit) return { text: value, truncated: false };
  return { text: value.slice(0, limit), truncated: true };
}

/**
 * List devices with the DevEco SDK's hdc. A missing device is not an error:
 * hdc prints [Empty] and exits 0.
 */
export function listHdcTargets(hdcPath) {
  return new Promise(resolve => {
    if (typeof hdcPath !== 'string' || hdcPath === '') {
      resolve({ available: false, path: null, targets: [], error: '未找到 hdc 可执行文件。' });
      return;
    }
    execFile(hdcPath, ['list', 'targets'], { timeout: 5000, maxBuffer: 1024 * 1024 }, (error, stdout, stderr) => {
      if (error) {
        resolve({
          available: true,
          path: hdcPath,
          targets: [],
          error: String(stderr || error.message || 'hdc list targets 失败').trim(),
        });
        return;
      }
      const targets = String(stdout)
        .split(/\r?\n/)
        .map(line => line.trim())
        .filter(Boolean)
        .filter(line => !/^\[.*\]$/.test(line))
        .map(line => line.replace(/^\*\s*/, '').split(/\s+/)[0])
        .filter(Boolean);
      resolve({ available: true, path: hdcPath, targets: [...new Set(targets)], error: null });
    });
  });
}
