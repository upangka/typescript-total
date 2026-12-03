import { expect, it } from "vitest"
import { Equal, Expect } from "@total-typescript/helpers"

// const returnBothOfWhatIPassIn = <T, K>(params: { a: T; b: K }) => {
//   return {
//     first: params.a,
//     second: params.b,
//   }
// }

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

it("Should return an object where a -> first and b -> second", () => {
  const result = returnBothOfWhatIPassIn({
    a: "a",
    b: 1,
  })

  expect(result).toEqual({
    first: "a",
    second: 1,
  })

  type test1 = Expect<
    Equal<
      typeof result,
      {
        first: string
        second: number
      }
    >
  >
})
