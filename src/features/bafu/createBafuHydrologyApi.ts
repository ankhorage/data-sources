import type { ExternalGraphQlApiDefinition } from '@ankhorage/contracts/data';

import { normalizeGraphQlApi } from '../../graphql/index.js';
import type { GraphQlOperationDefinition } from '../../graphql/types.js';
import type { BafuAggregation } from '../../types/bafu.js';

import { BAFU_API_ID, BAFU_ENDPOINT_URL, BAFU_MAX_WINDOW_DAYS } from './constants/bafu.js';
import { BAFU_LIVE_DOCUMENT, BAFU_STATIONS_DOCUMENT } from './constants/operations.js';
import { createBafuHistoricalDocument } from './utils/createBafuHistoricalDocument.js';

/*** Creates the public, read-only, credential-free BAFU hydrological observations data source. */
export function createBafuHydrologyApi(): ExternalGraphQlApiDefinition {
  return normalizeGraphQlApi({
    id: BAFU_API_ID,
    name: 'BAFU Hydrological Observations',
    endpointUrl: BAFU_ENDPOINT_URL,
    introspectionEnabled: false,
    operations: [
      queryOperation('stations', 'List stations', BAFU_STATIONS_DOCUMENT, 'stations'),
      queryOperation('live', 'Read live observations', BAFU_LIVE_DOCUMENT, 'data_live'),
      ...(Object.keys(BAFU_MAX_WINDOW_DAYS) as BafuAggregation[]).map((aggregation) =>
        queryOperation(
          aggregation,
          `Read historical observations (${aggregation})`,
          createBafuHistoricalDocument(aggregation),
          aggregation,
        ),
      ),
    ],
  });
}

/*** Describes one predefined query operation selecting a single observations table. */
function queryOperation(
  id: string,
  name: string,
  document: string,
  field: string,
): GraphQlOperationDefinition {
  return {
    id,
    name,
    document,
    kind: 'query',
    selectionPath: `$.data.water.observations.${field}`,
  };
}
