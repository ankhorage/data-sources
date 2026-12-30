import { describe, expect, it } from 'bun:test';

import {
  createLindasZefixCompanyDiscoveryRequest,
  mapLindasZefixCompanyResult,
} from '../../index.js';

describe('LINDAS Zefix text and UID search', () => {
  it('searches legal names and purposes without requiring a canton', () => {
    const { query } = createLindasZefixCompanyDiscoveryRequest({ text: ' Web ', limit: 10 }).values;

    expect(query).toContain('FILTER(CONTAINS(LCASE(STR(?legalName)), LCASE("Web"))');
    expect(query).toContain('LCASE(COALESCE(STR(?description), "")), LCASE("Web")');
    expect(query).not.toContain('VALUES ?canton');
  });

  it('escapes quotes so that text stays inside its string literal', () => {
    const { query } = createLindasZefixCompanyDiscoveryRequest({
      text: 'a") } #',
      limit: 10,
    }).values;

    expect(query).toContain('LCASE("a\\") } #")');
  });

  it.each(['CHE-123.456.789', 'CHE123456789', 'che 123.456.789'])(
    'looks up %s by its canonical UID',
    (uid) => {
      const { query } = createLindasZefixCompanyDiscoveryRequest({ uid, limit: 1 }).values;

      expect(query).toContain('schema:value "CHE123456789".');
    },
  );

  it('combines text with canton and municipality filters', () => {
    const { query } = createLindasZefixCompanyDiscoveryRequest({
      cantonId: 2,
      municipalityId: 351,
      text: 'Web',
      limit: 10,
      offset: 20,
    }).values;

    expect(query).toContain('<https://ld.admin.ch/canton/2>');
    expect(query).toContain('<https://ld.admin.ch/municipality/351>');
    expect(query).toContain('LCASE("Web")');
    expect(query).toContain('OFFSET 20');
  });
});

describe('LINDAS Zefix search input constraints', () => {
  it.each([
    { limit: 1 },
    { municipalityId: 351, text: 'Web', limit: 1 },
    { text: 'W', limit: 1 },
    { text: 'x'.repeat(101), limit: 1 },
    { text: 'Web\\u0022', limit: 1 },
    { text: 'Web\nAG', limit: 1 },
    { uid: 'CHE-123" }', limit: 1 },
    { text: 'Web', limit: 1001 },
    { text: 'Web', limit: 1, offset: 1_000_001 },
  ])('rejects invalid search input %#', (input) => {
    expect(() => createLindasZefixCompanyDiscoveryRequest(input)).toThrow(TypeError);
  });
});

describe('LINDAS Zefix company mapping', () => {
  it('normalizes the UID and omits unpublished values', () => {
    const wire = { uid: { value: 'CHE-123.456.789' }, legalName: { value: 'Example Web AG' } };

    expect(mapLindasZefixCompanyResult(wire)).toEqual({
      provider: 'lindas-zefix',
      wire,
      company: { legalName: 'Example Web AG', uid: 'CHE123456789' },
    });
    expect(mapLindasZefixCompanyResult({ legalName: { value: 'No UID' } })).toBeUndefined();
  });
});
