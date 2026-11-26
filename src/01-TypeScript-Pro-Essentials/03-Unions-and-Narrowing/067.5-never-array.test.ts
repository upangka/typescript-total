type ShoppingCart = {
  items: Array<string>
}

const shoppingCart: ShoppingCart = {
  items: [], // 不给类型默认是never[]
}

console.log(shoppingCart.items)

shoppingCart.items.push("Apple")
shoppingCart.items.push("Banana")
