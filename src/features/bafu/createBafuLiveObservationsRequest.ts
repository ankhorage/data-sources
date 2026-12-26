import type { BafuLiveObservationsInput, BafuRequest } from '../../types/bafu.js';

import { BAFU_MAX_LIVE_WINDOW_DAYS } from './constants/bafu.js';
import { createBafuHydrologyApi } from './createBafuHydrologyApi.js';
import { createBafuSeriesVariables } from './utils/createBafuSeriesVariables.js';

/***
 * Creates a request for provisional live observations of one station within at most 12 hours.
 *
 * Units are looked up in the 10-minute series from one day before the window, because that series
 * trails the live feed.
 */
export function createBafuLiveObservationsRequest(input: BafuLiveObservationsInput): BafuRequest {
  const variables = createBafuSeriesVariables(input, BAFU_MAX_LIVE_WINDOW_DAYS);
  const unitsFrom = new Date(Date.parse(variables.from) - 86_400_000)
    .toISOString()
    .replace('.000Z', 'Z');

  return {
    api: createBafuHydrologyApi(),
    endpointId: 'graphql',
    operationId: 'live',
    values: { variables: { ...variables, unitsFrom } },
  };
}
