/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-redundant-type-constituents */

// Ex1 类型为 string
type Ex1 = "Pkmer" | string
// Ex2 类型为 string
type Ex2 = keyof Record<"name", string> | keyof Record<string, string>
// Ex3 类型为 never
type Ex3 = keyof {}
// Ex4 类型为 "name" | "amount"
type Ex4 = keyof {} | keyof { name: string } | keyof { amount: number }

export { Ex1, Ex2, Ex3, Ex4 }
