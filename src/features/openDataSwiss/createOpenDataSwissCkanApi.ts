import type { ExternalRestApiDefinition } from '@ankhorage/contracts/data';

import { type ManualRestApiDefinition, normalizeManualRestApi } from '../../rest/index.js';

/***
 * Create the public, read-only CKAN descriptor for opendata.swiss dataset discovery.
 *
 * The descriptor exposes only the CKAN `package_search` and `package_show` actions. Both are
 * anonymous reads, so no credential reference is attached and no metadata write action exists.
 */
export function createOpenDataSwissCkanApi(): ExternalRestApiDefinition {
  return normalizeManualRestApi({
    id: 'opendata-swiss',
    name: 'opendata.swiss CKAN',
    baseUrl: 'https://ckan.opendata.swiss/api/3/action',
    endpoints: OPEN_DATA_SWISS_ENDPOINTS,
  });
}

const OPEN_DATA_SWISS_ENDPOINTS = [
  {
    id: 'package-search',
    path: '/package_search',
    operations: [
      {
        id: 'package.search',
        name: 'Search datasets',
        method: 'GET',
        intent: 'read',
        parameters: [
          { name: 'q', location: 'query', schema: { type: 'string' } },
          { name: 'fq', location: 'query', schema: { type: 'string' } },
          { name: 'sort', location: 'query', schema: { type: 'string' } },
          { name: 'rows', location: 'query', schema: { type: 'integer' } },
          { name: 'start', location: 'query', schema: { type: 'integer' } },
        ],
      },
    ],
  },
  {
    id: 'package-show',
    path: '/package_show',
    operations: [
      {
        id: 'package.show',
        name: 'Show dataset',
        method: 'GET',
        intent: 'read',
        parameters: [{ name: 'id', location: 'query', required: true, schema: { type: 'string' } }],
      },
    ],
  },
] satisfies ManualRestApiDefinition['endpoints'];
