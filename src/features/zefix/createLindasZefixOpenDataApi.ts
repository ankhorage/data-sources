import type { ExternalRestApiDefinition } from '@ankhorage/contracts/data';

import { type ManualRestApiDefinition, normalizeManualRestApi } from '../../rest/index.js';

/*** Creates the public, read-only LINDAS descriptor for predefined Zefix discovery queries. */
export function createLindasZefixOpenDataApi(): ExternalRestApiDefinition {
  return normalizeManualRestApi({
    id: 'lindas-zefix',
    name: 'LINDAS Zefix Open Data',
    baseUrl: 'https://register.ld.admin.ch',
    endpoints: LINDAS_ZEFIX_ENDPOINTS,
  });
}

const LINDAS_ZEFIX_ENDPOINTS = [
  {
    id: 'company-discovery',
    path: '/query/',
    operations: [
      {
        id: 'company.discover',
        name: 'Discover companies',
        method: 'POST',
        intent: 'read',
        request: { contentType: 'application/x-www-form-urlencoded; charset=UTF-8' },
        parameters: [
          { name: 'query', location: 'body', required: true, schema: { type: 'string' } },
        ],
      },
    ],
  },
] satisfies ManualRestApiDefinition['endpoints'];
