type Route = `/${string}`

export const goToRoute = (route: Route) => {}

// Should succeed:

goToRoute("/users")
goToRoute("/")
goToRoute("/admin/users")

// Should error:

// @ts-expect-error 需要以/开头
goToRoute("users/1")
// @ts-expect-error 需要以/开头
goToRoute("http://facebook.com")
