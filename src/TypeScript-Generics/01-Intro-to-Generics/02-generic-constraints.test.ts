import { it } from "vitest"
import { Equal, Expect } from "@total-typescript/helpers"

export const returnWhatIPassIn = <T extends string>(t: T) => t

it("Should ONLY allow strings to be passed in", () => {
  const a = returnWhatIPassIn("a")

  type test1 = Expect<Equal<typeof a, "a">>

  // @ts-expect-error 只允许传递字符串
  returnWhatIPassIn(1)

  // @ts-expect-error 只允许传递字符串
  returnWhatIPassIn(true)

  // @ts-expect-error 只允许传递字符串
  returnWhatIPassIn({
    foo: "bar",
  })
})
