// Might come in handy!
// import { S } from "ts-toolbelt";
// https://millsp.github.io/ts-toolbelt/modules/string_split.html

import { Equal, Expect } from "@total-typescript/helpers"

type Path = "Users/John/Documents/notes.txt"

type SplitPath<
  S extends string,
  T extends string = "/",
> = S extends `${infer HEAD}${T}${infer TAIL}`
  ? [HEAD, ...SplitPath<TAIL>]
  : [S]

type Paths = SplitPath<Path>

type tests = [Expect<Equal<Paths, ["Users", "John", "Documents", "notes.txt"]>>]
