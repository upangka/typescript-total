/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { expect, it } from "vitest"
import { keyof } from "zod"

type GetParamKeys<TTranslation extends string> = TTranslation extends ""
  ? []
  : TTranslation extends `${string}{${infer Param}}${infer Tail}`
    ? [Param, ...GetParamKeys<Tail>]
    : [] // 无参数：一个都不许传

// 第一版
// const translate = <T extends Record<string, string>, K extends keyof T>(
//   translations: T,
//   key: K,
//   ...args: GetParamKeys<T[K]> extends [string, ...string[]]
//     ? [Record<GetParamKeys<T[K]>[number], any>]
//     : []
// ) => {
//   const translation = translations[key]
//   const params: any = args[0] || {}

//   return translation.replace(/{(\w+)}/g, (_, key) => params[key])
// }

type ArgsFor<TTranslation extends string> =
  GetParamKeys<TTranslation> extends []
    ? []
    : [params: Record<GetParamKeys<TTranslation>[number], any>]

const translate = <T extends Record<string, string>, K extends keyof T>(
  translations: T,
  key: K,
  ...args: ArgsFor<T[K]>
) => {
  const translation = translations[key]
  const params: any = args[0] || {}

  return translation.replace(/{(\w+)}/g, (_, key) => params[key])
}

// TESTS

const translations = {
  title: "Hello, {name}!",
  subtitle: "You have {count} unread messages.",
  button: "Click me!",
} as const

it("Should translate a translation without parameters", () => {
  const buttonText = translate(translations, "button")

  expect(buttonText).toEqual("Click me!")
})

it("Should translate a translation WITH parameters", () => {
  const subtitle = translate(translations, "subtitle", {
    count: "2",
  })

  expect(subtitle).toEqual("You have 2 unread messages.")
})

it("Should force you to provide parameters if required", () => {
  // @ts-expect-error 需要name
  translate(translations, "title")
})

it("Should not let you pass parameters if NOT required", () => {
  // @ts-expect-error 不接受第三个参数
  translate(translations, "button", {})
})

export {}
