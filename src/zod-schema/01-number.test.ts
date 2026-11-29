// CODE

import { expect, it } from "vitest"
import { z } from "zod"
//       ^ 🕵️‍♂️

const numberParser = z.number()

export const toString = (num: unknown) => {
  // 进函数先别碰 num，拿 Zod 的 number schema 在门口把它验了。
  // 验得过，它才是个真 number，你再 String()；验不过，让 Zod 直接抛，别让它流进 String。
  const parsed = numberParser.parse(num)
  return String(parsed)
}

// TESTS

it("Should throw a runtime error when called with not a number", () => {
  expect(() => toString("123")).toThrow(
    "Invalid input: expected number, received string",
  )
})

it("Should return a string when called with a number", () => {
  expect(toString(1)).toBeTypeOf("string")
})
