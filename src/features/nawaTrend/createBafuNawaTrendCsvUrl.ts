import type { BafuNawaTrendCsvInput } from '../../types/bafuNawaTrend.js';

import { BAFU_DOWNLOAD_URL } from './constants/nawaTrend.js';

/***
 * Creates the URL of an official prepared CSV file, the alternative to GraphQL for bulk retrieval.
 *
 * `version` is a published folder such as `v2026-12-07`; the descriptor's `csvListingUrl` metadata
 * lists them. A data file holds the samples whose sampling ended in `year`, in Swiss time. CSV column
 * names are English snake case and therefore differ from the GraphQL field names.
 */
export function createBafuNawaTrendCsvUrl(input: BafuNawaTrendCsvInput): string {
  if (!/^v\d{4}-\d{2}-\d{2}$/.test(input.version)) {
    throw new TypeError('version must be a published folder like v2026-12-07.');
  }
  if (input.dataset === 'data' && (!Number.isSafeInteger(input.year) || input.year < 2011)) {
    throw new TypeError('year must be an integer from 2011.');
  }
  const suffix = input.dataset === 'data' ? `data_${input.year}` : input.dataset;
  return `${BAFU_DOWNLOAD_URL}/water/nawa-trend/${input.version}/${input.dataset}/water_nawa-trend_${suffix}.csv`;
}
