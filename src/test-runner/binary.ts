import { createDiagnostic, failure } from './result.js';
import type {
  EndpointTestBinaryInput,
  EndpointTestBinaryResponse,
  EndpointTestBinaryResult,
  EndpointTestFetchResponse,
  EndpointTestResult,
} from './types.js';

/*** Creates a byte result without placing raw response data in diagnostics. */
export async function createBinaryEndpointTestResult(
  input: EndpointTestBinaryInput,
  built: Extract<EndpointTestResult, { readonly ok: true }>,
  response: EndpointTestFetchResponse,
): Promise<EndpointTestBinaryResult> {
  const responseMetadata = createBinaryResponseMetadata(response);
  if (!responseMetadata.ok) return createHttpFailure(input, built, responseMetadata);
  if (exceedsBinaryResponseLimit(responseMetadata.headers, input.maxResponseBytes)) {
    return responseLimitFailure(input, built);
  }
  if (response.arrayBuffer === undefined) {
    return failure(built.request, [
      ...built.diagnostics,
      createDiagnostic(
        input,
        'invalid-response',
        'Endpoint response does not provide a binary body accessor.',
      ),
    ]);
  }
  const bytes = new Uint8Array(await response.arrayBuffer(input.maxResponseBytes));
  if (bytes.byteLength > input.maxResponseBytes) return responseLimitFailure(input, built);
  return {
    ok: true,
    request: built.request,
    data: { bytes, response: responseMetadata },
    diagnostics: built.diagnostics,
  };
}

/*** Maps only response metadata needed by binary consumers. */
function createBinaryResponseMetadata(
  response: EndpointTestFetchResponse,
): EndpointTestBinaryResponse {
  return {
    ok: response.status >= 200 && response.status < 300,
    status: response.status,
    headers: response.headers,
  };
}

/*** Preserves the canonical HTTP failure behavior for binary operations. */
function createHttpFailure(
  input: EndpointTestBinaryInput,
  built: Extract<EndpointTestResult, { readonly ok: true }>,
  response: EndpointTestBinaryResponse,
): EndpointTestBinaryResult {
  return failure(
    built.request,
    [
      ...built.diagnostics,
      createDiagnostic(
        input,
        'http-error',
        `Endpoint test request returned HTTP status ${response.status}.`,
      ),
    ],
    response,
  );
}

/*** Creates a diagnostic without retaining an oversized response body. */
function responseLimitFailure(
  input: EndpointTestBinaryInput,
  built: Extract<EndpointTestResult, { readonly ok: true }>,
): EndpointTestBinaryResult {
  return failure(built.request, [
    ...built.diagnostics,
    createDiagnostic(
      input,
      'response-too-large',
      'Endpoint response exceeds the configured byte limit.',
    ),
  ]);
}

/*** Uses declared content length to reject an oversized response before reading it. */
function exceedsBinaryResponseLimit(
  headers: EndpointTestBinaryResponse['headers'],
  maxResponseBytes: number,
): boolean {
  const contentLength = Object.entries(headers ?? {}).find(
    ([name]) => name.toLowerCase() === 'content-length',
  )?.[1];
  const declaredLength = contentLength === undefined ? undefined : Number(contentLength);
  return (
    declaredLength !== undefined &&
    Number.isSafeInteger(declaredLength) &&
    declaredLength > maxResponseBytes
  );
}
