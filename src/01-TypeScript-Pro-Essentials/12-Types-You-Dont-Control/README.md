# Types You Don't Control

## 核心

### lib

lib 告诉 TS「当前运行环境提供了哪些全局 API 的类型定义」。

| **选项** | **管什么**                                                        |
| -------- | ----------------------------------------------------------------- |
| `target` | 编译**产物**的 JS 版本（把`?.`、`const`这些新语法降级到哪个年代） |
| `lib`    | 编译时**认为运行环境有哪些全局 API 的类型**                       |

target 一抬，lib 自动跟着升。现代项目基本都这么干。[172-lib-d-ts.problem/tsconfig.json](./172-lib-d-ts.problem/tsconfig.json)

```JSON
{
  "compilerOptions": {
    "target": "ES2022"   // 自动带上对应的 lib
  }
}
```

会有`lib.es2021.string.d.ts`

`target: "ES2022"` 的意思是「我这个运行环境支持到 ES2022 及之前的所有特性」，不是「只准用 ES2022 这一年新增的东西」。replaceAll 是 ES2021 那年加进标准的，所以它的类型声明就住在 `lib.es2021.string.d.ts` 里，永远不会被搬到一个不存在的 `lib.es2022.string.d.ts`。

#### DOM lib案例

1. 默认（不写 lib）→ TS 推断 lib = ["DOM", "ES2022", "DOM.Iterable"]，DOM 是在的，document 正常。
2. 一旦你手写了 lib，TS 就取消自动推断，你写啥用啥——如果你手写 lib 时漏了 "DOM"，那 document、window 立刻全军覆没。

[173-lib-dom.problem/tsconfig.json](./173-lib-dom.problem/tsconfig.json)

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM"]   // ← 把 DOM 补回来
  }
}

{
  "compilerOptions": {
    "target": "ES2022"
    // 不写 lib → 自动推断出 ["ES2022", "DOM", "DOM.Iterable"]
  }
}
```

一个关键判断：到底需不需要 DOM

| **运行环境**                              | **要不要`lib: ["DOM"]`**                                                                                          |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **浏览器** （前端页面、这截图里的场景）   | ✅**要** ——`document`/`window`是主战场                                                                            |
| **Node.js 后端** （纯服务端，不碰浏览器） | ❌**不要** ——装了反而会让你误用`document`（Node 里根本没有），应该配`@types/node`拿`process`/`Buffer`等 Node 全局 |
| **同构** （Next.js 等前后端都跑）         | 两边都要，靠`/// <reference lib="dom" />`或分开配                                                                 |

### 修改Global Scope

为全局的window类型添加其他类型

Window 接口在 `lib.dom.d.ts` 里已经定义了一大堆（`document`、`location`、`addEventListener`……）

TS 的规则是：`同名interface` 会自动合并成员。（必须处理成全局而不是模块scope）

[174.5-modifying-window.problem/src/global.d.ts](./174.5-modifying-window.problem/src/global.d.ts)

> 给已有的 Window 接口做声明合并（declaration merging）

```typescript
// global.d.ts
export {} // 让文件成为模块

declare global {
  interface Window {
    DEBUG: {
      getState(): { id: string }
    }
  }
}
```

```typescript
// global.d.ts（无 import/export，是脚本）
interface Window {
  DEBUG: {
    getState(): { id: string }
  }
}
```

### 为第三方库添加类型

diff 是「不自带类型的纯 JS 库」,需要安装第三发types。

[175-definitely-typed.problem/src/index.ts](./175-definitely-typed.problem/src/index.ts) diff版本有更新，按照v5版本实验

| **情况**                   | **举例**                                     | **类型从哪来**                                                  |
| -------------------------- | -------------------------------------------- | --------------------------------------------------------------- |
| TS 自带的 lib 声明         | `replaceAll`、`document`                     | TS 安装目录的`lib.*.d.ts`，靠`lib`开关                          |
| **库自带类型**             | 现代库如`zod`、`vue`、`@reduxjs/toolkit`     | **库自己的包里就带`.d.ts`** ，`package.json`的`types`字段指向它 |
| **库不自带类型（本截图）** | 老牌纯 JS 库如`diff`、`lodash`(旧)、`jquery` | **得去`@types/xxx`（DefinitelyTyped）单独装**                   |

### node process.env设置变量

[175.5-modifying-process-env.problem/src/process.d.ts](./175.5-modifying-process-env.problem/src/process.d.ts)

node对应的ts类型包`@types/node`

```typescript
declare namespace NodeJS {
  interface ProcessEnv {
    MY_ENV_VAR: string | undefined
  }
}
```

### declare module

对「有实现、没类型」的真实库：.d.ts 补类型、库自己补实现，拼起来 = 既有类型安全、又能真跑。这是 declare module 的实用价值，也是绝大多数真实用途。

[global.d.ts](./176.2-declare-module.problem/src/global.d.ts)

```typescript
declare module "my-module" {
  export function myModuleFunc(): void
}
```

使用的时候，不是类型而是值，现实里你 declare module "某个真实存在的库"，那个库运行时是真的有 JS 实现的，只是作者没写类型。

```typescript
import { myModuleFunc } from "my-module"
// 真的可以调用
myModuleFunc()

// 从typeof 也可以看出是值
Expect<Equal<typeof myModuleFunc, () => void>>
```

#### Module specifier

模块标识符(`Module Specifier`)

```TypeScript
declare module "???" {   // ← 引号里这个 ??? 就是要填的 module specifier
  const content: string;
  export default content;
}
```

| **形态**                           | **例子**                                           | **走哪条解析路径**                                |
| ---------------------------------- | -------------------------------------------------- | ------------------------------------------------- |
| **相对 specifier**                 | `./example1.png`、`../utils`                       | 相对当前文件的位置找                              |
| **裸 specifier（bare specifier）** | `diff`、`@types/node`、`@total-typescript/helpers` | 去`node_modules`里找包                            |
| **模式 specifier**                 | `*.png`、`*.svg`                                   | **只能用在`declare module`里** ，通配符匹配一整类 |

#### png案例

[176.3-wildcard-in-declare-module.problem/src/gloabal.d.ts](./176.3-wildcard-in-declare-module.problem/src/gloabal.d.ts)

这里断言要 `string`，是因为（`Vite/Webpack` 这类）打包器把 `import png from './x.png'` 处理成图片 URL 字符串。所以声明写 string

```typescript
// 使用脚本的模式
declare module "*.png" {
  const png: string
  export { png as default, png }
}

// 此时文件已经是一个模块了
// export {}

// declare module "*.png" 与「文件是模块」无法共存
// declare global {
//   module "*.png" {
//     const png: string
//     export { png as default, png }
//   }
// }
```

### `SkipLibCheck`不检查`d.ts`

`Skips type checking of declaration files`——跳过对所有 `.d.ts` 文件的类型检查

> 换来的收益：编译提速（声明文件往往占了大头）、以及免疫「你管不着的第三方声明报错」。社区实测里，关掉时检查声明要几百毫秒、开着时几乎归零。

[176.5-skip-lib-check-true.problem/src/index.d.ts](176.5-skip-lib-check-true.problem/src/index.d.ts)

```typescript
/**
 * 本身在这里声明是一种错误的形式
 * 但是在tsconfig.json中配置了： "skipLibCheck": true
 * 则不会检查
 */
export const myFunc = () => {}
// string写成sssssstring也不报错
export type Ex = sssssssstring
```

### 关于`.d.ts`文件

`.d.ts`描述Javascript，用于全局global scope的修改或者补环境( `ambient context`)，**❌️但是不用于存放类型（types）**

| **正当用途**                                                           | **写法**                                                                                                                                                            | **你哪节练的**                                                          |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| **① 给「你控制不了」的东西补类型**（模块不存在 / 无类型 / 非代码资源） | `declare module "my-module"`（精确名，模块压根不存在）<br>`declare module "legacy-lib"`（第三方 JS 库无 @types）<br>`declare module "*.png"`（通配符，非代码资源）  | my-module 那节、通配符那节                                              |
| **② 给 JavaScript 文件补类型**（实现在、类型缺，同源同目录伴随声明）   | `// utils.js` 真实存在 + 同名 `utils.d.ts`：<br>`export function formatDate(d: Date): string;`<br>`export const VERSION: string;`<br>（CommonJS 模块用 `export =`） | [d.ts给js补类型](../11-Modules-Scripts-and-Declaration-Files/README.md) |
| **③ 修改全局作用域**（扩全局接口 / 注入环境变量）                      | `declare global { interface Window { myApp: {...} } }`<br>`declare global { namespace NodeJS { interface ProcessEnv { MY_VAR: string } } }`                         | Global Scope、process 那两节                                            |

## 目录

- [x] Configuring the lib Compiler Option
- [x] DOM Typing Configuration in TypeScript
- [x] Update DOM Typing to Include Iterable
- [x] Modifying TypeScript Global Scope
- [x] Adding Type Definitions for External Libraries
- [x] Integrating TypeScript with Node
- [x] Modifying process.env Typing in TypeScript
- [x] Types that Ship With Libraries
- [x] Declaring Module Types in TypeScript
- [x] Importing and Typing Non-Code Files in TypeScript
- [x] TSConfig Options and Declaration Files
- [x] Should You Use Declaration Files to Store Your Types?
