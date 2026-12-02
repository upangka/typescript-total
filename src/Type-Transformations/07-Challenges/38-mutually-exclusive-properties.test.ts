import { Equal, Expect } from "@total-typescript/helpers"

interface Attributes {
  id: string
  email: string
  username: string
}

/**
 * How do we create a type helper that represents a union
 * of all possible combinations of Attributes?
 */

type MutuallyExclusive<T> = {
  // [K in keyof T]: {K:T[K]} 炸❌️
  // [K in keyof T]: {`${K}`:T[K]} 炸❌️
  // [K in keyof T]: { [P in K]: T[K] } ✅️
  [K in keyof T]: Record<K, T[K]>
}[keyof T]

type ExclusiveAttributes = MutuallyExclusive<Attributes>

type tests = [
  Expect<
    Equal<
      ExclusiveAttributes,
      | {
          id: string
        }
      | {
          email: string
        }
      | {
          username: string
        }
    >
  >,
]

// type Ex = {Pkmer: "Love TypeScript";}
type Ex = {
  [K in "Pkmer"]: "Love TypeScript"
}
