---
name: harmonyos-dev
description: 鸿蒙 HarmonyOS 应用开发工作流。涉及 ArkTS/ArkUI、.ets 文件、module.json5、build-profile.json5、hvigor、ohpm 或真机/模拟器验证时使用。
whenToUse: 编辑或排查 HarmonyOS 工程、需要检索官方鸿蒙文档、检查 ArkTS、构建或运行应用时加载。
---

# 鸿蒙应用开发

目标：在本机 DevEco Studio 工具链上，以官方文档为准完成 ArkTS / ArkUI 修改，并用真实的检查、构建和设备结果收尾。

## 已接入的工具

- **官方文档检索**：`mcp__harmonyos_knowledge__searchDocuments`、`mcp__harmonyos_knowledge__getDocumentsById`
  - 搜索参数形如 `{"SearchDocumentsReq": {"query": "关键词", "topK": 5}}`。
  - 每条结果里的 `parent` 是文档 ID；用 `{"GetDocumentsByIdRequest": {"names": ["<parent>"]}}` 读全文（一次最多 10 个）。
  - 引用回答时给出文档 `title` 和 `uri`。先搜后读；`searchDocuments` 的片段不足以确认参数、返回类型或 `@since` 时，一定要 `getDocumentsById`。
- **DevEco CodeGenie 工具链**：`check_ets_files`、`check_cpp_files`、`build_project`、`start_app`、`get_app_ui_tree`、`perform_ui_action`、`verify_ui`、`save_ui_screenshot`、`get_ui_verification_log`、`init_project_path`（实际工具名带 `mcp__deveco_codegenie__` 前缀）。
  - `check_ets_files`：`{"files": ["<绝对路径>.ets"]}`。
  - `build_project`：`module` 如 `entry@default`，`build_mode` 默认 `debug`，`clean`、`log_path` 可选；不传 `module` 构建整个 APP。
  - `start_app`：`module`（默认 `entry`）、`target`、`hvd`（设备名或 ID）、`ability`。
  - `perform_ui_action`、`get_app_ui_tree`、`verify_ui` 会操作设备界面；仅在有可用设备且任务需要时调用。

## 硬规则

1. **不凭记忆写 API。** 具体 API 名称、参数、返回值、装饰器用法、权限字段、最低 API 版本，都先用知识 MCP 核实；工具不可用时明确说明，并只使用项目内已有用法或可验证的 API。
2. **先读项目事实。**
   - `build-profile.json5`：`compatibleSdkVersion` / `compileSdkVersion`（或 `runtimeOS`）、products、modules、buildModeSet、signingConfigs。
   - 目标模块的 `src/main/module.json5`：module 名与类型、`srcEntry`、`abilities`、`requestPermissions`、页面 resource。
   - `oh-package.json5`、`hvigorfile.ts`、`AppScope/app.json5`、`resources/base/profile/main_pages.json`。
   - 按工程的 API 版本和现有架构开发；不要假设目录名、Ability 名或 API 等级。
3. **最小改动，沿用现有架构。** 已有状态管理版本和导航方案（router 或 Navigation）保持一致；不要混用状态管理 V1/V2 装饰器。
4. **不虚报验证。** 没实际执行的构建/设备验证，不说“已通过”。失败时保留关键错误原文并定位。

## 工作流

1. **确认现状**：读需求相关的现有文件，`git status` 看工作区是否已有他人改动；必要时先跑一次针对性检查/构建建立基线。
2. **查官方文档**：用 `searchDocuments` 找候选文档，再用 `getDocumentsById` 读关键页面。核对 `@since`、权限、SysCap 与 API 行为。
3. **设计并修改**：只改必要文件；ArkTS 写法遵循下方约束；新页面/权限/资源按工程现有注册方式补齐。
4. **静态检查**：对改动过的 `.ets` 文件调用 `check_ets_files`（绝对路径）。如果工具提示工程路径缺失，调用一次 `init_project_path` 并传当前工程根目录的绝对路径。修到无新增诊断，或明确说明剩余问题。
5. **构建**：调用 `build_project`，例如 `{"module": "entry@default", "build_mode": "debug"}`；需要干净构建时加 `"clean": true`。长日志可指定 `log_path`。
6. **设备验证（可用时）**：用 `start_app` 安装并启动；用 `get_app_ui_tree` 看界面；需要交互时用 `perform_ui_action`；端到端验证用 `verify_ui`，随后用 `get_ui_verification_log` / `save_ui_screenshot` 查看证据。没有设备或模拟器时如实说明未验证。
7. **汇报**：列出改动文件、引用的官方文档、实际执行的检查/构建/设备操作与结果、仍未验证的部分。

### 手动命令回退

仅当 MCP 工具不可用、或需要其未覆盖的细粒度操作时使用：

```bash
# 在工程根目录
./hvigorw assembleHap --mode module -p product=default -p module=entry@default -p buildMode=debug --no-daemon

# 安装/更新依赖
/Applications/DevEco-Studio.app/Contents/tools/ohpm/bin/ohpm install

# 查看设备
/Applications/DevEco-Studio.app/Contents/sdk/default/openharmony/toolchains/hdc list targets
```

若工程没有 `./hvigorw`，用 `/Applications/DevEco-Studio.app/Contents/tools/hvigor/bin/hvigorw`。命令、模块名、product 与 buildMode 以工程实际配置为准。

## ArkTS 高频约束

完整清单见 `references/arkts-rules.md`（来源为官方《从TypeScript到ArkTS的适配规则》）。最常踩的点：

- 用 `let` / `const`，不用 `var`；禁止 `any`、`unknown`，显式写出具体类型；不能用 `@ts-ignore` 等方式关闭类型检查。
- 对象字面量必须有显式类型；ArkTS **没有结构化类型**：类必须 `implements` 接口才能赋给接口类型，不能因形状相同就互赋。
- 不在运行时增删对象属性（`delete` 不允许）；不用索引签名、不用 `obj["field"]` 访问声明字段；不用 `as const`、映射类型、条件类型、交叉类型。
- 不支持解构赋值、解构声明、参数解构；不支持 `for...in`、`with`、`in`、JSX、生成器函数、嵌套函数声明、函数表达式（用箭头函数）。
- `Function.apply` / `call` / `bind` 不可用；独立函数和静态方法里不能用 `this`；私有字段不用 `#` 前缀，用 `private`。
- 类型转换只用 `as T`；`catch` 子句不写类型标注；`throw` 只抛 `Error` 或其子类。
- `.ets` 可以 import `.ets` / `.ts` / `.js`，但 `.ts` / `.js` 不能 import `.ets` 源码。

## ArkUI 与工程约定

- 自定义组件用 `@Component`（V1）或 `@ComponentV2`（V2）装饰 `struct`，`build()` 描述 UI；页面入口才加 `@Entry`，并在 `main_pages.json` 注册（使用 router 时）。
- **V1**：`@State`、`@Prop`、`@Link`、`@Provide` / `@Consume`、`@Observed` / `@ObjectLink`；**V2**：`@Local`、`@Param`、`@Event`、`@Provider` / `@Consumer`、`@ObservedV2` / `@Trace`、`@Monitor`、`@Computed`。同一个组件里不要混用两代装饰器；新代码按项目选定的代际写。
- 生命周期：自定义组件 `aboutToAppear` / `aboutToDisappear`；UIAbility 的 `onCreate` / `onWindowStageCreate` / `onForeground` / `onBackground` 等按需实现。不要在 UI 线程做同步重 IO 或重计算，用异步或 TaskPool/Worker，并注意回主线程更新状态。
- 权限：需要用户授权的权限必须同时在 `module.json5` 的 `requestPermissions` 声明，并在运行时用 `abilityAccessCtrl` 相关 API 校验/申请；不要假设已经授权。
- 资源与国际化：优先用 `$r('app.string.xxx')` / `$r('app.media.xxx')` 和 `resources` 目录，避免硬编码文案、颜色和尺寸。
- 兼容性：不要使用高于工程 `compatibleSdkVersion` 的 API；对系统能力差异用 `canIUse` 做 SysCap 判断，并给出降级路径。

## 排障提示

- 先读完整的第一条错误和堆栈，再改代码；不要一次性大改多个无关点。
- 构建失败时检查：SDK/API 版本是否支持所用 API、依赖是否安装（`oh-package.json5` / `oh-package-lock.json5`）、模块是否在 `build-profile.json5` 注册、资源名是否正确。
- 检查工具报告诊断时，按文件与行号修复后重新检查；只修复自己引入的问题，明确区分既有问题。
- 设备操作前确认 `hdc list targets` 或 `start_app` 可用；设备离线时报告阻塞，不把未执行的操作说成已完成。
