import { it } from "vitest"

enum Method {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  DELETE = "DELETE",
}

const request = (url: string, method: Method) => {
  // ...
}

it("Should force you to use the enum values", () => {
  request(
    "https://example.com",
    // @ts-expect-error Should use Enum
    "GET",
  )

  request(
    "https://example.com",
    // @ts-expect-error Should use Enum
    "POST",
  )

  request("https://example.com", Method.GET)
  request("https://example.com", Method.POST)
})

it("Should give you an error if you pass a different enum with the same value", () => {
  enum Method2 {
    GET = "GET",
    POST = "POST",
    PUT = "PUT",
    DELETE = "DELETE",
  }

  request(
    "https://example.com",
    // @ts-expect-error Should use the Method.GET
    Method2.GET,
  )
})
