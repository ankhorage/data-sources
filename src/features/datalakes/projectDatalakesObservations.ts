import type {
  DatalakesDatasetResult,
  DatalakesDownload,
  DatalakesObservationProjection,
  DatalakesVariableResult,
} from '../../types/datalakes.js';

import { createDatalakesObservationRows } from './createDatalakesObservationRows.js';
import { validateDatalakesProjection } from './validateDatalakesProjection.js';

/*** Projects only the verified flat-table format; preserves reasons when attribution is ambiguous. */
export function projectDatalakesObservations(input: {
  readonly dataset: DatalakesDatasetResult;
  readonly download: DatalakesDownload;
  readonly variables?: readonly DatalakesVariableResult[];
}): DatalakesObservationProjection {
  const validated = validateDatalakesProjection(input);
  if ('reason' in validated) {
    return { status: 'unresolved', rows: [], issues: [validated] };
  }
  return createDatalakesObservationRows(validated);
}
