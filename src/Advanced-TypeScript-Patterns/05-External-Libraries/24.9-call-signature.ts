/* eslint-disable @typescript-eslint/no-explicit-any */
interface MyFn {
  (name: string): any // ← 没有 key！这就是调用签名
}

declare const f: MyFn

f("hi")

declare const func: FBoth
interface FBoth {
  (name: string): boolean // 调用签名 ①
  (path: string, handler: () => void): number // 调用签名 ②
}

func("hello") // 匹配 ①，返回 any
func("/user", () => {}) // 匹配 ②，返回 number

export {}
