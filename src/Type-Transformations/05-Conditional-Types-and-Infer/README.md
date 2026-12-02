# Conditional Types and Infer

关于泛型：捕获（Value），贯通(锁死传递)，提取（infer）
Template Literal Type能够很好与Conditional Type协同工作

**条件类型是“延迟求值”**

## 核心

| 内容                                                       | 代码                                                                                           | 等级 |
| :--------------------------------------------------------- | :--------------------------------------------------------------------------------------------- | ---- |
| ✅️Add Conditional Logic to a Type Helper                   | [21-conditional-types.test.ts](./21-conditional-types.test.ts)                                 | 5    |
| ✅️Refine Conditional Logic in a Type Helper                | [22-returning-never.test.ts](./22-returning-never.test.ts)                                     | 5    |
| ✅️How TypeScript Added Conditional Types                   |                                                                                                |      |
| ✅️Introducing infer for Conditional Logic                  | [23-infer-with-raw-values.test.ts](./23-infer-with-raw-values.test.ts)                         | 5    |
| ✅️Extract Type Arguments to Another Type Helper            | [24-infer-with-generics.test.ts](./24-infer-with-generics.test.ts)                             | 5    |
| ✅️Extract Parts of a String with a Template Literal        | [25-template-literal-value-extraction.test.ts](./25-template-literal-value-extraction.test.ts) | 5    |
| ✅️Template Literal Types Were Nearly Regexes               |                                                                                                |      |
| ✅️Extract the Result of an Async Function                  | [26-get-result-from-async-function.test.ts](./26-get-result-from-async-function.test.ts)       | 5    |
| ✅️Extract the Result From Several Possible Function Shapes | [27-infer-in-union-types.test.ts](./27-infer-in-union-types.test.ts)                           | 5    |
| ✅️Distributivity in Conditional Types                      | [28-distributive-conditional-types.test.ts](./28-distributive-conditional-types.test.ts)       | 5    |

### infer

关于泛型：捕获（Value），贯通(锁死传递)，提取（infer）

在条件类型中进行模式匹配(Pattern Match), 提取(extract)新的类型

```TypeScript
type GetDataValue<T> = T extends { data: any } ? T["data"] : never
type GetDataValue<T> = T extends { data: infer TData } ? TData : never
```

### Distributivity（分配性）

**条件类型左边是裸类型参数时，联合会被拆开逐个判断**

[28-distributive-conditional-types.test.ts](./28-distributive-conditional-types.test.ts)

```TypeScript
type Fruit = "apple" | "banana" | "orange"
type AppleOrBanana = Fruit extends "apple" | "banana" ? Fruit : never
```

这里 `Fruit` 是一个 **具体的联合类型** ，不是类型参数。条件类型 `X extends Y ? A : B` 在 `X` 不是裸类型参数时， **不会逐个成员分配** ，而是把 `Fruit` 整体拿去和 `"apple" | "banana"` 比较。所以条件为 false，结果是 `never`

> **当条件类型的形式是 `T extends U ? X : Y`，且 `T` 是裸类型参数时，如果 `T` 是联合类型，TypeScript 会把联合拆开，对每个成员分别求值，再把结果合并成联合。**

```TypeScript
type GetAppleOrBanana<T> = T extends "apple" | "banana" ? T : never
type AppleOrBanana = GetAppleOrBanana<Fruit>
```

这里 `T` 是 **裸类型参数** ，条件类型会对 `T` 的联合成员 **逐个分配** ，等价于：

```TypeScript
type AppleOrBanana =
  | GetAppleOrBanana<"apple">
  | GetAppleOrBanana<"banana">
  | GetAppleOrBanana<"orange">
```

第二种写法

```TypeScript
type AppleOrBanana = Fruit extends infer T
  ? T extends "apple" | "banana"
    ? T
    : never
  : never
```

**第一层** ：`Fruit extends infer T ? ... : never`。`infer T` 的作用是"把 `Fruit` 的类型捕获到 `T` 里"。这里 `Fruit` 不是裸类型参数，所以 **第一层不分配** ，`T` 被推断为整个 `"apple" | "banana" | "orange"`。由于 `Fruit extends infer T` 恒为 true（任何类型都能 infer 成自己），进入 true 分支。

**第二层** ：`T extends "apple" | "banana" ? T : never`。注意此时 `T` 是 **裸类型参数** （它是由 `infer` 引入的类型变量），所以 **这一层会分配** ：

## 目录

- [x] Add Conditional Logic to a Type Helper
- [x] Refine Conditional Logic in a Type Helper
- [x] How TypeScript Added Conditional Types
- [x] Introducing infer for Conditional Logic
- [x] Extract Type Arguments to Another Type Helper
- [x] Extract Parts of a String with a Template Literal
- [x] Template Literal Types Were Nearly Regexes
- [x] Extract the Result of an Async Function
- [x] Extract the Result From Several Possible Function Shapes
- [x] Distributivity in Conditional Types
