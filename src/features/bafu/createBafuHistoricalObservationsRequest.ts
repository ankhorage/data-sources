import type { BafuHistoricalObservationsInput, BafuRequest } from '../../types/bafu.js';

import { BAFU_MAX_WINDOW_DAYS } from './constants/bafu.js';
import { createBafuHydrologyApi } from './createBafuHydrologyApi.js';
import { createBafuSeriesVariables } from './utils/createBafuSeriesVariables.js';

/***
 * Creates a bounded historical time-series request for one station and aggregation.
 *
 * The window is half-open (`from` inclusive, `to` exclusive) and limited so the response stays
 * below the provider row cap. Split longer periods into consecutive windows.
 */
export function createBafuHistoricalObservationsRequest(
  input: BafuHistoricalObservationsInput,
): BafuRequest {
  return {
    api: createBafuHydrologyApi(),
    endpointId: 'graphql',
    operationId: input.aggregation,
    values: {
      variables: createBafuSeriesVariables(input, BAFU_MAX_WINDOW_DAYS[input.aggregation]),
    },
  };
}
