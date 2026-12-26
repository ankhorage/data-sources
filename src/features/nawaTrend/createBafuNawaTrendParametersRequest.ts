import type {
  BafuNawaTrendParametersInput,
  BafuNawaTrendRequest,
} from '../../types/bafuNawaTrend.js';

import { createBafuNawaTrendApi } from './createBafuNawaTrendApi.js';
import { createNawaTrendListFilter } from './utils/createNawaTrendListFilter.js';

/*** Creates a parameter register request, optionally selected by parameter ID or group. */
export function createBafuNawaTrendParametersRequest(
  input: BafuNawaTrendParametersInput = {},
): BafuNawaTrendRequest {
  return {
    api: createBafuNawaTrendApi(),
    endpointId: 'graphql',
    operationId: 'parameters.list',
    values: {
      variables: {
        where: {
          ...createNawaTrendListFilter('parameterId', input.parameterIds),
          ...createNawaTrendListFilter('parameterGroup', input.parameterGroups),
        },
      },
    },
  };
}
