/* eslint-disable @typescript-eslint/require-await */
// CODE

import { expect, it } from "vitest"
import { z } from "zod"

const Form = z.object({
  name: z.string(),
  phoneNumber: z.string().optional(),
  //                     ^ 🕵️‍♂️
})

/*
type FormType = {
    name: string;
    phoneNumber?: string | undefined;
}
 */
type FormType = z.infer<typeof Form>

export const validateFormInput = (values: unknown) => {
  const parsedData = Form.parse(values)

  return parsedData
}

// TESTS

it("Should validate correct inputs", async () => {
  // .not.toThrow() 就是：“断言这段代码跑起来不抛错，抛了我就红”。
  expect(() =>
    validateFormInput({
      name: "Matt",
    }),
  ).not.toThrow()

  expect(() =>
    validateFormInput({
      name: "Matt",
      phoneNumber: "123",
    }),
  ).not.toThrow()
})

it("Should throw when you do not include the name", async () => {
  //  /received undefined/ 是RegExp 正则表达式字面量（RegExp literal）
  expect(() => validateFormInput({})).toThrow(/received undefined/)
})
