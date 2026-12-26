import type { BafuAggregation, BafuParameter, BafuSource } from '../../../types/bafu.js';

export const BAFU_API_ID = 'bafu-hydrology';

export const BAFU_ENDPOINT_URL = 'https://data.bafu.admin.ch/api';

export const BAFU_PARAMETERS: readonly BafuParameter[] = ['W', 'Q', 'WT'];

/**
 * Widest window per aggregation that keeps one station with all parameters below the provider's
 * 10 000-row cap. Monthly and yearly series stay below it for any window.
 */
export const BAFU_MAX_WINDOW_DAYS: Readonly<Record<BafuAggregation, number | undefined>> = {
  data_10min_mean: 23,
  data_1hour_mean: 138,
  data_1day_max: 3333,
  data_1day_mean: 3333,
  data_1day_min: 3333,
  data_1month_max: undefined,
  data_1month_mean: undefined,
  data_1month_min: undefined,
  data_1year_max: undefined,
  data_1year_mean: undefined,
  data_1year_min: undefined,
};

/** The live feed does not expose rows older than 12 hours. */
export const BAFU_MAX_LIVE_WINDOW_DAYS = 0.5;

export const BAFU_SOURCE: BafuSource = {
  author: 'Federal Office for the Environment FOEN',
  licence: 'Open use. Must provide the source.',
  provider: 'bafu',
  title: 'Hydrological observations',
  url: 'https://data.bafu.admin.ch/dataproduct-water-observations',
};
