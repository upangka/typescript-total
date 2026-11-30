/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-empty-object-type */
import { expect, it } from "vitest"
import { Equal, Expect } from "@total-typescript/helpers"
// 捕获值，直接累加
// Clue - this will be needed!
type PayloadsToDiscriminatedUnion<T extends Record<string, any>> = {
  [K in keyof T]: { type: K } & T[K]
}[keyof T]

/**
 * It turns a record of handler information into a discriminated union:
 *
 * | { type: "LOG_IN", username: string, password: string }
 * | { type: "LOG_OUT" }
 */
type TestingPayloadsToDiscriminatedUnion = PayloadsToDiscriminatedUnion<{
  LOG_IN: { username: string; password: string }
  LOG_OUT: {}
}>

type Ex = Record<
  "LOG_IN",
  {
    username: string
    password: string
  }
> &
  Record<"LOG_OUT", {}>

type Er = PayloadsToDiscriminatedUnion<Ex>

/**
 * Clue:
 *
 * You'll need to add two generics here!
 */
export class DynamicReducer<
  TState,
  TPayloadContainer extends Record<string, any> = {},
> {
  private handlers = {} as Record<
    string,
    (state: TState, payload: any) => TState
  >

  addHandler<
    const TType extends string,
    TPayLoad extends Record<string, any> = {},
  >(
    type: TType,
    handler: (state: TState, payload: TPayLoad) => TState,
  ): DynamicReducer<TState, TPayloadContainer & Record<TType, TPayLoad>> {
    this.handlers[type] = handler

    return this
  }

  reduce(
    state: TState,
    action: PayloadsToDiscriminatedUnion<TPayloadContainer>,
  ): TState {
    void action.type
    const handler = this.handlers[action.type]
    if (!handler) {
      return state
    }

    return handler(state, action)
  }
}

interface State {
  username: string
  password: string
}

const reducer = new DynamicReducer<State>()
  .addHandler(
    "LOG_IN",
    (state, action: { username: string; password: string }) => {
      return {
        username: action.username,
        password: action.password,
      }
    },
  )
  .addHandler("LOG_OUT", () => ({
    username: "",
    password: "",
  }))
  .addHandler("UPDATE_USERNAME", (state, action: { username: string }) => ({
    ...state,
    username: action.username,
  }))

it("Should return the new state after LOG_IN", () => {
  const state = reducer.reduce(
    { username: "", password: "" },
    { type: "LOG_IN", username: "foo", password: "bar" },
  )

  type test = [Expect<Equal<typeof state, State>>]

  expect(state).toEqual({ username: "foo", password: "bar" })

  reducer.reduce(
    { username: "", password: "" },
    { type: "UPDATE_USERNAME", username: "Pkmer" },
  )
})

it("Should return the new state after LOG_OUT", () => {
  const state = reducer.reduce(
    { username: "foo", password: "bar" },
    { type: "LOG_OUT" },
  )

  type test = [Expect<Equal<typeof state, State>>]

  expect(state).toEqual({ username: "", password: "" })
})

it("Should error if you pass it an incorrect action", () => {
  const state = reducer.reduce(
    { username: "foo", password: "bar" },
    {
      // @ts-expect-error 不允许
      type: "NOT_ALLOWED",
    },
  )
})

it("Should error if you pass an incorrect payload", () => {
  const state = reducer.reduce(
    { username: "foo", password: "bar" },
    // @ts-expect-error 缺少其他参数
    {
      type: "LOG_IN",
    },
  )
})

/**
type ReducerParams = ({
 type: "LOG_IN";
} & {
 username: string;
 password: string;
}) | {
 type: "LOG_OUT";
} | ({
 type: "UPDATE_USERNAME";
} & {
 username: string;
})
 */
type ReducerParams = Parameters<typeof reducer.reduce>[1]

export { ReducerParams }
