# Mutability（**可变性）**

## 内置

`Readonly`

## 核心

1. `let` 与 `const`
   let: 可变→拓宽
   const: 不可变→字面量窄类型
   [097-let-and-const-inference.test.ts](./097-let-and-const-inference.test.ts)

- `对象属性类型推断`，也要处理拓宽/收窄的情况。[098-object-property-inference.test.ts](./098-object-property-inference.test.ts)，`as const`或者直接添加类型标注

2. `readonly` and `ReadOnly`

对象属性只读控制。Readonly`<T>` = 给每个属性挂 readonly，让属性只读不可写 [100-readonly-type-helper.test.ts](./100-readonly-type-helper.test.ts)

3. `as const`深度readonly
   `Object.freeze` 是“运行期浅冻 + 类型只加第一层 readonly、不锁字面量”；`as const` 是“编译期深只读 + 锁字面量、运行期零作用” [102-as-const-vs-object-freeze.test.ts](./102-as-const-vs-object-freeze.test.ts)

## 目录

- [x] Fixing a Type Assignment Inference Error
- [x] Object Property Inference
- [x] Creating Read-only Properties
- [x] Using a Type Helper to Create Read-only Properties
- [x] Deeply Apply Read-only Properties to an Object in TypeScript
- [ ] Comparing Object.freeze with as const
- [ ] Prevent Array Mutation in TypeScript
- [ ] Distinguishing Assignability Between Read-Only and Mutable Arrays
- [ ] Fixing Unsafe Tuples
- [ ] Use the ts-reset Library to Improve Readonly Array Handling in TypeScript
- [ ] Improve Type Inference for an Async Function
- [ ] Infer Strings as Their Literal Types in Objects with as const
