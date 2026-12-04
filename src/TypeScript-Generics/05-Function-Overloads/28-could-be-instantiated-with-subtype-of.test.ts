import { Equal, Expect } from "@total-typescript/helpers"

const obj = {
  a: 1,
  b: 2,
  c: 3,
} as const

type ObjKey = keyof typeof obj
// 参数的默认值，不参与泛型推断 默认值 = "a" 只管运行时，不管类型推断
// const getObjValue = <TKey extends ObjKey>(key: TKey = "a") => {
//   return obj[key]
// }
// const oneByDefault: 1 | 2 | 3
// const oneByDefault = getObjValue()

function getObjValue(): (typeof obj)["a"]
function getObjValue<T extends keyof typeof obj>(key: T): (typeof obj)[T]
function getObjValue<T extends keyof typeof obj>(key?: T) {
  return key === undefined ? obj["a"] : obj[key]
}

const oneByDefault = getObjValue()
const one = getObjValue("a")
const two = getObjValue("b")
const three = getObjValue("c")

type tests = [
  Expect<Equal<typeof one, 1>>,
  Expect<Equal<typeof oneByDefault, 1>>,
  Expect<Equal<typeof two, 2>>,
  Expect<Equal<typeof three, 3>>,
]
