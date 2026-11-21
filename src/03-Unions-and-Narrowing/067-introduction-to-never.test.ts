import { Equal, Expect } from "@total-typescript/helpers"

const throwError = (message: string) => {
  throw new Error(message)
}

// Example会是string
// type Example = string | never

const handleSearchParams = (params: { id?: string }) => {
  // id 为string类型
  const id = params.id || throwError("No id provided")

  type test = Expect<Equal<typeof id, string>>

  return id
}
