import { DynamicMiddleware } from "./22-dynamic-middleware.test"
import { fetchUser } from "./fake-external-lib"

// 数据管道,只是在ts编译层面做变化，并不是在运行时创建了不同类型的对象

// d1: DynamicMiddleware<string, number>
const d1 = new DynamicMiddleware((strNum: string) => parseInt(strNum))

/*
d2: DynamicMiddleware<string, {
    id: number;
    tag: string;
}>
*/
const d2 = d1.use((input) => {
  // input现在number类型
  return {
    id: input,
    tag: "typescript",
  }
})

/*
d3: DynamicMiddleware<string, {
    id: string;
    firstName: string;
    lastName: string;
}>
*/
const d3 = d2.use(async (input) => {
  // 现在input类型为 {id: number,tag: string}
  return await fetchUser(`${input.id}`)
})

/*
 result: Promise<{
    id: string;
    name: string;
    slogon: string;
}>
 */
const result = d3.run("20261128")

void result.then((output) => {
  // >>> { id: '20261128', name: 'Pkmer', slogon: '爱拼才会赢' }
  console.log(">>>", output)
})
