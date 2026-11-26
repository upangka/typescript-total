import { Equal, Expect } from "@total-typescript/helpers"
import { error } from "node:console"

interface User {
  id: number
  name: string
}

const users = [
  {
    name: "Waqas",
  },
  {
    name: "Zain",
  },
]

const usersWithIds: User[] = users.map((user, index) => ({
  ...user,
  id: index,
  age: 30,
}))

const userKeys = usersWithIds.map((user) => {
  const keys = Object.keys(user) as Array<keyof User>

  type test = Expect<Equal<typeof keys, Array<"id" | "name">>>
  return keys
})
