import { myFunc } from "./dist/index.js"

myFunc("Hello world")

myFunc(
  // @ts-expect-error Should be string type
  123,
)
