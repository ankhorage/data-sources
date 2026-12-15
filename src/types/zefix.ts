/**
 * Zefix PublicREST wire-level DTOs (Swiss Federal Registry of Commerce).
 * Source: https://www.zefix.admin.ch/ZefixPublicREST/v3/api-docs
 * OpenAPI: 3.1.0; official API version: 2.7.2.4.
 * License: OGD open use, attribution required:
 * https://opendata.swiss/en/terms-of-use#terms_by
 *
 * Response properties are optional because the official schemas do not
 * declare them required. Date-format fields remain JSON strings.
 * These upstream data shapes must not be exposed as uncurated gateway DTOs.
 */

/** OpenAPI date-format string (YYYY-MM-DD), not a Date object. */
export type ZefixDate = string;

/** Upstream RestApiErrorResponse.error.type values. */
export type ZefixErrorType =
  | 'INTERNAL_SERVER_ERROR'
  | 'INVALID_QUERY_WORDS'
  | 'INVALID_REQUEST_DATA'
  | 'NOT_FOUND'
  | 'RESULTLIST_TO_LARGE';

/** Exact Zefix status vocabulary, distinct from UI labels. */
export type ZefixCompanyStatus = 'ACTIVE' | 'BEING_CANCELLED' | 'CANCELLED';

/** Upstream schema: ErrorDetails. */
export interface ZefixErrorDetails {
  readonly message?: string;
  readonly type?: ZefixErrorType;
}

/** Upstream schema: RestApiErrorResponse. */
export interface ZefixRestApiErrorResponse {
  readonly error?: ZefixErrorDetails;
}

/** Upstream schema: CompanySearchQuery. The name is the only required field. */
export interface ZefixCompanySearchQuery {
  /** At least 3 characters; supports * as a wildcard. */
  readonly name: string;
  readonly activeOnly?: boolean;
  /** Cannot be combined with registryOfCommerceId or legalSeatId. */
  readonly canton?: string;
  /** Internal legal form identifier (1–999). */
  readonly legalFormId?: number;
  /** Public four-character eCH-0097 legal form code. */
  readonly legalFormUid?: string;
  /** Cannot be combined with registryOfCommerceId or canton. */
  readonly legalSeatId?: number;
  /** Cannot be combined with legalSeatId or canton. */
  readonly registryOfCommerceId?: number;
}

/** Upstream schema: DFIEString (de/fr/it/en translation fields). */
export interface ZefixDFIEString {
  readonly de?: string;
  readonly en?: string;
  readonly fr?: string;
  readonly it?: string;
}

/** Upstream schema: LegalForm. */
export interface ZefixLegalForm {
  readonly id?: number;
  readonly name?: ZefixDFIEString;
  readonly shortName?: ZefixDFIEString;
  readonly uid?: string;
}

/** Upstream schema: CompanyShort. */
export interface ZefixCompanyShort {
  readonly chid?: string;
  readonly deletionDate?: ZefixDate;
  readonly ehraid?: number;
  readonly legalForm?: ZefixLegalForm;
  readonly legalSeat?: string;
  readonly legalSeatId?: number;
  readonly name?: string;
  readonly registryOfCommerceId?: number;
  /** Most recent SOGC publication date, not necessarily incorporation. */
  readonly sogcDate?: ZefixDate;
  readonly status?: ZefixCompanyStatus;
  readonly uid?: string;
}

/** Upstream schema: MutationType. */
export interface ZefixMutationType {
  readonly id?: number;
  readonly key?: string;
}

/** Upstream schema: SogcPublication. */
export interface ZefixSogcPublication {
  readonly message?: string;
  readonly mutationTypes?: readonly ZefixMutationType[];
  readonly registryOfCommerceCanton?: string;
  readonly registryOfCommerceId?: number;
  readonly registryOfCommerceJournalDate?: ZefixDate;
  readonly registryOfCommerceJournalId?: number;
  readonly sogcDate?: ZefixDate;
  readonly sogcId?: number;
}

/** Upstream schema: SogcPublicationAndCompanyShort. */
export interface ZefixSogcPublicationAndCompanyShort {
  readonly companyShort?: ZefixCompanyShort;
  readonly sogcPublication?: ZefixSogcPublication;
}

/** Upstream schema: RegistryOfCommerce. */
export interface ZefixRegistryOfCommerce {
  readonly address1?: string;
  readonly address2?: string;
  readonly address3?: string;
  readonly address4?: string;
  readonly canton?: string;
  readonly homepage?: string;
  readonly registryOfCommerceId?: number;
  /** Excerpt URL pattern for active companies. */
  readonly url2?: string;
  /** Cantonal registry contact address, not company contact information. */
  readonly url3?: string;
  /** Excerpt URL pattern for deleted companies. */
  readonly url4?: string;
  /** Upstream reserved field. */
  readonly url5?: string;
}

/** Upstream schema: Address. */
export interface ZefixAddress {
  readonly addon?: string;
  readonly careOf?: string;
  readonly city?: string;
  readonly houseNumber?: string;
  readonly organisation?: string;
  readonly poBox?: string;
  readonly street?: string;
  readonly swissZipCode?: string;
}

/** Upstream schema: CompanyOldName. */
export interface ZefixCompanyOldName {
  readonly name?: string;
  /** Larger sequence numbers indicate older entries. */
  readonly sequenceNr?: number;
  readonly translation?: readonly string[];
}

/** Upstream schema: CompanyFull, extending CompanyShort. */
export interface ZefixCompanyFull extends ZefixCompanyShort {
  readonly address?: ZefixAddress;
  readonly auditCompanies?: readonly ZefixCompanyShort[];
  readonly branchOffices?: readonly ZefixCompanyShort[];
  readonly canton?: string;
  readonly cantonalExcerptWeb?: string;
  readonly capitalCurrency?: string;
  /** The nominal capital is a string in the Zefix API. */
  readonly capitalNominal?: string;
  readonly furtherHeadOffices?: readonly ZefixCompanyShort[];
  readonly hasTakenOver?: readonly ZefixCompanyShort[];
  readonly headOffices?: readonly ZefixCompanyShort[];
  readonly oldNames?: readonly ZefixCompanyOldName[];
  readonly purpose?: string;
  readonly sogcPub?: readonly ZefixSogcPublication[];
  readonly translation?: readonly string[];
  readonly wasTakenOverBy?: readonly ZefixCompanyShort[];
  readonly zefixDetailWeb?: ZefixDFIEString;
}

/** Upstream schema: BfsCommunity. */
export interface ZefixBfsCommunity {
  readonly bfsId?: number;
  readonly canton?: string;
  readonly name?: string;
  readonly registryOfCommerceId?: number;
}

/** All 14 named schemas from the official Zefix PublicREST specification. */
export interface ZefixSchemas {
  readonly Address: ZefixAddress;
  readonly BfsCommunity: ZefixBfsCommunity;
  readonly CompanyFull: ZefixCompanyFull;
  readonly CompanyOldName: ZefixCompanyOldName;
  readonly CompanySearchQuery: ZefixCompanySearchQuery;
  readonly CompanyShort: ZefixCompanyShort;
  readonly DFIEString: ZefixDFIEString;
  readonly ErrorDetails: ZefixErrorDetails;
  readonly LegalForm: ZefixLegalForm;
  readonly MutationType: ZefixMutationType;
  readonly RegistryOfCommerce: ZefixRegistryOfCommerce;
  readonly RestApiErrorResponse: ZefixRestApiErrorResponse;
  readonly SogcPublication: ZefixSogcPublication;
  readonly SogcPublicationAndCompanyShort: ZefixSogcPublicationAndCompanyShort;
}

/** Every documented operation and its exact successful response payload. */
export interface ZefixOperations {
  readonly 'GET /api/v1/community': {
    readonly response: readonly ZefixBfsCommunity[];
  };
  readonly 'GET /api/v1/company/chid/{id}': {
    readonly path: { readonly id: string };
    readonly response: readonly ZefixCompanyFull[];
  };
  readonly 'GET /api/v1/company/ehraid/{id}': {
    readonly path: { readonly id: number };
    readonly response: ZefixCompanyFull;
  };
  readonly 'GET /api/v1/company/uid/{id}': {
    readonly path: { readonly id: string };
    readonly response: readonly ZefixCompanyFull[];
  };
  readonly 'GET /api/v1/legalForm': {
    readonly response: readonly ZefixLegalForm[];
  };
  readonly 'GET /api/v1/registryOfCommerce': {
    readonly response: readonly ZefixRegistryOfCommerce[];
  };
  readonly 'GET /api/v1/registryOfCommerce/byBfsCommunityId/{id}': {
    readonly path: { readonly id: string };
    readonly response: ZefixRegistryOfCommerce;
  };
  readonly 'GET /api/v1/sogc/bydate/{date}': {
    readonly path: { readonly date: ZefixDate };
    readonly response: readonly ZefixSogcPublicationAndCompanyShort[];
  };
  readonly 'GET /api/v1/sogc/{id}': {
    readonly path: { readonly id: number };
    readonly response: ZefixSogcPublicationAndCompanyShort;
  };
  readonly 'POST /api/v1/company/search': {
    readonly body: ZefixCompanySearchQuery;
    readonly response: readonly ZefixCompanyShort[];
  };
}

/** Supported upstream method+path identifiers. */
export type ZefixOperation = keyof ZefixOperations;

/** Successful response for the selected upstream operation. */
export type ZefixOperationResponse<T extends ZefixOperation> = ZefixOperations[T]['response'];
