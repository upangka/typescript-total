/* eslint-disable no-undef */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
// 柯里化，高阶函数

const f = (callback) => async () => await callback()

let r = await f(
  async () =>
    await new Promise((r) =>
      setTimeout(() => {
        r(3)
      }, 1000),
    ),
)()

console.log(r) // node currying.js 1秒之后输出 3
