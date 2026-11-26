// 类型层的模板字面量类型，做联合展开

type AB = "a" | "b"

// ${} 在值层是「算一个结果」，在类型层是「穷举所有可能」
// type Pair = "aa" | "ab" | "ba" | "bb"
type Pair = `${AB}${AB}`
