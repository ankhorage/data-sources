import type { DataContractValue, DataSourceDiagnosticResult } from '@ankhorage/contracts/data';

import { isDataContractList, isDataContractRecord } from '../../../flow/dataContractGuards.js';

import { createBafuDiagnostic } from './createBafuDiagnostic.js';

/***
 * Reads one observations table from a GraphQL response body.
 *
 * The provider reports failed queries with HTTP 200, so `errors` is checked before any data.
 */
export function readBafuTable(
  response: DataContractValue | undefined,
  field: string,
): DataSourceDiagnosticResult<readonly DataContractValue[]> {
  const errors = readPath(response, ['errors']);
  if (errors !== undefined && isDataContractList(errors) && errors.length > 0) {
    return {
      ok: false,
      diagnostics: errors.map((error) =>
        createBafuDiagnostic('graphql-error', readErrorMessage(error)),
      ),
    };
  }

  const rows = readPath(response, ['data', 'water', 'observations', field]);
  if (rows === undefined || !isDataContractList(rows)) {
    return {
      ok: false,
      diagnostics: [createBafuDiagnostic('parse-error', `BAFU response has no '${field}' list.`)],
    };
  }
  return { ok: true, data: rows };
}

/*** Follows object keys through a serializable value. */
function readPath(
  value: DataContractValue | undefined,
  path: readonly string[],
): DataContractValue | undefined {
  return path.reduce<DataContractValue | undefined>(
    (current, key) =>
      current !== undefined && isDataContractRecord(current)
        ? Object.entries(current).find(([entry]) => entry === key)?.[1]
        : undefined,
    value,
  );
}

/*** Returns the provider error message when one is present. */
function readErrorMessage(error: DataContractValue): string {
  const message = readPath(error, ['message']);
  return typeof message === 'string' ? message : 'BAFU query failed.';
}
