export type ButtonType = "button" | "submit" | "reset"

type ButtonAttributes = {
  cancel: {
    type: ButtonType
  }
  confirm: {
    type: ButtonType
  }
}

const modifyButtons = (attributes: ButtonAttributes) => {}

/**
 * Object.freeze 只是浅层readonly
 *
 * const buttonAttributes: {
 *   readonly cancel: {
 *     type: string;
 *   };
 *   readonly confirm: {
 *     type: string;
 *   };
 * }
 */
// const buttonAttributes = Object.freeze({
//   cancel: {
//     type: "button",
//   },
//   confirm: {
//     type: "button",
//   },
// })

/**
 * as const 深层处理readonly
 *
 * const buttonAttributes: {
 *   readonly cancel: {
 *     readonly type: "button";
 *   };
 *   readonly confirm: {
 *     readonly type: "button";
 *   };
 * }
 */
const buttonAttributes = {
  cancel: {
    type: "button",
  },
  confirm: {
    type: "button",
  },
} as const

modifyButtons(buttonAttributes)
