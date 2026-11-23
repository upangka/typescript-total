import { Equal, Expect } from "@total-typescript/helpers"

const fetchUser = async (id: string) => {
  const user = await Promise.resolve({
    // ← 随便 await 点啥
    id,
    name: "John Doe",
    email: "example@email.com",
  })
  return user
}

type User = Awaited<ReturnType<typeof fetchUser>>

type test = Expect<
  Equal<
    User,
    {
      id: string
      name: string
      email: string
    }
  >
>
