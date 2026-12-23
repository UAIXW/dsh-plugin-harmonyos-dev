# 鸿蒙应用开发（DeepSeek Harness 插件）

给 DeepSeek Harness 增加鸿蒙应用开发能力：`harmonyos-dev` skill、华为鸿蒙开发者知识 MCP、本机 DevEco CodeGenie MCP，以及一个可实际操作的右侧栏工作台。

- npm 包名：`dsh-plugin-harmonyos-dev`
- 当前版本：`0.3.2`
- 仓库：<https://github.com/UAIXW/dsh-plugin-harmonyos-dev>
- 许可：MIT（见 [LICENSE](./LICENSE)；随包第三方组件见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)）

## 功能

- **`harmonyos-dev` skill**：编辑或排查鸿蒙工程时加载，要求先查官方文档、再改代码，并用真实检查/构建/设备结果收尾；包含 ArkTS 高频约束与 DevEco 工具链用法。
- **鸿蒙开发者知识 MCP**（华为官方远程服务）：`searchDocuments` 搜官方文档，`getDocumentsById` 读全文。
- **DevEco CodeGenie MCP**（本地 stdio，随包 vendored `@deveco-codegenie/mcp@1.1.11`）：ArkTS/C++ 检查、hvigor 构建、启动应用、读取 UI 树、执行 UI 操作和 UI 验证。
- **右侧栏工作台**：查看服务/环境/工程状态；定位工程、检查改动的 ArkTS、构建指定模块、刷新设备并启动应用；显示运行状态、结果、耗时和可展开的工具输出。

> 当前发布包只带 **macOS arm64** 的 CodeGenie 二进制（`os: darwin`、`cpu: arm64`）。其他平台不兼容。

## 安装

发布后可在 DSH 插件页添加 npm 包 `dsh-plugin-harmonyos-dev@0.3.2`；或者使用 GitHub 仓库：

```bash
git clone https://github.com/UAIXW/dsh-plugin-harmonyos-dev.git
```

然后在 DSH 的插件页把本地目录添加为插件，或把 GitHub 仓库/生成的索引地址添加到实验性的「自定义插件索引」中。安装前需本机已有 **DevEco Studio**（默认 `/Applications/DevEco-Studio.app`）和可用的 Node.js；工作台需要 `git`（默认检查改动用）和 `hdc`（设备列表，来自 DevEco SDK）。

## 右侧栏工作台

启用插件后，在会话右侧栏的引导页/添加页里会看到「鸿蒙应用开发」卡片。点击卡片打开工作台：

1. **服务状态**：知识 MCP 与 CodeGenie MCP 是否已连接及工具数、`harmonyos-dev` 技能是否加载；显示检测到的 DevEco Studio、Node.js 与插件版本。
2. **当前工程**：从当前会话工作目录解析工程路径；无会话目录时使用 `workingDirectory.defaultDirectory`，再没有则使用配置的 `projectPath`。
3. **快捷操作**：
   - 定位工程：调用 `init_project_path`；
   - 检查 ArkTS：默认用 `git status` 找出改动/未跟踪的 `.ets` 文件，也可填空格分隔的工程相对路径；
   - 构建：模块（默认 `entry@default`）、`debug`/`release`、可选 clean；
   - 启动应用：可填写设备（支持从 `hdc list targets` 刷新候选）、模块与可选 Ability。
4. **当前操作 / 最近结果**：长操作后台执行，右栏每 1.2 秒轮询；可取消；完成后显示成功/失败、耗时、涉及文件与工具输出（最多 24,000 字符，超出会标注截断）。
5. **示例指令**：三条常用指令可点击复制；剪贴板 API 不可用时回退到临时 textarea + `execCommand('copy')`，1.8 秒后恢复按钮状态。

界面文案通过 `ctx.locale.register` 提供中英文两套字典；打开的 Tab 标题也通过标题槽位实时本地化。样式只使用 `--dsw-alias-*` 主题 token，字号用 `em` 跟随宿主字号；示例按钮带 `aria-label`、`aria-live` 状态提示。

## 模型侧工具

| 能力 | 工具 |
| --- | --- |
| 官方文档 | `mcp__harmonyos_knowledge__searchDocuments`、`mcp__harmonyos_knowledge__getDocumentsById` |
| ArkTS/C++ 检查 | `mcp__deveco_codegenie__check_ets_files`、`mcp__deveco_codegenie__check_cpp_files` |
| 构建 | `mcp__deveco_codegenie__build_project` |
| 设备与应用 | `mcp__deveco_codegenie__start_app`、`mcp__deveco_codegenie__get_app_ui_tree`、`mcp__deveco_codegenie__perform_ui_action`、`mcp__deveco_codegenie__verify_ui`、`mcp__deveco_codegenie__save_ui_screenshot`、`mcp__deveco_codegenie__get_ui_verification_log` |
| 工程路径 | `mcp__deveco_codegenie__init_project_path` |

直接自然语言提需求即可，例如“检查我改过的这些 `.ets` 文件并构建 entry 模块”或“在模拟器上启动应用，验证首页能点进设置页”。

## 架构

- `index.js`：Host 半边。提供 `harmonyosDev` 服务（解析后的 `paths` 与 `resolveEnvironment()`），并通过 `ctx.inject(['connection', 'webServer'], …)` 注册需要登录 Peer 的通用 RPC 通道 `/harmonyos-dev`（仅 owner principal 可用）。端点：`status`、`run`、`cancel`、`devices`。
- `host/environment.js`：从插件根目录解析 `skills/` 与 vendored CodeGenie 入口；自动探测 DevEco Studio、Node（配置 → PATH → nvm → 常见目录 → DSH Electron 回退）和 hdc。
- `host/workspace.js`：工程检查、`git status --porcelain=v1 -z` 改动解析、相对路径校验、MCP 结果文本提取与截断、`hdc list targets`。
- `client.js`：Client 半边（原生 JS + `React.createElement`，无需构建）。注册右栏 Tab 类型、引导页卡片、`sidebar.right.pane.tab` 正文和 `sidebar.right.pane.tab.title` 实时标题；通过 `ctx.connection.rpc.call('/harmonyos-dev', …)` 取状态/发操作。
- `cordis.patch.yml`：四条插入行。`harmonyos-dev-ui` 提供 Host 服务与 RPC，入口 `./index.js` 由 Loader 按补丁文件位置解析；knowledge MCP 保持纯配置；CodeGenie 与 skill 行通过 `inject: [harmonyosDev]` 等待 Host 服务就绪后，用 `!!js ctx.get('harmonyosDev').paths.*` 取得路径。补丁中不含任何机器相关的绝对路径。
- `tests/run-tests.mjs`：无第三方依赖的自动化测试，覆盖 manifest、环境解析、workspace 工具、Host RPC（状态/运行/忙碌/取消/无效路径/权限）、Client 注册/双语字典/渲染/操作/复制（vm + 迷你 hooks 运行时，不是浏览器端到端测试）。

## 环境与配置

路径解析优先级：

1. Host 行 `harmonyos-dev-ui` 的 `config`（可在 profile 的 `cordis.patch.yml` 覆盖该行）：

```yaml
- id: harmonyos-dev-ui
  config:
    devEcoPath: /path/to/DevEco-Studio.app
    nodePath: /path/to/node
    hdcPath: /path/to/hdc
    projectPath: /path/to/fallback/project
    buildModule: entry@default
    buildMode: debug
    startModule: entry
```

2. 环境变量：`HARMONYOS_DSH_DEVECO_PATH`（也兼容 `DEVECO_PATH`）、`HARMONYOS_DSH_NODE_PATH`、`HARMONYOS_DSH_HDC_PATH`。
3. 自动探测：默认 DevEco 路径 `/Applications/DevEco-Studio.app` 与 `~/Applications/DevEco-Studio.app`；Node 找不到真实可执行文件时会回退到 DSH 的 Electron 可执行文件并给 MCP 子进程设置 `ELECTRON_RUN_AS_NODE=1`。

CodeGenie 子进程 `cwd` 是插件根目录，不绑定具体工程；具体工程由当前会话目录及每次操作前调用的 `init_project_path` 决定。换机器或升级 Node 后，CodeGenie、skill、hdc 路径无需手改；将插件目录移动后只需重新加载插件。

## 开发与测试

```bash
cd /path/to/dsh-plugin-harmonyos-dev
node tests/run-tests.mjs
npm run check
```

修改 Client 后无需打包；DSH 0.3.0-rc.5 通过 `dsh.client` 直接加载 `client.js`。改完可通过插件管理重新加载本 bundle。

## 打包与发布

`npm pack --dry-run --json` 用于确认 tarball 清单。`files` 明确包含 `client.js`、`host`、`skills`、`vendor`（随包 CodeGenie）、`locale`、`LICENSE` 与第三方声明。发布前检查：

- `package.json` 无 `private`，包名唯一，`engines.dsh` 正确；
- `cordis.patch.yml` 的入口是相对 `./index.js`，没有个人绝对路径；
- `vendor/node_modules/@deveco-codegenie/mcp/index.js` 与平台二进制在包里；
- `node tests/run-tests.mjs` 通过，并在全新的 DSH profile/重启后用真实界面验证。

发布流程（本机需要 npm 登录）：

```bash
npm login
npm pack --dry-run
npm publish --access public
```

GitHub 仓库使用 `v0.3.2` 等标签发布版本；如需进入 DSH 的「发现」页，按 DSH 插件索引格式生成 `index.json`（`format: 1`，版本 `source` 为 `npm` 或固定 commit 的 `git`），并把索引和图标放到静态站点。

## 验证状态（v0.3.2，2026-12-23）

- `node tests/run-tests.mjs`：全部通过。
- npm 打包试跑（`npm pack --dry-run`）：清单包含 `client.js`、host 模块、skill、locale、LICENSE、第三方声明以及完整 vendored CodeGenie 入口与 darwin-arm64 二进制。
- 插件 reload：`application: applied`，无警告；`cordis.patch.yml` 已使用相对入口 `./index.js`。
- Host RPC 路由 `/harmonyos-dev/status` 已注册且未认证访问返回 401；Client 槽位 `sidebar.right.pane.tab` 与 `.title` 中 `dsh-plugin-harmonyos-dev/panel` 为 active。
- CodeGenie 与知识 MCP 实际调用成功；`harmonyos-dev` skill 可加载。
- 未验证：真实构建/启动到设备、浅深色与窄屏视觉走查、从 npm/GitHub 全新安装的端到端验证（发布后补测）。

## 限制与注意事项

- **平台**：当前仅支持 macOS arm64，因为随包 CodeGenie 二进制只有 `mcp-darwin-arm64`；Windows、Linux、Intel Mac 需要替换/补充平台包后再放开 `os`/`cpu`。
- **需 Git 才能用默认“检查改动”**：没有 `git` 或非 Git 仓库时返回可读错误；可在检查输入框填相对路径绕过。
- **设备启动需要设备**：`hdc list targets` 可能为空；`start_app` 的失败原文会在结果里展示。
- **知识 MCP 会把查询发送到华为的远程服务** `connect-api.cloud.huawei.com`，需要网络；内容以官方服务为准。
- **CodeGenie MCP 为第三方工具链封装**：只随包保存上游 npm 产物，不修改其代码；升级前请回归上游许可与兼容性。
- **DSH 升级回归**：Client 使用 `sidebar.right.pane.tab.title`、`sidebarRightTabs`、`ctx.connection.rpc` 等 0.3.0-rc.5 接口；DSH 升级后先运行测试并在新会话确认。
- 工作台测试使用迷你 hooks 运行时，不等同于真实 React DOM；仍需在界面上人工走查。
- 插件在 **设置 → 插件** 里以“鸿蒙应用开发”显示；关闭它即可停用 skill、两个 MCP 与右侧栏工作台，重新打开会恢复。
