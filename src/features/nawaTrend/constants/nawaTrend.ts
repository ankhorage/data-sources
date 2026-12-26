import type { BafuNawaTrendAttribution, BafuNawaTrendRows } from '../../../types/bafuNawaTrend.js';

export const BAFU_GRAPHQL_URL = 'https://data.bafu.admin.ch/api';

export const BAFU_DOWNLOAD_URL = 'https://data.bafu.admin.ch/download';

export const NAWA_TREND_ATTRIBUTION: BafuNawaTrendAttribution = {
  author: 'Federal Office for the Environment (FOEN)',
  license: 'Open use. Must provide the source.',
  termsUrl: 'https://opendata.swiss/en/terms-of-use#terms_by',
  title: 'NAWA Trend',
  url: 'https://data.bafu.admin.ch/en/dataproduct-water-nawa-trend',
};

export const NAWA_TREND_FIELDS = {
  data: [
    'stationId',
    'stationName',
    'samplingLocation',
    'samplingType',
    'naquaSamplingDate',
    'naquaSamplingTime',
    'nawaSamplingStartTs',
    'nawaSamplingEndTs',
    'nawaSamplingDurationHours',
    'laboratory',
    'surveyFieldLab',
    'measuredParameter',
    'measuredValue',
    'determinationLimit',
    'nawaDetectionLimit',
    'unit',
    'measurementUncertaintyAbsoluteRelative',
    'measurementUncertainty',
    'deviceMethod',
    'measuredValueRemark',
  ],
  stations: [
    'id',
    'name',
    'waterBodyName',
    'canton',
    'xCoordinateLv95',
    'yCoordinateLv95',
    'predecessor',
    'successor',
  ],
  parameters: [
    'parameterId',
    'germanDesignation',
    'frenchDesignation',
    'parameterGroup',
    'casI',
    'casIi',
    'inchikey',
    'molarMassGMol',
  ],
} as const satisfies {
  [Key in keyof BafuNawaTrendRows]: readonly (keyof BafuNawaTrendRows[Key])[];
};
