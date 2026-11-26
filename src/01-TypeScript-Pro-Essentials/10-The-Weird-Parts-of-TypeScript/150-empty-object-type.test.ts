const acceptAnythingExceptNullOrUndefined = (
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  input: {},
) => {}

acceptAnythingExceptNullOrUndefined("hello")
acceptAnythingExceptNullOrUndefined(42)
acceptAnythingExceptNullOrUndefined(true)
acceptAnythingExceptNullOrUndefined(Symbol("foo"))
acceptAnythingExceptNullOrUndefined({})
acceptAnythingExceptNullOrUndefined([])
acceptAnythingExceptNullOrUndefined(() => {})
acceptAnythingExceptNullOrUndefined(/foo/)
acceptAnythingExceptNullOrUndefined(new Error("foo"))

acceptAnythingExceptNullOrUndefined(
  // @ts-expect-error Can't
  null,
)
acceptAnythingExceptNullOrUndefined(
  // @ts-expect-error Can't
  undefined,
)
