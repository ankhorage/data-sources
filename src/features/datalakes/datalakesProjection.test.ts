import { expect, it } from 'bun:test';

import {
  mapDatalakesDatasetResult,
  mapDatalakesObservationResult,
  mapDatalakesVariableResult,
} from '../../index.js';
import type { DatalakesDownload } from '../../index.js';
import { mapDatalakesObservationResult as platformMapper } from '../../platform/index.js';

import buoy from './fixtures/buoy.json';
import grid from './fixtures/grid.json';
import profile from './fixtures/profile.json';

const AS_OF = '2026-12-29T00:00:00Z';

function input(fixture: typeof buoy | typeof grid | typeof profile = buoy) {
  const dataset = mapDatalakesDatasetResult(fixture.dataset, {
    asOf: AS_OF,
    licenses: fixture.licenses,
  });
  if (dataset === undefined) throw new Error('Expected fixture metadata');
  const variables = fixture.variables.map((wire) => {
    const variable = mapDatalakesVariableResult(wire);
    if (variable === undefined) throw new Error('Expected fixture variable');
    return variable;
  });
  return { dataset, variables, download: fixture.download, asOf: AS_OF };
}

function project(download: DatalakesDownload) {
  return mapDatalakesObservationResult({ ...input(), download })?.projection;
}

const DOWNLOAD = buoy.download;

it('exports the same mapper on both public entrypoints', () => {
  expect(platformMapper).toBe(mapDatalakesObservationResult);
});

it('projects provider samples with exact source identity, time, quality and attribution', () => {
  const source = input();
  const result = mapDatalakesObservationResult(source);
  expect(result?.wire).toBe(source.download);
  expect(result?.projection.status).toBe('complete');
  expect(result?.projection.issues).toEqual([]);
  expect(result?.projection.rows).toHaveLength(2);
  const row = result?.projection.rows[0];
  expect(row).toMatchObject({
    fileId: 2955933,
    sampleIndex: 0,
    rawValue: 11.58,
    value: { status: 'available', value: 11.58 },
    site: { latitude: 45.907130000000016, longitude: 8.97184, source: 'dataset' },
    variable: { axis: 'y', datasetId: 1401, id: 6414, sourceName: 'temp', unit: 'degC' },
    time: {
      axis: 'x',
      rawValue: 1796083500,
      observedAt: '2026-12-01T00:05:00.000Z',
      encoding: DOWNLOAD.time_encoding,
    },
    coordinates: [],
  });
  expect(row?.dataset).toBe(source.dataset.dataset);
  expect(row?.dataset.dataKind).toBe('observation');
  expect(row?.dataset.attribution.sourceReference).toBe(buoy.dataset.datasourcelink);
  expect(row?.dataset.license).toEqual(buoy.licenses[0]);
  expect(
    row?.quality.map(({ variable, rawValue }) => [variable.qualifiesVariableId, rawValue]),
  ).toEqual([
    [6414, 0],
    [6413, 0],
  ]);
});

it('retains repeated profile times, distinct depth and original sample identities', () => {
  const source = input(profile);
  const result = mapDatalakesObservationResult(source);
  expect(result?.projection.status).toBe('complete');
  expect(
    result?.projection.rows.map((row) => ({
      index: row.sampleIndex,
      time: row.time.observedAt,
      depth: row.coordinates[0]?.rawValue,
      value: row.rawValue,
    })),
  ).toEqual([
    {
      index: 0,
      time: '2024-07-05T07:30:00.000Z',
      depth: 0.10836719425974141,
      value: 21.984815843653337,
    },
    {
      index: 1,
      time: '2024-07-05T07:30:00.000Z',
      depth: 0.12517164661328808,
      value: 21.991094640518554,
    },
  ]);
  expect(result?.projection.rows[0]?.time.axis).toBe('M');
  expect(result?.projection.rows[0]?.coordinates[0]?.variable.unit).toBe('m');
});

it.each([0, null, -999, '', '001.230', '<0.02', 123])(
  'preserves raw scalar %j without coercion',
  (rawValue) => {
    const result = project({
      ...DOWNLOAD,
      missing_value: 123,
      data: { ...DOWNLOAD.data, y: [rawValue, 11.576] },
    });
    expect(result?.rows[0]?.rawValue).toBe(rawValue);
    expect(result?.rows[0]?.value).toEqual(
      rawValue === 0
        ? { status: 'available', value: 0 }
        : rawValue === null || rawValue === '' || rawValue === 123
          ? { status: 'missing' }
          : { status: 'invalid', rawValue },
    );
  },
);

it('preserves modelling classification without deriving a model version', () => {
  const source = input();
  const dataset = mapDatalakesDatasetResult(
    { ...buoy.dataset, origin: 'model', description: 'Simstrat model' },
    { asOf: AS_OF },
  );
  if (dataset === undefined) throw new Error('Expected model metadata');
  const result = mapDatalakesObservationResult({ ...source, dataset });
  expect(result?.projection.rows[0]?.dataset.dataKind).toBe('model');
  expect(result?.projection.rows[0]?.dataset.description).toBe('Simstrat model');
  expect(JSON.stringify(result)).not.toContain('modelVersion');
});

it.each([null, '2026-12-01T00:05:00Z', -9999, Infinity, 9e15])(
  'reports invalid time %j at its source index',
  (rawTime) => {
    const result = project({
      ...DOWNLOAD,
      data: { ...DOWNLOAD.data, x: [rawTime, DOWNLOAD.data.x[1] ?? 0] },
    });
    expect(result?.status).toBe('partial');
    expect(result?.rows.map((row) => row.sampleIndex)).toEqual([1]);
    expect(result?.issues).toEqual([{ reason: 'invalid-time', axis: 'x', sampleIndex: 0 }]);
  },
);

it('honours a declared time missing-value marker and never substitutes file span dates', () => {
  const result = project({
    ...DOWNLOAD,
    missing_value: 12,
    data: { ...DOWNLOAD.data, x: [12, null] },
  });
  expect(result?.status).toBe('unresolved');
  expect(result?.rows).toEqual([]);
  expect(result?.issues).toHaveLength(2);
});

it.each([
  { ...DOWNLOAD, format_version: 3 },
  { ...DOWNLOAD, format_version: undefined },
  { ...DOWNLOAD, time_encoding: 'milliseconds' },
  {
    ...DOWNLOAD,
    parameters: { ...DOWNLOAD.parameters, y: { ...DOWNLOAD.parameters.y, is_time: true } },
  },
  { ...DOWNLOAD, data: { ...DOWNLOAD.data, y: [[1, 2]] } },
  { ...DOWNLOAD, data: { ...DOWNLOAD.data, y: [1] } },
  { ...DOWNLOAD, data: { ...DOWNLOAD.data, y: 1 } },
  {
    ...DOWNLOAD,
    parameters: { ...DOWNLOAD.parameters, y: { ...DOWNLOAD.parameters.y, unit: 'K' } },
  },
])('explicitly refuses unsupported or ambiguous source tables', (download) => {
  const result = project(download);
  expect(result?.status).toBe('unresolved');
  expect(result?.rows).toEqual([]);
  expect(result?.issues.length).toBeGreaterThan(0);
});

it('never flattens even square matrices and preserves original dimensions', () => {
  const result = mapDatalakesObservationResult(input(grid));
  expect(result?.projection.status).toBe('unresolved');
  expect(result?.projection.rows).toEqual([]);
  expect(result?.wire.data).toBe(grid.download.data);
  expect(result?.projection.issues[0]?.reason).toBe('unaligned-dimensions');
  expect(result?.series.find((series) => series.axis === 'z')?.values).toHaveLength(2);
});

it('requires unique matching variable metadata', () => {
  const source = input();
  for (const variables of [[], [...source.variables, ...source.variables]]) {
    const result = mapDatalakesObservationResult({ ...source, variables });
    expect(result?.projection.issues[0]?.reason).toBe('unresolved-variable');
    expect(result?.projection.rows).toEqual([]);
  }
});

it.each(['-9999', '91', 'NaN'])('rejects unusable dataset latitude %s', (latitude) => {
  const dataset = mapDatalakesDatasetResult({ ...buoy.dataset, latitude }, { asOf: AS_OF });
  if (dataset === undefined) throw new Error('Expected metadata');
  const result = mapDatalakesObservationResult({ ...input(), dataset });
  expect(result?.projection.issues).toEqual([{ reason: 'unresolved-site' }]);
});
