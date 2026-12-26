import { describe, expect, it } from 'bun:test';

import {
  buildEndpointTestRequest,
  createBafuHistoricalObservationsRequest,
  createBafuHydrologyApi,
  createBafuLiveObservationsRequest,
  createBafuStationMetadataRequest,
  mapBafuHistoricalObservationsResult,
  mapBafuLiveObservationsResult,
  mapBafuStationMetadataResult,
} from '../../index.js';

const WINDOW = { from: '2026-01-01T00:00:00Z', stationNo: '2009', to: '2026-01-02T00:00:00Z' };

/** Wraps fixture rows in the provider's GraphQL response shape. */
function response(tables: Record<string, Record<string, null | number | object | string>[]>) {
  return { data: { water: { observations: tables } } } as never;
}

describe('BAFU requests', () => {
  it('describes a credential-free GraphQL source and builds a bounded request', async () => {
    expect(createBafuHydrologyApi()).toMatchObject({
      protocol: 'graphql',
      endpointUrl: 'https://data.bafu.admin.ch/api',
      credential: undefined,
    });

    const result = await buildEndpointTestRequest({
      ...createBafuHistoricalObservationsRequest({ ...WINDOW, aggregation: 'data_1day_mean' }),
      dryRun: true,
    });

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const body = JSON.parse(result.request.body ?? '') as { query: string; variables: object };
    expect(body.query).toContain('data_1day_mean(');
    expect(body.variables).toEqual({
      station: '2009',
      parameters: ['W', 'Q', 'WT'],
      from: WINDOW.from,
      to: WINDOW.to,
    });
  });

  it('filters stations only when numbers are given', () => {
    expect(createBafuStationMetadataRequest().values.variables).toEqual({});
    expect(createBafuStationMetadataRequest({ stationNos: ['0058'] }).values.variables).toEqual({
      where: { no: { _in: ['0058'] } },
    });
  });

  it('looks up live units from one day before the window', () => {
    const request = createBafuLiveObservationsRequest({ ...WINDOW, to: '2026-01-01T12:00:00Z' });

    expect(request.values.variables.unitsFrom).toBe('2025-12-31T00:00:00Z');
  });

  it('rejects unbounded, reversed, malformed and over-wide input', () => {
    expect(() => createBafuLiveObservationsRequest(WINDOW)).toThrow('0.5 days');
    for (const input of [
      { ...WINDOW, to: WINDOW.from },
      { ...WINDOW, from: '2026-02-30T00:00:00Z' },
      { ...WINDOW, stationNo: '9' },
      { ...WINDOW, parameters: [] },
      { ...WINDOW, to: '2026-03-01T00:00:00Z' },
    ]) {
      expect(() =>
        createBafuHistoricalObservationsRequest({ ...input, aggregation: 'data_10min_mean' }),
      ).toThrow(TypeError);
    }
  });
});

describe('BAFU result mapping', () => {
  it('keeps station facts and omits absent ones', () => {
    const result = mapBafuStationMetadataResult(
      response({ stations: [{ elevation: null, name: 'Porte du Scex', no: '2009' }] }),
    );

    expect(result).toMatchObject({ ok: true, data: { source: { provider: 'bafu' } } });
    if (!result.ok) return;
    expect(result.data.stations).toEqual([{ stationNo: '2009', name: 'Porte du Scex' }]);
  });

  it('orders historical values and keeps missing and invalid distinct from zero', () => {
    const row = { station: { no: '2009' }, unitSymbol: 'm3/s', parameterName: 'Q' };
    const result = mapBafuHistoricalObservationsResult(
      response({
        data_1day_mean: [
          { ...row, timestamp: '2026-01-03T23:00:00Z', value: 'n/a', releaseState: null },
          { ...row, timestamp: '2026-01-01T23:00:00Z', value: 0, releaseState: '2' },
          { ...row, timestamp: '2026-01-02T23:00:00Z', value: null, releaseState: '1' },
          { ...row, timestamp: null, value: 1 },
        ],
      }),
      { aggregation: 'data_1day_mean', parameters: ['Q', 'WT'] },
    );

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(
      result.data.observations.map((entry) => [
        entry.value,
        entry.valueState,
        entry.validationStatus,
        entry.unit?.symbol,
      ]),
    ).toEqual([
      [0, 'measured', 'validated', 'm3/s'],
      [null, 'missing', 'provisional', 'm3/s'],
      [null, 'invalid', 'unknown', 'm3/s'],
    ]);
    expect(result.data.missingParameters).toEqual(['WT']);
    expect(result.diagnostics).toHaveLength(1);
  });
});

describe('BAFU live and failure mapping', () => {
  it('marks live values provisional and stale with provider-stated units only', () => {
    const row = { releaseStatus: 0, stationNo: '2009', value: 6.9 };
    const result = mapBafuLiveObservationsResult(
      response({
        data_live: [
          { ...row, parameterName: 'WT', timestamp: '2026-01-01T10:00:00Z' },
          { ...row, parameterName: 'Q', timestamp: '2026-01-01T11:50:00Z' },
        ],
        units: [{ parameterName: 'WT', unitName: 'degree Celsius', unitSymbol: '°C' }],
      }),
      { asOf: '2026-01-01T12:00:00Z', maxAgeMinutes: 30 },
    );

    expect(result).toMatchObject({
      ok: true,
      data: {
        observations: [
          { parameter: 'WT', stale: true, validationStatus: 'provisional', unit: { symbol: '°C' } },
          { parameter: 'Q', stale: false, validationStatus: 'provisional' },
        ],
        missingParameters: ['W'],
      },
    });
    if (!result.ok) return;
    expect(result.data.observations[1]).not.toHaveProperty('unit');
  });

  it('reports provider errors and unexpected shapes instead of empty data', () => {
    const failed = { data: null, errors: [{ message: 'limit cannot exceed 10000 rows' }] };

    expect(mapBafuStationMetadataResult(failed)).toMatchObject({
      ok: false,
      diagnostics: [{ code: 'graphql-error', message: 'limit cannot exceed 10000 rows' }],
    });
    expect(mapBafuStationMetadataResult(undefined)).toMatchObject({
      ok: false,
      diagnostics: [{ code: 'parse-error' }],
    });
  });
});
