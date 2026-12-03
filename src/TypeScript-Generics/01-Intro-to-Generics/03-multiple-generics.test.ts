import { expect, it } from "vitest"
import { Equal, Expect } from "@total-typescript/helpers"

const returnBothOfWhatIPassIn = <TFirst, TSecond>(a: TFirst, b: TSecond) => {
  return {
    a,
    b,
  }
}
// 收窄类型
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

it("Should return an object of the arguments you pass", () => {
  const result = returnBothOfWhatIPassIn("a", 1)
  const result2 = returnBothOfWhatIPassIn2("a", 1)

  expect(result).toEqual({
    a: "a",
    b: 1,
  })

  type test = [
    Expect<
      Equal<
        typeof result,
        {
          a: string
          b: number
        }
      >
    >,
    Expect<
      Equal<
        typeof result2,
        {
          a: "a"
          b: 1
        }
      >
    >,
  ]
})
