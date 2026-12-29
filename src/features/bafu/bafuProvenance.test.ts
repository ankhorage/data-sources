import { expect, it } from 'bun:test';

import { mapBafuHistoricalObservationsResult, mapBafuLiveObservationsResult } from '../../index.js';

const TIMESTAMP = '2026-01-01T10:00:00Z';
const ROW = { parameterName: 'Q', timestamp: TIMESTAMP, station: { no: '2009' } };

it('retains parsed values without claiming original numeric tokens', () => {
  const rows = [
    { ...ROW, value: 6.9 },
    { ...ROW, value: 0 },
    { ...ROW, value: -0 },
    { ...ROW, value: null },
    { ...ROW, value: ' 6.900 ' },
    { ...ROW, value: '<0.01' },
    { ...ROW, value: false },
    ROW,
  ];
  const result = mapBafuHistoricalObservationsResult(
    { data: { water: { observations: { data_1day_mean: rows } } } },
    { aggregation: 'data_1day_mean' },
  );

  expect(result.ok).toBe(true);
  if (!result.ok) return;
  expect(result.data.observations.map((row) => row.rawValue)).toEqual([
    { representation: 'parsed-json', value: 6.9 },
    { representation: 'parsed-json', value: 0 },
    { representation: 'parsed-json', value: -0 },
    { representation: 'parsed-json', value: null },
    { representation: 'parsed-json', value: ' 6.900 ' },
    { representation: 'parsed-json', value: '<0.01' },
    { representation: 'parsed-json', value: false },
    undefined,
  ]);
  expect(result.data.observations.map((row) => row.valueState)).toEqual([
    'measured',
    'measured',
    'measured',
    'missing',
    'invalid',
    'invalid',
    'invalid',
    'missing',
  ]);
  expect(result.data.observations[7]).not.toHaveProperty('rawValue');
});

it('distinguishes aggregation source coordinates without inventing a record ID', () => {
  for (const aggregation of ['data_1day_mean', 'data_1day_max'] as const) {
    const result = mapBafuHistoricalObservationsResult(
      { data: { water: { observations: { [aggregation]: [{ ...ROW, value: 6.9 }] } } } },
      { aggregation },
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.data.observations[0]?.sourceIdentity).toEqual({
      table: aggregation,
      stationNo: '2009',
      parameterName: 'Q',
      timestamp: TIMESTAMP,
    });
  }
});

it('retains live source coordinates and parsed values', () => {
  const result = mapBafuLiveObservationsResult(
    {
      data: {
        water: {
          observations: {
            data_live: [
              {
                stationNo: '2009',
                parameterName: 'Q',
                timestamp: TIMESTAMP,
                value: 6.9,
                releaseStatus: 0,
              },
            ],
            units: [],
          },
        },
      },
    },
    { asOf: TIMESTAMP, maxAgeMinutes: 30 },
  );
  expect(result.ok).toBe(true);
  if (!result.ok) return;
  expect(result.data.observations[0]).toEqual({
    stationNo: '2009',
    parameter: 'Q',
    timestamp: TIMESTAMP,
    value: 6.9,
    valueState: 'measured',
    validationStatus: 'provisional',
    stale: false,
    rawValue: { representation: 'parsed-json', value: 6.9 },
    sourceIdentity: {
      table: 'data_live',
      stationNo: '2009',
      parameterName: 'Q',
      timestamp: TIMESTAMP,
    },
  });
});
