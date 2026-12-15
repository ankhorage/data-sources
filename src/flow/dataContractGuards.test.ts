import { describe, expect, test } from 'bun:test';

import { isDataContractList, isDataContractRecord } from './dataContractGuards.js';

describe('data contract guards', () => {
  test('distinguishes records, lists, and scalars', () => {
    expect(isDataContractRecord({ id: 1 })).toBe(true);
    expect(isDataContractRecord([1])).toBe(false);
    expect(isDataContractRecord(null)).toBe(false);
    expect(isDataContractRecord('text')).toBe(false);
    expect(isDataContractList([1])).toBe(true);
    expect(isDataContractList({ id: 1 })).toBe(false);
    expect(isDataContractList(null)).toBe(false);
  });
});
