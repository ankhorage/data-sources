import type { DataContractValue, DataSourceDiagnosticResult } from '@ankhorage/contracts/data';

import { isDataContractRecord } from '../../flow/dataContractGuards.js';
import type {
  BafuLiveObservation,
  BafuObservationsResult,
  BafuParameter,
} from '../../types/bafu.js';

import { createBafuObservationsResult } from './utils/createBafuObservationsResult.js';
import { mapBafuObservation } from './utils/mapBafuObservation.js';
import { parseBafuTimestamp } from './utils/parseBafuTimestamp.js';
import { readBafuTable } from './utils/readBafuTable.js';
import { readBafuUnit } from './utils/readBafuUnit.js';

/***
 * Maps a live response. Values are uncorrected and therefore provisional.
 *
 * `rawValue` is the parsed JSON field, not its original numeric wire spelling. Keep the
 * executor's `response.bodyText` separately for original wire evidence. `sourceIdentity`
 * retains the live table/station/parameter/time coordinates; the selected provider contract
 * supplies no record ID or revision identifier. No identifier is synthesized.
 *
 * A value is stale when it is older than `maxAgeMinutes` at `asOf`; the caller owns both.
 */
export function mapBafuLiveObservationsResult(
  response: DataContractValue | undefined,
  options: MapBafuLiveOptions,
): DataSourceDiagnosticResult<BafuObservationsResult<BafuLiveObservation>> {
  const oldestFresh = parseBafuTimestamp(options.asOf, 'asOf') - options.maxAgeMinutes * 60_000;
  const table = readBafuTable(response, 'data_live');
  if (!table.ok) return table;
  const units = readBafuTable(response, 'units');
  if (!units.ok) return units;

  return createBafuObservationsResult(
    table.data.map((row) => {
      const record = isDataContractRecord(row) ? row : {};
      const unitRow = units.data.find(
        (unit) => isDataContractRecord(unit) && unit.parameterName === record.parameterName,
      );
      const observation = mapBafuObservation(row, {
        table: 'data_live',
        stationNo: record.stationNo,
        validationStatus: record.releaseStatus === 0 ? 'provisional' : 'unknown',
        unit: readBafuUnit(unitRow),
      });
      return observation === undefined
        ? undefined
        : { ...observation, stale: Date.parse(observation.timestamp) < oldestFresh };
    }),
    options.parameters,
  );
}

interface MapBafuLiveOptions {
  /** UTC reference time, `YYYY-MM-DDTHH:MM:SSZ`. */
  readonly asOf: string;
  readonly maxAgeMinutes: number;
  readonly parameters?: readonly BafuParameter[];
}
