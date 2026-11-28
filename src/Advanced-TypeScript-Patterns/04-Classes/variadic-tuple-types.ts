// 空元组类型
type A = []
type B = [1, 2]
type C = [...A, ...B, number]
type D = [...C, string, true, boolean, "Pkmer"]
// 最终type D = [1, 2, number, string, true, boolean, "Pkmer"]

export { D }
