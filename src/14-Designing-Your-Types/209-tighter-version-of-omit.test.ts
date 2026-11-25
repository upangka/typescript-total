/* eslint-disable @typescript-eslint/no-empty-object-type */
import { Equal, Expect } from "@total-typescript/helpers"

type StrictOmit<T, K extends keyof T> = Omit<T, K>

/*
type Ex = {
 a: string;
 c: boolean;
}
*/
type Ex = StrictOmit<{ a: string; b: number; c: boolean; d: symbol }, "b" | "d">

type tests = [
  Expect<Equal<StrictOmit<{ a: string; b: number }, "b">, { a: string }>>,
  Expect<Equal<StrictOmit<{ a: string; b: number }, "b" | "a">, {}>>,
  Expect<
    Equal<StrictOmit<{ a: string; b: number }, never>, { a: string; b: number }>
  >,
]
