import { Equal, Expect } from "@total-typescript/helpers"

interface User {
  id: string
}

export class SDK {
  loggedInUser?: User

  constructor(loggedInUser?: User) {
    this.loggedInUser = loggedInUser
  }

  assertIsLoggedIn(): asserts this is SDK & { loggedInUser: User } {
    if (!this.loggedInUser) {
      throw new Error("Not logged in")
    }
  }

  createPost(title: string, body: string) {
    type test1 = Expect<Equal<typeof this.loggedInUser, User | undefined>>

    this.assertIsLoggedIn()
    void this.loggedInUser
    type test2 = Expect<Equal<typeof this.loggedInUser, User>>
  }
}
