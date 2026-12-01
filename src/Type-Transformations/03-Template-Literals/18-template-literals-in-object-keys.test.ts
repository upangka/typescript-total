import { Equal, Expect } from "@total-typescript/helpers"

type TemplateLiteralKey = `${"user" | "post" | "comment"}${"Id" | "Name"}`

// 分发
type ObjectOfKeys = Record<TemplateLiteralKey, string>

type tests = [
  Expect<
    Equal<
      ObjectOfKeys,
      {
        userId: string
        userName: string
        postId: string
        postName: string
        commentId: string
        commentName: string
      }
    >
  >,
]
