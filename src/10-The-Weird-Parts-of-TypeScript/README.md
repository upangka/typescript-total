# The Weird Parts of TypeScript

> TypeScript 的怪异部分：反直觉的、容易被误解的、或者是底层运行机制比较特殊的语言特性

## 核心

### `{}`类型

{} 作为类型，语义不是「一个没有属性的空对象」，而是「任何可以被当成对象来用的值」——说人话：任何非 null、非 undefined 的值。

[150-empty-object-type.test.ts](./150-empty-object-type.test.ts)

```typescript
const acceptAnythingExceptNullOrUndefined = (input: {}) => {}
```

![](./images/any-type.png)

#### 只接受`{}`对象

> 一句话需求：一个「除了光秃秃的 {}，啥都不收」的类型

[151-truly-empty-object.test.ts](./151-truly-empty-object.test.ts)

```typescript
const acceptOnlyEmptyObject = (input: Record<PropertyKey, never>) => {}
```

### 多余属性

> TypeScript 对「直接写在目标位置的对象字面量」会多查一道——多出来的属性揪出来报错；但如果这个对象先存进了变量再传，这道多查就跳过，只按普通的`结构够不够用`判断。(**新鲜度**)

TypeScript的Assignability模型

[152-excess-properties-warnings.test.ts](./152-excess-properties-warnings.test.ts)

#### Function

「多余」是相对「目标类型」而言的——目标类型都不存在，何来「多余」？ 所以 age 安安稳稳待着，不报错。

[153-excess-properties-warnings-in-functions.test.ts](./153-excess-properties-warnings-in-functions.test.ts)

```typescript
// 没有目标类型
const usersWithIds: User[] = users.map((user, index) => ({
  ...user,
  id: index,
  // 允许，不报错
  age: 30,
}))

// 有目标类型，报错
const usersWithIds: User[] = users.map((user, index): User => ({
  ...user,
  id: index,
  // 报错
  age: 30,
}))
```

## 目录

- [x] Accept Anything Except Null or Undefined
- [x] Typing a Truly Empty Object
- [x] Excess Property Warnings in TypeScript
- [x] Excess Properties in Functions
- [ ] Object.keys and Object.entries in TypeScript
- [ ] Iterating Over Object Keys in TypeScript
- [ ] Evolving Types using the `any` type
- [ ] The Evolving `any` and Arrays
- [ ] Function Parameter Comparisons in TypeScript
- [ ] Typing Functions with Object Params
- [ ] Properly Typing an Object of Functions
- [ ] Unions of Function Return Types
- [ ] Annotating the Errors Thrown by a Function
