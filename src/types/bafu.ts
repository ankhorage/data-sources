import type { DataContractValue, ExternalGraphQlApiDefinition } from '@ankhorage/contracts/data';

/** Water level (`W`), discharge (`Q`) and water temperature (`WT`). */
export type BafuParameter = 'Q' | 'W' | 'WT';

/** Aggregated observation tables published by the BAFU GraphQL schema. */
export type BafuAggregation =
  | 'data_1day_max'
  | 'data_1day_mean'
  | 'data_1day_min'
  | 'data_1hour_mean'
  | 'data_1month_max'
  | 'data_1month_mean'
  | 'data_1month_min'
  | 'data_1year_max'
  | 'data_1year_mean'
  | 'data_1year_min'
  | 'data_10min_mean';

export interface BafuStationMetadataInput {
  /** Four-digit station numbers; omit to list every station. */
  readonly stationNos?: readonly string[];
}

export interface BafuHistoricalObservationsInput {
  readonly aggregation: BafuAggregation;
  /** Inclusive UTC start, `YYYY-MM-DDTHH:MM:SSZ`. */
  readonly from: string;
  readonly stationNo: string;
  /** Exclusive UTC end, `YYYY-MM-DDTHH:MM:SSZ`. */
  readonly to: string;
  readonly parameters?: readonly BafuParameter[];
}

export type BafuLiveObservationsInput = Omit<BafuHistoricalObservationsInput, 'aggregation'>;

export interface BafuRequest {
  readonly api: ExternalGraphQlApiDefinition;
  readonly endpointId: 'graphql';
  readonly operationId: string;
  readonly values: { readonly variables: Readonly<Record<string, DataContractValue>> };
}

export interface BafuSource {
  readonly author: string;
  readonly licence: string;
  readonly provider: 'bafu';
  readonly title: string;
  readonly url: string;
}

export interface BafuStation {
  readonly stationNo: string;
  readonly adminLevel?: string;
  readonly adminName?: string;
  readonly catchmentName?: string;
  readonly coverageFrom?: string;
  readonly coverageTo?: string;
  readonly elevation?: number;
  readonly latitude?: number;
  readonly localX?: number;
  readonly localY?: number;
  readonly longitude?: number;
  readonly name?: string;
  readonly riverName?: string;
  readonly siteName?: string;
  /** Provider value, for example `Aufgebaut` or `Aufgehoben`. */
  readonly status?: string;
}

export interface BafuUnit {
  readonly symbol: string;
  readonly name?: string;
}

export interface BafuObservation {
  readonly parameter: BafuParameter;
  readonly stationNo: string;
  /** Provider timestamp: interval start for aggregates, measurement time for live values. */
  readonly timestamp: string;
  readonly validationStatus: 'final' | 'provisional' | 'unknown' | 'validated';
  /** `null` unless `valueState` is `measured`; absent data is never reported as zero. */
  readonly value: null | number;
  readonly valueState: 'invalid' | 'measured' | 'missing';
  /** Parsed JSON value, never an original JSON numeric token; omitted for an absent field. */
  readonly rawValue?: {
    readonly representation: 'parsed-json';
    readonly value: DataContractValue;
  };
  /** Source coordinates, not a provider-assigned record ID or revision identifier. */
  readonly sourceIdentity?: {
    readonly parameterName: BafuParameter;
    readonly stationNo: string;
    readonly table: 'data_live' | BafuAggregation;
    readonly timestamp: string;
  };
  /** Unit exactly as published; omitted when the provider supplied none. */
  readonly unit?: BafuUnit;
}

export interface BafuLiveObservation extends BafuObservation {
  readonly stale: boolean;
}

export interface BafuStationsResult {
  readonly source: BafuSource;
  readonly stations: readonly BafuStation[];
}

export interface BafuObservationsResult<TObservation extends BafuObservation = BafuObservation> {
  /** Requested parameters without any measured value in the response. */
  readonly missingParameters: readonly BafuParameter[];
  readonly observations: readonly TObservation[];
  readonly source: BafuSource;
}
