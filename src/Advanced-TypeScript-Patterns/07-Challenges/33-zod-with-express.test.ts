import express, { RequestHandler } from "express"
import { it } from "vitest"
import { z, ZodError } from "zod"
import { Equal, Expect } from "@total-typescript/helpers"

const app = express()

const makeTypeSafeHandler = <TQuery = any, TBody = any>(
  config: {
    query?: z.ZodType<TQuery>
    body?: z.ZodType<TBody>
  },
  handler: RequestHandler<any, any, TBody, TQuery>,
): RequestHandler => {
  return (req, res, next) => {
    const { query, body } = req
    if (config.query) {
      try {
        config.query.parse(query)
      } catch (e) {
        return res.status(400).send((e as ZodError).message)
      }
    }
    if (config.body) {
      try {
        config.body.parse(body)
      } catch (e) {
        return res.status(400).send((e as ZodError).message)
      }
    }
    return handler(req as Parameters<typeof handler>[0], res, next)
  }
}

it("Should make the query AND body type safe", () => {
  app.get(
    "/users",
    makeTypeSafeHandler(
      {
        query: z.object({
          id: z.string(),
          city: z.string(),
        }),
        body: z.object({
          name: z.string(),
          isvip: z.boolean(),
        }),
      },
      (req, res) => {
        void req.query
        void req.body.name

        type tests = [
          Expect<Equal<typeof req.query, { id: string; city: string }>>,
          Expect<Equal<typeof req.body, { name: string; isvip: boolean }>>,
        ]
      },
    ),
  )
})

it("Should default them to any if not passed in config", () => {
  app.get(
    "/users",
    // 传递空对象，z.ZodType没有提取TQuery默认为any，同理TBody
    makeTypeSafeHandler({}, (req, res) => {
      type tests = [
        Expect<Equal<typeof req.query, any>>,
        Expect<Equal<typeof req.body, any>>,
      ]
    }),
  )
})
