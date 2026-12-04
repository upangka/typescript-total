import { expect, it } from "vitest"
import { Equal, Expect } from "@total-typescript/helpers"

// union types
type GeneratorType<R> =
  | (() => R)
  | {
      run: () => R
    }
// function runGenerator<R>(generator: GeneratorType<R>) {
//   if (typeof generator === "function") {
//     return generator()
//   }
//   return generator.run()
// }

// Function overloads
function runGenerator<R>(generator: () => R): R
function runGenerator<R>(generator: { run: () => R }): R
function runGenerator<R>(generator: GeneratorType<R>) {
  if (typeof generator === "function") {
    return generator()
  }
  return generator.run()
}

it("Should accept an object where the generator is a function", () => {
  const result = runGenerator({
    run: () => "hello",
  })

  expect(result).toBe("hello")

  type test1 = Expect<Equal<typeof result, string>>
})

it("Should accept an object where the generator is a function", () => {
  const result = runGenerator(() => "hello")

  expect(result).toBe("hello")

  type test1 = Expect<Equal<typeof result, string>>
})
