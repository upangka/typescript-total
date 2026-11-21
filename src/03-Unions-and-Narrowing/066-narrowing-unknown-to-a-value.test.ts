import { Equal, Expect } from "@total-typescript/helpers"
import { expect, it } from "vitest"

// 抽离这坨屎一样的检测
const isPayload = (x: unknown): x is { data: { id: string } } =>
  typeof x === "object" &&
  x !== null &&
  "data" in x &&
  typeof x.data === "object" &&
  x.data !== null &&
  "id" in x.data &&
  typeof x.data.id === "string"

// 很典型的unknown不断收窄
const parseValue = (value: unknown) => {
  //   if (
  //     typeof value === "object" &&
  //     value &&
  //     "data" in value &&
  //     typeof value.data === "object" &&
  //     value.data &&
  //     "id" in value.data &&
  //     typeof value.data.id === "string"
  //   ) {
  //     return value.data.id
  //   }
  if (isPayload(value)) {
    return value.data.id
  }

  throw new Error("Parsing error!")
}

it("Should handle a { data: { id: string } }", () => {
  const result = parseValue({
    data: {
      id: "123",
    },
  })

  type test = Expect<Equal<typeof result, string>>

  expect(result).toBe("123")
})

it("Should error when anything else is passed in", () => {
  expect(() => parseValue("123")).toThrow("Parsing error!")
  expect(() => parseValue(123)).toThrow("Parsing error!")
})
