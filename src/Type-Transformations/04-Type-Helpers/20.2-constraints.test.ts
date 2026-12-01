import { Equal, Expect } from "@total-typescript/helpers"

type AddRoutePrefix<TRoute extends string> = `/${TRoute}`

type tests = [
  Expect<Equal<AddRoutePrefix<"">, "/">>,
  Expect<Equal<AddRoutePrefix<"about">, "/about">>,
  Expect<Equal<AddRoutePrefix<"about/team">, "/about/team">>,
  Expect<Equal<AddRoutePrefix<"blog">, "/blog">>,
  // @ts-expect-error 只允许string类型
  AddRoutePrefix<boolean>,
  // @ts-expect-error 只允许string类型
  AddRoutePrefix<number>,
]
