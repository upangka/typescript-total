/**
 * 本身在这里声明是一种错误的形式
 * 但是在tsconfig.json中配置了： "skipLibCheck": true
 * 则不会检查
 */
export const myFunc = () => {}
// string写成sssssstring也不报错
export type Ex = sssssssstring
