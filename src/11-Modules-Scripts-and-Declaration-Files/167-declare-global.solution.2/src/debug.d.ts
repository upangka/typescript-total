// declare const DEBUG: {
//   getState(): { id: string }
// }

// 当.d.ts是模块的时候
export type User = Record<string, string>
declare global {
  const DEBUG: {
    getState(): { id: string }
  }
}

// 当.d.ts是脚本时候
// declare const DEBUG: {
//   getState(): { id: string }
// }
