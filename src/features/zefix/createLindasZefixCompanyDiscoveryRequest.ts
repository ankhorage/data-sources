import type {
  LindasZefixCompanyDiscoveryInput,
  LindasZefixCompanyDiscoveryRequest,
} from '../../types/lindasZefix.js';

import { createLindasZefixOpenDataApi } from './createLindasZefixOpenDataApi.js';

/***
 * Creates a bounded LINDAS Zefix company-discovery request for one canton and, optionally, municipality.
 *
 * LINDAS publishes canton and municipality resources by numeric FSO identifier. The generated query
 * selects only published Zefix identifiers and master data, remains read-only, and intentionally has
 * no company-name predicate or arbitrary-SPARQL input.
 */
export function createLindasZefixCompanyDiscoveryRequest(
  input: LindasZefixCompanyDiscoveryInput,
): LindasZefixCompanyDiscoveryRequest {
  const cantonId = positiveInteger(input.cantonId, 'cantonId');
  const municipalityId =
    input.municipalityId === undefined
      ? undefined
      : positiveInteger(input.municipalityId, 'municipalityId');
  const limit = positiveInteger(input.limit, 'limit');
  const offset = input.offset === undefined ? 0 : nonNegativeInteger(input.offset, 'offset');

  return {
    api: createLindasZefixOpenDataApi(),
    endpointId: 'company-discovery',
    operationId: 'company.discover',
    values: { query: discoveryQuery(cantonId, municipalityId, limit, offset) },
  };
}

/*** Builds the fixed-shape SPARQL query used by LINDAS Zefix company discovery. */
function discoveryQuery(
  cantonId: number,
  municipalityId: number | undefined,
  limit: number,
  offset: number,
): string {
  return `PREFIX schema: <http://schema.org/>
PREFIX zefix: <https://schema.ld.admin.ch/>

SELECT ?company ?uid ?chid ?ehraid ?legalName ?legalForm ?municipality ?municipalityName ?canton ?streetAddress ?postalCode ?addressLocality
WHERE {
  VALUES ?canton { <https://ld.admin.ch/canton/${cantonId}> }
  ${municipalityValues(municipalityId)}
  ?company a zefix:ZefixOrganisation;
    schema:legalName ?legalName;
    zefix:municipality ?municipality.
  ?municipality schema:containedInPlace ?canton;
    schema:name ?municipalityName.
  OPTIONAL { ?company schema:additionalType ?legalForm. }
  OPTIONAL {
    ?company schema:identifier ?uidIdentifier.
    ?uidIdentifier schema:name "CompanyUID"; schema:value ?uid.
  }
  OPTIONAL {
    ?company schema:identifier ?chidIdentifier.
    ?chidIdentifier schema:name "CompanyCHID"; schema:value ?chid.
  }
  OPTIONAL {
    ?company schema:identifier ?ehraidIdentifier.
    ?ehraidIdentifier schema:name "CompanyEHRAID"; schema:value ?ehraid.
  }
  OPTIONAL {
    ?company schema:address ?address.
    OPTIONAL { ?address schema:streetAddress ?streetAddress. }
    OPTIONAL { ?address schema:postalCode ?postalCode. }
    OPTIONAL { ?address schema:addressLocality ?addressLocality. }
  }
}
ORDER BY ?company
LIMIT ${limit}
OFFSET ${offset}`;
}

/*** Adds the optional published municipality resource constraint. */
function municipalityValues(municipalityId: number | undefined): string {
  return municipalityId === undefined
    ? ''
    : `VALUES ?municipality { <https://ld.admin.ch/municipality/${municipalityId}> }`;
}

/*** Rejects values that cannot safely form a published positive numeric resource identifier. */
function positiveInteger(value: number, name: string): number {
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new TypeError(`${name} must be a positive safe integer.`);
  }
  return value;
}

/*** Rejects values that cannot safely form a non-negative SPARQL result offset. */
function nonNegativeInteger(value: number, name: string): number {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new TypeError(`${name} must be a non-negative safe integer.`);
  }
  return value;
}
