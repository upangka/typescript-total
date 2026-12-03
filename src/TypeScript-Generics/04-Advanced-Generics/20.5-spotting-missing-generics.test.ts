import { Equal, Expect } from "@total-typescript/helpers"

// const getValue = <TObj>(obj: TObj, key: keyof TObj) => {
//   return obj[key]
// }

// extends 收窄
const getValue = <T, TKey extends keyof T>(obj: T, key: TKey) => {
  return obj[key]
}

// type TObj = {a: number;b: string;c: boolean;}
export type TObj = typeof obj
// type Ex = string | number | boolean
export type Ex = TObj[keyof TObj]
// type Ex2 = [string, boolean, number]
export type Ex2 = [TObj["b"], TObj["c"], TObj["a"]]

const obj = {
  a: 1,
  b: "some-string",
  c: true,
}

const numberResult = getValue(obj, "a")
const stringResult = getValue(obj, "b")
const booleanResult = getValue(obj, "c")

type tests = [
  Expect<Equal<typeof numberResult, number>>,
  Expect<Equal<typeof stringResult, string>>,
  Expect<Equal<typeof booleanResult, boolean>>,
]

export {}
