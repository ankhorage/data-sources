import { describe, expect, it } from 'bun:test';

import {
  buildEndpointTestRequest,
  createDatalakesApi,
  mapDatalakesDatasetResult,
  mapDatalakesLatestValueResult,
  mapDatalakesObservationResult,
  mapDatalakesVariableResult,
} from '../../index.js';
import type { DatalakesDataset, DatalakesDownload } from '../../types/datalakes.js';

const AS_OF = '2026-12-26T12:00:00.000Z';

const DATASET = {
  id: 1401,
  title: 'Monitoring buoy',
  origin: 'measurement',
  datasource: 'internal',
  datasourcelink: 'buoys/data/Level1/L1.nc',
  citation: 'Contact owner',
  licenses_id: 10,
  organisations_id: 8,
  lakes_id: 22,
  latitude: '45.9',
  longitude: '-9999',
  mindatetime: '2025-01-01T00:00:00.000Z',
  maxdatetime: '2026-12-26T10:00:00.000Z',
  mindepth: '0',
  maxdepth: '0',
  liveconnect: 'true',
  monitor: -3600,
  embargo: 0,
} satisfies DatalakesDataset;

const DOWNLOAD = {
  dataset: { end: '2026-12-26T11:30:00.000Z', file_id: 7, id: 1401 },
  parameters: { x: { is_time: true, name: 'Time' }, y: { name: 'Temperature', unit: 'degC' } },
  data: { x: [1_798_281_000, 1_798_281_600, 1_798_282_200], y: [[0, null, -999]] },
} satisfies DatalakesDownload;

function datasetResult(wire: DatalakesDataset = DATASET) {
  const result = mapDatalakesDatasetResult(wire, {
    asOf: AS_OF,
    licenses: [{ id: 10, link: 'https://creativecommons.org/licenses/by/4.0/', name: 'CC BY 4.0' }],
    organisations: [{ id: 8, name: 'SUPSI' }],
  });
  if (result === undefined) throw new Error('expected a dataset result');
  return result;
}

function variableResult() {
  const result = mapDatalakesVariableResult(
    {
      id: 2,
      datasets_id: 1401,
      parameters_id: 5,
      sensors_id: 1,
      axis: 'y',
      parseparameter: 'temp',
      unit: 'degC',
      link: null,
      detail: 'none',
    },
    {
      parameters: [{ id: 5, name: 'Water temperature' }],
      sensors: [{ id: 1, name: 'Sensor Type NA' }],
    },
  );
  if (result === undefined) throw new Error('expected a variable result');
  return result;
}

describe('Datalakes requests', () => {
  it('filters the file list by the parameter the service applies', async () => {
    const result = await buildEndpointTestRequest({
      api: createDatalakesApi(),
      endpointId: 'files',
      operationId: 'file.list',
      values: { datasets_id: 1401 },
    });

    expect(result.request?.url).toBe('https://api.datalakes-eawag.ch/files?datasets_id=1401');
    expect(result.request?.headers).toEqual({});
  });

  it('builds the latest-value path without a credential', async () => {
    const result = await buildEndpointTestRequest({
      api: createDatalakesApi(),
      endpointId: 'latest-value',
      operationId: 'value.get-latest',
      values: { axis: 'y', dataset_id: 1401 },
    });

    expect(result.ok).toBe(true);
    expect(result.request?.url).toBe('https://api.datalakes-eawag.ch/data/1401/y');
  });
});

describe('Datalakes mapping', () => {
  it('keeps attribution and license and omits placeholder metadata', () => {
    const { dataset } = datasetResult();

    expect(dataset.dataKind).toBe('observation');
    expect(dataset.license?.name).toBe('CC BY 4.0');
    expect(dataset.attribution).toEqual({
      datasetUrl: 'https://www.datalakes-eawag.ch/datadetail/1401',
      citation: 'Contact owner',
      datasource: 'internal',
      sourceReference: DATASET.datasourcelink,
      organisation: { id: 8, name: 'SUPSI' },
    });
    expect(dataset.position).toBeUndefined();
    expect(dataset.freshness).toBe('stale');
  });

  it('distinguishes model output and unmonitored datasets', () => {
    const { dataset } = datasetResult({ ...DATASET, origin: 'model', monitor: null });

    expect(dataset.dataKind).toBe('model');
    expect(dataset.freshness).toBe('not-monitored');
  });
});

describe('Datalakes observations', () => {
  it('separates zero, missing and placeholder readings', () => {
    const result = mapDatalakesObservationResult({
      download: DOWNLOAD,
      dataset: datasetResult(),
      variables: [variableResult()],
      asOf: AS_OF,
    });

    expect(result?.freshness).toBe('current');
    expect(result?.series[1]?.unit).toBe('degC');
    expect(result?.series[1]?.variable?.sensor).toBeUndefined();
    expect(result?.series[1]?.values).toEqual([
      [
        { status: 'available', value: 0 },
        { status: 'missing' },
        { status: 'invalid', rawValue: -999 },
      ],
    ]);
  });

  it('adds unit and attribution to a latest value', () => {
    const result = mapDatalakesLatestValueResult({
      latest: { time: '2026-12-26T11:45:00.000Z', value: null },
      dataset: datasetResult(),
      variable: variableResult(),
      asOf: AS_OF,
    });

    expect(result?.value).toEqual({ status: 'missing' });
    expect(result?.variable.unit).toBe('degC');
    expect(result?.observedAt).toBe('2026-12-26T11:45:00.000Z');
    expect(result?.freshness).toBe('current');
  });

  it('rejects data that belongs to another dataset', () => {
    const result = mapDatalakesObservationResult({
      download: { ...DOWNLOAD, dataset: { file_id: 7, id: 2 } },
      dataset: datasetResult(),
      asOf: AS_OF,
    });

    expect(result).toBeUndefined();
  });
});
