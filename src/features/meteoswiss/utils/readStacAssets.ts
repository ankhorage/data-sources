import type { DataContractValue } from '@ankhorage/contracts/data';

import { isDataContractRecord } from '../../../flow/dataContractGuards.js';
import type { MeteoSwissAsset } from '../../../types/meteoSwiss.js';

/*** Reads the published files of a STAC collection or item; entries without a link are skipped. */
export function readStacAssets(assets: DataContractValue | undefined): readonly MeteoSwissAsset[] {
  if (assets === undefined || !isDataContractRecord(assets)) return [];

  return Object.entries(assets).flatMap(([id, asset]) => {
    if (!isDataContractRecord(asset) || typeof asset.href !== 'string') return [];
    const { href, type, created, updated } = asset;
    const checksum = asset['file:checksum'];
    return [
      {
        id,
        href,
        ...(typeof type === 'string' ? { mediaType: type } : {}),
        ...(typeof checksum === 'string' ? { checksum } : {}),
        ...(typeof created === 'string' ? { created } : {}),
        ...(typeof updated === 'string' ? { updated } : {}),
      },
    ];
  });
}
