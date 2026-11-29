/**
transform的批量的处理：
>>>parseData {
  results: [
    { name: '22°のBlue Luke Skywalker', nameAsArray: [Array] },
    { name: '22°のBlue C-3PO', nameAsArray: [Array] },
    { name: '22°のBlue R2-D2', nameAsArray: [Array] },
    { name: '22°のBlue Darth Vader', nameAsArray: [Array] },
    { name: '22°のBlue Leia Organa', nameAsArray: [Array] },
    { name: '22°のBlue Owen Lars', nameAsArray: [Array] },
    { name: '22°のBlue Beru Whitesun lars', nameAsArray: [Array] },
    { name: '22°のBlue R5-D4', nameAsArray: [Array] },
    { name: '22°のBlue Biggs Darklighter', nameAsArray: [Array] },
    { name: '22°のBlue Obi-Wan Kenobi', nameAsArray: [Array] }
  ]
}
 */

import { expect, it } from "vitest"
import { z } from "zod"

const PREFIX = "22°のBlue"

const StarWarsPerson = z
  .object({
    name: z.string().transform((name) => {
      return `${PREFIX} ${name}`
    }),
  })
  .transform((person) => ({
    ...person,
    nameAsArray: person.name.split(" "),
  }))

const StarWarsPeopleResults = z.object({
  results: z.array(StarWarsPerson),
})

/**
type StarWarsPeopleResultsType = {
  results: {
    nameAsArray: string[];
    name: string;
  }[];
}
 */
type StarWarsPeopleResultsType = z.infer<typeof StarWarsPeopleResults>

export const fetchStarWarsPeople = async () => {
  const data = await fetch(
    "https://www.totaltypescript.com/swapi/people.json",
  ).then((res) => res.json())
  console.log(">>>data", data)
  const parsedData = StarWarsPeopleResults.parse(data)
  console.log(">>>parseData", parsedData)

  return parsedData.results
}

// TESTS

it("Should resolve the name and nameAsArray", async () => {
  expect((await fetchStarWarsPeople())[0]).toEqual({
    name: `${PREFIX} Luke Skywalker`,
    nameAsArray: [`${PREFIX}`, "Luke", "Skywalker"],
  })
})
