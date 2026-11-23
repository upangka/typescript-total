/**
 * How do we annotate the errors this function throws?
 */

export type PossibleErrors = SyntaxError | DOMException

export type Result<T> =
  | {
      ok: true
      data: T
    }
  | {
      ok: false
      error: PossibleErrors
    }

const getUserFromLocalStorage = (id: string): Result<unknown> => {
  try {
    const user = localStorage.getItem(id)
    if (!user) return { ok: false, error: new DOMException("Not found") }
    return { ok: true, data: JSON.parse(user) } // 若 parse 抛，下面 catch 兜住
  } catch (e) {
    if (e instanceof SyntaxError) return { ok: false, error: e }
    throw e // 非预期错误照抛
  }
}

// 调用处：错误进了返回值，TS 强制你处理
const res = getUserFromLocalStorage("user-1")
if (res.ok) {
  void res.data // ✅
} else {
  void res.error // ✅ SyntaxError | DOMException，类型系统把关
}
