// 处理器类型：吃一个字符串，吐一个字符串
type Handler = (text: string) => string

// 原始业务处理器
const shout: Handler = (text) => text + "!!!"

function withLogging(handler: Handler): Handler {
  return (text) => {
    console.log("[进入logging] 参数:", text)

    const result = handler(text)

    console.log("[离开logging] 结果:", result)
    return result
  }
}

function withNonEmptyGuard(handler: Handler): Handler {
  return (text) => {
    if (text.trim() === "") {
      return "(空输入，被拦截，原 handler 未执行)"
    }
    return handler(text)
  }
}

function makeHandler(config: { prefix?: string }, handler: Handler): Handler {
  return (text) => {
    const finalText = config.prefix ? config.prefix + text : text
    return handler(finalText)
  }
}

const withPrefix = makeHandler({ prefix: ">> " }, shout)

// ✅ 每一层都接收一个 Handler，返回一个 Handler，直接串起来
const finalHandler = withNonEmptyGuard(withLogging(withPrefix))

finalHandler("hi")
finalHandler("")

/**output
[进入logging] 参数: hi
[离开logging] 结果: >> hi!!!
 */

export {}
