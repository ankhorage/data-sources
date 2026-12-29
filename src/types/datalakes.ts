/**
 * Eawag Datalakes wire DTOs and curated results.
 * Source: https://api.datalakes-eawag.ch/docs (Swagger 2.0, "Datalakes API" 1.0.0).
 *
 * The documentation declares no response schemas, so the DTO properties describe the public
 * responses and are optional unless a mapper cannot identify the record without them. Every
 * dataset carries its own license and citation; there is no API-wide data license.
 */

/** One record of `GET /datasets` and `GET /datasets/{dataset_id}`. */
export interface DatalakesDataset {
  readonly citation?: null | string;
  readonly datasource?: string;
  /** A URL for external sources, otherwise a path inside the producing repository. */
  readonly datasourcelink?: null | string;
  readonly description?: string;
  /** `0` when no download embargo applies. */
  readonly embargo?: null | number;
  readonly id?: number;
  readonly lakes_id?: null | number;
  /** Decimal degrees as a string; `-9999` when the dataset has no single position. */
  readonly latitude?: null | string;
  readonly licenses_id?: null | number;
  /** The string `true` for datasets that are updated by a running pipeline. */
  readonly liveconnect?: null | string;
  readonly longitude?: null | string;
  readonly maxdatetime?: null | string;
  readonly maxdepth?: null | string;
  readonly mindatetime?: null | string;
  /** Metres as a string; `-9999` when not applicable. */
  readonly mindepth?: null | string;
  /** Monitoring window in seconds, published as a negative offset. */
  readonly monitor?: null | number;
  readonly organisations_id?: null | number;
  /** Published values are `measurement` and `model`. */
  readonly origin?: string;
  readonly title?: string;
}

/** One record of `GET /datasetparameters/{dataset_id}`. */
export interface DatalakesDatasetParameter {
  readonly axis?: string;
  readonly datasets_id?: number;
  readonly detail?: null | string;
  readonly id?: number;
  /** Identifier of the dataset parameter that a quality mask describes. */
  readonly link?: null | number;
  readonly parameters_id?: number;
  readonly parseparameter?: string;
  readonly sensors_id?: null | number;
  readonly unit?: null | string;
}

/** One record of `GET /files` and `GET /files/recent/{dataset_id}`. */
export interface DatalakesFile {
  readonly datasets_id?: number;
  readonly filelineage?: null | number;
  readonly filelink?: string;
  /** Only `json` files are returned as JSON by `GET /download/{file_id}`. */
  readonly filetype?: string;
  readonly id?: number;
  readonly latitude?: null | string;
  readonly longitude?: null | string;
  readonly maxdatetime?: null | string;
  readonly maxdepth?: null | string;
  readonly mindatetime?: null | string;
  readonly mindepth?: null | string;
}

export interface DatalakesLicense {
  readonly id?: number;
  readonly link?: null | string;
  readonly name?: string;
}

export interface DatalakesLake {
  readonly id?: number;
  readonly name?: string;
}

export interface DatalakesOrganisation {
  readonly id?: number;
  readonly link?: null | string;
  readonly name?: string;
}

export interface DatalakesParameter {
  readonly cfname?: null | string;
  readonly id?: number;
  readonly name?: string;
}

export interface DatalakesSensor {
  readonly accuracy?: null | string;
  readonly id?: number;
  readonly manufacturer?: null | string;
  readonly name?: string;
}

/** Scalar or nested array as published per axis by the JSON download. */
export type DatalakesWireValue = null | number | readonly DatalakesWireValue[] | string;

export interface DatalakesDownloadParameter {
  readonly description?: null | string;
  readonly is_time?: boolean;
  readonly name?: string;
  readonly netcdf_name?: string;
  readonly unit?: null | string;
}

/** JSON body of `GET /download/{file_id}` for `json` files. */
export interface DatalakesDownload {
  readonly data: Readonly<Record<string, DatalakesWireValue>>;
  readonly dataset: {
    readonly file_id: number;
    readonly id: number;
    readonly end?: null | string;
    readonly start?: null | string;
    readonly title?: string;
  };
  readonly parameters: Readonly<Record<string, DatalakesDownloadParameter>>;
  readonly format_version?: number;
  readonly missing_value?: null | number | string;
  readonly time_encoding?: string;
}

/** Body of `GET /data/{dataset_id}/{axis}`. */
export interface DatalakesLatestValue {
  readonly time?: null | string;
  readonly value?: null | number | string;
}

/** A provider value that never turns an absent or unusable reading into zero. */
export type DatalakesValue =
  | { readonly rawValue: number | string; readonly status: 'invalid' }
  | { readonly status: 'available'; readonly value: number }
  | { readonly status: 'missing' };

export type DatalakesValueSeries = DatalakesValue | readonly DatalakesValueSeries[];

/** `current` and `stale` exist only for datasets with a published monitoring window. */
export type DatalakesFreshness = 'current' | 'not-monitored' | 'stale' | 'unknown';

export type DatalakesDataKind = 'model' | 'observation' | 'unknown';

export interface DatalakesTimeSpan {
  readonly end?: string;
  readonly start?: string;
}

export interface DatalakesAttribution {
  readonly datasetUrl: string;
  readonly citation?: string;
  readonly datasource?: string;
  readonly organisation?: DatalakesOrganisation;
  /** Exact published source URL or producing-repository path. */
  readonly sourceReference?: string;
  readonly sourceUrl?: string;
}

export interface DatalakesDatasetSummary {
  /** `restricted` means a download embargo is set and recent data may need provider access. */
  readonly access: 'open' | 'restricted' | 'unknown';
  readonly attribution: DatalakesAttribution;
  readonly dataKind: DatalakesDataKind;
  readonly freshness: DatalakesFreshness;
  readonly id: number;
  readonly live: boolean;
  readonly timeSpan: DatalakesTimeSpan;
  readonly title: string;
  readonly depthRangeMeters?: { readonly max: number; readonly min: number };
  readonly description?: string;
  readonly lake?: DatalakesLake;
  readonly license?: DatalakesLicense;
  readonly maxAgeSeconds?: number;
  readonly position?: { readonly latitude: number; readonly longitude: number };
}

export interface DatalakesDatasetResult {
  readonly dataset: DatalakesDatasetSummary;
  readonly provider: 'datalakes';
  readonly wire: DatalakesDataset;
}

export interface DatalakesVariable {
  readonly axis: string;
  readonly datasetId: number;
  readonly id: number;
  readonly role: 'quality-flag' | 'time' | 'value';
  readonly detail?: string;
  readonly name?: string;
  readonly parameterId?: number;
  /** For quality masks (0 high quality, 1 low quality), the variable they describe. */
  readonly qualifiesVariableId?: number;
  /** Measurement method as far as the provider records it. */
  readonly sensor?: DatalakesSensor;
  readonly sourceName?: string;
  readonly unit?: string;
}

export interface DatalakesVariableResult {
  readonly provider: 'datalakes';
  readonly variable: DatalakesVariable;
  readonly wire: DatalakesDatasetParameter;
}

export interface DatalakesObservationSeries {
  readonly axis: string;
  readonly isTime: boolean;
  readonly values: DatalakesValueSeries;
  readonly name?: string;
  readonly sourceName?: string;
  readonly unit?: string;
  readonly variable?: DatalakesVariable;
}

export interface DatalakesObservationResult {
  readonly dataset: DatalakesDatasetSummary;
  readonly fileId: number;
  readonly freshness: DatalakesFreshness;
  /** Flat, source-aligned rows only; original series and wire data always remain available. */
  readonly projection: DatalakesObservationProjection;
  readonly provider: 'datalakes';
  readonly series: readonly DatalakesObservationSeries[];
  readonly timeSpan: DatalakesTimeSpan;
  readonly wire: DatalakesDownload;
  readonly timeEncoding?: string;
}

export interface DatalakesLatestValueResult {
  readonly dataset: DatalakesDatasetSummary;
  readonly freshness: DatalakesFreshness;
  readonly provider: 'datalakes';
  readonly value: DatalakesValue;
  readonly variable: DatalakesVariable;
  readonly wire: DatalakesLatestValue;
  readonly observedAt?: string;
}

/** One scalar with its provider variable identity, unit, role and exact decoded JSON value. */
export interface DatalakesObservationCell {
  readonly rawValue: null | number | string;
  readonly value: DatalakesValue;
  readonly variable: DatalakesVariable;
}

/** One source array position, never deduplicated by time (profiles may repeat timestamps). */
export interface DatalakesObservationRow extends DatalakesObservationCell {
  /** Published depth coordinates at the same sample index; no inferred depth from titles/ranges. */
  readonly coordinates: readonly DatalakesObservationCell[];
  /** Includes source attribution, licence and measured/modelled/unknown classification. */
  readonly dataset: DatalakesDatasetSummary;
  readonly fileId: number;
  /** Published quality masks at this index, linked to this variable or its time variable. */
  readonly quality: readonly DatalakesObservationCell[];
  readonly sampleIndex: number;
  readonly site: {
    readonly latitude: number;
    readonly longitude: number;
    readonly source: 'dataset';
  };
  readonly time: {
    readonly axis: string;
    readonly encoding: string;
    readonly observedAt: string;
    readonly rawValue: number;
  };
}

export interface DatalakesProjectionIssue {
  readonly reason:
    | 'ambiguous-time-axis'
    | 'conflicting-variable-metadata'
    | 'invalid-time'
    | 'unaligned-dimensions'
    | 'unresolved-site'
    | 'unresolved-variable'
    | 'unsupported-format'
    | 'unsupported-time-encoding';
  readonly axis?: string;
  readonly sampleIndex?: number;
}

/** No model version is inferred: the verified JSON format publishes no model-version field. */
export interface DatalakesObservationProjection {
  readonly issues: readonly DatalakesProjectionIssue[];
  readonly rows: readonly DatalakesObservationRow[];
  readonly status: 'complete' | 'partial' | 'unresolved';
}
