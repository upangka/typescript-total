import { Equal, Expect } from "@total-typescript/helpers"
import { expect, it } from "vitest"

const findUsersByName = (
  searchParams: { name?: string },
  users: {
    id: string
    name: string
  }[],
) => {
  const name = searchParams.name
  if (name) {
    // 不同scope使用const提前锁死，不变性
    return users.filter((user) => user.name.includes(name))
  }

  return users
}

it("Should find the exact name", () => {
  const result = findUsersByName(
    {
      name: "Bob",
    },
    [
      {
        id: "1",
        name: "Bob",
      },
      {
        id: "2",
        name: "Alice",
      },
    ],
  )

  expect(result).toEqual([
    {
      id: "1",
      name: "Bob",
    },
  ])

  type test = Expect<Equal<typeof result, { id: string; name: string }[]>>
})
