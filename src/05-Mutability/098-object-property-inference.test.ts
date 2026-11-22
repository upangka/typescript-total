export type ButtonAttributes = {
  type: "button" | "submit" | "reset"
}

const modifyButton = (attributes: ButtonAttributes) => {}

const buttonAttributes = {
  type: "button", // 这里默认会被inference 为 string，需要进行收窄
} as const

/**
 * type Ex = {
 *     readonly type: "button";
 * }
 */
type Ex = typeof buttonAttributes

modifyButton(buttonAttributes)

// Example 2

const modifyButtons = (attributes: ButtonAttributes[]) => {}

const buttonsToChange: ButtonAttributes[] = [
  {
    type: "button",
  },
  {
    type: "submit",
  },
]
modifyButtons(buttonsToChange)

/**
 * const buttonsToChange = [
 *   {
 *     type: "button",
 *   },
 *   {
 *     type: "submit",
 *   },
 * ] as const
 *
 * modifyButtons([...buttonsToChange])
 */
