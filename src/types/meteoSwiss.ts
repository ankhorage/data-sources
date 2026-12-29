/** Attribution and provenance that must accompany reused MeteoSwiss data. */
export interface MeteoSwissSource {
  readonly attribution: 'Source: MeteoSwiss';
  readonly license: 'CC-BY-4.0';
  readonly provider: 'meteoswiss';
  readonly termsUrl: string;
}

/** One file published as a STAC asset, preserved without downloading it. */
export interface MeteoSwissAsset {
  readonly href: string;
  /** Stable asset key, which is the published file name. */
  readonly id: string;
  /** STAC `file:checksum` multihash, verbatim. */
  readonly checksum?: string;
  readonly created?: string;
  readonly mediaType?: string;
  readonly updated?: string;
}

/** A downloaded asset with the HTTP validators supplied by the host's fetch, when available. */
export interface MeteoSwissFile extends MeteoSwissAsset {
  readonly etag?: string;
  readonly lastModified?: string;
}

export interface MeteoSwissSmnStation {
  readonly assets: readonly MeteoSwissAsset[];
  readonly latitude: number;
  readonly longitude: number;
  /** Stable STAC item identifier, for example `ber`. */
  readonly stationId: string;
  readonly name?: string;
  /** STAC item update time; not an observation time. */
  readonly updated?: string;
}

export interface MeteoSwissSmnStationsResult {
  /** Items that lacked an identifier or a point geometry. */
  readonly rejectedItemCount: number;
  readonly source: MeteoSwissSource;
  readonly stations: readonly MeteoSwissSmnStation[];
  /** Pass as the `cursor` value to read the next page. */
  readonly nextCursor?: string;
}

/** One row of the published SwissMetNet parameter dictionary. */
export interface MeteoSwissParameter {
  readonly parameterId: string;
  readonly dataType?: string;
  readonly decimals?: number;
  readonly description?: string;
  readonly granularity?: string;
  readonly group?: string;
  readonly unit?: string;
}

/** `missing` and `invalid` values never carry a number, so neither can be mistaken for zero. */
export type MeteoSwissValue = {
  readonly parameterId: string;
  readonly description?: string;
  /** Exact CSV field token, including whitespace/quoting; omitted when the column is absent. */
  readonly rawValue?: {
    readonly representation: 'csv-field';
    readonly value: string;
  };
  readonly unit?: string;
} & (
  | { readonly raw: string; readonly status: 'invalid' }
  | { readonly status: 'measured'; readonly value: number }
  | { readonly status: 'missing' }
);

export interface MeteoSwissSmnReading {
  /** Whether the reference time is older than the caller's limit; `unknown` without a limit. */
  readonly freshness: 'current' | 'stale' | 'unknown';
  /** Published UTC reference timestamp as ISO 8601. */
  readonly referenceTime: string;
  readonly stationAbbreviation: string;
  readonly values: readonly MeteoSwissValue[];
}

export interface MeteoSwissSmnReadingsResult {
  readonly file: MeteoSwissFile;
  readonly granularity: 'd' | 'h' | 'm' | 't' | 'y';
  readonly readings: readonly MeteoSwissSmnReading[];
  /** MeteoSwiss stamps `t` and `h` at the interval end, and `d`, `m`, `y` at its start. */
  readonly referenceTimeMarks: 'interval-end' | 'interval-start';
  /** One-based file lines without a station or a valid UTC timestamp. */
  readonly rejectedLines: readonly number[];
  readonly source: MeteoSwissSource;
}

/** One radar precipitation HDF5 file. Raster content is not decoded. */
export interface MeteoSwissRadarAsset extends MeteoSwissAsset {
  readonly product: 'combiprecip' | 'precip' | 'precip-side-view' | 'unknown';
  readonly accumulationMinutes?: number;
  /** UTC product time encoded in the file name. */
  readonly productTime?: string;
  /** CombiPrecip quality code from the file name, 0 to 9, where 9 is best. */
  readonly qualityCode?: number;
  readonly unit?: 'mm' | 'mm/h';
}

export interface MeteoSwissRadarDay {
  readonly assets: readonly MeteoSwissRadarAsset[];
  /** STAC item identifier, for example `20261226-ch`. */
  readonly itemId: string;
  /** End of the provider's rolling retention window for this item. */
  readonly expires?: string;
  readonly updated?: string;
}

export interface MeteoSwissRadarResult {
  readonly days: readonly MeteoSwissRadarDay[];
  readonly rejectedItemCount: number;
  readonly source: MeteoSwissSource;
  readonly nextCursor?: string;
}

/** One requested cell in the ODIM data matrix, with row zero at the published raster origin. */
export interface MeteoSwissRadarGridSelection {
  readonly column: number;
  readonly row: number;
}

/** A monitoring location in WGS84 longitude and latitude. */
export interface MeteoSwissRadarWgs84Selection {
  readonly latitude: number;
  readonly longitude: number;
}

/** Select either an already known matrix cell or a WGS84 monitoring location. */
export type MeteoSwissRadarSelection = MeteoSwissRadarGridSelection | MeteoSwissRadarWgs84Selection;

/** A decoded cell retains ODIM's distinct no-data and below-detection-limit markers. */
export type MeteoSwissRadarGridValue =
  | { readonly raw: number; readonly status: 'invalid' }
  | { readonly raw: number; readonly status: 'measured'; readonly value: number }
  | { readonly raw: number; readonly status: 'zero'; readonly value: 0 }
  | { readonly status: 'missing' }
  | { readonly status: 'undetect' };

/** A bounded ODIM matrix sample with its requested WGS84 location when supplied. */
export interface MeteoSwissRadarGridSample extends MeteoSwissRadarGridSelection {
  readonly value: MeteoSwissRadarGridValue;
  readonly location?: MeteoSwissRadarWgs84Selection;
}

/** Spatial metadata published by MeteoSwiss in the ODIM `/where` group. */
export interface MeteoSwissRadarGrid {
  readonly columns: number;
  readonly corners: {
    readonly lowerLeft: MeteoSwissRadarWgs84Selection;
    readonly lowerRight: MeteoSwissRadarWgs84Selection;
    readonly upperLeft: MeteoSwissRadarWgs84Selection;
    readonly upperRight: MeteoSwissRadarWgs84Selection;
  };
  readonly crs: 'EPSG:2056';
  readonly projection: string;
  readonly rows: number;
  readonly xScaleMeters: number;
  readonly yScaleMeters: number;
}

/** One quality value preserved from the product-specific ODIM `/how/MeteoSwiss` metadata. */
export interface MeteoSwissRadarQuality {
  readonly name: string;
  readonly value: number | string;
}

/** Caller-owned bytes and source asset supplied to the server-side ODIM decoder. */
export interface MeteoSwissRadarDecodeInput {
  readonly asset: MeteoSwissAsset;
  readonly bytes: Uint8Array;
  readonly selections?: readonly MeteoSwissRadarSelection[];
}

/** Metadata and bounded cell samples decoded from one MeteoSwiss precipitation ODIM HDF5 asset. */
export interface MeteoSwissRadarDecodeResult {
  readonly asset: MeteoSwissAsset;
  readonly grid: MeteoSwissRadarGrid;
  readonly interval: {
    readonly end: string;
    readonly start: string;
  };
  readonly product: 'combiprecip' | 'precip';
  readonly quality: readonly MeteoSwissRadarQuality[];
  readonly samples: readonly MeteoSwissRadarGridSample[];
  readonly source: MeteoSwissSource;
  readonly unit: 'mm' | 'mm/h';
  readonly accumulationMinutes?: number;
}
