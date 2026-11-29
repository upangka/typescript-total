export interface MiniStatic {
  (): void // 调用签名：让 mini 能被 mini() 调用
}

declare const mini: MiniStatic

export default mini
