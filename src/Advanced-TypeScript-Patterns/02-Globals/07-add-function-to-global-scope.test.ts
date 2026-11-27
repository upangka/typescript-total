import { expect, it } from "vitest"
import { Equal, Expect } from "@total-typescript/helpers"

declare global {
  function myFuncX(): boolean
  var myVar: number
}

// 实现: 只有 var 会真正挂到 globalThis 上成为全局属性
globalThis.myFuncX = () => true
globalThis.myVar = 1

// 能够直接访问
myFuncX()
void myVar

it("Should let you call myFuncX without it being imported", () => {
  expect(myFuncX()).toBe(true)
  type test1 = Expect<Equal<typeof myFuncX, () => boolean>>
})

it("Should let you access myVar without it being imported", () => {
  expect(myVar).toBe(1)
  type test1 = Expect<Equal<typeof myVar, number>>
})
