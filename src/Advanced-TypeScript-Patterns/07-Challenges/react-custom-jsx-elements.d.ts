import type React from "react" // 扶正成 module + 引入 React 名字

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "custom-element": {
        children?: React.ReactNode
        wow: "pkemr" | "22°のBlue"
      }
    }
  }
}
