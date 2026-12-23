import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

import { resolveEnvironment, expandHome, buildPathEnv } from '../host/environment.js';
import {
  parsePorcelainZ,
  inspectProject,
  changedEtsFiles,
  resolveRequestedFiles,
  extractResultText,
} from '../host/workspace.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');

let failed = 0;
async function test(name, fn) {
  try {
    await fn();
    process.stdout.write(`ok - ${name}\n`);
  } catch (error) {
    failed += 1;
    process.stderr.write(`FAIL - ${name}\n${error?.stack || String(error)}\n`);
  }
}

function tempDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function tempProject() {
  const dir = tempDir('hdev-project-');
  fs.writeFileSync(path.join(dir, 'build-profile.json5'), '{}\n');
  fs.mkdirSync(path.join(dir, 'entry', 'src', 'main', 'ets', 'pages'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'entry', 'src', 'main', 'ets', 'pages', 'Index.ets'), '// Index\n');
  return dir;
}

function git(dir, ...args) {
  return execFileSync('git', args, {
    cwd: dir,
    encoding: 'utf8',
    env: {
      ...process.env,
      GIT_AUTHOR_NAME: 'test',
      GIT_AUTHOR_EMAIL: 'test@example.invalid',
      GIT_COMMITTER_NAME: 'test',
      GIT_COMMITTER_EMAIL: 'test@example.invalid',
    },
  });
}

function sameKeys(a, b) {
  return JSON.stringify(Object.keys(a).sort()) === JSON.stringify(Object.keys(b).sort());
}

await test('manifest, exports, files and package patch are coherent', () => {
  const manifest = JSON.parse(read('package.json'));
  assert.equal(manifest.name, 'dsh-plugin-harmonyos-dev');
  assert.equal(manifest.private, undefined);
  assert.equal(manifest.license, 'MIT');
  assert.equal(manifest.version, '0.2.0');
  assert.equal(manifest.exports['.'], './index.js');
  assert.equal(manifest.exports['./client'], './client.js');
  assert.equal(manifest.dsh.bundle.patch, './cordis.patch.yml');
  assert.equal(manifest.dsh.client.platform, 'web');
  assert.ok(manifest.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-sidebar-right'));
  assert.ok(manifest.dsh.client.inject.includes('@deepseek-ai/dsh-client-connection'));
  assert.ok(manifest.files.includes('host'));
  assert.ok(manifest.files.includes('LICENSE'));
  assert.ok(manifest.files.includes('THIRD_PARTY_NOTICES.md'));
  assert.deepEqual(Array.from(manifest.os), ['darwin']);
  assert.deepEqual(Array.from(manifest.cpu), ['arm64']);
  const patch = read('cordis.patch.yml');
  assert.ok(patch.includes('id: harmonyos-dev-ui'));
  assert.ok(patch.includes('!!js ctx.get(\'harmonyosDev\').paths.codegenieEntry'));
  assert.ok(patch.includes('!!js ctx.get(\'harmonyosDev\').paths.skillDir'));
  assert.ok(!patch.includes('/Users/'), 'patch must not contain a hard-coded home directory');
  assert.ok(!patch.includes('/Applications/'), 'patch must not contain a hard-coded application path');
  const uiEntry = patch.split('\n').find(line => line.trim().startsWith('name:') && line.includes('index.js'));
  assert.ok(uiEntry, 'the UI entry row exists');
  assert.equal(uiEntry.split('name:')[1].trim(), './index.js');
  assert.ok(fs.existsSync(path.join(ROOT, 'LICENSE')));
  assert.ok(fs.existsSync(path.join(ROOT, 'THIRD_PARTY_NOTICES.md')));
});

await test('environment resolution is rooted at the plugin and honours explicit paths', () => {
  const home = tempDir('hdev-home-');
  const app = path.join(home, 'fake-DevEco.app');
  fs.mkdirSync(path.join(app, 'Contents', 'Resources'), { recursive: true });
  fs.writeFileSync(
    path.join(app, 'Contents', 'Resources', 'product-info.json'),
    JSON.stringify({ version: '99.1.2.345' }),
  );
  fs.mkdirSync(path.join(home, '.nvm', 'versions', 'node', 'v20.1.2', 'bin'), { recursive: true });
  const fakeNode = path.join(home, '.nvm', 'versions', 'node', 'v20.1.2', 'bin', 'node');
  fs.writeFileSync(fakeNode, '#!/bin/sh\necho v20.1.2\n');
  fs.chmodSync(fakeNode, 0o755);
  const env = resolveEnvironment({
    root: ROOT,
    config: {},
    home,
    env: { PATH: '', HOME: home },
  });
  assert.equal(env.root, ROOT);
  assert.equal(env.skillDir, path.join(ROOT, 'skills'));
  assert.equal(env.codegenieEntry, path.join(ROOT, 'vendor', 'node_modules', '@deveco-codegenie', 'mcp', 'index.js'));
  assert.equal(env.devEcoPath, '/Applications/DevEco-Studio.app');
  assert.equal(env.nodePath, fakeNode);
  assert.equal(env.nodeVersion, 'v20.1.2');
  assert.ok(env.pathEnv.split(path.delimiter).includes(path.dirname(fakeNode)));
  assert.equal(env.platform, `${process.platform}-${process.arch}`);
  const explicit = resolveEnvironment({
    root: ROOT,
    config: { devEcoPath: app, nodePath: fakeNode },
    home,
    env: { PATH: '' },
  });
  assert.equal(explicit.devEcoPath, app);
  assert.equal(explicit.devEcoVersion, '99.1.2.345');
  assert.equal(explicit.devEcoInstalled, true);
  assert.equal(expandHome('~/x', home), path.join(home, 'x'));
  assert.equal(buildPathEnv(fakeNode, { PATH: '/one:/two' }).split(path.delimiter).slice(-2).join(':'), '/one:/two');
  fs.rmSync(home, { recursive: true, force: true });
});

await test('workspace helpers inspect projects, parse git status and validate files', () => {
  const project = tempProject();
  const info = inspectProject(project);
  assert.equal(info.exists, true);
  assert.equal(info.isDevEcoProject, true);
  assert.equal(info.name, path.basename(project));
  const parsed = parsePorcelainZ(' M a.ets\0?? dir/b.ets\0R  new c.ets\0old c.ets\0');
  assert.deepEqual(parsed, ['a.ets', 'dir/b.ets', 'new c.ets']);

  git(project, 'init', '-q');
  const changed = changedEtsFiles(project);
  assert.equal(changed.error, null);
  assert.ok(changed.files.includes('entry/src/main/ets/pages/Index.ets'));
  fs.writeFileSync(path.join(project, 'note.txt'), 'not arkts\n');
  git(project, 'add', 'note.txt');
  const afterAdd = changedEtsFiles(project);
  assert.ok(!afterAdd.files.includes('note.txt'));

  const requested = resolveRequestedFiles(project, 'entry/src/main/ets/pages/Index.ets ../outside.ets note.txt missing.ets');
  assert.deepEqual(requested.files, [path.join(project, 'entry/src/main/ets/pages/Index.ets')]);
  assert.deepEqual(requested.invalid, ['../outside.ets', 'note.txt', 'missing.ets']);

  assert.equal(
    extractResultText({ isError: false, value: { content: [{ type: 'text', text: 'hello' }] } }),
    'hello',
  );
  assert.equal(
    extractResultText({ isError: false, content: [{ type: 'text', text: 'fallback' }] }),
    'fallback',
  );
  fs.rmSync(project, { recursive: true, force: true });
});

await test('host plugin exposes paths, status, operations, busy/cancel and validation', async () => {
  const { apply } = await import('../index.js');
  const project = tempProject();
  const provided = {};
  const channels = {};
  const calls = [];
  let executeMode = 'success';

  const tools = ['mcp__harmonyos_knowledge__searchDocuments', 'mcp__harmonyos_knowledge__getDocumentsById',
    'mcp__deveco_codegenie__init_project_path', 'mcp__deveco_codegenie__build_project', 'mcp__deveco_codegenie__check_ets_files'];
  const session = { id: 'session-1' };
  const toolsService = {
    getAll: () => tools.map(name => ({ name })),
    get: name => (name.startsWith('mcp__deveco_codegenie__') ? { name } : undefined),
    execute(input) {
      const call = input.calls[0];
      calls.push({ name: call.name, args: JSON.parse(call.arguments) });
      if (executeMode === 'pending') {
        return new Promise(resolve => {
          input.signal.addEventListener('abort', () => {
            resolve({ results: [{ callId: call.id, result: { isError: true, error: { message: 'aborted' }, content: [] } }] });
          }, { once: true });
        });
      }
      return Promise.resolve({
        results: [{ callId: call.id, result: { isError: false, content: [{ type: 'text', text: `${call.name} done` }], value: { content: [{ type: 'text', text: `${call.name} done` }] } } }],
      });
    },
  };
  const ctx = {
    provide(name, value) { provided[name] = value; return () => {}; },
    effect(fn) { return fn(); },
    inject(deps, callback) {
      assert.deepEqual(Array.from(deps), ['connection']);
      callback({
        effect(fn) { return fn(); },
        connection: {
          rpc: {
            handle(channel, handler) { channels[channel] = handler; return () => {}; },
          },
        },
      });
    },
    get(name) {
      if (name === 'sessions') return { get: id => (id === 'session-1' ? session : undefined) };
      if (name === 'workingDirectory') return { get: () => project, defaultDirectory: project };
      if (name === 'skills') return { get: async name => (name === 'harmonyos-dev' ? { name } : undefined) };
      if (name === 'tools') return toolsService;
      return undefined;
    },
  };

  apply(ctx, {});
  assert.ok(provided.harmonyosDev);
  assert.equal(provided.harmonyosDev.paths.root, ROOT);
  assert.equal(provided.harmonyosDev.paths.codegenieEntry, path.join(ROOT, 'vendor', 'node_modules', '@deveco-codegenie', 'mcp', 'index.js'));
  assert.equal(provided.harmonyosDev.paths.skillDir, path.join(ROOT, 'skills'));
  assert.ok(fs.existsSync(provided.harmonyosDev.paths.nodePath));
  assert.ok(channels['/harmonyos-dev']);
  const handler = channels['/harmonyos-dev'];
  const owner = { principal: { kind: 'owner' } };
  const signal = new AbortController().signal;
  const rpc = (endpoint, payload, peer = owner) => handler(endpoint, payload, signal, peer);
  const waitIdle = async () => {
    for (let i = 0; i < 80; i += 1) {
      const status = await rpc('status', { sessionId: 'session-1' });
      if (status.ok && status.value.operation === null) return status.value;
      await new Promise(resolve => setTimeout(resolve, 5));
    }
    throw new Error('operation did not settle');
  };

  const forbidden = await rpc('status', {}, { principal: { kind: 'api' } });
  assert.equal(forbidden.ok, false);
  assert.equal(forbidden.error.code, 'forbidden');

  const status = await rpc('status', { sessionId: 'session-1' });
  assert.equal(status.ok, true);
  assert.equal(status.value.plugin.root, ROOT);
  assert.equal(status.value.project.path, project);
  assert.equal(status.value.project.isDevEcoProject, true);
  assert.equal(status.value.services.knowledge.toolCount, 2);
  assert.equal(status.value.services.codegenie.toolCount, 3);
  assert.equal(status.value.services.skill.available, true);
  assert.equal(status.value.operation, null);
  assert.equal(status.value.last, null);

  const devices = await rpc('devices', {});
  assert.equal(devices.ok, true);
  assert.equal(typeof devices.value.available, 'boolean');
  assert.ok(Array.isArray(devices.value.targets));

  const initStart = await rpc('run', { sessionId: 'session-1', action: 'init', options: {} });
  assert.equal(initStart.ok, true);
  assert.equal(initStart.value.started, true);
  let latest = await waitIdle();
  assert.equal(latest.last.ok, true);
  assert.equal(latest.last.code, 'initialized');
  assert.equal(calls[calls.length - 1].name, 'mcp__deveco_codegenie__init_project_path');
  assert.equal(calls[calls.length - 1].args.project_path, project);

  calls.length = 0;
  const buildStart = await rpc('run', {
    sessionId: 'session-1', action: 'build', options: { module: 'entry@default', buildMode: 'release', clean: true },
  });
  assert.equal(buildStart.ok, true);
  latest = await waitIdle();
  assert.equal(latest.last.ok, true);
  assert.equal(latest.last.code, 'built');
  assert.equal(latest.last.args.build_mode, 'release');
  assert.equal(latest.last.args.clean, true);
  assert.ok(calls.some(call => call.name === 'mcp__deveco_codegenie__build_project' && call.args.module === 'entry@default'));

  calls.length = 0;
  await rpc('run', { sessionId: 'session-1', action: 'check', options: { files: 'entry/src/main/ets/pages/Index.ets' } });
  latest = await waitIdle();
  assert.equal(latest.last.ok, true);
  assert.equal(latest.last.code, 'checked');
  assert.equal(latest.last.files.length, 1);
  assert.ok(calls.some(call => call.name === 'mcp__deveco_codegenie__check_ets_files'));

  calls.length = 0;
  await rpc('run', { sessionId: 'session-1', action: 'check', options: { files: 'missing.ets' } });
  latest = await waitIdle();
  assert.equal(latest.last.ok, false);
  assert.equal(latest.last.code, 'invalidFiles');

  executeMode = 'pending';
  const slowStart = await rpc('run', { sessionId: 'session-1', action: 'build', options: {} });
  assert.equal(slowStart.ok, true);
  const busy = await rpc('run', { sessionId: 'session-1', action: 'check', options: {} });
  assert.equal(busy.ok, false);
  assert.equal(busy.error.code, 'busy');
  const cancelled = await rpc('cancel', { operationId: slowStart.value.operation.id });
  assert.deepEqual(cancelled, { ok: true, value: { cancelled: true, operationId: slowStart.value.operation.id } });
  latest = await waitIdle();
  assert.equal(latest.last.ok, false);
  assert.equal(latest.last.code, 'cancelled');
  executeMode = 'success';

  fs.rmSync(project, { recursive: true, force: true });
});

function createHookRuntime() {
  const Fragment = Symbol('Fragment');
  let idCounter = 0;
  let fiber = null;
  let hookIndex = 0;
  const React = {
    Fragment,
    createElement(type, props, ...children) {
      return { type, props: { ...(props || {}), children: children.flat() } };
    },
    useState(initial) {
      const slot = useSlot('state', () => ({ kind: 'state', value: typeof initial === 'function' ? initial() : initial }));
      return [slot.value, next => {
        const value = typeof next === 'function' ? next(slot.value) : next;
        if (!Object.is(value, slot.value)) {
          slot.value = value;
          fiber.dirty = true;
        }
      }];
    },
    useRef(initial) {
      return useSlot('ref', () => ({ current: initial })).currentHolder;
    },
    useEffect(fn, deps) {
      const slot = useSlot('effect', () => ({ kind: 'effect', fn: null, deps: undefined, pending: null, cleanup: null, hasRun: false }));
      slot.fn = fn;
      slot.pending = deps;
    },
    useId() {
      const slot = useSlot('id', () => ({ kind: 'id', value: `hdev-${++idCounter}` }));
      return slot.value;
    },
  };
  function useSlot(kind, init) {
    assert.ok(fiber, 'hooks need a mounted component');
    const index = hookIndex++;
    if (!(index in fiber.hooks)) {
      if (kind === 'ref') {
        const holder = init();
        fiber.hooks[index] = { kind: 'ref', currentHolder: holder };
        return fiber.hooks[index];
      }
      fiber.hooks[index] = init();
      return fiber.hooks[index];
    }
    const slot = fiber.hooks[index];
    assert.equal(slot.kind, kind, `hook order changed at ${index}`);
    return slot;
  }
  function sameDeps(a, b) {
    return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((value, index) => Object.is(value, b[index]));
  }
  const runtime = {
    React,
    mount(Component, initialProps) {
      fiber = { Component, props: initialProps, hooks: [], dirty: false, tree: null };
      return runtime;
    },
    render() {
      assert.ok(fiber, 'mount first');
      for (let pass = 0; pass < 30; pass += 1) {
        fiber.dirty = false;
        hookIndex = 0;
        fiber.tree = fiber.Component(fiber.props);
        for (const slot of fiber.hooks) {
          if (!slot || slot.kind !== 'effect' || slot.pending === undefined) continue;
          const deps = slot.pending;
          slot.pending = undefined;
          if (!slot.hasRun || !sameDeps(slot.deps, deps)) {
            if (typeof slot.cleanup === 'function') slot.cleanup();
            slot.cleanup = slot.fn();
            slot.deps = deps;
            slot.hasRun = true;
          }
        }
        if (!fiber.dirty) break;
      }
      return fiber.tree;
    },
    async settle(rounds = 8) {
      for (let i = 0; i < rounds; i += 1) {
        this.render();
        await new Promise(resolve => setTimeout(resolve, 0));
      }
      return this.render();
    },
    updateProps(patch) {
      fiber.props = { ...fiber.props, ...patch };
    },
    get tree() {
      return fiber.tree;
    },
  };
  return runtime;
}

function expand(node, React, out = []) {
  if (node === null || node === undefined || typeof node === 'boolean') return out;
  if (Array.isArray(node)) {
    for (const item of node) expand(item, React, out);
    return out;
  }
  if (typeof node === 'string' || typeof node === 'number') {
    out.push(String(node));
    return out;
  }
  if (typeof node !== 'object') return out;
  if (node.type === React.Fragment) {
    expand(node.props?.children, React, out);
    return out;
  }
  if (typeof node.type === 'function') {
    expand(node.type({ ...node.props, children: undefined }), React, out);
    return out;
  }
  out.push(node);
  if (node.props && node.props.children !== undefined) expand(node.props.children, React, out);
  return out;
}

function allText(nodes) {
  return nodes.map(node => (typeof node === 'string' ? node : '')).join('\n');
}

await test('client plugin registers live title + body, localizes copy, and renders status/workbench', async () => {
  const source = read('client.js');
  let definition = null;
  const sandbox = {
    window: { __ModuleLoader__: { load(value) { definition = value; } } },
    document: {
      createElement() { return { setAttribute() {}, remove() {}, style: {}, textContent: '', value: '' }; },
      head: { appendChild() {} },
      body: { appendChild() {} },
    },
    navigator: { clipboard: { writeText: async () => {} } },
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    AbortController,
  };
  sandbox.globalThis = sandbox;
  vm.runInNewContext(source, sandbox, { filename: 'client.js' });
  assert.equal(definition.id, 'dsh-plugin-harmonyos-dev');
  const runtime = createHookRuntime();
  const React = runtime.React;
  const plugin = definition.factory(name => {
    assert.equal(name, 'react');
    return React;
  });
  assert.equal(JSON.stringify(plugin.inject), JSON.stringify(['slots', 'locale', 'sidebarRightTabs', 'connection']));

  let dictionaries = null;
  let tab = null;
  const registrations = {};
  const rpc = (endpoint, payload) => fakeRpc(endpoint, payload);
  const ctx = {
    effect(fn) { return fn(); },
    locale: {
      bind: () => key => dictionaries.zh[key] ?? key,
      register(namespace, value) { dictionaries = value; return () => {}; },
    },
    sidebarRightTabs: { register(value) { tab = value; return () => {}; } },
    slots: {
      inject(owner, callback) { return callback(); },
      register(options, component) { registrations[options.name] = { options, component }; return () => {}; },
    },
    connection: {
      rpc: {
        call(channel, endpoint, payload, signal) {
          assert.equal(channel, '/harmonyos-dev');
          return rpc(endpoint, payload, signal);
        },
      },
    },
  };
  plugin.apply(ctx);
  assert.ok(dictionaries && dictionaries.zh && dictionaries.en);
  assert.ok(sameKeys(dictionaries.zh, dictionaries.en), 'zh/en dictionaries must have the same keys');
  for (const match of source.matchAll(/\bt\('([^']+)'\)/g)) {
    assert.ok(Object.prototype.hasOwnProperty.call(dictionaries.zh, match[1]), `missing zh key ${match[1]}`);
    assert.ok(Object.prototype.hasOwnProperty.call(dictionaries.en, match[1]), `missing en key ${match[1]}`);
  }
  assert.equal(tab.id, 'dsh-plugin-harmonyos-dev/panel');
  assert.equal(tab.kind, 'harmonyos-dev');
  assert.equal(tab.guide.length, 1);
  assert.equal(tab.guide[0].order, 40);
  assert.equal(registrations['sidebar.right.pane.tab'].options.key, tab.id);
  assert.equal(registrations['sidebar.right.pane.tab'].options.locale, 'harmonyosDev');
  assert.equal(registrations['sidebar.right.pane.tab.title'].options.key, tab.id);
  assert.ok(registrations['sidebar.right.pane.tab'].options.inject().rpc);

  const zhT = key => dictionaries.zh[key] ?? key;
  const titleText = allText(expand(registrations['sidebar.right.pane.tab.title'].component({ t: zhT }), React));
  assert.match(titleText, /鸿蒙应用开发/);
  const guide = tab.guide[0];
  assert.match(allText(expand(guide.title(), React)), /鸿蒙应用开发/);
  assert.ok(guide.icon({ size: 20 }));

  const projectPath = '/tmp/ShiGuangJi';
  const calls = [];
  let running = null;
  let last = null;
  function makeStatus() {
    return {
      plugin: { version: '0.2.0', root: '/tmp/plugin', vendorPresent: true, environmentPresent: true },
      environment: {
        platform: 'darwin-arm64',
        devEco: { installed: true, path: '/Applications/DevEco-Studio.app', version: '26.0.1.450' },
        node: { path: '/usr/local/bin/node', version: 'v24.14.1', viaElectron: false },
        hdc: { path: '/usr/local/bin/hdc', available: true },
      },
      project: { path: projectPath, name: 'ShiGuangJi', exists: true, isDirectory: true, isDevEcoProject: true, source: 'session', liveSession: true },
      services: {
        knowledge: { connected: true, toolCount: 2 },
        codegenie: { connected: true, toolCount: 10 },
        skill: { available: true },
      },
      operation: running,
      last,
      now: Date.now(),
      defaults: { buildModule: 'entry@default', buildMode: 'debug', startModule: 'entry' },
    };
  }
  async function fakeRpc(endpoint, payload) {
    calls.push({ endpoint, payload });
    if (endpoint === 'status') return { ok: true, value: makeStatus() };
    if (endpoint === 'devices') return { ok: true, value: { available: true, path: '/usr/local/bin/hdc', targets: ['emulator-5554'], error: null } };
    if (endpoint === 'run') {
      running = { id: 'op-1', action: payload.action, sessionId: payload.sessionId, projectPath, startedAt: Date.now() };
      return { ok: true, value: { started: true, operation: running } };
    }
    if (endpoint === 'cancel') return { ok: true, value: { cancelled: true, operationId: payload.operationId } };
    throw new Error(`unexpected endpoint ${endpoint}`);
  }

  runtime.mount(registrations['sidebar.right.pane.tab'].component, { t: zhT, sessionId: 'session-1', rpc });
  let tree = await runtime.settle();
  let nodes = expand(tree, React);
  let text = allText(nodes);
  assert.match(text, /服务状态/);
  assert.match(text, /鸿蒙开发者知识/);
  assert.match(text, /DevEco CodeGenie/);
  assert.match(text, /当前工程/);
  assert.match(text, /\/tmp\/ShiGuangJi/);
  assert.match(text, /已在|已连接/);
  assert.match(text, /26\.0\.1\.450/);
  assert.ok(calls.some(call => call.endpoint === 'status' && call.payload.sessionId === 'session-1'));
  assert.ok(calls.some(call => call.endpoint === 'devices'));
  const buttons = nodes.filter(node => node && typeof node === 'object' && node.type === 'button');
  const findButton = label => buttons.find(button => allText(expand(button, React)).includes(label));
  assert.ok(findButton('刷新状态'));
  assert.ok(findButton('定位'));
  assert.ok(findButton('检查改动'));
  assert.ok(findButton('构建'));
  assert.ok(findButton('启动'));
  const inputNodes = nodes.filter(node => node && typeof node === 'object' && (node.type === 'input' || node.type === 'select'));
  assert.ok(inputNodes.some(node => node.props?.list === 'hdev-1' || typeof node.props?.list === 'string'));
  assert.ok(allText(nodes).includes('emulator-5554'));

  // Click 检查改动 -> Host run(check) is called and running UI appears.
  calls.length = 0;
  findButton('检查改动').props.onClick();
  tree = await runtime.settle();
  nodes = expand(tree, React);
  text = allText(nodes);
  assert.ok(calls.some(call => call.endpoint === 'run' && call.payload.action === 'check' && call.payload.sessionId === 'session-1'));
  assert.match(text, /正在执行/);
  assert.match(text, /取消操作/);
  // Cancel the running operation and then force a refresh to see the previous result.
  const cancelButton = nodes.filter(node => node && node.type === 'button').find(button => allText(expand(button, React)).includes('取消操作'));
  calls.length = 0;
  cancelButton.props.onClick();
  tree = await runtime.settle();
  assert.ok(calls.some(call => call.endpoint === 'cancel'));
  running = null;
  last = {
    id: 'op-1', action: 'check', ok: true, code: 'checked', message: '已检查 1 个 ArkTS 文件。',
    projectPath, startedAt: Date.now() - 1000, endedAt: Date.now(), durationMs: 1000,
    files: [path.join(projectPath, 'entry/src/main/ets/pages/Index.ets')],
    output: 'No diagnostics.', outputTruncated: false,
  };
  nodes = expand(runtime.tree, React);
  const refreshButton = nodes.filter(node => node && node.type === 'button').find(button => allText(expand(button, React)).includes('刷新状态'));
  refreshButton.props.onClick();
  tree = await runtime.settle();
  nodes = expand(tree, React);
  text = allText(nodes);
  assert.match(text, /最近结果/);
  assert.match(text, /ArkTS 检查完成/);
  assert.match(text, /No diagnostics/);
  assert.match(text, /entry\/src\/main\/ets\/pages\/Index\.ets/);

  // Copy prompt -> clipboard receives the example and feedback resets via timer (not awaited).
  const copied = [];
  sandbox.navigator.clipboard.writeText = async value => { copied.push(value); };
  const prompt = nodes.filter(node => node && node.type === 'button').find(button => (node => node && node.props && typeof node.props['aria-label'] === 'string')(button));
  assert.ok(prompt, 'copy prompt button exists');
  prompt.props.onClick();
  await runtime.settle();
  assert.equal(copied[0], '查一下官方文档里 @ComponentV2 的 @Param 怎么用。');
  assert.match(allText(expand(runtime.tree, React)), /已复制/);
});

await test('README and metadata mention the workbench and current version', () => {
  const zh = JSON.parse(read('locale/zh.json'));
  const en = JSON.parse(read('locale/en.json'));
  assert.match(zh.meta.description, /右侧栏/);
  assert.match(en.meta.description, /right[-\s]sidebar/i);
  const readme = read('README.md');
  assert.match(readme, /右侧栏工作台/);
  assert.match(readme, /0\.2\.0/);
  assert.ok(!readme.includes('/Users/yezi/DevEcoStudioProjects/Shike/ShiGuangJi'));
});

if (failed > 0) {
  process.stderr.write(`${failed} test(s) failed\n`);
  process.exitCode = 1;
} else {
  process.stdout.write('All tests passed.\n');
}
