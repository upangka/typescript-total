# Unions and Narrowing

## 核心总结

**TS 有「类型层」和「值层」两套平行宇宙**

### Literal types

**模板字面量类型** （Template Literal Types），TS 4.1 引入。`${}` 里只能放类型，不能放值,遇到联合类型会**自动做笛卡尔积展开**

Literal type与宽类型`(string & {})` `string & {}` = 「仍然是 string，但骗过类型缩减，让前面的字面量不被吞掉」。它的唯一作用就是保留 IDE 自动补全，运行时和普通 string 毫无区别

### Type Narrowing

> 一个联合类型，在某个代码路径上变窄了

1. `typeof`+ `if statement`收窄类型
2. `map.has`不足以收紧`map.get`
3. `throw` 式的控制流收窄
4. `in` 控制

### `unknown`

往**上**走自由（任何值 → `unknown` 合法），往**下**走必须证明。

**先证明，再使用** ，而证明的工具就是 `typeof` / `instanceof` / `in` 这三把。`typeof`、`instanceof`、`in`——三个都是运行时真会执行的运算符。区别只在：JS 里它们返回个 boolean 给你自己用，TS 里编译器多看了一眼，顺手把类型**收窄**了。

### `never`

`never` 处于最底层，能赋给任何人，但是反过来不行。

在联合类型中`never会被消除`: `type Example = string | never`。用于返回`constid=params.id||throwError("No id provided")` from [067-introduction-to-never.test.ts](./067-introduction-to-never.test.ts)

![](./images/never-unknown.png)

###. 不同作用域收窄

把属性接成 const，锁死，定义成不变性 [071-narrowing-in-different-scopes.test.ts](./071-narrowing-in-different-scopes.test.ts)

### `Discriminated Union（可辨识联合）`

- Discriminated Object

**判别符（discriminant）** ：一个所有成员**共有**的属性 [074-intro-to-discriminated-unions.test.ts](./074-intro-to-discriminated-unions.test.ts)

先收窄，再解构 [075-destructuring-a-discriminated-union.test.ts](./075-destructuring-a-discriminated-union.test.ts)

- Discriminated Tuple

解构会有关联性 `typeApiResponse= ["success", User[]] | ["error", string]` From [078-destructuring-a-discriminated-tuple.test.ts](./078-destructuring-a-discriminated-tuple.test.ts)

- Discriminated 默认行为: [080-adding-defaults-to-discriminated-union.test.ts](./080-adding-defaults-to-discriminated-union.test.ts)

---

## 目录

- [x] Handling Null Values in TypeScript
- [x] Diving Deeper into Unions and Assignability
- [x] Restricting Function Parameters
- [x] Literal Type Assignability
- [x] Combining Union Types in TypeScript
- [x] How Big Can a Union Be?
- [x] Resolving Literal Types to Wider Types
- [x] Narrowing Unions with `typeof`
- [x] Conditional Narrowing in TypeScript
- [x] Narrowing with Boolean Won't Work
- [x] Gotchas When Narrowing a Map in TypeScript
- [x] Narrowing by Throwing Errors
- [x] Narrowing with `in` Statements
- [x] Introducing the Unknown Type in TypeScript
- [x] Dealing with Unknown Errors in TypeScript
- [x] Narrowing Unknown in a Large Conditional Statement
- [x] Introducing the `never` Type in TypeScript
- [x] Solving the Never Type in TypeScript
- [x] Narrowing Return Types with TypeScript
- [x] Narrowing in Different Scopes
- [x] Reusable Type Guards
- [x] Handling Separate But Related Types
- [x] Destructuring a Discriminated Union in TypeScript
- [x] Narrowing a Discriminated Union with a Switch
- [x] The switch (true) Pattern in TypeScript
- [x] Refining Types with Discriminated Unions of Tuples
- [x] Discriminated Booleans
- [x] Adding Defaults to a Discriminated Union
- [x] Should You Provide Function Return Types?
