# Configuring TypeScript

## `tsconfig.json`属性汇总

| 属性                                 | 笔记                                                                                                              |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| moduleDetection                      | [11-Modules-Scripts-and-Declaration-Files](../11-Modules-Scripts-and-Declaration-Files/README.md#moduledetection) |
| target/lib                           | [12-Types-You-Dont-Control](../12-Types-You-Dont-Control/README.md#lib)                                           |
| skiplibcheck                         | [12-Types-You-Dont-Control](../12-Types-You-Dont-Control/README.md#skiplibcheck不检查dts)                         |
| isolatedModules/verbatimModuleSyntax |                                                                                                                   |
| noUncheckedIndexedAccess             |                                                                                                                   |

## 核心

### isolatedModules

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

## 目录

- [x] Recommended Base Configuration
- [x] Understanding Isolated Modules in TypeScript
- [x] Index Access Settings
- [ ] Using TypeScript as a Linter
- [ ] Module NodeNext with Extensions
- [ ] The moduleResolution Option in tsconfig.json
- [ ] NodeNext vs. Preserve Module Resolution in TypeScript
- [ ] Enforcing Import Syntax
- [ ] Verbatim Module Syntax Enforces Import Type
- [ ] Understanding lib and target in TypeScript Configuration
- [ ] Bundle Your Code for Library Use
- [ ] Navigate to Source Files Instead of Declaration Files
- [ ] Configure JSX Support in TypeScript
- [ ] Multiple TypeScript Configurations
- [ ] Globals are Tied to a Single Configuration
- [ ] Share Configuration Across Multiple tsconfig Files
- [ ] TypeScript Project References
