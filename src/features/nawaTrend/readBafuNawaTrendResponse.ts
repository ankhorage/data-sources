import type { DataContractValue } from '@ankhorage/contracts/data';

import type {
  BafuNawaTrendDataset,
  BafuNawaTrendResponse,
  BafuNawaTrendRows,
} from '../../types/bafuNawaTrend.js';

import { NAWA_TREND_FIELDS } from './constants/nawaTrend.js';

/***
 * Reads the rows of one NAWA Trend response body, the `data` of a successful endpoint result.
 *
 * The provider reports failures such as the 10,000-row rejection with HTTP status 200, so a body with
 * GraphQL errors or an unexpected shape is a failure and never an empty result.
 */
export function readBafuNawaTrendResponse<Dataset extends BafuNawaTrendDataset>(
  dataset: Dataset,
  body: DataContractValue | undefined,
): BafuNawaTrendResponse<BafuNawaTrendRows[Dataset]> {
  const errors = property(body, 'errors');
  if (Array.isArray(errors) && errors.length > 0) {
    return {
      ok: false,
      diagnostics: errors.map((error) => {
        const message = property(error, 'message');
        return diagnostic(
          'graphql-error',
          typeof message === 'string' ? message : 'NAWA Trend query failed.',
        );
      }),
    };
  }

  const rows = property(property(property(property(body, 'data'), 'water'), 'nawa_trend'), dataset);
  const fields = Object.entries(NAWA_TREND_FIELDS).flatMap(([key, names]) =>
    key === dataset ? [...names] : [],
  );
  if (!Array.isArray(rows) || !rows.every((row) => isRow(row, fields))) {
    return {
      ok: false,
      diagnostics: [
        diagnostic('invalid-response', `NAWA Trend response has no valid '${dataset}' rows.`),
      ],
    };
  }
  return { ok: true, rows: rows as unknown as readonly BafuNawaTrendRows[Dataset][] };
}

/*** Reads an own property of a JSON object, or nothing for any other value. */
function property(value: unknown, key: string): unknown {
  return typeof value === 'object' && value !== null
    ? (Object.getOwnPropertyDescriptor(value, key)?.value as unknown)
    : undefined;
}

/*** Accepts a row only when every selected field is present as a string or null. */
function isRow(row: unknown, fields: readonly string[]): boolean {
  return fields.every((field) => {
    const value = property(row, field);
    return value === null || typeof value === 'string';
  });
}

/*** Creates an error diagnostic owned by the NAWA Trend descriptor. */
function diagnostic(code: string, message: string) {
  return { code, message, apiId: 'bafu-nawa-trend', severity: 'error' as const };
}
