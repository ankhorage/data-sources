import { describe, expect, it } from 'bun:test';

import {
  buildEndpointTestRequest,
  createBafuNawaTrendApi,
  createBafuNawaTrendCsvUrl,
  createBafuNawaTrendDataRequests,
  createBafuNawaTrendParametersRequest,
  createBafuNawaTrendStationsRequest,
  mapBafuNawaTrendMeasurement,
  readBafuNawaTrendResponse,
} from '../../index';
import type { BafuNawaTrendMeasurement } from '../../types/bafuNawaTrend';

const measurement: BafuNawaTrendMeasurement = {
  determinationLimit: '0.025',
  deviceMethod: '---',
  laboratory: null,
  measuredParameter: 'Triclosan',
  measuredValue: '<0.0250',
  measuredValueRemark: null,
  measurementUncertainty: null,
  measurementUncertaintyAbsoluteRelative: null,
  naquaSamplingDate: null,
  naquaSamplingTime: null,
  nawaDetectionLimit: null,
  nawaSamplingDurationHours: '336',
  nawaSamplingEndTs: '2023-01-25T07:00:00Z',
  nawaSamplingStartTs: '2023-01-11T06:45:00Z',
  samplingLocation: '---',
  samplingType: 'Sammelprobe zeitproportional',
  stationId: '6261',
  stationName: 'Station',
  surveyFieldLab: null,
  unit: 'µg/l',
};

describe('BAFU NAWA Trend requests', () => {
  it('splits a selection into contiguous half-open windows', () => {
    const requests = createBafuNawaTrendDataRequests({
      from: '2024-02-28T00:00:00Z',
      to: '2024-03-02T12:00:00Z',
      windowDays: 2,
      stationIds: ['6261'],
      parameterIds: ['Triclosan'],
    });

    expect(requests.map((request) => request.values.variables.where?.nawaSamplingEndTs)).toEqual([
      { _gte: '2024-02-28T00:00:00Z', _lt: '2024-03-01T00:00:00Z' },
      { _gte: '2024-03-01T00:00:00Z', _lt: '2024-03-02T12:00:00Z' },
    ]);
    expect(requests[0]?.values.variables.where).toMatchObject({
      stationId: { _in: ['6261'] },
      measuredParameter: { _in: ['Triclosan'] },
    });
  });

  it('rejects unbounded, reversed, impossible and empty selections', () => {
    const to = '2024-02-01T00:00:00Z';
    expect(() => createBafuNawaTrendDataRequests({ from: '2024-01-01', to })).toThrow(TypeError);
    expect(() => createBafuNawaTrendDataRequests({ from: to, to })).toThrow(TypeError);
    expect(() => createBafuNawaTrendDataRequests({ from: '2023-02-30T00:00:00Z', to })).toThrow(
      TypeError,
    );
    expect(() => createBafuNawaTrendStationsRequest({ stationIds: [] })).toThrow(TypeError);
  });

  it('builds credential-free requests without a truncating limit', async () => {
    const built = await buildEndpointTestRequest(
      createBafuNawaTrendParametersRequest({ parameterGroups: ['Metabolit (Pestizide)'] }),
    );

    expect(built.ok).toBe(true);
    expect(built.request?.url).toBe('https://data.bafu.admin.ch/api');
    expect(built.request?.body).toContain('inchikey');
    expect(built.request?.body).not.toContain('limit');
    expect(Object.keys(createBafuNawaTrendApi().endpoints.graphql?.operations ?? {})).toEqual([
      'measurements.list',
      'stations.list',
      'parameters.list',
    ]);
  });
});

describe('BAFU NAWA Trend results', () => {
  it('reads rows and treats GraphQL errors and bad shapes as failures', () => {
    const body = { data: { water: { nawa_trend: { data: [{ ...measurement }] } } } };

    expect(readBafuNawaTrendResponse('data', body)).toEqual({ ok: true, rows: [measurement] });
    expect(
      readBafuNawaTrendResponse('data', {
        data: null,
        errors: [{ message: 'Query returned more than 10000 rows.' }],
      }),
    ).toMatchObject({
      ok: false,
      diagnostics: [{ code: 'graphql-error', message: 'Query returned more than 10000 rows.' }],
    });
    expect(readBafuNawaTrendResponse('stations', body)).toMatchObject({
      ok: false,
      diagnostics: [{ code: 'invalid-response' }],
    });
  });

  it('keeps qualifiers, gaps and zeros apart from measured numbers', () => {
    const read = (measuredValue: null | string) =>
      mapBafuNawaTrendMeasurement({ ...measurement, measuredValue }).value;

    expect(read('<0.0250')).toEqual({ status: 'below-limit', limit: 0.025 });
    expect(read('>2.4')).toEqual({ status: 'above-limit', limit: 2.4 });
    expect(read('-11.2')).toEqual({ status: 'numeric', value: -11.2 });
    expect(read('0')).toEqual({ status: 'reported-zero' });
    expect(read('')).toEqual({ status: 'missing' });
    expect(read(null)).toEqual({ status: 'missing' });
    expect(read('n.n.')).toEqual({ status: 'invalid' });
    expect(mapBafuNawaTrendMeasurement(measurement).wire).toBe(measurement);
  });

  it('addresses the official versioned CSV files', () => {
    expect(createBafuNawaTrendCsvUrl({ dataset: 'data', version: 'v2026-12-07', year: 2025 })).toBe(
      'https://data.bafu.admin.ch/download/water/nawa-trend/v2026-12-07/data/water_nawa-trend_data_2025.csv',
    );
    expect(() => createBafuNawaTrendCsvUrl({ dataset: 'stations', version: 'latest' })).toThrow(
      TypeError,
    );
  });
});
