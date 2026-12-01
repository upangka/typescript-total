import { Equal, Expect } from "@total-typescript/helpers"

type MayBeError = Error | undefined

// 写法二：注意这里 TError 需要默认值，否则 CreateDataShape<string> 会报错
type CreateDataShape<TData, TError extends MayBeError = undefined> = {
  data: TData
  error?: TError
}

export function f(data: CreateDataShape<string>) {}

type tests = [
  Expect<
    Equal<
      CreateDataShape<string>,
      {
        data: string
        error?: undefined // ← 关键是这里带 ?
      }
    >
  >,
  Expect<
    Equal<
      CreateDataShape<boolean, SyntaxError>,
      {
        data: boolean
        error?: SyntaxError // ← 带 ?
      }
    >
  >,
]
