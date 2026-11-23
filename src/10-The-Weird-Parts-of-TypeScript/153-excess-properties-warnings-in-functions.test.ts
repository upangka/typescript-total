export interface User {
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

// const usersWithIds: User[] = users.map((user, index) => ({
//   ...user,
//   id: index,
//   // @ts-expect-error
//   age: 30,
// }))

const usersWithIds: User[] = users.map((user, index): User => ({
  ...user,
  id: index,
  // @ts-expect-error 不应该有age
  age: 30,
}))
