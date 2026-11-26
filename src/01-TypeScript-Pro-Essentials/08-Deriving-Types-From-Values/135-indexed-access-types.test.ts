import { Equal, Expect } from "@total-typescript/helpers"

export const programModeEnumMap = {
  GROUP: "group",
  ANNOUNCEMENT: "announcement",
  ONE_ON_ONE: "1on1",
  SELF_DIRECTED: "selfDirected",
  PLANNED_ONE_ON_ONE: "planned1on1",
  PLANNED_SELF_DIRECTED: "plannedSelfDirected",
} as const

type ProgramModeMap = typeof programModeEnumMap

// 保证 Group 跟对象永远同步
type Group = ProgramModeMap["GROUP"]

type test = Expect<Equal<Group, "group">>

type User = {
  id: number
}

type Comment = {
  authorId: User["id"]
}
