import { expect, it } from "vitest"
import { Equal, Expect } from "@total-typescript/helpers"

const fetchData = async <
  TResult = "Tip: You must pass a type argument to fetchData",
>(
  url: string,
): Promise<TResult> => {
  const data = (await fetch(url).then((response) => response.json())) as TResult
  return data
}

it("Should fetch data from an API", async () => {
  const data = await fetchData<{ name: string }>(
    "https://swapi.py4e.com/api/people/1",
  )
  expect(data.name).toEqual("Luke Skywalker")

  type tests = [Expect<Equal<typeof data, { name: string }>>]
})

it("Should force you to add a type annotation with a helpful error message", async () => {
  const data = await fetchData("https://swapi.py4e.com/api/people/1")

  type tests = [
    Expect<
      Equal<typeof data, "Tip: You must pass a type argument to fetchData">
    >,
  ]
})
