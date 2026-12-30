/*** Normalizes a Swiss UID to its compact `CHE123456789` form, or returns `undefined` if malformed. */
export function normalizeZefixUid(value: string): string | undefined {
  const match = ZEFIX_UID_PATTERN.exec(value.trim());
  return match === null ? undefined : `CHE${match.slice(1).join('')}`;
}

const ZEFIX_UID_PATTERN = /^CHE[- ]?(\d{3})\.?(\d{3})\.?(\d{3})$/i;
