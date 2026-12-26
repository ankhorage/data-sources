import type { DataContractValue } from '@ankhorage/contracts/data';

import { isDataContractRecord } from '../../../flow/dataContractGuards.js';
import type { BafuUnit } from '../../../types/bafu.js';

/*** Reads the unit a provider row states, without assuming one. */
export function readBafuUnit(row: DataContractValue | undefined): BafuUnit | undefined {
  if (row === undefined || !isDataContractRecord(row)) return undefined;
  const { unitName, unitSymbol } = row;
  if (typeof unitSymbol !== 'string' || unitSymbol.length === 0) return undefined;
  return { symbol: unitSymbol, ...(typeof unitName === 'string' ? { name: unitName } : {}) };
}
