/* eslint-disable @typescript-eslint/no-empty-object-type */
import { Equal, Expect } from "@total-typescript/helpers"

interface Example {
  name: string
  age: number
  id: string
  organisationId: string
  groupId: string
}

type OnlyIdKeys<T> = {
  [
    K in keyof T as K extends `${string}${"id" | "Id"}${string}` ? K : never
  ]: T[K]
}

type Ex = OnlyIdKeys<Example>

type tests = [
  Expect<
    Equal<
      OnlyIdKeys<Example>,
      {
        id: string
        organisationId: string
        groupId: string
      }
    >
  >,
  Expect<Equal<OnlyIdKeys<{}>, {}>>,
]

// {}
type T = {
  [K in never]: string
}
