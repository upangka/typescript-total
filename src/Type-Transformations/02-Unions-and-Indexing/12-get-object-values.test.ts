import { Equal, Expect } from "@total-typescript/helpers"

const frontendToBackendEnumMap = {
  singleModule: "SINGLE_MODULE",
  multiModule: "MULTI_MODULE",
  sharedModule: "SHARED_MODULE",
} as const

type FrontEndToBackendEnumMapType = typeof frontendToBackendEnumMap

type BackendModuleEnum =
  FrontEndToBackendEnumMapType[keyof FrontEndToBackendEnumMapType]

type tests = [
  Expect<
    Equal<BackendModuleEnum, "SINGLE_MODULE" | "MULTI_MODULE" | "SHARED_MODULE">
  >,
]
