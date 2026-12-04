import { Equal, Expect } from "@total-typescript/helpers"

/**
 * This time, let's solve this with function overloads!
 */

function returnWhatIPassIn(t: 1): 1
function returnWhatIPassIn(t: "22°のBlue"): "22°のBlue"
function returnWhatIPassIn(t: unknown) {
  return t
}

const one = returnWhatIPassIn(1)
const matt = returnWhatIPassIn("22°のBlue")

type tests = [
  Expect<Equal<typeof one, 1>>,
  Expect<Equal<typeof matt, "22°のBlue">>,
]
