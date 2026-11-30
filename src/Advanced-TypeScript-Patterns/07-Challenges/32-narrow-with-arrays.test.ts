import { Equal, Expect } from "@total-typescript/helpers"

interface Fruit {
  name: string
  price: number
}

// 模拟从值提取的类型
type Ex = readonly [
  {
    readonly name: "apple"
    readonly price: 1
  },
  {
    readonly name: "banana"
    readonly price: 2
  },
]

/* type En: 
{readonly name: "apple";readonly price: 1;} 
| {readonly name: "banana";readonly price: 2;}
*/

type En = Ex[number]
// Rp 类型： type Rx = "apple" | "banana" 确定方法参数
type Rp = Ex[number]["name"]

// 确定返回值类型 {readonly name: "banana";readonly price: 2;}
type Rr = Extract<Ex[number], { name: "banana" }>

export const wrapFruit = <const TFruits extends ReadonlyArray<Fruit>>(
  fruits: TFruits,
) => {
  const getFruit = <TName extends TFruits[number]["name"]>(name: TName) => {
    return fruits.find((fruit) => fruit.name === name) as Extract<
      TFruits[number],
      { name: TName }
    >
  }

  return {
    getFruit,
  }
}

const fruits = wrapFruit([
  {
    name: "apple",
    price: 1,
  },
  {
    name: "banana",
    price: 2,
  },
])

const banana = fruits.getFruit("banana")
const apple = fruits.getFruit("apple")

// @ts-expect-error not allow
const notAllowed = fruits.getFruit("not-allowed")

type tests = [
  Expect<Equal<typeof apple, { readonly name: "apple"; readonly price: 1 }>>,
  Expect<Equal<typeof banana, { readonly name: "banana"; readonly price: 2 }>>,
]
