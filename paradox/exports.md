# Public API

## BafuAggregation

Kind: `unknown`
Module: `src/types/bafu.ts`
Source: `src/types/bafu.ts:7:1`

## BafuHistoricalObservationsInput

Kind: `type`
Module: `src/types/bafu.ts`
Source: `src/types/bafu.ts:25:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| aggregation | property | `BafuAggregation` | yes |  |
| from | property | `string` | yes |  |
| parameters | property | `readonly BafuParameter[] \| undefined` | no |  |
| stationNo | property | `string` | yes |  |
| to | property | `string` | yes |  |

## BafuLiveObservation

Kind: `type`
Module: `src/types/bafu.ts`
Source: `src/types/bafu.ts:101:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| parameter | property | `BafuParameter` | yes |  |
| rawValue | property | `{ readonly representation: "parsed-json"; readonly value: DataContractValue; } \| undefined` | no |  |
| sourceIdentity | property | `{ readonly parameterName: BafuParameter; readonly stationNo: string; readonly table: "data_live" \| BafuAggregation; readonly timestamp: string; } \| undefined` | no |  |
| stale | property | `boolean` | yes |  |
| stationNo | property | `string` | yes |  |
| timestamp | property | `string` | yes |  |
| unit | property | `BafuUnit \| undefined` | no |  |
| validationStatus | property | `"unknown" \| "final" \| "provisional" \| "validated"` | yes |  |
| value | property | `number \| null` | yes |  |
| valueState | property | `"invalid" \| "measured" \| "missing"` | yes |  |

## BafuLiveObservationsInput

Kind: `unknown`
Module: `src/types/bafu.ts`
Source: `src/types/bafu.ts:35:1`

## BafuNawaTrendAttribution

Kind: `type`
Module: `src/types/bafuNawaTrend.ts`
Source: `src/types/bafuNawaTrend.ts:112:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| author | property | `string` | yes |  |
| license | property | `string` | yes |  |
| termsUrl | property | `string` | yes |  |
| title | property | `string` | yes |  |
| url | property | `string` | yes |  |

## BafuNawaTrendCsvInput

Kind: `unknown`
Module: `src/types/bafuNawaTrend.ts`
Source: `src/types/bafuNawaTrend.ts:103:1`

## BafuNawaTrendDataInput

Kind: `type`
Module: `src/types/bafuNawaTrend.ts`
Source: `src/types/bafuNawaTrend.ts:67:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| from | property | `string` | yes |  |
| laboratories | property | `readonly string[] \| undefined` | no |  |
| parameterIds | property | `readonly string[] \| undefined` | no |  |
| samplingTypes | property | `readonly string[] \| undefined` | no |  |
| stationIds | property | `readonly string[] \| undefined` | no |  |
| to | property | `string` | yes |  |
| windowDays | property | `number \| undefined` | no |  |

## BafuNawaTrendDataset

Kind: `unknown`
Module: `src/types/bafuNawaTrend.ts`
Source: `src/types/bafuNawaTrend.ts:64:1`

## BafuNawaTrendMeasurement

Kind: `type`
Module: `src/types/bafuNawaTrend.ts`
Source: `src/types/bafuNawaTrend.ts:4:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| determinationLimit | property | `string \| null` | yes |  |
| deviceMethod | property | `string \| null` | yes |  |
| laboratory | property | `string \| null` | yes |  |
| measuredParameter | property | `string \| null` | yes |  |
| measuredValue | property | `string \| null` | yes |  |
| measuredValueRemark | property | `string \| null` | yes |  |
| measurementUncertainty | property | `string \| null` | yes |  |
| measurementUncertaintyAbsoluteRelative | property | `string \| null` | yes |  |
| naquaSamplingDate | property | `string \| null` | yes |  |
| naquaSamplingTime | property | `string \| null` | yes |  |
| nawaDetectionLimit | property | `string \| null` | yes |  |
| nawaSamplingDurationHours | property | `string \| null` | yes |  |
| nawaSamplingEndTs | property | `string \| null` | yes |  |
| nawaSamplingStartTs | property | `string \| null` | yes |  |
| samplingLocation | property | `string \| null` | yes |  |
| samplingType | property | `string \| null` | yes |  |
| stationId | property | `string \| null` | yes |  |
| stationName | property | `string \| null` | yes |  |
| surveyFieldLab | property | `string \| null` | yes |  |
| unit | property | `string \| null` | yes |  |

## BafuNawaTrendMeasurementResult

Kind: `type`
Module: `src/types/bafuNawaTrend.ts`
Source: `src/types/bafuNawaTrend.ts:130:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| attribution | property | `BafuNawaTrendAttribution` | yes |  |
| provider | property | `"bafu-nawa-trend"` | yes |  |
| value | property | `BafuNawaTrendValue` | yes |  |
| wire | property | `BafuNawaTrendMeasurement` | yes |  |

## BafuNawaTrendParameter

Kind: `type`
Module: `src/types/bafuNawaTrend.ts`
Source: `src/types/bafuNawaTrend.ts:46:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| casI | property | `string \| null` | yes |  |
| casIi | property | `string \| null` | yes |  |
| frenchDesignation | property | `string \| null` | yes |  |
| germanDesignation | property | `string \| null` | yes |  |
| inchikey | property | `string \| null` | yes |  |
| molarMassGMol | property | `string \| null` | yes |  |
| parameterGroup | property | `string \| null` | yes |  |
| parameterId | property | `string \| null` | yes |  |

## BafuNawaTrendParametersInput

Kind: `type`
Module: `src/types/bafuNawaTrend.ts`
Source: `src/types/bafuNawaTrend.ts:85:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| parameterGroups | property | `readonly string[] \| undefined` | no |  |
| parameterIds | property | `readonly string[] \| undefined` | no |  |

## BafuNawaTrendRequest

Kind: `type`
Module: `src/types/bafuNawaTrend.ts`
Source: `src/types/bafuNawaTrend.ts:90:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| api | property | `ExternalGraphQlApiDefinition` | yes |  |
| endpointId | property | `"graphql"` | yes |  |
| operationId | property | `"measurements.list" \| "parameters.list" \| "stations.list"` | yes |  |
| values | property | `{ readonly variables: { readonly where?: Readonly<Record<string, Readonly<Record<string, readonly string[] \| string>>>>; }; }` | yes |  |

## BafuNawaTrendResponse

Kind: `unknown`
Module: `src/types/bafuNawaTrend.ts`
Source: `src/types/bafuNawaTrend.ts:107:1`

## BafuNawaTrendRows

Kind: `type`
Module: `src/types/bafuNawaTrend.ts`
Source: `src/types/bafuNawaTrend.ts:58:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| data | property | `BafuNawaTrendMeasurement` | yes |  |
| parameters | property | `BafuNawaTrendParameter` | yes |  |
| stations | property | `BafuNawaTrendStation` | yes |  |

## BafuNawaTrendStation

Kind: `type`
Module: `src/types/bafuNawaTrend.ts`
Source: `src/types/bafuNawaTrend.ts:34:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| canton | property | `string \| null` | yes |  |
| id | property | `string \| null` | yes |  |
| name | property | `string \| null` | yes |  |
| predecessor | property | `string \| null` | yes |  |
| successor | property | `string \| null` | yes |  |
| waterBodyName | property | `string \| null` | yes |  |
| xCoordinateLv95 | property | `string \| null` | yes |  |
| yCoordinateLv95 | property | `string \| null` | yes |  |

## BafuNawaTrendStationsInput

Kind: `type`
Module: `src/types/bafuNawaTrend.ts`
Source: `src/types/bafuNawaTrend.ts:80:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cantons | property | `readonly string[] \| undefined` | no |  |
| stationIds | property | `readonly string[] \| undefined` | no |  |

## BafuNawaTrendValue

Kind: `unknown`
Module: `src/types/bafuNawaTrend.ts`
Source: `src/types/bafuNawaTrend.ts:125:1`

## BafuObservation

Kind: `type`
Module: `src/types/bafu.ts`
Source: `src/types/bafu.ts:76:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| parameter | property | `BafuParameter` | yes |  |
| rawValue | property | `{ readonly representation: "parsed-json"; readonly value: DataContractValue; } \| undefined` | no |  |
| sourceIdentity | property | `{ readonly parameterName: BafuParameter; readonly stationNo: string; readonly table: "data_live" \| BafuAggregation; readonly timestamp: string; } \| undefined` | no |  |
| stationNo | property | `string` | yes |  |
| timestamp | property | `string` | yes |  |
| unit | property | `BafuUnit \| undefined` | no |  |
| validationStatus | property | `"unknown" \| "final" \| "provisional" \| "validated"` | yes |  |
| value | property | `number \| null` | yes |  |
| valueState | property | `"invalid" \| "measured" \| "missing"` | yes |  |

## BafuObservationsResult

Kind: `type`
Module: `src/types/bafu.ts`
Source: `src/types/bafu.ts:110:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| missingParameters | property | `readonly BafuParameter[]` | yes |  |
| observations | property | `readonly TObservation[]` | yes |  |
| source | property | `BafuSource` | yes |  |

## BafuParameter

Kind: `unknown`
Module: `src/types/bafu.ts`
Source: `src/types/bafu.ts:4:1`

## BafuRequest

Kind: `type`
Module: `src/types/bafu.ts`
Source: `src/types/bafu.ts:37:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| api | property | `ExternalGraphQlApiDefinition` | yes |  |
| endpointId | property | `"graphql"` | yes |  |
| operationId | property | `string` | yes |  |
| values | property | `{ readonly variables: Readonly<Record<string, DataContractValue>>; }` | yes |  |

## BafuSource

Kind: `type`
Module: `src/types/bafu.ts`
Source: `src/types/bafu.ts:44:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| author | property | `string` | yes |  |
| licence | property | `string` | yes |  |
| provider | property | `"bafu"` | yes |  |
| title | property | `string` | yes |  |
| url | property | `string` | yes |  |

## BafuStation

Kind: `type`
Module: `src/types/bafu.ts`
Source: `src/types/bafu.ts:52:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| adminLevel | property | `string \| undefined` | no |  |
| adminName | property | `string \| undefined` | no |  |
| catchmentName | property | `string \| undefined` | no |  |
| coverageFrom | property | `string \| undefined` | no |  |
| coverageTo | property | `string \| undefined` | no |  |
| elevation | property | `number \| undefined` | no |  |
| latitude | property | `number \| undefined` | no |  |
| localX | property | `number \| undefined` | no |  |
| localY | property | `number \| undefined` | no |  |
| longitude | property | `number \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| riverName | property | `string \| undefined` | no |  |
| siteName | property | `string \| undefined` | no |  |
| stationNo | property | `string` | yes |  |
| status | property | `string \| undefined` | no |  |

## BafuStationMetadataInput

Kind: `type`
Module: `src/types/bafu.ts`
Source: `src/types/bafu.ts:20:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| stationNos | property | `readonly string[] \| undefined` | no |  |

## BafuStationsResult

Kind: `type`
Module: `src/types/bafu.ts`
Source: `src/types/bafu.ts:105:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| source | property | `BafuSource` | yes |  |
| stations | property | `readonly BafuStation[]` | yes |  |

## BafuUnit

Kind: `type`
Module: `src/types/bafu.ts`
Source: `src/types/bafu.ts:71:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| name | property | `string \| undefined` | no |  |
| symbol | property | `string` | yes |  |

## buildEndpointTestRequest

Kind: `function`
Module: `src/test-runner/index.ts`
Source: `src/test-runner/index.ts:81:1`

### Signatures

- `(input: EndpointTestBinaryInput | EndpointTestInput) => Promise<EndpointTestResult>`
  - input: `EndpointTestBinaryInput | EndpointTestInput`
  - returns: `Promise<EndpointTestResult>`

## createBafuHistoricalObservationsRequest

Kind: `function`
Module: `src/features/bafu/createBafuHistoricalObservationsRequest.ts`
Source: `src/features/bafu/createBafuHistoricalObservationsRequest.ts:13:1`

Creates a bounded historical time-series request for one station and aggregation.

The window is half-open (`from` inclusive, `to` exclusive) and limited so the response stays
below the provider row cap. Split longer periods into consecutive windows.

### Signatures

- `(input: BafuHistoricalObservationsInput) => BafuRequest`
  - input: `BafuHistoricalObservationsInput`
  - returns: `BafuRequest`

## createBafuHydrologyApi

Kind: `function`
Module: `src/features/bafu/createBafuHydrologyApi.ts`
Source: `src/features/bafu/createBafuHydrologyApi.ts:12:1`

Creates the public, read-only, credential-free BAFU hydrological observations data source.

### Signatures

- `() => ExternalGraphQlApiDefinition`
  - returns: `ExternalGraphQlApiDefinition`

## createBafuLiveObservationsRequest

Kind: `function`
Module: `src/features/bafu/createBafuLiveObservationsRequest.ts`
Source: `src/features/bafu/createBafuLiveObservationsRequest.ts:13:1`

Creates a request for provisional live observations of one station within at most 12 hours.

Units are looked up in the 10-minute series from one day before the window, because that series
trails the live feed.

### Signatures

- `(input: BafuLiveObservationsInput) => BafuRequest`
  - input: `BafuLiveObservationsInput`
  - returns: `BafuRequest`

## createBafuNawaTrendApi

Kind: `function`
Module: `src/features/nawaTrend/createBafuNawaTrendApi.ts`
Source: `src/features/nawaTrend/createBafuNawaTrendApi.ts:20:1`

Creates the public, read-only GraphQL descriptor for the BAFU NAWA Trend water-quality datasets:
measurements, station register and parameter register. No credential is required.

The documents send no `limit`, so the provider rejects a result above 10,000 rows. An explicit
`limit` would silently cut the result instead.

### Signatures

- `() => ExternalGraphQlApiDefinition`
  - returns: `ExternalGraphQlApiDefinition`

## createBafuNawaTrendCsvUrl

Kind: `function`
Module: `src/features/nawaTrend/createBafuNawaTrendCsvUrl.ts`
Source: `src/features/nawaTrend/createBafuNawaTrendCsvUrl.ts:12:1`

Creates the URL of an official prepared CSV file, the alternative to GraphQL for bulk retrieval.

`version` is a published folder such as `v2026-12-07`; the descriptor's `csvListingUrl` metadata
lists them. A data file holds the samples whose sampling ended in `year`, in Swiss time. CSV column
names are English snake case and therefore differ from the GraphQL field names.

### Signatures

- `(input: BafuNawaTrendCsvInput) => string`
  - input: `BafuNawaTrendCsvInput`
  - returns: `string`

## createBafuNawaTrendDataRequests

Kind: `function`
Module: `src/features/nawaTrend/createBafuNawaTrendDataRequests.ts`
Source: `src/features/nawaTrend/createBafuNawaTrendDataRequests.ts:13:1`

Creates consecutive, bounded measurement requests covering sampling end timestamps in
`[from, to)`. Run them sequentially with the generic endpoint executor and concatenate the rows.

The provider rejects a window with more than 10,000 rows; reduce `windowDays` or narrow the
selection then. Filtering uses the sampling end because grab samples have no start timestamp.

### Signatures

- `(input: BafuNawaTrendDataInput) => readonly BafuNawaTrendRequest[]`
  - input: `BafuNawaTrendDataInput`
  - returns: `readonly BafuNawaTrendRequest[]`

## createBafuNawaTrendParametersRequest

Kind: `function`
Module: `src/features/nawaTrend/createBafuNawaTrendParametersRequest.ts`
Source: `src/features/nawaTrend/createBafuNawaTrendParametersRequest.ts:10:1`

Creates a parameter register request, optionally selected by parameter ID or group.

### Signatures

- `(input?: BafuNawaTrendParametersInput) => BafuNawaTrendRequest`
  - input: `BafuNawaTrendParametersInput` (optional)
  - returns: `BafuNawaTrendRequest`

## createBafuNawaTrendStationsRequest

Kind: `function`
Module: `src/features/nawaTrend/createBafuNawaTrendStationsRequest.ts`
Source: `src/features/nawaTrend/createBafuNawaTrendStationsRequest.ts:10:1`

Creates a station register request, optionally selected by station ID or canton code.

### Signatures

- `(input?: BafuNawaTrendStationsInput) => BafuNawaTrendRequest`
  - input: `BafuNawaTrendStationsInput` (optional)
  - returns: `BafuNawaTrendRequest`

## createBafuStationMetadataRequest

Kind: `function`
Module: `src/features/bafu/createBafuStationMetadataRequest.ts`
Source: `src/features/bafu/createBafuStationMetadataRequest.ts:7:1`

Creates a station-metadata request for all or selected stations.

### Signatures

- `(input?: BafuStationMetadataInput) => BafuRequest`
  - input: `BafuStationMetadataInput` (optional)
  - returns: `BafuRequest`

## createDatalakesApi

Kind: `function`
Module: `src/features/datalakes/createDatalakesApi.ts`
Source: `src/features/datalakes/createDatalakesApi.ts:17:1`

Create the portable, read-only Eawag Datalakes descriptor for dataset discovery and downloads.

Public datasets need no credential. Embargoed downloads require a provider password or API key
and are deliberately not described here. Licenses and citations apply per dataset.

The published documentation names the file-list filter `dataset_id`, but the service ignores it
and returns every file; the descriptor uses the `datasets_id` filter that the service and the
official Datalakes web application apply.

### Signatures

- `() => ExternalRestApiDefinition`
  - returns: `ExternalRestApiDefinition`

## createEawagEricApi

Kind: `function`
Module: `src/features/eawagEric/createEawagEricApi.ts`
Source: `src/features/eawagEric/createEawagEricApi.ts:6:1`

Create the read-only Eawag ERIC CKAN descriptor for published resource discovery.

### Signatures

- `() => ExternalRestApiDefinition`
  - returns: `ExternalRestApiDefinition`

## createFlowApiOperationOwner

Kind: `function`
Module: `src/flow/index.ts`
Source: `src/flow/index.ts:44:1`

Projects one server-resolved API operation into a credential-free Flow capability descriptor.

The projection retains only typed public declarations. It never copies unclassified metadata,
URLs, credentials, defaults, headers, cookies, or executable values.

Security tests: `index.test.ts#never persists or diagnoses unclassified source identities`

### Signatures

- `(options: FlowApiOperationOwnerOptions) => FlowApiOperationOwner`
  - options: `FlowApiOperationOwnerOptions`
  - returns: `FlowApiOperationOwner`

## createGeoAdminRestApi

Kind: `function`
Module: `src/features/geodata/createGeoAdminRestApi.ts`
Source: `src/features/geodata/createGeoAdminRestApi.ts:11:1`

Create the public, read-only geo.admin.ch REST descriptor for feature discovery and layer metadata.

Feature operations default to GeoJSON in EPSG:4326. The provider limits these services to
interactive use: one query at a time, never a sweep over bounding boxes to export a layer.

### Signatures

- `() => ExternalRestApiDefinition`
  - returns: `ExternalRestApiDefinition`

## createGeoAdminWmsApi

Kind: `function`
Module: `src/features/geodata/createGeoAdminWmsApi.ts`
Source: `src/features/geodata/createGeoAdminWmsApi.ts:12:1`

Create the public, read-only geo.admin.ch WMS descriptor for layer discovery and map images.

WMS output is visual map context, never measurement data. Responses are XML or binary images, so
a host loads a `map.get` image from the built request URL instead of reading it as a data payload.
In WMS 1.3.0 the `EPSG:4326` bounding box uses latitude-longitude axis order.

### Signatures

- `() => ExternalRestApiDefinition`
  - returns: `ExternalRestApiDefinition`

## createGraphQlApi

Kind: `function`
Module: `src/graphql/index.ts`
Source: `src/graphql/index.ts:66:1`

### Signatures

- `(definition: GraphQlApiDefinition) => DataSourceDiagnosticResult<ExternalGraphQlApiDefinition>`
  - definition: `GraphQlApiDefinition`
  - returns: `DataSourceDiagnosticResult<ExternalGraphQlApiDefinition>`

## createGraphQlIntrospectionRequest

Kind: `function`
Module: `src/graphql/index.ts`
Source: `src/graphql/index.ts:59:1`

### Signatures

- `() => GraphQlIntrospectionRequest`
  - returns: `GraphQlIntrospectionRequest`

## createLindasZefixCompanyDiscoveryRequest

Kind: `function`
Module: `src/features/zefix/createLindasZefixCompanyDiscoveryRequest.ts`
Source: `src/features/zefix/createLindasZefixCompanyDiscoveryRequest.ts:16:1`

Creates a bounded LINDAS Zefix company-discovery request from a canton, legal-name text, or UID.

At least one of `cantonId`, `text`, or `uid` is required; supplied criteria are combined.
Text matches a case-insensitive substring of the published legal name or purpose description. The query is read-only,
has a fixed shape, and never accepts arbitrary SPARQL.

### Signatures

- `(input: LindasZefixCompanyDiscoveryInput) => LindasZefixCompanyDiscoveryRequest`
  - input: `LindasZefixCompanyDiscoveryInput`
  - returns: `LindasZefixCompanyDiscoveryRequest`

## createLindasZefixOpenDataApi

Kind: `function`
Module: `src/features/zefix/createLindasZefixOpenDataApi.ts`
Source: `src/features/zefix/createLindasZefixOpenDataApi.ts:6:1`

Creates the public, read-only LINDAS descriptor for predefined Zefix discovery queries.

### Signatures

- `() => ExternalRestApiDefinition`
  - returns: `ExternalRestApiDefinition`

## createManualRestApi

Kind: `function`
Module: `src/rest/index.ts`
Source: `src/rest/index.ts:121:1`

### Signatures

- `(definition: ManualRestApiDefinition) => DataSourceDiagnosticResult<ExternalRestApiDefinition>`
  - definition: `ManualRestApiDefinition`
  - returns: `DataSourceDiagnosticResult<ExternalRestApiDefinition>`

## createMeteoSwissSmnFileRequest

Kind: `function`
Module: `src/features/meteoswiss/createMeteoSwissSmnFileRequest.ts`
Source: `src/features/meteoswiss/createMeteoSwissSmnFileRequest.ts:18:1`

Create the request that retrieves one discovered SwissMetNet CSV asset through the existing
endpoint executor. The response text is available as `response.bodyText`.

MeteoSwiss encodes CSV files as Windows-1252, so the injected fetch must decode the body with
that encoding to preserve units and station metadata.

Only SwissMetNet CSV assets are accepted: the executor reads text and cannot retrieve binary
radar HDF5 files without corrupting them.

### Signatures

- `(asset: MeteoSwissAsset) => { readonly api: ExternalRestApiDefinition; readonly endpointId: string; readonly operationId: string; }`
  - asset: `MeteoSwissAsset`
  - returns: `{ readonly api: ExternalRestApiDefinition; readonly endpointId: string; readonly operationId: string; }`

## createMeteoSwissStacApi

Kind: `function`
Module: `src/features/meteoswiss/createMeteoSwissStacApi.ts`
Source: `src/features/meteoswiss/createMeteoSwissStacApi.ts:18:1`

Create the portable, credential-free MeteoSwiss STAC descriptor for SwissMetNet station and
radar precipitation asset discovery.

Every operation accepts an optional `if-none-match` value. The existing executor reports the
resulting `304 Not Modified` as an `http-error` diagnostic with response status 304.

### Signatures

- `() => ExternalRestApiDefinition`
  - returns: `ExternalRestApiDefinition`

## createOpenApiDiscoveryCandidates

Kind: `function`
Module: `src/discovery/index.ts`
Source: `src/discovery/index.ts:114:1`

Creates the ordered, deduplicated URLs probed during OpenAPI discovery.

### Signatures

- `(rawUrl: string, conventionalPaths?: readonly string[]) => readonly string[]`
  - conventionalPaths: `readonly string[]` (optional)
  - rawUrl: `string`
  - returns: `readonly string[]`

## createOpenDataSwissCkanApi

Kind: `function`
Module: `src/features/openDataSwiss/createOpenDataSwissCkanApi.ts`
Source: `src/features/openDataSwiss/createOpenDataSwissCkanApi.ts:11:1`

Create the public, read-only CKAN descriptor for opendata.swiss dataset discovery.

The descriptor exposes only the CKAN `package_search` and `package_show` actions. Both are
anonymous reads, so no credential reference is attached and no metadata write action exists.

### Signatures

- `() => ExternalRestApiDefinition`
  - returns: `ExternalRestApiDefinition`

## createUwoFieldObservationSelection

Kind: `function`
Module: `src/features/eawagEric/createUwoFieldObservationSelection.ts`
Source: `src/features/eawagEric/createUwoFieldObservationSelection.ts:4:1`

Build the documented, parameterized and bounded UWO SQLite observation selection for one site and time interval.

### Signatures

- `(input: { readonly end: string; readonly limit: number; readonly site: string; readonly start: string; }) => UwoFieldObservationSelection | undefined`
  - input: `{ readonly end: string; readonly limit: number; readonly site: string; readonly start: string; }`
  - returns: `UwoFieldObservationSelection | undefined`

## createZefixPublicRestApi

Kind: `function`
Module: `src/features/zefix/createZefixPublicRestApi.ts`
Source: `src/features/zefix/createZefixPublicRestApi.ts:12:1`

Create the portable Zefix PublicREST descriptor for company search, UID lookup, and legal forms.

The descriptor holds only the Basic credential reference. A trusted host must resolve that
reference before the existing endpoint executor sends a request; credentials never belong in
this API definition or in a client bundle.

### Signatures

- `() => ExternalRestApiDefinition`
  - returns: `ExternalRestApiDefinition`

## createZurichHydrometricStationsApi

Kind: `function`
Module: `src/features/geodata/createZurichHydrometricStationsApi.ts`
Source: `src/features/geodata/createZurichHydrometricStationsApi.ts:12:1`

Create the public, read-only descriptor for Canton of Zurich hydrometric station metadata.

The WFS layer publishes where and what is measured, not measurements. GeoJSON requests default to
EPSG:4326, which the service answers as longitude-latitude (CRS84). CSV keeps the native LV95
geometry.

### Signatures

- `() => ExternalRestApiDefinition`
  - returns: `ExternalRestApiDefinition`

## DATA_SOURCES_PACKAGE_NAME

Kind: `value`
Module: `src/packageInfo.ts`
Source: `src/packageInfo.ts:8:14`

## DatalakesAttribution

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:151:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| citation | property | `string \| undefined` | no |  |
| datasetUrl | property | `string` | yes |  |
| datasource | property | `string \| undefined` | no |  |
| organisation | property | `DatalakesOrganisation \| undefined` | no |  |
| sourceReference | property | `string \| undefined` | no |  |
| sourceUrl | property | `string \| undefined` | no |  |

## DatalakesDataKind

Kind: `unknown`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:144:1`

## DatalakesDataset

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:11:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| citation | property | `string \| null \| undefined` | no |  |
| datasource | property | `string \| undefined` | no |  |
| datasourcelink | property | `string \| null \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| embargo | property | `number \| null \| undefined` | no |  |
| id | property | `number \| undefined` | no |  |
| lakes_id | property | `number \| null \| undefined` | no |  |
| latitude | property | `string \| null \| undefined` | no |  |
| licenses_id | property | `number \| null \| undefined` | no |  |
| liveconnect | property | `string \| null \| undefined` | no |  |
| longitude | property | `string \| null \| undefined` | no |  |
| maxdatetime | property | `string \| null \| undefined` | no |  |
| maxdepth | property | `string \| null \| undefined` | no |  |
| mindatetime | property | `string \| null \| undefined` | no |  |
| mindepth | property | `string \| null \| undefined` | no |  |
| monitor | property | `number \| null \| undefined` | no |  |
| organisations_id | property | `number \| null \| undefined` | no |  |
| origin | property | `string \| undefined` | no |  |
| title | property | `string \| undefined` | no |  |

## DatalakesDatasetParameter

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:41:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| axis | property | `string \| undefined` | no |  |
| datasets_id | property | `number \| undefined` | no |  |
| detail | property | `string \| null \| undefined` | no |  |
| id | property | `number \| undefined` | no |  |
| link | property | `number \| null \| undefined` | no |  |
| parameters_id | property | `number \| undefined` | no |  |
| parseparameter | property | `string \| undefined` | no |  |
| sensors_id | property | `number \| null \| undefined` | no |  |
| unit | property | `string \| null \| undefined` | no |  |

## DatalakesDatasetResult

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:179:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dataset | property | `DatalakesDatasetSummary` | yes |  |
| provider | property | `"datalakes"` | yes |  |
| wire | property | `DatalakesDataset` | yes |  |

## DatalakesDatasetSummary

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:161:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| access | property | `"unknown" \| "open" \| "restricted"` | yes |  |
| attribution | property | `DatalakesAttribution` | yes |  |
| dataKind | property | `DatalakesDataKind` | yes |  |
| depthRangeMeters | property | `{ readonly max: number; readonly min: number; } \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| freshness | property | `DatalakesFreshness` | yes |  |
| id | property | `number` | yes |  |
| lake | property | `DatalakesLake \| undefined` | no |  |
| license | property | `DatalakesLicense \| undefined` | no |  |
| live | property | `boolean` | yes |  |
| maxAgeSeconds | property | `number \| undefined` | no |  |
| position | property | `{ readonly latitude: number; readonly longitude: number; } \| undefined` | no |  |
| timeSpan | property | `DatalakesTimeSpan` | yes |  |
| title | property | `string` | yes |  |

## DatalakesDownload

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:112:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| data | property | `Readonly<Record<string, DatalakesWireValue>>` | yes |  |
| dataset | property | `{ readonly file_id: number; readonly id: number; readonly end?: null \| string; readonly start?: null \| string; readonly title?: string; }` | yes |  |
| format_version | property | `number \| undefined` | no |  |
| missing_value | property | `string \| number \| null \| undefined` | no |  |
| parameters | property | `Readonly<Record<string, DatalakesDownloadParameter>>` | yes |  |
| time_encoding | property | `string \| undefined` | no |  |

## DatalakesDownloadParameter

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:103:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| null \| undefined` | no |  |
| is_time | property | `boolean \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| netcdf_name | property | `string \| undefined` | no |  |
| unit | property | `string \| null \| undefined` | no |  |

## DatalakesFile

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:55:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| datasets_id | property | `number \| undefined` | no |  |
| filelineage | property | `number \| null \| undefined` | no |  |
| filelink | property | `string \| undefined` | no |  |
| filetype | property | `string \| undefined` | no |  |
| id | property | `number \| undefined` | no |  |
| latitude | property | `string \| null \| undefined` | no |  |
| longitude | property | `string \| null \| undefined` | no |  |
| maxdatetime | property | `string \| null \| undefined` | no |  |
| maxdepth | property | `string \| null \| undefined` | no |  |
| mindatetime | property | `string \| null \| undefined` | no |  |
| mindepth | property | `string \| null \| undefined` | no |  |

## DatalakesFreshness

Kind: `unknown`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:142:1`

## DatalakesLake

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:76:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `number \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |

## DatalakesLatestValue

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:128:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| time | property | `string \| null \| undefined` | no |  |
| value | property | `string \| number \| null \| undefined` | no |  |

## DatalakesLatestValueResult

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:230:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dataset | property | `DatalakesDatasetSummary` | yes |  |
| freshness | property | `DatalakesFreshness` | yes |  |
| observedAt | property | `string \| undefined` | no |  |
| provider | property | `"datalakes"` | yes |  |
| value | property | `DatalakesValue` | yes |  |
| variable | property | `DatalakesVariable` | yes |  |
| wire | property | `DatalakesLatestValue` | yes |  |

## DatalakesLicense

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:70:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `number \| undefined` | no |  |
| link | property | `string \| null \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |

## DatalakesObservationCell

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:241:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| rawValue | property | `string \| number \| null` | yes |  |
| value | property | `DatalakesValue` | yes |  |
| variable | property | `DatalakesVariable` | yes |  |

## DatalakesObservationProjection

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:285:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| issues | property | `readonly DatalakesProjectionIssue[]` | yes |  |
| rows | property | `readonly DatalakesObservationRow[]` | yes |  |
| status | property | `"complete" \| "partial" \| "unresolved"` | yes |  |

## DatalakesObservationResult

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:217:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dataset | property | `DatalakesDatasetSummary` | yes |  |
| fileId | property | `number` | yes |  |
| freshness | property | `DatalakesFreshness` | yes |  |
| projection | property | `DatalakesObservationProjection` | yes |  |
| provider | property | `"datalakes"` | yes |  |
| series | property | `readonly DatalakesObservationSeries[]` | yes |  |
| timeEncoding | property | `string \| undefined` | no |  |
| timeSpan | property | `DatalakesTimeSpan` | yes |  |
| wire | property | `DatalakesDownload` | yes |  |

## DatalakesObservationRow

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:248:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| coordinates | property | `readonly DatalakesObservationCell[]` | yes |  |
| dataset | property | `DatalakesDatasetSummary` | yes |  |
| fileId | property | `number` | yes |  |
| quality | property | `readonly DatalakesObservationCell[]` | yes |  |
| rawValue | property | `string \| number \| null` | yes |  |
| sampleIndex | property | `number` | yes |  |
| site | property | `{ readonly latitude: number; readonly longitude: number; readonly source: "dataset"; }` | yes |  |
| time | property | `{ readonly axis: string; readonly encoding: string; readonly observedAt: string; readonly rawValue: number; }` | yes |  |
| value | property | `DatalakesValue` | yes |  |
| variable | property | `DatalakesVariable` | yes |  |

## DatalakesObservationSeries

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:207:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| axis | property | `string` | yes |  |
| isTime | property | `boolean` | yes |  |
| name | property | `string \| undefined` | no |  |
| sourceName | property | `string \| undefined` | no |  |
| unit | property | `string \| undefined` | no |  |
| values | property | `DatalakesValueSeries` | yes |  |
| variable | property | `DatalakesVariable \| undefined` | no |  |

## DatalakesOrganisation

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:81:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `number \| undefined` | no |  |
| link | property | `string \| null \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |

## DatalakesParameter

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:87:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cfname | property | `string \| null \| undefined` | no |  |
| id | property | `number \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |

## DatalakesProjectionIssue

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:270:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| axis | property | `string \| undefined` | no |  |
| reason | property | `"ambiguous-time-axis" \| "conflicting-variable-metadata" \| "invalid-time" \| "unaligned-dimensions" \| "unresolved-site" \| "unresolved-variable" \| "unsupported-format" \| "unsupported-time-encoding"` | yes |  |
| sampleIndex | property | `number \| undefined` | no |  |

## DatalakesSensor

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:93:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accuracy | property | `string \| null \| undefined` | no |  |
| id | property | `number \| undefined` | no |  |
| manufacturer | property | `string \| null \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |

## DatalakesTimeSpan

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:146:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| end | property | `string \| undefined` | no |  |
| start | property | `string \| undefined` | no |  |

## DatalakesValue

Kind: `unknown`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:134:1`

## DatalakesValueSeries

Kind: `unknown`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:139:1`

## DatalakesVariable

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:185:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| axis | property | `string` | yes |  |
| datasetId | property | `number` | yes |  |
| detail | property | `string \| undefined` | no |  |
| id | property | `number` | yes |  |
| name | property | `string \| undefined` | no |  |
| parameterId | property | `number \| undefined` | no |  |
| qualifiesVariableId | property | `number \| undefined` | no |  |
| role | property | `"quality-flag" \| "time" \| "value"` | yes |  |
| sensor | property | `DatalakesSensor \| undefined` | no |  |
| sourceName | property | `string \| undefined` | no |  |
| unit | property | `string \| undefined` | no |  |

## DatalakesVariableResult

Kind: `type`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:201:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| provider | property | `"datalakes"` | yes |  |
| variable | property | `DatalakesVariable` | yes |  |
| wire | property | `DatalakesDatasetParameter` | yes |  |

## DatalakesWireValue

Kind: `unknown`
Module: `src/types/datalakes.ts`
Source: `src/types/datalakes.ts:101:1`

## DataSourcesPackageInfo

Kind: `type`
Module: `src/packageInfo.ts`
Source: `src/packageInfo.ts:20:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| packageName | property | `"@ankhorage/data-sources"` | yes |  |
| supportedApiOrigins | property | `readonly ["external"]` | yes |  |
| supportedApiProtocols | property | `readonly ["graphql", "rest"]` | yes |  |
| supportedKinds | property | `readonly ["database"]` | yes |  |

## decodeMeteoSwissRadarAsync

Kind: `function`
Module: `src/features/meteoswiss/decodeMeteoSwissRadarAsync.ts`
Source: `src/features/meteoswiss/decodeMeteoSwissRadarAsync.ts:30:1`

Decode caller-supplied ODIM HDF5 bytes for one MeteoSwiss PRECIP or CombiPrecip product.

The decoder uses HDF5 metadata, rather than the file name, for product, scale, time, and
no-data semantics. Selections are bounded matrix cells or WGS84 locations in the published grid.

### Signatures

- `(input: MeteoSwissRadarDecodeInput) => Promise<MeteoSwissRadarDecodeResult>`
  - input: `MeteoSwissRadarDecodeInput`
  - returns: `Promise<MeteoSwissRadarDecodeResult>`

## DEFAULT_OPENAPI_DISCOVERY_PATHS

Kind: `value`
Module: `src/discovery/index.ts`
Source: `src/discovery/index.ts:26:14`

## discoverOpenApi

Kind: `function`
Module: `src/discovery/index.ts`
Source: `src/discovery/index.ts:124:1`

Discovers and imports an OpenAPI document while preserving the requested service boundary.

### Signatures

- `(input: DiscoverOpenApiInput) => Promise<DiscoverOpenApiResult>`
  - input: `DiscoverOpenApiInput`
  - returns: `Promise<DiscoverOpenApiResult>`

## DiscoverOpenApiInput

Kind: `type`
Module: `src/discovery/index.ts`
Source: `src/discovery/index.ts:63:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| baseUrl | property | `string \| undefined` | no |  |
| conventionalPaths | property | `readonly string[] \| undefined` | no |  |
| credential | property | `CredentialRef \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| fetch | property | `ExternalApiFetch` | yes |  |
| id | property | `string` | yes |  |
| metadata | property | `import("@ankhorage/contracts/dist/serializable.js").SerializableValue \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| url | property | `string` | yes |  |

## DiscoverOpenApiResult

Kind: `unknown`
Module: `src/discovery/index.ts`
Source: `src/discovery/index.ts:75:1`

## EawagEricDataset

Kind: `type`
Module: `src/types/eawagEric.ts`
Source: `src/types/eawagEric.ts:15:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| citation | property | `string \| null \| undefined` | no |  |
| doi | property | `string \| null \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| license_title | property | `string \| null \| undefined` | no |  |
| license_url | property | `string \| null \| undefined` | no |  |
| maintainer | property | `string \| null \| undefined` | no |  |
| maintainer_email | property | `string \| null \| undefined` | no |  |
| metadata_created | property | `string \| undefined` | no |  |
| metadata_modified | property | `string \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| notes | property | `string \| null \| undefined` | no |  |
| resources | property | `readonly EawagEricResource[] \| undefined` | no |  |
| title | property | `string \| undefined` | no |  |
| url | property | `string \| null \| undefined` | no |  |
| version | property | `string \| null \| undefined` | no |  |

## EawagEricDatasetResult

Kind: `type`
Module: `src/types/eawagEric.ts`
Source: `src/types/eawagEric.ts:41:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dataset | property | `{ readonly id: string; readonly landingPage: string; readonly resources: readonly EawagEricResourceResult[]; readonly title: string; readonly citation?: string; readonly contact?: { readonly email?: string; readonly name?: string; }; readonly description?: string; readonly doi?: string; readonly license?: { readonly name?: string; readonly url?: string; }; readonly metadataCreated?: string; readonly metadataModified?: string; readonly sourceUrl?: string; readonly version?: string; }` | yes |  |
| provider | property | `"eawag-eric"` | yes |  |
| wire | property | `EawagEricDataset` | yes |  |

## EawagEricResource

Kind: `type`
Module: `src/types/eawagEric.ts`
Source: `src/types/eawagEric.ts:2:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| created | property | `string \| undefined` | no |  |
| description | property | `string \| null \| undefined` | no |  |
| format | property | `string \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| last_modified | property | `string \| undefined` | no |  |
| mimetype | property | `string \| null \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| size | property | `number \| null \| undefined` | no |  |
| url | property | `string \| undefined` | no |  |

## EawagEricResourceKind

Kind: `unknown`
Module: `src/types/eawagEric.ts`
Source: `src/types/eawagEric.ts:33:1`

## EawagEricResourceResult

Kind: `type`
Module: `src/types/eawagEric.ts`
Source: `src/types/eawagEric.ts:61:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| created | property | `string \| undefined` | no |  |
| format | property | `string \| undefined` | no |  |
| id | property | `string` | yes |  |
| kind | property | `EawagEricResourceKind` | yes |  |
| modified | property | `string \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| sizeBytes | property | `number \| undefined` | no |  |
| url | property | `string` | yes |  |

## EndpointTestBinaryData

Kind: `type`
Module: `src/test-runner/types.ts`
Source: `src/test-runner/types.ts:84:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bytes | property | `Uint8Array<ArrayBufferLike>` | yes |  |
| response | property | `EndpointTestBinaryResponse` | yes |  |

## EndpointTestBinaryInput

Kind: `type`
Module: `src/test-runner/types.ts`
Source: `src/test-runner/types.ts:54:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| api | property | `ApiDefinition` | yes |  |
| credentialResolver | property | `EndpointTestCredentialResolver \| undefined` | no |  |
| dryRun | property | `boolean \| undefined` | no |  |
| endpointId | property | `string` | yes |  |
| fetch | property | `EndpointTestFetch \| undefined` | no |  |
| maxResponseBytes | property | `number` | yes |  |
| operationId | property | `string` | yes |  |
| responseType | property | `"binary"` | yes |  |
| values | property | `Readonly<Record<string, import("@ankhorage/contracts/dist/serializable").SerializableValue>> \| undefined` | no |  |

## EndpointTestBinaryResponse

Kind: `type`
Module: `src/test-runner/types.ts`
Source: `src/test-runner/types.ts:78:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| headers | property | `Readonly<Record<string, string>> \| undefined` | no |  |
| ok | property | `boolean` | yes |  |
| status | property | `number` | yes |  |

## EndpointTestBinaryResult

Kind: `unknown`
Module: `src/test-runner/types.ts`
Source: `src/test-runner/types.ts:106:1`

## EndpointTestCredential

Kind: `type`
Module: `src/test-runner/types.ts`
Source: `src/test-runner/types.ts:13:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| headers | property | `Readonly<Record<string, string>> \| undefined` | no |  |
| query | property | `Readonly<Record<string, import("@ankhorage/contracts/dist/serializable").SerializableValue>> \| undefined` | no |  |

## EndpointTestCredentialResolver

Kind: `unknown`
Module: `src/test-runner/types.ts`
Source: `src/test-runner/types.ts:18:1`

## EndpointTestFailure

Kind: `type`
Module: `src/test-runner/types.ts`
Source: `src/test-runner/types.ts:89:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| diagnostics | property | `readonly DataSourceDiagnostic[]` | yes |  |
| ok | property | `false` | yes |  |
| request | property | `EndpointTestRequestDiagnostic \| undefined` | no |  |
| response | property | `EndpointTestResponseDiagnostic \| EndpointTestBinaryResponse \| undefined` | no |  |

## EndpointTestFetch

Kind: `unknown`
Module: `src/test-runner/types.ts`
Source: `src/test-runner/types.ts:35:1`

## EndpointTestFetchInit

Kind: `type`
Module: `src/test-runner/types.ts`
Source: `src/test-runner/types.ts:22:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| body | property | `string \| undefined` | no |  |
| headers | property | `Readonly<Record<string, string>>` | yes |  |
| method | property | `string` | yes |  |

## EndpointTestFetchResponse

Kind: `type`
Module: `src/test-runner/types.ts`
Source: `src/test-runner/types.ts:28:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| arrayBuffer | method | `((maxBytes: number) => Promise<ArrayBuffer>) \| undefined` | no |  |
| headers | property | `Readonly<Record<string, string>> \| undefined` | no |  |
| status | property | `number` | yes |  |
| text | method | `(() => Promise<string>) \| undefined` | no |  |

## EndpointTestHeaders

Kind: `unknown`
Module: `src/test-runner/types.ts`
Source: `src/test-runner/types.ts:11:1`

## EndpointTestInput

Kind: `type`
Module: `src/test-runner/types.ts`
Source: `src/test-runner/types.ts:50:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| api | property | `ApiDefinition` | yes |  |
| credentialResolver | property | `EndpointTestCredentialResolver \| undefined` | no |  |
| dryRun | property | `boolean \| undefined` | no |  |
| endpointId | property | `string` | yes |  |
| fetch | property | `EndpointTestFetch \| undefined` | no |  |
| operationId | property | `string` | yes |  |
| responseType | property | `"text" \| undefined` | no |  |
| values | property | `Readonly<Record<string, import("@ankhorage/contracts/dist/serializable").SerializableValue>> \| undefined` | no |  |

## EndpointTestInputBase

Kind: `type`
Module: `src/test-runner/types.ts`
Source: `src/test-runner/types.ts:40:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| api | property | `ApiDefinition` | yes |  |
| credentialResolver | property | `EndpointTestCredentialResolver \| undefined` | no |  |
| dryRun | property | `boolean \| undefined` | no |  |
| endpointId | property | `string` | yes |  |
| fetch | property | `EndpointTestFetch \| undefined` | no |  |
| operationId | property | `string` | yes |  |
| values | property | `Readonly<Record<string, import("@ankhorage/contracts/dist/serializable").SerializableValue>> \| undefined` | no |  |

## EndpointTestInputValues

Kind: `unknown`
Module: `src/test-runner/types.ts`
Source: `src/test-runner/types.ts:10:1`

## EndpointTestRequestDiagnostic

Kind: `type`
Module: `src/test-runner/types.ts`
Source: `src/test-runner/types.ts:59:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| apiId | property | `string` | yes |  |
| body | property | `string \| undefined` | no |  |
| dryRun | property | `boolean` | yes |  |
| endpointId | property | `string` | yes |  |
| headers | property | `Readonly<Record<string, string>>` | yes |  |
| method | property | `string` | yes |  |
| operationId | property | `string` | yes |  |
| url | property | `string` | yes |  |

## EndpointTestResponseDiagnostic

Kind: `type`
Module: `src/test-runner/types.ts`
Source: `src/test-runner/types.ts:70:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bodyText | property | `string \| undefined` | no |  |
| headers | property | `Readonly<Record<string, string>> \| undefined` | no |  |
| ok | property | `boolean` | yes |  |
| parsedBody | property | `import("@ankhorage/contracts/dist/serializable").SerializableValue \| undefined` | no |  |
| status | property | `number` | yes |  |

## EndpointTestResult

Kind: `unknown`
Module: `src/test-runner/types.ts`
Source: `src/test-runner/types.ts:96:1`

## ExternalApiFetch

Kind: `unknown`
Module: `src/discovery/index.ts`
Source: `src/discovery/index.ts:44:1`

## ExternalApiFetchInit

Kind: `type`
Module: `src/discovery/index.ts`
Source: `src/discovery/index.ts:33:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| body | property | `string \| undefined` | no |  |
| headers | property | `Readonly<Record<string, string>>` | yes |  |
| method | property | `"GET" \| "POST"` | yes |  |

## ExternalApiFetchResponse

Kind: `type`
Module: `src/discovery/index.ts`
Source: `src/discovery/index.ts:39:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| status | property | `number` | yes |  |
| text | method | `() => Promise<string>` | yes |  |

## extractRestPathParams

Kind: `function`
Module: `src/rest/index.ts`
Source: `src/rest/index.ts:68:1`

### Signatures

- `(path: string) => readonly string[]`
  - path: `string`
  - returns: `readonly string[]`

## FlowApiOperationAuthRequirement

Kind: `type`
Module: `src/flow/types.ts`
Source: `src/flow/types.ts:124:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `"apiKey" \| "basic" \| "bearer" \| "oauth2" \| undefined` | no |  |
| required | property | `boolean` | yes |  |

## FlowApiOperationBindings

Kind: `type`
Module: `src/flow/types.ts`
Source: `src/flow/types.ts:55:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| body | property | `import("@ankhorage/contracts/dist/serializable").SerializableValue \| undefined` | no |  |
| parameters | property | `Readonly<Record<string, import("@ankhorage/contracts/dist/serializable").SerializableValue>> \| undefined` | no |  |

## FlowApiOperationDescriptor

Kind: `type`
Module: `src/flow/types.ts`
Source: `src/flow/types.ts:12:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| auth | property | `FlowApiOperationAuthRequirement` | yes |  |
| capability | property | `FlowProviderCapabilityRef` | yes |  |
| endpoint | property | `FlowApiOperationEndpoint` | yes |  |
| errors | property | `readonly FlowApiOperationErrorCategory[]` | yes |  |
| id | property | `string` | yes |  |
| input | property | `FlowApiOperationInput` | yes |  |
| intent | property | `DataOperationIntent` | yes |  |
| method | property | `FlowApiOperationMethod \| undefined` | no |  |
| pagination | property | `FlowApiOperationPagination \| undefined` | no |  |
| protocol | property | `"graphql" \| "http"` | yes |  |
| rateLimit | property | `FlowApiOperationRateLimit` | yes |  |
| result | property | `FlowApiOperationResult` | yes |  |
| source | property | `FlowApiOperationSource` | yes |  |

## FlowApiOperationEndpoint

Kind: `type`
Module: `src/flow/types.ts`
Source: `src/flow/types.ts:34:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `"graphql" \| "http"` | yes |  |

## FlowApiOperationErrorCategory

Kind: `unknown`
Module: `src/flow/types.ts`
Source: `src/flow/types.ts:115:1`

## FlowApiOperationInput

Kind: `type`
Module: `src/flow/types.ts`
Source: `src/flow/types.ts:39:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| body | property | `{ readonly schema?: DataSchema; } \| undefined` | no |  |
| parameters | property | `readonly FlowApiOperationParameter[]` | yes |  |

## FlowApiOperationMethod

Kind: `unknown`
Module: `src/flow/types.ts`
Source: `src/flow/types.ts:95:1`

## FlowApiOperationOwner

Kind: `type`
Module: `src/flow/types.ts`
Source: `src/flow/types.ts:78:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| project | method | `(api: ApiDefinition, endpointId: string, operationId: string) => DataSourceDiagnosticResult<FlowApiOperationDescriptor>` | yes |  |
| projectResult | method | `(descriptor: FlowApiOperationDescriptor, value: DataContractValue) => DataSourceDiagnosticResult<DataContractValue>` | yes |  |
| resolve | method | `(descriptor: FlowApiOperationDescriptor, bindings: FlowApiOperationBindings) => DataSourceDiagnosticResult<ResolvedFlowApiOperation>` | yes |  |

## FlowApiOperationOwnerOptions

Kind: `type`
Module: `src/flow/types.ts`
Source: `src/flow/types.ts:65:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| handleKey | property | `Uint8Array<ArrayBufferLike>` | yes |  |

## FlowApiOperationPagination

Kind: `type`
Module: `src/flow/types.ts`
Source: `src/flow/types.ts:99:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `"cursor" \| "limit-offset" \| "page" \| "unknown"` | yes |  |

## FlowApiOperationParameter

Kind: `type`
Module: `src/flow/types.ts`
Source: `src/flow/types.ts:47:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| handle | property | `string` | yes |  |
| location | property | `"body" \| "path" \| "query"` | yes |  |
| required | property | `boolean` | yes |  |
| schema | property | `DataSchema \| undefined` | no |  |

## FlowApiOperationRateLimit

Kind: `type`
Module: `src/flow/types.ts`
Source: `src/flow/types.ts:119:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `"unknown"` | yes |  |

## FlowApiOperationResult

Kind: `type`
Module: `src/flow/types.ts`
Source: `src/flow/types.ts:104:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| artifact | property | `{ readonly kind: "artifact"; }` | yes |  |
| response | property | `{ readonly schema?: DataSchema; readonly status?: number; } \| undefined` | no |  |

## FlowApiOperationSource

Kind: `type`
Module: `src/flow/types.ts`
Source: `src/flow/types.ts:29:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| handle | property | `string` | yes |  |

## GeoAdminFeature

Kind: `type`
Module: `src/types/geodata.ts`
Source: `src/types/geodata.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| featureId | property | `string \| number \| undefined` | no |  |
| geometry | property | `import("@ankhorage/contracts/dist/serializable").SerializableValue \| undefined` | no |  |
| layerBodId | property | `string \| undefined` | no |  |
| layerName | property | `string \| undefined` | no |  |
| properties | property | `Readonly<Record<string, import("@ankhorage/contracts/dist/serializable").SerializableValue>> \| undefined` | no |  |

## GeoAdminFeatureResult

Kind: `type`
Module: `src/types/geodata.ts`
Source: `src/types/geodata.ts:25:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| attribution | property | `string \| undefined` | no |  |
| crs | property | `"EPSG:2056" \| "EPSG:3857" \| "EPSG:4326" \| "EPSG:21781"` | yes |  |
| dataStatus | property | `string \| undefined` | no |  |
| featureId | property | `string \| number` | yes |  |
| geometry | property | `import("@ankhorage/contracts/dist/serializable").SerializableValue \| undefined` | no |  |
| layerId | property | `string` | yes |  |
| provider | property | `"geo.admin.ch"` | yes |  |
| termsUrl | property | `string` | yes |  |
| wire | property | `GeoAdminFeature` | yes |  |

## GeoAdminLayerMetadata

Kind: `type`
Module: `src/types/geodata.ts`
Source: `src/types/geodata.ts:16:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| attributes | property | `{ readonly dataOwner?: string; readonly dataStatus?: string; } \| undefined` | no |  |
| layerBodId | property | `string` | yes |  |

## GeoAdminSpatialReference

Kind: `unknown`
Module: `src/types/geodata.ts`
Source: `src/types/geodata.ts:4:1`

## getDataSourceKind

Kind: `function`
Module: `src/packageInfo.ts`
Source: `src/packageInfo.ts:48:1`

### Signatures

- `(source: import("@ankhorage/contracts/data").DatabaseDataSourceConfig) => "database"`
  - source: `import("@ankhorage/contracts/data").DatabaseDataSourceConfig`
  - returns: `"database"`

## getDataSourcesPackageInfo

Kind: `function`
Module: `src/packageInfo.ts`
Source: `src/packageInfo.ts:27:1`

### Signatures

- `() => DataSourcesPackageInfo`
  - returns: `DataSourcesPackageInfo`

## GRAPHQL_INTROSPECTION_QUERY

Kind: `value`
Module: `src/graphql/index.ts`
Source: `src/graphql/index.ts:22:14`

## GraphQlApiDefinition

Kind: `type`
Module: `src/graphql/types.ts`
Source: `src/graphql/types.ts:68:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credential | property | `CredentialRef \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| endpointUrl | property | `string` | yes |  |
| id | property | `string` | yes |  |
| introspection | property | `GraphQlIntrospectionResult \| undefined` | no |  |
| introspectionEnabled | property | `boolean \| undefined` | no |  |
| metadata | property | `import("@ankhorage/contracts/dist/serializable").SerializableValue \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| operations | property | `readonly GraphQlOperationDefinition[] \| undefined` | no |  |
| schemaVersion | property | `string \| undefined` | no |  |

## GraphQlIntrospectionEnumValue

Kind: `type`
Module: `src/graphql/types.ts`
Source: `src/graphql/types.ts:30:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| null \| undefined` | no |  |
| name | property | `string` | yes |  |

## GraphQlIntrospectionField

Kind: `type`
Module: `src/graphql/types.ts`
Source: `src/graphql/types.ts:23:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| args | property | `readonly GraphQlIntrospectionInputValue[] \| null \| undefined` | no |  |
| description | property | `string \| null \| undefined` | no |  |
| name | property | `string` | yes |  |
| type | property | `GraphQlIntrospectionTypeRef` | yes |  |

## GraphQlIntrospectionInputValue

Kind: `type`
Module: `src/graphql/types.ts`
Source: `src/graphql/types.ts:16:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| defaultValue | property | `string \| null \| undefined` | no |  |
| description | property | `string \| null \| undefined` | no |  |
| name | property | `string` | yes |  |
| type | property | `GraphQlIntrospectionTypeRef` | yes |  |

## GraphQlIntrospectionRequest

Kind: `type`
Module: `src/graphql/index.ts`
Source: `src/graphql/index.ts:54:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| operationName | property | `"AnkhorageGraphQlIntrospection"` | yes |  |
| query | property | `"query AnkhorageGraphQlIntrospection {\n  __schema {\n    queryType { name }\n    mutationType { name }\n    subscriptionType { name }\n    types {\n      kind\n      name\n      description\n      fields {\n        name\n        description\n        args {\n          name\n          description\n          type { kind name ofType { kind name ofType { kind name ofType { kind name } } } }\n          defaultValue\n        }\n        type { kind name ofType { kind name ofType { kind name ofType { kind name } } } }\n      }\n      inputFields {\n        name\n        description\n        type { kind name ofType { kind name ofType { kind name ofType { kind name } } } }\n        defaultValue\n      }\n      enumValues { name description }\n      possibleTypes { kind name }\n    }\n  }\n}"` | yes |  |

## GraphQlIntrospectionResult

Kind: `type`
Module: `src/graphql/types.ts`
Source: `src/graphql/types.ts:52:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| __schema | property | `GraphQlIntrospectionSchema \| undefined` | no |  |

## GraphQlIntrospectionSchema

Kind: `type`
Module: `src/graphql/types.ts`
Source: `src/graphql/types.ts:45:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| mutationType | property | `{ readonly name?: null \| string; } \| null \| undefined` | no |  |
| queryType | property | `{ readonly name?: null \| string; } \| null \| undefined` | no |  |
| subscriptionType | property | `{ readonly name?: null \| string; } \| null \| undefined` | no |  |
| types | property | `readonly GraphQlIntrospectionType[] \| null \| undefined` | no |  |

## GraphQlIntrospectionType

Kind: `type`
Module: `src/graphql/types.ts`
Source: `src/graphql/types.ts:35:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| null \| undefined` | no |  |
| enumValues | property | `readonly GraphQlIntrospectionEnumValue[] \| null \| undefined` | no |  |
| fields | property | `readonly GraphQlIntrospectionField[] \| null \| undefined` | no |  |
| inputFields | property | `readonly GraphQlIntrospectionInputValue[] \| null \| undefined` | no |  |
| kind | property | `string` | yes |  |
| name | property | `string \| null \| undefined` | no |  |
| possibleTypes | property | `readonly GraphQlIntrospectionTypeRef[] \| null \| undefined` | no |  |

## GraphQlIntrospectionTypeRef

Kind: `type`
Module: `src/graphql/types.ts`
Source: `src/graphql/types.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| kind | property | `string` | yes |  |
| name | property | `string \| null \| undefined` | no |  |
| ofType | property | `GraphQlIntrospectionTypeRef \| null \| undefined` | no |  |

## GraphQlOperationDefinition

Kind: `type`
Module: `src/graphql/types.ts`
Source: `src/graphql/types.ts:56:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| undefined` | no |  |
| document | property | `string \| undefined` | no |  |
| id | property | `string` | yes |  |
| kind | property | `GraphQlOperationKind` | yes |  |
| metadata | property | `import("@ankhorage/contracts/dist/serializable").SerializableValue \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| response | property | `DataSchema \| undefined` | no |  |
| selectionPath | property | `string \| undefined` | no |  |
| variables | property | `DataSchema \| undefined` | no |  |

## GraphQlOperationKind

Kind: `unknown`
Module: `src/graphql/types.ts`
Source: `src/graphql/types.ts:8:1`

## importOpenApiDocument

Kind: `function`
Module: `src/openapi/index.ts`
Source: `src/openapi/index.ts:18:1`

### Signatures

- `(input: OpenApiImportInput) => OpenApiImportResult`
  - input: `OpenApiImportInput`
  - returns: `OpenApiImportResult`

## introspectGraphQlApi

Kind: `function`
Module: `src/discovery/index.ts`
Source: `src/discovery/index.ts:156:1`

Introspects a GraphQL endpoint and normalizes its schema into the canonical API definition.

### Signatures

- `(input: IntrospectGraphQlApiInput) => Promise<IntrospectGraphQlApiResult>`
  - input: `IntrospectGraphQlApiInput`
  - returns: `Promise<IntrospectGraphQlApiResult>`

## IntrospectGraphQlApiInput

Kind: `type`
Module: `src/discovery/index.ts`
Source: `src/discovery/index.ts:89:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credential | property | `CredentialRef \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| endpointUrl | property | `string` | yes |  |
| fetch | property | `ExternalApiFetch` | yes |  |
| headers | property | `Readonly<Record<string, string>> \| undefined` | no |  |
| id | property | `string` | yes |  |
| metadata | property | `import("@ankhorage/contracts/dist/serializable.js").SerializableValue \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| schemaVersion | property | `string \| undefined` | no |  |

## IntrospectGraphQlApiResult

Kind: `unknown`
Module: `src/discovery/index.ts`
Source: `src/discovery/index.ts:101:1`

## isManualRestMethod

Kind: `function`
Module: `src/rest/index.ts`
Source: `src/rest/index.ts:60:1`

### Signatures

- `(method: string) => boolean`
  - method: `string`
  - returns: `boolean`

## isSupportedApiOrigin

Kind: `function`
Module: `src/packageInfo.ts`
Source: `src/packageInfo.ts:40:1`

### Signatures

- `(origin: string) => boolean`
  - origin: `string`
  - returns: `boolean`

## isSupportedApiProtocol

Kind: `function`
Module: `src/packageInfo.ts`
Source: `src/packageInfo.ts:44:1`

### Signatures

- `(protocol: string) => boolean`
  - protocol: `string`
  - returns: `boolean`

## isSupportedDataSourceKind

Kind: `function`
Module: `src/packageInfo.ts`
Source: `src/packageInfo.ts:36:1`

### Signatures

- `(kind: string) => boolean`
  - kind: `string`
  - returns: `boolean`

## LindasZefixCompany

Kind: `type`
Module: `src/types/lindasZefix.ts`
Source: `src/types/lindasZefix.ts:37:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| addressLocality | property | `string \| undefined` | no |  |
| canton | property | `string \| undefined` | no |  |
| chid | property | `string \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| ehraid | property | `string \| undefined` | no |  |
| legalForm | property | `string \| undefined` | no |  |
| legalName | property | `string \| undefined` | no |  |
| municipality | property | `string \| undefined` | no |  |
| municipalityName | property | `string \| undefined` | no |  |
| postalCode | property | `string \| undefined` | no |  |
| streetAddress | property | `string \| undefined` | no |  |
| uid | property | `string` | yes |  |

## LindasZefixCompanyBinding

Kind: `unknown`
Module: `src/types/lindasZefix.ts`
Source: `src/types/lindasZefix.ts:24:1`

## LindasZefixCompanyDiscoveryInput

Kind: `type`
Module: `src/types/lindasZefix.ts`
Source: `src/types/lindasZefix.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cantonId | property | `number \| undefined` | no |  |
| limit | property | `number` | yes |  |
| municipalityId | property | `number \| undefined` | no |  |
| offset | property | `number \| undefined` | no |  |
| text | property | `string \| undefined` | no |  |
| uid | property | `string \| undefined` | no |  |

## LindasZefixCompanyDiscoveryRequest

Kind: `type`
Module: `src/types/lindasZefix.ts`
Source: `src/types/lindasZefix.ts:60:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| api | property | `ExternalRestApiDefinition` | yes |  |
| endpointId | property | `"company-discovery"` | yes |  |
| operationId | property | `"company.discover"` | yes |  |
| values | property | `{ readonly query: string; }` | yes |  |

## LindasZefixCompanyResult

Kind: `type`
Module: `src/types/lindasZefix.ts`
Source: `src/types/lindasZefix.ts:29:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| company | property | `LindasZefixCompany` | yes |  |
| provider | property | `"lindas-zefix"` | yes |  |
| wire | property | `Readonly<Record<string, { readonly value: string; } \| undefined>>` | yes |  |

## ManualRestApiDefinition

Kind: `type`
Module: `src/rest/index.ts`
Source: `src/rest/index.ts:49:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| baseUrl | property | `string` | yes |  |
| credential | property | `CredentialRef \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| endpoints | property | `readonly ManualRestEndpointDefinition[]` | yes |  |
| id | property | `string` | yes |  |
| metadata | property | `import("@ankhorage/contracts/dist/serializable").SerializableValue \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| schemas | property | `Readonly<Record<string, import("@ankhorage/contracts/data").DataSchema>> \| undefined` | no |  |

## ManualRestEndpointDefinition

Kind: `type`
Module: `src/rest/index.ts`
Source: `src/rest/index.ts:39:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credential | property | `CredentialRef \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| id | property | `string` | yes |  |
| metadata | property | `import("@ankhorage/contracts/dist/serializable").SerializableValue \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| operations | property | `readonly ManualRestOperationDefinition[]` | yes |  |
| path | property | `string` | yes |  |

## ManualRestMethod

Kind: `unknown`
Module: `src/rest/index.ts`
Source: `src/rest/index.ts:22:1`

## ManualRestOperationDefinition

Kind: `type`
Module: `src/rest/index.ts`
Source: `src/rest/index.ts:24:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| credential | property | `CredentialRef \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| id | property | `string` | yes |  |
| intent | property | `DataOperationIntent` | yes |  |
| metadata | property | `import("@ankhorage/contracts/dist/serializable").SerializableValue \| undefined` | no |  |
| method | property | `string` | yes |  |
| name | property | `string \| undefined` | no |  |
| pagination | property | `DataOperationPagination \| undefined` | no |  |
| parameters | property | `readonly DataOperationParameter[] \| undefined` | no |  |
| path | property | `string \| undefined` | no |  |
| request | property | `DataOperationRequest \| undefined` | no |  |
| response | property | `DataOperationResponse \| undefined` | no |  |

## mapBafuHistoricalObservationsResult

Kind: `function`
Module: `src/features/bafu/mapBafuHistoricalObservationsResult.ts`
Source: `src/features/bafu/mapBafuHistoricalObservationsResult.ts:25:1`

Maps a historical response, preserving units, timestamps, validation status and source coordinates.

`rawValue` retains the parsed JSON field, including null and invalid values. JSON numeric
spelling and precision already lost by parsing cannot be recovered: retain the existing
executor's `response.bodyText` separately when original wire evidence is required.
`sourceIdentity` identifies table/station/parameter/time, not a provider-assigned ID or revision.
The selected provider contract supplies neither a record ID nor a revision identifier.

### Signatures

- `(response: import("@ankhorage/contracts/dist/serializable.js").SerializableValue | undefined, options: MapBafuHistoricalOptions) => DataSourceDiagnosticResult<BafuObservationsResult<BafuObservation>>`
  - options: `MapBafuHistoricalOptions`
  - response: `import("@ankhorage/contracts/dist/serializable.js").SerializableValue | undefined`
  - returns: `DataSourceDiagnosticResult<BafuObservationsResult<BafuObservation>>`

## mapBafuLiveObservationsResult

Kind: `function`
Module: `src/features/bafu/mapBafuLiveObservationsResult.ts`
Source: `src/features/bafu/mapBafuLiveObservationsResult.ts:26:1`

Maps a live response. Values are uncorrected and therefore provisional.

`rawValue` is the parsed JSON field, not its original numeric wire spelling. Keep the
executor's `response.bodyText` separately for original wire evidence. `sourceIdentity`
retains the live table/station/parameter/time coordinates; the selected provider contract
supplies no record ID or revision identifier. No identifier is synthesized.

A value is stale when it is older than `maxAgeMinutes` at `asOf`; the caller owns both.

### Signatures

- `(response: import("@ankhorage/contracts/dist/serializable.js").SerializableValue | undefined, options: MapBafuLiveOptions) => DataSourceDiagnosticResult<BafuObservationsResult<BafuLiveObservation>>`
  - options: `MapBafuLiveOptions`
  - response: `import("@ankhorage/contracts/dist/serializable.js").SerializableValue | undefined`
  - returns: `DataSourceDiagnosticResult<BafuObservationsResult<BafuLiveObservation>>`

## mapBafuNawaTrendMeasurement

Kind: `function`
Module: `src/features/nawaTrend/mapBafuNawaTrendMeasurement.ts`
Source: `src/features/nawaTrend/mapBafuNawaTrendMeasurement.ts:14:1`

Maps one measurement row into a result that keeps the raw row and its attribution.

A non-detect is never turned into zero, and no result states anything about safety or compliance.

### Signatures

- `(wire: BafuNawaTrendMeasurement) => BafuNawaTrendMeasurementResult`
  - wire: `BafuNawaTrendMeasurement`
  - returns: `BafuNawaTrendMeasurementResult`

## mapBafuStationMetadataResult

Kind: `function`
Module: `src/features/bafu/mapBafuStationMetadataResult.ts`
Source: `src/features/bafu/mapBafuStationMetadataResult.ts:11:1`

Maps a station-metadata response into stations with stable numbers and source attribution.

### Signatures

- `(response: import("@ankhorage/contracts/dist/serializable.js").SerializableValue | undefined) => DataSourceDiagnosticResult<BafuStationsResult>`
  - response: `import("@ankhorage/contracts/dist/serializable.js").SerializableValue | undefined`
  - returns: `DataSourceDiagnosticResult<BafuStationsResult>`

## mapDatalakesDatasetResult

Kind: `function`
Module: `src/features/datalakes/mapDatalakesDatasetResult.ts`
Source: `src/features/datalakes/mapDatalakesDatasetResult.ts:22:1`

Map one Datalakes dataset into a portable result with source, license and time provenance.

`asOf` is the caller's ISO 8601 evaluation time for freshness. Selection-table records are
optional; an unresolved reference is omitted instead of being guessed.

### Signatures

- `(wire: DatalakesDataset, context: DatalakesDatasetContext) => DatalakesDatasetResult | undefined`
  - context: `DatalakesDatasetContext`
  - wire: `DatalakesDataset`
  - returns: `DatalakesDatasetResult | undefined`

## mapDatalakesLatestValueResult

Kind: `function`
Module: `src/features/datalakes/mapDatalakesLatestValueResult.ts`
Source: `src/features/datalakes/mapDatalakesLatestValueResult.ts:16:1`

Map a Datalakes latest-value response, adding the unit and attribution it does not carry itself.

Returns `undefined` when the variable belongs to a different dataset than the supplied metadata.

### Signatures

- `(input: { readonly asOf: string; readonly dataset: DatalakesDatasetResult; readonly latest: DatalakesLatestValue; readonly variable: DatalakesVariableResult; }) => DatalakesLatestValueResult | undefined`
  - input: `{ readonly asOf: string; readonly dataset: DatalakesDatasetResult; readonly latest: DatalakesLatestValue; readonly variable: DatalakesVariableResult; }`
  - returns: `DatalakesLatestValueResult | undefined`

## mapDatalakesObservationResult

Kind: `function`
Module: `src/features/datalakes/mapDatalakesObservationResult.ts`
Source: `src/features/datalakes/mapDatalakesObservationResult.ts:26:1`

Map one Datalakes JSON file download into series that keep the dataset's attribution.

Projects format-2 flat tables only when site, time and variable metadata are unambiguous.
Nested or mismatched dimensions remain explicitly unresolved; array lengths never establish
a matrix's dimension order. Repeated timestamps retain their source index and depth coordinates.
Rows retain decoded raw scalars, quality masks, units and dataset attribution. Model output stays
classified as model output; format_version is not a model version.

Source timestamps and units are unchanged. Returns `undefined` when the download belongs to a
different dataset than the supplied metadata.

### Signatures

- `(input: { readonly asOf: string; readonly dataset: DatalakesDatasetResult; readonly download: DatalakesDownload; readonly variables?: readonly DatalakesVariableResult[]; }) => DatalakesObservationResult | undefined`
  - input: `{ readonly asOf: string; readonly dataset: DatalakesDatasetResult; readonly download: DatalakesDownload; readonly variables?: readonly DatalakesVariableResult[]; }`
  - returns: `DatalakesObservationResult | undefined`

## mapDatalakesVariableResult

Kind: `function`
Module: `src/features/datalakes/mapDatalakesVariableResult.ts`
Source: `src/features/datalakes/mapDatalakesVariableResult.ts:18:1`

Map one Datalakes dataset parameter into a variable with its unit, sensor and quality relation.

### Signatures

- `(wire: DatalakesDatasetParameter, context?: DatalakesVariableContext) => DatalakesVariableResult | undefined`
  - context: `DatalakesVariableContext` (optional)
  - wire: `DatalakesDatasetParameter`
  - returns: `DatalakesVariableResult | undefined`

## mapEawagEricDatasetResult

Kind: `function`
Module: `src/features/eawagEric/mapEawagEricDatasetResult.ts`
Source: `src/features/eawagEric/mapEawagEricDatasetResult.ts:10:1`

Map Eawag ERIC CKAN metadata while retaining published identity, attribution and resource roles.

### Signatures

- `(wire: EawagEricDataset) => EawagEricDatasetResult | undefined`
  - wire: `EawagEricDataset`
  - returns: `EawagEricDatasetResult | undefined`

## mapGeoAdminFeature

Kind: `function`
Module: `src/features/geodata/mapGeoAdminFeature.ts`
Source: `src/features/geodata/mapGeoAdminFeature.ts:14:1`

Map one geo.admin.ch GeoJSON feature into a result that keeps source IDs, CRS, and attribution.

`spatialReference` must be the `sr` value of the request, because the feature does not state it.
Returns `undefined` when the record lacks its layer or feature identifier. Feature ID `0` is valid.

### Signatures

- `(input: MapGeoAdminFeatureInput) => GeoAdminFeatureResult | undefined`
  - input: `MapGeoAdminFeatureInput`
  - returns: `GeoAdminFeatureResult | undefined`

## mapLindasZefixCompanyResult

Kind: `function`
Module: `src/features/zefix/mapLindasZefixCompanyResult.ts`
Source: `src/features/zefix/mapLindasZefixCompanyResult.ts:13:1`

Map one LINDAS discovery row into a portable, provenance-preserving company result.

Rows without a well-formed UID produce no result. Values that LINDAS did not publish are omitted.

### Signatures

- `(wire: Readonly<Record<string, { readonly value: string; } | undefined>>) => LindasZefixCompanyResult | undefined`
  - wire: `Readonly<Record<string, { readonly value: string; } | undefined>>`
  - returns: `LindasZefixCompanyResult | undefined`

## mapMeteoSwissParametersCsv

Kind: `function`
Module: `src/features/meteoswiss/mapMeteoSwissParametersCsv.ts`
Source: `src/features/meteoswiss/mapMeteoSwissParametersCsv.ts:11:1`

Map the published parameter dictionary, using its English descriptions and source units.

Returns `undefined` for a file that is not the dictionary. Throws when the file was not decoded
as Windows-1252, because that would silently corrupt units.

### Signatures

- `(csv: string) => readonly MeteoSwissParameter[] | undefined`
  - csv: `string`
  - returns: `readonly MeteoSwissParameter[] | undefined`

## mapMeteoSwissRadarResult

Kind: `function`
Module: `src/features/meteoswiss/mapMeteoSwissRadarResult.ts`
Source: `src/features/meteoswiss/mapMeteoSwissRadarResult.ts:20:1`

Map one radar precipitation day, or a page of days, into its published HDF5 files.

Product, UTC product time, accumulation, and CombiPrecip quality come from the documented file
names. Raster values and the metadata inside each HDF5 file are not read.

### Signatures

- `(response: import("@ankhorage/contracts/dist/serializable.js").SerializableValue | undefined) => MeteoSwissRadarResult | undefined`
  - response: `import("@ankhorage/contracts/dist/serializable.js").SerializableValue | undefined`
  - returns: `MeteoSwissRadarResult | undefined`

## mapMeteoSwissSmnMetadataResult

Kind: `function`
Module: `src/features/meteoswiss/mapMeteoSwissSmnMetadataResult.ts`
Source: `src/features/meteoswiss/mapMeteoSwissSmnMetadataResult.ts:12:1`

Map the SwissMetNet STAC collection into its station, parameter, and data-inventory files.

### Signatures

- `(response: import("@ankhorage/contracts/dist/serializable.js").SerializableValue | undefined) => { readonly assets: readonly MeteoSwissAsset[]; readonly source: MeteoSwissSource; } | undefined`
  - response: `import("@ankhorage/contracts/dist/serializable.js").SerializableValue | undefined`
  - returns: `{ readonly assets: readonly MeteoSwissAsset[]; readonly source: MeteoSwissSource; } | undefined`

## mapMeteoSwissSmnReadingsCsv

Kind: `function`
Module: `src/features/meteoswiss/mapMeteoSwissSmnReadingsCsv.ts`
Source: `src/features/meteoswiss/mapMeteoSwissSmnReadingsCsv.ts:25:1`

Map one retrieved SwissMetNet station CSV into timestamped readings of every published column.

Empty fields are `missing`, which MeteoSwiss also uses for parameters a station does not
measure. The files publish no per-value quality flag, so none is derived. Returns `undefined`
when the file or its asset is not a SwissMetNet station data file.

Every present value keeps its exact CSV token in `rawValue` before unquoting, trimming or
numeric conversion, including empty and invalid tokens. Absent columns have no raw value.
The existing invalid `raw` field remains the trimmed, decoded text.

Staleness is evaluated only with `freshness`, against the published reference time.

### Signatures

- `(input: { readonly asset: MeteoSwissAsset; readonly csv: string; readonly freshness?: { readonly asOf: string; readonly maxAgeMs: number; }; readonly headers?: Readonly<Record<string, string>>; readonly parameters?: readonly MeteoSwissParameter[]; }) => MeteoSwissSmnReadingsResult | undefined`
  - input: `{ readonly asset: MeteoSwissAsset; readonly csv: string; readonly freshness?: { readonly asOf: string; readonly maxAgeMs: number; }; readonly headers?: Readonly<Record<string, string>>; readonly parameters?: readonly MeteoSwissParameter[]; }`
  - returns: `MeteoSwissSmnReadingsResult | undefined`

## mapMeteoSwissSmnStationsResult

Kind: `function`
Module: `src/features/meteoswiss/mapMeteoSwissSmnStationsResult.ts`
Source: `src/features/meteoswiss/mapMeteoSwissSmnStationsResult.ts:13:1`

Map one SwissMetNet station item, or a page of items, into stations and their discovered files.

### Signatures

- `(response: import("@ankhorage/contracts/dist/serializable.js").SerializableValue | undefined) => MeteoSwissSmnStationsResult | undefined`
  - response: `import("@ankhorage/contracts/dist/serializable.js").SerializableValue | undefined`
  - returns: `MeteoSwissSmnStationsResult | undefined`

## mapOpenDataSwissDatasetResult

Kind: `function`
Module: `src/features/openDataSwiss/mapOpenDataSwissDatasetResult.ts`
Source: `src/features/openDataSwiss/mapOpenDataSwissDatasetResult.ts:18:1`

Map one opendata.swiss catalogue record into a portable, provenance-preserving discovery result.

Returns `undefined` without a stable CKAN id. Missing, empty, and invalid values are omitted, so
an unknown byte size never reads as zero. Timestamps stay as published, without conversion or a
freshness judgement. The result describes a dataset; it contains no measurements.

### Signatures

- `(wire: OpenDataSwissDataset) => OpenDataSwissDatasetResult | undefined`
  - wire: `OpenDataSwissDataset`
  - returns: `OpenDataSwissDatasetResult | undefined`

## mapUwoFieldObservation

Kind: `function`
Module: `src/features/eawagEric/mapUwoFieldObservation.ts`
Source: `src/features/eawagEric/mapUwoFieldObservation.ts:21:1`

Map the documented UWO SQLite selection row with its published dataset quality context.

### Signatures

- `(row: Readonly<Record<string, unknown>>) => UwoFieldObservation | undefined`
  - row: `Readonly<Record<string, unknown>>`
  - returns: `UwoFieldObservation | undefined`

## mapZefixCompanyResult

Kind: `function`
Module: `src/features/zefix/mapZefixCompanyResult.ts`
Source: `src/features/zefix/mapZefixCompanyResult.ts:16:1`

Map one Zefix company DTO into a portable, provenance-preserving acquisition result.

The returned `wire` object is the provider record and remains distinct from the curated
`company` projection. Manual CRM contacts, activities, follow-ups, and user-entered fields are
intentionally absent: they must be stored by their application owner, not mixed with Zefix data.

### Signatures

- `(wire: ZefixCompanyFull | ZefixCompanyShort) => ZefixCompanyResult | undefined`
  - wire: `ZefixCompanyFull | ZefixCompanyShort`
  - returns: `ZefixCompanyResult | undefined`

## mapZefixLegalFormResult

Kind: `function`
Module: `src/features/zefix/mapZefixLegalFormResult.ts`
Source: `src/features/zefix/mapZefixLegalFormResult.ts:9:1`

Map one Zefix legal-form DTO into a portable, provenance-preserving acquisition result.

The provider wire DTO remains available separately. The curated projection requires Zefix's
public legal-form UID and retains only labels that the provider supplied.

### Signatures

- `(wire: ZefixLegalForm) => ZefixLegalFormResult | undefined`
  - wire: `ZefixLegalForm`
  - returns: `ZefixLegalFormResult | undefined`

## mapZurichHydrometricStation

Kind: `function`
Module: `src/features/geodata/mapZurichHydrometricStation.ts`
Source: `src/features/geodata/mapZurichHydrometricStation.ts:16:1`

Map one Canton of Zurich GeoJSON station record into portable station metadata.

`crs` is the `crs.properties.name` of the WFS feature collection. Empty and `null` source values
stay absent and are never turned into zero. Returns `undefined` without a source station code.

### Signatures

- `(wire: ZurichHydrometricStationFeature, crs: string) => ZurichHydrometricStation | undefined`
  - crs: `string`
  - wire: `ZurichHydrometricStationFeature`
  - returns: `ZurichHydrometricStation | undefined`

## MeteoSwissAsset

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| checksum | property | `string \| undefined` | no |  |
| created | property | `string \| undefined` | no |  |
| href | property | `string` | yes |  |
| id | property | `string` | yes |  |
| mediaType | property | `string \| undefined` | no |  |
| updated | property | `string \| undefined` | no |  |

## MeteoSwissFile

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:22:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| checksum | property | `string \| undefined` | no |  |
| created | property | `string \| undefined` | no |  |
| etag | property | `string \| undefined` | no |  |
| href | property | `string` | yes |  |
| id | property | `string` | yes |  |
| lastModified | property | `string \| undefined` | no |  |
| mediaType | property | `string \| undefined` | no |  |
| updated | property | `string \| undefined` | no |  |

## MeteoSwissParameter

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:48:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dataType | property | `string \| undefined` | no |  |
| decimals | property | `number \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| granularity | property | `string \| undefined` | no |  |
| group | property | `string \| undefined` | no |  |
| parameterId | property | `string` | yes |  |
| unit | property | `string \| undefined` | no |  |

## MeteoSwissRadarAsset

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:95:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accumulationMinutes | property | `number \| undefined` | no |  |
| checksum | property | `string \| undefined` | no |  |
| created | property | `string \| undefined` | no |  |
| href | property | `string` | yes |  |
| id | property | `string` | yes |  |
| mediaType | property | `string \| undefined` | no |  |
| product | property | `"unknown" \| "combiprecip" \| "precip" \| "precip-side-view"` | yes |  |
| productTime | property | `string \| undefined` | no |  |
| qualityCode | property | `number \| undefined` | no |  |
| unit | property | `"mm" \| "mm/h" \| undefined` | no |  |
| updated | property | `string \| undefined` | no |  |

## MeteoSwissRadarDay

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:105:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| assets | property | `readonly MeteoSwissRadarAsset[]` | yes |  |
| expires | property | `string \| undefined` | no |  |
| itemId | property | `string` | yes |  |
| updated | property | `string \| undefined` | no |  |

## MeteoSwissRadarDecodeInput

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:173:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| asset | property | `MeteoSwissAsset` | yes |  |
| bytes | property | `Uint8Array<ArrayBufferLike>` | yes |  |
| selections | property | `readonly MeteoSwissRadarSelection[] \| undefined` | no |  |

## MeteoSwissRadarDecodeResult

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:180:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accumulationMinutes | property | `number \| undefined` | no |  |
| asset | property | `MeteoSwissAsset` | yes |  |
| grid | property | `MeteoSwissRadarGrid` | yes |  |
| interval | property | `{ readonly end: string; readonly start: string; }` | yes |  |
| product | property | `"combiprecip" \| "precip"` | yes |  |
| quality | property | `readonly MeteoSwissRadarQuality[]` | yes |  |
| samples | property | `readonly MeteoSwissRadarGridSample[]` | yes |  |
| source | property | `MeteoSwissSource` | yes |  |
| unit | property | `"mm" \| "mm/h"` | yes |  |

## MeteoSwissRadarGrid

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:151:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| columns | property | `number` | yes |  |
| corners | property | `{ readonly lowerLeft: MeteoSwissRadarWgs84Selection; readonly lowerRight: MeteoSwissRadarWgs84Selection; readonly upperLeft: MeteoSwissRadarWgs84Selection; readonly upperRight: MeteoSwissRadarWgs84Selection; }` | yes |  |
| crs | property | `"EPSG:2056"` | yes |  |
| projection | property | `string` | yes |  |
| rows | property | `number` | yes |  |
| xScaleMeters | property | `number` | yes |  |
| yScaleMeters | property | `number` | yes |  |

## MeteoSwissRadarGridSample

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:145:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| column | property | `number` | yes |  |
| location | property | `MeteoSwissRadarWgs84Selection \| undefined` | no |  |
| row | property | `number` | yes |  |
| value | property | `MeteoSwissRadarGridValue` | yes |  |

## MeteoSwissRadarGridSelection

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:122:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| column | property | `number` | yes |  |
| row | property | `number` | yes |  |

## MeteoSwissRadarGridValue

Kind: `unknown`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:137:1`

## MeteoSwissRadarQuality

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:167:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| name | property | `string` | yes |  |
| value | property | `string \| number` | yes |  |

## MeteoSwissRadarResult

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:114:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| days | property | `readonly MeteoSwissRadarDay[]` | yes |  |
| nextCursor | property | `string \| undefined` | no |  |
| rejectedItemCount | property | `number` | yes |  |
| source | property | `MeteoSwissSource` | yes |  |

## MeteoSwissRadarSelection

Kind: `unknown`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:134:1`

## MeteoSwissRadarWgs84Selection

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:128:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| latitude | property | `number` | yes |  |
| longitude | property | `number` | yes |  |

## MeteoSwissSmnReading

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:74:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| freshness | property | `"unknown" \| "current" \| "stale"` | yes |  |
| referenceTime | property | `string` | yes |  |
| stationAbbreviation | property | `string` | yes |  |
| values | property | `readonly MeteoSwissValue[]` | yes |  |

## MeteoSwissSmnReadingsResult

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:83:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| file | property | `MeteoSwissFile` | yes |  |
| granularity | property | `"t" \| "d" \| "h" \| "m" \| "y"` | yes |  |
| readings | property | `readonly MeteoSwissSmnReading[]` | yes |  |
| referenceTimeMarks | property | `"interval-end" \| "interval-start"` | yes |  |
| rejectedLines | property | `readonly number[]` | yes |  |
| source | property | `MeteoSwissSource` | yes |  |

## MeteoSwissSmnStation

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:27:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| assets | property | `readonly MeteoSwissAsset[]` | yes |  |
| latitude | property | `number` | yes |  |
| longitude | property | `number` | yes |  |
| name | property | `string \| undefined` | no |  |
| stationId | property | `string` | yes |  |
| updated | property | `string \| undefined` | no |  |

## MeteoSwissSmnStationsResult

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:38:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| nextCursor | property | `string \| undefined` | no |  |
| rejectedItemCount | property | `number` | yes |  |
| source | property | `MeteoSwissSource` | yes |  |
| stations | property | `readonly MeteoSwissSmnStation[]` | yes |  |

## MeteoSwissSource

Kind: `type`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:2:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| attribution | property | `"Source: MeteoSwiss"` | yes |  |
| license | property | `"CC-BY-4.0"` | yes |  |
| provider | property | `"meteoswiss"` | yes |  |
| termsUrl | property | `string` | yes |  |

## MeteoSwissValue

Kind: `unknown`
Module: `src/types/meteoSwiss.ts`
Source: `src/types/meteoSwiss.ts:59:1`

## normalizeGraphQlApi

Kind: `function`
Module: `src/graphql/index.ts`
Source: `src/graphql/index.ts:112:1`

### Signatures

- `(definition: GraphQlApiDefinition) => ExternalGraphQlApiDefinition`
  - definition: `GraphQlApiDefinition`
  - returns: `ExternalGraphQlApiDefinition`

## normalizeGraphQlIntrospectionOperations

Kind: `function`
Module: `src/graphql/introspection.ts`
Source: `src/graphql/introspection.ts:27:1`

### Signatures

- `(introspection: GraphQlIntrospectionResult | undefined) => readonly GraphQlOperationDefinition[]`
  - introspection: `GraphQlIntrospectionResult | undefined`
  - returns: `readonly GraphQlOperationDefinition[]`

## normalizeGraphQlIntrospectionSchemas

Kind: `function`
Module: `src/graphql/introspection.ts`
Source: `src/graphql/introspection.ts:15:1`

### Signatures

- `(introspection: GraphQlIntrospectionResult | undefined) => Readonly<Record<string, DataSchema>> | undefined`
  - introspection: `GraphQlIntrospectionResult | undefined`
  - returns: `Readonly<Record<string, DataSchema>> | undefined`

## normalizeGraphQlOperationId

Kind: `function`
Module: `src/graphql/operation.ts`
Source: `src/graphql/operation.ts:13:1`

### Signatures

- `(kind: GraphQlOperationKind, name: string) => string`
  - kind: `GraphQlOperationKind`
  - name: `string`
  - returns: `string`

## normalizeManualRestApi

Kind: `function`
Module: `src/rest/index.ts`
Source: `src/rest/index.ts:136:1`

### Signatures

- `(definition: ManualRestApiDefinition) => ExternalRestApiDefinition`
  - definition: `ManualRestApiDefinition`
  - returns: `ExternalRestApiDefinition`

## normalizeManualRestMethod

Kind: `function`
Module: `src/rest/index.ts`
Source: `src/rest/index.ts:64:1`

### Signatures

- `(method: string) => DataOperationMethod`
  - method: `string`
  - returns: `DataOperationMethod`

## normalizeOpenApiEndpointId

Kind: `function`
Module: `src/openapi/endpoints.ts`
Source: `src/openapi/endpoints.ts:26:1`

### Signatures

- `(path: string) => string`
  - path: `string`
  - returns: `string`

## normalizeOpenApiOperationId

Kind: `function`
Module: `src/openapi/operation.ts`
Source: `src/openapi/operation.ts:26:1`

### Signatures

- `(method: OpenApiHttpMethod, path: string, operationId?: string | undefined) => string`
  - method: `OpenApiHttpMethod`
  - operationId: `string | undefined` (optional)
  - path: `string`
  - returns: `string`

## normalizeOpenApiSchema

Kind: `function`
Module: `src/openapi/schema.ts`
Source: `src/openapi/schema.ts:20:1`

### Signatures

- `(schema: OpenApiSchemaObject) => DataSchema`
  - schema: `OpenApiSchemaObject`
  - returns: `DataSchema`

## OpenApiComponentsObject

Kind: `type`
Module: `src/openapi/types.ts`
Source: `src/openapi/types.ts:66:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| schemas | property | `Readonly<Record<string, OpenApiSchemaObject>> \| undefined` | no |  |
| securitySchemes | property | `Readonly<Record<string, import("@ankhorage/contracts/dist/serializable").SerializableValue>> \| undefined` | no |  |

## OpenApiDiscoveryAttempt

Kind: `type`
Module: `src/discovery/index.ts`
Source: `src/discovery/index.ts:57:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| outcome | property | `OpenApiDiscoveryAttemptOutcome` | yes |  |
| status | property | `number \| undefined` | no |  |
| url | property | `string` | yes |  |

## OpenApiDiscoveryAttemptOutcome

Kind: `unknown`
Module: `src/discovery/index.ts`
Source: `src/discovery/index.ts:49:1`

## OpenApiDocumentObject

Kind: `type`
Module: `src/openapi/types.ts`
Source: `src/openapi/types.ts:71:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| components | property | `OpenApiComponentsObject \| undefined` | no |  |
| info | property | `{ readonly description?: string; readonly title?: string; readonly version?: string; } \| undefined` | no |  |
| openapi | property | `string \| undefined` | no |  |
| paths | property | `Readonly<Record<string, OpenApiPathItemObject>> \| undefined` | no |  |
| servers | property | `readonly OpenApiServerObject[] \| undefined` | no |  |

## OpenApiHttpMethod

Kind: `unknown`
Module: `src/openapi/types.ts`
Source: `src/openapi/types.ts:3:1`

## OpenApiImportInput

Kind: `type`
Module: `src/openapi/types.ts`
Source: `src/openapi/types.ts:83:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| baseUrl | property | `string \| undefined` | no |  |
| credential | property | `CredentialRef \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| document | property | `OpenApiDocumentObject` | yes |  |
| documentId | property | `string \| undefined` | no |  |
| documentUrl | property | `string \| undefined` | no |  |
| id | property | `string` | yes |  |
| metadata | property | `import("@ankhorage/contracts/dist/serializable").SerializableValue \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |

## OpenApiImportResult

Kind: `unknown`
Module: `src/openapi/index.ts`
Source: `src/openapi/index.ts:16:1`

## OpenApiMediaTypeObject

Kind: `type`
Module: `src/openapi/types.ts`
Source: `src/openapi/types.ts:29:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| schema | property | `OpenApiSchemaObject \| undefined` | no |  |

## OpenApiOperationObject

Kind: `type`
Module: `src/openapi/types.ts`
Source: `src/openapi/types.ts:52:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| deprecated | property | `boolean \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| operationId | property | `string \| undefined` | no |  |
| parameters | property | `readonly OpenApiParameterObject[] \| undefined` | no |  |
| requestBody | property | `OpenApiRequestBodyObject \| undefined` | no |  |
| responses | property | `Readonly<Record<string, OpenApiResponseObject>> \| undefined` | no |  |
| summary | property | `string \| undefined` | no |  |

## OpenApiParameterObject

Kind: `type`
Module: `src/openapi/types.ts`
Source: `src/openapi/types.ts:44:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| undefined` | no |  |
| in | property | `string` | yes |  |
| name | property | `string` | yes |  |
| required | property | `boolean \| undefined` | no |  |
| schema | property | `OpenApiSchemaObject \| undefined` | no |  |

## OpenApiPathItemObject

Kind: `unknown`
Module: `src/openapi/types.ts`
Source: `src/openapi/types.ts:62:1`

## OpenApiRequestBodyObject

Kind: `type`
Module: `src/openapi/types.ts`
Source: `src/openapi/types.ts:33:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| content | property | `Readonly<Record<string, OpenApiMediaTypeObject>> \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| required | property | `boolean \| undefined` | no |  |

## OpenApiResponseObject

Kind: `type`
Module: `src/openapi/types.ts`
Source: `src/openapi/types.ts:39:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| content | property | `Readonly<Record<string, OpenApiMediaTypeObject>> \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |

## OpenApiSchemaObject

Kind: `type`
Module: `src/openapi/types.ts`
Source: `src/openapi/types.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| $ref | property | `string \| undefined` | no |  |
| additionalProperties | property | `boolean \| OpenApiSchemaObject \| undefined` | no |  |
| allOf | property | `readonly OpenApiSchemaObject[] \| undefined` | no |  |
| anyOf | property | `readonly OpenApiSchemaObject[] \| undefined` | no |  |
| const | property | `import("@ankhorage/contracts/dist/serializable").SerializableValue \| undefined` | no |  |
| default | property | `import("@ankhorage/contracts/dist/serializable").SerializableValue \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| enum | property | `readonly import("@ankhorage/contracts/dist/serializable").SerializableValue[] \| undefined` | no |  |
| format | property | `string \| undefined` | no |  |
| items | property | `OpenApiSchemaObject \| undefined` | no |  |
| nullable | property | `boolean \| undefined` | no |  |
| oneOf | property | `readonly OpenApiSchemaObject[] \| undefined` | no |  |
| properties | property | `Readonly<Record<string, OpenApiSchemaObject>> \| undefined` | no |  |
| required | property | `readonly string[] \| undefined` | no |  |
| title | property | `string \| undefined` | no |  |
| type | property | `string \| readonly string[] \| undefined` | no |  |

## OpenApiServerObject

Kind: `type`
Module: `src/openapi/types.ts`
Source: `src/openapi/types.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| undefined` | no |  |
| url | property | `string` | yes |  |

## OpenDataSwissActionResponse

Kind: `type`
Module: `src/types/openDataSwiss.ts`
Source: `src/types/openDataSwiss.ts:81:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| error | property | `{ readonly __type?: string; readonly message?: string; } \| undefined` | no |  |
| result | property | `Result \| undefined` | no |  |
| success | property | `boolean` | yes |  |

## OpenDataSwissDataset

Kind: `type`
Module: `src/types/openDataSwiss.ts`
Source: `src/types/openDataSwiss.ts:61:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accrual_periodicity | property | `string \| null \| undefined` | no |  |
| description | property | `OpenDataSwissText \| null \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| identifier | property | `string \| null \| undefined` | no |  |
| issued | property | `string \| null \| undefined` | no |  |
| metadata_modified | property | `string \| null \| undefined` | no |  |
| modified | property | `string \| null \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| organization | property | `OpenDataSwissOrganization \| null \| undefined` | no |  |
| publisher | property | `OpenDataSwissPublisher \| null \| undefined` | no |  |
| resources | property | `readonly OpenDataSwissResource[] \| undefined` | no |  |
| temporals | property | `readonly OpenDataSwissTemporal[] \| null \| undefined` | no |  |
| title | property | `OpenDataSwissText \| null \| undefined` | no |  |
| url | property | `string \| null \| undefined` | no |  |

## OpenDataSwissDatasetResult

Kind: `type`
Module: `src/features/openDataSwiss/mapOpenDataSwissDatasetResult.ts`
Source: `src/features/openDataSwiss/mapOpenDataSwissDatasetResult.ts:141:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dataset | property | `OpenDataSwissDatasetResultDataset` | yes |  |
| provider | property | `"opendata-swiss"` | yes |  |
| wire | property | `OpenDataSwissDataset` | yes |  |

## OpenDataSwissDatasetResultDataset

Kind: `type`
Module: `src/features/openDataSwiss/mapOpenDataSwissDatasetResult.ts`
Source: `src/features/openDataSwiss/mapOpenDataSwissDatasetResult.ts:149:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accrualPeriodicity | property | `string \| undefined` | no |  |
| catalogModified | property | `string \| undefined` | no |  |
| catalogUrl | property | `string \| undefined` | no |  |
| description | property | `OpenDataSwissText \| undefined` | no |  |
| distributions | property | `readonly OpenDataSwissDatasetResultDistribution[]` | yes |  |
| id | property | `string` | yes |  |
| identifier | property | `string \| undefined` | no |  |
| issued | property | `string \| undefined` | no |  |
| landingPage | property | `string \| undefined` | no |  |
| modified | property | `string \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| organization | property | `OpenDataSwissOrganization \| undefined` | no |  |
| publisher | property | `OpenDataSwissPublisher \| undefined` | no |  |
| temporalCoverage | property | `readonly OpenDataSwissDatasetResultTemporal[] \| undefined` | no |  |
| title | property | `OpenDataSwissText \| undefined` | no |  |

## OpenDataSwissDatasetResultDistribution

Kind: `type`
Module: `src/features/openDataSwiss/mapOpenDataSwissDatasetResult.ts`
Source: `src/features/openDataSwiss/mapOpenDataSwissDatasetResult.ts:169:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessUrl | property | `string \| undefined` | no |  |
| byteSize | property | `number \| undefined` | no |  |
| downloadUrl | property | `string \| undefined` | no |  |
| format | property | `string \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| identifier | property | `string \| undefined` | no |  |
| issued | property | `string \| undefined` | no |  |
| license | property | `string \| undefined` | no |  |
| mediaType | property | `string \| undefined` | no |  |
| modified | property | `string \| undefined` | no |  |
| rights | property | `string \| undefined` | no |  |
| title | property | `OpenDataSwissText \| undefined` | no |  |

## OpenDataSwissDatasetResultTemporal

Kind: `type`
Module: `src/features/openDataSwiss/mapOpenDataSwissDatasetResult.ts`
Source: `src/features/openDataSwiss/mapOpenDataSwissDatasetResult.ts:184:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| end | property | `string \| undefined` | no |  |
| start | property | `string \| undefined` | no |  |

## OpenDataSwissLocalizedText

Kind: `type`
Module: `src/types/openDataSwiss.ts`
Source: `src/types/openDataSwiss.ts:12:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| de | property | `string \| undefined` | no |  |
| en | property | `string \| undefined` | no |  |
| fr | property | `string \| undefined` | no |  |
| it | property | `string \| undefined` | no |  |

## OpenDataSwissOrganization

Kind: `type`
Module: `src/types/openDataSwiss.ts`
Source: `src/types/openDataSwiss.ts:29:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| title | property | `OpenDataSwissText \| null \| undefined` | no |  |

## OpenDataSwissPackageSearchResponse

Kind: `unknown`
Module: `src/types/openDataSwiss.ts`
Source: `src/types/openDataSwiss.ts:88:1`

## OpenDataSwissPackageShowResponse

Kind: `unknown`
Module: `src/types/openDataSwiss.ts`
Source: `src/types/openDataSwiss.ts:94:1`

## OpenDataSwissPublisher

Kind: `type`
Module: `src/types/openDataSwiss.ts`
Source: `src/types/openDataSwiss.ts:23:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| name | property | `OpenDataSwissText \| null \| undefined` | no |  |
| url | property | `string \| null \| undefined` | no |  |

## OpenDataSwissResource

Kind: `type`
Module: `src/types/openDataSwiss.ts`
Source: `src/types/openDataSwiss.ts:42:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| byte_size | property | `string \| number \| null \| undefined` | no |  |
| download_url | property | `string \| null \| undefined` | no |  |
| format | property | `string \| null \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| identifier | property | `string \| null \| undefined` | no |  |
| issued | property | `string \| null \| undefined` | no |  |
| license | property | `string \| null \| undefined` | no |  |
| media_type | property | `string \| null \| undefined` | no |  |
| modified | property | `string \| null \| undefined` | no |  |
| rights | property | `string \| null \| undefined` | no |  |
| title | property | `OpenDataSwissText \| null \| undefined` | no |  |
| url | property | `string \| null \| undefined` | no |  |

## OpenDataSwissTemporal

Kind: `type`
Module: `src/types/openDataSwiss.ts`
Source: `src/types/openDataSwiss.ts:36:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| end_date | property | `string \| null \| undefined` | no |  |
| start_date | property | `string \| null \| undefined` | no |  |

## OpenDataSwissText

Kind: `unknown`
Module: `src/types/openDataSwiss.ts`
Source: `src/types/openDataSwiss.ts:20:1`

## readBafuNawaTrendResponse

Kind: `function`
Module: `src/features/nawaTrend/readBafuNawaTrendResponse.ts`
Source: `src/features/nawaTrend/readBafuNawaTrendResponse.ts:17:1`

Reads the rows of one NAWA Trend response body, the `data` of a successful endpoint result.

The provider reports failures such as the 10,000-row rejection with HTTP status 200, so a body with
GraphQL errors or an unexpected shape is a failure and never an empty result.

### Signatures

- `(dataset: Dataset, body: import("@ankhorage/contracts/dist/serializable.js").SerializableValue | undefined) => BafuNawaTrendResponse<BafuNawaTrendRows[Dataset]>`
  - body: `import("@ankhorage/contracts/dist/serializable.js").SerializableValue | undefined`
  - dataset: `Dataset`
  - returns: `BafuNawaTrendResponse<BafuNawaTrendRows[Dataset]>`

## ResolvedFlowApiOperation

Kind: `type`
Module: `src/flow/types.ts`
Source: `src/flow/types.ts:70:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| api | property | `ApiDefinition` | yes |  |
| body | property | `import("@ankhorage/contracts/dist/serializable").SerializableValue \| undefined` | no |  |
| operation | property | `DataOperationConfig` | yes |  |
| parameters | property | `readonly { readonly name: string; readonly value: DataContractValue; }[]` | yes |  |

## SUPPORTED_API_ORIGINS

Kind: `value`
Module: `src/packageInfo.ts`
Source: `src/packageInfo.ts:12:14`

## SUPPORTED_API_PROTOCOLS

Kind: `value`
Module: `src/packageInfo.ts`
Source: `src/packageInfo.ts:13:14`

## SUPPORTED_DATA_SOURCE_KINDS

Kind: `value`
Module: `src/packageInfo.ts`
Source: `src/packageInfo.ts:9:14`

## SupportedApiOrigin

Kind: `unknown`
Module: `src/packageInfo.ts`
Source: `src/packageInfo.ts:18:1`

## testEndpoint

Kind: `function`
Module: `src/test-runner/index.ts`
Source: `src/test-runner/index.ts:39:1`

### Signatures

- `(input: EndpointTestBinaryInput) => Promise<EndpointTestBinaryResult>`
  - input: `EndpointTestBinaryInput`
  - returns: `Promise<EndpointTestBinaryResult>`
- `(input: EndpointTestInput) => Promise<EndpointTestResult>`
  - input: `EndpointTestInput`
  - returns: `Promise<EndpointTestResult>`
- `(input: EndpointTestBinaryInput | EndpointTestInput) => Promise<import("./types.js").EndpointTestFailure | { readonly diagnostics: readonly DataSourceDiagnostic[]; readonly ok: true; readonly request: EndpointTestRequestDiagnostic; readonly data?: import("./types.js").EndpointTestBinaryData; } | { readonly diagnostics: readonly DataSourceDiagnostic[]; readonly ok: true; readonly request: EndpointTestRequestDiagnostic; readonly data?: import("@ankhorage/contracts/data").DataContractValue; readonly response?: import("./types.js").EndpointTestResponseDiagnostic; }>`
  - input: `EndpointTestBinaryInput | EndpointTestInput`
  - returns: `Promise<import("./types.js").EndpointTestFailure | { readonly diagnostics: readonly DataSourceDiagnostic[]; readonly ok: true; readonly request: EndpointTestRequestDiagnostic; readonly data?: import("./types.js").EndpointTestBinaryData; } | { readonly diagnostics: readonly DataSourceDiagnostic[]; readonly ok: true; readonly request: EndpointTestRequestDiagnostic; readonly data?: import("@ankhorage/contracts/data").DataContractValue; readonly response?: import("./types.js").EndpointTestResponseDiagnostic; }>`

## UwoFieldObservation

Kind: `type`
Module: `src/types/eawagEric.ts`
Source: `src/types/eawagEric.ts:79:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| quality | property | `UwoFieldObservationQuality` | yes |  |
| site | property | `string` | yes |  |
| source | property | `{ readonly id: string; readonly sensorType: string; }` | yes |  |
| timestamp | property | `string` | yes |  |
| unit | property | `string` | yes |  |
| value | property | `unknown` | yes |  |
| variable | property | `string` | yes |  |

## UwoFieldObservationQuality

Kind: `type`
Module: `src/types/eawagEric.ts`
Source: `src/types/eawagEric.ts:94:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dataset | property | `{ readonly assessment: "basic-quality-checks-reported"; readonly provenanceUrl: "https://doi.org/10.5194/essd-18-5187-2026"; readonly temporalScope: { readonly endsOn: "2021-12-31"; readonly startsOn: "2019-01-01"; }; }` | yes |  |
| observationFlag | property | `{ readonly availability: "not-exposed-by-published-sqlite-access"; readonly provenanceUrl: "https://doi.org/10.5281/zenodo.19071302"; }` | yes |  |
| operatorConfidence | property | `{ readonly availability: "not-exposed-by-published-sqlite-access"; readonly provenanceUrl: "https://doi.org/10.5194/essd-18-5187-2026-supplement"; readonly scope: "metadata-event-in-original-postgresql-datapool"; }` | yes |  |

## UwoFieldObservationSelection

Kind: `type`
Module: `src/types/eawagEric.ts`
Source: `src/types/eawagEric.ts:73:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| parameters | property | `readonly string[]` | yes |  |
| sql | property | `string` | yes |  |

## validateGraphQlApi

Kind: `function`
Module: `src/graphql/index.ts`
Source: `src/graphql/index.ts:76:1`

### Signatures

- `(definition: GraphQlApiDefinition) => readonly DataSourceDiagnostic[]`
  - definition: `GraphQlApiDefinition`
  - returns: `readonly DataSourceDiagnostic[]`

## validateManualRestApi

Kind: `function`
Module: `src/rest/index.ts`
Source: `src/rest/index.ts:86:1`

### Signatures

- `(definition: ManualRestApiDefinition) => readonly DataSourceDiagnostic[]`
  - definition: `ManualRestApiDefinition`
  - returns: `readonly DataSourceDiagnostic[]`

## verifyZefixAuthenticationAsync

Kind: `function`
Module: `src/features/zefix/verifyZefixAuthenticationAsync.ts`
Source: `src/features/zefix/verifyZefixAuthenticationAsync.ts:11:1`

Verify Zefix HTTP Basic credentials with exactly one protected, non-personal-data request.

Only call this function on a trusted server. The returned status intentionally excludes
credentials, request headers, upstream response bodies, and provider diagnostics.

Security tests: `verifyZefixAuthenticationAsync.test.ts#performs one protected request and returns only a safe status`

### Signatures

- `(input: { readonly fetch?: typeof globalThis.fetch; readonly password?: string; readonly username?: string; }) => Promise<ZefixAuthenticationStatus>`
  - input: `{ readonly fetch?: typeof globalThis.fetch; readonly password?: string; readonly username?: string; }`
  - returns: `Promise<ZefixAuthenticationStatus>`

## ZefixAddress

Kind: `type`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:131:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| addon | property | `string \| undefined` | no |  |
| careOf | property | `string \| undefined` | no |  |
| city | property | `string \| undefined` | no |  |
| houseNumber | property | `string \| undefined` | no |  |
| organisation | property | `string \| undefined` | no |  |
| poBox | property | `string \| undefined` | no |  |
| street | property | `string \| undefined` | no |  |
| swissZipCode | property | `string \| undefined` | no |  |

## ZefixBfsCommunity

Kind: `type`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:172:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bfsId | property | `number \| undefined` | no |  |
| canton | property | `string \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| registryOfCommerceId | property | `number \| undefined` | no |  |

## ZefixCompanyFull

Kind: `type`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:151:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| address | property | `ZefixAddress \| undefined` | no |  |
| auditCompanies | property | `readonly ZefixCompanyShort[] \| undefined` | no |  |
| branchOffices | property | `readonly ZefixCompanyShort[] \| undefined` | no |  |
| canton | property | `string \| undefined` | no |  |
| cantonalExcerptWeb | property | `string \| undefined` | no |  |
| capitalCurrency | property | `string \| undefined` | no |  |
| capitalNominal | property | `string \| undefined` | no |  |
| chid | property | `string \| undefined` | no |  |
| deletionDate | property | `string \| undefined` | no |  |
| ehraid | property | `number \| undefined` | no |  |
| furtherHeadOffices | property | `readonly ZefixCompanyShort[] \| undefined` | no |  |
| hasTakenOver | property | `readonly ZefixCompanyShort[] \| undefined` | no |  |
| headOffices | property | `readonly ZefixCompanyShort[] \| undefined` | no |  |
| legalForm | property | `ZefixLegalForm \| undefined` | no |  |
| legalSeat | property | `string \| undefined` | no |  |
| legalSeatId | property | `number \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| oldNames | property | `readonly ZefixCompanyOldName[] \| undefined` | no |  |
| purpose | property | `string \| undefined` | no |  |
| registryOfCommerceId | property | `number \| undefined` | no |  |
| sogcDate | property | `string \| undefined` | no |  |
| sogcPub | property | `readonly ZefixSogcPublication[] \| undefined` | no |  |
| status | property | `ZefixCompanyStatus \| undefined` | no |  |
| translation | property | `readonly string[] \| undefined` | no |  |
| uid | property | `string \| undefined` | no |  |
| wasTakenOverBy | property | `readonly ZefixCompanyShort[] \| undefined` | no |  |
| zefixDetailWeb | property | `ZefixDFIEString \| undefined` | no |  |

## ZefixCompanyOldName

Kind: `type`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:143:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| name | property | `string \| undefined` | no |  |
| sequenceNr | property | `number \| undefined` | no |  |
| translation | property | `readonly string[] \| undefined` | no |  |

## ZefixCompanyResult

Kind: `type`
Module: `src/features/zefix/mapZefixCompanyResult.ts`
Source: `src/features/zefix/mapZefixCompanyResult.ts:39:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| company | property | `ZefixCompanyResultCompany` | yes |  |
| provider | property | `"zefix"` | yes |  |
| wire | property | `ZefixCompanyFull \| ZefixCompanyShort` | yes |  |

## ZefixCompanyResultCompany

Kind: `type`
Module: `src/features/zefix/mapZefixCompanyResult.ts`
Source: `src/features/zefix/mapZefixCompanyResult.ts:47:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| address | property | `ZefixAddress \| undefined` | no |  |
| canton | property | `string \| undefined` | no |  |
| chid | property | `string \| undefined` | no |  |
| ehraid | property | `number \| undefined` | no |  |
| legalForm | property | `ZefixLegalForm \| undefined` | no |  |
| legalSeat | property | `string \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| purpose | property | `string \| undefined` | no |  |
| status | property | `ZefixCompanyStatus \| undefined` | no |  |
| uid | property | `string` | yes |  |

## ZefixCompanySearchQuery

Kind: `type`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:39:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| activeOnly | property | `boolean \| undefined` | no |  |
| canton | property | `string \| undefined` | no |  |
| legalFormId | property | `number \| undefined` | no |  |
| legalFormUid | property | `string \| undefined` | no |  |
| legalSeatId | property | `number \| undefined` | no |  |
| name | property | `string` | yes |  |
| registryOfCommerceId | property | `number \| undefined` | no |  |

## ZefixCompanyShort

Kind: `type`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:72:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| chid | property | `string \| undefined` | no |  |
| deletionDate | property | `string \| undefined` | no |  |
| ehraid | property | `number \| undefined` | no |  |
| legalForm | property | `ZefixLegalForm \| undefined` | no |  |
| legalSeat | property | `string \| undefined` | no |  |
| legalSeatId | property | `number \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| registryOfCommerceId | property | `number \| undefined` | no |  |
| sogcDate | property | `string \| undefined` | no |  |
| status | property | `ZefixCompanyStatus \| undefined` | no |  |
| uid | property | `string \| undefined` | no |  |

## ZefixCompanyStatus

Kind: `unknown`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:25:1`

## ZefixDate

Kind: `unknown`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:14:1`

## ZefixDFIEString

Kind: `type`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:56:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| de | property | `string \| undefined` | no |  |
| en | property | `string \| undefined` | no |  |
| fr | property | `string \| undefined` | no |  |
| it | property | `string \| undefined` | no |  |

## ZefixErrorDetails

Kind: `type`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:28:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| message | property | `string \| undefined` | no |  |
| type | property | `ZefixErrorType \| undefined` | no |  |

## ZefixErrorType

Kind: `unknown`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:17:1`

## ZefixLegalForm

Kind: `type`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:64:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `number \| undefined` | no |  |
| name | property | `ZefixDFIEString \| undefined` | no |  |
| shortName | property | `ZefixDFIEString \| undefined` | no |  |
| uid | property | `string \| undefined` | no |  |

## ZefixLegalFormResult

Kind: `type`
Module: `src/features/zefix/mapZefixLegalFormResult.ts`
Source: `src/features/zefix/mapZefixLegalFormResult.ts:24:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| legalForm | property | `ZefixLegalFormResultLegalForm` | yes |  |
| provider | property | `"zefix"` | yes |  |
| wire | property | `ZefixLegalForm` | yes |  |

## ZefixLegalFormResultLegalForm

Kind: `type`
Module: `src/features/zefix/mapZefixLegalFormResult.ts`
Source: `src/features/zefix/mapZefixLegalFormResult.ts:32:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `number \| undefined` | no |  |
| name | property | `ZefixDFIEString \| undefined` | no |  |
| shortName | property | `ZefixDFIEString \| undefined` | no |  |
| uid | property | `string` | yes |  |

## ZefixMutationType

Kind: `type`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:88:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `number \| undefined` | no |  |
| key | property | `string \| undefined` | no |  |

## ZefixOperation

Kind: `unknown`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:239:1`

## ZefixOperationResponse

Kind: `unknown`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:242:1`

## ZefixOperations

Kind: `type`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:198:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| GET /api/v1/community | property | `{ readonly response: readonly ZefixBfsCommunity[]; }` | yes |  |
| GET /api/v1/company/chid/{id} | property | `{ readonly path: { readonly id: string; }; readonly response: readonly ZefixCompanyFull[]; }` | yes |  |
| GET /api/v1/company/ehraid/{id} | property | `{ readonly path: { readonly id: number; }; readonly response: ZefixCompanyFull; }` | yes |  |
| GET /api/v1/company/uid/{id} | property | `{ readonly path: { readonly id: string; }; readonly response: readonly ZefixCompanyFull[]; }` | yes |  |
| GET /api/v1/legalForm | property | `{ readonly response: readonly ZefixLegalForm[]; }` | yes |  |
| GET /api/v1/registryOfCommerce | property | `{ readonly response: readonly ZefixRegistryOfCommerce[]; }` | yes |  |
| GET /api/v1/registryOfCommerce/byBfsCommunityId/{id} | property | `{ readonly path: { readonly id: string; }; readonly response: ZefixRegistryOfCommerce; }` | yes |  |
| GET /api/v1/sogc/{id} | property | `{ readonly path: { readonly id: number; }; readonly response: ZefixSogcPublicationAndCompanyShort; }` | yes |  |
| GET /api/v1/sogc/bydate/{date} | property | `{ readonly path: { readonly date: ZefixDate; }; readonly response: readonly ZefixSogcPublicationAndCompanyShort[]; }` | yes |  |
| POST /api/v1/company/search | property | `{ readonly body: ZefixCompanySearchQuery; readonly response: readonly ZefixCompanyShort[]; }` | yes |  |

## ZefixRegistryOfCommerce

Kind: `type`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:112:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| address1 | property | `string \| undefined` | no |  |
| address2 | property | `string \| undefined` | no |  |
| address3 | property | `string \| undefined` | no |  |
| address4 | property | `string \| undefined` | no |  |
| canton | property | `string \| undefined` | no |  |
| homepage | property | `string \| undefined` | no |  |
| registryOfCommerceId | property | `number \| undefined` | no |  |
| url2 | property | `string \| undefined` | no |  |
| url3 | property | `string \| undefined` | no |  |
| url4 | property | `string \| undefined` | no |  |
| url5 | property | `string \| undefined` | no |  |

## ZefixRestApiErrorResponse

Kind: `type`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:34:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| error | property | `ZefixErrorDetails \| undefined` | no |  |

## ZefixSchemas

Kind: `type`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:180:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| Address | property | `ZefixAddress` | yes |  |
| BfsCommunity | property | `ZefixBfsCommunity` | yes |  |
| CompanyFull | property | `ZefixCompanyFull` | yes |  |
| CompanyOldName | property | `ZefixCompanyOldName` | yes |  |
| CompanySearchQuery | property | `ZefixCompanySearchQuery` | yes |  |
| CompanyShort | property | `ZefixCompanyShort` | yes |  |
| DFIEString | property | `ZefixDFIEString` | yes |  |
| ErrorDetails | property | `ZefixErrorDetails` | yes |  |
| LegalForm | property | `ZefixLegalForm` | yes |  |
| MutationType | property | `ZefixMutationType` | yes |  |
| RegistryOfCommerce | property | `ZefixRegistryOfCommerce` | yes |  |
| RestApiErrorResponse | property | `ZefixRestApiErrorResponse` | yes |  |
| SogcPublication | property | `ZefixSogcPublication` | yes |  |
| SogcPublicationAndCompanyShort | property | `ZefixSogcPublicationAndCompanyShort` | yes |  |

## ZefixSogcPublication

Kind: `type`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:94:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| message | property | `string \| undefined` | no |  |
| mutationTypes | property | `readonly ZefixMutationType[] \| undefined` | no |  |
| registryOfCommerceCanton | property | `string \| undefined` | no |  |
| registryOfCommerceId | property | `number \| undefined` | no |  |
| registryOfCommerceJournalDate | property | `string \| undefined` | no |  |
| registryOfCommerceJournalId | property | `number \| undefined` | no |  |
| sogcDate | property | `string \| undefined` | no |  |
| sogcId | property | `number \| undefined` | no |  |

## ZefixSogcPublicationAndCompanyShort

Kind: `type`
Module: `src/types/zefix.ts`
Source: `src/types/zefix.ts:106:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| companyShort | property | `ZefixCompanyShort \| undefined` | no |  |
| sogcPublication | property | `ZefixSogcPublication \| undefined` | no |  |

## ZurichHydrometricParameter

Kind: `type`
Module: `src/types/geodata.ts`
Source: `src/types/geodata.ts:50:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `"n" \| "t" \| "w"` | yes |  |
| name | property | `string` | yes |  |
| periodicity | property | `number \| undefined` | no |  |
| publicationUrl | property | `string \| undefined` | no |  |
| unit | property | `string \| undefined` | no |  |
| validFrom | property | `string \| undefined` | no |  |
| validTo | property | `string \| undefined` | no |  |

## ZurichHydrometricPosition

Kind: `type`
Module: `src/types/geodata.ts`
Source: `src/types/geodata.ts:63:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| crs | property | `string` | yes |  |
| x | property | `number` | yes |  |
| y | property | `number` | yes |  |

## ZurichHydrometricStation

Kind: `type`
Module: `src/types/geodata.ts`
Source: `src/types/geodata.ts:70:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| attribution | property | `string` | yes |  |
| lv95 | property | `ZurichHydrometricPosition \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| operator | property | `string \| undefined` | no |  |
| parameters | property | `readonly ZurichHydrometricParameter[]` | yes |  |
| position | property | `ZurichHydrometricPosition \| undefined` | no |  |
| provider | property | `"canton-zurich"` | yes |  |
| recordType | property | `"station-metadata"` | yes |  |
| stationId | property | `string` | yes |  |
| status | property | `string \| undefined` | no |  |
| termsUrl | property | `string` | yes |  |
| waterBody | property | `string \| undefined` | no |  |
| wire | property | `ZurichHydrometricStationFeature` | yes |  |

## ZurichHydrometricStationFeature

Kind: `type`
Module: `src/types/geodata.ts`
Source: `src/types/geodata.ts:41:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| geometry | property | `{ readonly coordinates: readonly number[]; readonly type: string; } \| null \| undefined` | no |  |
| properties | property | `Readonly<Record<string, import("@ankhorage/contracts/dist/serializable").SerializableValue>>` | yes |  |
