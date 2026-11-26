type AppEvent = {
  message: string
}

const processUserMap = (eventMap: Map<string, AppEvent>) => {
  const event = eventMap.get("error")
  if (event) {
    const message = event.message
    throw new Error(message)
  }
}
