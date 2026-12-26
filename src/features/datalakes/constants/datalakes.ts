export const DATALAKES_API_URL = 'https://api.datalakes-eawag.ch';
export const DATALAKES_DATASET_PAGE_URL = 'https://www.datalakes-eawag.ch/datadetail';

/** Numeric placeholders seen in published data and metadata instead of an empty value. */
export const DATALAKES_SENTINEL_VALUES: readonly number[] = [-999, -9999];

/** Selection-table parameter identifiers used to classify dataset variables. */
export const DATALAKES_TIME_PARAMETER_ID = 1;
export const DATALAKES_QUALITY_PARAMETER_ID = 27;

/** Selection-table sensor record that stands for an unrecorded sensor. */
export const DATALAKES_UNRECORDED_SENSOR_ID = 1;
