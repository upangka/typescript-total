import { Equal, Expect } from "@total-typescript/helpers"

type CourseSubscription = {
  persons: {
    name: string
    city: string
    isvip: boolean
  }[]
  course: string
}

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Record<string, any> ? DeepPartial<T[K]> : T[K]
}

type Result = DeepPartial<CourseSubscription>

type t = Expect<
  Equal<
    Result,
    {
      persons?: (
        | {
            name?: string | undefined
            city?: string | undefined
            isvip?: boolean | undefined
          }
        | undefined // 注意这里有一个undefined
      )[]
      course?: string
    }
  >
>

type P = Partial<{
  persons: {
    name: string
  }[]
}>
