import { Equal, Expect } from "@total-typescript/helpers"

type Fruit = "apple" | "banana" | "orange"

// ❌️： not work
// type AppleOrBanana = Fruit extends "apple" | "banana" ? Fruit : never

// type GetAppleOrBanana<T> = T extends "apple" | "banana" ? T : never
// type AppleOrBanana = GetAppleOrBanana<Fruit>

type AppleOrBanana = Fruit extends infer T
  ? T extends "apple" | "banana"
    ? T
    : never
  : never

type tests = [Expect<Equal<AppleOrBanana, "apple" | "banana">>]
