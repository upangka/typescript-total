import { expect, it } from "vitest"
import { Equal, Expect } from "@total-typescript/helpers"

const array = [
  {
    name: "John",
  },
  {
    name: "Steve",
  },
]

// 原始的类型推导：Array<{ name: string; }>.reduce<{}>
/*
interface Array<T>{
    reduce<U>(callbackfn: (previousValue: U, currentValue: T, currentIndex: number, array: T[]) => U, initialValue: U): U;
}
*/
// const obj = array.reduce((accum, item) => {
//   accum[item.name] = item
//   return accum
// }, {})

// 第一种
// const obj = array.reduce((accum: Record<string, { name: string }>, item) => {
//   accum[item.name] = item
//   return accum
// }, {})
// 第二种推荐✅️
const obj = array.reduce<Record<string, { name: string }>>((accum, item) => {
  accum[item.name] = item
  return accum
}, {})

it("Should resolve to an object where name is the key", () => {
  expect(obj).toEqual({
    John: {
      name: "John",
    },
    Steve: {
      name: "Steve",
    },
  })

  type tests = [Expect<Equal<typeof obj, Record<string, { name: string }>>>]
})
