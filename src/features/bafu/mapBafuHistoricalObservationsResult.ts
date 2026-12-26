import type { DataContractValue, DataSourceDiagnosticResult } from '@ankhorage/contracts/data';

import { isDataContractRecord } from '../../flow/dataContractGuards.js';
import type {
  BafuAggregation,
  BafuObservation,
  BafuObservationsResult,
  BafuParameter,
} from '../../types/bafu.js';

import { createBafuObservationsResult } from './utils/createBafuObservationsResult.js';
import { mapBafuObservation } from './utils/mapBafuObservation.js';
import { readBafuTable } from './utils/readBafuTable.js';
import { readBafuUnit } from './utils/readBafuUnit.js';

/*** Maps a historical response, preserving units, timestamps and validation status. */
export function mapBafuHistoricalObservationsResult(
  response: DataContractValue | undefined,
  options: MapBafuHistoricalOptions,
): DataSourceDiagnosticResult<BafuObservationsResult> {
  const table = readBafuTable(response, options.aggregation);
  if (!table.ok) return table;

  return createBafuObservationsResult(
    table.data.map((row) => {
      const record = isDataContractRecord(row) ? row : {};
      const { station = null } = record;
      return mapBafuObservation(row, {
        stationNo: isDataContractRecord(station) ? station.no : undefined,
        validationStatus: readValidationStatus(record.releaseState),
        unit: readBafuUnit(row),
      });
    }),
    options.parameters,
  );
}

/*** Translates the published release-state codes; anything else stays unknown. */
function readValidationStatus(
  releaseState: DataContractValue | undefined,
): BafuObservation['validationStatus'] {
  if (releaseState === '1') return 'provisional';
  if (releaseState === '2') return 'validated';
  return releaseState === '3' ? 'final' : 'unknown';
}

interface MapBafuHistoricalOptions {
  readonly aggregation: BafuAggregation;
  readonly parameters?: readonly BafuParameter[];
}
