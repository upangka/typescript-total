document.addEventListener("DOMContentLoaded", () => {
  const app = document.querySelector("#app")!
  app.innerHTML = "Hello World!"
})

// @ts-expect-error 不能看见服务端的全局
console.log(ONLY_AVAILABLE_ON_SERVER)
