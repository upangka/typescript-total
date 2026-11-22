type SearchParams = {
  q?: string
  page?: number
  pageSize?: number
  sort?: string
  order?: "asc" | "desc"
}

/**
 * type ReadOnlySearchParams = {
 *   readonly q?: string | undefined;
 *   readonly page?: number | undefined;
 *   readonly pageSize?: number | undefined;
 *   readonly sort?: string | undefined;
 *   readonly order?: "asc" | "desc" | undefined;
 * }
 */
type ReadOnlySearchParams = Readonly<SearchParams>

const handleSearchParams = (search: ReadOnlySearchParams) => {
  // Do something with the search params

  // @ts-expect-error Should not be able to modify readonly
  search.q = "test"

  // @ts-expect-error Should not be able to modify readonly
  search.page = 1

  // @ts-expect-error Should not be able to modify readonly
  search.pageSize = 10

  // @ts-expect-error Should not be able to modify readonly
  search.sort = "name"

  // @ts-expect-error Should not be able to modify readonly
  search.order = "asc"
}
