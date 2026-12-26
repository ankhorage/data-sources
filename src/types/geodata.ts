import type { DataContractValue } from '@ankhorage/contracts/data';

/** Spatial reference codes that the geo.admin.ch REST feature services accept as `sr`. */
export type GeoAdminSpatialReference = '2056' | '3857' | '4326' | '21781';

/** One GeoJSON-format feature as published by geo.admin.ch identify, find, and get-feature calls. */
export interface GeoAdminFeature {
  readonly featureId?: number | string;
  readonly geometry?: DataContractValue;
  readonly layerBodId?: string;
  readonly layerName?: string;
  readonly properties?: Readonly<Record<string, DataContractValue>>;
}

/** The subset of one geo.admin.ch layer-metadata record that carries attribution and freshness. */
export interface GeoAdminLayerMetadata {
  readonly layerBodId: string;
  readonly attributes?: {
    readonly dataOwner?: string;
    readonly dataStatus?: string;
  };
}

/** A geo.admin.ch feature with its source identifiers, CRS, and attribution kept together. */
export interface GeoAdminFeatureResult {
  readonly crs: `EPSG:${GeoAdminSpatialReference}`;
  readonly featureId: number | string;
  readonly layerId: string;
  readonly provider: 'geo.admin.ch';
  readonly termsUrl: string;
  /** Exact provider record. */
  readonly wire: GeoAdminFeature;
  /** Data owner published for the layer. Absent when no matching layer metadata was supplied. */
  readonly attribution?: string;
  /** Layer data status exactly as published. It is not a measurement time. */
  readonly dataStatus?: string;
  readonly geometry?: DataContractValue;
}

/** One GeoJSON station record from the Canton of Zurich hydrometric WFS layer. */
export interface ZurichHydrometricStationFeature {
  readonly properties: Readonly<Record<string, DataContractValue>>;
  readonly geometry?: null | {
    readonly coordinates: readonly number[];
    readonly type: string;
  };
}

/** A published measuring programme of a station. It describes what is measured, not a reading. */
export interface ZurichHydrometricParameter {
  /** Source column group: water level or discharge (`w`), temperature (`t`), precipitation (`n`). */
  readonly code: 'n' | 't' | 'w';
  readonly name: string;
  /** Source periodicity value. The dataset does not publish its time unit. */
  readonly periodicity?: number;
  readonly publicationUrl?: string;
  readonly unit?: string;
  readonly validFrom?: string;
  readonly validTo?: string;
}

/** Station coordinates in one stated coordinate reference system. */
export interface ZurichHydrometricPosition {
  readonly crs: string;
  readonly x: number;
  readonly y: number;
}

/** Portable station metadata. It never contains measurements. */
export interface ZurichHydrometricStation {
  readonly attribution: string;
  readonly parameters: readonly ZurichHydrometricParameter[];
  readonly provider: 'canton-zurich';
  readonly recordType: 'station-metadata';
  /** Source station code (`code_eindeutig`). */
  readonly stationId: string;
  readonly termsUrl: string;
  /** Exact provider record. */
  readonly wire: ZurichHydrometricStationFeature;
  /** Swiss LV95 coordinates published as station attributes. */
  readonly lv95?: ZurichHydrometricPosition;
  readonly name?: string;
  readonly operator?: string;
  /** Point geometry in the CRS declared by the WFS response. */
  readonly position?: ZurichHydrometricPosition;
  readonly status?: string;
  readonly waterBody?: string;
}
