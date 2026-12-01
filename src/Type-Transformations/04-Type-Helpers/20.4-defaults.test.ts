import { Equal, Expect } from "@total-typescript/helpers"

type MayBeError = Error | undefined

type CreateDataShape<TData, TError extends MayBeError = undefined> = {
  data: TData
  error: TError
}

export function f(data: CreateDataShape<string>) {}

type tests = [
  Expect<
    Equal<
      CreateDataShape<string>,
      {
        data: string
        error: undefined
      }
    >
  >,
  Expect<
    Equal<
      CreateDataShape<boolean, SyntaxError>,
      {
        data: boolean
        error: SyntaxError
      }
    >
  >,
]
