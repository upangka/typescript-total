import { expect, it } from "vitest"
import { z } from "zod"

/**
 *
 * 运行时真校验，类型自动推出来
 */
const getObj = () => {
  const Schema = z.object({ a: z.number(), b: z.number() })
  const obj = Schema.parse(JSON.parse('{ "a": 123, "b": 456 }'))
  return obj
}

it("Should return an obj", () => {
  const obj = getObj()

  expect(obj.b).toEqual(456)

  expect(
    // @ts-expect-error c doesn't exist on obj
    obj.c,
  ).toEqual(undefined)
})
