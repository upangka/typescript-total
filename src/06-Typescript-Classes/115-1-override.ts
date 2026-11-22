/**
 * override 保持同步，稳定
 */
class A {
  log(msg: string) {
    console.log("A>>>", msg)
  }
}

class B extends A {
  override log(msg: string) {
    super.log(msg)
    console.log("B>>>", msg)
  }
}

new B().log("Hi World")
