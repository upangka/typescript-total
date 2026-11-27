declare const brand: unique symbol

type Brand<T, TBrand> = T & { [brand]: TBrand }
export type Valid<T> = Brand<T, "Valid">
export interface PasswordValues {
  password: string
  confirmPassword: string
}
