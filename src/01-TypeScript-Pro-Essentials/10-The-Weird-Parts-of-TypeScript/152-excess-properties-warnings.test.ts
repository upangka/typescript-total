interface FetchOptions {
  url: string
  method?: string
  headers?: Record<string, string>
  body?: string
}
// const options: FetchOptions  声明variable annotation则search字段会报错
const options = {
  url: "/",
  method: "GET",
  headers: {
    "Content-Type": "application/json",
  },
  search: new URLSearchParams({
    limit: "10",
  }),
}

const myFetch = (options: FetchOptions) => {}

// 尽管options有多余的属性，但是传入仍然满足
myFetch(options)
