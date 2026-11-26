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
type Key = "PLANNED_ONE_ON_ONE" | "PLANNED_SELF_DIRECTED"
type PlannedPrograms = ProgramModeMap[Key]

type test = Expect<
  Equal<PlannedPrograms, "planned1on1" | "plannedSelfDirected">
>
