declare module "*.png" {
  const png: string
  export { png as default, png }
}

// 此时文件已经是一个模块了
// export {}

// declare module "*.png" 与「文件是模块」无法共存
// declare global {
//   module "*.png" {
//     const png: string
//     export { png as default, png }
//   }
// }
