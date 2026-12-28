import type { DataContractValue } from '@ankhorage/contracts/data';

import { isDataContractValue } from './isDataContractValue.js';
import type { EndpointTestFetchResponse, EndpointTestResponseDiagnostic } from './types.js';

export async function createResponseDiagnostic(
  response: EndpointTestFetchResponse,
): Promise<EndpointTestResponseDiagnostic> {
  const bodyText = await readResponseText(response);
  return {
    status: response.status,
    ok: response.status >= 200 && response.status < 300,
    headers: response.headers,
    bodyText,
    parsedBody: parseResponseBody(bodyText),
  };
}

/*** Reads text only from a response that explicitly provides text access. */
function readResponseText(response: EndpointTestFetchResponse): Promise<string> {
  if (response.text === undefined) {
    throw new Error('Endpoint response does not provide a text body accessor.');
  }
  return response.text();
}

function parseResponseBody(bodyText: string): DataContractValue | undefined {
  if (bodyText.trim().length === 0) return undefined;
  try {
    const parsed: unknown = JSON.parse(bodyText);
    return isDataContractValue(parsed) ? parsed : { raw: bodyText };
  } catch {
    return { raw: bodyText };
  }
}
