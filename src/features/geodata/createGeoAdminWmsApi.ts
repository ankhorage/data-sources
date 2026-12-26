import type { DataOperationParameter, ExternalRestApiDefinition } from '@ankhorage/contracts/data';

import { type ManualRestApiDefinition, normalizeManualRestApi } from '../../rest/index.js';

/***
 * Create the public, read-only geo.admin.ch WMS descriptor for layer discovery and map images.
 *
 * WMS output is visual map context, never measurement data. Responses are XML or binary images, so
 * a host loads a `map.get` image from the built request URL instead of reading it as a data payload.
 * In WMS 1.3.0 the `EPSG:4326` bounding box uses latitude-longitude axis order.
 */
export function createGeoAdminWmsApi(): ExternalRestApiDefinition {
  return normalizeManualRestApi({
    id: 'geo-admin-wms',
    name: 'geo.admin.ch WMS',
    baseUrl: 'https://wms.geo.admin.ch',
    endpoints: GEO_ADMIN_WMS_ENDPOINTS,
    metadata: {
      documentationUrl: 'https://docs.geo.admin.ch/visualize-data/wms.html',
      termsUrl: 'https://www.geo.admin.ch/en/general-terms-of-use-fsdi',
      usage: 'visual-context',
    },
  });
}

const SERVICE_PARAMETERS = [
  { name: 'SERVICE', location: 'query', default: 'WMS', schema: { type: 'string' } },
  { name: 'VERSION', location: 'query', default: '1.3.0', schema: { type: 'string' } },
  { name: 'LANG', location: 'query', schema: { type: 'string' } },
] satisfies readonly DataOperationParameter[];

const GEO_ADMIN_WMS_ENDPOINTS = [
  {
    id: 'wms',
    path: '/',
    operations: [
      {
        id: 'capabilities.get',
        name: 'List published WMS layers',
        method: 'GET',
        intent: 'read',
        parameters: [
          ...SERVICE_PARAMETERS,
          {
            name: 'REQUEST',
            location: 'query',
            default: 'GetCapabilities',
            schema: { type: 'string' },
          },
        ],
      },
      {
        id: 'map.get',
        name: 'Get a map image',
        method: 'GET',
        intent: 'read',
        parameters: [
          ...SERVICE_PARAMETERS,
          { name: 'REQUEST', location: 'query', default: 'GetMap', schema: { type: 'string' } },
          { name: 'LAYERS', location: 'query', required: true, schema: { type: 'string' } },
          { name: 'STYLES', location: 'query', default: 'default', schema: { type: 'string' } },
          { name: 'CRS', location: 'query', default: 'EPSG:2056', schema: { type: 'string' } },
          { name: 'BBOX', location: 'query', required: true, schema: { type: 'string' } },
          { name: 'WIDTH', location: 'query', required: true, schema: { type: 'integer' } },
          { name: 'HEIGHT', location: 'query', required: true, schema: { type: 'integer' } },
          { name: 'FORMAT', location: 'query', default: 'image/png', schema: { type: 'string' } },
          { name: 'TRANSPARENT', location: 'query', schema: { type: 'boolean' } },
        ],
      },
    ],
  },
] satisfies ManualRestApiDefinition['endpoints'];
