/* eslint-disable @typescript-eslint/no-redundant-type-constituents */
//   never 在联合里会被吞掉
type T = ("a" | "b") | never

type Alpha = "a" | "b" | "c"

type R = Extract<Alpha, T>

type E = Extract<
  | { a: 1; extra: "something ..." }
  | { b: 2; extra: "something ..." }
  | { c: 3; extra: "something ..." },
  { a: 1 }
> // { a: 1;extra: "something ..."; }

export { T, Alpha, R, E }
