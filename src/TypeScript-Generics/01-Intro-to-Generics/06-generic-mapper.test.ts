import { expect, it } from "vitest"
import { Equal, Expect } from "@total-typescript/helpers"

type User = {
  firstName: string
  lastName: string
}

export const concatenateFirstNameAndLastName = <T extends User>(user: T) => {
  return {
    ...user,
    fullName: `${user.firstName} ${user.lastName}`,
  }
}

it("Should add fullName to an object which only contains firstName and lastName", () => {
  const users = [
    {
      firstName: "Pkmer",
      lastName: "22°のBlue",
    },
  ]

  const newUsers = users.map(concatenateFirstNameAndLastName)

  expect(newUsers).toEqual([
    {
      firstName: "Pkmer",
      lastName: "22°のBlue",
      fullName: "Pkmer 22°のBlue",
    },
  ])

  type tests = [
    Expect<
      Equal<
        typeof newUsers,
        Array<{ firstName: string; lastName: string } & { fullName: string }>
      >
    >,
  ]
})

it("Should retain other properties passed in", () => {
  const users = [
    {
      id: 1,
      firstName: "Pkmer",
      lastName: "22°のBlue",
    },
  ]

  const newUsers = users.map(concatenateFirstNameAndLastName)

  expect(newUsers).toEqual([
    {
      id: 1,
      firstName: "Pkmer",
      lastName: "22°のBlue",
      fullName: "Pkmer 22°のBlue",
    },
  ])

  type tests = [
    Expect<
      Equal<
        typeof newUsers,
        Array<
          { id: number; firstName: string; lastName: string } & {
            fullName: string
          }
        >
      >
    >,
  ]
})

it("Should fail when the object passed in does not contain firstName", () => {
  const users = [
    {
      firstName: "Matt",
    },
  ]

  const newUsers = users.map(
    // @ts-expect-error 缺少必要的属性
    concatenateFirstNameAndLastName,
  )
})
