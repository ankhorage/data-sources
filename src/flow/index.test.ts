import { expect, it } from 'bun:test';

import type { ApiDefinition, DataSchema } from '@ankhorage/contracts/data';

import { createGraphQlApi } from '../graphql';
import { importOpenApiDocument } from '../openapi';
import { createManualRestApi, type ManualRestOperationDefinition } from '../rest';

import { createFlowApiOperationOwner } from './index';

const secret = 'do-not-persist';
const flowHandleKey = new TextEncoder().encode('01234567890123456789012345678901');
const unclassifiedSchema: DataSchema = {
  title: secret,
  description: secret,
  enum: [secret],
  format: secret,
  ref: { id: secret },
};
const unclassifiedOperation: Partial<ManualRestOperationDefinition> = {
  name: secret,
  description: secret,
  path: `/orders/{orderId}?access_token=${secret}`,
  parameters: [
    { location: 'path', name: 'orderId' },
    {
      name: secret,
      location: 'query',
      required: true,
      description: secret,
      schema: {
        ...unclassifiedSchema,
        additionalProperties: unclassifiedSchema,
      },
    },
  ],
  request: {
    contentType: secret,
    schema: {
      type: 'object',
      ...unclassifiedSchema,
      properties: { [secret]: unclassifiedSchema },
    },
  },
  response: {
    status: 200,
    contentType: secret,
    description: secret,
    schema: unclassifiedSchema,
  },
  pagination: {
    kind: secret,
    cursorPath: secret,
    limitParameter: secret,
    offsetParameter: secret,
    pageParameter: secret,
    pageSizeParameter: secret,
  },
};

function restApi(operation: Partial<ManualRestOperationDefinition> = {}): ApiDefinition {
  const result = createManualRestApi({
    id: 'commerce/api',
    baseUrl: `https://api.example.test?token=${secret}`,
    credential: { id: 'credential-secret', kind: 'oauth2', label: secret, scope: secret },
    endpoints: [
      {
        id: 'orders',
        path: '/orders/{orderId}',
        operations: [
          {
            id: 'orders.get',
            intent: 'read',
            method: 'GET',
            parameters: [
              {
                name: 'orderId',
                location: 'path',
                required: true,
                schema: { type: 'string' },
              },
              { name: 'page', location: 'query', schema: { type: 'integer' } },
            ],
            request: { schema: { type: 'object', properties: { filter: { type: 'string' } } } },
            response: {
              status: 200,
              contentType: 'application/json',
              schema: { type: 'array', items: { type: 'object' } },
            },
            pagination: { kind: 'page', pageParameter: 'page', pageSizeParameter: 'limit' },
            ...operation,
          },
        ],
      },
    ],
  });
  if (!result.ok) throw new Error('test fixture must be valid');
  return result.data;
}

function project(api: ApiDefinition, endpointId: string, operationId: string) {
  return createOwner().project(api, endpointId, operationId);
}

function createOwner() {
  return createFlowApiOperationOwner({ handleKey: flowHandleKey });
}

it('projects REST operations as stable, typed, secret-free Flow descriptors', () => {
  const result = project(restApi(), 'orders', 'orders.get');

  expect(result.ok).toBe(true);
  if (!result.ok) return;
  expect(result.data).toMatchObject({
    capability: {
      providerId: '@ankhorage/data-sources',
      capabilityId: result.data.id,
    },
    source: { handle: result.data.id },
    endpoint: { kind: 'http' },
    input: {
      parameters: [
        { location: 'path', required: true, schema: { type: 'string' } },
        { location: 'query', required: false, schema: { type: 'integer' } },
      ],
    },
    result: { artifact: { kind: 'artifact' } },
    pagination: { kind: 'page' },
    rateLimit: { kind: 'unknown' },
    auth: { kind: 'oauth2', required: true },
  });
  expect(JSON.stringify(result.data)).not.toContain(secret);
  expect(JSON.stringify(result.data)).not.toContain('credential-secret');
});
it('projects GraphQL and OpenAPI discoveries without exposing documents or server URLs', () => {
  const graphql = createGraphQlApi({
    id: 'content',
    endpointUrl: 'https://api.example.test/graphql?token=hidden',
    introspectionEnabled: false,
    operations: [
      {
        id: 'query.post',
        kind: 'query',
        document: `query Post { post(token: "${secret}") { id } }`,
        variables: { type: 'object', properties: { slug: { type: 'string' } } },
        response: { type: 'object', properties: { id: { type: 'string' } } },
      },
    ],
  });
  const openApi = importOpenApiDocument({
    id: 'pets',
    document: {
      openapi: '3.1.0',
      servers: [{ url: 'https://api.example.test?api_key=hidden' }],
      paths: {
        '/pets': {
          get: { operationId: 'listPets', responses: { '200': { description: 'ok' } } },
        },
      },
    },
  });

  expect(graphql.ok).toBe(true);
  expect(openApi.ok).toBe(true);
  if (!graphql.ok || !openApi.ok) return;
  const graphDescriptor = project(graphql.data, 'graphql', 'query.post');
  const openApiDescriptor = project(openApi.data, 'pets', 'listpets');

  expect(graphDescriptor.ok).toBe(true);
  expect(openApiDescriptor.ok).toBe(true);
  if (!graphDescriptor.ok || !openApiDescriptor.ok) return;
  expect(graphDescriptor.data.endpoint).toEqual({ kind: 'graphql' });
  expect(JSON.stringify(graphDescriptor.data)).not.toContain(secret);
  expect(JSON.stringify(openApiDescriptor.data)).not.toContain('api_key=hidden');
});
it('resolves distinct REST parameters through opaque handles', () => {
  const owner = createOwner();
  const rest = owner.project(restApi(), 'orders', 'orders.get');
  expect(rest.ok).toBe(true);
  if (!rest.ok) return;
  const [orderId, page] = rest.data.input.parameters;
  if (orderId === undefined || page === undefined)
    throw new Error('fixture must expose parameters');
  const resolvedRest = owner.resolve(rest.data, {
    parameters: { [orderId.handle]: 'order-7', [page.handle]: 2 },
  });
  expect(resolvedRest).toMatchObject({
    ok: true,
    data: {
      parameters: [
        { name: 'orderId', value: 'order-7' },
        { name: 'page', value: 2 },
      ],
    },
  });
});

it('fails closed without echoing rejected parameter values', () => {
  const missing = project(restApi(), 'orders', 'missing');
  const header = project(
    restApi({
      parameters: [
        { location: 'path', name: 'orderId' },
        { location: 'header', name: 'x-api-key' },
      ],
    }),
    'orders',
    'orders.get',
  );
  for (const result of [missing, header]) {
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.diagnostics[0]?.code).toBe('unsafe-flow-projection');
      expect(result.diagnostics[0]?.apiId).toBeUndefined();
      expect(JSON.stringify(result.diagnostics)).not.toContain(secret);
    }
  }
});

it('never persists or diagnoses unclassified source identities', () => {
  const apiId = 'api-sentinel-do-not-persist';
  const endpointId = 'endpoint-sentinel-do-not-persist';
  const operationId = 'operation-sentinel-do-not-persist';
  const api = createManualRestApi({
    id: apiId,
    baseUrl: 'https://api.example.test',
    endpoints: [
      {
        id: endpointId,
        path: '/items',
        operations: [{ id: operationId, intent: 'read', method: 'GET' }],
      },
    ],
  });
  if (!api.ok) throw new Error('sentinel fixture must be valid');
  const owner = createOwner();
  const descriptor = owner.project(api.data, endpointId, operationId);
  expect(descriptor.ok).toBe(true);
  if (!descriptor.ok) return;
  const output = JSON.stringify(descriptor);
  for (const sentinel of [apiId, endpointId, operationId]) expect(output).not.toContain(sentinel);
  const rejected = owner.resolve(
    { ...descriptor.data, source: { handle: 'unknown-sentinel-do-not-persist' } },
    {},
  );
  expect(rejected.ok).toBe(false);
  expect(JSON.stringify(rejected)).not.toContain('unknown-sentinel-do-not-persist');
});

it('omits unclassified metadata while retaining REST descriptor shape', () => {
  const result = project(restApi(unclassifiedOperation), 'orders', 'orders.get');

  expect(result.ok).toBe(true);
  if (!result.ok) return;
  expect(result.data).toMatchObject({
    endpoint: { kind: 'http' },
    input: {
      parameters: [{ location: 'path' }, { location: 'query', schema: {} }],
      body: { schema: { type: 'object' } },
    },
    result: { response: { status: 200, schema: {} }, artifact: { kind: 'artifact' } },
    pagination: { kind: 'unknown' },
  });
  expect(JSON.stringify(result.data)).not.toContain(secret);
  expect(JSON.stringify(result.diagnostics)).not.toContain(secret);
});

it('is reproducibly serializable and ignores unknown runtime fields instead of copying them', () => {
  const api = restApi() as ApiDefinition & { metadata: { unsafe: () => string } };
  const owner = createOwner();
  const first = owner.project(api, 'orders', 'orders.get');
  const second = owner.project(api, 'orders', 'orders.get');

  expect(first.ok).toBe(true);
  expect(second.ok).toBe(true);
  if (!first.ok || !second.ok) return;
  expect(JSON.stringify(first.data)).toBe(JSON.stringify(second.data));
  expect(JSON.stringify(first.data)).not.toContain('unsafe');
  expect(first.data.id).not.toContain('commerce');
});

it('rejects inconsistent and incomplete required schema projections', () => {
  const inconsistent = project(
    restApi({
      request: {
        schema: {
          type: 'object',
          properties: { public: { type: 'string' } },
          required: ['missing'],
        },
      },
    }),
    'orders',
    'orders.get',
  );
  const incomplete = project(
    restApi({
      request: {
        schema: {
          type: 'object',
          properties: { public: { type: 'string', default: secret } },
          required: ['public'],
        },
      },
    }),
    'orders',
    'orders.get',
  );

  for (const result of [inconsistent, incomplete]) {
    expect(result).toMatchObject({
      ok: false,
      diagnostics: [{ code: 'unsafe-flow-projection' }],
    });
    expect(JSON.stringify(result)).not.toContain(secret);
  }
});
