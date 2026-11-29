/* eslint-disable @typescript-eslint/require-await */
// CODE

import { expect, it } from "vitest"
import { z } from "zod"

const Form = z.object({
  repoName: z.string(),
  keywords: z.array(z.string()).default([]), // 默认值
})

/**
type FormInput = {
 repoName: string;
 keywords?: string[] | undefined;
}
*/
type FormInput = z.input<typeof Form>

/**
type FormOutput = {
 repoName: string;
 keywords: string[];
}
 */
type FormOutput = z.infer<typeof Form>

/*
const validateFormInput: (values: unknown) => {
    repoName: string;
    keywords: string[];
}
*/
// export const validateFormInput = (values: unknown) => {
//   const parsedData = Form.parse(values)

//   return parsedData
// }

export const validateFormInput = (values: FormInput) => {
  const parsedData = Form.parse(values)

  return parsedData
}

// TESTS

it("Should include keywords if passed", async () => {
  const result = validateFormInput({
    repoName: "mattpocock",
    keywords: ["123"],
  })

  expect(result.keywords).toEqual(["123"])
})

it("Should automatically add keywords if none are passed", async () => {
  const result = validateFormInput({
    repoName: "mattpocock",
  })

  expect(result.keywords).toEqual([])
})

export { FormInput, FormOutput }
