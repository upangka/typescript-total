import {
  getAnimatingStateAlias,
  type AnimationState,
} from "./fake-animation-lib"
import { Equal, Expect } from "@total-typescript/helpers"

const animatingState = getAnimatingStateAlias()

type tests = [
  Expect<
    Equal<
      typeof animatingState,
      "before-animation" | "animating" | "after-animation"
    >
  >,
]

// declare module "./fake-animation-lib" {
//   export type AnimationState =
//     "before-animation" | "animating" | "after-animation"
//   export const getAnimatingState: () => AnimationState
// }

export { AnimationState }
