/* eslint-disable @typescript-eslint/no-empty-object-type */
import { Equal, Expect } from "@total-typescript/helpers"

const addAllOfThisToWindow = {
  add: (a: number, b: number) => a + b,
  subtract: (a: number, b: number) => a - b,
  multiply: (a: number, b: number) => a * b,
  divide: (a: number, b: number) => a / b,
}

// 管运行时
Object.assign(window, addAllOfThisToWindow)

class A {}
// 管编译类型
declare global {
  type TStuffToAdd = typeof addAllOfThisToWindow
  //   interface Window extends TStuffToAdd, A {}
  interface Window extends TStuffToAdd {}
}

type tests = [
  Expect<Equal<typeof window.add, (a: number, b: number) => number>>,
  Expect<Equal<typeof window.subtract, (a: number, b: number) => number>>,
  Expect<Equal<typeof window.multiply, (a: number, b: number) => number>>,
  Expect<Equal<typeof window.divide, (a: number, b: number) => number>>,
]
