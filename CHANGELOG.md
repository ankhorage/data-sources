# @ankhorage/data-sources

## 2.19.0

### Minor Changes

- a34ed5b: Add a server-only reader for bounded, parameterized selections from locally supplied UWO SQLite resources.

## 2.18.5

### Patch Changes

- de8ac73: Update dependencies: `@ankhorage/contracts`.
- 4573bde: Update dependencies: `@ankhorage/contracts`.

## 2.18.4

### Patch Changes

- 4f4c6d3: Update dependencies: `@ankhorage/contracts`.

## 2.18.3

### Patch Changes

- 3e82587: Update dependencies: `@ankhorage/contracts`.

## 2.18.2

### Patch Changes

- 9a8cf6f: Update dependencies: `@ankhorage/contracts`.

## 2.18.1

### Patch Changes

- cf389cb: Update dependencies: `@ankhorage/contracts`.

## 2.18.0

### Minor Changes

- a260145: Add legal-name, purpose-description and UID search to LINDAS Zefix company discovery, and publish `mapLindasZefixCompanyResult`. `cantonId` is now optional, `limit` is capped at 1000 and `offset` at 1000000.

## 2.17.6

### Patch Changes

- 398f327: Update dependencies: `@ankhorage/contracts`.

## 2.17.5

### Patch Changes

- 5dddf4f: Update dependencies: `@ankhorage/contracts`.

## 2.17.4

### Patch Changes

- a70c533: Update dependencies: `@ankhorage/contracts`.

## 2.17.3

### Patch Changes

- c7d93b4: Update dependencies: `@ankhorage/contracts`.

## 2.17.2

### Patch Changes

- 2e23ff4: Update dependencies: `@ankhorage/contracts`.

## 2.17.1

### Patch Changes

- c17eca1: Update dependencies: `@ankhorage/contracts`.

## 2.17.0

### Minor Changes

- 1cb7f06: Project verified Datalakes format-2 flat tables into attributable site/time/variable observation rows. Preserve decoded raw values, units, source references, depth coordinates, linked quality masks, licence and measured/modelled provenance. Report unsupported dimensions, metadata and timestamps explicitly without inventing model versions or flattening ambiguous grids.

## 2.16.0

### Minor Changes

- d6982be: Preserve BAFU observation input values as explicitly parsed JSON and retain table/station/parameter/timestamp source coordinates without inventing provider record IDs. Preserve exact SwissMetNet CSV value tokens, including measured, empty and invalid fields, alongside existing normalized results. Document that BAFU numeric wire spelling requires retaining the transport response body and that the selected provider contracts supply no record or revision ID.

## 2.15.0

### Minor Changes

- 59e3e81: Preserve ODIM raw values for quantified MeteoSwiss radar samples and resolve WGS84 monitoring locations to raster cells using the asset grid metadata and EPSG:2056 projection.

## 2.14.1

### Patch Changes

- 72c3751: Update dependencies: `@ankhorage/contracts`.

## 2.14.0

### Minor Changes

- 6e22c19: Add provider-owned Eawag ERIC discovery, metadata mapping, resource classification, and bounded UWO SQLite observation selection helpers, including published quality context that distinguishes original Datapool metadata from the public SQLite access projection.

## 2.13.1

### Patch Changes

- f2033b4: Update dependencies: `@ankhorage/contracts`.

## 2.13.0

### Minor Changes

- e513f9f: Add a server-side ODIM HDF5 decoder for MeteoSwiss PRECIP and CombiPrecip radar assets.

### Patch Changes

- 4a73d1d: Add explicit bounded binary endpoint responses.

## 2.12.5

### Patch Changes

- 1861c98: Deduplicate the endpoint test runner data contract value guard.

## 2.12.4

### Patch Changes

- 388aa61: Update dependencies: `@ankhorage/contracts`.

## 2.12.3

### Patch Changes

- d5abc54: Update dependencies: `@ankhorage/contracts`.

## 2.12.2

### Patch Changes

- e3406f5: Update dependencies: `@ankhorage/contracts`.

## 2.12.1

### Patch Changes

- 17ea1e4: Update dependencies: `@ankhorage/contracts`.

## 2.12.0

### Minor Changes

- fe59293: Add the public BAFU NAWA Trend water-quality source: a GraphQL descriptor for measurements, stations and parameters, bounded sampling-window requests, official CSV file URLs, and response and value readers that keep non-detects, gaps and source attribution intact.

## 2.11.0

### Minor Changes

- 969b97b: Add the public, read-only BAFU hydrological observations data source: station metadata, bounded historical time series and provisional live water level, discharge and temperature requests with result mapping and source attribution.

## 2.10.0

### Minor Changes

- 6ece9a1: Add the read-only Eawag Datalakes descriptor and result mappers for Swiss lake dataset discovery,
  variables, JSON downloads and latest values, keeping per-dataset license, attribution, source
  timestamps, units and the difference between missing, invalid, stale and zero readings.

## 2.9.0

### Minor Changes

- 7ec38fd: Add read-only opendata.swiss dataset discovery: a credential-free CKAN `package_search`/`package_show` descriptor and a provenance-preserving dataset mapper with publisher, per-distribution terms of use, formats, and links.

## 2.8.0

### Minor Changes

- 30ffc52: Add credential-free MeteoSwiss data sources: SwissMetNet station discovery, station CSV retrieval
  and mapping with observed times, source units and distinct missing, invalid and stale states, and
  radar precipitation HDF5 asset discovery. Radar raster retrieval and decoding are not included.

## 2.7.0

### Minor Changes

- 16c8bf7: Add read-only descriptors for geo.admin.ch REST feature discovery and WMS layers and for Canton of Zurich hydrometric station metadata, with mappers that keep source identifiers, CRS, units, and attribution.

## 2.6.22

### Patch Changes

- a472766: Update dependencies: `@ankhorage/contracts`.

## 2.6.21

### Patch Changes

- c003971: Update dependencies: `@ankhorage/contracts`.

## 2.6.20

### Patch Changes

- 5cdff80: Update dependencies: `@ankhorage/contracts`.

## 2.6.19

### Patch Changes

- 8500401: Update dependencies: `@ankhorage/contracts`.

## 2.6.18

### Patch Changes

- f83a501: Update dependencies: `@ankhorage/contracts`.

## 2.6.17

### Patch Changes

- b509503: Update dependencies: `@ankhorage/contracts`.

## 2.6.16

### Patch Changes

- 403ec7e: Update dependencies: `@ankhorage/contracts`.

## 2.6.15

### Patch Changes

- 1cb01b9: Update dependencies: `@ankhorage/contracts`.

## 2.6.14

### Patch Changes

- bbc00f9: Update dependencies: `@ankhorage/contracts`.

## 2.6.13

### Patch Changes

- 4e28b91: Update dependencies: `@ankhorage/contracts`.

## 2.6.12

### Patch Changes

- 1caf397: Update dependencies: `@ankhorage/contracts`.

## 2.6.11

### Patch Changes

- f5a7c79: Update dependencies: `@ankhorage/contracts`.

## 2.6.10

### Patch Changes

- 72d94aa: Update dependencies: `@ankhorage/contracts`.

## 2.6.9

### Patch Changes

- 7e7e919: Update dependencies: `@ankhorage/contracts`.

## 2.6.8

### Patch Changes

- 45004db: Update dependencies: `@ankhorage/contracts`.

## 2.6.7

### Patch Changes

- a05dd37: Update dependencies: `@ankhorage/contracts`.

## 2.6.6

### Patch Changes

- 07bb945: Update dependencies: `@ankhorage/contracts`.

## 2.6.5

### Patch Changes

- 9e684bd: Update dependencies: `@ankhorage/contracts`.

## 2.6.4

### Patch Changes

- 1cc7859: Update dependencies: `@ankhorage/contracts`.

## 2.6.3

### Patch Changes

- a7687c4: Update dependencies: `@ankhorage/contracts`.

## 2.6.2

### Patch Changes

- 7bec1ff: Update dependencies: `@ankhorage/contracts`.

## 2.6.1

### Patch Changes

- b213d95: Update dependencies: `@ankhorage/contracts`.

## 2.6.0

### Minor Changes

- 6b97a62: Add read-only LINDAS Zefix Open Data company discovery by canton and municipality through predefined bounded queries.

## 2.5.10

### Patch Changes

- bbfec07: Update dependencies: `@ankhorage/contracts`.
- 2f30edf: Update dependencies: `@ankhorage/contracts`.

## 2.5.9

### Patch Changes

- a311218: Update dependencies: `@ankhorage/contracts`.

## 2.5.8

### Patch Changes

- a13b1b3: Update dependencies: `@ankhorage/contracts`.

## 2.5.7

### Patch Changes

- 5673922: Update dependencies: `@ankhorage/contracts`.

## 2.5.6

### Patch Changes

- c393cf1: Update dependencies: `@ankhorage/contracts`.

## 2.5.5

### Patch Changes

- 5cee9e6: Update dependencies: `@ankhorage/contracts`.

## 2.5.4

### Patch Changes

- 3ab17a0: Update dependencies: `@ankhorage/contracts`.

## 2.5.3

### Patch Changes

- cae1dfa: Update dependencies: `@ankhorage/contracts`.

## 2.5.2

### Patch Changes

- 2186763: Update dependencies: `@ankhorage/contracts`.

## 2.5.1

### Patch Changes

- 258bfc9: Update dependencies: `@ankhorage/contracts`.

## 2.5.0

### Minor Changes

- 8644289: Expose the Zefix read-only legal-form endpoint and its typed acquisition projection.

### Patch Changes

- 038d467: Update dependencies: `@ankhorage/contracts`.

## 2.4.5

### Patch Changes

- f1fe1ae: Update dependencies: `@ankhorage/contracts`.

## 2.4.4

### Patch Changes

- 1724a88: Update dependencies: `@ankhorage/contracts`.

## 2.4.3

### Patch Changes

- f1f2557: Update dependencies: `@ankhorage/contracts`.

## 2.4.2

### Patch Changes

- 6cf6bef: Update dependencies: `@ankhorage/contracts`.

## 2.4.1

### Patch Changes

- 18933ba: Update dependencies: `@ankhorage/contracts`.

## 2.4.0

### Minor Changes

- 36990ab: Add portable Zefix company search and UID lookup descriptors plus a safe company result mapper.
- 2ff9586: Add a credential-safe, one-request Zefix PublicREST Basic authentication check built on the existing REST executor.

### Patch Changes

- adb9dbd: Update Ankhorage dependencies: `@ankhorage/contracts`.
- e8396af: Update Ankhorage dependencies: `@ankhorage/contracts`.
- b191642: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 34694a2: Update Ankhorage dependencies: `@ankhorage/contracts`.
- c7a6a0d: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.3.0

### Minor Changes

- fdf4977: Expose complete public Zefix PublicREST v2.7.2.4 TypeScript wire contracts, including all documented schemas and typed operation responses.

## 2.2.5

### Patch Changes

- 930330c: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.2.4

### Patch Changes

- 501ce3b: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.2.3

### Patch Changes

- b0ba10d: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.2.2

### Patch Changes

- bf907c7: Isolate Node-only Flow handle HMAC code from browser and React Native root exports.

## 2.2.1

### Patch Changes

- ce6c795: Fix the browser root export for Expo Metro and React Native Web consumers.

## 2.2.0

### Minor Changes

- 83e5b71: Expose credential-free API operation descriptors for Flow capability registries.

### Patch Changes

- 7649abd: Add canonical authored repository metadata for organization-wide tooling and documentation consumers.
- 8e84acb: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 83b1385: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.1.13

### Patch Changes

- 2a9e82c: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.1.12

### Patch Changes

- cc75a62: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.1.11

### Patch Changes

- 19ed873: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.1.10

### Patch Changes

- ce8e24c: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.1.9

### Patch Changes

- f7f41c5: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.1.8

### Patch Changes

- 9f0f6fd: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.1.7

### Patch Changes

- b5ce0d6: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.1.6

### Patch Changes

- 92bbf25: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.1.5

### Patch Changes

- 66db429: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.1.4

### Patch Changes

- 8f1af2d: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.1.3

### Patch Changes

- 2097667: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.1.2

### Patch Changes

- 2cd5bf9: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.1.1

### Patch Changes

- c067f7a: Migrate the published capability catalog to the Contracts 26 capability contract.

## 2.1.0

### Minor Changes

- 0c89a77: Publish the canonical Data Sources capability catalog and public capabilities entrypoint.

## 2.0.40

### Patch Changes

- 1a3d3b8: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.39

### Patch Changes

- 7e639bd: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.38

### Patch Changes

- 3b9b4cb: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.37

### Patch Changes

- 97e4e19: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.36

### Patch Changes

- 7c51a13: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.35

### Patch Changes

- 5003e74: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.34

### Patch Changes

- 1f1dd58: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.33

### Patch Changes

- de9f65d: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.32

### Patch Changes

- 0d4478d: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.31

### Patch Changes

- 9bb2965: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.30

### Patch Changes

- d321c11: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.29

### Patch Changes

- ce7d5e4: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.

## 2.0.28

### Patch Changes

- 59f3802: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.27

### Patch Changes

- 3e6ea18: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.26

### Patch Changes

- 918ceb1: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.25

### Patch Changes

- 682ce9a: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.24

### Patch Changes

- 1dbc8cb: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.23

### Patch Changes

- 4fc58c9: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.22

### Patch Changes

- db3a000: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.21

### Patch Changes

- 5cf8c32: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.20

### Patch Changes

- 53fe17a: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.19

### Patch Changes

- 4c08892: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.18

### Patch Changes

- 7b98844: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.17

### Patch Changes

- d40f0a6: Keep repository-only Renovate configuration out of published documentation.
- 8e78e7d: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.
- fe618ba: Update dependencies from Renovate pull request #109.
- 41f38bd: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 0e30b33: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 0695721: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 81c6842: Update Ankhorage dependencies: `@ankhorage/contracts`.
- e251cc0: Update Ankhorage dependencies: `@ankhorage/contracts`.
- ef1c445: Update Ankhorage dependencies: `@ankhorage/contracts`.
- aae5f77: Update Ankhorage dependencies: `@ankhorage/contracts`.
- c2b8e7d: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/devtools`.
- d716558: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 0fc3a60: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 7f900d2: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 0caeb5a: Update Ankhorage dependencies: `@ankhorage/contracts`.
- e0cf4f7: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 2550002: Update Ankhorage dependencies: `@ankhorage/contracts`.
- daa480d: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 32b9b98: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 8d981f3: Update Ankhorage dependencies: `@ankhorage/contracts`.
- edcf768: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 1c83ad1: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.
- 163ff48: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.
- 19749b7: Update Ankhorage dependencies: `@ankhorage/contracts`.
- e800aae: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.
- ed130e6: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 11d3b01: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.
- c6bd412: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.
- 40fdb8c: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.
- c73ec9b: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 253b379: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 99901bc: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 353bcad: Update Ankhorage dependencies: `@ankhorage/contracts`.
- b7c73f8: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 5386976: Update Ankhorage dependencies: `@ankhorage/contracts`.
- a3088c3: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.
- 7990a17: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.
- 4d83a3a: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.
- 15c5973: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.16

### Patch Changes

- e5ff30b: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.15

### Patch Changes

- ea1d7ed: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.14

### Patch Changes

- 27f27aa: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.13

### Patch Changes

- 15ac178: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.12

### Patch Changes

- 999852a: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.11

### Patch Changes

- a7f0dab: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.10

### Patch Changes

- c952efe: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.9

### Patch Changes

- 4fbcf6b: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.8

### Patch Changes

- b51724e: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.7

### Patch Changes

- cdde140: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.6

### Patch Changes

- f383787: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.5

### Patch Changes

- 43264ba: Scope OpenAPI documents discovered at a shared origin root to the service path requested by the caller.

## 2.0.4

### Patch Changes

- df33b5d: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 9a453db: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.3

### Patch Changes

- 0aeb045: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.2

### Patch Changes

- de171cc: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 2.0.1

### Patch Changes

- 1a59139: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.

## 2.0.0

### Major Changes

- 5be6ff8: Consume canonical Contracts v8 API definitions directly, execute external REST and GraphQL APIs without database projection, and remove the generated-API data-source surface.

## 1.0.1

### Patch Changes

- 20ed34c: Validate generated API collection fields and explicit primary-key references in the owning data-source package so Studio and other callers can consume one canonical diagnostic surface.

## 1.0.0

### Major Changes

- c540b7f: Adopt the canonical API source taxonomy, normalize generated API desired state directly from `@ankhorage/contracts`, and remove the legacy managed API source surface.

## 0.6.0

### Minor Changes

- 4922dcd: Add transport-injected OpenAPI URL discovery and GraphQL introspection primitives for canonical external data-source authoring.

## 0.5.5

### Patch Changes

- d3b1d6a: Expose the Ankh provider through the canonical `./cli` package entrypoint.

## 0.5.4

### Patch Changes

- a3583c8: Declare the package-relative Ankh provider entry and its implemented capabilities.

## 0.5.3

### Patch Changes

- 2188199: Update package metadata.

## 0.5.2

### Patch Changes

- 6436cf9: Expose data-source inspection, validation, test, and normalization commands through an Ankh provider manifest.

## 0.5.1

### Patch Changes

- 84abe70: Update CONTRACTS & update docs

## 0.5.0

### Minor Changes

- 5a52064: Add a headless endpoint test runner with dry-run request building, injected fetch execution, credential resolution, response parsing, and structured diagnostics.

## 0.4.0

### Minor Changes

- bc25acb: Add a headless endpoint test runner with dry-run request building, injected fetch execution, credential resolution, response parsing, and structured diagnostics.

## 0.3.0

### Minor Changes

- f4266e8: Add managed API generation helpers that derive normalized database endpoint and CRUD operation configs from provider-neutral adapter references and collection definitions.

## 0.2.0

### Minor Changes

- 504dc55: Add dependency-free GraphQL introspection normalization helpers and serializable GraphQL operation modeling.

## 0.1.0

### Minor Changes

- a52311c: Add manual REST data-source definition helpers with normalization and structured diagnostics.
- 84ddd56: Add dependency-free OpenAPI JSON import helpers that normalize paths, operations, parameters, requests, responses, schemas, and diagnostics into shared Ankhorage data-source contracts.
- bee5b37: Establish the package baseline, ownership boundaries, shared contracts dependency, and initial smoke-tested public API.
