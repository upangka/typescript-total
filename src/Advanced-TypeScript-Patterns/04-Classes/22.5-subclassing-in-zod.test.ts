/* eslint-disable @typescript-eslint/no-empty-object-type */
class ZodType<T, ZodDef> {
  parse!: (input: unknown) => T
}

class ZodString extends ZodType<string, {}> {
  // ← extends 代替 &
  min!: () => any
  max!: () => any
}

// type ZodString = {
//   min: () => any
//   max: () => any
// } & ZodType<string, {}>

// type ZodType<T, ZodDef> = {
//   parse: (input: unknown) => T
// }

// interface ZodType<T, ZodDef> {
//   parse: (input: unknown) => T
// }

// interface ZodString extends ZodType<string, {}> {
//   // ← extends 代替 &
//   min: () => any
//   max: () => any
// }

const str: ZodString = {} as any

export {}
