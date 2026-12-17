import { describe, expect, it } from 'bun:test';

import {
  buildEndpointTestRequest,
  createZefixPublicRestApi,
  mapZefixCompanyResult,
  mapZefixLegalFormResult,
  testEndpoint,
} from '../../index.js';
import type { ZefixCompanyFull, ZefixCompanyShort, ZefixLegalForm } from '../../types/zefix.js';

const SEARCH_COMPANY = {
  uid: 'CHE123456789',
  name: 'Example AG',
  legalSeat: 'Zurich',
  legalForm: { uid: '0101', name: { de: 'Aktiengesellschaft' } },
  status: 'ACTIVE',
} satisfies ZefixCompanyShort;

const UID_COMPANY = {
  ...SEARCH_COMPANY,
  canton: 'ZH',
  address: { city: 'Zurich', houseNumber: '1', street: 'Example street', swissZipCode: '8000' },
  purpose: 'Documented company purpose',
} satisfies ZefixCompanyFull;

const LEGAL_FORM = {
  id: 2,
  uid: '0101',
  name: { de: 'Aktiengesellschaft', en: 'Company limited by shares' },
  shortName: { de: 'AG', fr: 'SA' },
} satisfies ZefixLegalForm;

describe('Zefix Acquisition request construction', () => {
  it('builds a company search request through the existing executor', async () => {
    const result = await buildEndpointTestRequest({
      api: createZefixPublicRestApi(),
      endpointId: 'company-search',
      operationId: 'company.search',
      values: { activeOnly: true, name: 'Example' },
      credentialResolver: () => ({ headers: { authorization: 'Basic trusted-host-only' } }),
      dryRun: true,
    });

    expect(result).toMatchObject({
      ok: true,
      request: {
        body: '{"name":"Example","activeOnly":true}',
        method: 'POST',
        url: 'https://www.zefix.admin.ch/ZefixPublicREST/api/v1/company/search',
      },
    });
  });
});

describe('Zefix legal-form acquisition', () => {
  it('preserves both supported legal-form search parameters', async () => {
    const result = await buildEndpointTestRequest({
      api: createZefixPublicRestApi(),
      endpointId: 'company-search',
      operationId: 'company.search',
      values: { legalFormId: 2, legalFormUid: '0101', name: 'Example' },
      credentialResolver: () => ({ headers: { authorization: 'Basic trusted-host-only' } }),
      dryRun: true,
    });

    expect(result).toMatchObject({
      ok: true,
      request: { body: '{"name":"Example","legalFormId":2,"legalFormUid":"0101"}' },
    });
  });

  it('executes legal-form listing through the existing executor with an injected local response', async () => {
    const result = await testEndpoint({
      api: createZefixPublicRestApi(),
      endpointId: 'legal-forms',
      operationId: 'legal-form.list',
      values: {},
      credentialResolver: () => ({ headers: { authorization: 'Basic trusted-host-only' } }),
      fetch: (url) => {
        expect(url).toBe('https://www.zefix.admin.ch/ZefixPublicREST/api/v1/legalForm');
        return Promise.resolve({
          status: 200,
          text: () => Promise.resolve(JSON.stringify([LEGAL_FORM])),
        });
      },
    });

    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data).toEqual([LEGAL_FORM]);
  });
});

describe('Zefix company UID executor boundary', () => {
  it('executes UID lookup through the existing executor with an injected local response', async () => {
    const result = await testEndpoint({
      api: createZefixPublicRestApi(),
      endpointId: 'company-uid',
      operationId: 'company.get-by-uid',
      values: { id: 'CHE-123.456.789' },
      credentialResolver: () => ({ headers: { authorization: 'Basic trusted-host-only' } }),
      fetch: (url) => {
        expect(url).toBe(
          'https://www.zefix.admin.ch/ZefixPublicREST/api/v1/company/uid/CHE-123.456.789',
        );
        return Promise.resolve({
          status: 200,
          text: () => Promise.resolve(JSON.stringify([UID_COMPANY])),
        });
      },
    });

    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data).toEqual([UID_COMPANY]);
  });
});

describe('Zefix Acquisition empty search result', () => {
  it('executes an empty company-search response through the existing executor', async () => {
    const result = await testEndpoint({
      api: createZefixPublicRestApi(),
      endpointId: 'company-search',
      operationId: 'company.search',
      values: { name: 'No matches' },
      credentialResolver: () => ({ headers: { authorization: 'Basic trusted-host-only' } }),
      fetch: () => Promise.resolve({ status: 200, text: () => Promise.resolve('[]') }),
    });

    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data).toEqual([]);
  });
});

describe('Zefix company result mapper', () => {
  it('preserves documented provider fields and keeps the complete wire DTO separate', () => {
    expect(mapZefixCompanyResult(UID_COMPANY)).toEqual({
      provider: 'zefix',
      wire: UID_COMPANY,
      company: {
        uid: 'CHE123456789',
        name: 'Example AG',
        legalSeat: 'Zurich',
        canton: 'ZH',
        legalForm: { uid: '0101', name: { de: 'Aktiengesellschaft' } },
        status: 'ACTIVE',
        address: {
          city: 'Zurich',
          houseNumber: '1',
          street: 'Example street',
          swissZipCode: '8000',
        },
        purpose: 'Documented company purpose',
      },
    });
  });

  it('does not invent optional values when Zefix did not supply them', () => {
    const result = mapZefixCompanyResult({ uid: 'CHE-123.456.789' });
    expect(result).toEqual({
      provider: 'zefix',
      wire: { uid: 'CHE-123.456.789' },
      company: {
        uid: 'CHE-123.456.789',
      },
    });
    expect(JSON.parse(JSON.stringify(result))).toEqual(result);
  });

  it.each([{ uid: 'not-a-uid' }, { name: 'Missing UID' }] satisfies readonly ZefixCompanyShort[])(
    'rejects an invalid identifier without producing a company result',
    (wire) => {
      expect(mapZefixCompanyResult(wire)).toBeUndefined();
    },
  );

  it('maps no result for an empty local response fixture', () => {
    const results = ([] as readonly ZefixCompanyShort[])
      .map(mapZefixCompanyResult)
      .filter((result) => result !== undefined);
    expect(results).toEqual([]);
  });
});

describe('Zefix legal-form result mapper', () => {
  it('preserves the filter identifiers and supplied localized labels separately from the wire DTO', () => {
    const result = mapZefixLegalFormResult(LEGAL_FORM);
    expect(result).toEqual({
      provider: 'zefix',
      wire: LEGAL_FORM,
      legalForm: {
        id: 2,
        uid: '0101',
        name: { de: 'Aktiengesellschaft', en: 'Company limited by shares' },
        shortName: { de: 'AG', fr: 'SA' },
      },
    });
    expect(JSON.parse(JSON.stringify(result))).toEqual(result);
  });

  it('does not invent localized labels and rejects records without a public UID', () => {
    expect(mapZefixLegalFormResult({ uid: '0102' })).toEqual({
      provider: 'zefix',
      wire: { uid: '0102' },
      legalForm: { uid: '0102' },
    });
    expect(mapZefixLegalFormResult({ name: { de: 'Missing UID' } })).toBeUndefined();
  });
});
