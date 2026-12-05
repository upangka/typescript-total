/* eslint-disable @typescript-eslint/no-floating-promises */

function createStatefulTable<T>(config: { fetchData: () => Promise<T[]> }) {
  const data: T[] = []

  return {
    scrollCmd: async () => {
      const elements = await config.fetchData()
      data.push(...elements)
    },
    getElementsQuery: () => data,
  }
}

;(async () => {
  let count = 3
  const table = createStatefulTable({
    fetchData: () =>
      Promise.resolve([
        {
          id: crypto.randomUUID().replaceAll("-", ""),
          name: `22°のBlue-${count}`,
        },
      ]),
  })

  while (count) {
    await table.scrollCmd()
    console.log(table.getElementsQuery())
    count--
  }
})()

export {}
