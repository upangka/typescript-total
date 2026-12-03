import { expect, it } from "vitest"
import { Equal, Expect } from "@total-typescript/helpers"
import z from "zod"
// const fetchData = async <TData>(url: string) => {
//   const data = await fetch(url).then(
//     (response) => response.json() as Promise<TData>,
//   )
//   return data
// }

// it("Should fetch data from an API", async () => {
//   const data = await fetchData<{ name: string }>(
//     "https://swapi.py4e.com/api/people/1",
//   )
//   expect(data.name).toEqual("Luke Skywalker")

//   type tests = [Expect<Equal<typeof data, { name: string }>>]
// })

// 使用zod
const fetchData = async <T>(url: string, schema: z.ZodType<T>): Promise<T> => {
  const data = await fetch(url).then((response) => response.json())
  return schema.parse(data)
}

it("Should fetch data from an API", async () => {
  const PersonSchema = z.object({
    name: z.string(),
  })

  const data = await fetchData(
    "https://swapi.py4e.com/api/people/1",
    PersonSchema,
  )
  expect(data.name).toEqual("Luke Skywalker")

  type tests = [Expect<Equal<typeof data, { name: string }>>]
})
