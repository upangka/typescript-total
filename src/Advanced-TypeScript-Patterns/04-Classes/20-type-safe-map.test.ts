/* eslint-disable @typescript-eslint/no-empty-object-type */
import { expect, it } from "vitest"

class TypeSafeStringMap<TMap extends Record<string, string> = {}> {
  private map: TMap
  constructor() {
    this.map = {} as TMap
  }

  get(key: keyof TMap): string {
    return this.map[key]
  }

  set<K extends string>(
    key: K,
    value: string,
  ): TypeSafeStringMap<TMap & Record<K, string>> {
    ;(this.map[key] as any) = value
    // this.map[key] = value

    // return this as TypeSafeStringMap<TMap & Record<K, string>>
    return this
  }
}

/*
此时的类型,Build 模式不断返回更多的类型信息
const map: {
 map: Record<"city", string> & Record<"program", string> & Record<"name", string>;
 get(key: "city" | "program" | "name"): string;
 set<K extends string>(key: K, value: string): TypeSafeStringMap<Record<"city", string> & Record<"program", string> & Record<"name", string> & Record<K, string>>;
}
*/
const map = new TypeSafeStringMap()
  .set("city", "深圳")
  .set("program", "typescript")
  .set("name", "Pkmer")

it("Should not allow getting values which do not exist", () => {
  map.get(
    // @ts-expect-error 不允许get不存在的值
    "jim",
  )
})

it("Should return values from keys which do exist", () => {
  expect(map.get("city")).toBe("深圳")
  expect(map.get("program")).toBe("typescript")
  expect(map.get("name")).toBe("Pkmer")
})
