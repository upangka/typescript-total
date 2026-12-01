/* eslint-disable @typescript-eslint/no-empty-object-type */
export type Maybe<T extends {}> = T | null | undefined

type tests = [
  // @ts-expect-error 不允许null | undefined
  Maybe<null>,
  // @ts-expect-error 不允许null | undefined
  Maybe<undefined>,

  Maybe<string>,
  Maybe<false>,
  Maybe<0>,
  Maybe<"">,
]
