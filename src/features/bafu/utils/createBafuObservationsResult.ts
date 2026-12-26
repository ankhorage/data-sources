import type { DataSourceDiagnosticResult } from '@ankhorage/contracts/data';

import type {
  BafuObservation,
  BafuObservationsResult,
  BafuParameter,
} from '../../../types/bafu.js';
import { BAFU_PARAMETERS, BAFU_SOURCE } from '../constants/bafu.js';

import { createBafuDiagnostic } from './createBafuDiagnostic.js';

/*** Orders mapped rows by time, since the provider order is undefined, and reports gaps. */
export function createBafuObservationsResult<TObservation extends BafuObservation>(
  mapped: readonly (TObservation | undefined)[],
  requested: readonly BafuParameter[] = BAFU_PARAMETERS,
): DataSourceDiagnosticResult<BafuObservationsResult<TObservation>> {
  const observations = mapped
    .filter((observation): observation is TObservation => observation !== undefined)
    .sort(
      (left, right) =>
        Date.parse(left.timestamp) - Date.parse(right.timestamp) ||
        left.parameter.localeCompare(right.parameter),
    );
  const skipped = mapped.length - observations.length;

  return {
    ok: true,
    data: {
      observations,
      missingParameters: requested.filter(
        (parameter) =>
          !observations.some(
            (observation) =>
              observation.parameter === parameter && observation.valueState === 'measured',
          ),
      ),
      source: BAFU_SOURCE,
    },
    diagnostics:
      skipped === 0
        ? []
        : [
            createBafuDiagnostic(
              'parse-error',
              `Skipped ${skipped} BAFU row(s) without station, parameter or timestamp.`,
              'warning',
            ),
          ],
  };
}
