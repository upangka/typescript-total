/* eslint-disable @typescript-eslint/no-unused-vars */
import { Equal, Expect } from "@total-typescript/helpers"

const state = window.DEBUG.getState()

type test = Expect<Equal<typeof state, { id: string }>>
