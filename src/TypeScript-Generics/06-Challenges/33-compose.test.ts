import { expect, it } from "vitest"
import { Equal, Expect } from "@total-typescript/helpers"

// 不同的输入和输出很适合使用Function overloads
type Func<P, R> = (input: P) => R

function compose<T1, T2>(f1: Func<T1, T2>): Func<T1, T2>
function compose<T1, T2, T3>(f1: Func<T1, T2>, f2: Func<T2, T3>): Func<T1, T3>
function compose<T1, T2, T3, T4>(
  f1: Func<T1, T2>,
  f2: Func<T2, T3>,
  f3: Func<T3, T4>,
): Func<T1, T4>
function compose<T1, T2, T3, T4, T5>(
  f1: Func<T1, T2>,
  f2: Func<T2, T3>,
  f3: Func<T3, T4>,
  f4: Func<T4, T5>,
): Func<T1, T5>
function compose(...funcs: Array<(input: any) => any>) {
  return (input: any) => {
    return funcs.reduce<unknown>((acc, fn) => fn(acc), input)
  }
}

const addOne = (num: number) => {
  return num + 1
}

// function compose<number, number, number, string>
//      (f1: Func<number, number>,
//       f2: Func<number, number>,
//       f3: Func<number, string>): Func<number, string>
const addTwoAndStringify = compose(addOne, addOne, String)

it("Should compose multiple functions together", () => {
  const result = addTwoAndStringify(4)

  expect(result).toEqual("6")

  type tests = [Expect<Equal<typeof result, string>>]
})

it("Should error when the input to a function is not typed correctly", () => {
  const stringifyThenAddOne = compose(
    // addOne takes in a number - so it shouldn't be allowed after
    // a function that returns a string!
    // @ts-expect-error addOne不接受字符串
    String,
    addOne,
  )
})

/**  hover on compose
function compose<string, number, number, number, string>
      (f1: Func<string, number>, 
       f2: Func<number, number>, 
       f3: Func<number, number>, 
       f4: Func<number, string>): Func<string, string>
*/
const f = compose(parseInt, addOne, addOne, String)
