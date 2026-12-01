// import React from "react"
/**
 * How do we add a new base element to React's JSX?
 *
 * You'll need to do some detective work: check
 * out JSX.IntrinsicElements.
 *
 * The JSX namespace comes from React - you'll need
 * to check out React's type definitions.
 */

// declare module "react" {
//   namespace JSX {
//     interface IntrinsicElements {
//       "custom-element": {
//         children?: React.ReactNode
//         wow: "pkemr" | "22°のBlue"
//       }
//     }
//   }
// }

const element = <custom-element wow="22°のBlue">hello world</custom-element>

export { element }
