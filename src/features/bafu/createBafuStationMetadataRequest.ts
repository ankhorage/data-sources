import type { BafuRequest, BafuStationMetadataInput } from '../../types/bafu.js';

import { createBafuHydrologyApi } from './createBafuHydrologyApi.js';
import { assertBafuStationNo } from './utils/assertBafuStationNo.js';

/*** Creates a station-metadata request for all or selected stations. */
export function createBafuStationMetadataRequest(
  input: BafuStationMetadataInput = {},
): BafuRequest {
  if (input.stationNos?.length === 0) throw new TypeError('stationNos must not be empty.');
  const stationNos = input.stationNos?.map(assertBafuStationNo);

  return {
    api: createBafuHydrologyApi(),
    endpointId: 'graphql',
    operationId: 'stations',
    values: { variables: stationNos === undefined ? {} : { where: { no: { _in: stationNos } } } },
  };
}
