import type { ExternalRestApiDefinition } from '@ankhorage/contracts/data';

import { normalizeManualRestApi } from '../../rest/index.js';
import type { MeteoSwissAsset } from '../../types/meteoSwiss.js';

import { METEOSWISS_FILE_BASE_URL, METEOSWISS_SMN_COLLECTION_ID } from './constants/meteoSwiss.js';

/***
 * Create the request that retrieves one discovered SwissMetNet CSV asset through the existing
 * endpoint executor. The response text is available as `response.bodyText`.
 *
 * MeteoSwiss encodes CSV files as Windows-1252, so the injected fetch must decode the body with
 * that encoding to preserve units and station metadata.
 *
 * Only SwissMetNet CSV assets are accepted: the executor reads text and cannot retrieve binary
 * radar HDF5 files without corrupting them.
 */
export function createMeteoSwissSmnFileRequest(asset: MeteoSwissAsset): {
  readonly api: ExternalRestApiDefinition;
  readonly endpointId: string;
  readonly operationId: string;
} {
  const prefix = `${METEOSWISS_FILE_BASE_URL}/${METEOSWISS_SMN_COLLECTION_ID}/`;
  if (
    !asset.href.startsWith(prefix) ||
    !SMN_CSV_PATH_PATTERN.test(asset.href.slice(prefix.length))
  ) {
    throw new TypeError('asset must be a published MeteoSwiss SwissMetNet CSV file.');
  }

  return {
    api: normalizeManualRestApi({
      id: 'meteoswiss-files',
      name: 'MeteoSwiss Open Data files',
      description: 'Source: MeteoSwiss (CC BY 4.0).',
      baseUrl: METEOSWISS_FILE_BASE_URL,
      endpoints: [
        {
          id: 'smn-file',
          path: asset.href.slice(METEOSWISS_FILE_BASE_URL.length),
          operations: [
            {
              id: 'smn-file.get',
              method: 'GET',
              intent: 'read',
              response: { contentType: 'text/csv' },
              parameters: [
                { name: 'if-none-match', location: 'header', schema: { type: 'string' } },
              ],
            },
          ],
        },
      ],
    }),
    endpointId: 'smn-file',
    operationId: 'smn-file.get',
  };
}

const SMN_CSV_PATH_PATTERN = /^(?:[a-z0-9]+\/)?ogd-smn_[a-z0-9_-]+\.csv$/;
