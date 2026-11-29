/*
类型层面的元数据挂载

 ┌───────────────────────── 类型层 T 的旅程 ─────────────────────────┐
 │                                                                    │
 │   ① 诞生          ② 接住          ③ 挂载          ④ 取出           │
 │  parse 返回  ──►  box<T> 推断 ──►  Box<T> 收纳 ──►  Infer 解构     │
 │   number          T = number       _type: number    U = number      │
 │                                                                    │
 └───────────────┬───────────────────────────────┬────────────────────┘
                 │                               │
        ┌────────▼────────┐             ┌────────▼────────┐
        │  as Box<T>      │             │  R = number ✅  │
        │  （越界断言）    │             │  （贯通完成）    │
        └────────┬────────┘             └─────────────────┘
                 │
 ┌───────────────▼─────────────── 值层 真正发生的事 ──────────────────┐
 │                                                                    │
 │   const NumberBox = { parse: fn }        ← 运行时对象只有这一个字段  │
 │                                                                    │
 │   NumberBox._type     === undefined     （类型说有，运行时没有）    │
 │   NumberBox[_brand]   === undefined     （类型说有，运行时没有）    │
 │                                                                    │
 └────────────────────────────────────────────────────────────────────┘
*/

import { it, expect, expectTypeOf } from "vitest"

declare const _brand: unique symbol

type Brand<T, TBrand> = T & {
  [_brand]: TBrand
}

type ParseFunc<T> = (input: unknown) => T

// 造一个"盒子"类型，把泛型 T 挂到一个叫 [品牌] 的字段上
// type Box<T> = {
//   readonly [_brand]: T
//   parse: ParseFunc<T>
// }

type Box<T> = Brand<
  {
    _type: T
    parse: ParseFunc<T>
  },
  "box"
>

// 添加Branded Type限制Box类型对象由这个函数产生
//  建一个"盒子值"。函数用泛型 T 接住传入的类型信息
function box<T>(parse: ParseFunc<T>) {
  return { parse } as Box<T>
}

// 建一个"认数字"的盒子
const NumberBox = box((input: unknown) => {
  if (typeof input !== "number") {
    throw new Error("Need number type")
  }
  return input
})

type Infer<T> = T extends Box<infer U> ? U : never

// type r: number
//  取：从值里把类型捞出来
type R = Infer<typeof NumberBox>

it("NumberBox.parse 接受 number 并原样返回", () => {
  expect(NumberBox.parse(42)).toBe(42)
})

it("NumberBox.parse 拒绝非 number 并抛错", () => {
  expect(() => NumberBox.parse("42")).toThrow("Need number type")
})

it("Infer 推导出 number", () => {
  expectTypeOf<R>().toEqualTypeOf<number>()
})

export { R, NumberBox }
