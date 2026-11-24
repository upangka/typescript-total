interface Window {
  DEBUG: {
    getState(): {
      id: string
    }
  }
}

// 或者
// export {}

// declare global {
//   interface Window {
//     DEBUG: {
//       getState(): {
//         id: string
//       }
//     }
//   }
// }
