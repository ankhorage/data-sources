import type {
  BafuNawaTrendMeasurement,
  BafuNawaTrendMeasurementResult,
  BafuNawaTrendValue,
} from '../../types/bafuNawaTrend.js';

import { NAWA_TREND_ATTRIBUTION } from './constants/nawaTrend.js';

/***
 * Maps one measurement row into a result that keeps the raw row and its attribution.
 *
 * A non-detect is never turned into zero, and no result states anything about safety or compliance.
 */
export function mapBafuNawaTrendMeasurement(
  wire: BafuNawaTrendMeasurement,
): BafuNawaTrendMeasurementResult {
  return {
    provider: 'bafu-nawa-trend',
    attribution: NAWA_TREND_ATTRIBUTION,
    value: readValue(wire.measuredValue),
    wire,
  };
}

/*** Classifies the raw measured value without substituting a number for a qualifier or a gap. */
function readValue(raw: null | string): BafuNawaTrendValue {
  const text = raw?.trim() ?? '';
  if (text === '') return { status: 'missing' };

  const qualifier = text.startsWith('<') || text.startsWith('>') ? text.charAt(0) : '';
  const digits = text.slice(qualifier.length).trim();
  const value = NUMBER_PATTERN.test(digits) ? Number(digits) : Number.NaN;
  if (!Number.isFinite(value)) return { status: 'invalid' };
  if (qualifier === '<') return { status: 'below-limit', limit: value };
  if (qualifier === '>') return { status: 'above-limit', limit: value };
  return value === 0 ? { status: 'reported-zero' } : { status: 'numeric', value };
}

const NUMBER_PATTERN = /^-?\d+(\.\d+)?([eE][+-]?\d+)?$/;
