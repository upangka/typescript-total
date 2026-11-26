/* eslint-disable @typescript-eslint/no-unused-vars */
const a = Symbol("a")

declare const b: unique symbol

type at = typeof a

// interface Foo {
//   a: typeof b
// }

declare const brand: unique symbol

interface Foo {
  [brand]: string
}
