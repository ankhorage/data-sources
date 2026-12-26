import type { DataOperationParameter, ExternalRestApiDefinition } from '@ankhorage/contracts/data';

import { type ManualRestApiDefinition, normalizeManualRestApi } from '../../rest/index.js';

import { DATALAKES_API_URL } from './constants/datalakes.js';

/***
 * Create the portable, read-only Eawag Datalakes descriptor for dataset discovery and downloads.
 *
 * Public datasets need no credential. Embargoed downloads require a provider password or API key
 * and are deliberately not described here. Licenses and citations apply per dataset.
 *
 * The published documentation names the file-list filter `dataset_id`, but the service ignores it
 * and returns every file; the descriptor uses the `datasets_id` filter that the service and the
 * official Datalakes web application apply.
 */
export function createDatalakesApi(): ExternalRestApiDefinition {
  return normalizeManualRestApi({
    id: 'datalakes',
    name: 'Eawag Datalakes',
    description: 'Swiss lake datasets. License and citation are defined per dataset.',
    baseUrl: DATALAKES_API_URL,
    endpoints: DATALAKES_ENDPOINTS,
  });
}

const DATASET_ID = {
  name: 'dataset_id',
  location: 'path',
  required: true,
  schema: { type: 'integer' },
} satisfies DataOperationParameter;

const FILE_ID = { ...DATASET_ID, name: 'file_id' } satisfies DataOperationParameter;

const DATALAKES_ENDPOINTS = [
  {
    id: 'datasets',
    path: '/datasets',
    operations: [{ id: 'dataset.list', intent: 'read', method: 'GET', name: 'List datasets' }],
  },
  {
    id: 'dataset',
    path: '/datasets/{dataset_id}',
    operations: [
      {
        id: 'dataset.get',
        name: 'Get dataset',
        method: 'GET',
        intent: 'read',
        parameters: [DATASET_ID],
      },
    ],
  },
  {
    id: 'dataset-parameters',
    path: '/datasetparameters/{dataset_id}',
    operations: [
      {
        id: 'dataset-parameter.list',
        name: 'List dataset variables',
        method: 'GET',
        intent: 'read',
        parameters: [DATASET_ID],
      },
    ],
  },
  {
    id: 'lakes',
    path: '/selectiontables/lakes',
    operations: [{ id: 'lake.list', intent: 'read', method: 'GET', name: 'List lakes' }],
  },
  {
    id: 'licenses',
    path: '/selectiontables/licenses',
    operations: [{ id: 'license.list', intent: 'read', method: 'GET', name: 'List licenses' }],
  },
  {
    id: 'organisations',
    path: '/selectiontables/organisations',
    operations: [
      { id: 'organisation.list', intent: 'read', method: 'GET', name: 'List organisations' },
    ],
  },
  {
    id: 'parameters',
    path: '/selectiontables/parameters',
    operations: [{ id: 'parameter.list', intent: 'read', method: 'GET', name: 'List parameters' }],
  },
  {
    id: 'sensors',
    path: '/selectiontables/sensors',
    operations: [{ id: 'sensor.list', intent: 'read', method: 'GET', name: 'List sensors' }],
  },
  {
    id: 'files',
    path: '/files',
    operations: [
      {
        id: 'file.list',
        name: 'List dataset files',
        method: 'GET',
        intent: 'read',
        parameters: [
          { name: 'datasets_id', location: 'query', required: true, schema: { type: 'integer' } },
        ],
      },
    ],
  },
  {
    id: 'recent-file',
    path: '/files/recent/{dataset_id}',
    operations: [
      {
        id: 'file.get-recent',
        name: 'Get most recent dataset file',
        method: 'GET',
        intent: 'read',
        parameters: [DATASET_ID],
      },
    ],
  },
  {
    id: 'download',
    path: '/download/{file_id}',
    operations: [
      {
        id: 'file.download',
        name: 'Download file',
        method: 'GET',
        intent: 'read',
        parameters: [FILE_ID],
      },
    ],
  },
  {
    id: 'download-csv',
    path: '/download/csv/{file_id}',
    operations: [
      {
        id: 'file.download-csv',
        name: 'Download file as CSV',
        method: 'GET',
        intent: 'read',
        parameters: [FILE_ID],
      },
    ],
  },
  {
    id: 'latest-value',
    path: '/data/{dataset_id}/{axis}',
    operations: [
      {
        id: 'value.get-latest',
        name: 'Get latest one-dimensional value',
        method: 'GET',
        intent: 'read',
        parameters: [
          DATASET_ID,
          { name: 'axis', location: 'path', required: true, schema: { type: 'string' } },
        ],
      },
    ],
  },
] satisfies ManualRestApiDefinition['endpoints'];
