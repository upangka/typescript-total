import { Equal, Expect } from "@total-typescript/helpers"
import z from "zod"

const Todo = z.object({ title: z.string() })

const URL = "https://jsonplaceholder.typicode.com/todos/1"
const getServerSideProps = async () => {
  const json = await fetch(URL).then((data) => data.json())
  console.log(">>>json", json)
  const data = Todo.parse(json)
  console.log(">>>data", data)
  return {
    props: {
      data,
    },
  }
}

/**
() => Promise<{
    props: {
        data: {
            title: string;
        };
    };
}>
 */
type FType = typeof getServerSideProps

type InferPropsFromServerSideFunction<T> = T extends (...args: any) => Promise<{
  props: infer TData
}>
  ? TData
  : never

type tests = [
  Expect<
    Equal<
      InferPropsFromServerSideFunction<typeof getServerSideProps>,
      { data: { title: string } }
    >
  >,
]

await getServerSideProps()
