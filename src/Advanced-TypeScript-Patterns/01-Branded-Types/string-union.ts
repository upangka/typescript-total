const a: unique symbol = Symbol()
const anotherFn = "自定义拓展方法"

type Brand = string & {
  [anotherFn]: () => typeof a
}

function f(brand: Brand) {
  // 这里演示主要为了让ts的编译能够通过，为品牌类型建立心智模型
  brand.自定义拓展方法()
}

export { f, Brand, a }
