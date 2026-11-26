/**
 * Omit<Entity, "id">                DistributiveOmit<Entity, "id">
 *         ↓                                    ↓
 *   keyof 联合 = 公共键交集            T extends any 分发
 *   (id|name|imageId)                 拆成 User|Org|Product
 *         ↓                                    ↓
 *   删 id                              各自 Omit 删 id
 *         ↓                                    ↓
 *   { name; imageId }                 三支联合，独有字段全在
 *   ❌ age/address/price 丢失          ✅ age/address/price 保住
 */

import { Equal, Expect } from "@total-typescript/helpers"

type User = {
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

type DistributiveOmit<T, K extends PropertyKey> = T extends any
  ? Omit<T, K>
  : never

type EntityWithoutId = DistributiveOmit<Entity, "id">

type test = Expect<
  Equal<
    EntityWithoutId,
    | {
        name: string
        age: number
        imageId: string
      }
    | {
        name: string
        address: string
        imageId: string
      }
    | {
        name: string
        price: number
        imageId: string
      }
  >
>
