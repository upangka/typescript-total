/* eslint-disable no-undef */
const mini = () => {}
mini["自定义方法"] = (n) => {
  console.log(">>> 自定义方法被调用")
  return n ** 2
}
export default mini
