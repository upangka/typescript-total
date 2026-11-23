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

### `Object.keys` and `Object.entries`

TS只保证返回 string，不保证刚好是那几个键。 因为运行时的键集合，静态类型管不住。同理`Object.enteries`[154-object-keys-and-object-entries.test.ts](./154-object-keys-and-object-entries.test.ts)

TS是静态的管不住运行时

```typescript
interface User {
  id: number
  name: string
}
const big = { id: 1, name: "A", extra: true }
const u: User = big // 合法：多属性赋给少属性
Object.keys(u) // 运行时返回 ["id", "name", "extra"]
```

#### iterator

[154.6-iterating-over-objects.test.ts](./154.6-iterating-over-objects.test.ts)

```typescript
// 添加as断言
function printUser(user: User) {
  Object.keys(user).forEach((key) => {
    console.log(user[key as keyof User])
  })
}

// 更加通用的写法
function printObj(obj: Record<string, any>) {
  Object.keys(obj).forEach((key) => console.log(obj[key]))
}

const printUser = printObj
```

### 演化式 any(`evolving any`)

> 一个 let 变量，既没有类型注解、也没有初始值 → 它先拿到一个「隐式 any」，但 TS 会盯着后面的赋值，每赋值一次，就把它的类型更新成「当前赋的值的类型」。

[154.8-evolving-any.test.ts](./154.8-evolving-any.test.ts)

#### array

数组是 `push` 一次、类型就「累加」一次，越推越宽、合成联合。

[154.9-evolving-any-arrays.test.ts](./154.9-evolving-any-arrays.test.ts)

## 目录

- [x] Accept Anything Except Null or Undefined
- [x] Typing a Truly Empty Object
- [x] Excess Property Warnings in TypeScript
- [x] Excess Properties in Functions
- [x] Object.keys and Object.entries in TypeScript
- [x] Iterating Over Object Keys in TypeScript
- [x] Evolving Types using the `any` type
- [ ] The Evolving `any` and Arrays
- [ ] Function Parameter Comparisons in TypeScript
- [ ] Typing Functions with Object Params
- [ ] Properly Typing an Object of Functions
- [ ] Unions of Function Return Types
- [ ] Annotating the Errors Thrown by a Function
