/* eslint-disable @typescript-eslint/require-await */
async function fetchUser(id: string) {
  return {
    id,
    name: "Pkmer",
    slogon: "爱拼才会赢",
  }
}

async function fetchPost(id: string) {
  return {
    id,
    title: "TypeScript Total Advance",
    body: "深入讲解类型系统、泛型、条件类型与工程化实践，帮助开发者从熟练使用进阶到精通设计，构建类型安全的大型应用。",
  }
}

export { fetchUser, fetchPost }
