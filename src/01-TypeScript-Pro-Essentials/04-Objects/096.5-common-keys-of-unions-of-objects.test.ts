import { expect, it } from "vitest"
/**
 * User | Organisation | Product 的公共键是 id、name、imageId。
 * 所以只要把参数类型从 unknown 换成这个联合，规则自动帮你把三个独有字段拦掉、两个公共字段放行
 */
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

const getAvatarImage = (entity: Entity) => {
  {
    // Should not be able to access properties that are
    // not common to both types
    // 必须报错（非公共字段）

    // age 只存在于 User，联合类型上不可读
    // @ts-expect-error age is not common to all members
    void entity.age

    // address 只存在于 Organisation
    // @ts-expect-error address is not common to all members
    void entity.address

    // price 只存在于 Product
    // @ts-expect-error price is not common to all members
    void entity.price
  }

  return {
    url: `https://via.placeholder.com/${entity.imageId}`,
    alt: `${entity.name} Avatar`,
  }
}

it("Should work for a user", () => {
  const result = getAvatarImage({
    id: "1",
    name: "John",
    age: 20,
    imageId: "abc123",
  })

  expect(result).toEqual({
    url: "https://via.placeholder.com/abc123",
    alt: "John Avatar",
  })
})

it("Should work for an organisation", () => {
  const result = getAvatarImage({
    id: "1",
    name: "Total TypeScript",
    address: "1 Main Street",
    imageId: "abc123",
  })

  expect(result).toEqual({
    url: "https://via.placeholder.com/abc123",
    alt: "Total TypeScript Avatar",
  })
})

it("Should work for a product", () => {
  const result = getAvatarImage({
    id: "1",
    name: "TypeScript Mug",
    price: 10,
    imageId: "abc123",
  })

  expect(result).toEqual({
    url: "https://via.placeholder.com/abc123",
    alt: "TypeScript Mug Avatar",
  })
})
