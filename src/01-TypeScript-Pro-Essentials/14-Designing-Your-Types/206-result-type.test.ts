import { Equal, Expect } from "@total-typescript/helpers"

type SuccessResult<TData> = {
  success: true
  data: TData
}

type ErrorResult<TError> = {
  success: false
  error: TError
}

// 可判别类型进行联合收窄
type Result<TData, TError> = SuccessResult<TData> | ErrorResult<TError>

const createRandomNumber = (): Result<number, Error> => {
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

/**
type Ex = {
    success: true;
    data: number;
} | {
    success: false;
    error: Error;
}
*/
type Ex = ReturnType<typeof createRandomNumber>

const result = createRandomNumber()

// 类型收窄
if (result.success) {
  console.log(result.data)

  type test = Expect<Equal<typeof result.data, number>>
} else {
  console.error(result.error)

  type test = Expect<Equal<typeof result.error, Error>>
}
