import { describe, expect, it } from 'bun:test';

import { mapMeteoSwissSmnReadingsCsv } from '../../index.js';

const ASSET = {
  href: 'https://data.geo.admin.ch/ch.meteoschweiz.ogd-smn/ber/ogd-smn_ber_t_now.csv',
  id: 'ogd-smn_ber_t_now.csv',
};

describe('SwissMetNet value provenance', () => {
  it('preserves exact measured CSV tokens before decoding and numeric conversion', () => {
    const tokens = ['3.700', '0', '-0.00', '  001.20  ', '" 3.700 "', '9007199254740993'];
    const result = mapMeteoSwissSmnReadingsCsv({
      asset: ASSET,
      csv: [
        `station_abbr;reference_timestamp;${tokens.map((_, index) => `p${index}`).join(';')}`,
        `BER;26.12.2026 00:00;${tokens.join(';')}`,
      ].join('\r\n'),
    });
    const values = result?.readings[0]?.values;
    expect(values?.map((value) => value.rawValue)).toEqual(
      tokens.map((value) => ({ representation: 'csv-field', value })),
    );
    expect(values?.map((value) => (value.status === 'measured' ? value.value : undefined))).toEqual(
      [3.7, 0, -0, 1.2, 3.7, 9007199254740992],
    );
    expect(result?.file).toEqual(ASSET);
  });

  it('distinguishes empty, quoted empty, whitespace, invalid and absent fields', () => {
    const tokens = ['', '""', '  ', '"<0.01"', '"not;numeric"', '"a""b"'];
    const result = mapMeteoSwissSmnReadingsCsv({
      asset: ASSET,
      csv: [
        'station_abbr;reference_timestamp;p0;p1;p2;p3;p4;p5;absent',
        `BER;26.12.2026 00:00;${tokens.join(';')}`,
      ].join('\n'),
    });
    const values = result?.readings[0]?.values;
    expect(values?.map((value) => value.rawValue)).toEqual([
      ...tokens.map((value) => ({ representation: 'csv-field', value })),
      undefined,
    ]);
    expect(values?.map((value) => value.status)).toEqual([
      'missing',
      'missing',
      'missing',
      'invalid',
      'invalid',
      'invalid',
      'missing',
    ]);
    expect(values?.[3]).toMatchObject({ raw: '<0.01' });
    expect(values?.[4]).toMatchObject({ raw: 'not;numeric' });
    expect(values?.[5]).toMatchObject({ raw: 'a"b' });
    expect(values?.[6]).not.toHaveProperty('rawValue');
    expect(values?.every((value) => !('value' in value))).toBe(true);
  });
});
