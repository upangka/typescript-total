import { Equal, Expect } from "@total-typescript/helpers"

type CreateDataShape<TData, TError extends Error> = {
  data: TData
  error: TError
}

type tests = [
  Expect<
    Equal<
      CreateDataShape<string, TypeError>,
      {
        data: string
        error: TypeError
      }
    >
  >,
  Expect<
    Equal<
      CreateDataShape<number, Error>,
      {
        data: number
        error: Error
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
