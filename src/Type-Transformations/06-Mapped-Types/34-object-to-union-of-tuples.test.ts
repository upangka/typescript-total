import { Equal, Expect } from "@total-typescript/helpers"

interface Values {
  email: string
  firstName: string
  lastName: string
}

// 有相同的key
type ValuesAsUnionOfTuples = {
  [K in keyof Values]: [K, Values[K]]
}[keyof Values]

type Ex = ValuesAsUnionOfTuples

type tests = [
  Expect<
    Equal<
      ValuesAsUnionOfTuples,
      ["email", string] | ["firstName", string] | ["lastName", string]
    >
  >,
]
