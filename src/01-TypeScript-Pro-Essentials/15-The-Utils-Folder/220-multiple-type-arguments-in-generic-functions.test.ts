/* eslint-disable @typescript-eslint/require-await */
import { Equal, Expect } from "@total-typescript/helpers"
import { expect, it } from "vitest"

type PromiseFunc<TArgs extends unknown[], TResult> = (
  ...args: TArgs
) => Promise<TResult>

const safeFunction =
  <TArgs extends unknown[], TResult>(func: PromiseFunc<TArgs, TResult>) =>
  async (...args: TArgs) => {
    try {
      const result = await func(...args)
      return result
    } catch (e) {
      if (e instanceof Error) {
        return e
      }
      throw e
    }
  }

it("should return an error if the function throws", async () => {
  const func = safeFunction(async () => {
    if (Math.random() > 0.5) {
      throw new Error("Something went wrong")
    }
    return 123
  })

  type test1 = Expect<Equal<typeof func, () => Promise<Error | number>>>

  const result = await func()

  type test2 = Expect<Equal<typeof result, Error | number>>
})

it("should return the result if the function succeeds", async () => {
  // typeof func 是 const func: (name: string, id: number) => Promise<string | Error>
  const func = safeFunction((name: string, id: number) => {
    return Promise.resolve(`hello ${name} - ${id}`)
  })

  type test1 = Expect<
    Equal<typeof func, (name: string, id: number) => Promise<Error | string>>
  >

  const result = await func("Pkmer", 8)

  type test2 = Expect<Equal<typeof result, string | Error>>

  expect(result).toEqual("hello world")
})
