import type {
  GeoAdminFeature,
  GeoAdminFeatureResult,
  GeoAdminLayerMetadata,
  GeoAdminSpatialReference,
} from '../../types/geodata.js';

/***
 * Map one geo.admin.ch GeoJSON feature into a result that keeps source IDs, CRS, and attribution.
 *
 * `spatialReference` must be the `sr` value of the request, because the feature does not state it.
 * Returns `undefined` when the record lacks its layer or feature identifier. Feature ID `0` is valid.
 */
export function mapGeoAdminFeature(
  input: MapGeoAdminFeatureInput,
): GeoAdminFeatureResult | undefined {
  const { wire, spatialReference, layer } = input;
  if (wire.layerBodId === undefined || wire.layerBodId === '') return undefined;
  if (wire.featureId === undefined || wire.featureId === '') return undefined;

  const attributes = layer?.layerBodId === wire.layerBodId ? layer.attributes : undefined;
  return {
    provider: 'geo.admin.ch',
    layerId: wire.layerBodId,
    featureId: wire.featureId,
    crs: `EPSG:${spatialReference}`,
    termsUrl: 'https://www.geo.admin.ch/en/general-terms-of-use-fsdi',
    wire,
    ...(wire.geometry === undefined ? {} : { geometry: wire.geometry }),
    ...(attributes?.dataOwner === undefined ? {} : { attribution: attributes.dataOwner }),
    ...(attributes?.dataStatus === undefined ? {} : { dataStatus: attributes.dataStatus }),
  };
}

interface MapGeoAdminFeatureInput {
  readonly spatialReference: GeoAdminSpatialReference;
  readonly wire: GeoAdminFeature;
  readonly layer?: GeoAdminLayerMetadata;
}
