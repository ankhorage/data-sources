import type * as h5wasm from 'h5wasm';

/*** Read scalar ODIM attributes with the type and sentinel validation required by radar products. */
export const odimAttributes = {
  finiteNumber(group: h5wasm.Group, name: string): number {
    const value = number(group, name);
    if (!Number.isFinite(value)) throw new TypeError(`ODIM attribute ${name} must be finite.`);
    return value;
  },
  number,
  optional,
  optionalString,
  string,
};

/*** Read one numeric ODIM attribute, allowing documented non-finite sentinel values. */
function number(group: h5wasm.Group, name: string): number {
  const value = optional(group, name);
  if (typeof value !== 'number') throw new TypeError(`ODIM attribute ${name} must be numeric.`);
  return value;
}

/*** Read the first available non-empty string among documented provider casing variants. */
function optionalString(group: h5wasm.Group, names: readonly string[]): string | undefined {
  for (const name of names) {
    const value = optional(group, name);
    if (typeof value === 'string' && value.length > 0) return value;
  }
  return undefined;
}

/*** Read an optional scalar ODIM attribute through h5wasm's HDF5 attribute abstraction. */
function optional(group: h5wasm.Group, name: string): h5wasm.OutputData | undefined {
  const attribute = Object.entries(group.attrs).find(
    ([attributeName]) => attributeName === name,
  )?.[1];
  return attribute === undefined ? undefined : (attribute.value ?? undefined);
}

/*** Read the first available string attribute among documented provider casing variants. */
function string(group: h5wasm.Group, names: readonly string[]): string {
  const value = optionalString(group, names);
  if (value === undefined) throw new TypeError(`Missing ODIM attribute ${names.join(' or ')}.`);
  return value;
}
