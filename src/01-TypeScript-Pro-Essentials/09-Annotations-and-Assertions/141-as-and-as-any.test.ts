import { expect, it } from "vitest"

const handleFormData = (e: SubmitEvent) => {
  e.preventDefault()
  //   const data = new FormData(e.target as HTMLFormElement)
  //   const data = new FormData(e.target as any)

  //   先收窄再传
  if (!(e.target instanceof HTMLFormElement)) {
    throw new Error("Expected submit event from a form")
  }
  const data = new FormData(e.target) // 这里 e.target 已经是 HTMLFormElement，不用断言
  const value = Object.fromEntries(data.entries())
  return value
}

it("Should handle a form submit", () => {
  const form = document.createElement("form")
  form.innerHTML = `
    <input name="name" value="John Doe" />
  `

  form.onsubmit = (e) => {
    const value = handleFormData(e)
    expect(value).toEqual({ name: "John Doe" })
  }

  form.requestSubmit()

  expect.assertions(1)
})
