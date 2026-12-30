import type {
  LindasZefixCompanyBinding,
  LindasZefixCompanyResult,
} from '../../types/lindasZefix.js';

import { normalizeZefixUid } from './utils/normalizeZefixUid.js';

/***
 * Map one LINDAS discovery row into a portable, provenance-preserving company result.
 *
 * Rows without a well-formed UID produce no result. Values that LINDAS did not publish are omitted.
 */
export function mapLindasZefixCompanyResult(
  wire: LindasZefixCompanyBinding,
): LindasZefixCompanyResult | undefined {
  const uid = normalizeZefixUid(wire.uid?.value ?? '');
  if (uid === undefined) return undefined;

  const published = Object.entries(wire).flatMap(([field, binding]) =>
    COMPANY_FIELDS.has(field) && binding !== undefined ? [[field, binding.value] as const] : [],
  );

  return { provider: 'lindas-zefix', wire, company: { ...Object.fromEntries(published), uid } };
}

const COMPANY_FIELDS: ReadonlySet<string> = new Set([
  'addressLocality',
  'canton',
  'chid',
  'description',
  'ehraid',
  'legalForm',
  'legalName',
  'municipality',
  'municipalityName',
  'postalCode',
  'streetAddress',
]);
