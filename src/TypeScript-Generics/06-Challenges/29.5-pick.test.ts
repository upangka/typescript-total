import { expect, it } from "vitest"
import { Equal, Expect } from "@total-typescript/helpers"

// const pick = <T extends Record<string, U>, TKey extends keyof T, U>(
//   obj: T,
//   picked: TKey[],
// ) => {
//   return picked.reduce<Record<string, U>>((acc, key) => {
//     acc[key] = obj[key]
//     return acc
//   }, {})
// }

const pick = <T, TKey extends keyof T>(obj: T, picked: TKey[]) => {
  return picked.reduce(
    (acc, key) => {
      acc[key] = obj[key]
      return acc
    },
    {} as Pick<T, TKey>, // 告诉编译器「这空壳最终会长成 Pick」
  )
}

// const pick = <T, TKey extends keyof T>(obj: T, picked: TKey[]) => {
//   return picked.reduce<Pick<T, TKey>>((acc, key) => {
//     acc[key] = obj[key]
//     return acc
//   }, {})
// }

it("Should pick the keys from the object", () => {
  const result = pick(
    {
      a: 1,
      b: 2,
      c: 3,
    },
    ["a", "b"],
  )

  expect(result).toEqual({ a: 1, b: 2 })

  type test = Expect<Equal<typeof result, { a: number; b: number }>>
})

it("Should not allow you to pass keys which do not exist in the object", () => {
  pick(
    {
      a: 1,
      b: 2,
      c: 3,
    },
    [
      "a",
      "b",
      // @ts-expect-error 不应该含有其他属性
      "d",
    ],
  )
})
