import { Equal, Expect } from "@total-typescript/helpers"

// type GetDataValue<T> = T extends { data: any } ? T["data"] : never
type GetDataValue<T> = T extends { data: infer TData } ? TData : never

// 区分类型系统与值系统一个很典型的案例
// 注意这里还是类型，而不是值系统，不要被{ name: "hello"; age: 20 }欺骗了
type Ex = GetDataValue<{ data: { name: "hello"; age: 20 } }>
type Ex2 = GetDataValue<{ data: { name: string; age: number } }>

type tests = [
  Expect<Equal<GetDataValue<{ data: "hello" }>, "hello">>,
  Expect<Equal<GetDataValue<{ data: { name: "hello" } }>, { name: "hello" }>>,
  Expect<
    Equal<
      GetDataValue<{ data: { name: "hello"; age: 20 } }>,
      { name: "hello"; age: 20 }
    >
  >,
  // Expect that if you pass in string, it
  // should return never
  Expect<Equal<GetDataValue<string>, never>>,
]
