import { expect, it, vitest } from "vitest"

interface User {
  id: number
  name: string
}

// 添加as断言
// function printUser(user: User) {
//   Object.keys(user).forEach((key) => {
//     console.log(user[key as keyof User])
//   })
// }

// 更加通用的写法
function printObj(obj: Record<string, any>) {
  Object.keys(obj).forEach((key) => console.log(obj[key]))
}

const printUser = printObj

it("Should log all the keys of the user", () => {
  const consoleSpy = vitest.spyOn(console, "log")

  printUser({
    id: 1,
    name: "Pkmer",
  })

  expect(consoleSpy).toHaveBeenCalledWith(1)
  expect(consoleSpy).toHaveBeenCalledWith("Pkmer")
})
