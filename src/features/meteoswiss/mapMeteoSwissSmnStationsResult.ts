import type { DataContractValue } from '@ankhorage/contracts/data';

import { isDataContractList, isDataContractRecord } from '../../flow/dataContractGuards.js';
import type { MeteoSwissSmnStation, MeteoSwissSmnStationsResult } from '../../types/meteoSwiss.js';

import { METEOSWISS_SMN_COLLECTION_ID, METEOSWISS_SOURCE } from './constants/meteoSwiss.js';
import { readStacAssets } from './utils/readStacAssets.js';
import { readStacPage } from './utils/readStacPage.js';

/***
 * Map one SwissMetNet station item, or a page of items, into stations and their discovered files.
 */
export function mapMeteoSwissSmnStationsResult(
  response: DataContractValue | undefined,
): MeteoSwissSmnStationsResult | undefined {
  const page = readStacPage(response, METEOSWISS_SMN_COLLECTION_ID);
  if (page === undefined) return undefined;

  const stations = page.items.flatMap(({ id, item }) => toStation(id, item));
  return {
    source: METEOSWISS_SOURCE,
    stations,
    rejectedItemCount: page.rejectedItemCount + page.items.length - stations.length,
    ...(page.nextCursor === undefined ? {} : { nextCursor: page.nextCursor }),
  };
}

/*** Projects one item; an item without a point location is not a station. */
function toStation(
  stationId: string,
  item: Readonly<Record<string, DataContractValue>>,
): readonly MeteoSwissSmnStation[] {
  const { geometry, properties } = item;
  if (geometry === undefined || !isDataContractRecord(geometry) || geometry.type !== 'Point') {
    return [];
  }
  const { coordinates } = geometry;
  if (coordinates === undefined || !isDataContractList(coordinates)) return [];
  const [longitude, latitude] = coordinates;
  if (typeof longitude !== 'number' || typeof latitude !== 'number') return [];
  const details = properties !== undefined && isDataContractRecord(properties) ? properties : {};

  return [
    {
      stationId,
      longitude,
      latitude,
      assets: readStacAssets(item.assets),
      ...(typeof details.title === 'string' ? { name: details.title } : {}),
      ...(typeof details.updated === 'string' ? { updated: details.updated } : {}),
    },
  ];
}
