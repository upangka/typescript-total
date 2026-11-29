import { fetchUser } from "../04-Classes/fake-external-lib"
import { Equal, Expect } from "@total-typescript/helpers"

/**
 * We're using a function from fake-external lib, but we need
 * to extend the types. Extract the types below.
 */

type FetchUserFunc = typeof fetchUser

type ParametersOfFetchUser = Parameters<FetchUserFunc>

type ReturnTypeOfFetchUserWithFullName = Awaited<ReturnType<FetchUserFunc>> & {
  msg: string
}

export const fetchUserWithFullName = async (
  ...args: ParametersOfFetchUser
): Promise<ReturnTypeOfFetchUserWithFullName> => {
  const user = await fetchUser(...args)
  return {
    ...user,
    msg: `${user.name}: ${user.slogon}`,
  }
}

type tests = [
  Expect<Equal<ParametersOfFetchUser, [string]>>,
  Expect<
    {
      id: string
      name: string
      slogon: string
      msg: string
    } extends ReturnTypeOfFetchUserWithFullName
      ? true
      : false
  >,
]
