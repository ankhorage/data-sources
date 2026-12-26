import { describe, expect, it } from 'bun:test';

import {
  buildEndpointTestRequest,
  createOpenDataSwissCkanApi,
  mapOpenDataSwissDatasetResult,
} from '../../index.js';
import type { OpenDataSwissDataset } from '../../types/openDataSwiss.js';

/** Synthetic record following the catalogue's serialization; it is not a captured response. */
const DATASET = {
  id: '00000000-0000-0000-0000-000000000001',
  name: 'example-water-quality',
  identifier: 'example@publisher',
  title: { de: 'Wasserqualität', en: '', fr: 'Qualité de l’eau', it: '' },
  publisher: { name: { de: 'Beispielamt', en: '' }, url: '' },
  organization: { id: 'org-1', name: 'example-office', title: { de: 'Beispielamt' } },
  issued: '2024-01-02T00:00:00',
  modified: '',
  metadata_modified: '2026-03-04T05:06:07.000000',
  temporals: [{ end_date: '', start_date: '2020-01-01T00:00:00' }],
  resources: [
    {
      byte_size: 2048,
      download_url: 'https://example.test/data.csv',
      format: 'CSV',
      id: 'resource-1',
      license: 'https://opendata.swiss/terms-of-use#terms_by',
      media_type: 'text/csv',
      url: 'https://example.test/data',
    },
    { byte_size: 0, format: '', id: 'resource-2', url: 'https://example.test/api' },
    { byte_size: 'unknown', id: 'resource-3' },
  ],
} satisfies OpenDataSwissDataset;

describe('opendata.swiss CKAN requests', () => {
  it('builds an anonymous dataset search, keeping zero paging values', async () => {
    const result = await buildEndpointTestRequest({
      api: createOpenDataSwissCkanApi(),
      endpointId: 'package-search',
      operationId: 'package.search',
      values: { q: 'water quality', rows: 0, start: 0 },
      dryRun: true,
    });

    expect(result).toMatchObject({
      ok: true,
      request: {
        method: 'GET',
        url: 'https://ckan.opendata.swiss/api/3/action/package_search?q=water%20quality&rows=0&start=0',
      },
    });
  });

  it('builds a dataset lookup by id or name', async () => {
    const result = await buildEndpointTestRequest({
      api: createOpenDataSwissCkanApi(),
      endpointId: 'package-show',
      operationId: 'package.show',
      values: { id: 'example-water-quality' },
      dryRun: true,
    });

    expect(result).toMatchObject({
      ok: true,
      request: {
        url: 'https://ckan.opendata.swiss/api/3/action/package_show?id=example-water-quality',
      },
    });
  });

  it('exposes only credential-free read operations', () => {
    const api = createOpenDataSwissCkanApi();
    const operations = Object.values(api.endpoints).flatMap((endpoint) =>
      Object.values(endpoint.operations),
    );

    expect(api.credential).toBeUndefined();
    expect(operations.map(({ method, intent }) => `${method} ${intent}`)).toEqual([
      'GET read',
      'GET read',
    ]);
  });
});

describe('opendata.swiss dataset mapping', () => {
  it('returns publisher, provenance, timestamps, and distribution facts', () => {
    expect(mapOpenDataSwissDatasetResult(DATASET)?.dataset).toEqual({
      id: DATASET.id,
      name: 'example-water-quality',
      identifier: 'example@publisher',
      title: { de: 'Wasserqualität', fr: 'Qualité de l’eau' },
      publisher: { name: { de: 'Beispielamt' } },
      organization: { id: 'org-1', name: 'example-office', title: { de: 'Beispielamt' } },
      catalogUrl: 'https://opendata.swiss/en/dataset/example-water-quality',
      issued: '2024-01-02T00:00:00',
      catalogModified: '2026-03-04T05:06:07.000000',
      temporalCoverage: [{ start: '2020-01-01T00:00:00' }],
      distributions: [
        {
          accessUrl: 'https://example.test/data',
          byteSize: 2048,
          downloadUrl: 'https://example.test/data.csv',
          format: 'CSV',
          id: 'resource-1',
          license: 'https://opendata.swiss/terms-of-use#terms_by',
          mediaType: 'text/csv',
        },
        { accessUrl: 'https://example.test/api', id: 'resource-2' },
        { id: 'resource-3' },
      ],
    });
  });

  it('keeps the provider record unchanged', () => {
    expect(mapOpenDataSwissDatasetResult(DATASET)?.wire).toBe(DATASET);
  });

  it('rejects a record without a stable id', () => {
    expect(mapOpenDataSwissDatasetResult({ name: 'no-id' })).toBeUndefined();
  });
});
