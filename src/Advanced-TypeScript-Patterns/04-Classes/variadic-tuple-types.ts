// 空元组类型
type A = []
type B = [1, 2]
type C = [...A, ...B, number]
type D = [...C, string, true, boolean, "Pkmer"]
// 最终type D = [1, 2, number, string, true, boolean, "Pkmer"]

function f<TNum extends number>(n: TNum) {
  return [1, 2, n] as [...B, TNum]
}

// result的此时的类型是: [1, 2, 3]
const result = f(3)
void result

// 没有收窄
function f2<TNum>(n: TNum) {
  return [1, 2, n] as [...B, TNum]
}

// result的此时的类型是: [1, 2, number]
const result2 = f2(3)
void result2

export { D }
