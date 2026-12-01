import { Equal, Expect } from "@total-typescript/helpers"

export const programModeEnumMap = {
  GROUP: "group",
  ANNOUNCEMENT: "announcement",
  ONE_ON_ONE: "1on1",
  SELF_DIRECTED: "selfDirected",
  PLANNED_ONE_ON_ONE: "planned1on1",
  PLANNED_SELF_DIRECTED: "plannedSelfDirected",
} as const

// type ProgramModeMap = typeof programModeEnumMap
// type AllPrograms = ProgramModeMap[keyof ProgramModeMap]

type AllPrograms = (typeof programModeEnumMap)[keyof typeof programModeEnumMap]

type test = Expect<
  Equal<
    AllPrograms,
    | "group"
    | "announcement"
    | "1on1"
    | "selfDirected"
    | "planned1on1"
    | "plannedSelfDirected"
  >
>

const Method = { GET: "GET", POST: "POST" } as const
type Method = (typeof Method)[keyof typeof Method] // "GET" | "POST"
void Method.GET
// type Method = "GET" | "POST"
//  左边类型系统   右边值系统
const t: Method = Method.GET
