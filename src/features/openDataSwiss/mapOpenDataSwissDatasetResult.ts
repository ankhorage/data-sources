import type {
  OpenDataSwissDataset,
  OpenDataSwissLocalizedText,
  OpenDataSwissOrganization,
  OpenDataSwissPublisher,
  OpenDataSwissResource,
  OpenDataSwissTemporal,
  OpenDataSwissText,
} from '../../types/openDataSwiss.js';

/***
 * Map one opendata.swiss catalogue record into a portable, provenance-preserving discovery result.
 *
 * Returns `undefined` without a stable CKAN id. Missing, empty, and invalid values are omitted, so
 * an unknown byte size never reads as zero. Timestamps stay as published, without conversion or a
 * freshness judgement. The result describes a dataset; it contains no measurements.
 */
export function mapOpenDataSwissDatasetResult(
  wire: OpenDataSwissDataset,
): OpenDataSwissDatasetResult | undefined {
  const id = text(wire.id);
  if (id === undefined) return undefined;

  const name = text(wire.name);
  return {
    provider: 'opendata-swiss',
    wire,
    dataset: {
      id,
      ...defined({
        name,
        identifier: text(wire.identifier),
        title: localizedText(wire.title),
        description: localizedText(wire.description),
        publisher: publisher(wire.publisher),
        organization: organization(wire.organization),
        catalogUrl:
          name === undefined
            ? undefined
            : `https://opendata.swiss/en/dataset/${encodeURIComponent(name)}`,
        landingPage: text(wire.url),
        issued: text(wire.issued),
        modified: text(wire.modified),
        catalogModified: text(wire.metadata_modified),
        accrualPeriodicity: text(wire.accrual_periodicity),
        temporalCoverage: temporalCoverage(wire.temporals),
      }),
      distributions: (wire.resources ?? []).map(distribution),
    },
  };
}

/*** Projects one CKAN resource into its distribution facts, including its own terms of use. */
function distribution(resource: OpenDataSwissResource): OpenDataSwissDatasetResultDistribution {
  return defined({
    id: text(resource.id),
    identifier: text(resource.identifier),
    title: localizedText(resource.title),
    accessUrl: text(resource.url),
    downloadUrl: text(resource.download_url),
    format: text(resource.format),
    mediaType: text(resource.media_type),
    license: text(resource.license),
    rights: text(resource.rights),
    issued: text(resource.issued),
    modified: text(resource.modified),
    byteSize: byteSize(resource.byte_size),
  });
}

/*** Keeps the publisher only when it supplies a name or a URL. */
function publisher(
  value: null | OpenDataSwissPublisher | undefined,
): OpenDataSwissPublisher | undefined {
  return nonEmptyObject(defined({ name: localizedText(value?.name), url: text(value?.url) }));
}

/*** Keeps the supplied identifying facts of the owning organization. */
function organization(
  value: null | OpenDataSwissOrganization | undefined,
): OpenDataSwissOrganization | undefined {
  return nonEmptyObject(
    defined({ id: text(value?.id), name: text(value?.name), title: localizedText(value?.title) }),
  );
}

/*** Keeps the published bounds of each temporal coverage entry. */
function temporalCoverage(
  values: null | readonly OpenDataSwissTemporal[] | undefined,
): readonly OpenDataSwissDatasetResultTemporal[] | undefined {
  if (!Array.isArray(values)) return undefined;
  const entries = (values as readonly OpenDataSwissTemporal[])
    .map((value) => defined({ start: text(value.start_date), end: text(value.end_date) }))
    .filter((value) => Object.keys(value).length > 0);
  return entries.length === 0 ? undefined : entries;
}

/*** Drops languages without text and returns `undefined` when no text remains. */
function localizedText(value: null | OpenDataSwissText | undefined): OpenDataSwissText | undefined {
  if (typeof value === 'string') return text(value);
  return nonEmptyObject<OpenDataSwissLocalizedText>(
    defined({
      de: text(value?.de),
      en: text(value?.en),
      fr: text(value?.fr),
      it: text(value?.it),
    }),
  );
}

/*** Treats anything other than a non-blank string as missing. */
function text(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim().length > 0 ? value : undefined;
}

/***
 * Accepts only a positive whole byte count. The catalogue stores zero when no size was supplied, so
 * zero is reported as missing.
 */
function byteSize(value: null | number | string | undefined): number | undefined {
  const size = text(value) === undefined ? value : Number(value);
  return typeof size === 'number' && Number.isSafeInteger(size) && size > 0 ? size : undefined;
}

/*** Removes properties whose value is missing. */
function defined<Value extends object>(value: Value): DefinedProperties<Value> {
  return Object.fromEntries(
    Object.entries(value).filter(([, entry]) => entry !== undefined),
  ) as DefinedProperties<Value>;
}

/*** Returns `undefined` for an object without properties. */
function nonEmptyObject<Value extends object>(value: Value): undefined | Value {
  return Object.keys(value).length === 0 ? undefined : value;
}

type DefinedProperties<Value> = {
  [Key in keyof Value]?: Exclude<Value[Key], undefined>;
};

export interface OpenDataSwissDatasetResult {
  /** Curated catalogue facts used for dataset discovery; all derive from `wire`. */
  readonly dataset: OpenDataSwissDatasetResultDataset;
  readonly provider: 'opendata-swiss';
  /** Exact provider record. */
  readonly wire: OpenDataSwissDataset;
}

export interface OpenDataSwissDatasetResultDataset {
  readonly distributions: readonly OpenDataSwissDatasetResultDistribution[];
  /** Stable CKAN package id. */
  readonly id: string;
  readonly accrualPeriodicity?: string;
  readonly catalogModified?: string;
  /** Catalogue page to cite as provenance. */
  readonly catalogUrl?: string;
  readonly description?: OpenDataSwissText;
  readonly identifier?: string;
  readonly issued?: string;
  readonly landingPage?: string;
  readonly modified?: string;
  readonly name?: string;
  readonly organization?: OpenDataSwissOrganization;
  readonly publisher?: OpenDataSwissPublisher;
  readonly temporalCoverage?: readonly OpenDataSwissDatasetResultTemporal[];
  readonly title?: OpenDataSwissText;
}

export interface OpenDataSwissDatasetResultDistribution {
  readonly accessUrl?: string;
  readonly byteSize?: number;
  readonly downloadUrl?: string;
  readonly format?: string;
  readonly id?: string;
  readonly identifier?: string;
  readonly issued?: string;
  readonly license?: string;
  readonly mediaType?: string;
  readonly modified?: string;
  readonly rights?: string;
  readonly title?: OpenDataSwissText;
}

export interface OpenDataSwissDatasetResultTemporal {
  readonly end?: string;
  readonly start?: string;
}
