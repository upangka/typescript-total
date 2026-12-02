import { Equal, Expect } from "@total-typescript/helpers"

const parser1 = {
  parse: () => 1,
}

const parser2 = () => "123"

const parser3 = {
  extract: () => true,
}

function myFunc(name: string, courses: string[]) {
  return courses.map((course) => `${name} ${course}`)
}

type GetParserResult<T> = T extends
  | { parse: (...args: any) => infer R }
  | ((...args: any) => infer R)
  | { extract: (...args: any) => infer R }
  ? R
  : never

type tests = [
  Expect<Equal<GetParserResult<typeof parser1>, number>>,
  Expect<Equal<GetParserResult<typeof parser2>, string>>,
  Expect<Equal<GetParserResult<typeof parser3>, boolean>>,
  Expect<Equal<GetParserResult<typeof myFunc>, Array<string>>>,
]
