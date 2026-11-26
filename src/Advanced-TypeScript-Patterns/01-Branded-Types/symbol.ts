/* eslint-disable @typescript-eslint/no-unused-vars */

// ***********************<START>唯一symbol类型（unique symbol type）<START/>***********************
const s1 = Symbol("s1") // 类型为unique symbol: typeof s1
const s2 = Symbol("s1") // 类型为unique symbol: typeof s1

console.log(typeof s1 === typeof s2) // true
// 在ts中这里会提前检查，认为两个unique symbol不一样
// @ts-expect-error 这个比较看起来是无意的，因为 'typeof s1' 和 'typeof s2' 两个类型没有交集。
console.log(s1 === s2) // false

//  放宽类型，tsc不报错
const a: symbol = s1
const b: symbol = s2
console.log(a === b) // false
// ***********************<END>唯一symbol类型（unique symbol type）<END/>***********************

// ***********************<START>字符串字面量类型（string literal type）<START/>***********************
const str1 = "str1"
const str2 = "str2"
// @ts-expect-error ts也认为比较毫无意义
console.log(str1 === str2) // false

// 但是放宽类型就绕过ts的类型检查
const c: string = str1
const d: string = str2
console.log(c === d) // false
// ***********************<END>字符串字面量类型（string literal type）<END/>***********************

// ***********************<START>类型系统与值系统<START/>***********************
const id = Symbol("user id")
// 类型系统
type extype = typeof id // 转换成js后消失
// 值系统
const exvalue = typeof id // 转换成js后恒定为'symbol'
// ***********************<END>类型系统与值系统<END/>***********************

export {}
