import type { DataSourceDiagnostic, ExternalGraphQlApiDefinition } from '@ankhorage/contracts/data';

/** NAWA Trend measurement row exactly as published. All values stay raw source strings. */
export interface BafuNawaTrendMeasurement {
  /** Limit of quantification (LOQ), in `unit`. */
  readonly determinationLimit: null | string;
  readonly deviceMethod: null | string;
  readonly laboratory: null | string;
  /** Joins `BafuNawaTrendParameter.parameterId`. */
  readonly measuredParameter: null | string;
  /** May carry a qualifier such as `<0.0100`. */
  readonly measuredValue: null | string;
  readonly measuredValueRemark: null | string;
  readonly measurementUncertainty: null | string;
  readonly measurementUncertaintyAbsoluteRelative: null | string;
  readonly naquaSamplingDate: null | string;
  readonly naquaSamplingTime: null | string;
  /** NAWA limit of detection (LOD), in `unit`. */
  readonly nawaDetectionLimit: null | string;
  readonly nawaSamplingDurationHours: null | string;
  /** ISO-8601 UTC. */
  readonly nawaSamplingEndTs: null | string;
  /** ISO-8601 UTC. Empty for grab samples. */
  readonly nawaSamplingStartTs: null | string;
  readonly samplingLocation: null | string;
  readonly samplingType: null | string;
  readonly stationId: null | string;
  readonly stationName: null | string;
  readonly surveyFieldLab: null | string;
  readonly unit: null | string;
}

/** NAWA Trend station register row. Coordinates are Swiss LV95. */
export interface BafuNawaTrendStation {
  readonly canton: null | string;
  readonly id: null | string;
  readonly name: null | string;
  readonly predecessor: null | string;
  readonly successor: null | string;
  readonly waterBodyName: null | string;
  readonly xCoordinateLv95: null | string;
  readonly yCoordinateLv95: null | string;
}

/** NAWA Trend parameter register row. */
export interface BafuNawaTrendParameter {
  readonly casI: null | string;
  readonly casIi: null | string;
  readonly frenchDesignation: null | string;
  readonly germanDesignation: null | string;
  readonly inchikey: null | string;
  readonly molarMassGMol: null | string;
  readonly parameterGroup: null | string;
  readonly parameterId: null | string;
}

/** Row type of each NAWA Trend GraphQL field. */
export interface BafuNawaTrendRows {
  readonly data: BafuNawaTrendMeasurement;
  readonly parameters: BafuNawaTrendParameter;
  readonly stations: BafuNawaTrendStation;
}

export type BafuNawaTrendDataset = keyof BafuNawaTrendRows;

/** Measurement selection over sampling end timestamps in the half-open interval `[from, to)`. */
export interface BafuNawaTrendDataInput {
  /** Inclusive UTC timestamp, for example `2024-01-01T00:00:00Z`. */
  readonly from: string;
  /** Exclusive UTC timestamp. */
  readonly to: string;
  readonly laboratories?: readonly string[];
  readonly parameterIds?: readonly string[];
  readonly samplingTypes?: readonly string[];
  readonly stationIds?: readonly string[];
  /** Whole days per request window. Defaults to one; widen only for narrow selections. */
  readonly windowDays?: number;
}

export interface BafuNawaTrendStationsInput {
  readonly cantons?: readonly string[];
  readonly stationIds?: readonly string[];
}

export interface BafuNawaTrendParametersInput {
  readonly parameterGroups?: readonly string[];
  readonly parameterIds?: readonly string[];
}

export interface BafuNawaTrendRequest {
  readonly api: ExternalGraphQlApiDefinition;
  readonly endpointId: 'graphql';
  readonly operationId: 'measurements.list' | 'parameters.list' | 'stations.list';
  readonly values: {
    readonly variables: {
      readonly where?: Readonly<
        Record<string, Readonly<Record<string, readonly string[] | string>>>
      >;
    };
  };
}

export type BafuNawaTrendCsvInput =
  | { readonly dataset: 'data'; readonly version: string; readonly year: number }
  | { readonly dataset: 'parameters' | 'stations'; readonly version: string };

export type BafuNawaTrendResponse<Row> =
  | { readonly diagnostics: readonly DataSourceDiagnostic[]; readonly ok: false }
  | { readonly ok: true; readonly rows: readonly Row[] };

/** Source attribution required by the publication licence. */
export interface BafuNawaTrendAttribution {
  readonly author: string;
  readonly license: string;
  readonly termsUrl: string;
  readonly title: string;
  readonly url: string;
}

/**
 * Reading of a raw measured value. Only `numeric` carries a measured number. A qualified value
 * carries the published bound, and a reported zero is deliberately not a number: composite samples
 * publish `0` when every sub-sample was below the quantification limit.
 */
export type BafuNawaTrendValue =
  | { readonly limit: number; readonly status: 'above-limit' | 'below-limit' }
  | { readonly status: 'invalid' | 'missing' | 'reported-zero' }
  | { readonly status: 'numeric'; readonly value: number };

export interface BafuNawaTrendMeasurementResult {
  readonly attribution: BafuNawaTrendAttribution;
  readonly provider: 'bafu-nawa-trend';
  readonly value: BafuNawaTrendValue;
  /** Exact source row, including raw value, unit, timestamps, limits and remarks. */
  readonly wire: BafuNawaTrendMeasurement;
}
