function f1(...args: []) {
  void args
}
f1()
// @ts-expect-error 📌Expected 0 arguments, but got 1.
f1(1)

function f2(...args: [number, string]) {
  void args
}
// @ts-expect-error Expected 2 arguments, but got 1.
f2(1)
f2(1, "Pkmer")
// @ts-expect-error Expected 2 arguments, but got 3.
f2(1, "Pkmer", 3)
