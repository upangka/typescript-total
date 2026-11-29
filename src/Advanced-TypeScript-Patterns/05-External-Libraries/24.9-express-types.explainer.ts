/* eslint-disable @typescript-eslint/no-explicit-any */
import express, { type RequestHandler } from "express"
import dayjs from "dayjs"

const app = express()

// /user/pkmer?id=20261129
const getUser: RequestHandler<
  {
    // params 路径参数
    name: string
  },
  {
    // response body
    id: string
    name: string
    msg: string
  },
  any,
  {
    // query 查询参数
    id: string
  }
> = (req, res) => {
  const id = req.query.id
  const name = req.params.name
  const now = dayjs()
  const msg = now.format("YYYY-MM-DD HH:mm:ss")
  console.log(">>>", msg)

  res.send({
    id,
    name,
    msg,
  })
}

app.get("/user/:name", getUser)

app.listen(3000)
