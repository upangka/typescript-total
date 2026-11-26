/* eslint-disable @typescript-eslint/no-unused-vars */
declare const somekey1: string

type User = {
  [somekey1]: string
}

// 升级成了索引签名了，key可以随便取
const u: User = {
  name: "some msg",
  xxx: "anoth msg",
}

const inner = "name"
declare const somekey2: typeof inner

/*
type Animal = {
  name: string;
}
 */
type Animal = {
  [somekey2]: string
}

const animal: Animal = {
  name: "Miao",
  // @ts-expect-error 不允许其他key
  age: 3,
}

export {}
