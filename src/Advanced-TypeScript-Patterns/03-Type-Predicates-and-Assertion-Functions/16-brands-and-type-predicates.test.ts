import { it } from "vitest"
import type { Valid, PasswordValues } from "./Brand"

/**
 * 💡 You'll need to change this function...
 */
// 通过Type Predicate来收窄Brand Type
function isValidPassword(
  values: PasswordValues,
): values is Valid<PasswordValues> {
  if (values.password !== values.confirmPassword) {
    return false
  }
  return true
}

const createUserOnApi = (values: Valid<PasswordValues>) => {
  // Imagine this function creates the user on the API
}

it("Should fail if you do not validate the values before calling createUserOnApi", () => {
  const onSubmitHandler = (values: PasswordValues) => {
    // @ts-expect-error 需要经过校验
    createUserOnApi(values)
  }
})

it("Should succeed if you DO validate the values before calling createUserOnApi", () => {
  const onSubmitHandler = (values: PasswordValues) => {
    if (isValidPassword(values)) {
      // values已经收窄为Valid<PasswordValues>
      createUserOnApi(values)
    }
  }
})
