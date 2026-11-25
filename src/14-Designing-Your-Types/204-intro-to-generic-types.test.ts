import { Equal, Expect } from "@total-typescript/helpers"

type ErrorShape = {
  error: {
    message: string
  }
}

// 定义：DataShape 是个「接收一个类型、返回一个类型」的类型函数
type SuccessData<TData> = { data: TData }
type DataShape<TData> = SuccessData<TData> | ErrorShape

// 使用
type UserDataShape = DataShape<{
  id: string
  name: string
  email: string
}>

type PostDataShape = DataShape<{
  id: string
  title: string
  body: string
}>

// TESTS

type tests = [
  Expect<
    Equal<
      UserDataShape,
      | {
          data: {
            id: string
            name: string
            email: string
          }
        }
      | {
          error: {
            message: string
          }
        }
    >
  >,
  Expect<
    Equal<
      PostDataShape,
      | {
          data: {
            id: string
            title: string
            body: string
          }
        }
      | {
          error: {
            message: string
          }
        }
    >
  >,
]
