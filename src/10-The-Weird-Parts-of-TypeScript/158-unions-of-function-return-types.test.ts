const idToUppercase = (obj: { id: string }) => {
  return obj.id.toUpperCase()
}
const idToInt = (obj: { id: string }) => {
  return parseInt(obj.id)
}

/**
 * 两个参数类型长得一模一样,交集还是它自己 { id: string },不冲突、不消亡!所以 func 要求实参是 { id: string },
 * 传的 obj 正好是 { id: string } → 完美对上,不报错。
 */
const funcs = [idToUppercase, idToInt]

const resolveAll = (obj: { id: string }) => {
  return funcs.map((func) => {
    return func(obj)
  })
}

const result = resolveAll({
  id: "123",
})
