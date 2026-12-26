import type {
  BafuNawaTrendRequest,
  BafuNawaTrendStationsInput,
} from '../../types/bafuNawaTrend.js';

import { createBafuNawaTrendApi } from './createBafuNawaTrendApi.js';
import { createNawaTrendListFilter } from './utils/createNawaTrendListFilter.js';

/*** Creates a station register request, optionally selected by station ID or canton code. */
export function createBafuNawaTrendStationsRequest(
  input: BafuNawaTrendStationsInput = {},
): BafuNawaTrendRequest {
  return {
    api: createBafuNawaTrendApi(),
    endpointId: 'graphql',
    operationId: 'stations.list',
    values: {
      variables: {
        where: {
          ...createNawaTrendListFilter('id', input.stationIds),
          ...createNawaTrendListFilter('canton', input.cantons),
        },
      },
    },
  };
}
