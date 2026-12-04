function f(data = 10) {
  let interval: ReturnType<typeof setInterval> | null
  const intervalFn = () => {
    if (interval) {
      return
    }
    interval = setInterval(() => {
      data++
    }, 1000)
  }

  intervalFn()
  return {
    getData: () => data,
    cancel() {
      if (interval) {
        clearInterval(interval)
        console.log("interval取消成功")
        interval = null
        return
      }
      console.log("没有interval")
    },
    resume: intervalFn,
  }
}
const obj = f(7)
// 多次、跨时间观察
console.log(obj.getData()) // 立刻：10
setTimeout(() => console.log(obj.getData()), 1000) // 1秒后：11
setTimeout(() => console.log(obj.getData()), 2000) // 2秒后：12
setTimeout(() => console.log(obj.getData()), 3000) // 3秒后：13

export {}
