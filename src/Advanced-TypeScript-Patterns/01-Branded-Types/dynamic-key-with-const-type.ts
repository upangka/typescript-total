/* eslint-disable @typescript-eslint/no-unused-vars */
const somekey = "name"

/* ts推断出来的类型
type User = {
    name: "string";
}
*/
type User = {
  [somekey]: "string"
}

export {}
