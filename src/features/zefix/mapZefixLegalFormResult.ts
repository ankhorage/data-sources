import type { ZefixDFIEString, ZefixLegalForm } from '../../types/zefix.js';

/***
 * Map one Zefix legal-form DTO into a portable, provenance-preserving acquisition result.
 *
 * The provider wire DTO remains available separately. The curated projection requires Zefix's
 * public legal-form UID and retains only labels that the provider supplied.
 */
export function mapZefixLegalFormResult(wire: ZefixLegalForm): undefined | ZefixLegalFormResult {
  if (wire.uid === undefined || wire.uid.length === 0) return undefined;

  return {
    provider: 'zefix',
    wire,
    legalForm: {
      uid: wire.uid,
      ...(wire.id === undefined ? {} : { id: wire.id }),
      ...(wire.name === undefined ? {} : { name: wire.name }),
      ...(wire.shortName === undefined ? {} : { shortName: wire.shortName }),
    },
  };
}

export interface ZefixLegalFormResult {
  /** Curated provider facts used to select Zefix legal-form filters. */
  readonly legalForm: ZefixLegalFormResultLegalForm;
  readonly provider: 'zefix';
  /** Exact provider DTO, never a location for application-owned labels. */
  readonly wire: ZefixLegalForm;
}

export interface ZefixLegalFormResultLegalForm {
  readonly uid: string;
  readonly id?: number;
  readonly name?: ZefixDFIEString;
  readonly shortName?: ZefixDFIEString;
}
