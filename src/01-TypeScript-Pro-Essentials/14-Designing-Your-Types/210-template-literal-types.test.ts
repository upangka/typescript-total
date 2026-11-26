type AbsoluteRoute = `/${string}`

const goToRoute = (route: AbsoluteRoute) => {
  // ...
}

goToRoute("/")
goToRoute("/about")
goToRoute("/contact")

goToRoute(
  // @ts-expect-error Should starts with '/'
  "somewhere",
)
