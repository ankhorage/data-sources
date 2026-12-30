import type {
  LindasZefixCompanyDiscoveryInput,
  LindasZefixCompanyDiscoveryRequest,
} from '../../types/lindasZefix.js';

import { createLindasZefixOpenDataApi } from './createLindasZefixOpenDataApi.js';
import { normalizeZefixUid } from './utils/normalizeZefixUid.js';

/***
 * Creates a bounded LINDAS Zefix company-discovery request from a canton, legal-name text, or UID.
 *
 * At least one of `cantonId`, `text`, or `uid` is required; supplied criteria are combined.
 * Text matches a case-insensitive substring of the published legal name or purpose description. The query is read-only,
 * has a fixed shape, and never accepts arbitrary SPARQL.
 */
export function createLindasZefixCompanyDiscoveryRequest(
  input: LindasZefixCompanyDiscoveryInput,
): LindasZefixCompanyDiscoveryRequest {
  const limit = boundedInteger(positiveInteger(input.limit, 'limit'), MAX_LIMIT, 'limit');
  const offset =
    input.offset === undefined
      ? 0
      : boundedInteger(nonNegativeInteger(input.offset, 'offset'), MAX_OFFSET, 'offset');

  return {
    api: createLindasZefixOpenDataApi(),
    endpointId: 'company-discovery',
    operationId: 'company.discover',
    values: { query: discoveryQuery(discoveryCriteria(input), limit, offset) },
  };
}

const MAX_LIMIT = 1000;
const MAX_OFFSET = 1_000_000;
const MIN_TEXT_LENGTH = 2;
const MAX_TEXT_LENGTH = 100;

/*** Validates the supplied criteria and renders each as one predefined SPARQL constraint. */
function discoveryCriteria(input: LindasZefixCompanyDiscoveryInput): DiscoveryCriteria {
  const { cantonId, municipalityId, text, uid } = input;
  if (cantonId === undefined && text === undefined && uid === undefined) {
    throw new TypeError('One of cantonId, text, or uid is required.');
  }
  if (cantonId === undefined && municipalityId !== undefined) {
    throw new TypeError('municipalityId requires cantonId.');
  }

  return {
    before: [
      ...(cantonId === undefined
        ? []
        : [
            `VALUES ?canton { <https://ld.admin.ch/canton/${positiveInteger(cantonId, 'cantonId')}> }`,
          ]),
      ...(municipalityId === undefined
        ? []
        : [
            `VALUES ?municipality { <https://ld.admin.ch/municipality/${positiveInteger(municipalityId, 'municipalityId')}> }`,
          ]),
      ...(uid === undefined ? [] : [uidPattern(uid)]),
    ],
    after: text === undefined ? [] : [textFilter(text)],
  };
}

/*** Constrains companies to one exact canonical UID. */
function uidPattern(value: string): string {
  const uid = normalizeZefixUid(value);
  if (uid === undefined) throw new TypeError('uid must be a Swiss UID such as CHE-123.456.789.');

  return `?company schema:identifier ?requestedUid.
  ?requestedUid schema:name "CompanyUID"; schema:value "${uid}".`;
}

/***
 * Constrains legal names or purpose descriptions to a case-insensitive substring.
 *
 * Backslashes and control characters are rejected so that no input can form a SPARQL escape
 * sequence; the only remaining string-literal delimiter, the double quote, is escaped.
 */
function textFilter(value: string): string {
  const text = value.trim();
  if (text.length < MIN_TEXT_LENGTH || text.length > MAX_TEXT_LENGTH || /[\\\p{Cc}]/u.test(text)) {
    throw new TypeError(
      `text must be ${MIN_TEXT_LENGTH} to ${MAX_TEXT_LENGTH} characters without backslashes or control characters.`,
    );
  }

  const literal = `LCASE("${text.replaceAll('"', '\\"')}")`;
  return `FILTER(CONTAINS(LCASE(STR(?legalName)), ${literal}) || CONTAINS(LCASE(COALESCE(STR(?description), "")), ${literal}))`;
}

/*** Builds the fixed-shape SPARQL query used by LINDAS Zefix company discovery. */
function discoveryQuery(criteria: DiscoveryCriteria, limit: number, offset: number): string {
  return `PREFIX schema: <http://schema.org/>
PREFIX zefix: <https://schema.ld.admin.ch/>

SELECT ?company ?uid ?chid ?ehraid ?legalName ?description ?legalForm ?municipality ?municipalityName ?canton ?streetAddress ?postalCode ?addressLocality
WHERE {
  ${criteria.before.join('\n  ')}
  ?company a zefix:ZefixOrganisation;
    schema:legalName ?legalName;
    zefix:municipality ?municipality.
  ?municipality schema:containedInPlace ?canton;
    schema:name ?municipalityName.
  OPTIONAL { ?company schema:description ?description. }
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
  ${criteria.after.join('\n  ')}
}
ORDER BY ?company ?uid ?chid ?ehraid ?legalName ?description ?legalForm ?municipality ?municipalityName ?streetAddress ?postalCode ?addressLocality
LIMIT ${limit}
OFFSET ${offset}`;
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

/*** Rejects values above the documented discovery bound. */
function boundedInteger(value: number, maximum: number, name: string): number {
  if (value > maximum) throw new TypeError(`${name} must not exceed ${maximum}.`);
  return value;
}

interface DiscoveryCriteria {
  readonly after: readonly string[];
  readonly before: readonly string[];
}
