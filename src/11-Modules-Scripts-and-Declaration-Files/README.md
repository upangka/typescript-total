# Modules Scripts and Declaration Files

## 核心

### 模块 vs 脚本

> TS 里一个 `.ts` 文件，只要有 `import`/`export` 就是「模块」Module（有自己的作用域），啥都没有就是「脚本」Script（全局污染）。

- 一个 .ts 文件，有没有 `import/export`，决定它是模块(`Module`)还是脚本(`Script`)。
  1. 有 → 模块：独立作用域，东西不外漏，也看不到别人全局的。
  2. 没有 → 脚本：全局作用域，顶层声明全漏到全局，谁都能用。

```TypeScript
// 可以导出一个空对象
export {}
```

#### JS

JS 原生**怎么决定**一个文件是脚本还是模块？

**靠外部信号（out-of-band signaling），不是靠文件内容自动猜。** 也就是说 JS 引擎要求宿主环境明确告诉它「这份代码按脚本还是模块解析」：

- **浏览器里** ：`<script>` 标签**不加** `type="module"` → 按脚本执行；**加了** `type="module"` → 按模块执行。
- **Node.js 里** ：文件后缀 `.mjs` → 模块；`.cjs` → CommonJS；`.js` 看最近 `package.json` 的 `"type": "module"` 字段。

**重点** ：JS 原生 **不看你的文件里有没有 import/export 来判断身份** ——loader 是靠**标签属性 / 文件后缀 / package.json**这些文件外的信号决定的。你要是在 `<script>`（无 `type="module"`）里写 `export`，浏览器会 **直接报语法错** ——因为脚本模式根本不认这个语法。

### moduleDetection

[160-module-detection-force.test/tsconfig.json](./160-module-detection-force.test/tsconfig.json)

moduleDetection 是项目级的总闸——不用一个个文件加 export {}，在 tsconfig 里一句话让所有文件都按模块处理。

设成 `force` 之后，TS 不再看文件内容里有没有 `import/export`——每个 `.ts` 文件都被当作模块处理，各自拥有独立作用域，顶层声明不再漏进全局。
效果等价于：给项目里每一个文件都自动补了一个隐形的 `export {}`。

**但是对.d.ts声明文件不会生效**

```json
"moduleDetection": "force"
```

| **值**                | **行为**                                                                   |
| --------------------- | -------------------------------------------------------------------------- |
| **`"auto"`** （默认） | 用启发式：有顶层 import/export → 模块；没有 → 脚本。就是上一题讲的那套     |
| **`"legacy"`**        | 更老的行为：除了 import/export，还额外看 JSX、`module`编译目标等线索来判断 |
| **`"force"`**         | **一刀切：所有文件统统当模块** ，不管有没有 import/export                  |

### 声明文件`.d.ts`

1. 声明文件也分`Module` 和 `Scripts`
2. 但是重点是可以为`js`声明类型`.d.ts`

#### 处理js

`include` 负责「让 `.d.ts`被看见」，`allowJs` 负责「让`.js`能被解析、并接受`.d.ts` 配对」。缺一个都不成立。

```JSON
{
  "compilerOptions": {
    "allowJs": true,        // ← 关键：允许把 .js 当解析目标
    "noEmit": true,
    "strict": true,
    "moduleResolution": "Bundler"
  },
  "include": ["src/**/*"]   // ← 确保覆盖 src 下的 .d.ts
}
```

##### .d.ts 能被配上的四个硬条件

1. 同名

```Markdown
- 要求：声明文件与 JS 文件同名（`example.d.ts` ↔ `example.js`）
- 原理：TS 解析 `./example` 时按 `example.ts` → `.tsx` → `.d.ts` → `.js` 顺序找，
  同名才会在落到 .js 之前命中 .d.ts
- 不满足：找不到搭档，滑到 .js → 报「隐式 any」
```

2. 同目录

```Markdown
- 要求：.d.ts 与 .js 放在同一目录（都在 src/）
- 原理：相对导入 `./example` 只在同目录解析，声明必须和它描述的 JS 肩并肩
- 不满足：一个在 src/、一个在 dist/ → 配不上
```

3. 被 tsconfig 纳入编译（include 覆盖到它）

```Markdown
- 要求：tsconfig 的 include / files 覆盖到这个 .d.ts，且开启 `allowJs: true`
- 原理：不在编译候选池里的文件，TS 根本「看不见」，查找时直接跳过
- 不满足：最常见真凶！.d.ts 存在但没进候选池 → 一路滑到 .js 报错
- 配套：新建的 .d.ts 有时还要 `Restart TS Server` 让语言服务器重新索引
```

4. 是模块（有顶层 import / export）

```Markdown
- 要求：.d.ts 里至少有顶层 `export`（`export {}` / `export function` / `export interface` 都行）
- 原理：无 import/export 的 .d.ts 被当成「脚本」，其内容进全局而非模块导出，
  `import { x } from './example'` 就拿不到具名导出
- 不满足：文件身份错判，导出对不上
```

## 目录

- [x] Understanding Modules and Scripts in TypeScript
- [x] Enforcing Module Usage in TypeScript
- [x] Declaration Files in TypeScript
- [x] Declaration Files Can Be Modules or Scripts
- [x] Using Declaration Files with JavaScript in TypeScript
- [ ] Type Variables Declared Elsewhere
- [ ] Global Scope Declarations in TypeScript
