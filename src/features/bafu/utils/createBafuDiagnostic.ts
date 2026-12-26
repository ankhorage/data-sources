import type { DataSourceDiagnostic } from '@ankhorage/contracts/data';

import { BAFU_API_ID } from '../constants/bafu.js';

/*** Creates a diagnostic attributed to the BAFU data source. */
export function createBafuDiagnostic(
  code: DataSourceDiagnostic['code'],
  message: string,
  severity: DataSourceDiagnostic['severity'] = 'error',
): DataSourceDiagnostic {
  return { apiId: BAFU_API_ID, code, message, severity };
}
