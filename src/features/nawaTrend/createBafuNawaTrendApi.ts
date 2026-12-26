import type { ExternalGraphQlApiDefinition } from '@ankhorage/contracts/data';

import { normalizeGraphQlApi } from '../../graphql/index.js';
import type { BafuNawaTrendDataset } from '../../types/bafuNawaTrend.js';

import {
  BAFU_DOWNLOAD_URL,
  BAFU_GRAPHQL_URL,
  NAWA_TREND_ATTRIBUTION,
  NAWA_TREND_FIELDS,
} from './constants/nawaTrend.js';

/***
 * Creates the public, read-only GraphQL descriptor for the BAFU NAWA Trend water-quality datasets:
 * measurements, station register and parameter register. No credential is required.
 *
 * The documents send no `limit`, so the provider rejects a result above 10,000 rows. An explicit
 * `limit` would silently cut the result instead.
 */
export function createBafuNawaTrendApi(): ExternalGraphQlApiDefinition {
  return normalizeGraphQlApi({
    id: 'bafu-nawa-trend',
    name: 'BAFU NAWA Trend',
    endpointUrl: BAFU_GRAPHQL_URL,
    introspectionEnabled: false,
    metadata: {
      attribution: { ...NAWA_TREND_ATTRIBUTION },
      csvListingUrl: `${BAFU_DOWNLOAD_URL}?list-type=2&prefix=water/nawa-trend/`,
    },
    operations: [
      operation(
        'measurements.list',
        'List measurements',
        'Water_NawaTrend_Data_Filter',
        'data',
        NAWA_TREND_FIELDS.data,
      ),
      operation(
        'stations.list',
        'List stations',
        'Water_NawaTrend_Stations_Filter',
        'stations',
        NAWA_TREND_FIELDS.stations,
      ),
      operation(
        'parameters.list',
        'List parameters',
        'Water_NawaTrend_Parameters_Filter',
        'parameters',
        NAWA_TREND_FIELDS.parameters,
      ),
    ],
  });
}

/*** Describes one NAWA Trend query with its fixed field selection. */
function operation(
  id: string,
  name: string,
  filterType: string,
  dataset: BafuNawaTrendDataset,
  fields: readonly string[],
) {
  return {
    id,
    name,
    kind: 'query' as const,
    variables: { type: 'object' as const, properties: { where: { type: 'object' as const } } },
    selectionPath: `water.nawa_trend.${dataset}`,
    document: `query BafuNawaTrend($where: ${filterType}) {
  water {
    nawa_trend {
      ${dataset}(where: $where) {
        ${fields.join('\n        ')}
      }
    }
  }
}`,
  };
}
