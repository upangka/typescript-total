# Intro to Generics

## 核心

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

// 泛型type helper
type ReturnWhatIPassIn<T> = T

type tests2 = [
  Expect<Equal<ReturnWhatIPassIn<1>, 1>>,
  Expect<Equal<ReturnWhatIPassIn<"pkmer">, "pkmer">>,
  Expect<Equal<ReturnWhatIPassIn<{ name: string }>, { name: string }>>, // 这里与上面不同
  Expect<Equal<ReturnWhatIPassIn<{ name: "pkmer" }>, { name: "pkmer" }>>, // 这里与上面不同
]
```

## 目录

- [ ] TypeScript Generics Workshop Welcome
- [ ] Typing Functions with Generics
- [ ] Restricting Generic Argument Types
- [ ] Typing Independent Parameters
- [ ] Approaches for Typing Object Parameters
- [ ] Generic Functions in Excalidraw
- [ ] Generics in Classes
- [ ] Generic Mapper Function
- [ ] The Importance of Generics in TypeScript
