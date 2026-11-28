import { Equal, Expect } from "@total-typescript/helpers"

class Form<TValues> {
  error?: string

  constructor(
    public values: TValues,
    private validate: (values: TValues) => string | void,
  ) {}

  isInvalid(): this is Form<TValues> & { error: string } {
    const result = this.validate(this.values)

    if (typeof result === "string") {
      this.error = result
      return true
    }

    this.error = undefined
    return false
  }
}

const form = new Form(
  {
    username: "",
    password: "",
  },
  (values) => {
    if (!values.username) {
      return "Username is required"
    }

    if (!values.password) {
      return "Password is required"
    }
  },
)

if (form.isInvalid()) {
  void form.error
  type test1 = Expect<Equal<typeof form.error, string>>
} else {
  void form.error
  type test2 = Expect<Equal<typeof form.error, string | undefined>>
}
