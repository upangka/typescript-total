import { it, expect } from "vitest"
import mini from "./mini-modern"

it("自定义方法(3) 应返回 9", () => {
  const r = mini.自定义方法(3)
  expect(r).toBe(9)
})
