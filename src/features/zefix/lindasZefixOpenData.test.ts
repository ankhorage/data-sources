import { describe, expect, it } from 'bun:test';

import {
  buildEndpointTestRequest,
  createLindasZefixCompanyDiscoveryRequest,
  createLindasZefixOpenDataApi,
} from '../../index.js';

describe('LINDAS Zefix Open Data', () => {
  it('describes the public read-only query endpoint without credentials', () => {
    const operation =
      createLindasZefixOpenDataApi().endpoints['company-discovery']?.operations['company.discover'];

    expect(operation).toMatchObject({
      intent: 'read',
      method: 'POST',
      request: {
        contentType: 'application/x-www-form-urlencoded; charset=UTF-8',
        parameters: [{ location: 'body', name: 'query', required: true }],
      },
    });
  });

  it('builds a bounded canton discovery request without a company-name predicate', async () => {
    const result = await buildEndpointTestRequest({
      ...createLindasZefixCompanyDiscoveryRequest({ cantonId: 2, limit: 25, offset: 50 }),
      dryRun: true,
    });

    expect(result).toMatchObject({
      ok: true,
      request: {
        method: 'POST',
        url: 'https://register.ld.admin.ch/query/',
      },
    });
    if (!result.ok) return;

    const { query } = Object.fromEntries(new URLSearchParams(result.request.body));
    expect(query).toContain('VALUES ?canton { <https://ld.admin.ch/canton/2> }');
    expect(query).toContain('LIMIT 25');
    expect(query).toContain('OFFSET 50');
    expect(query).toContain('schema:name "CompanyUID"; schema:value ?uid');
    expect(query).toContain('schema:name "CompanyCHID"; schema:value ?chid');
    expect(query).toContain('schema:name "CompanyEHRAID"; schema:value ?ehraid');
    expect(query).not.toContain('companyName');
  });
});

describe('LINDAS Zefix Open Data input constraints', () => {
  it('constrains municipality only through its published identifier resource', () => {
    const { query } = createLindasZefixCompanyDiscoveryRequest({
      cantonId: 2,
      municipalityId: 351,
      limit: 1,
    }).values;

    expect(query).toContain('VALUES ?municipality { <https://ld.admin.ch/municipality/351> }');
    expect(query).toContain('?municipality schema:containedInPlace ?canton');
  });

  it.each([
    { cantonId: 0, limit: 1 },
    { cantonId: 2, municipalityId: -1, limit: 1 },
    { cantonId: 2, limit: 0 },
    { cantonId: 2, limit: 1, offset: -1 },
  ])('rejects unbounded or unsafe discovery input %#', (input) => {
    expect(() => createLindasZefixCompanyDiscoveryRequest(input)).toThrow(TypeError);
  });
});
