const getResolvedIconSize = (
  iconSize: "small" | "medium" | "large" | (string & {}),
) => {
  switch (iconSize) {
    case "small":
      return 16
    case "medium":
      return 32
    case "large":
      return 48
    default:
      return iconSize
  }
}

getResolvedIconSize("medium")
