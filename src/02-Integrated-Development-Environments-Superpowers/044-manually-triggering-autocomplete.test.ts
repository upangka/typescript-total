/**
 * windows vscode ctrl + space 快捷键冲突了
 * 我改成了alt + /
 * triggerSuggest
 */

type MyObj = {
  foo: string
  bar: number
  baz: boolean
}

const acceptsObj = (obj: MyObj) => {}

acceptsObj({
  // Autocomplete in here!
  bar: 1,
  baz: false,
  foo: "hi world",
})

document.addEventListener(
  // Autocomplete this string!
  "DOMContentLoaded",
  (event) => {
    console.log(event)
  },
)
