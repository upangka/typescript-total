type F1 = (name: string) => boolean
type F2 = (path: string, handler: () => void) => number

type FBoth = F1 & F2

declare const f: FBoth

f("hello") // ✅ 走 F1
f("/user", () => {}) // ✅ 走 F2，返回 number

export { F1, F2 }
