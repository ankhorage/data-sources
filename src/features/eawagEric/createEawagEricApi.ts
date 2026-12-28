import type { DataOperationParameter, ExternalRestApiDefinition } from '@ankhorage/contracts/data';

import { type ManualRestApiDefinition, normalizeManualRestApi } from '../../rest/index.js';

/*** Create the read-only Eawag ERIC CKAN descriptor for published resource discovery. */
export function createEawagEricApi(): ExternalRestApiDefinition {
  return normalizeManualRestApi({
    id: 'eawag-eric',
    name: 'Eawag ERIC',
    description:
      'Published Eawag research data resources. Resource-specific licence and attribution apply.',
    baseUrl: 'https://opendata.eawag.ch/api/3/action',
    endpoints: ENDPOINTS,
  });
}

const QUERY = {
  name: 'q',
  location: 'query',
  schema: { type: 'string' },
} satisfies DataOperationParameter;
const DATASET = {
  name: 'id',
  location: 'query',
  required: true,
  schema: { type: 'string' },
} satisfies DataOperationParameter;

const ENDPOINTS = [
  {
    id: 'package-search',
    path: '/package_search',
    operations: [
      {
        id: 'package.search',
        name: 'Search published resources',
        method: 'GET',
        intent: 'read',
        parameters: [QUERY],
      },
    ],
  },
  {
    id: 'package-show',
    path: '/package_show',
    operations: [
      {
        id: 'package.show',
        name: 'Get published resource metadata',
        method: 'GET',
        intent: 'read',
        parameters: [DATASET],
      },
    ],
  },
] satisfies ManualRestApiDefinition['endpoints'];
