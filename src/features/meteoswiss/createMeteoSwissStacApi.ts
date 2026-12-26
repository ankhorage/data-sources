import type { ExternalRestApiDefinition } from '@ankhorage/contracts/data';

import { type ManualRestApiDefinition, normalizeManualRestApi } from '../../rest/index.js';

import {
  METEOSWISS_RADAR_COLLECTION_ID,
  METEOSWISS_SMN_COLLECTION_ID,
  METEOSWISS_STAC_BASE_URL,
} from './constants/meteoSwiss.js';

/***
 * Create the portable, credential-free MeteoSwiss STAC descriptor for SwissMetNet station and
 * radar precipitation asset discovery.
 *
 * Every operation accepts an optional `if-none-match` value. The existing executor reports the
 * resulting `304 Not Modified` as an `http-error` diagnostic with response status 304.
 */
export function createMeteoSwissStacApi(): ExternalRestApiDefinition {
  return normalizeManualRestApi({
    id: 'meteoswiss-stac',
    name: 'MeteoSwiss Open Data STAC',
    description: 'Source: MeteoSwiss (CC BY 4.0).',
    baseUrl: METEOSWISS_STAC_BASE_URL,
    endpoints: ENDPOINTS,
  });
}

const CONDITION = {
  name: 'if-none-match',
  location: 'header',
  schema: { type: 'string' },
} as const;

const PAGE = [
  { name: 'limit', location: 'query', default: 100, schema: { type: 'integer' } },
  { name: 'cursor', location: 'query', schema: { type: 'string' } },
  CONDITION,
] as const;

const SMN_PATH = `/collections/${METEOSWISS_SMN_COLLECTION_ID}`;
const RADAR_PATH = `/collections/${METEOSWISS_RADAR_COLLECTION_ID}`;

const ENDPOINTS = [
  {
    id: 'smn-collection',
    path: SMN_PATH,
    operations: [
      {
        id: 'smn-collection.get',
        name: 'Get SwissMetNet collection and metadata files',
        method: 'GET',
        intent: 'read',
        parameters: [CONDITION],
      },
    ],
  },
  {
    id: 'smn-stations',
    path: `${SMN_PATH}/items`,
    operations: [
      {
        id: 'smn-station.list',
        name: 'List SwissMetNet stations',
        method: 'GET',
        intent: 'read',
        parameters: PAGE,
      },
    ],
  },
  {
    id: 'smn-station',
    path: `${SMN_PATH}/items/{stationId}`,
    operations: [
      {
        id: 'smn-station.get',
        name: 'Get one SwissMetNet station and its files',
        method: 'GET',
        intent: 'read',
        parameters: [
          { name: 'stationId', location: 'path', required: true, schema: { type: 'string' } },
          CONDITION,
        ],
      },
    ],
  },
  {
    id: 'radar-days',
    path: `${RADAR_PATH}/items`,
    operations: [
      {
        id: 'radar-day.list',
        name: 'List radar precipitation days',
        method: 'GET',
        intent: 'read',
        parameters: PAGE,
      },
    ],
  },
  {
    id: 'radar-day',
    path: `${RADAR_PATH}/items/{itemId}`,
    operations: [
      {
        id: 'radar-day.get',
        name: 'Get one day of radar precipitation files',
        method: 'GET',
        intent: 'read',
        parameters: [
          { name: 'itemId', location: 'path', required: true, schema: { type: 'string' } },
          CONDITION,
        ],
      },
    ],
  },
] satisfies ManualRestApiDefinition['endpoints'];
