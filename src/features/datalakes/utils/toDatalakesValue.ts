import type { DatalakesValue } from '../../../types/datalakes.js';
import { DATALAKES_SENTINEL_VALUES } from '../constants/datalakes.js';

/*** Classifies one provider scalar without turning an absent or placeholder reading into a number. */
export function toDatalakesValue(value: null | number | string | undefined): DatalakesValue {
  if (value === null || value === undefined || value === '') return { status: 'missing' };
  if (
    typeof value !== 'number' ||
    !Number.isFinite(value) ||
    DATALAKES_SENTINEL_VALUES.includes(value)
  ) {
    return { status: 'invalid', rawValue: value };
  }
  return { status: 'available', value };
}
