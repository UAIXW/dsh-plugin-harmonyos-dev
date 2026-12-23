/**
 * Host half of the HarmonyOS development bundle.
 *
 * It owns three things:
 * - a `harmonyosDev` service exposing resolved paths, used by the bundle patch
 *   to configure the skill and MCP rows without hard-coded home directories;
 * - a small project/operation state machine for the right-sidebar workbench;
 * - an authenticated RPC channel (`/harmonyos-dev`) for the Client half.
 *
 * The existing skill and MCP rows remain normal Loader rows. This module does
 * not reimplement them; operations call the live CodeGenie MCP tools through
 * `ctx.tools.execute`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { resolveEnvironment, environmentExistsInPluginRoot, fileExists } from './host/environment.js';
import {
  inspectProject,
  changedEtsFiles,
  resolveRequestedFiles,
  extractResultText,
  clipText,
  listHdcTargets,
} from './host/workspace.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const CHANNEL = '/harmonyos-dev';
const OUTPUT_LIMIT = 24000;
const ACTIONS = new Set(['init', 'check', 'build', 'start']);

function readPluginVersion() {
  try {
    const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
    return typeof manifest.version === 'string' ? manifest.version : '0.0.0';
  } catch {
    return '0.0.0';
  }
}

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function ok(value) {
  return { ok: true, value };
}

function failure(code, message, details = {}) {
  return { ok: false, error: { code, message, details } };
}

class WorkbenchError extends Error {
  constructor(code, message, details = {}) {
    super(message);
    this.name = 'WorkbenchError';
    this.code = code;
    this.details = details;
  }
}

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @param {Record<string, unknown>} [config]
 */
export function apply(ctx, config = {}) {
  const options = isRecord(config) ? config : {};
  const pluginVersion = readPluginVersion();

  let cachedAt = 0;
  let cachedEnvironment = null;
  const currentEnvironment = (force = false) => {
    if (force || cachedEnvironment === null || Date.now() - cachedAt > 30000) {
      cachedEnvironment = resolveEnvironment({ root: ROOT, config: options });
      cachedAt = Date.now();
    }
    return cachedEnvironment;
  };

  // The Loader evaluates `!!js` config expressions while starting the skill
  // and MCP rows. Keep this face synchronous and free of optional services so
  // it is available before those rows activate, in every profile.
  const initialEnvironment = currentEnvironment();
  const paths = {
    root: ROOT,
    skillDir: initialEnvironment.skillDir,
    codegenieEntry: initialEnvironment.codegenieEntry,
    devEcoPath: initialEnvironment.devEcoPath,
    nodePath: initialEnvironment.nodePath,
    pathEnv: initialEnvironment.pathEnv,
  };
  ctx.provide('harmonyosDev', {
    paths,
    resolveEnvironment: () => currentEnvironment(),
  });

  const state = {
    current: null,
    last: null,
    sequence: 0,
  };

  const publicOperation = operation => ({
    id: operation.id,
    action: operation.action,
    sessionId: operation.sessionId,
    projectPath: operation.projectPath,
    startedAt: operation.startedAt,
  });

  const getProject = sessionId => {
    const sessions = ctx.get('sessions');
    const workingDirectory = ctx.get('workingDirectory');
    let projectPath = null;
    let source = 'none';
    let session = null;
    if (typeof sessionId === 'string' && sessionId !== '' && sessions !== undefined) {
      session = sessions.get(sessionId) ?? null;
      if (session !== null && workingDirectory !== undefined) {
        projectPath = workingDirectory.get(session) ?? null;
        if (projectPath !== null) source = 'session';
      }
    }
    if (projectPath === null && workingDirectory !== undefined) {
      projectPath = workingDirectory.defaultDirectory ?? null;
      if (projectPath !== null) source = 'default';
    }
    if (projectPath === null && typeof options.projectPath === 'string' && options.projectPath.trim() !== '') {
      projectPath = options.projectPath.trim();
      source = 'config';
    }
    return { ...inspectProject(projectPath), source, liveSession: session !== null };
  };

  const serviceStatus = async () => {
    const toolsService = ctx.get('tools');
    const tools = toolsService === undefined ? [] : toolsService.getAll();
    const count = prefix => tools.filter(tool => typeof tool?.name === 'string' && tool.name.startsWith(prefix)).length;
    const knowledgeCount = count('mcp__harmonyos_knowledge__');
    const codegenieCount = count('mcp__deveco_codegenie__');
    let skillAvailable = false;
    const skills = ctx.get('skills');
    if (skills !== undefined) {
      try {
        skillAvailable = (await skills.get('harmonyos-dev', {})) !== undefined;
      } catch {
        skillAvailable = false;
      }
    }
    return {
      knowledge: { connected: knowledgeCount > 0, toolCount: knowledgeCount },
      codegenie: { connected: codegenieCount > 0, toolCount: codegenieCount },
      skill: { available: skillAvailable },
    };
  };

  const buildStatus = async (sessionId, refresh = false) => {
    const environment = currentEnvironment(refresh);
    const project = getProject(sessionId);
    const services = await serviceStatus();
    return {
      plugin: {
        version: pluginVersion,
        root: ROOT,
        vendorPresent: fileExists(environment.codegenieEntry),
        environmentPresent: environmentExistsInPluginRoot(environment),
      },
      environment: {
        platform: environment.platform,
        devEco: {
          installed: environment.devEcoInstalled,
          path: environment.devEcoPath,
          version: environment.devEcoVersion,
        },
        node: {
          path: environment.nodePath,
          version: environment.nodeVersion,
          viaElectron: environment.nodeViaElectron,
        },
        hdc: { path: environment.hdcPath ?? null, available: environment.hdcPath !== null },
      },
      project,
      services,
      operation: state.current === null ? null : publicOperation(state.current),
      last: state.last,
      now: Date.now(),
      defaults: {
        buildModule: typeof options.buildModule === 'string' ? options.buildModule : 'entry@default',
        buildMode: options.buildMode === 'release' ? 'release' : 'debug',
        startModule: typeof options.startModule === 'string' ? options.startModule : 'entry',
      },
    };
  };

  const callTool = async (name, args, signal) => {
    if (signal.aborted) throw new WorkbenchError('aborted', '操作已取消。');
    const toolsService = ctx.get('tools');
    if (toolsService === undefined) {
      throw new WorkbenchError('toolMissing', '工具服务尚未就绪，请检查插件状态。', { tool: name });
    }
    const tool = toolsService.get(name);
    if (tool === undefined) {
      throw new WorkbenchError('toolMissing', `工具 ${name} 当前不可用，请检查插件状态。`, { tool: name });
    }
    let batch;
    try {
      batch = await toolsService.execute({
        calls: [{
          type: 'tool-call',
          id: `harmonyos-dev-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name,
          arguments: JSON.stringify(args),
        }],
        signal,
      });
    } catch (error) {
      if (signal.aborted) throw new WorkbenchError('aborted', '操作已取消。');
      throw new WorkbenchError('toolFailed', error instanceof Error ? error.message : String(error), { tool: name });
    }
    const settled = batch.results[0];
    if (settled === undefined) {
      throw new WorkbenchError('toolFailed', `工具 ${name} 没有返回结果。`, { tool: name });
    }
    const result = settled.result;
    const text = extractResultText(result);
    const clipped = clipText(text, OUTPUT_LIMIT);
    if (result.isError) {
      const message = result.error?.message || text || `${name} 执行失败`;
      throw new WorkbenchError('toolFailed', message, {
        tool: name,
        output: clipped.text,
        outputTruncated: clipped.truncated,
      });
    }
    return { text: clipped.text, truncated: clipped.truncated };
  };

  const finish = (operation, okValue, code, message, extra = {}) => {
    const endedAt = Date.now();
    return {
      id: operation.id,
      action: operation.action,
      ok: okValue,
      code,
      message,
      projectPath: operation.projectPath,
      startedAt: operation.startedAt,
      endedAt,
      durationMs: endedAt - operation.startedAt,
      ...extra,
    };
  };

  const executeOperation = async operation => {
    const { signal } = operation.controller;
    const args = isRecord(operation.options) ? operation.options : {};

    try {
      await callTool('mcp__deveco_codegenie__init_project_path', { project_path: operation.projectPath }, signal);
      if (operation.action === 'init') {
        return finish(operation, true, 'initialized', '已定位当前工程。');
      }

      if (operation.action === 'check') {
        let files;
        const requested = args.files;
        if (typeof requested === 'string' ? requested.trim() !== '' : Array.isArray(requested) && requested.length > 0) {
          const resolved = resolveRequestedFiles(operation.projectPath, requested);
          if (resolved.invalid.length > 0) {
            throw new WorkbenchError(
              'invalidFiles',
              `以下文件不是工程内的 .ets 文件：${resolved.invalid.join('、')}`,
              { invalid: resolved.invalid },
            );
          }
          files = resolved.files;
        } else {
          const changed = changedEtsFiles(operation.projectPath);
          if (changed.error !== null) {
            throw new WorkbenchError('gitFailed', `无法列出改动文件：${changed.error}`);
          }
          files = changed.files.map(file => path.join(operation.projectPath, file));
        }
        if (files.length === 0) {
          return finish(operation, true, 'noChanges', '没有待检查的 .ets 改动。可在输入框填写相对文件路径后再试。', {
            files: [],
            output: '',
          });
        }
        const res = await callTool('mcp__deveco_codegenie__check_ets_files', { files }, signal);
        return finish(operation, true, 'checked', `已检查 ${files.length} 个 ArkTS 文件。`, {
          files,
          output: res.text,
          outputTruncated: res.truncated,
        });
      }

      if (operation.action === 'build') {
        const module = String(args.module ?? options.buildModule ?? 'entry@default').trim() || 'entry@default';
        const buildMode = args.buildMode === 'release' ? 'release' : 'debug';
        const toolArgs = { module, build_mode: buildMode };
        if (args.clean === true) toolArgs.clean = true;
        const res = await callTool('mcp__deveco_codegenie__build_project', toolArgs, signal);
        return finish(operation, true, 'built', `构建完成：${module}（${buildMode}）。`, {
          args: toolArgs,
          output: res.text,
          outputTruncated: res.truncated,
        });
      }

      if (operation.action === 'start') {
        const toolArgs = {
          module: String(args.module ?? options.startModule ?? 'entry').trim() || 'entry',
          target: 'default',
        };
        if (typeof args.hvd === 'string' && args.hvd.trim() !== '') toolArgs.hvd = args.hvd.trim();
        if (typeof args.ability === 'string' && args.ability.trim() !== '') toolArgs.ability = args.ability.trim();
        const res = await callTool('mcp__deveco_codegenie__start_app', toolArgs, signal);
        return finish(operation, true, 'started', '应用已启动。', {
          args: toolArgs,
          output: res.text,
          outputTruncated: res.truncated,
        });
      }

      throw new WorkbenchError('badAction', '未知的操作。');
    } catch (error) {
      if (error?.code === 'aborted' || signal.aborted) {
        return finish(operation, false, 'cancelled', '操作已取消。');
      }
      const code = typeof error?.code === 'string' ? error.code : 'operationFailed';
      const details = isRecord(error?.details) ? error.details : {};
      return finish(operation, false, code, error instanceof Error ? error.message : String(error), details);
    }
  };

  const startOperation = payload => {
    if (!isRecord(payload)) throw new WorkbenchError('badRequest', '请求格式不正确。');
    const action = payload.action;
    if (!ACTIONS.has(action)) throw new WorkbenchError('badAction', '未知的操作。');
    if (state.current !== null) {
      throw new WorkbenchError('busy', '已有操作正在进行，请等待完成或先取消。', {
        operationId: state.current.id,
        action: state.current.action,
      });
    }
    const sessionId = typeof payload.sessionId === 'string' && payload.sessionId !== '' ? payload.sessionId : null;
    const project = getProject(sessionId);
    if (!project.exists || !project.isDirectory) {
      throw new WorkbenchError('noProject', '当前会话没有可用的工程目录。');
    }
    if (!project.isDevEcoProject) {
      throw new WorkbenchError('notDevEcoProject', '当前目录不是 DevEco 工程（缺少 build-profile.json5）。', {
        path: project.path,
      });
    }
    const operation = {
      id: `harmonyos-dev-${Date.now()}-${(state.sequence += 1)}`,
      action,
      sessionId,
      projectPath: project.path,
      startedAt: Date.now(),
      options: isRecord(payload.options) ? payload.options : {},
      controller: new AbortController(),
    };
    state.current = operation;
    state.last = null;
    void executeOperation(operation).then(
      result => {
        state.last = result;
      },
      error => {
        state.last = finish(operation, false, 'operationFailed', error instanceof Error ? error.message : String(error));
      },
    ).finally(() => {
      if (state.current === operation) state.current = null;
    });
    return { started: true, operation: publicOperation(operation) };
  };

  const cancelOperation = payload => {
    const current = state.current;
    const requestedId = isRecord(payload) && typeof payload.operationId === 'string' ? payload.operationId : null;
    if (current === null || (requestedId !== null && requestedId !== current.id)) {
      return { cancelled: false };
    }
    current.controller.abort();
    return { cancelled: true, operationId: current.id };
  };

  const handleRpc = async (endpoint, payload, signal, peer) => {
    if (peer !== undefined && peer?.principal?.kind !== 'owner') {
      return failure('forbidden', '只有界面所有者可以调用鸿蒙开发工作台。');
    }
    try {
      switch (endpoint) {
        case 'status': {
          const sessionId = isRecord(payload) && typeof payload.sessionId === 'string' ? payload.sessionId : null;
          return ok(await buildStatus(sessionId, isRecord(payload) && payload.refresh === true));
        }
        case 'run':
          return ok(startOperation(payload));
        case 'cancel':
          return ok(cancelOperation(payload));
        case 'devices': {
          const environment = currentEnvironment();
          return ok(await listHdcTargets(environment.hdcPath));
        }
        default:
          return failure('notFound', `未知的接口：${String(endpoint)}`);
      }
    } catch (error) {
      if (error instanceof WorkbenchError) return failure(error.code, error.message, error.details);
      return failure('internal', error instanceof Error ? error.message : String(error));
    }
  };

  // Wait for both services: rpc.handle needs a WebServer to mount its route,
  // and on a fresh Host boot `connection` can become active first.
  ctx.inject(['connection', 'webServer'], scope => {
    scope.connection.rpc.handle(CHANNEL, handleRpc);
  });

  ctx.effect(() => () => {
    if (state.current !== null) state.current.controller.abort();
  }, 'harmonyos-dev: cancel running workbench operation on unload');
}
