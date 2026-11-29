/* eslint-disable @typescript-eslint/require-await */
// CODE

import { expect, it } from "vitest"
import { z } from "zod"

const Form = z.object({
  name: z.string(),
  phoneNumber: z
    .string()
    .min(5, "字符串必须至少包含5个字符")
    .max(20, "String must contain at most 20 character(s)")
    .optional(),
  email: z.email("Invalid email"),
  website: z.url("Invalid url").optional(),
})

export const validateFormInput = (values: unknown) => {
  const parsedData = Form.parse(values)

  return parsedData
}

/**
type FormType = {
 name: string;
 email: string;
 phoneNumber?: string | undefined;
 website?: string | undefined;
}
 */
type FormType = z.infer<typeof Form>

console.log(
  ">>>data \n",
  validateFormInput({
    name: "Pkmer",
    phoneNumber: "17833973838",
    email: "pkmer@ai.com",
    website: "http://www.pkmer.ts.com",
  }),
)

// TESTS

it("Should fail if you pass a phone number with too few characters", async () => {
  expect(() =>
    validateFormInput({
      name: "Pkmer",
      email: "pkmer@example.com",
      phoneNumber: "1",
    }),
  ).toThrow("字符串必须至少包含5个字符")
})

it("Should fail if you pass a phone number with too many characters", async () => {
  expect(() =>
    validateFormInput({
      name: "Pkmer",
      email: "pkmer@example.com",
      phoneNumber: "1238712387612387612837612873612387162387",
    }),
  ).toThrow("String must contain at most 20 character(s)")
})

it("Should throw when you pass an invalid email", async () => {
  expect(() =>
    validateFormInput({
      name: "Pkmer",
      email: "pkmer",
    }),
  ).toThrow("Invalid email")
})

it("Should throw when you pass an invalid website URL", async () => {
  expect(() =>
    validateFormInput({
      name: "Pkmer",
      email: "pkmer@example.com",
      website: "/",
    }),
  ).toThrow("Invalid url")
})

it("Should pass when you pass a valid website URL", async () => {
  expect(() =>
    validateFormInput({
      name: "Pkmer",
      email: "pkmer@example.com",
      website: "https://pkmer.learnts.com",
    }),
  ).not.toThrow()
})
