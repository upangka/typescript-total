/* eslint-disable @typescript-eslint/no-unused-vars */
import { Equal, Expect } from "@total-typescript/helpers"

import { myModuleFunc } from "my-module"

myModuleFunc()
type test = Expect<Equal<typeof myModuleFunc, () => void>>
