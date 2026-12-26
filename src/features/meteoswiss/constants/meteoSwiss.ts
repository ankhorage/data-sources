import type { MeteoSwissSource } from '../../../types/meteoSwiss.js';

export const METEOSWISS_FILE_BASE_URL = 'https://data.geo.admin.ch';
export const METEOSWISS_STAC_BASE_URL = `${METEOSWISS_FILE_BASE_URL}/api/stac/v1`;
export const METEOSWISS_SMN_COLLECTION_ID = 'ch.meteoschweiz.ogd-smn';
export const METEOSWISS_RADAR_COLLECTION_ID = 'ch.meteoschweiz.ogd-radar-precip';

export const METEOSWISS_SOURCE: MeteoSwissSource = {
  attribution: 'Source: MeteoSwiss',
  license: 'CC-BY-4.0',
  provider: 'meteoswiss',
  termsUrl: 'https://opendatadocs.meteoswiss.ch/general/terms-of-use',
};
