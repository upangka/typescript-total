import { it } from "vitest"
import type { Valid, PasswordValues } from "./Brand"

function assertIsValidPassword(
  values: PasswordValues,
): asserts values is Valid<PasswordValues> {
  if (values.password !== values.confirmPassword) {
    throw new Error("Password is invalid")
  }
}

const createUserOnApi = (values: Valid<PasswordValues>) => {
  // Imagine this function creates the user on the API
}

it("Should fail if you do not validate the passwords before calling createUserOnApi", () => {
  const onSubmitHandler = (values: PasswordValues) => {
    // @ts-expect-error 需要经过认证
    createUserOnApi(values)
  }
})

it("Should succeed if you DO validate the passwords before calling createUserOnApi", () => {
  const onSubmitHandler = (values: PasswordValues) => {
    assertIsValidPassword(values)
    createUserOnApi(values)
  }
})
