# Configuring TypeScript

## `tsconfig.json`属性汇总

| 属性                                   | 笔记                                                                                                              |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| moduleDetection                        | [11-Modules-Scripts-and-Declaration-Files](../11-Modules-Scripts-and-Declaration-Files/README.md#moduledetection) |
| target/lib                             | [12-Types-You-Dont-Control](../12-Types-You-Dont-Control/README.md#lib)                                           |
| skiplibcheck                           | [12-Types-You-Dont-Control](../12-Types-You-Dont-Control/README.md#skiplibcheck不检查dts)                         |
| isolatedModules/`verbatimModuleSyntax` |                                                                                                                   |
| noUncheckedIndexedAccess               |                                                                                                                   |
| noEmit                                 |                                                                                                                   |
| module/moduleResolution                |                                                                                                                   |
| declaration/declarationMap             |                                                                                                                   |
| composite                              |                                                                                                                   |

## 核心

### `isolatedModules`

[178.5-isolated-modules.explainer](./178.5-isolated-modules.explainer/tsconfig.json)

`isolatedModules: true` 就是让 tsc 提前帮你把「`单文件转译器（esbuild/swc/Babel）看不懂、会半夜炸」的写法红出来，不让它溜到生`产。

**转译器（babel / esbuild / swc / `ts.transpileModule`）** ：它 **根本不做类型检查** 。它只干一件事——把你这个文件的 TS 语法擦掉、`import`/`export` 原样留下，吐出 JS。

[vite 模版](https://github.com/vitejs/vite/blob/main/packages/create-vite/template-vanilla-ts/tsconfig.json)

**`verbatimModuleSyntax` 是 `isolatedModules` 的超集；启用 `verbatimModuleSyntax` 时，`isolatedModules` 会被隐含开启。**

```JSON
{
  "compilerOptions": {
    "verbatimModuleSyntax": true,
  },
}
```

### `noUncheckedIndexedAccess`

加了之后，`TS` 对所有索引访问（`array[i]、obj[key]`）都会自动在类型里补一个 `undefined`

[179-no-unchecked-indexed-access.problem](./179-no-unchecked-indexed-access.problem/tsconfig.json)

### `noEmit`

> Using TypeScript as a Linter
> emit的中文是生成 / 输出

TS 本来是干两活的——给 JS 加类型 + 编译成 JS。这里让你把“编译成 JS”这活扔给别人（esbuild/Vite）

`noEmit: true` —— 只报错，不吐 JS。TS 从一个“编译器”退化成一个“只管挑错的工具”。编译交给更快的家伙，检查交给 TS。

```JSON
{
  "compilerOptions": {
    "noEmit": true,
  }
}
```

### module vs moduleResolution

| 特性                         | `module: "NodeNext"`                                                   | `module: "ESNext"`                                                      |
| ---------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| **设计目标**                 | **忠实模拟 Node.js 的模块行为** ，确保编译后的代码能在 Node 中直接运行 | **仅表示使用最新的 ECMAScript 模块语法** ，不规定模块如何被解析或加载。 |
| **适用场景**                 | **Node.js 项目** （直接运行`tsc`编译产物或使用`ts-node`）              | **打包器项目** （Vite, webpack, esbuild）或浏览器原生 ES 模块           |
| **相对导入扩展名**           | **必须显式添加`.js`扩展名** （即使源文件是`.ts`）                      | **允许省略扩展名** ，由打包器负责解析。                                 |
| **`.mts`/`.cts`文件**        | **严格区分** ，并据此输出 ESM 或 CJS 格式的代码                        | **不特殊处理** ，`.mts`/`.cts`的语义不会被`ESNext`单独识别              |
| **隐含的`moduleResolution`** | 自动设为`"nodenext"` ，严格遵循 Node 的解析算法。                      | 无隐含值，**通常需手动搭配`"bundler"`** （打包器场景）。                |

#### NodeNext

**NodeNext模拟 Node.js 的模块行为** ，确保编译后的代码能在 Node 中直接运行

> Node.js 的“模块行为”如下:

| **文件后缀** | **最近的 package.json`type`字段** | **运行时身份** | **产物后缀**            |
| ------------ | --------------------------------- | -------------- | ----------------------- |
| `.ts`        | 无 /`commonjs`                    | **CJS**        | `.js`（内容用 require） |
| `.ts`        | `module`                          | **ESM**        | `.js`（内容用 import）  |
| `.mts`       | **无视 type**                     | **强制 ESM**   | **`.mjs`**              |
| `.cts`       | **无视 type**                     | **强制 CJS**   | **`.cjs`**              |

第二个就是: `相对导入必须写完整扩展名，比如 ./utils.js，不能写 ./utils；`

##### package.json是node宪法

🕵️ Node.js 的“向上查找”机制 (Directory Traversal)

当在 `dist` 目录下敲下 `node main.js` 时，Node.js 看到 `main.js` 的后缀是 `.js`。它的脑子里立刻跳出一个问题：

> “这到底是一个 CommonJS 文件，还是一个 ES Module 文件？”

为了回答这个问题，Node.js 会执行以下标准动作：

1. 先看当前目录（`dist`）下有没有 `package.json`。
2. 没找到？ **去上一级目录找！** （也就是你项目的根目录）。
3. 找到根目录的 `package.json`，读取里面的 `"type"` 字段。

[179.7-module-nodenext-with-mts-cts-extensions.explainer1](./179.7-module-nodenext-with-mts-cts-extensions.explainer1/package.json)

##### import ts文件

相比于导入js文件，TS 5.7+

[179.8-module-nodenext-with-mts-cts-extensions.explainer2](./179.8-module-nodenext-with-mts-cts-extensions.explainer2/tsconfig.json)

```json
{
  "compilerOptions": {
    "module": "NodeNext",
    "allowImportingTsExtensions": true, // 允许 import 写 .ts
    "rewriteRelativeImportExtensions": true // 编译时把 .ts 改写成 .js
  }
}
```

这样配置以后

```typescript
// main.ts
import { dog } from "./animals.ts"
// tsc处理之后会变成 main.js
import { dog } from "./animals.js"
```

#### ESNext

官方的推荐配置是 `"module": "esnext"` 配合 `"moduleResolution": "bundler"`，这告诉 TypeScript：“你只负责类型检查和语法转换，模块解析交给打包器处理”。

此时，`tsc` 通常只用于生成类型声明（`noEmit` 或 `emitDeclarationOnly`），实际的代码转换由打包器完成。

#### moduleResolution

| **场景**                   | **module** | **moduleResolution**     |
| -------------------------- | ---------- | ------------------------ |
| Node 服务 / npm 库         | `NodeNext` | `NodeNext`（自动隐含）   |
| Vite / Next / Webpack 前端 | `Preserve` | `Bundler`（自动隐含）    |
| 老前端项目（历史包袱）     | `ESNext`   | `Bundler`（手动配）      |
| Node ≤ 12 老古董           | `CommonJS` | `node10`（已废弃，别碰） |

### `verbatimModuleSyntax`

> 对于module是NodeNext的情况

默认情况（`verbatimModuleSyntax: false`）：TypeScript 会充当翻译官。如果你在会被编译为 CJS 的文件里写了 ESM 的 import，它会帮你改写成 require()。

开启后（verbatimModuleSyntax: true）：TypeScript 不再翻译。如果它判断当前文件是 CommonJS（CJS），而你又写了 ESM 的 import 或 export 语法，它会直接报错 TS1286，而不是帮你转换。

[180.4-verbatim-module-syntax-enforces-proper-import-syntax.problem](./180.4-verbatim-module-syntax-enforces-proper-import-syntax.problem/src/example.cts)

---

> 核心规则：是否带 type 修饰符

[index.ts](./180.4-verbatim-module-syntax-enforces-proper-import-syntax.problem/src/index.ts)

开启该选项后，规则变得非常清晰：

1. **不带 `type` 修饰符的导入/导出** ：**原样保留**在输出的 JavaScript 中。
2. **带 `type` 修饰符的导入/导出** ： **完全删除** ，不生成任何 JavaScript 代码。

它强制你显式声明一个导入是“仅用于类型”还是“运行时值”。

```typescript
// 会被完全删除（不产生任何 JS 代码）
import type { SomeType } from "./types"

// 会被改写为 import { value } from "./module"（type 部分被移除）
import { value, type SomeInterface } from "./module"

// 会保留为 import {} from "./side-effect"（仅保留副作用）
import { type OnlyType } from "./side-effect"
```

### `declaration`

[181.2-creating-declaration-files.problem](./181.2-creating-declaration-files.problem/tsconfig.json)

```typescript
// index.ts
export const myFunc = (input: string) => {}
export type User = {
  name: string
}

// 生成的index.d.ts
export declare const myFunc: (input: string) => void
export type User = {
  name: string
}
```

#### `declarationMap`

[181.4-declaration-maps.problem](./181.4-declaration-maps.problem/test.ts)
`declarationMap` 就是给编译产物 `.d.ts` 再配一份 `.d.ts.map`，让调试时“跳进类型定义”能反跳到源码 `.ts`，而不是停在生成的 `.d.ts` 上。

### 多个`tsconfig.json`

[183-multiple-tsconfig-json-files](./183-multiple-tsconfig-json-files.problem/src/client/tsconfig.json)

1. 就近原则 = 一个文件归哪个 tsconfig 管，看「离它最近的那个 tsconfig」——向上找，撞到第一个就停，不再往上。 `client可以使用document但是server中不能有document`
2. “一个 tsconfig = 一个独立全局世界” `只给server设置的全局变量`

```
src/
├── client/
│   ├── index.ts        ┐
│   └── tsconfig.json   ┘ → Program A（客户端的全局世界）
└── server/
    ├── index.ts        ┐
    ├── server.d.ts     ├ → Program B（服务端的全局世界）
    └── tsconfig.json   ┘
```

### tsconfig.json继承

```Shell
├── tsconfig.base.json        ← 公共底座（compilerOptions 通用项写这）
│                                   ↓ extends        ↓ extends
├── src/
│   ├── client/
│   │   ├── index.ts        ┐
│   │   └── tsconfig.json   ┘ → extends base + 自己的 lib:["DOM"] → Program A（客户端全局世界）
│   └── server/
│       ├── index.ts        ┐
│       ├── server.d.ts     ├ → extends base + 自己的 types:["node"] → Program B（服务端全局世界）
│       └── tsconfig.json   ┘
```

[185-extending-from-other-tsconfig-json-files](./185-extending-from-other-tsconfig-json-files.problem/src/server/tsconfig.json)

`extends`继承的只是`compilerOptions`，其他`include`等不会继承

```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "lib": ["ES2022"],
    "types": ["node"]
  }
}
```

### References

这个根 config 管「构建编排」（`references`）。它自己不编译任何文件（`files: []`），纯粹是个「建造成员名单」[186-project-references](./186-project-references.problem/tsconfig.json)

```json
{
  "references": [
    {
      "path": "./src/client/tsconfig.json"
    },
    {
      "path": "./src/server/tsconfig.json"
    }
  ],
  "files": []
}
```

| **字段**                     | **作用**                                                                    |
| ---------------------------- | --------------------------------------------------------------------------- |
| `"files": []`                | **故意留空** ——声明「本文件不编译任何源码」，只当指挥官                     |
| `"references"`               | 列出**子项目** （client、server），告诉 tsc「构建时要按依赖顺序去构建它们」 |
| 根目录 + 子目录各带 tsconfig | 典型的「一个解决方案统管多个子工程」结构                                    |

---

此外[tsconfig.base.json](./186-project-references.problem/tsconfig.base.json)的`compilerOptions`要有`composite: true`

凡被别人 references 的子项目，它的 tsconfig 里必须开 `composite: true`

composite（组合模式）是 Project References 的硬性前提。TypeScript 的规矩很死：

> 只要一个项目会被别的 tsconfig 通过 references 引用，它自己就必须 "composite": true。

---

package.json `tsc -b --watch` 要有b，这是build mode

```Shell
├── tsconfig.json          ← 解决方案根：files:[] + references
│                              只指挥不编译，tsc -b 的入口
│                                  ↓ references        ↓ references
├── tsconfig.base.json     ← 配置底座（被 extends，上节那个）
│
└── src/
    ├── client/
    │   ├── index.ts        ┐
    │   ├── tsconfig.json   ┘ → extends base + 被根引用 → Program A + tsbuildinfo
    └── server/
        ├── index.ts        ┐
        ├── server.d.ts     ├ → extends base + 被根引用 → Program B + tsbuildinfo
        └── tsconfig.json   ┘

两种机制分工：
  extends    = 编译期「配置复用」  → 别重复写 compilerOptions
  references = 构建期「工程编排」  → tsc -b 按序构建 + 增量缓存(tsbuildinfo)
```

## 目录

- [x] Recommended Base Configuration
- [x] Understanding Isolated Modules in TypeScript
- [x] Index Access Settings
- [x] Using TypeScript as a Linter
- [x] Module NodeNext with Extensions
- [x] The moduleResolution Option in tsconfig.json
- [x] NodeNext vs. Preserve Module Resolution in TypeScript
- [x] Enforcing Import Syntax
- [x] Verbatim Module Syntax Enforces Import Type
- [x] Understanding lib and target in TypeScript Configuration
- [x] Bundle Your Code for Library Use
- [x] Navigate to Source Files Instead of Declaration Files
- [x] Configure JSX Support in TypeScript
- [x] Multiple TypeScript Configurations
- [x] Globals are Tied to a Single Configuration
- [x] Share Configuration Across Multiple tsconfig Files
- [x] TypeScript Project References
