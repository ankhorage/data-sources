import type { ExternalRestApiDefinition } from '@ankhorage/contracts/data';

/** Published LINDAS Zefix company-discovery input, expressed with FSO identifiers. */
export interface LindasZefixCompanyDiscoveryInput {
  /** Numeric identifier in the published `https://ld.admin.ch/canton/{id}` vocabulary. */
  readonly cantonId: number;
  /** Positive maximum number of companies to return. */
  readonly limit: number;
  /** Numeric identifier in the published `https://ld.admin.ch/municipality/{id}` vocabulary. */
  readonly municipalityId?: number;
  /** Zero-based result offset for SPARQL pagination. Defaults to zero. */
  readonly offset?: number;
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
