/**
 * { [  key  :  string  ] :  number }
         ↑       ↑            ↑
        键名    键的类型      值的类型

    [] 就是这个「切换到键类型模式」的开关。没有它，string 会被当成属性名；
     
 * key：只是个占位名字，写 k、prop、anything 都行，跟函数参数名一个性质——它不出现在最终类型里，纯粹是让你读着顺
 * string：键的类型约束，这才是干货。它规定"这个对象的键必须是 string"
 * number：值的类型。它规定"只要键是 string，取出来的值一定是 number"
 */

interface Scores {
  [subject: string]: number
}
const scores: Scores = {}
// const scores: Record<string, number> = {}

scores.math = 95
scores.english = 90
scores.science = 85

// js语法
const key = "name"
// eslint-disable-next-line prefer-const
let user = { [key]: "Pkmer" } // { name: 'Pkmer' }
