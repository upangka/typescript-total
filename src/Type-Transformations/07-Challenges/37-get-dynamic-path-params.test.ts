import { Equal, Expect } from "@total-typescript/helpers"

type UserPath = "/users/:id"

type UserOrganisationPath = "/users/:id/organisations/:organisationId"

type Split<
  T extends string,
  TSperator extends string = "/",
> = T extends `${infer TFirst}${TSperator}${infer TLast}`
  ? [TFirst, ...Split<TLast>]
  : [T]

// 提取 "" | "users" | ":id" | "organisations" | ":organisationId"
// type Ex = Split<UserOrganisationPath>[number]

type ExtractPathParams<T extends string> = {
  [K in Split<T>[number] as K extends `:${infer ID}` ? ID : never]: string
}

type ExtractUserPathParams = ExtractPathParams<UserPath>
type ExtractUserOrganisationParams = ExtractPathParams<UserOrganisationPath>

type tests = [
  Expect<Equal<ExtractUserPathParams, { id: string }>>,
  Expect<
    Equal<ExtractUserOrganisationParams, { id: string; organisationId: string }>
  >,
]
