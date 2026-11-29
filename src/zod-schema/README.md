# Zod

## 核心

### `parse`运行时检查

Zod 的 `parse` 是“ **验，验不过就炸** ”,`parse` 的价值不在“转”，在“拦”

[01-number.test.ts](./01-number.test.ts)

```TypeScript
export const toString = (num: unknown) => {
  // 进函数先别碰 num，拿 Zod 的 number schema 在门口把它验了。
  // 验得过，它才是个真 number，你再 String()；验不过，让 Zod 直接抛，别让它流进 String。
  const parsed = numberParser.parse(num)
  return String(parsed)
}
```

## 目录

- [x] Runtime Type Checking with Zod
- [ ] Verify Unknown APIs with an Object Schema
- [ ] Create an Array of Custom Types
- [ ] Extract a Type from a Parser Object
- [ ] Make Schemas Optional
- [ ] Set a Default Value with Zod
- [ ] Be Specific with Allowed Types
- [ ] Complex Schema Validation
- [ ] Reduce Duplicated Code by Composing Schemas
- [ ] Transform Data from Within a Schema
