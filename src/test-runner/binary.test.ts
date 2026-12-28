import { expect, it } from 'bun:test';

import type { ExternalRestApiDefinition } from '@ankhorage/contracts/data';

import { testEndpoint } from './index';

function nutritionApi(): ExternalRestApiDefinition {
  return {
    id: 'nutrition',
    origin: 'external',
    protocol: 'rest',
    baseUrl: 'https://api.ankhorage.com/v1/nutrition',
    endpoints: {
      products: {
        id: 'products',
        kind: 'http',
        operations: {
          'products.list': {
            id: 'products.list',
            endpointId: 'products',
            protocol: 'http',
            intent: 'read',
            method: 'GET',
            path: '/products',
          },
        },
      },
    },
  };
}

it('executes explicitly selected binary responses without changing their bytes', async () => {
  const bytes = new Uint8Array([0, 255, 13, 10, 128]);
  const result = await testEndpoint({
    api: nutritionApi(),
    endpointId: 'products',
    operationId: 'products.list',
    responseType: 'binary',
    maxResponseBytes: 64,
    fetch: () =>
      Promise.resolve({
        status: 200,
        headers: { 'content-type': 'application/octet-stream' },
        arrayBuffer: (maxBytes) => {
          expect(maxBytes).toBe(64);
          return Promise.resolve(bytes.buffer);
        },
        text: () => Promise.reject(new Error('binary requests must not read text')),
      }),
  });
  expect(result.ok).toBe(true);
  if (result.ok) {
    expect(result.data?.bytes).toEqual(bytes);
    expect(result.data?.response).toEqual({
      ok: true,
      status: 200,
      headers: { 'content-type': 'application/octet-stream' },
    });
    expect(JSON.stringify(result.diagnostics)).not.toContain('application/octet-stream');
  }
});

it('keeps non-success binary responses out of the byte result', async () => {
  const result = await testEndpoint({
    api: nutritionApi(),
    endpointId: 'products',
    operationId: 'products.list',
    responseType: 'binary',
    maxResponseBytes: 64,
    fetch: () => Promise.resolve({ status: 404, headers: { etag: 'asset-version' } }),
  });
  expect(result.ok).toBe(false);
  if (!result.ok) {
    expect(result.response).toEqual({ ok: false, status: 404, headers: { etag: 'asset-version' } });
    expect(result.diagnostics[0]?.code).toBe('http-error');
    expect(JSON.stringify(result.diagnostics)).not.toContain('asset-version');
  }
});

it('fails binary execution when no byte accessor is available', async () => {
  const result = await testEndpoint({
    api: nutritionApi(),
    endpointId: 'products',
    operationId: 'products.list',
    responseType: 'binary',
    maxResponseBytes: 64,
    fetch: () => Promise.resolve({ status: 200 }),
  });
  expect(result.ok).toBe(false);
  if (!result.ok) expect(result.diagnostics[0]?.code).toBe('invalid-response');
});

it('rejects declared binary responses above the configured byte limit before reading them', async () => {
  let read = false;
  const result = await testEndpoint({
    api: nutritionApi(),
    endpointId: 'products',
    operationId: 'products.list',
    responseType: 'binary',
    maxResponseBytes: 64,
    fetch: () =>
      Promise.resolve({
        status: 200,
        headers: { 'content-length': '65' },
        arrayBuffer: () => {
          read = true;
          return Promise.resolve(new ArrayBuffer(65));
        },
      }),
  });
  expect(result.ok).toBe(false);
  expect(read).toBe(false);
  if (!result.ok) expect(result.diagnostics[0]?.code).toBe('response-too-large');
});
