/**
 * Resolve every machine-specific path the plugin needs from its own location,
 * the user's environment and a few well-known install locations. Nothing here
 * contains a username or a fixed project path.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

export function expandHome(value, home = os.homedir()) {
  if (typeof value !== 'string') return value;
  if (value === '~') return home;
  if (value.startsWith('~/')) return path.join(home, value.slice(2));
  return value;
}

function isFile(file) {
  try {
    return fs.statSync(file).isFile();
  } catch {
    return false;
  }
}

function isExecutable(file) {
  try {
    return fs.statSync(file).isFile() && fs.accessSync(file, fs.constants.X_OK) === undefined;
  } catch {
    return false;
  }
}

function isDirectory(dir) {
  try {
    return fs.statSync(dir).isDirectory();
  } catch {
    return false;
  }
}

function firstDirectory(candidates) {
  for (const candidate of candidates) {
    if (typeof candidate !== 'string' || candidate.trim() === '') continue;
    const resolved = expandHome(candidate.trim());
    if (isDirectory(resolved)) return resolved;
  }
  return null;
}

function readDevEcoVersion(devEcoPath) {
  const productInfo = path.join(devEcoPath, 'Contents', 'Resources', 'product-info.json');
  try {
    const parsed = JSON.parse(fs.readFileSync(productInfo, 'utf8'));
    if (typeof parsed.version === 'string' && parsed.version.length > 0) return parsed.version;
  } catch {
    // An unexpected installation format still gets to use its path.
  }
  return null;
}

function readNodeVersion(nodePath) {
  try {
    const version = execFileSync(nodePath, ['--version'], {
      encoding: 'utf8',
      timeout: 2000,
      env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' },
    }).trim();
    return version.length > 0 ? version : null;
  } catch {
    return null;
  }
}

function compareVersions(a, b) {
  const left = a.replace(/^v/, '').split('.').map(Number);
  const right = b.replace(/^v/, '').split('.').map(Number);
  for (let i = 0; i < 3; i += 1) {
    const l = Number.isFinite(left[i]) ? left[i] : 0;
    const r = Number.isFinite(right[i]) ? right[i] : 0;
    if (l !== r) return l - r;
  }
  return 0;
}

function nodeFromPath(env) {
  const executable = process.platform === 'win32' ? 'node.exe' : 'node';
  for (const directory of String(env.PATH ?? '').split(path.delimiter)) {
    if (!directory) continue;
    const candidate = path.join(directory, executable);
    if (isExecutable(candidate)) return candidate;
  }
  return null;
}

function nodeFromNvm(home) {
  const versions = path.join(home, '.nvm', 'versions', 'node');
  if (!isDirectory(versions)) return null;
  try {
    const ordered = fs.readdirSync(versions).filter(name => /^v\d+/.test(name)).sort(compareVersions).reverse();
    for (const version of ordered) {
      const candidate = path.join(versions, version, 'bin', 'node');
      if (isExecutable(candidate)) return candidate;
    }
  } catch {
    // No readable nvm directory is fine; other candidates still apply.
  }
  return null;
}

export function detectDevEco(config = {}, env = process.env, home = os.homedir()) {
  const configured = config.devEcoPath ?? env.HARMONYOS_DSH_DEVECO_PATH ?? env.DEVECO_PATH ?? null;
  const defaultPath = '/Applications/DevEco-Studio.app';
  const found = firstDirectory([
    configured,
    defaultPath,
    path.join(home, 'Applications', 'DevEco-Studio.app'),
  ]);
  const resolved = found ?? (configured ? expandHome(String(configured)) : defaultPath);
  const installed = found !== null;
  return { path: resolved, installed, version: installed ? readDevEcoVersion(resolved) : null };
}

export function detectNode(config = {}, env = process.env, home = os.homedir()) {
  const configured = config.nodePath ?? env.HARMONYOS_DSH_NODE_PATH ?? null;
  const candidates = [
    configured,
    nodeFromPath(env),
    nodeFromNvm(home),
    '/opt/homebrew/bin/node',
    '/usr/local/bin/node',
    '/usr/bin/node',
  ];
  for (const candidate of candidates) {
    if (typeof candidate !== 'string' || candidate.trim() === '') continue;
    const resolved = expandHome(candidate.trim());
    if (isExecutable(resolved)) {
      return { path: resolved, version: readNodeVersion(resolved), viaElectron: false };
    }
  }
  // The DSH desktop executable can act as Node when ELECTRON_RUN_AS_NODE is set.
  return {
    path: process.execPath,
    version: process.version ?? null,
    viaElectron: true,
  };
}

export function detectHdc(config = {}, env = process.env, devEcoPath = null) {
  const candidates = [
    config.hdcPath ?? env.HARMONYOS_DSH_HDC_PATH ?? null,
    devEcoPath ? path.join(devEcoPath, 'Contents', 'sdk', 'default', 'openharmony', 'toolchains', 'hdc') : null,
    devEcoPath ? path.join(devEcoPath, 'Contents', 'sdk', 'default', 'hms', 'toolchains', 'hdc') : null,
    '/usr/local/bin/hdc',
    '/opt/homebrew/bin/hdc',
  ];
  for (const candidate of candidates) {
    if (typeof candidate !== 'string' || candidate.trim() === '') continue;
    const resolved = expandHome(candidate.trim());
    if (isExecutable(resolved)) return resolved;
  }
  return null;
}

export function buildPathEnv(nodePath, env = process.env) {
  const directories = [
    nodePath ? path.dirname(nodePath) : null,
    ...(nodePath ? [path.join(path.dirname(nodePath), '..', 'lib', 'node_modules', '.bin')] : []),
    '/opt/homebrew/bin',
    '/usr/local/bin',
    '/usr/bin',
    '/bin',
    '/usr/sbin',
    '/sbin',
    ...String(env.PATH ?? '').split(path.delimiter),
  ];
  return [...new Set(directories.filter(Boolean))].join(path.delimiter);
}

/**
 * Resolve the complete environment for one plugin root.
 */
export function resolveEnvironment({ root, config = {}, env = process.env, home = os.homedir() }) {
  const devEco = detectDevEco(config, env, home);
  const node = detectNode(config, env, home);
  const hdcPath = detectHdc(config, env, devEco.path);
  return {
    root,
    skillDir: path.join(root, 'skills'),
    codegenieEntry: path.join(root, 'vendor', 'node_modules', '@deveco-codegenie', 'mcp', 'index.js'),
    devEcoPath: devEco.path,
    devEcoInstalled: devEco.installed,
    devEcoVersion: devEco.version,
    nodePath: node.path,
    nodeVersion: node.version,
    nodeViaElectron: node.viaElectron,
    hdcPath,
    pathEnv: buildPathEnv(node.path, env),
    platform: `${process.platform}-${process.arch}`,
  };
}

export function environmentExistsInPluginRoot(environment) {
  return isFile(environment.codegenieEntry) && isDirectory(environment.skillDir);
}

export function fileExists(file) {
  return isFile(file);
}
