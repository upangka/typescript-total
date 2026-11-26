/* eslint-disable @typescript-eslint/no-unused-vars */
import { Equal, Expect } from "@total-typescript/helpers"

import * as Diff from "diff"

const message = "Hello, world!"

const secondMessage = "Goodbye, world!"

const diff = Diff.diffChars(message, secondMessage)
console.log(diff)

type test = Expect<
  Equal<
    typeof diff,
    {
      count?: number
      value: string
      added?: boolean
      removed?: boolean
    }[]
  >
>
