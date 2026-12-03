# The Art of Type Arguments

## 核心

### 🔥下钻提取类型

Generics at Different Levels

[12-generics-at-different-levels.test.ts](./12-generics-at-different-levels.test.ts)

```TypeScript
const getHomePageFeatureFlags = <THomePageConfig>(
  config: {
    rawConfig: {
      featureFlags: {
        homePage: THomePageConfig // 下钻到底层做类型提取
      }
    }
  },
  override: (flags: THomePageConfig) => THomePageConfig,
) => {
  return override(config.rawConfig.featureFlags.homePage)
}
```

## 目录

- [x] Generics at Different Levels
- [x] Typed Object Keys
- [x] Make a Generic Wrapper for a Function
- [x] Understand Literal Inference in Generics
- [x] Understand Generic Inference When Using Objects as Arguments
- [x] Inferring Literal Types from any Basic Type
- [x] Infer the Type of an Array Member
- [x] Generics in a Class Names Creator
- [x] Generics in React Query
