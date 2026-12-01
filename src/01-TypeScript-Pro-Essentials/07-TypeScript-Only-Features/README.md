# TypeScript Only Features

## 重点

> 以下都是TS的特性，但是不建议使用，还是优先JS的特性优先

enum特性会产生中间产物

## 核心

### Parameter Properties(参数属性)

[117-parameter-properties.explainer.ts](./117-parameter-properties.explainer.ts)

只要在构造函数参数前加**访问修饰符**或 `readonly`，就会触发这个简写：

- `public`（默认，外部可访问）
- `private`（仅类内部，编译期检查，你图里用的这个）
- `protected`（类及子类）
- `readonly`（不可变，常组合用如 `private readonly`）

```TypeScript
class CanvasNode {
  constructor(readonly x: number, private y: number) {}
}

// 编译之后的js
"use strict";
class CanvasNode {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }
}
```

### enum

从 `readonly` → `private/#` → `this` → `implements` → `override` → `参数属性` → `枚举`第TS特性，摸的全是“TS 编译期 vs JS 运行期”的边界。枚举是这条线上最“重”的一个——它既不是纯类型（**有运行期产物**），又不是纯 JS（TS 独有语法），卡在中间最尴尬。
联合类型 + as const 是“回归纯类型”的解法：类型归类型（编译期消失），值归值（普通对象），各归各位，不越界。

[118-enums.test.ts](./118-enums.test.ts)
[119-string-enums.test.ts](./119-string-enums.test.ts)

用[值与类型同名共存 + 索引访问类型](../08-Deriving-Types-From-Values/137-pass-keyof-into-an-indexed-access-type.test.ts)来替代`enum`

```typescript
const Method = { GET: "GET", POST: "POST" } as const
type Method = (typeof Method)[keyof typeof Method] // "GET" | "POST"
Method.GET

//  左边类型系统   右边值系统
const t: Method = Method.GET
```

## 目录

- [x] Intro to TypeScript-only Features
- [x] Parameter Properties in TypeScript
- [x] Working with Enums in TypeScript
- [x] String Enums in TypeScript
- [x] Const Enums in TypeScript
- [x] Namespaces in TypeScript
- [x] Merging Namespaces in TypeScript
- [x] Declaration Merging with Interfaces Inside of Namespaces
- [x] When to Prefer ES Features to TS Features
