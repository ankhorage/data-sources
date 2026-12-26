import type { BafuNawaTrendDataInput, BafuNawaTrendRequest } from '../../types/bafuNawaTrend.js';

import { createBafuNawaTrendApi } from './createBafuNawaTrendApi.js';
import { createNawaTrendListFilter } from './utils/createNawaTrendListFilter.js';

const DAY_MILLISECONDS = 86_400_000;
const UTC_TIMESTAMP_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;

/***
 * Creates consecutive, bounded measurement requests covering sampling end timestamps in
 * `[from, to)`. Run them sequentially with the generic endpoint executor and concatenate the rows.
 *
 * The provider rejects a window with more than 10,000 rows; reduce `windowDays` or narrow the
 * selection then. Filtering uses the sampling end because grab samples have no start timestamp.
 */
export function createBafuNawaTrendDataRequests(
  input: BafuNawaTrendDataInput,
): readonly BafuNawaTrendRequest[] {
  const from = utcMilliseconds(input.from, 'from');
  const to = utcMilliseconds(input.to, 'to');
  if (from >= to) throw new TypeError('from must be before to.');
  const windowDays = input.windowDays ?? 1;
  if (!Number.isSafeInteger(windowDays) || windowDays <= 0) {
    throw new TypeError('windowDays must be a positive safe integer.');
  }

  const api = createBafuNawaTrendApi();
  const selection = {
    ...createNawaTrendListFilter('stationId', input.stationIds),
    ...createNawaTrendListFilter('measuredParameter', input.parameterIds),
    ...createNawaTrendListFilter('samplingType', input.samplingTypes),
    ...createNawaTrendListFilter('laboratory', input.laboratories),
  };
  const size = windowDays * DAY_MILLISECONDS;

  return Array.from({ length: Math.ceil((to - from) / size) }, (_, index) => {
    const start = from + index * size;
    return {
      api,
      endpointId: 'graphql',
      operationId: 'measurements.list',
      values: {
        variables: {
          where: {
            ...selection,
            nawaSamplingEndTs: {
              _gte: utcTimestamp(start),
              _lt: utcTimestamp(Math.min(start + size, to)),
            },
          },
        },
      },
    };
  });
}

/*** Parses a whole-second UTC timestamp and rejects impossible calendar values. */
function utcMilliseconds(value: string, name: string): number {
  const milliseconds = UTC_TIMESTAMP_PATTERN.test(value) ? Date.parse(value) : Number.NaN;
  if (Number.isNaN(milliseconds) || utcTimestamp(milliseconds) !== value) {
    throw new TypeError(`${name} must be a UTC timestamp like 2024-01-01T00:00:00Z.`);
  }
  return milliseconds;
}

/*** Formats a window bound in the provider's whole-second UTC notation. */
function utcTimestamp(milliseconds: number): string {
  return new Date(milliseconds).toISOString().replace('.000Z', 'Z');
}
