import type { DataContractValue } from '@ankhorage/contracts/data';

/*** Narrows serializable values to object records without exposing runtime objects. */
export function isDataContractRecord(
  value: DataContractValue,
): value is Readonly<Record<string, DataContractValue>> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/*** Narrows serializable values to serializable lists. */
export function isDataContractList(
  value: DataContractValue,
): value is readonly DataContractValue[] {
  return Array.isArray(value);
}
