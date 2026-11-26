/**
 * How do we annotate the errors this function throws?
 */

export type PossibleErrors = SyntaxError | DOMException

const getUserFromLocalStorage = (id: string) => {
  const user = localStorage.getItem(id)
  if (!user) {
    return undefined
  }

  return JSON.parse(user)
}

try {
  const user = getUserFromLocalStorage("user-1")
} catch (e) {
  if (e instanceof SyntaxError) {
    void e // ✅ 收窄成 SyntaxError
  } else if (e instanceof DOMException) {
    void e // ✅ 收窄成 DOMException
  } else {
    // 既不是 SyntaxError 也不是 DOMException —— 兜底
    throw e // 重新抛出未知错误
  }
}
