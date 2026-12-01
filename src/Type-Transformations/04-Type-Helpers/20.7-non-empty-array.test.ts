type NonEmptyArray<T> = [T, ...T[]]

export const makeEnum = (values: NonEmptyArray<string | number>) => {}

makeEnum(["a", 1])
makeEnum(["a", "b", "c"])

// @ts-expect-error 至少要有一个元素
makeEnum([])
