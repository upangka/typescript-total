import { Equal, Expect } from "@total-typescript/helpers"

type Event = `log_in` | "log_out" | "sign_up"

// "LOG_IN" | "LOG_OUT" | "SIGN_UP"
// type UpperEvent = Uppercase<Event>
// type ObjectOfKeys = {
//   [K in UpperEvent]: string
// }

type ObjectOfKeys = Record<Uppercase<Event>, string>

type tests = [
  Expect<
    Equal<
      ObjectOfKeys,
      {
        LOG_IN: string
        LOG_OUT: string
        SIGN_UP: string
      }
    >
  >,
]
