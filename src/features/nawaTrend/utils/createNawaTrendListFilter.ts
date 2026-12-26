/***
 * Creates one `_in` filter entry, or none for an omitted selection. An empty selection is rejected so
 * it can never widen a query to the whole register.
 */
export function createNawaTrendListFilter(
  field: string,
  values: readonly string[] | undefined,
): Readonly<Record<string, { readonly _in: readonly string[] }>> {
  if (values === undefined) return {};
  if (values.length === 0 || values.some((value) => value.trim().length === 0)) {
    throw new TypeError(`${field} selection must contain non-empty values.`);
  }
  return { [field]: { _in: [...values] } };
}
