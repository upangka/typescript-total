# Intro to Generics

## 核心

| 内容                                       | 代码                                                                                 | 等级 |
| :----------------------------------------- | :----------------------------------------------------------------------------------- | ---- |
| ✅️TypeScript Generics Workshop Welcome     |                                                                                      |      |
| ✅️Typing Functions with Generics           | [01-return-what-i-pass-in.test.ts](./01-return-what-i-pass-in.test.ts)               | 5    |
| ✅️Restricting Generic Argument Types       | [02-generic-constraints.test.ts](./02-generic-constraints.test.ts)                   | 2    |
| ✅️Typing Independent Parameters            | [03-multiple-generics.test.ts](./03-multiple-generics.test.ts)                       | 5    |
| ✅️Approaches for Typing Object Parameters  | [04-multiple-generics-per-object.test.ts](./04-multiple-generics-per-object.test.ts) | 3    |
| ✅️Generic Functions in Excalidraw          |                                                                                      |      |
| ✅️Generics in Classes                      | [05-generics-in-classes.test.ts](./05-generics-in-classes.test.ts)                   | 2    |
| ✅️Generic Mapper Function                  | [06-generic-mapper.test.ts](./06-generic-mapper.test.ts)                             | 3    |
| ✅️The Importance of Generics in TypeScript |                                                                                      |      |

### Typing Functions with Generics

[01-return-what-i-pass-in.test.ts](./01-return-what-i-pass-in.test.ts)

`ReturnWhatIPassIn<T> = T` 是类型层的东西——它不做「值 → 类型」的推断，只做「类型 → 类型」的代入。T 传进去是啥，出来就是啥，一个字都不改。拓宽这整件事，根本没机会发生。

```typescript
值层：returnWhatIPassIn("pkmer")              →  "pkmer"          ← 顶层字面量，类型参数 T 保住
值层：returnWhatIPassIn({ name: "pkmer" })    →  { name: string } ← 属性位置可变，拓宽
类型层：ReturnWhatIPassIn<"pkmer">            →  "pkmer"          ← 纯代入，不拓宽
类型层：ReturnWhatIPassIn<{ name: "pkmer" }>  →  { name: "pkmer" }← 纯代入，不拓宽
```

> `ReturnWhatIPassIn<T> = T` 是纯类型代入，不做值推断，所以没有拓宽——传 1 得 1，传 `{name:"pkmer"}` 得 `{name:"pkmer"}`，你写啥字面的就是啥。值层函数 `returnWhatIPassIn` 要从实参推断 T，才会在可变位置触发拓宽，把 "pkmer" 松成 string。差别不在名字、不在 T，在于「有没有经过值→类型的推断」。

```typescript
const returnWhatIPassIn = <T>(t: T) => {
  return t
}

const one = returnWhatIPassIn(1)
const pkmer = returnWhatIPassIn("pkmer")
const person = returnWhatIPassIn({ name: "pkmer" })

type tests = [
  Expect<Equal<typeof one, 1>>,
  Expect<Equal<typeof pkmer, "pkmer">>,
  Expect<Equal<typeof person, { name: string }>>, // 注意这里拓宽了
]

// 泛型type helper 这里更体现泛型工具类像一个函数一样，吃进去一个类型，吐出一个类型
type ReturnWhatIPassIn<T> = T

type tests2 = [
  Expect<Equal<ReturnWhatIPassIn<1>, 1>>,
  Expect<Equal<ReturnWhatIPassIn<"pkmer">, "pkmer">>,
  Expect<Equal<ReturnWhatIPassIn<{ name: string }>, { name: string }>>, // 这里与上面不同
  Expect<Equal<ReturnWhatIPassIn<{ name: "pkmer" }>, { name: "pkmer" }>>, // 这里与上面不同
]
```

### `extends`收窄

Typing Independent Parameters

[03-multiple-generics.test.ts](./03-multiple-generics.test.ts)

extends 给编译器下了「往窄了推」的指令 [03-The-Art-of-Type-Arguments#literal-inference-in-generics](../03-The-Art-of-Type-Arguments/README.md)

`extends string / extends number` 这种原始类型约束，像一个「保留字面量」的开关：它告诉编译器「往最窄的合法类型推」，于是 "a" 保成 "a"、1 保成 1。去掉约束，编译器没这个指令，在构造对象返回值的场景里就默认拓宽成 `string/number`。

```typescript
returnBothOfWhatIPassIn("a", 1) // 无约束   → { a: string; b: number }
returnBothOfWhatIPassIn2("a", 1) // 有约束   → { a: "a";   b: 1      }

const returnBothOfWhatIPassIn = <TFirst, TSecond>(a: TFirst, b: TSecond) => {
  return {
    a,
    b,
  }
}

const returnBothOfWhatIPassIn2 = <
  TFirst extends string,
  TSecond extends number,
>(
  a: TFirst,
  b: TSecond,
) => {
  return {
    a,
    b,
  }
}
```

---

### Approaches for Typing Object Parameters

给对象参数声明泛型

[04-multiple-generics-per-object.test.ts](./04-multiple-generics-per-object.test.ts)

```typescript
const returnBothOfWhatIPassIn = <T, K>(params: { a: T; b: K }) => {
  return {
    first: params.a,
    second: params.b,
  }
}

// 抽离出一个Type Helper
type Params<T1, T2> = {
  a: T1
  b: T2
}

const returnBothOfWhatIPassIn = <T, K>(params: Params<T, K>) => {
  return {
    first: params.a,
    second: params.b,
  }
}
```

## 目录

- [x] TypeScript Generics Workshop Welcome
- [x] Typing Functions with Generics
- [x] Restricting Generic Argument Types
- [x] Typing Independent Parameters
- [x] Approaches for Typing Object Parameters
- [x] Generic Functions in Excalidraw
- [x] Generics in Classes
- [x] Generic Mapper Function
- [x] The Importance of Generics in TypeScript
