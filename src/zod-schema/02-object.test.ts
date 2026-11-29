/**
>>>(data)  {
  name: 'Luke Skywalker',
  height: '172',
  mass: '77',
  hair_color: 'blond',
  skin_color: 'fair',
  eye_color: 'blue',
  birth_year: '19BBY',
  gender: 'male',
  homeworld: 'https://swapi.dev/api/planets/1/',
  films: [
    'https://swapi.dev/api/films/1/',
    'https://swapi.dev/api/films/2/',
    'https://swapi.dev/api/films/3/',
    'https://swapi.dev/api/films/6/'
  ],
  species: [],
  vehicles: [
    'https://swapi.dev/api/vehicles/14/',
    'https://swapi.dev/api/vehicles/30/'
  ],
  starships: [
    'https://swapi.dev/api/starships/12/',
    'https://swapi.dev/api/starships/22/'
  ],
  created: '2014-12-09T13:50:51.644000Z',
  edited: '2014-12-20T21:17:56.891000Z',
  url: 'https://swapi.dev/api/people/1/'
}
>>>(PersonResult)  { name: 'Luke Skywalker' }
 */

// CODE

import { expect, it } from "vitest"
import { z } from "zod"

const PersonResult = z.object({
  name: z.string(),
})

export const fetchStarWarsPersonName = async (id: string) => {
  const data = await fetch(
    "https://www.totaltypescript.com/swapi/people/" + id + ".json",
  ).then((res) => res.json())

  console.log(">>>(data) ", data)
  const parsedData = PersonResult.parse(data)
  console.log(">>>(PersonResult) ", parsedData)

  return parsedData.name
}

// TESTS

it("Should return the name", async () => {
  expect(await fetchStarWarsPersonName("1")).toEqual("Luke Skywalker")
  expect(await fetchStarWarsPersonName("2")).toEqual("C-3PO")
})

/*

npx tsc 02-object.test.ts --outDir dist-demo --target es2020 --module commonjs --skipLibCheck --noEmitOnError false

*/
