// 造一把只在这个模块里存在的烙铁，不导出、不运行、编译后消失。
declare const brand: unique symbol

type Brand<T, TBrand> = T & { [brand]: TBrand }

// 带 Password 身份标签的 string 类型（仅编译期存在，运行时仍是裸 string）
type Password = Brand<string, "Password">

function f(password: Password) {
  void password
}

// @ts-expect-error 普通字符串，没有配被烙印，拒绝接受
f("xxxx")
f("xxxx" as Password) // 类型断言，盖上 Password 印记的 string

//*****************************<START>正确用法:不让as散落,收拢到一个函数</START>***************************
function makePassword(password: string) {
  if (password.length < 8) {
    throw new Error("Password Too Short")
  }

  // 盖印：盖上 Password 印记的 string
  return password as Password
}

f(makePassword("xxx"))
//*****************************<END>正确用法:不让as散落,收拢到一个函数</END>*****************************
export { Brand }
