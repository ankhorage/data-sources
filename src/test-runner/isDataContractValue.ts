import type { DataContractValue } from '@ankhorage/contracts/data';

/*** Determine whether an unknown value recursively conforms to the data contract. */
export function isDataContractValue(value: unknown): value is DataContractValue {
  if (value === null || ['boolean', 'number', 'string'].includes(typeof value)) return true;
  if (Array.isArray(value)) return value.every(isDataContractValue);
  return typeof value === 'object' && Object.values(value).every(isDataContractValue);
}
