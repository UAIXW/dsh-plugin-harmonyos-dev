# ArkTS 约束速查（摘自官方迁移指南）

来源：华为官方文档《从TypeScript到ArkTS的适配规则》
<https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/typescript-to-arkts-migration-guide>
（通过鸿蒙开发者知识 MCP 于 2026-12-23 检索读取；完整说明、级别与示例以官方原文为准。）

以下均为官方列出的规则名（级别为“错误”的约束必须在编译前修复）：

## 类型与对象

- `arkts-no-any-unknown`：用具体类型替代 `any` / `unknown`。
- `arkts-no-untyped-obj-literals`：对象字面量必须有显式声明的类型。
- `arkts-no-structural-typing`：不支持结构化类型；类必须显式 `implements` 接口。
- `arkts-strict-typing-required`：强制严格类型检查，不能通过注释关闭。
- `arkts-no-var`：用 `let` 代替 `var`。
- `arkts-no-delete`：不能 `delete` 属性；不能运行时增删对象布局。
- `arkts-no-indexed-signatures` / `arkts-no-props-by-index`：不支持索引签名，也不能用索引访问声明字段。
- `arkts-no-obj-literals-as-types`：对象字面量不能当类型使用。
- `arkts-no-as-const`、`arkts-no-intersection-types`、`arkts-no-conditional-types`、`arkts-no-mapped-types`：不用 `as const`、交叉类型、条件类型、映射类型；部分 utility types 有限制。
- `arkts-as-casts`：类型转换仅支持 `as T`。
- `arkts-no-enum-mixed-types` / `arkts-no-enum-merging`：枚举成员仅用同类型编译期表达式初始化；不支持枚举声明合并。
- `arkts-limited-esobj`：`ESObject` 仅在跨语言调用的有限场景使用，不要拿它当 `any`。

## 函数、类与模块

- `arkts-no-destruct-assignment`、`arkts-no-destruct-decls`、`arkts-no-destruct-params`：不支持解构赋值、解构变量声明、参数解构。
- `arkts-no-func-expressions`：用箭头函数代替函数表达式。
- `arkts-no-nested-funcs`：不在函数内声明函数。
- `arkts-no-func-apply-call`、`arkts-no-func-bind`：不支持 `Function.apply` / `call` / `bind`。
- `arkts-no-standalone-this`：独立函数与类的静态方法里不能用 `this`。
- `arkts-no-generators`：不支持生成器函数。
- `arkts-no-private-identifiers`：不用 `#` 私有字段，用 `private`。
- `arkts-no-ctor-prop-decls`：不支持在 constructor 中声明字段。
- `arkts-no-class-literals`：不支持类表达式。
- `arkts-implements-only-iface`：类只能 `implements` 接口，不能 implements 类。
- `arkts-no-inferred-generic-params`：泛型函数类型实参必须显式标注。
- `arkts-no-implicit-return-types`：函数返回类型不要依赖推断（按规则要求显式标注）。
- `arkts-no-is`：用 `instanceof` 与 `as` 做类型保护，不用 `is`。
- `arkts-no-ts-deps`：`.ets` 可 import `.ets` / `.ts` / `.js`；`.ts` / `.js` 不能 import `.ets` 源码。
- `arkts-no-symbol`、`arkts-no-globalthis`、`arkts-no-new-target`：对应 API 不支持。

## 语句与运算符

- `arkts-no-for-in`：不支持 `for...in`，改用 `for...of` 或 `Object.keys` 等。
- `arkts-no-with`、`arkts-no-in`：不支持 `with`、`in` 运算符。
- `arkts-no-jsx`：不支持 JSX。
- `arkts-no-polymorphic-unops`：一元 `+`、`-`、`~` 仅作用于数值类型。
- `arkts-no-comma-outside-loops`：逗号运算符只允许在 for 循环内。
- `arkts-limited-throw`：`throw` 的表达式只能是 `Error` 或其子类。
- `arkts-no-types-in-catch`：`catch` 子句不写类型标注。
- 只支持一个静态块；类不能 `implements` 类；不能修改对象的方法；不能把 class 当对象使用。
- `arkts-no-props-by-index`、`arkts-no-indexed-signatures` 已在上文列出。

> 提示：TypeScript 工具链里的 `tsconfig` 宽松选项、类型断言绕过或 `@ts-ignore` 在 ArkTS 中不可依赖。遇到 `arkts-*` 错误码，优先按规则名搜索官方文档获取正反例。
