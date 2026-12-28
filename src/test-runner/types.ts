import type {
  ApiDefinition,
  CredentialRef,
  DataContractValue,
  DataSourceDiagnostic,
  EndpointId,
  OperationId,
} from '@ankhorage/contracts/data';

export type EndpointTestInputValues = Readonly<Record<string, DataContractValue>>;
export type EndpointTestHeaders = Readonly<Record<string, string>>;

export interface EndpointTestCredential {
  readonly headers?: EndpointTestHeaders;
  readonly query?: EndpointTestInputValues;
}

export type EndpointTestCredentialResolver = (
  credential: CredentialRef,
) => EndpointTestCredential | Promise<EndpointTestCredential | undefined> | undefined;

export interface EndpointTestFetchInit {
  readonly headers: EndpointTestHeaders;
  readonly method: string;
  readonly body?: string;
}

export interface EndpointTestFetchResponse {
  readonly status: number;
  readonly headers?: EndpointTestHeaders;
  arrayBuffer?(maxBytes: number): Promise<ArrayBuffer>;
  text?(): Promise<string>;
}

export type EndpointTestFetch = (
  url: string,
  init: EndpointTestFetchInit,
) => Promise<EndpointTestFetchResponse>;

export interface EndpointTestInputBase {
  readonly api: ApiDefinition;
  readonly endpointId: EndpointId;
  readonly operationId: OperationId;
  readonly credentialResolver?: EndpointTestCredentialResolver;
  readonly dryRun?: boolean;
  readonly fetch?: EndpointTestFetch;
  readonly values?: EndpointTestInputValues;
}

export interface EndpointTestInput extends EndpointTestInputBase {
  readonly responseType?: 'text';
}

export interface EndpointTestBinaryInput extends EndpointTestInputBase {
  readonly maxResponseBytes: number;
  readonly responseType: 'binary';
}

export interface EndpointTestRequestDiagnostic {
  readonly apiId: string;
  readonly dryRun: boolean;
  readonly endpointId: EndpointId;
  readonly headers: EndpointTestHeaders;
  readonly method: string;
  readonly operationId: OperationId;
  readonly url: string;
  readonly body?: string;
}

export interface EndpointTestResponseDiagnostic {
  readonly ok: boolean;
  readonly status: number;
  readonly bodyText?: string;
  readonly headers?: EndpointTestHeaders;
  readonly parsedBody?: DataContractValue;
}

export interface EndpointTestBinaryResponse {
  readonly ok: boolean;
  readonly status: number;
  readonly headers?: EndpointTestHeaders;
}

export interface EndpointTestBinaryData {
  readonly bytes: Uint8Array;
  readonly response: EndpointTestBinaryResponse;
}

export interface EndpointTestFailure {
  readonly diagnostics: readonly DataSourceDiagnostic[];
  readonly ok: false;
  readonly request?: EndpointTestRequestDiagnostic;
  readonly response?: EndpointTestBinaryResponse | EndpointTestResponseDiagnostic;
}

export type EndpointTestResult =
  | EndpointTestFailure
  | {
      readonly diagnostics: readonly DataSourceDiagnostic[];
      readonly ok: true;
      readonly request: EndpointTestRequestDiagnostic;
      readonly data?: DataContractValue;
      readonly response?: EndpointTestResponseDiagnostic;
    };

export type EndpointTestBinaryResult =
  | EndpointTestFailure
  | {
      readonly diagnostics: readonly DataSourceDiagnostic[];
      readonly ok: true;
      readonly request: EndpointTestRequestDiagnostic;
      readonly data?: EndpointTestBinaryData;
    };
