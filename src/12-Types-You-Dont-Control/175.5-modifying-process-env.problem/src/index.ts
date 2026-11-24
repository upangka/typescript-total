/* eslint-disable @typescript-eslint/no-unused-vars */
import { Equal, Expect } from "@total-typescript/helpers"

const envVariable = process.env.MY_ENV_VAR

// 收窄
if (!envVariable) {
  throw new Error("Must provide MY_ENV_VAR")
}

type test = Expect<Equal<typeof envVariable, string>>
