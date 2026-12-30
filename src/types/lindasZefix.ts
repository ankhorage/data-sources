import type { ExternalRestApiDefinition } from '@ankhorage/contracts/data';

/**
 * Published LINDAS Zefix company-discovery input.
 *
 * At least one of `cantonId`, `text`, or `uid` is required.
 */
export interface LindasZefixCompanyDiscoveryInput {
  /** Positive maximum number of result rows to return, at most 1000. */
  readonly limit: number;
  /** Numeric identifier in the published `https://ld.admin.ch/canton/{id}` vocabulary. */
  readonly cantonId?: number;
  /** Numeric identifier in the published `https://ld.admin.ch/municipality/{id}` vocabulary. */
  readonly municipalityId?: number;
  /** Zero-based result offset for SPARQL pagination, at most 1000000. Defaults to zero. */
  readonly offset?: number;
  /** Case-insensitive substring of the legal name or purpose description, 2 to 100 characters. */
  readonly text?: string;
  /** Exact Swiss UID, with or without separators. */
  readonly uid?: string;
}

/** One row of the LINDAS discovery response in the SPARQL 1.1 JSON results format. */
export type LindasZefixCompanyBinding = Readonly<
  Record<string, undefined | { readonly value: string }>
>;

/** A provenance-preserving company projected from one LINDAS discovery row. */
export interface LindasZefixCompanyResult {
  /** Published facts only; absent values stay absent. */
  readonly company: LindasZefixCompany;
  readonly provider: 'lindas-zefix';
  /** Exact provider row. */
  readonly wire: LindasZefixCompanyBinding;
}

export interface LindasZefixCompany {
  /** Compact `CHE123456789` form. */
  readonly uid: string;
  readonly addressLocality?: string;
  readonly canton?: string;
  readonly chid?: string;
  /** Published company purpose. */
  readonly description?: string;
  readonly ehraid?: string;
  readonly legalForm?: string;
  readonly legalName?: string;
  readonly municipality?: string;
  readonly municipalityName?: string;
  readonly postalCode?: string;
  readonly streetAddress?: string;
}

/**
 * An executable, fixed-shape LINDAS query request for the generic endpoint test executor.
 *
 * `query` is generated from `LindasZefixCompanyDiscoveryInput`; callers receive no arbitrary
 * SPARQL execution input.
 */
export interface LindasZefixCompanyDiscoveryRequest {
  readonly api: ExternalRestApiDefinition;
  readonly endpointId: 'company-discovery';
  readonly operationId: 'company.discover';
  readonly values: { readonly query: string };
}
