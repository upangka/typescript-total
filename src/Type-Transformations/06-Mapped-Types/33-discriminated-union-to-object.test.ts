/* eslint-disable @typescript-eslint/no-empty-object-type */
import { Equal, Expect } from "@total-typescript/helpers"

// 这个很巧妙
// type Routes = "/" | "/about" | "/admin" | "/admin/users"
type Routes = Route["route"]
type RoutesObject = {
  [R in Route["route"]]: Extract<Route, { route: R }>["search"]
}

// type RoutesObject = {
//   [R in Route as R["route"]]: R["search"]
// }

type Route =
  | {
      route: "/"
      search: {
        page: string
        perPage: string
      }
    }
  | { route: "/about"; search: {} }
  | { route: "/admin"; search: {} }
  | { route: "/admin/users"; search: {} }

type Ex = RoutesObject

type tests = [
  Expect<
    Equal<
      RoutesObject,
      {
        "/": {
          page: string
          perPage: string
        }
        "/about": {}
        "/admin": {}
        "/admin/users": {}
      }
    >
  >,
]
