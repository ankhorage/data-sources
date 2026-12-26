import type { DatalakesFreshness } from '../../../types/datalakes.js';

/***
 * Compares the newest source timestamp with the monitoring window published for a dataset.
 *
 * Without a window the provider states no expected update rate, so age alone is never stale.
 */
export function deriveDatalakesFreshness(input: {
  readonly asOf: string;
  readonly latest: null | string | undefined;
  readonly maxAgeSeconds: number | undefined;
}): DatalakesFreshness {
  if (input.maxAgeSeconds === undefined) return 'not-monitored';
  const age = Date.parse(input.asOf) - Date.parse(input.latest ?? '');
  if (Number.isNaN(age)) return 'unknown';
  return age > input.maxAgeSeconds * 1000 ? 'stale' : 'current';
}
