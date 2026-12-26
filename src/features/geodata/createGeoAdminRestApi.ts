import type { DataOperationParameter, ExternalRestApiDefinition } from '@ankhorage/contracts/data';

import { type ManualRestApiDefinition, normalizeManualRestApi } from '../../rest/index.js';

/***
 * Create the public, read-only geo.admin.ch REST descriptor for feature discovery and layer metadata.
 *
 * Feature operations default to GeoJSON in EPSG:4326. The provider limits these services to
 * interactive use: one query at a time, never a sweep over bounding boxes to export a layer.
 */
export function createGeoAdminRestApi(): ExternalRestApiDefinition {
  return normalizeManualRestApi({
    id: 'geo-admin-rest',
    name: 'geo.admin.ch REST',
    baseUrl: 'https://api3.geo.admin.ch',
    endpoints: GEO_ADMIN_ENDPOINTS,
    metadata: {
      documentationUrl: 'https://docs.geo.admin.ch/',
      termsUrl: 'https://www.geo.admin.ch/en/general-terms-of-use-fsdi',
    },
  });
}

const FEATURE_PARAMETERS = [
  { name: 'sr', location: 'query', default: '4326', schema: { type: 'string' } },
  { name: 'geometryFormat', location: 'query', default: 'geojson', schema: { type: 'string' } },
  { name: 'returnGeometry', location: 'query', schema: { type: 'boolean' } },
  { name: 'lang', location: 'query', schema: { type: 'string' } },
] satisfies readonly DataOperationParameter[];

const GEO_ADMIN_ENDPOINTS = [
  {
    id: 'layers',
    path: '/rest/services/api/MapServer',
    operations: [
      {
        id: 'layer.search',
        name: 'Search layer metadata',
        method: 'GET',
        intent: 'read',
        parameters: [
          { name: 'searchText', location: 'query', schema: { type: 'string' } },
          { name: 'lang', location: 'query', schema: { type: 'string' } },
        ],
      },
    ],
  },
  {
    id: 'identify',
    path: '/rest/services/api/MapServer/identify',
    operations: [
      {
        id: 'feature.identify',
        name: 'Identify features at a location',
        method: 'GET',
        intent: 'read',
        parameters: [
          { name: 'geometry', location: 'query', required: true, schema: { type: 'string' } },
          { name: 'geometryType', location: 'query', required: true, schema: { type: 'string' } },
          { name: 'layers', location: 'query', schema: { type: 'string' } },
          { name: 'tolerance', location: 'query', required: true, schema: { type: 'integer' } },
          { name: 'mapExtent', location: 'query', schema: { type: 'string' } },
          { name: 'imageDisplay', location: 'query', schema: { type: 'string' } },
          { name: 'timeInstant', location: 'query', schema: { type: 'string' } },
          { name: 'limit', location: 'query', schema: { type: 'integer' } },
          { name: 'offset', location: 'query', schema: { type: 'integer' } },
          ...FEATURE_PARAMETERS,
        ],
      },
    ],
  },
  {
    id: 'find',
    path: '/rest/services/api/MapServer/find',
    operations: [
      {
        id: 'feature.find',
        name: 'Find features by attribute',
        method: 'GET',
        intent: 'read',
        parameters: [
          { name: 'layer', location: 'query', required: true, schema: { type: 'string' } },
          { name: 'searchText', location: 'query', required: true, schema: { type: 'string' } },
          { name: 'searchField', location: 'query', required: true, schema: { type: 'string' } },
          { name: 'contains', location: 'query', schema: { type: 'boolean' } },
          ...FEATURE_PARAMETERS,
        ],
      },
    ],
  },
  {
    id: 'feature',
    path: '/rest/services/api/MapServer/{layerId}/{featureId}',
    operations: [
      {
        id: 'feature.get',
        name: 'Get a feature by identifier',
        method: 'GET',
        intent: 'read',
        parameters: [
          { name: 'layerId', location: 'path', required: true, schema: { type: 'string' } },
          { name: 'featureId', location: 'path', required: true, schema: { type: 'string' } },
          ...FEATURE_PARAMETERS,
        ],
      },
    ],
  },
] satisfies ManualRestApiDefinition['endpoints'];
