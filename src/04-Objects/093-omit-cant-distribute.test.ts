/**
 * Omit 遇联合拍扁
 * Omit 遇联合会「先取公共键交集、再删键」，独有字段在取交集那一步就丢了
 */

export type User = {
  id: string
  name: string
  age: number
  imageId: string
}

type Organisation = {
  id: string
  name: string
  address: string
  imageId: string
}

type Product = {
  id: string
  name: string
  price: number
  imageId: string
}

type Entity = User | Organisation | Product

/**
 * type EntityWithoutId = {
 *     name: string;
 *     imageId: string;
 * }
 */
type EntityWithoutId = Omit<Entity, "id">

type keys = keyof Entity // "id" | "name" | "imageId"
/**
 * keyof (User | Organisation | Product)
 *
 * 对联合类型取 keyof，拿到的是各成员键的交集（公共键），不是并集：
 *
 * 类型        键
 * ---------------------------------------------------------
 * User        id, name, age, imageId
 * Organisation id, name, address, imageId
 * Product     id, name, price, imageId
 * ---------------------------------------------------------
 * 交集        id, name, imageId
 */
