import { describe, expect, it } from 'bun:test';

import {
  buildEndpointTestRequest,
  createMeteoSwissSmnFileRequest,
  createMeteoSwissStacApi,
  mapMeteoSwissParametersCsv,
  mapMeteoSwissRadarResult,
  mapMeteoSwissSmnMetadataResult,
  mapMeteoSwissSmnReadingsCsv,
  mapMeteoSwissSmnStationsResult,
  testEndpoint,
} from '../../index.js';

const FILE_ASSET = {
  href: 'https://data.geo.admin.ch/ch.meteoschweiz.ogd-smn/ber/ogd-smn_ber_t_now.csv',
  id: 'ogd-smn_ber_t_now.csv',
};

const STATION_ITEM = {
  type: 'Feature',
  id: 'ber',
  collection: 'ch.meteoschweiz.ogd-smn',
  geometry: { type: 'Point', coordinates: [7.464061, 46.990744] },
  properties: { title: 'Bern / Zollikofen (BER)', updated: '2026-12-26T13:18:36Z' },
  assets: {
    [FILE_ASSET.id]: {
      type: 'text/csv',
      href: FILE_ASSET.href,
      'file:checksum': '1220abc',
      updated: '2026-12-26T13:18:35Z',
    },
  },
};

const PARAMETERS_CSV = [
  'parameter_shortname;parameter_description_en;parameter_group_en;parameter_granularity;parameter_decimals;parameter_datatype;parameter_unit',
  'tre200s0;"Air temperature; current value";Temperature;T;1;Float;°C',
  'rre150z0;Precipitation;Precipitation;T;1;Float;mm',
].join('\r\n');

const READINGS_CSV = [
  'station_abbr;reference_timestamp;tre200s0;rre150z0;fkl010z1',
  'BER;26.12.2026 00:00;3.7;0;',
  'BER;26.12.2026 13:10;;x;0.6',
  'BER;31.02.2026 00:00;1;1;1',
].join('\r\n');

describe('MeteoSwiss STAC discovery', () => {
  it('builds credential-free station and radar requests', async () => {
    const api = createMeteoSwissStacApi();
    const stations = await buildEndpointTestRequest({
      api,
      endpointId: 'smn-stations',
      operationId: 'smn-station.list',
      values: { cursor: 'cD1hZWc=' },
      dryRun: true,
    });
    const radar = await buildEndpointTestRequest({
      api,
      endpointId: 'radar-day',
      operationId: 'radar-day.get',
      values: { 'if-none-match': '"tag"', itemId: '20261226-ch' },
      dryRun: true,
    });

    expect(stations).toMatchObject({
      ok: true,
      request: {
        headers: {},
        url: 'https://data.geo.admin.ch/api/stac/v1/collections/ch.meteoschweiz.ogd-smn/items?limit=100&cursor=cD1hZWc%3D',
      },
    });
    expect(radar).toMatchObject({
      ok: true,
      request: {
        headers: { 'if-none-match': '"tag"' },
        url: 'https://data.geo.admin.ch/api/stac/v1/collections/ch.meteoschweiz.ogd-radar-precip/items/20261226-ch',
      },
    });
  });
});

describe('MeteoSwiss STAC results', () => {
  it('maps stations, preserves asset facts, and decodes the next cursor', () => {
    const result = mapMeteoSwissSmnStationsResult({
      type: 'FeatureCollection',
      features: [STATION_ITEM, { ...STATION_ITEM, geometry: null }],
      links: [{ href: 'https://example.test/items?cursor=cD1hZWc%3D&limit=2', rel: 'next' }],
    });

    expect(result).toMatchObject({
      nextCursor: 'cD1hZWc=',
      rejectedItemCount: 1,
      source: { attribution: 'Source: MeteoSwiss', license: 'CC-BY-4.0' },
      stations: [
        {
          stationId: 'ber',
          latitude: 46.990744,
          longitude: 7.464061,
          assets: [{ id: FILE_ASSET.id, checksum: '1220abc', updated: '2026-12-26T13:18:35Z' }],
        },
      ],
    });
    expect(mapMeteoSwissSmnStationsResult(STATION_ITEM)?.stations).toHaveLength(1);
    expect(mapMeteoSwissSmnStationsResult({ code: 404 })).toBeUndefined();
  });

  it('discovers collection metadata files', () => {
    const result = mapMeteoSwissSmnMetadataResult({
      id: 'ch.meteoschweiz.ogd-smn',
      assets: STATION_ITEM.assets,
    });

    expect(result?.assets.map((asset) => asset.id)).toEqual([FILE_ASSET.id]);
    expect(mapMeteoSwissSmnMetadataResult({ id: 'other' })).toBeUndefined();
  });
});

describe('MeteoSwiss SwissMetNet files', () => {
  it('retrieves a discovered CSV asset through the existing executor', async () => {
    const result = await testEndpoint({
      ...createMeteoSwissSmnFileRequest(FILE_ASSET),
      fetch: (url) =>
        Promise.resolve({
          status: url === FILE_ASSET.href ? 200 : 404,
          text: () => Promise.resolve(READINGS_CSV),
        }),
    });

    expect(result.response?.bodyText).toBe(READINGS_CSV);
  });

  it('rejects foreign and binary assets', () => {
    for (const href of [
      'https://example.test/ch.meteoschweiz.ogd-smn/ber/ogd-smn_ber_t_now.csv',
      'https://data.geo.admin.ch/ch.meteoschweiz.ogd-radar-precip/20261226-ch/a.h5',
      'https://data.geo.admin.ch/ch.meteoschweiz.ogd-smn/../ogd-smn_x.csv',
    ]) {
      expect(() => createMeteoSwissSmnFileRequest({ id: 'x', href })).toThrow(TypeError);
    }
  });
});

describe('MeteoSwiss SwissMetNet readings', () => {
  it('keeps zero, missing, invalid, and stale values distinct', () => {
    const result = mapMeteoSwissSmnReadingsCsv({
      asset: FILE_ASSET,
      csv: READINGS_CSV,
      freshness: { asOf: '2026-12-26T13:20:00Z', maxAgeMs: 3_600_000 },
      headers: { ETag: '"abc"', 'last-modified': 'Sat, 26 Dec 2026 13:18:34 GMT' },
      parameters: mapMeteoSwissParametersCsv(PARAMETERS_CSV),
    });

    expect(result).toMatchObject({
      granularity: 't',
      referenceTimeMarks: 'interval-end',
      file: { etag: '"abc"', lastModified: 'Sat, 26 Dec 2026 13:18:34 GMT' },
      rejectedLines: [4],
      readings: [
        {
          referenceTime: '2026-12-26T00:00:00.000Z',
          freshness: 'stale',
          values: [
            { parameterId: 'tre200s0', status: 'measured', unit: '°C', value: 3.7 },
            { parameterId: 'rre150z0', status: 'measured', unit: 'mm', value: 0 },
            { parameterId: 'fkl010z1', status: 'missing' },
          ],
        },
        {
          referenceTime: '2026-12-26T13:10:00.000Z',
          freshness: 'current',
          values: [
            { status: 'missing' },
            { raw: 'x', status: 'invalid' },
            { status: 'measured', value: 0.6 },
          ],
        },
      ],
    });
  });
});

describe('MeteoSwiss SwissMetNet metadata', () => {
  it('leaves freshness unknown without a limit and marks daily interval starts', () => {
    const result = mapMeteoSwissSmnReadingsCsv({
      asset: { ...FILE_ASSET, id: 'ogd-smn_ber_d_recent.csv' },
      csv: READINGS_CSV,
    });

    expect(result?.referenceTimeMarks).toBe('interval-start');
    expect(result?.readings[0]?.freshness).toBe('unknown');
    expect(mapMeteoSwissSmnReadingsCsv({ asset: FILE_ASSET, csv: 'a;b' })).toBeUndefined();
  });

  it('parses quoted parameter metadata and rejects wrongly decoded files', () => {
    expect(mapMeteoSwissParametersCsv(PARAMETERS_CSV)?.[0]).toEqual({
      parameterId: 'tre200s0',
      description: 'Air temperature; current value',
      group: 'Temperature',
      granularity: 'T',
      decimals: 1,
      dataType: 'Float',
      unit: '°C',
    });
    expect(() => mapMeteoSwissParametersCsv('parameter_unit\n\uFFFDC')).toThrow('Windows-1252');
  });
});

describe('MeteoSwiss radar precipitation discovery', () => {
  it('derives product, time, accumulation, and quality from published file names', () => {
    const names = [
      'cpc2636000059_00060.001.h5',
      'rzc263600005vl.001.h5',
      'tzc263601320vl.801.h5',
      'new-product.h5',
    ];
    const result = mapMeteoSwissRadarResult({
      type: 'Feature',
      id: '20261226-ch',
      collection: 'ch.meteoschweiz.ogd-radar-precip',
      properties: { expires: '2027-01-10T00:01:00Z' },
      assets: Object.fromEntries(names.map((name) => [name, { href: `https://x.test/${name}` }])),
    });

    expect(result?.days[0]).toMatchObject({
      itemId: '20261226-ch',
      expires: '2027-01-10T00:01:00Z',
      assets: [
        {
          accumulationMinutes: 60,
          product: 'combiprecip',
          productTime: '2026-12-26T00:05:00.000Z',
          qualityCode: 9,
          unit: 'mm',
        },
        { product: 'precip', productTime: '2026-12-26T00:05:00.000Z', unit: 'mm/h' },
        { product: 'precip-side-view', productTime: '2026-12-26T13:20:00.000Z' },
        { product: 'unknown' },
      ],
    });
  });
});
