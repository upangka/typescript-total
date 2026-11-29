import { z } from "zod"
import { it, expectTypeOf } from "vitest"

/**
 * 🕵️‍♂️ Refactor this code below to reduce the duplication,
 * while also making sure the cases don't go red!
 */

const ObjectWithId = z.object({
  id: z.uuid(),
})

// 推荐
const User = ObjectWithId.extend({
  name: z.string(),
})

// 普通对象结构
const idField = { id: z.string().uuid() }
const Post = z.object({
  ...idField,
  title: z.string(),
  body: z.string(),
})

// merge方法已经deprecated
const Comment = ObjectWithId.merge(
  z.object({
    text: z.string(),
  }),
)

it("Comment 的推断类型应为 { id: string; text: string }", () => {
  expectTypeOf<z.infer<typeof Comment>>().toEqualTypeOf<{
    id: string
    text: string
  }>()
})

it("Post 的推断类型应为 { id: string; title: string; body: string }", () => {
  expectTypeOf<z.infer<typeof Post>>().toEqualTypeOf<{
    id: string
    title: string
    body: string
  }>()
})

it("User 的推断类型应为 { id: string; name: string }", () => {
  expectTypeOf<z.infer<typeof User>>().toEqualTypeOf<{
    id: string
    name: string
  }>()
})
