/* eslint-disable @typescript-eslint/require-await */
import { expect, it } from "vitest"
import { Equal, Expect } from "@total-typescript/helpers"

interface Param<TRow> {
  key: keyof TRow
  initialRows?: TRow[]
  fetchRows: () => Promise<TRow[]>
}

// 定义好结构架子，类型推导下钻到结构中
const makeInfiniteScroll = <TRow>(params: Param<TRow>) => {
  const data: TRow[] = params.initialRows || []

  const scroll = async () => {
    const rows = await params.fetchRows()
    data.push(...rows)
  }

  return {
    scroll,
    getRows: () => data,
  }
}

it("Should fetch more data when scrolling", async () => {
  const table = makeInfiniteScroll({
    key: "id",
    fetchRows: () => Promise.resolve([{ id: 1, name: "Pkmer" }]),
  })

  await table.scroll()

  await table.scroll()

  expect(table.getRows()).toEqual([
    { id: 1, name: "Pkmer" },
    { id: 1, name: "Pkmer" },
  ])
})

it("Should ensure that the key is one of the properties of the row", () => {
  makeInfiniteScroll({
    // @ts-expect-error Something should not allow
    key: "name",
    fetchRows: () =>
      Promise.resolve([
        {
          id: "1",
        },
      ]),
  })
})

const ex = makeInfiniteScroll({
  key: "name",
  fetchRows: async () => [{ name: "Pkmer", city: "深圳" }],
})

it("Should allow you to pass initialRows", () => {
  const { getRows } = makeInfiniteScroll({
    key: "id",
    initialRows: [
      {
        id: 1,
        name: "Pkmer",
      },
    ],
    fetchRows: () => Promise.resolve([]),
  })

  const rows = getRows()

  expect(rows).toEqual([
    {
      id: 1,
      name: "Pkmer",
    },
  ])

  type tests = [Expect<Equal<typeof rows, Array<{ id: number; name: string }>>>]
})
