import "./index"

declare module "./index" {
  interface MiniStatic {
    inc(n: number): number
    自定义方法(n: number): number
  }
}
