import { describe, it } from "vitest"
import { Brand } from "./Brand"

interface User {
  id: string
  name: string
  maxConversionAmount: number
}

type AuthorizedUser = Brand<User, "AuthorizedUser">
type ConvertedAmount = Brand<number, "ConvertedAmount">

// Mocks a function that uses an API to convert
// One currency to another
// Conversion：转换, Conversion Rate “转化率/转换率
const getConversionRateFromApi = async (
  amount: number,
  from: string,
  to: string,
) => {
  // 收拢，从业务角度说，从这里才能获得ConvertAmount。数据流
  return Promise.resolve((amount * 0.82) as ConvertedAmount)
}

// Mocks a function which actually performs the conversion
/*
performConversion(user: AuthorizedUser, to: string, amount: ConvertedAmount)
//                      ↑ 门1：用户得授权              ↑ 门2：金额得转换
*/
const performConversion = async (
  user: AuthorizedUser,
  to: string,
  amount: ConvertedAmount,
) => {}

const ensureUserCanConvert = (user: User, amount: ConvertedAmount) => {
  // 该用户被允许的最高换汇额度
  if (user.maxConversionAmount < amount) {
    throw new Error("User cannot convert currency")
  }

  return user as AuthorizedUser
}

describe("Possible implementations", () => {
  it("Should error if you do not authorize the user first", () => {
    const handleConversionRequest = async (
      user: User,
      from: string,
      to: string,
      amount: number,
    ) => {
      const convertedAmount = await getConversionRateFromApi(amount, from, to)

      // @ts-expect-error user需要经过校验认证
      await performConversion(user, to, convertedAmount)
    }
  })

  it("Should error if you do not convert the amount first", () => {
    const handleConversionRequest = async (
      user: User,
      from: string,
      to: string,
      amount: number,
    ) => {
      // @ts-expect-error 需要拿到转换印
      const authorizedUser = ensureUserCanConvert(user, amount)

      // @ts-expect-error 需要拿到转换印
      await performConversion(authorizedUser, to, amount)
    }
  })

  it("Should pass type checking if you authorize the user AND convert the amount", () => {
    const handleConversionRequest = async (
      user: User,
      from: string,
      to: string,
      amount: number,
    ) => {
      const convertedAmount = await getConversionRateFromApi(amount, from, to)
      const authorizedUser = ensureUserCanConvert(user, convertedAmount)

      await performConversion(authorizedUser, to, convertedAmount)
    }
  })
})
