import type { DataOperationParameter, ExternalRestApiDefinition } from '@ankhorage/contracts/data';

import { type ManualRestApiDefinition, normalizeManualRestApi } from '../../rest/index.js';

/***
 * Create the public, read-only descriptor for Canton of Zurich hydrometric station metadata.
 *
 * The WFS layer publishes where and what is measured, not measurements. GeoJSON requests default to
 * EPSG:4326, which the service answers as longitude-latitude (CRS84). CSV keeps the native LV95
 * geometry.
 */
export function createZurichHydrometricStationsApi(): ExternalRestApiDefinition {
  return normalizeManualRestApi({
    id: 'zurich-hydrometric-stations',
    name: 'Canton of Zurich hydrometric stations',
    baseUrl: 'https://maps.zh.ch',
    endpoints: ZURICH_ENDPOINTS,
    metadata: {
      attribution: 'Geoinformation Kanton Zürich',
      documentationUrl: 'https://data.stadt-zuerich.ch/dataset/ktzh_hydrometrische_stationen__ogd_',
      recordType: 'station-metadata',
    },
  });
}

const FEATURE_PARAMETERS = [
  { name: 'SERVICE', location: 'query', default: 'WFS', schema: { type: 'string' } },
  { name: 'VERSION', location: 'query', default: '2.0.0', schema: { type: 'string' } },
  { name: 'REQUEST', location: 'query', default: 'GetFeature', schema: { type: 'string' } },
  {
    name: 'TYPENAMES',
    location: 'query',
    default: 'ms:ogd-0483_giszhpub_wb_hydrometrische_stationen_p',
    schema: { type: 'string' },
  },
  { name: 'COUNT', location: 'query', schema: { type: 'integer' } },
  { name: 'STARTINDEX', location: 'query', schema: { type: 'integer' } },
] satisfies readonly DataOperationParameter[];

const ZURICH_ENDPOINTS = [
  {
    id: 'stations',
    path: '/wfs/OGDZHWFS',
    operations: [
      {
        id: 'station.list',
        name: 'List hydrometric stations as GeoJSON',
        method: 'GET',
        intent: 'read',
        parameters: [
          ...FEATURE_PARAMETERS,
          {
            name: 'OUTPUTFORMAT',
            location: 'query',
            default: 'application/json; subtype=geojson',
            schema: { type: 'string' },
          },
          {
            name: 'SRSNAME',
            location: 'query',
            default: 'urn:ogc:def:crs:EPSG::4326',
            schema: { type: 'string' },
          },
        ],
      },
      {
        id: 'station.list-csv',
        name: 'List hydrometric stations as CSV',
        method: 'GET',
        intent: 'read',
        parameters: [
          ...FEATURE_PARAMETERS,
          {
            name: 'OUTPUTFORMAT',
            location: 'query',
            default: 'text/csv',
            schema: { type: 'string' },
          },
        ],
      },
    ],
  },
] satisfies ManualRestApiDefinition['endpoints'];
