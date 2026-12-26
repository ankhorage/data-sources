/**
 * opendata.swiss CKAN wire-level DTOs for `package_search` and `package_show`.
 * API: https://ckan.opendata.swiss/api/3/action/
 * Catalogue: https://opendata.swiss/
 * Serialization source: https://github.com/opendata-swiss/ckanext-switzerland-ng
 *
 * Only the fields used for dataset discovery are declared. Properties are optional or nullable
 * because catalogue records are harvested from many publishers and may be incomplete.
 */

/** Catalogue text per language. An empty string means that no text exists for that language. */
export interface OpenDataSwissLocalizedText {
  readonly de?: string;
  readonly en?: string;
  readonly fr?: string;
  readonly it?: string;
}

/** Catalogue text, either localized or a legacy plain string. */
export type OpenDataSwissText = OpenDataSwissLocalizedText | string;

/** Publisher of one dataset. */
export interface OpenDataSwissPublisher {
  readonly name?: null | OpenDataSwissText;
  readonly url?: null | string;
}

/** CKAN organization that owns one dataset. */
export interface OpenDataSwissOrganization {
  readonly id?: string;
  readonly name?: string;
  readonly title?: null | OpenDataSwissText;
}

/** Temporal coverage as ISO date strings. An empty `end_date` means no end is published. */
export interface OpenDataSwissTemporal {
  readonly end_date?: null | string;
  readonly start_date?: null | string;
}

/** One dataset distribution (CKAN resource). */
export interface OpenDataSwissResource {
  readonly byte_size?: null | number | string;
  readonly download_url?: null | string;
  readonly format?: null | string;
  readonly id?: string;
  readonly identifier?: null | string;
  readonly issued?: null | string;
  /** Terms-of-use identifier, such as `https://opendata.swiss/terms-of-use#terms_by`. */
  readonly license?: null | string;
  readonly media_type?: null | string;
  readonly modified?: null | string;
  /** Older terms-of-use field that the catalogue accepts in place of `license`. */
  readonly rights?: null | string;
  readonly title?: null | OpenDataSwissText;
  /** DCAT access URL. */
  readonly url?: null | string;
}

/** One catalogue dataset (CKAN package). */
export interface OpenDataSwissDataset {
  readonly accrual_periodicity?: null | string;
  readonly description?: null | OpenDataSwissText;
  readonly id?: string;
  readonly identifier?: null | string;
  readonly issued?: null | string;
  /** CKAN catalogue record change time, distinct from the publisher's `modified`. */
  readonly metadata_modified?: null | string;
  readonly modified?: null | string;
  readonly name?: string;
  readonly organization?: null | OpenDataSwissOrganization;
  readonly publisher?: null | OpenDataSwissPublisher;
  readonly resources?: readonly OpenDataSwissResource[];
  readonly temporals?: null | readonly OpenDataSwissTemporal[];
  readonly title?: null | OpenDataSwissText;
  /** Publisher landing page. */
  readonly url?: null | string;
}

/** CKAN action envelope. `result` is present only when `success` is true. */
export interface OpenDataSwissActionResponse<Result> {
  readonly success: boolean;
  readonly error?: { readonly __type?: string; readonly message?: string };
  readonly result?: Result;
}

/** Response of `package_search`. */
export type OpenDataSwissPackageSearchResponse = OpenDataSwissActionResponse<{
  readonly count: number;
  readonly results: readonly OpenDataSwissDataset[];
}>;

/** Response of `package_show`. */
export type OpenDataSwissPackageShowResponse = OpenDataSwissActionResponse<OpenDataSwissDataset>;
