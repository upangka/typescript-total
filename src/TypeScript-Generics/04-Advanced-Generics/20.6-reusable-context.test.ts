/* eslint-disable @typescript-eslint/no-empty-object-type */
import { CSSProperties } from "react"

/**
 * In this implementation, we need to specify the theme
 * inside useStyled wherever we use it. This is not ideal.
 *
 * See if you can refactor useStyled into a function called
 * makeUseStyled which returns a useStyled function, typed
 * with the theme.
 *
 * Desired API:
 *
 * const useStyled = makeUseStyled<MyTheme>();
 */

/*
const useStyled = <TTheme = {}>(func: (theme: TTheme) => CSSProperties) => {
  // Imagine that this function hooks into a global theme
  // and returns the CSSProperties
  return {} as CSSProperties
}

interface MyTheme {
  color: {
    primary: string
  }
  fontSize: {
    small: string
  }
}

const buttonStyle = useStyled<MyTheme>((theme) => ({
  color: theme.color.primary,
  fontSize: theme.fontSize.small,
}))

const divStyle = useStyled<MyTheme>((theme) => ({
  backgroundColor: theme.color.primary,
}))
*/

interface MyTheme {
  color: {
    primary: string
  }
  fontSize: {
    small: string
  }
}

// 这里不是从值从推断出TTheme,而是注入源类型参数，用于在下游推断出各种内容
// 工厂函数
const makeUseStyled = <TTheme = {}>() => {
  return (func: (theme: TTheme) => CSSProperties) => {
    // Imagine that this function hooks into a global theme
    // and returns the CSSProperties
    return {} as CSSProperties
  }
}

// 注入源类型参数的位置(类型预填充)：在顶层传递类型参数，并在下游各处进行推断
const useStyled = makeUseStyled<MyTheme>() // // ← 显式注入

// 使用的时候useStyled此时已经有了MyTheme的类型
const buttonStyle = useStyled((theme) => ({
  color: theme.color.primary,
  fontSize: theme.fontSize.small,
}))

const divStyle = useStyled((theme) => ({
  color: theme.color.primary,
  fontSize: theme.fontSize.small,
}))
