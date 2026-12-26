import type { DataContractValue } from '@ankhorage/contracts/data';

import { isDataContractRecord } from '../../flow/dataContractGuards.js';
import type {
  MeteoSwissAsset,
  MeteoSwissRadarAsset,
  MeteoSwissRadarResult,
} from '../../types/meteoSwiss.js';

import { METEOSWISS_RADAR_COLLECTION_ID, METEOSWISS_SOURCE } from './constants/meteoSwiss.js';
import { readStacAssets } from './utils/readStacAssets.js';
import { readStacPage } from './utils/readStacPage.js';

/***
 * Map one radar precipitation day, or a page of days, into its published HDF5 files.
 *
 * Product, UTC product time, accumulation, and CombiPrecip quality come from the documented file
 * names. Raster values and the metadata inside each HDF5 file are not read.
 */
export function mapMeteoSwissRadarResult(
  response: DataContractValue | undefined,
): MeteoSwissRadarResult | undefined {
  const page = readStacPage(response, METEOSWISS_RADAR_COLLECTION_ID);
  if (page === undefined) return undefined;

  return {
    source: METEOSWISS_SOURCE,
    days: page.items.map(({ id, item }) => {
      const properties =
        item.properties !== undefined && isDataContractRecord(item.properties)
          ? item.properties
          : {};
      return {
        itemId: id,
        assets: readStacAssets(item.assets).map(toRadarAsset),
        ...(typeof properties.expires === 'string' ? { expires: properties.expires } : {}),
        ...(typeof properties.updated === 'string' ? { updated: properties.updated } : {}),
      };
    }),
    rejectedItemCount: page.rejectedItemCount,
    ...(page.nextCursor === undefined ? {} : { nextCursor: page.nextCursor }),
  };
}

/*** Adds only the facts the documented radar file name encodes. */
function toRadarAsset(asset: MeteoSwissAsset): MeteoSwissRadarAsset {
  const match = RADAR_FILE_PATTERN.exec(asset.id);
  if (match === null) return { ...asset, product: 'unknown' };
  const [, code, year = '', dayOfYear = '', hour = '', minute = '', suffix = ''] = match;
  const productTime = toProductTime(year, dayOfYear, hour, minute);
  const time = productTime === undefined ? {} : { productTime };

  if (code !== 'cpc') {
    return {
      ...asset,
      ...time,
      product: code === 'rzc' ? 'precip' : 'precip-side-view',
      unit: 'mm/h',
    };
  }
  const combined = /^(\d)_(\d{5})\./.exec(suffix);
  return {
    ...asset,
    ...time,
    product: 'combiprecip',
    unit: 'mm',
    ...(combined === null
      ? {}
      : { qualityCode: Number(combined[1]), accumulationMinutes: Number(combined[2]) }),
  };
}

const RADAR_FILE_PATTERN = /^(cpc|rzc|tzc)(\d{2})(\d{3})(\d{2})(\d{2})(.+)\.h5$/;

/*** Converts the two-digit year, day of year, and UTC clock time of a file name. */
function toProductTime(
  year: string,
  dayOfYear: string,
  hour: string,
  minute: string,
): string | undefined {
  const fullYear = 2000 + Number(year);
  const time = Date.UTC(fullYear, 0, Number(dayOfYear), Number(hour), Number(minute));
  const date = new Date(time);
  const valid =
    Number(dayOfYear) > 0 &&
    date.getUTCFullYear() === fullYear &&
    Number(hour) < 24 &&
    Number(minute) < 60;
  return valid ? date.toISOString() : undefined;
}
