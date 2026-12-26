import { describe, expect, it } from 'bun:test';

import {
  buildEndpointTestRequest,
  createGeoAdminRestApi,
  createGeoAdminWmsApi,
  createZurichHydrometricStationsApi,
  mapGeoAdminFeature,
  mapZurichHydrometricStation,
} from '../../index.js';

const LAYER_ID = 'ch.bafu.hydrologie-gewaesserzustandsmessstationen';

describe('geo.admin.ch read operations', () => {
  it('builds a GeoJSON identify request in EPSG:4326 without credentials', async () => {
    const result = await buildEndpointTestRequest({
      api: createGeoAdminRestApi(),
      endpointId: 'identify',
      operationId: 'feature.identify',
      values: { geometry: '8.54,47.37', geometryType: 'esriGeometryPoint', tolerance: 0 },
      dryRun: true,
    });

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const url = new URL(result.request.url);
    expect(url.origin + url.pathname).toBe(
      'https://api3.geo.admin.ch/rest/services/api/MapServer/identify',
    );
    expect(url.searchParams.get('sr')).toBe('4326');
    expect(url.searchParams.get('geometryFormat')).toBe('geojson');
    expect(url.searchParams.get('tolerance')).toBe('0');
    expect(result.request.headers).toEqual({});
  });

  it('interpolates the layer and feature identifiers', async () => {
    const result = await buildEndpointTestRequest({
      api: createGeoAdminRestApi(),
      endpointId: 'feature',
      operationId: 'feature.get',
      values: { layerId: LAYER_ID, featureId: 0 },
      dryRun: true,
    });

    expect(result.ok && new URL(result.request.url).pathname).toBe(
      `/rest/services/api/MapServer/${LAYER_ID}/0`,
    );
  });

  it('builds a WMS map image request marked as visual context', async () => {
    const api = createGeoAdminWmsApi();
    const result = await buildEndpointTestRequest({
      api,
      endpointId: 'wms',
      operationId: 'map.get',
      values: { LAYERS: LAYER_ID, BBOX: '1,2,3,4', WIDTH: 100, HEIGHT: 80 },
      dryRun: true,
    });

    expect(api.metadata).toMatchObject({ usage: 'visual-context' });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const query = new URL(result.request.url).searchParams;
    expect(query.get('REQUEST')).toBe('GetMap');
    expect(query.get('CRS')).toBe('EPSG:2056');
    expect(query.get('LAYERS')).toBe(LAYER_ID);
  });
});

describe('Zurich hydrometric station operations', () => {
  it.each([
    ['station.list', 'application/json; subtype=geojson', 'urn:ogc:def:crs:EPSG::4326'],
    ['station.list-csv', 'text/csv', null],
  ])('builds the Zurich %s request', async (operationId, format, srsName) => {
    const result = await buildEndpointTestRequest({
      api: createZurichHydrometricStationsApi(),
      endpointId: 'stations',
      operationId,
      dryRun: true,
    });

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const query = new URL(result.request.url).searchParams;
    expect(query.get('TYPENAMES')).toBe('ms:ogd-0483_giszhpub_wb_hydrometrische_stationen_p');
    expect(query.get('OUTPUTFORMAT')).toBe(format);
    expect(query.get('SRSNAME')).toBe(srsName);
  });
});

describe('mapGeoAdminFeature', () => {
  const wire = {
    featureId: 0,
    layerBodId: LAYER_ID,
    geometry: { type: 'MultiPoint', coordinates: [[8.813543, 47.443944]] },
    properties: { nr: 1002 },
  };

  it('keeps identifiers, CRS, layer data, and matching attribution', () => {
    const result = mapGeoAdminFeature({
      wire,
      spatialReference: '4326',
      layer: {
        layerBodId: LAYER_ID,
        attributes: { dataOwner: 'FOEN', dataStatus: '20130301' },
      },
    });

    expect(result).toMatchObject({
      featureId: 0,
      layerId: LAYER_ID,
      crs: 'EPSG:4326',
      attribution: 'FOEN',
      dataStatus: '20130301',
      wire,
    });
  });

  it('does not borrow attribution from another layer', () => {
    const result = mapGeoAdminFeature({
      wire,
      spatialReference: '2056',
      layer: { layerBodId: 'ch.other', attributes: { dataOwner: 'Other' } },
    });

    expect(result?.attribution).toBeUndefined();
  });

  it('rejects a record without source identifiers', () => {
    expect(
      mapGeoAdminFeature({ wire: { layerBodId: LAYER_ID }, spatialReference: '4326' }),
    ).toBeUndefined();
  });
});

describe('mapZurichHydrometricStation', () => {
  const wire = {
    geometry: { type: 'Point', coordinates: [8.865283745029926, 47.374160288694178] },
    properties: {
      code_eindeutig: 'ZH 519',
      einheit_n: 'mm',
      einheit_q: 'm3/s',
      einheit_w: '',
      gueltig_von_n: '2002-01-01T00:00:00',
      name: 'Töss - Altlandenberg, Bauma',
      organisation: 'AWEL',
      parameter_n: 'Niederschlag',
      parameter_t: '',
      parameter_w: 'Abfluss',
      periodizitaet_w: 5,
      q347_l_s: null,
      status: '',
      x_lv95: 2707744,
      y_lv95: 1248015,
    },
  };

  it('keeps station ID, both CRS, units, and timestamps', () => {
    const station = mapZurichHydrometricStation(wire, 'urn:ogc:def:crs:OGC:1.3:CRS84');

    expect(station).toMatchObject({
      stationId: 'ZH 519',
      recordType: 'station-metadata',
      position: { crs: 'urn:ogc:def:crs:OGC:1.3:CRS84', x: 8.865283745029926 },
      lv95: { crs: 'EPSG:2056', x: 2707744, y: 1248015 },
    });
    expect(station?.parameters).toEqual([
      { code: 'w', name: 'Abfluss', unit: 'm3/s', periodicity: 5 },
      { code: 'n', name: 'Niederschlag', unit: 'mm', validFrom: '2002-01-01T00:00:00' },
    ]);
    expect(station).not.toHaveProperty('status');
  });

  it('omits missing or invalid coordinates instead of defaulting to zero', () => {
    const station = mapZurichHydrometricStation(
      { geometry: null, properties: { code_eindeutig: 'ZH 1', x_lv95: '', y_lv95: null } },
      'urn:ogc:def:crs:OGC:1.3:CRS84',
    );

    expect(station).not.toHaveProperty('position');
    expect(station).not.toHaveProperty('lv95');
    expect(mapZurichHydrometricStation({ properties: {} }, 'EPSG:2056')).toBeUndefined();
  });
});
