/* eslint-disable @typescript-eslint/no-unused-vars */
// 显示：const brand: typeof brand
declare const brand: unique symbol
declare const arand: symbol
// 显示const a: typeof a
const a: unique symbol = Symbol()
// 显示const b: typeof b
const b = Symbol()

/*
type Foo = {
  readonly someattr: unique symbol;
  otherattr: symbol;
  anotherattr: unique symbol;
  bnotherattr: unique symbol;
  [brand]: unique symbol;
  [arand]: symbol;
}
*/
type Foo = {
  // 声明unique symbol的属性需要readonly
  readonly someattr: unique symbol
  // @ts-expect-error 需要声明为readonly
  otherattr: unique symbol
  // 不需要readonly: 因为不是第一声明
  anotherattr: typeof a
  bnotherattr: typeof b
  [brand]: typeof brand
  [arand]: typeof arand
}

export { Foo }
