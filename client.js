window.__ModuleLoader__.load({
  id: 'dsh-plugin-harmonyos-dev',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const TAB_ID = 'dsh-plugin-harmonyos-dev/panel';
    const TAB_KIND = 'harmonyos-dev';
    const RPC_CHANNEL = '/harmonyos-dev';
    const NS = 'harmonyosDev';

    const zh = {
      'tab.title': '鸿蒙应用开发',
      'tab.subtitle': 'HarmonyOS 开发助手',
      'guide.title': '鸿蒙应用开发',
      'guide.description': '查看服务状态并执行检查、构建与启动',
      'panel.lead': '直接在对话里描述鸿蒙开发需求。需要时，模型会自动调用 harmonyos-dev 技能、官方知识库和本机 DevEco CodeGenie。',
      'panel.examples': '试试这样说',
      'panel.examplesHint': '点击示例即可复制，再粘贴到对话框。',
      'example.docs': '查一下官方文档里 @ComponentV2 的 @Param 怎么用。',
      'example.build': '检查我改过的 ArkTS 文件，并构建 entry 模块。',
      'example.ui': '在模拟器上启动应用，验证首页能进入设置页。',
      'panel.copy': '复制',
      'panel.copied': '已复制',
      'panel.copyFailed': '当前无法访问剪贴板，请手动选中示例文字复制。',
      'panel.footnote': '知识检索会把查询发送到华为云服务；CodeGenie 使用本机 DevEco Studio。首次检查或构建前，模型会先定位当前工程路径。',
      'workbench.refresh': '刷新状态',
      'workbench.refreshing': '刷新中…',
      'workbench.services': '服务状态',
      'workbench.knowledge': '鸿蒙开发者知识',
      'workbench.codegenie': 'DevEco CodeGenie',
      'workbench.skill': 'harmonyos-dev 技能',
      'workbench.connected': '已连接',
      'workbench.disconnected': '未连接',
      'workbench.available': '已加载',
      'workbench.unavailable': '未加载',
      'workbench.toolsLabel': '工具数',
      'workbench.pluginVersion': '插件',
      'workbench.project': '当前工程',
      'workbench.projectMissing': '未找到可用的工程目录',
      'workbench.projectSource.session': '来自当前会话',
      'workbench.projectSource.default': '默认工作目录',
      'workbench.projectSource.config': '来自插件配置',
      'workbench.projectSource.none': '没有会话目录',
      'workbench.environment': '运行环境',
      'workbench.devEco': 'DevEco Studio',
      'workbench.node': 'Node.js',
      'workbench.notInstalled': '未安装',
      'workbench.notDetected': '未检测到',
      'workbench.actions': '快捷操作',
      'workbench.actionsHint': '在右栏直接执行，结果显示在下方。',
      'workbench.initTitle': '定位工程',
      'workbench.initBody': '让 CodeGenie 指向当前会话的工程目录。',
      'workbench.initButton': '定位',
      'workbench.checkTitle': '检查 ArkTS',
      'workbench.checkBody': '默认检查 Git 改动的 .ets 文件；也可指定相对路径。',
      'workbench.checkFilesLabel': '要检查的文件（可选）',
      'workbench.checkPlaceholder': '如 entry/src/main/ets/pages/Index.ets，空格分隔',
      'workbench.checkButton': '检查改动',
      'workbench.buildTitle': '构建工程',
      'workbench.buildBody': '调用 CodeGenie 的 build_project 构建 HAP/HSP/HAR。',
      'workbench.moduleLabel': '模块',
      'workbench.modeLabel': '模式',
      'workbench.cleanLabel': '清理后构建',
      'workbench.buildButton': '构建',
      'workbench.startTitle': '启动应用',
      'workbench.startBody': '在已连接的设备或模拟器上安装并启动应用。',
      'workbench.deviceLabel': '设备',
      'workbench.devicePlaceholder': '留空则由工具选择设备',
      'workbench.deviceRefresh': '刷新设备',
      'workbench.deviceNone': '未发现已连接设备',
      'workbench.deviceUnavailable': '无法读取设备列表（hdc 不可用）',
      'workbench.deviceLoading': '正在读取设备…',
      'workbench.abilityLabel': 'Ability（可选）',
      'workbench.abilityPlaceholder': '默认入口 Ability',
      'workbench.startButton': '启动',
      'workbench.operation': '当前操作',
      'workbench.running': '正在执行…',
      'workbench.cancel': '取消操作',
      'workbench.lastResult': '最近结果',
      'workbench.output': '查看工具输出',
      'workbench.outputTruncated': '输出过长，已截断。',
      'workbench.success': '成功',
      'workbench.failed': '失败',
      'workbench.cancelled': '已取消',
      'workbench.filesLabel': '文件',
      'workbench.loading': '正在读取状态…',
      'workbench.retry': '重试',
      'workbench.msgs.initialized': '已定位当前工程。',
      'workbench.msgs.noChanges': '没有待检查的 .ets 改动。可在输入框填写相对路径后再试。',
      'workbench.msgs.checked': 'ArkTS 检查完成。',
      'workbench.msgs.built': '构建完成。',
      'workbench.msgs.started': '应用已启动。',
      'workbench.msgs.cancelled': '操作已取消。',
      'workbench.errors.busy': '已有操作正在进行，请先等待或取消。',
      'workbench.errors.noProject': '当前会话没有可用的工程目录。',
      'workbench.errors.notDevEcoProject': '当前目录不是 DevEco 工程（缺少 build-profile.json5）。',
      'workbench.errors.toolMissing': '对应工具尚未就绪，请检查上方服务状态。',
      'workbench.errors.invalidFiles': '文件路径无效：只能填工程内存在的 .ets 相对路径。',
      'workbench.errors.gitFailed': '无法列出 Git 改动文件。',
      'workbench.errors.toolFailed': '工具执行失败。',
      'workbench.errors.badAction': '未知的操作。',
      'workbench.errors.badRequest': '请求格式不正确。',
      'workbench.errors.forbidden': '当前身份无法调用工作台接口。',
      'workbench.errors.notFound': '工作台接口不存在。',
      'workbench.errors.connection': '无法连接 Host 工作台接口，请稍后重试或重新加载插件。',
      'workbench.errors.generic': '操作失败。',
      'workbench.errors.internal': '工作台内部错误。',
    };

    const en = {
      'tab.title': 'HarmonyOS development',
      'tab.subtitle': 'HarmonyOS development assistant',
      'guide.title': 'HarmonyOS development',
      'guide.description': 'Check service status and run checks, builds and launches',
      'panel.lead': 'Describe your HarmonyOS task in chat. When needed, the model uses the harmonyos-dev skill, the official knowledge base, and local DevEco CodeGenie.',
      'panel.examples': 'Try saying',
      'panel.examplesHint': 'Click a prompt to copy it, then paste it into the chat.',
      'example.docs': 'Look up how to use @Param with @ComponentV2 in the official docs.',
      'example.build': 'Check the ArkTS files I changed and build the entry module.',
      'example.ui': 'Launch the app in the emulator and verify that Home can open Settings.',
      'panel.copy': 'Copy',
      'panel.copied': 'Copied',
      'panel.copyFailed': 'Clipboard access is unavailable. Select the prompt text and copy it manually.',
      'panel.footnote': "Knowledge searches go to Huawei's cloud service; CodeGenie uses the local DevEco Studio. The model locates the current project path before checking or building.",
      'workbench.refresh': 'Refresh status',
      'workbench.refreshing': 'Refreshing…',
      'workbench.services': 'Service status',
      'workbench.knowledge': 'HarmonyOS developer knowledge',
      'workbench.codegenie': 'DevEco CodeGenie',
      'workbench.skill': 'harmonyos-dev skill',
      'workbench.connected': 'Connected',
      'workbench.disconnected': 'Disconnected',
      'workbench.available': 'Loaded',
      'workbench.unavailable': 'Not loaded',
      'workbench.toolsLabel': 'Tools',
      'workbench.pluginVersion': 'Plugin',
      'workbench.project': 'Current project',
      'workbench.projectMissing': 'No usable project directory found',
      'workbench.projectSource.session': 'From the current session',
      'workbench.projectSource.default': 'Default working directory',
      'workbench.projectSource.config': 'From plugin configuration',
      'workbench.projectSource.none': 'No session directory',
      'workbench.environment': 'Runtime',
      'workbench.devEco': 'DevEco Studio',
      'workbench.node': 'Node.js',
      'workbench.notInstalled': 'Not installed',
      'workbench.notDetected': 'Not detected',
      'workbench.actions': 'Quick actions',
      'workbench.actionsHint': 'Run directly from the sidebar; results appear below.',
      'workbench.initTitle': 'Locate project',
      'workbench.initBody': 'Point CodeGenie at the current session project directory.',
      'workbench.initButton': 'Locate',
      'workbench.checkTitle': 'Check ArkTS',
      'workbench.checkBody': 'Checks changed .ets files from Git by default; you can also name files.',
      'workbench.checkFilesLabel': 'Files to check (optional)',
      'workbench.checkPlaceholder': 'e.g. entry/src/main/ets/pages/Index.ets, space-separated',
      'workbench.checkButton': 'Check changes',
      'workbench.buildTitle': 'Build project',
      'workbench.buildBody': 'Builds HAP/HSP/HAR with CodeGenie build_project.',
      'workbench.moduleLabel': 'Module',
      'workbench.modeLabel': 'Mode',
      'workbench.cleanLabel': 'Clean before build',
      'workbench.buildButton': 'Build',
      'workbench.startTitle': 'Launch app',
      'workbench.startBody': 'Install and launch on a connected device or emulator.',
      'workbench.deviceLabel': 'Device',
      'workbench.devicePlaceholder': 'Leave empty to let the tool choose',
      'workbench.deviceRefresh': 'Refresh devices',
      'workbench.deviceNone': 'No connected device found',
      'workbench.deviceUnavailable': 'Cannot read devices (hdc unavailable)',
      'workbench.deviceLoading': 'Reading devices…',
      'workbench.abilityLabel': 'Ability (optional)',
      'workbench.abilityPlaceholder': 'Default entry ability',
      'workbench.startButton': 'Launch',
      'workbench.operation': 'Current operation',
      'workbench.running': 'Running…',
      'workbench.cancel': 'Cancel operation',
      'workbench.lastResult': 'Latest result',
      'workbench.output': 'Show tool output',
      'workbench.outputTruncated': 'Output was truncated.',
      'workbench.success': 'Success',
      'workbench.failed': 'Failed',
      'workbench.cancelled': 'Cancelled',
      'workbench.filesLabel': 'Files',
      'workbench.loading': 'Reading status…',
      'workbench.retry': 'Retry',
      'workbench.msgs.initialized': 'Project located.',
      'workbench.msgs.noChanges': 'No changed .ets files to check. Enter relative file paths above and try again.',
      'workbench.msgs.checked': 'ArkTS check finished.',
      'workbench.msgs.built': 'Build finished.',
      'workbench.msgs.started': 'App launched.',
      'workbench.msgs.cancelled': 'Operation cancelled.',
      'workbench.errors.busy': 'Another operation is already running. Wait for it or cancel it first.',
      'workbench.errors.noProject': 'This session has no usable project directory.',
      'workbench.errors.notDevEcoProject': 'This directory is not a DevEco project (build-profile.json5 is missing).',
      'workbench.errors.toolMissing': 'The matching tool is not ready yet. Check the service status above.',
      'workbench.errors.invalidFiles': 'Invalid file path. Enter existing .ets files relative to the project.',
      'workbench.errors.gitFailed': 'Could not list changed Git files.',
      'workbench.errors.toolFailed': 'The tool failed.',
      'workbench.errors.badAction': 'Unknown action.',
      'workbench.errors.badRequest': 'Invalid request.',
      'workbench.errors.forbidden': 'This identity may not call the workbench.',
      'workbench.errors.notFound': 'Workbench endpoint not found.',
      'workbench.errors.connection': 'Could not reach the Host workbench. Retry or reload the plugin.',
      'workbench.errors.generic': 'The operation failed.',
      'workbench.errors.internal': 'Internal workbench error.',
    };

    const EXAMPLES = [
      { key: 'docs', text: 'example.docs' },
      { key: 'build', text: 'example.build' },
      { key: 'ui', text: 'example.ui' },
    ];

    const KNOWN_ERRORS = new Set([
      'busy', 'noProject', 'notDevEcoProject', 'toolMissing', 'invalidFiles', 'gitFailed',
      'toolFailed', 'badAction', 'badRequest', 'forbidden', 'notFound', 'connection',
      'generic', 'internal', 'operationFailed', 'cancelled',
    ]);

    const STYLES = `
.hdev-root {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
  overflow-y: auto;
  padding: 20px 18px 28px;
  color: var(--dsw-alias-label-primary);
  line-height: 1.6;
}
.hdev-head { display: flex; align-items: center; gap: 10px; }
.hdev-mark {
  flex: 0 0 38px;
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 11px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-brand-primary);
}
.hdev-heading { flex: 1 1 auto; min-width: 0; }
.hdev-title { font-size: 1.15em; font-weight: 600; line-height: 1.35; }
.hdev-subtitle { margin-top: 2px; font-size: 0.82em; line-height: 1.4; color: var(--dsw-alias-label-secondary); }
.hdev-ghost-btn {
  flex: none;
  padding: 4px 8px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 0.8em;
  line-height: 1.5;
  white-space: nowrap;
  cursor: pointer;
}
.hdev-ghost-btn:hover:not(:disabled) { color: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-border-l2); }
.hdev-root .hdev-ghost-btn:disabled,
.hdev-root .hdev-btn:disabled,
.hdev-root .hdev-prompt:disabled { opacity: 0.5; cursor: default; }
.hdev-btn {
  flex: none;
  padding: 5px 11px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 0.86em;
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
  cursor: pointer;
}
.hdev-btn:hover:not(:disabled) { color: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
.hdev-section { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.hdev-section-title { margin: 0; font-size: 0.82em; font-weight: 600; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
.hdev-hint { font-size: 0.82em; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
.hdev-panel-card {
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
  overflow: hidden;
}
.hdev-service { display: flex; align-items: flex-start; gap: 9px; padding: 8px 11px; }
.hdev-service + .hdev-service { border-top: 1px solid var(--dsw-alias-border-l1); }
.hdev-dot {
  flex: none;
  width: 7px;
  height: 7px;
  margin-top: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-state-idle-primary);
}
.hdev-dot-ok { background: var(--dsw-alias-state-success-primary); }
.hdev-service-copy { flex: 1 1 auto; min-width: 0; }
.hdev-service-name { font-weight: 600; line-height: 1.45; }
.hdev-service-meta { font-size: 0.82em; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
.hdev-project {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
}
.hdev-label { font-size: 0.82em; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
.hdev-path {
  display: block;
  font-family: var(--dsw-font-family-code, var(--dsh-font-family-code-default, ui-monospace, SFMono-Regular, Menlo, monospace));
  font-size: 0.86em;
  line-height: 1.5;
  word-break: break-all;
  overflow-wrap: anywhere;
}
.hdev-meta { font-size: 0.8em; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
.hdev-actions { display: flex; flex-direction: column; gap: 8px; }
.hdev-action {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 11px 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
}
.hdev-action-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
.hdev-action-copy { min-width: 0; }
.hdev-action-title { font-weight: 600; line-height: 1.45; }
.hdev-action-body { margin: 2px 0 0; font-size: 0.82em; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
.hdev-fields { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; align-items: end; }
.hdev-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.hdev-field-label { font-size: 0.8em; line-height: 1.4; color: var(--dsw-alias-label-secondary); }
.hdev-input, .hdev-select {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 6px 9px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 8px;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 0.86em;
  line-height: 1.5;
}
.hdev-input::placeholder { color: var(--dsw-alias-label-secondary); opacity: 0.8; }
.hdev-check { display: flex; align-items: center; gap: 6px; font-size: 0.86em; line-height: 1.5; }
.hdev-check input { margin: 0; accent-color: var(--dsw-alias-brand-primary); }
.hdev-running {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
}
.hdev-running-head { display: flex; align-items: center; gap: 8px; font-weight: 600; }
.hdev-spinner {
  flex: none;
  width: 12px;
  height: 12px;
  border: 2px solid var(--dsw-alias-border-l2);
  border-top-color: var(--dsw-alias-brand-primary);
  border-radius: 50%;
  animation: hdev-spin 0.9s linear infinite;
}
.hdev-progress { height: 3px; overflow: hidden; border-radius: 999px; background: var(--dsw-alias-bg-layer-2); }
.hdev-progress-bar { width: 35%; height: 100%; border-radius: inherit; background: var(--dsw-alias-brand-primary); animation: hdev-slide 1.2s ease-in-out infinite; }
@keyframes hdev-spin { to { transform: rotate(360deg); } }
@keyframes hdev-slide { 0% { transform: translateX(-100%); } 100% { transform: translateX(300%); } }
.hdev-result {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
}
.hdev-result-bad { border-color: var(--dsw-alias-state-error-primary); }
.hdev-result-head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.hdev-badge {
  display: inline-flex;
  align-items: center;
  padding: 0 7px;
  border-radius: 999px;
  font-size: 0.78em;
  font-weight: 600;
  line-height: 1.6;
  color: var(--dsw-alias-label-secondary);
  background: var(--dsw-alias-bg-layer-2);
}
.hdev-badge-ok { color: var(--dsw-alias-state-success-primary); }
.hdev-badge-bad { color: var(--dsw-alias-state-error-primary); }
.hdev-result-action { font-size: 0.82em; color: var(--dsw-alias-label-secondary); }
.hdev-result-message { line-height: 1.55; white-space: pre-wrap; word-break: break-word; }
.hdev-result-meta { font-size: 0.78em; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
.hdev-files { display: flex; flex-wrap: wrap; gap: 4px; font-size: 0.78em; color: var(--dsw-alias-label-secondary); }
.hdev-files code {
  padding: 1px 5px;
  border-radius: 5px;
  background: var(--dsw-alias-bg-layer-2);
  font-family: var(--dsw-font-family-code, var(--dsh-font-family-code-default, ui-monospace, SFMono-Regular, Menlo, monospace));
  color: var(--dsw-alias-label-primary);
  overflow-wrap: anywhere;
}
.hdev-details { font-size: 0.82em; }
.hdev-details > summary { cursor: pointer; color: var(--dsw-alias-label-secondary); }
.hdev-output {
  margin: 8px 0 0;
  padding: 9px 10px;
  max-height: 240px;
  overflow: auto;
  background: var(--dsw-alias-bg-base);
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 8px;
  font-family: var(--dsw-font-family-code, var(--dsh-font-family-code-default, ui-monospace, SFMono-Regular, Menlo, monospace));
  font-size: 0.88em;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
}
.hdev-notice {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border: 1px solid var(--dsw-alias-state-error-primary);
  border-radius: 8px;
  color: var(--dsw-alias-state-error-primary);
  font-size: 0.86em;
  line-height: 1.5;
}
.hdev-notice-btn {
  flex: none;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  text-decoration: underline;
  cursor: pointer;
}
.hdev-examples { display: flex; flex-direction: column; gap: 8px; }
.hdev-prompt {
  box-sizing: border-box;
  width: 100%;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  margin: 0;
  padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  line-height: 1.55;
  text-align: left;
  cursor: pointer;
  transition: background-color 120ms ease, border-color 120ms ease;
}
.hdev-prompt:hover:not(:disabled) { background: var(--dsw-alias-bg-layer-2); border-color: var(--dsw-alias-border-l2); }
.hdev-prompt-text { min-width: 0; }
.hdev-prompt-action {
  flex: none;
  margin-top: 2px;
  padding: 0 7px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 999px;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-secondary);
  font-size: 0.78em;
  line-height: 1.6;
  white-space: nowrap;
}
.hdev-ok { color: var(--dsw-alias-state-success-primary); border-color: var(--dsw-alias-state-success-primary); }
.hdev-error { margin: 0; color: var(--dsw-alias-state-error-primary); font-size: 0.86em; line-height: 1.5; }
.hdev-footnote { margin: 0; padding-top: 2px; color: var(--dsw-alias-label-secondary); font-size: 0.82em; line-height: 1.55; }
.hdev-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.hdev-tab-title { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }
.hdev-root :focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
@media (prefers-reduced-motion: reduce) {
  .hdev-spinner, .hdev-progress-bar { animation: none; }
  .hdev-prompt { transition: none; }
}

/* Polished surface layer: a tonal hero, calmer cards, accent pills. */
.hdev-root > * { flex-shrink: 0; }
.hdev-head {
  position: relative;
  overflow: hidden;
  padding: 14px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, var(--dsw-alias-border-l1));
  border-radius: 16px;
  background:
    radial-gradient(120% 160% at 100% 0%, color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent) 0%, transparent 55%),
    linear-gradient(145deg, var(--dsw-alias-bg-layer-1), var(--dsw-alias-bg-layer-2));
  box-shadow: inset 0 1px 0 color-mix(in srgb, white 18%, transparent);
}
.hdev-head > * { position: relative; z-index: 1; }
.hdev-head::after {
  content: '';
  position: absolute;
  top: -34px;
  right: -24px;
  width: 84px;
  height: 84px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent);
  filter: blur(4px);
  opacity: 0.55;
  pointer-events: none;
  z-index: 0;
}
.hdev-mark {
  flex-basis: 42px;
  width: 42px;
  height: 42px;
  border-radius: 13px;
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 26%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, var(--dsw-alias-bg-base));
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, transparent);
  color: var(--dsw-alias-brand-primary);
}
.hdev-title { font-size: 1.22em; font-weight: 680; letter-spacing: -0.01em; }
.hdev-subtitle { margin-top: 3px; font-size: 0.8em; letter-spacing: 0.01em; }
.hdev-ghost-btn {
  padding: 5px 10px;
  border-radius: 999px;
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, var(--dsw-alias-border-l1));
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 55%, transparent);
  color: var(--dsw-alias-label-primary);
  font-size: 0.78em;
  font-weight: 600;
  transition: color 120ms ease, border-color 120ms ease, background-color 120ms ease;
}
.hdev-ghost-btn:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-bg-base));
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 48%, var(--dsw-alias-border-l1));
  color: var(--dsw-alias-brand-primary);
}
.hdev-section { gap: 9px; }
.hdev-section-title {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  align-self: flex-start;
  font-size: 0.79em;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--dsw-alias-label-secondary);
}
.hdev-section-title::before {
  content: '';
  flex: none;
  width: 3px;
  height: 12px;
  border-radius: 999px;
  background: linear-gradient(180deg, var(--dsw-alias-brand-primary), color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, transparent));
}
.hdev-hint { font-size: 0.79em; }
.hdev-panel-card, .hdev-project, .hdev-action, .hdev-running, .hdev-result, .hdev-prompt {
  border-radius: 14px;
  border-color: color-mix(in srgb, var(--dsw-alias-border-l1) 85%, var(--dsw-alias-brand-primary) 15%);
}
.hdev-panel-card {
  background: linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 4%, var(--dsw-alias-bg-layer-1)), var(--dsw-alias-bg-layer-1));
  box-shadow: inset 0 1px 0 color-mix(in srgb, white 10%, transparent);
}
.hdev-service { align-items: flex-start; gap: 11px; padding: 10px 12px; }
.hdev-service + .hdev-service { border-top-color: color-mix(in srgb, var(--dsw-alias-border-l1) 70%, transparent); }
.hdev-dot {
  width: 8px;
  height: 8px;
  margin-top: 6px;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-idle-primary) 16%, transparent);
}
.hdev-dot-ok { box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-success-primary) 18%, transparent); }
.hdev-service-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.hdev-service-name { min-width: 0; font-weight: 620; line-height: 1.45; }
.hdev-service-meta { margin-top: 1px; font-size: 0.78em; }
.hdev-status-pill {
  flex: none;
  display: inline-flex;
  align-items: center;
  padding: 1px 8px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  font-size: 0.72em;
  font-weight: 600;
  line-height: 1.6;
  white-space: nowrap;
}
.hdev-status-pill-ok {
  border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 32%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 8%, transparent);
  color: var(--dsw-alias-state-success-primary);
}
.hdev-project {
  padding: 12px 13px;
  border-left: 3px solid var(--dsw-alias-brand-primary);
  background: linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, var(--dsw-alias-bg-layer-1)), var(--dsw-alias-bg-layer-1) 55%);
  box-shadow: inset 0 1px 0 color-mix(in srgb, white 9%, transparent);
}
.hdev-label { font-size: 0.79em; font-weight: 650; letter-spacing: 0.04em; text-transform: uppercase; }
.hdev-path { margin-top: 1px; font-size: 0.86em; line-height: 1.55; }
.hdev-meta { font-variant-numeric: tabular-nums; font-size: 0.78em; line-height: 1.6; }
.hdev-action {
  gap: 9px;
  padding: 13px;
  background: linear-gradient(180deg, var(--dsw-alias-bg-layer-1), color-mix(in srgb, var(--dsw-alias-bg-layer-1) 94%, var(--dsw-alias-brand-primary)));
  transition: border-color 140ms ease;
}
.hdev-action:hover { border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, var(--dsw-alias-border-l1)); }
.hdev-action-title { font-weight: 650; letter-spacing: -0.005em; }
.hdev-action-body { margin-top: 3px; font-size: 0.79em; line-height: 1.55; }
.hdev-btn {
  padding: 6px 13px;
  border-radius: 999px;
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, var(--dsw-alias-border-l1));
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, var(--dsw-alias-bg-base));
  color: var(--dsw-alias-brand-primary);
  font-size: 0.82em;
  font-weight: 650;
  letter-spacing: 0.01em;
  transition: background-color 120ms ease, border-color 120ms ease, transform 80ms ease;
}
.hdev-btn:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, var(--dsw-alias-bg-base));
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 62%, var(--dsw-alias-border-l1));
  color: var(--dsw-alias-brand-primary);
}
.hdev-btn:active:not(:disabled) { transform: translateY(1px); }
.hdev-field-label { font-size: 0.77em; font-weight: 600; letter-spacing: 0.015em; }
.hdev-input, .hdev-select {
  padding: 7px 10px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 82%, var(--dsw-alias-bg-layer-2));
  transition: border-color 120ms ease, box-shadow 120ms ease;
}
.hdev-input:hover, .hdev-select:hover { border-color: var(--dsw-alias-border-l2); }
.hdev-input:focus, .hdev-select:focus {
  outline: none;
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 64%, var(--dsw-alias-border-l1));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent);
}
.hdev-check { font-size: 0.82em; color: var(--dsw-alias-label-secondary); }
.hdev-running {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, var(--dsw-alias-border-l1));
  background: linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, var(--dsw-alias-bg-layer-1)), var(--dsw-alias-bg-layer-1));
}
.hdev-progress { height: 4px; background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-bg-layer-2)); }
.hdev-progress-bar { background: linear-gradient(90deg, var(--dsw-alias-brand-primary), color-mix(in srgb, var(--dsw-alias-brand-primary) 50%, white)); }
.hdev-result { border-left: 3px solid var(--dsw-alias-border-l2); }
.hdev-result-bad { border-left-color: var(--dsw-alias-state-error-primary); }
.hdev-badge { padding: 1px 8px; font-size: 0.76em; }
.hdev-details > summary { font-weight: 600; }
.hdev-output { border-radius: 10px; background: color-mix(in srgb, var(--dsw-alias-bg-base) 82%, var(--dsw-alias-bg-layer-2)); }
.hdev-notice {
  padding: 10px 12px;
  border-radius: 12px;
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 6%, var(--dsw-alias-bg-base));
}
.hdev-examples { gap: 9px; }
.hdev-prompt {
  padding: 12px 13px;
  background: linear-gradient(135deg, var(--dsw-alias-bg-layer-1), color-mix(in srgb, var(--dsw-alias-bg-layer-1) 91%, var(--dsw-alias-brand-primary)));
  transition: background-color 140ms ease, border-color 140ms ease, transform 100ms ease;
}
.hdev-prompt:hover:not(:disabled) {
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 38%, var(--dsw-alias-border-l1));
  background: linear-gradient(135deg, var(--dsw-alias-bg-layer-2), color-mix(in srgb, var(--dsw-alias-bg-layer-2) 90%, var(--dsw-alias-brand-primary)));
  transform: translateY(-1px);
}
.hdev-prompt-action {
  padding: 1px 9px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 68%, transparent);
  font-weight: 600;
  transition: color 120ms ease, border-color 120ms ease;
}
.hdev-prompt:hover:not(:disabled) .hdev-prompt-action {
  color: var(--dsw-alias-brand-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 38%, var(--dsw-alias-border-l1));
}
.hdev-ok { color: var(--dsw-alias-state-success-primary); border-color: var(--dsw-alias-state-success-primary); }
.hdev-footnote { margin-top: 2px; padding-top: 12px; border-top: 1px solid var(--dsw-alias-border-l1); font-size: 0.78em; }
.hdev-error { padding: 8px 10px; border-radius: 10px; background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, var(--dsw-alias-bg-base)); }
.hdev-root :focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--dsw-alias-bg-base), 0 0 0 4px color-mix(in srgb, var(--dsw-alias-brand-primary) 70%, transparent);
}
@media (prefers-reduced-motion: reduce) {
  .hdev-prompt, .hdev-btn, .hdev-action { transition: none; }
  .hdev-prompt:hover:not(:disabled) { transform: none; }
  .hdev-btn:active:not(:disabled) { transform: none; }
}

/* Compact type scale: the sidebar is a dense tool surface, not a landing page. */
.hdev-root { flex: 1 1 auto; min-height: 0; height: auto; overflow: hidden; gap: 0; padding: 0; font-size: 0.84em; line-height: 1.5; }
.hdev-root > .hdev-head { flex: none; margin: 14px 14px 0; gap: 9px; padding: 12px; border-radius: 14px; }
.hdev-scroll {
  box-sizing: border-box;
  flex: 1 1 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
  overflow-y: auto;
  padding: 12px 14px 24px;
}
.hdev-root > .hdev-scroll { flex: 1 1 0; }
.hdev-scroll > * { flex-shrink: 0; }
/* The hosting pane is an auto scroller. While this workbench owns a pane,
   let .hdev-scroll be its only scroll surface and clip any unrelated overflow
   the pane might otherwise turn into a second scrollbar. */
[data-dockkit-pane-body]:has(.hdev-root),
[data-dockkit-float] > div:has(.hdev-root) { overflow: hidden; }
.hdev-mark { flex-basis: 38px; width: 38px; height: 38px; border-radius: 11px; box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, transparent); }
.hdev-title { font-size: 1.12em; }
.hdev-subtitle { margin-top: 2px; font-size: 0.78em; }
.hdev-ghost-btn { padding: 4px 9px; font-size: 0.76em; }
.hdev-root .hdev-section { gap: 7px; }
.hdev-section-title { font-size: 0.8em; letter-spacing: 0.04em; }
.hdev-hint { font-size: 0.8em; }
.hdev-panel-card { border-radius: 12px; }
.hdev-service { gap: 10px; padding: 9px 11px; }
.hdev-service-name { line-height: 1.4; }
.hdev-service-meta { font-size: 0.8em; }
.hdev-status-pill { padding: 0 7px; font-size: 0.74em; }
.hdev-project { padding: 10px 12px; border-radius: 12px; }
.hdev-label { font-size: 0.8em; }
.hdev-path { font-size: 0.84em; line-height: 1.5; }
.hdev-meta { font-size: 0.8em; line-height: 1.5; }
.hdev-action { gap: 8px; padding: 11px 12px; border-radius: 12px; }
.hdev-action-title { font-size: 0.97em; }
.hdev-action-body { font-size: 0.8em; line-height: 1.5; }
.hdev-btn { padding: 5px 11px; font-size: 0.8em; }
.hdev-field-label { font-size: 0.8em; }
.hdev-input, .hdev-select { padding: 6px 9px; font-size: 0.84em; }
.hdev-check { font-size: 0.82em; }
.hdev-prompt { padding: 10px 11px; border-radius: 12px; font-size: 0.96em; }
.hdev-prompt-action { padding: 0 8px; font-size: 0.76em; }
.hdev-result, .hdev-running { padding: 10px 11px; border-radius: 12px; }
.hdev-result-message { line-height: 1.5; }
.hdev-footnote { font-size: 0.8em; }
`;

    /** The plugin's own mark, redrawn in the host's inherited color. */
    function HarmonyGlyph(props) {
      const size = props && props.size ? props.size : 24;
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 36 36',
          fill: 'none',
          'aria-hidden': true,
          focusable: 'false',
          style: { display: 'block' },
        },
        h('rect', {
          x: 10, y: 3.5, width: 16, height: 29, rx: 4.5,
          fill: 'none', stroke: 'currentColor', strokeWidth: 2.2,
        }),
        h('path', {
          d: 'M15.2 14.2 12.6 16.8l2.6 2.6M20.8 14.2l2.6 2.6-2.6 2.6M19 13.4l-2 7',
          fill: 'none', stroke: 'currentColor', strokeWidth: 2,
          strokeLinecap: 'round', strokeLinejoin: 'round',
        }),
        h('rect', { x: 15, y: 27.2, width: 6, height: 1.8, rx: 0.9, fill: 'currentColor' }),
      );
    }

    function fallbackCopy(text) {
      try {
        const previous = document.activeElement;
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-1000px';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        const ok = typeof document.execCommand === 'function' && document.execCommand('copy');
        area.remove();
        if (previous && typeof previous.focus === 'function') previous.focus();
        return Boolean(ok);
      } catch {
        return false;
      }
    }

    function hasOwn(object, key) {
      return object !== null && typeof object === 'object' && Object.prototype.hasOwnProperty.call(object, key);
    }

    function actionLabel(action, t) {
      const key = `workbench.${action}Title`;
      return hasOwn(zh, key) ? t(key) : String(action);
    }

    function formatDuration(ms) {
      if (typeof ms !== 'number' || !Number.isFinite(ms) || ms < 0) return '';
      return ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(1)} s`;
    }

    function formatTime(timestamp) {
      if (typeof timestamp !== 'number') return '';
      try {
        return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      } catch {
        return '';
      }
    }

    function relativeFile(file, projectPath) {
      if (typeof file !== 'string') return '';
      if (typeof projectPath === 'string' && projectPath.length > 1 && file.startsWith(projectPath + '/')) {
        return file.slice(projectPath.length + 1);
      }
      return file;
    }

    function describeError(error, t) {
      const code = error && typeof error.code === 'string' ? error.code : 'connection';
      const key = `workbench.errors.${code}`;
      const base = hasOwn(en, key) && KNOWN_ERRORS.has(code) ? t(key) : t('workbench.errors.generic');
      const detail = error && typeof error.message === 'string' ? error.message : '';
      if (['toolFailed', 'gitFailed', 'operationFailed', 'internal', 'generic'].includes(code) && detail) {
        return `${base} ${detail}`;
      }
      return base;
    }

    function describeResult(last, t) {
      switch (last.code) {
        case 'initialized': return t('workbench.msgs.initialized');
        case 'noChanges': return t('workbench.msgs.noChanges');
        case 'checked': {
          const count = Array.isArray(last.files) ? last.files.length : 0;
          return `${t('workbench.msgs.checked')} (${count})`;
        }
        case 'built': {
          const module = last.args && last.args.module ? ` ${last.args.module}` : '';
          return `${t('workbench.msgs.built')}${module}`;
        }
        case 'started': return t('workbench.msgs.started');
        case 'cancelled': return t('workbench.msgs.cancelled');
        default: return describeError({ code: last.code, message: last.message }, t);
      }
    }

    function ServiceRow(props) {
      return h(
        'div',
        { className: 'hdev-service' },
        h('span', { className: props.ok ? 'hdev-dot hdev-dot-ok' : 'hdev-dot', 'aria-hidden': true }),
        h(
          'div',
          { className: 'hdev-service-copy' },
          h(
            'div',
            { className: 'hdev-service-head' },
            h('div', { className: 'hdev-service-name' }, props.label),
            h(
              'span',
              { className: props.ok ? 'hdev-status-pill hdev-status-pill-ok' : 'hdev-status-pill' },
              props.status,
            ),
          ),
          props.detail ? h('div', { className: 'hdev-service-meta' }, props.detail) : null,
        ),
      );
    }

    /** Live title: the chip follows the active locale instead of a captured string. */
    function HarmonyTitle(props) {
      return h(
        'span',
        { className: 'hdev-tab-title' },
        h(HarmonyGlyph, { size: 15 }),
        h('span', null, props.t('tab.title')),
      );
    }

    /**
     * Right-sidebar workbench. All state comes from the Host RPC channel; the
     * only purely local state is form input, copy feedback and device polling.
     */
    function HarmonyPanel(props) {
      const t = props.t;
      const sessionId = props.sessionId;
      const rpc = props.rpc;
      const rpcRef = React.useRef(rpc);
      rpcRef.current = rpc;
      const alive = React.useRef(true);
      const copyTimer = React.useRef(null);
      const defaultsApplied = React.useRef(false);
      const deviceListId = React.useId ? React.useId() : 'hdev-device-options';

      const [status, setStatus] = React.useState(null);
      const [loadError, setLoadError] = React.useState(null);
      const [actionError, setActionError] = React.useState(null);
      const [startingAction, setStartingAction] = React.useState(null);
      const [copyFeedback, setCopyFeedback] = React.useState(null);
      const [devices, setDevices] = React.useState(null);
      const [devicesLoading, setDevicesLoading] = React.useState(false);
      const [refreshing, setRefreshing] = React.useState(false);
      const [reload, setReload] = React.useState({ key: 0, refresh: false });
      const [form, setForm] = React.useState({
        checkFiles: '',
        buildModule: 'entry@default',
        buildMode: 'debug',
        clean: false,
        startModule: 'entry',
        hvd: '',
        ability: '',
      });

      React.useEffect(() => {
        return () => {
          alive.current = false;
          if (copyTimer.current !== null) clearTimeout(copyTimer.current);
        };
      }, []);

      React.useEffect(() => {
        defaultsApplied.current = false;
        setStatus(null);
        setLoadError(null);
        setActionError(null);
        setDevices(null);
      }, [sessionId]);

      async function rpcCall(endpoint, payload, signal) {
        let result;
        try {
          result = await rpcRef.current(endpoint, payload, signal);
        } catch (error) {
          const wrapped = new Error(error instanceof Error ? error.message : String(error));
          wrapped.code = 'connection';
          throw wrapped;
        }
        if (!result || typeof result !== 'object') {
          const wrapped = new Error('Invalid RPC response');
          wrapped.code = 'connection';
          throw wrapped;
        }
        if (!result.ok) {
          const wrapped = new Error(result.error && result.error.message ? result.error.message : 'Request failed');
          wrapped.code = result.error && result.error.code ? result.error.code : 'generic';
          wrapped.details = result.error && result.error.details ? result.error.details : {};
          throw wrapped;
        }
        return result.value;
      }

      React.useEffect(() => {
        const controller = new AbortController();
        let cancelled = false;
        setRefreshing(true);
        rpcCall('status', { sessionId, refresh: reload.refresh }, controller.signal).then(
          value => {
            if (cancelled || !alive.current) return;
            setStatus(value);
            setLoadError(null);
            if (!defaultsApplied.current && value && value.defaults) {
              defaultsApplied.current = true;
              setForm(prev => ({
                ...prev,
                buildModule: value.defaults.buildModule || prev.buildModule,
                buildMode: value.defaults.buildMode === 'release' ? 'release' : 'debug',
                startModule: value.defaults.startModule || prev.startModule,
              }));
            }
          },
          error => {
            if (cancelled || !alive.current) return;
            if (error && error.code === 'aborted') return;
            setLoadError(error);
          },
        ).finally(() => {
          if (!cancelled && alive.current) setRefreshing(false);
        });
        return () => {
          cancelled = true;
          controller.abort();
        };
      }, [sessionId, reload.key]);

      const runningId = status && status.operation ? status.operation.id : null;
      React.useEffect(() => {
        if (!runningId) return undefined;
        let cancelled = false;
        const timer = setInterval(() => {
          rpcCall('status', { sessionId }).then(
            value => {
              if (cancelled || !alive.current) return;
              setStatus(value);
              setLoadError(null);
            },
            error => {
              if (cancelled || !alive.current) return;
              if (error && error.code === 'aborted') return;
              setLoadError(error);
            },
          );
        }, 1200);
        return () => {
          cancelled = true;
          clearInterval(timer);
        };
      }, [runningId, sessionId]);

      async function fetchDevices() {
        setDevicesLoading(true);
        try {
          const value = await rpcCall('devices', {});
          if (alive.current) setDevices(value);
        } catch (error) {
          if (alive.current) setDevices({ available: false, targets: [], error: error && error.message ? error.message : '' });
        } finally {
          if (alive.current) setDevicesLoading(false);
        }
      }

      React.useEffect(() => {
        void fetchDevices();
      }, [sessionId]);

      function updateForm(key, value) {
        setForm(prev => ({ ...prev, [key]: value }));
      }

      function requestReload(refresh) {
        setReload(prev => ({ key: prev.key + 1, refresh: Boolean(refresh) }));
      }

      async function startAction(action, options) {
        if (startingAction !== null) return;
        setStartingAction(action);
        setActionError(null);
        try {
          const value = await rpcCall('run', { sessionId, action, options: options || {} });
          if (!alive.current) return;
          setStatus(prev => (prev ? { ...prev, operation: value.operation, last: null } : prev));
          requestReload(false);
        } catch (error) {
          if (alive.current) setActionError(error);
        } finally {
          if (alive.current) setStartingAction(null);
        }
      }

      async function cancelAction() {
        if (!status || !status.operation || startingAction !== null) return;
        setStartingAction('cancel');
        setActionError(null);
        try {
          await rpcCall('cancel', { operationId: status.operation.id });
          requestReload(false);
        } catch (error) {
          if (alive.current) setActionError(error);
        } finally {
          if (alive.current) setStartingAction(null);
        }
      }

      function copyPrompt(key, text) {
        async function attempt() {
          let copied = false;
          try {
            if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
              await navigator.clipboard.writeText(text);
              copied = true;
            }
          } catch {
            copied = false;
          }
          if (!copied) copied = fallbackCopy(text);
          if (!alive.current) return;
          setCopyFeedback({ key, ok: copied });
          if (copyTimer.current !== null) clearTimeout(copyTimer.current);
          copyTimer.current = setTimeout(() => {
            if (alive.current) setCopyFeedback(null);
          }, 1800);
        }
        void attempt();
      }

      const operation = status ? status.operation : null;
      const busy = startingAction !== null || operation !== null;
      const services = status ? status.services : null;
      const project = status ? status.project : null;
      const environment = status ? status.environment : null;
      const last = status ? status.last : null;
      const deviceTargets = devices && Array.isArray(devices.targets) ? devices.targets : [];

      const projectMeta = project
        ? [
            t(`workbench.projectSource.${project.source || 'none'}`),
            project.exists && !project.isDevEcoProject ? t('workbench.errors.notDevEcoProject') : null,
          ].filter(Boolean).join(' · ')
        : '';

      return h(
        'div',
        { className: 'hdev-root' },
        h(
          'header',
          { className: 'hdev-head' },
          h('div', { className: 'hdev-mark' }, h(HarmonyGlyph, { size: 23 })),
          h(
            'div',
            { className: 'hdev-heading' },
            h('div', { className: 'hdev-title' }, t('tab.title')),
            h('div', { className: 'hdev-subtitle' }, t('tab.subtitle')),
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'hdev-ghost-btn',
              disabled: refreshing,
              onClick: () => requestReload(true),
            },
            refreshing ? t('workbench.refreshing') : t('workbench.refresh'),
          ),
        ),

        h(
          'div',
          { className: 'hdev-scroll' },
        loadError
          ? h(
              'div',
              { className: 'hdev-notice', role: 'alert' },
              h('span', null, describeError(loadError, t)),
              h(
                'button',
                { type: 'button', className: 'hdev-notice-btn', onClick: () => requestReload(true) },
                t('workbench.retry'),
              ),
            )
          : null,

        !status && !loadError
          ? h('p', { className: 'hdev-hint', role: 'status' }, t('workbench.loading'))
          : null,

        status
          ? h(
              React.Fragment,
              null,
              h(
                'section',
                { className: 'hdev-section', 'aria-labelledby': 'hdev-services-title' },
                h('h2', { id: 'hdev-services-title', className: 'hdev-section-title' }, t('workbench.services')),
                h(
                  'div',
                  { className: 'hdev-panel-card' },
                  h(ServiceRow, {
                    label: t('workbench.knowledge'),
                    ok: services.knowledge.connected,
                    status: services.knowledge.connected ? t('workbench.connected') : t('workbench.disconnected'),
                    detail: services.knowledge.connected
                      ? `${t('workbench.toolsLabel')} ${services.knowledge.toolCount}`
                      : null,
                  }),
                  h(ServiceRow, {
                    label: t('workbench.codegenie'),
                    ok: services.codegenie.connected,
                    status: services.codegenie.connected ? t('workbench.connected') : t('workbench.disconnected'),
                    detail: services.codegenie.connected
                      ? `${t('workbench.toolsLabel')} ${services.codegenie.toolCount}`
                      : null,
                  }),
                  h(ServiceRow, {
                    label: t('workbench.skill'),
                    ok: services.skill.available,
                    status: services.skill.available ? t('workbench.available') : t('workbench.unavailable'),
                    detail: null,
                  }),
                ),
                h(
                  'div',
                  { className: 'hdev-meta' },
                  `${t('workbench.devEco')} ${environment.devEco.installed ? (environment.devEco.version || environment.devEco.path) : t('workbench.notInstalled')} · ${t('workbench.node')} ${environment.node.version || t('workbench.notDetected')} · ${t('workbench.pluginVersion')} ${status.plugin.version}`,
                ),
              ),

              h(
                'section',
                { className: 'hdev-section', 'aria-labelledby': 'hdev-project-title' },
                h('h2', { id: 'hdev-project-title', className: 'hdev-section-title' }, t('workbench.project')),
                h(
                  'div',
                  { className: 'hdev-project' },
                  h(
                    'code',
                    { className: 'hdev-path', title: project.path || '' },
                    project.path || t('workbench.projectMissing'),
                  ),
                  projectMeta ? h('div', { className: 'hdev-meta' }, projectMeta) : null,
                ),
              ),

              actionError
                ? h('div', { className: 'hdev-notice', role: 'alert' }, h('span', null, describeError(actionError, t)))
                : null,

              h(
                'section',
                { className: 'hdev-section', 'aria-labelledby': 'hdev-actions-title' },
                h(
                  'div',
                  { className: 'hdev-section-head', style: { display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', alignItems: 'baseline' } },
                  h('h2', { id: 'hdev-actions-title', className: 'hdev-section-title' }, t('workbench.actions')),
                  h('span', { className: 'hdev-hint' }, t('workbench.actionsHint')),
                ),
                h(
                  'div',
                  { className: 'hdev-actions' },

                  h(
                    'div',
                    { className: 'hdev-action' },
                    h(
                      'div',
                      { className: 'hdev-action-head' },
                      h(
                        'div',
                        { className: 'hdev-action-copy' },
                        h('div', { className: 'hdev-action-title' }, t('workbench.initTitle')),
                        h('p', { className: 'hdev-action-body' }, t('workbench.initBody')),
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'hdev-btn',
                          disabled: busy,
                          onClick: () => startAction('init', {}),
                        },
                        t('workbench.initButton'),
                      ),
                    ),
                  ),

                  h(
                    'div',
                    { className: 'hdev-action' },
                    h(
                      'div',
                      { className: 'hdev-action-head' },
                      h(
                        'div',
                        { className: 'hdev-action-copy' },
                        h('div', { className: 'hdev-action-title' }, t('workbench.checkTitle')),
                        h('p', { className: 'hdev-action-body' }, t('workbench.checkBody')),
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'hdev-btn',
                          disabled: busy,
                          onClick: () => startAction('check', { files: form.checkFiles }),
                        },
                        t('workbench.checkButton'),
                      ),
                    ),
                    h(
                      'label',
                      { className: 'hdev-field' },
                      h('span', { className: 'hdev-field-label' }, t('workbench.checkFilesLabel')),
                      h('input', {
                        className: 'hdev-input',
                        type: 'text',
                        value: form.checkFiles,
                        placeholder: t('workbench.checkPlaceholder'),
                        onChange: event => updateForm('checkFiles', event.target.value),
                      }),
                    ),
                  ),

                  h(
                    'div',
                    { className: 'hdev-action' },
                    h(
                      'div',
                      { className: 'hdev-action-head' },
                      h(
                        'div',
                        { className: 'hdev-action-copy' },
                        h('div', { className: 'hdev-action-title' }, t('workbench.buildTitle')),
                        h('p', { className: 'hdev-action-body' }, t('workbench.buildBody')),
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'hdev-btn',
                          disabled: busy,
                          onClick: () => startAction('build', {
                            module: form.buildModule,
                            buildMode: form.buildMode,
                            clean: form.clean,
                          }),
                        },
                        t('workbench.buildButton'),
                      ),
                    ),
                    h(
                      'div',
                      { className: 'hdev-fields' },
                      h(
                        'label',
                        { className: 'hdev-field' },
                        h('span', { className: 'hdev-field-label' }, t('workbench.moduleLabel')),
                        h('input', {
                          className: 'hdev-input',
                          type: 'text',
                          value: form.buildModule,
                          onChange: event => updateForm('buildModule', event.target.value),
                        }),
                      ),
                      h(
                        'label',
                        { className: 'hdev-field' },
                        h('span', { className: 'hdev-field-label' }, t('workbench.modeLabel')),
                        h(
                          'select',
                          {
                            className: 'hdev-select',
                            value: form.buildMode,
                            onChange: event => updateForm('buildMode', event.target.value),
                          },
                          h('option', { value: 'debug' }, 'debug'),
                          h('option', { value: 'release' }, 'release'),
                        ),
                      ),
                      h(
                        'label',
                        { className: 'hdev-check', style: { alignSelf: 'center', paddingBottom: '5px' } },
                        h('input', {
                          type: 'checkbox',
                          checked: form.clean,
                          onChange: event => updateForm('clean', event.target.checked),
                        }),
                        h('span', null, t('workbench.cleanLabel')),
                      ),
                    ),
                  ),

                  h(
                    'div',
                    { className: 'hdev-action' },
                    h(
                      'div',
                      { className: 'hdev-action-head' },
                      h(
                        'div',
                        { className: 'hdev-action-copy' },
                        h('div', { className: 'hdev-action-title' }, t('workbench.startTitle')),
                        h('p', { className: 'hdev-action-body' }, t('workbench.startBody')),
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'hdev-btn',
                          disabled: busy,
                          onClick: () => startAction('start', {
                            module: form.startModule,
                            hvd: form.hvd,
                            ability: form.ability,
                          }),
                        },
                        t('workbench.startButton'),
                      ),
                    ),
                    h(
                      'div',
                      { className: 'hdev-fields' },
                      h(
                        'label',
                        { className: 'hdev-field' },
                        h('span', { className: 'hdev-field-label' }, t('workbench.deviceLabel')),
                        h('input', {
                          className: 'hdev-input',
                          type: 'text',
                          list: deviceListId,
                          value: form.hvd,
                          placeholder: t('workbench.devicePlaceholder'),
                          onChange: event => updateForm('hvd', event.target.value),
                        }),
                        h(
                          'datalist',
                          { id: deviceListId },
                          deviceTargets.map(target => h('option', { key: target, value: target })),
                        ),
                      ),
                      h(
                        'label',
                        { className: 'hdev-field' },
                        h('span', { className: 'hdev-field-label' }, t('workbench.moduleLabel')),
                        h('input', {
                          className: 'hdev-input',
                          type: 'text',
                          value: form.startModule,
                          onChange: event => updateForm('startModule', event.target.value),
                        }),
                      ),
                      h(
                        'label',
                        { className: 'hdev-field' },
                        h('span', { className: 'hdev-field-label' }, t('workbench.abilityLabel')),
                        h('input', {
                          className: 'hdev-input',
                          type: 'text',
                          value: form.ability,
                          placeholder: t('workbench.abilityPlaceholder'),
                          onChange: event => updateForm('ability', event.target.value),
                        }),
                      ),
                    ),
                    h(
                      'div',
                      { className: 'hdev-meta', style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } },
                      h(
                        'span',
                        null,
                        devicesLoading
                          ? t('workbench.deviceLoading')
                          : devices && !devices.available
                            ? t('workbench.deviceUnavailable')
                            : deviceTargets.length > 0
                              ? `${t('workbench.deviceLabel')}: ${deviceTargets.join(', ')}`
                              : t('workbench.deviceNone'),
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'hdev-notice-btn',
                          disabled: devicesLoading,
                          onClick: () => { void fetchDevices(); },
                        },
                        t('workbench.deviceRefresh'),
                      ),
                    ),
                  ),
                ),
              ),

              operation
                ? h(
                    'section',
                    { className: 'hdev-section', 'aria-labelledby': 'hdev-operation-title' },
                    h('h2', { id: 'hdev-operation-title', className: 'hdev-section-title' }, t('workbench.operation')),
                    h(
                      'div',
                      { className: 'hdev-running' },
                      h(
                        'div',
                        { className: 'hdev-running-head' },
                        h('span', { className: 'hdev-spinner', 'aria-hidden': true }),
                        h('span', { role: 'status', 'aria-live': 'polite' }, `${actionLabel(operation.action, t)} · ${t('workbench.running')}`),
                      ),
                      h('div', { className: 'hdev-progress', 'aria-hidden': true }, h('div', { className: 'hdev-progress-bar' })),
                      h(
                        'div',
                        null,
                        h(
                          'button',
                          {
                            type: 'button',
                            className: 'hdev-btn',
                            disabled: startingAction !== null,
                            onClick: () => { void cancelAction(); },
                          },
                          t('workbench.cancel'),
                        ),
                      ),
                    ),
                  )
                : null,

              last
                ? h(
                    'section',
                    { className: 'hdev-section', 'aria-labelledby': 'hdev-result-title' },
                    h('h2', { id: 'hdev-result-title', className: 'hdev-section-title' }, t('workbench.lastResult')),
                    h(
                      'div',
                      { className: last.ok ? 'hdev-result' : 'hdev-result hdev-result-bad', role: 'status', 'aria-live': 'polite' },
                      h(
                        'div',
                        { className: 'hdev-result-head' },
                        h(
                          'span',
                          { className: last.ok ? 'hdev-badge hdev-badge-ok' : 'hdev-badge hdev-badge-bad' },
                          last.code === 'cancelled'
                            ? t('workbench.cancelled')
                            : last.ok ? t('workbench.success') : t('workbench.failed'),
                        ),
                        h('span', { className: 'hdev-result-action' }, actionLabel(last.action, t)),
                      ),
                      h('div', { className: 'hdev-result-message' }, describeResult(last, t)),
                      h(
                        'div',
                        { className: 'hdev-result-meta' },
                        [formatTime(last.endedAt), formatDuration(last.durationMs)].filter(Boolean).join(' · '),
                      ),
                      Array.isArray(last.files) && last.files.length > 0
                        ? h(
                            'div',
                            { className: 'hdev-files' },
                            h('span', null, `${t('workbench.filesLabel')}:`),
                            last.files.map(file => h('code', { key: file }, relativeFile(file, last.projectPath))),
                          )
                        : null,
                      last.output
                        ? h(
                            'details',
                            { className: 'hdev-details' },
                            h('summary', null, t('workbench.output')),
                            h(
                              'pre',
                              { className: 'hdev-output', tabIndex: 0 },
                              last.output + (last.outputTruncated ? `\n\n${t('workbench.outputTruncated')}` : ''),
                            ),
                          )
                        : null,
                    ),
                  )
                : null,
            )
          : null,

        h(
          'section',
          { className: 'hdev-section', 'aria-labelledby': 'hdev-examples-title' },
          h(
            'div',
            { style: { display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', alignItems: 'baseline' } },
            h('h2', { id: 'hdev-examples-title', className: 'hdev-section-title' }, t('panel.examples')),
            h('span', { className: 'hdev-hint' }, t('panel.examplesHint')),
          ),
          h(
            'div',
            { className: 'hdev-examples' },
            EXAMPLES.map(item => {
              const text = t(item.text);
              const copied = copyFeedback !== null && copyFeedback.key === item.key && copyFeedback.ok;
              return h(
                'button',
                {
                  key: item.key,
                  type: 'button',
                  className: 'hdev-prompt',
                  'aria-label': `${t('panel.copy')}: ${text}`,
                  onClick: () => copyPrompt(item.key, text),
                },
                h('span', { className: 'hdev-prompt-text' }, text),
                h(
                  'span',
                  { className: copied ? 'hdev-prompt-action hdev-ok' : 'hdev-prompt-action', 'aria-hidden': true },
                  copied ? t('panel.copied') : t('panel.copy'),
                ),
              );
            }),
          ),
          copyFeedback !== null && !copyFeedback.ok
            ? h('p', { className: 'hdev-error', role: 'alert' }, t('panel.copyFailed'))
            : null,
          h('span', { className: 'hdev-sr-only', role: 'status', 'aria-live': 'polite' },
            copyFeedback !== null ? (copyFeedback.ok ? t('panel.copied') : t('panel.copyFailed')) : ''),
        ),
        h('p', { className: 'hdev-footnote' }, t('panel.footnote')),
        ),
      );
    }

    return {
      inject: ['slots', 'locale', 'sidebarRightTabs', 'connection'],
      apply(ctx) {
        const t = ctx.locale.bind(NS);

        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'harmonyos-dev: panel copy and translations');

        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute('data-dsh-plugin', 'dsh-plugin-harmonyos-dev');
          style.textContent = STYLES;
          document.head.appendChild(style);
          return () => {
            style.remove();
          };
        }, 'harmonyos-dev: panel styles');

        const rpc = (endpoint, payload, signal) => ctx.connection.rpc.call(RPC_CHANNEL, endpoint, payload, signal);

        ctx.effect(
          () =>
            ctx.sidebarRightTabs.register({
              id: TAB_ID,
              kind: TAB_KIND,
              title: () => t('tab.title'),
              guide: [
                {
                  id: 'open',
                  order: 40,
                  title: () => t('guide.title'),
                  description: () => t('guide.description'),
                  icon: HarmonyGlyph,
                },
              ],
            }),
          'harmonyos-dev: rightbar tab type',
        );

        ctx.effect(
          () =>
            ctx.slots.inject('sidebar.right.pane.tab', () =>
              ctx.slots.register(
                {
                  name: 'sidebar.right.pane.tab',
                  key: TAB_ID,
                  locale: NS,
                  inject: () => ({ rpc }),
                },
                HarmonyPanel,
              ),
            ),
          'harmonyos-dev: rightbar tab body',
        );

        ctx.effect(
          () =>
            ctx.slots.inject('sidebar.right.pane.tab.title', () =>
              ctx.slots.register(
                { name: 'sidebar.right.pane.tab.title', key: TAB_ID, locale: NS },
                HarmonyTitle,
              ),
            ),
          'harmonyos-dev: rightbar tab title',
        );
      },
    };
  },
});
