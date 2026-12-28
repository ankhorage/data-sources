/** Published Eawag ERIC CKAN metadata and curated provider results. */
export interface EawagEricResource {
  readonly created?: string;
  readonly description?: null | string;
  readonly format?: string;
  readonly id?: string;
  readonly last_modified?: string;
  readonly mimetype?: null | string;
  readonly name?: string;
  readonly size?: null | number;
  readonly url?: string;
}

/** A record returned by Eawag ERIC `package_search` or `package_show`. */
export interface EawagEricDataset {
  readonly citation?: null | string;
  readonly doi?: null | string;
  readonly id?: string;
  readonly license_title?: null | string;
  readonly license_url?: null | string;
  readonly maintainer?: null | string;
  readonly maintainer_email?: null | string;
  readonly metadata_created?: string;
  readonly metadata_modified?: string;
  readonly name?: string;
  readonly notes?: null | string;
  readonly resources?: readonly EawagEricResource[];
  readonly title?: string;
  readonly url?: null | string;
  readonly version?: null | string;
}

export type EawagEricResourceKind =
  | 'field-observation-slice'
  | 'geodata'
  | 'model'
  | 'research-document'
  | 'supporting-document'
  | 'unknown';

export interface EawagEricDatasetResult {
  readonly dataset: {
    readonly id: string;
    readonly landingPage: string;
    readonly resources: readonly EawagEricResourceResult[];
    readonly title: string;
    readonly citation?: string;
    readonly contact?: { readonly email?: string; readonly name?: string };
    readonly description?: string;
    readonly doi?: string;
    readonly license?: { readonly name?: string; readonly url?: string };
    readonly metadataCreated?: string;
    readonly metadataModified?: string;
    readonly sourceUrl?: string;
    readonly version?: string;
  };
  readonly provider: 'eawag-eric';
  readonly wire: EawagEricDataset;
}

export interface EawagEricResourceResult {
  readonly id: string;
  readonly kind: EawagEricResourceKind;
  readonly url: string;
  readonly created?: string;
  readonly format?: string;
  readonly modified?: string;
  readonly name?: string;
  readonly sizeBytes?: number;
}

/** A parameterized, bounded SQLite selection over a locally acquired UWO annual slice. */
export interface UwoFieldObservationSelection {
  readonly parameters: readonly string[];
  readonly sql: string;
}

/** The documented observation projection from the UWO sample query. */
export interface UwoFieldObservation {
  /**
   * The published quality context. The public SQLite access material does not expose an
   * observation-level quality flag; this must not be read as an accepted observation.
   */
  readonly quality: UwoFieldObservationQuality;
  readonly site: string;
  readonly source: { readonly id: string; readonly sensorType: string };
  readonly timestamp: string;
  readonly unit: string;
  readonly value: unknown;
  readonly variable: string;
}

/** Quality information Eawag publishes for the UWO field-observation SQLite slices. */
export interface UwoFieldObservationQuality {
  readonly dataset: {
    readonly assessment: 'basic-quality-checks-reported';
    readonly provenanceUrl: 'https://doi.org/10.5194/essd-18-5187-2026';
    readonly temporalScope: { readonly endsOn: '2021-12-31'; readonly startsOn: '2019-01-01' };
  };
  readonly observationFlag: {
    readonly availability: 'not-exposed-by-published-sqlite-access';
    readonly provenanceUrl: 'https://doi.org/10.5281/zenodo.19071302';
  };
  readonly operatorConfidence: {
    readonly availability: 'not-exposed-by-published-sqlite-access';
    readonly provenanceUrl: 'https://doi.org/10.5194/essd-18-5187-2026-supplement';
    readonly scope: 'metadata-event-in-original-postgresql-datapool';
  };
}
