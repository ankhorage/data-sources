import type { DataContractValue } from '@ankhorage/contracts/data';

import { isDataContractRecord } from '../../../flow/dataContractGuards.js';
import type { BafuAggregation, BafuObservation, BafuUnit } from '../../../types/bafu.js';
import { BAFU_PARAMETERS } from '../constants/bafu.js';

/*** Maps one provider row, returning nothing when it cannot be attributed to a measurement. */
export function mapBafuObservation(
  row: DataContractValue,
  details: BafuObservationDetails,
): BafuObservation | undefined {
  if (!isDataContractRecord(row)) return undefined;
  const parameter = BAFU_PARAMETERS.find((candidate) => candidate === row.parameterName);
  const { timestamp, value } = row;
  const { stationNo } = details;
  if (parameter === undefined || typeof stationNo !== 'string') return undefined;
  if (typeof timestamp !== 'string' || Number.isNaN(Date.parse(timestamp))) return undefined;

  const measured = typeof value === 'number' && Number.isFinite(value);
  const { unit, validationStatus } = details;
  return {
    stationNo,
    sourceIdentity: { table: details.table, stationNo, parameterName: parameter, timestamp },
    ...(value === undefined ? {} : { rawValue: { representation: 'parsed-json', value } as const }),
    parameter,
    timestamp,
    value: measured ? value : null,
    valueState: measured ? 'measured' : readUnmeasuredState(value),
    validationStatus,
    ...(unit === undefined ? {} : { unit }),
  };
}

/*** Separates an absent value from one that is present but unusable. */
function readUnmeasuredState(value: DataContractValue | undefined): 'invalid' | 'missing' {
  return value === null || value === undefined ? 'missing' : 'invalid';
}

interface BafuObservationDetails {
  readonly stationNo: DataContractValue | undefined;
  readonly table: 'data_live' | BafuAggregation;
  readonly unit: BafuUnit | undefined;
  readonly validationStatus: BafuObservation['validationStatus'];
}
