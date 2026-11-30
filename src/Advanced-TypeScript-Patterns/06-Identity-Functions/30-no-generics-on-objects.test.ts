/**
 * fetchers is an object where you can optionally
 * pass keys that match the route names.
 *
 * BUT - how do we prevent the user from passing
 * fetchers that don't exist in the routes array?
 *
 * We'll need to change this to a function which takes
 * in the config as an argument.
 *
 * Desired API:
 *
 * const config = makeConfigObj(config);
 */

// interface Config<TRoutes extends Array<string>> {
//   routes: TRoutes
//   fetchers: {
//     [K in TRoutes[number]]?: () => any
//   }
// }

// function makeConfigObj<const TRoutes extends string[]>(
//   config: Config<TRoutes>,
// ) {
//   return config
// }

// export const configObj = makeConfigObj({
//   routes: ["/", "/about", "/contact"],
//   fetchers: {
//     "/about": () => {},
//   },
// })

interface ConfigObj<TRoute extends string> {
  routes: TRoute[]
  fetchers: {
    [K in TRoute]?: () => any
  }
}

const makeConfigObj = <TRoute extends string>(config: ConfigObj<TRoute>) =>
  config

export const configObj = makeConfigObj({
  routes: ["/", "/about", "/contact"],
  fetchers: {
    "/about": () => {},
  },
})

const pickFunc = <T extends string>(arr: T[]): T => arr[0]

// TS 要找一个 T，让 ["/", "/about", "/contact"] 能塞进 T[]
const r = pickFunc(["/", "/about", "/contact"])
// type rType = "/" | "/about" | "/contact"
type rType = typeof r

export { rType }
