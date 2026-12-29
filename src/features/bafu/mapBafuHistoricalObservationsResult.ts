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

/***
 * Maps a historical response, preserving units, timestamps, validation status and source coordinates.
 *
 * `rawValue` retains the parsed JSON field, including null and invalid values. JSON numeric
 * spelling and precision already lost by parsing cannot be recovered: retain the existing
 * executor's `response.bodyText` separately when original wire evidence is required.
 * `sourceIdentity` identifies table/station/parameter/time, not a provider-assigned ID or revision.
 * The selected provider contract supplies neither a record ID nor a revision identifier.
 */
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
        table: options.aggregation,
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
