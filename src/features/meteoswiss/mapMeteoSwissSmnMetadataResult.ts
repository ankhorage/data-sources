import type { DataContractValue } from '@ankhorage/contracts/data';

import { isDataContractRecord } from '../../flow/dataContractGuards.js';
import type { MeteoSwissAsset, MeteoSwissSource } from '../../types/meteoSwiss.js';

import { METEOSWISS_SMN_COLLECTION_ID, METEOSWISS_SOURCE } from './constants/meteoSwiss.js';
import { readStacAssets } from './utils/readStacAssets.js';

/***
 * Map the SwissMetNet STAC collection into its station, parameter, and data-inventory files.
 */
export function mapMeteoSwissSmnMetadataResult(response: DataContractValue | undefined):
  | undefined
  | {
      readonly assets: readonly MeteoSwissAsset[];
      readonly source: MeteoSwissSource;
    } {
  if (response === undefined || !isDataContractRecord(response)) return undefined;
  if (response.id !== METEOSWISS_SMN_COLLECTION_ID) return undefined;
  return { assets: readStacAssets(response.assets), source: METEOSWISS_SOURCE };
}
