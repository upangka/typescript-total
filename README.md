# Target

学「用类型系统精确表达业务约束」这件事，类型建模才是终点

## AI时代下的TypeScript

从“人类 DX”到“验证成本”

**类型是写给人类开发者看的，人类不写了，类型就多余了。** 但真实情况恰恰相反：**正因为人类不再亲手写每一行代码，我们才更需要一种机器可读、可自动验证的“契约”，来约束和检查 AI 的产出。** TypeScript 的类型系统，就是这个契约最轻量、生态最成熟的实现形式。它从“提升人类编码幸福感的工具”，转变成了 **“管理 AI 编码风险的基础设施”**

在传统开发中，类型的好处是 **省去人类的心智负担** ——补全、跳转、重构更顺畅。在 AI 编码中，人类不再是逐行敲代码的人，而是 **审阅者和验收者** 。此时，核心成本不再是“打字速度”，而是 **“验证 AI 产出是否正确的成本”** 。

## 关键词

> 心智模型/认知模型

ascii全景图，捕获，提取，贯通

收窄，拓宽

对照表，规律

单一事实来源(Single Source Of Truth SSOT)，收拢

泛型接口+泛型函数，类型参数预填充(Partial Inference部分类型推断)

诊断(diagnosis)，掌控力

# Toc

<div align="center">
  <img src="./images/typescript-learntime.png" style="width: 60%;" alt="TypeScript Learning Times">
</div>

## TypeScript Pro Essential

<div align="center">
  <img src="./images/ts-pro-essential.png" style="width: 60%;" alt="TypeScript Pro Essentials">
</div>

1. [Essential Types And Notations](./src/01-TypeScript-Pro-Essentials/01-essential-types-and-annotations/README.md)
2. [Integrated Development Environments Superpowers](./src/01-TypeScript-Pro-Essentials/02-Integrated-Development-Environments-Superpowers/README.md)
3. [Union And Narrowing](./src/01-TypeScript-Pro-Essentials/03-Unions-and-Narrowing/README.md)
4. [Objects](./src/01-TypeScript-Pro-Essentials/04-Objects/README.md)
5. [Mutability](./src/01-TypeScript-Pro-Essentials/05-Mutability/README.md)
6. [Typescript Classes](./src/01-TypeScript-Pro-Essentials/06-Typescript-Classes/README.md)
7. [TypeScript Only Features](./src/01-TypeScript-Pro-Essentials/07-TypeScript-Only-Features/README.md)
8. [Deriving Types From Values](./src/01-TypeScript-Pro-Essentials/08-Deriving-Types-From-Values/README.md)
9. [Annotations and Assertions](./src/01-TypeScript-Pro-Essentials/09-Annotations-and-Assertions/README.md)
10. [The Weird Parts of TypeScript](./src/01-TypeScript-Pro-Essentials/10-The-Weird-Parts-of-TypeScript/README.md)
11. [Modules Scripts and Declaration Files](./src/01-TypeScript-Pro-Essentials/11-Modules-Scripts-and-Declaration-Files/README.md)
12. [Types You Don&#39;t Control](./src/01-TypeScript-Pro-Essentials/12-Types-You-Dont-Control/README.md)
13. [Configuring TypeScript](./src/01-TypeScript-Pro-Essentials/13-Configuring-TypeScript/README.md)
14. [Designing Your Types](./src/01-TypeScript-Pro-Essentials/14-Designing-Your-Types/README.md)
15. [The Utils Folder](./src/01-TypeScript-Pro-Essentials/15-The-Utils-Folder/README.md)

---

## Type Transformations

<div align="center">
  <img src="./images/type-transformations.png" style="width: 60%;" alt="Type Transformations">
</div>

1. [Inference Basics](./src/Type-Transformations/01-Inference-Basics/README.md)
2. [Unions and Indexing](./src/Type-Transformations/02-Unions-and-Indexing/README.md)
3. [Template Literals](./src/Type-Transformations/03-Template-Literals/README.md)
4. [Type Helpers](./src/Type-Transformations/04-Type-Helpers/README.md)
5. [Conditional Types and Infer](./src/Type-Transformations/05-Conditional-Types-and-Infer/README.md)
6. [Mapped Types](./src/Type-Transformations/06-Mapped-Types/README.md)
7. [Challenges](./src/Type-Transformations/07-Challenges/README.md)

---

## TypeScript Generics

<div align="center">
  <img src="./images/typescript-generics.png" style="width: 60%;" alt="TypeScript Generics">
</div>

1. [Intro to Generics](./src/TypeScript-Generics/01-Intro-to-Generics/README.md)
2. [Passing Type Arguments](./src/TypeScript-Generics/02-Passing-Type-Arguments/README.md)
3. [The Art of Type Arguments](./src/TypeScript-Generics/03-The-Art-of-Type-Arguments/README.md)
4. [Advanced Generics](./src/TypeScript-Generics/04-Advanced-Generics/README.md)
5. [Function Overloads](./src/TypeScript-Generics/05-Function-Overloads/README.md)
6. [Challenges](./src/TypeScript-Generics/06-Challenges/README.md)

---

## Advanced TypeScript Patterns

<div align="center">
  <img src="./images/advanced-typescript-patterns.png" style="width: 60%;" alt="Advanced TypeScript Patterns">
</div>

1. [Branded Types](./src/Advanced-TypeScript-Patterns/01-Branded-Types/README.md)
2. [Globals](./src/Advanced-TypeScript-Patterns/02-Globals/README.md)
3. [Type Predicates and Assertion Functions](./src/Advanced-TypeScript-Patterns/03-Type-Predicates-and-Assertion-Functions/README.md)
4. [Classes](./src/Advanced-TypeScript-Patterns/04-Classes/README.md)
5. [External Libraries](./src/Advanced-TypeScript-Patterns/05-External-Libraries/README.md)
6. [Identity Functions](./src/Advanced-TypeScript-Patterns/06-Identity-Functions/README.md)
7. [Challenges](./src/Advanced-TypeScript-Patterns/07-Challenges/README.md)

## Zod

<div align="center">
  <img src="./images/zod.png" style="width: 60%;" alt="Advanced TypeScript Patterns">
</div>

[zod](./src/zod-schema/README.md)

# 快捷链接

- [ts playground](https://www.typescriptlang.org/play/v2/)
- [totaltypescript/workshop](https://www.totaltypescript.com/workshops)
- [The Modern JavaScript](https://javascript.info/)
- [My Gitee Repo](https://gitee.com/pkmer/typescript-total)
- [My Github Repo](https://github.com/upangka/typescript-total)

# vscode常用command

1. `ESLint: Restart ESLint Server`
2. `TypeScript: Restart TS Server`

# pnpm常用命令

```Shell
pnpm i # 根据package.json安装包
pnpm add diff              # 运行时依赖
pnpm add -D @types/diff     # 类型依赖

#  -D 放前放后都行
pnpm add @types/diff -D        # 添加依赖，写进 devDependencies
pnpm i @types/diff -D          # 完全等价，i 就是 install 的缩写
```

查看版本

```Shell
> pnpm ls lodash express @types/lodash @types/express

dependencies:
express 5.3.0
lodash 4.18.1

devDependencies:
@types/express 5.0.6
@types/lodash 4.17.28
```

# tsx直接执行ts

tsx 是 TS 执行器：它内部用 esbuild 把 TS 秒转译成 JS 再用 Node 跑起来，跳过 tsc 编译那一步。你不用先 tsc 生成 .js 再 node xxx.js，直接 tsx xxx.ts 一把梭。

```Shell
npx tsx .\index.ts
```

# vitest

[zod-schema/meta-types.test.ts](./src/zod-schema/meta-types.test.ts)

```TypeScript
import { it, expect, expectTypeOf } from "vitest"


it("NumberBox.parse 接受 number 并原样返回", () => {
  expect(NumberBox.parse(42)).toBe(42)
})

it("NumberBox.parse 拒绝非 number 并抛错", () => {
  expect(() => NumberBox.parse("42")).toThrow("Need number type")
})

it("Infer 推导出 number", () => {
  expectTypeOf<R>().toEqualTypeOf<number>()
})
```

`vitest run`对于`expectTypeOf`不会生效，得使用`vitest typecheck`

## package.json脚本

[package.json](./package.json)

```json
  "scripts": {
    "test": "vitest",
    "test:run": "vitest run"
  },
```

```Shell
# 单独测试某个文件下的ts文件
pnpm test:run src/14-Designing-Your-Types

# 测试文件名有13的ts
# ✓ src/14-Designing-Your-Types/213-as-in-mapped-types.test.ts (0 test) 6ms
# ✓ src/13-Configuring-TypeScript/178.5-isolated-modules.explainer/src/types.test.ts (0 test) 6ms
pnpm test:run 13
```

# 公开API

1. [SWAPI——Star Wars API，星球大战的公开 API](https://swapi.dev/)
2. [JSONPlaceholder 假数据 REST API](https://jsonplaceholder.typicode.com/)

## 备注

```Shell
> git remote -v
github  https://github.com/upangka/typescript-total.git (fetch)
github  https://github.com/upangka/typescript-total.git (push)
origin  https://gitee.com/pkmer/typescript-total.git (fetch)
origin  https://gitee.com/pkmer/typescript-total.git (push)

origin  → gitee  （主仓库，默认 push/pull）
github  → github （备份仓库，手动推送）
```

| 目的             | 命令                   |
| ---------------- | ---------------------- |
| 推到 gitee（主） | `git push`             |
| 从 gitee 拉取    | `git pull`             |
| 备份到 github    | `git push github main` |

# End
