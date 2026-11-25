import { Equal, Expect } from "@total-typescript/helpers"

type SuccessResult<TData> = {
  success: true
  data: TData
}

type ErrorResult<TError> = {
  success: false
  error: TError
}

type Result<TData, TError = Error> = SuccessResult<TData> | ErrorResult<TError>

const createRandomNumber = (): Result<number> => {
  const num = Math.random()

  if (num > 0.5) {
    return {
      success: true,
      data: num,
    }
  }

  return {
    success: false,
    error: new Error("Something went wrong Woops..."),
  }
}

const result = createRandomNumber()

// 类型收窄
if (result.success) {
  console.log(result.data)

  type test = Expect<Equal<typeof result.data, number>>
} else {
  console.error(result.error)

  type test = Expect<Equal<typeof result.error, Error>>
}
