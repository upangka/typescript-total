import { getAnimatingState } from "./fake-animation-lib"
declare module "./fake-animation-lib" {
  export type AnimationState =
    "before-animation" | "animating" | "after-animation"
  export const getAnimatingStateAlias = (): AnimationState => {
    return getAnimatingState()
  }
}
