import { expect, it } from "vitest"

// 多态签名
function sum(valuesOrA: { a: number; b: number }): number // 暴露给用户的函数签名
function sum(valuesOrA: number, b: number): number // 暴露给用户的函数签名
function sum(valuesOrA: { a: number; b: number } | number, b?: number): number {
  // 最后一个是私有签名，实现签名
  if (typeof valuesOrA === "object") {
    return valuesOrA.a + valuesOrA.b
  }
  return valuesOrA + b!
}

it("Should work when passed an object", () => {
  expect(sum({ a: 1, b: 2 })).toEqual(3)
})

it("Should work when passed two numbers", () => {
  expect(sum(1, 2)).toEqual(3)
})

it("Should error in TS when passed incorrect arguments", () => {
  sum(
    // @ts-expect-error too many arguments
    { a: 1, b: 2 },
    2,
  )

  sum(
    // @ts-expect-error not enough arguments
    1,
  )
})
