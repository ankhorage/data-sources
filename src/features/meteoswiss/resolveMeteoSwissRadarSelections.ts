import proj4 from 'proj4';

import type {
  MeteoSwissRadarGrid,
  MeteoSwissRadarGridSelection,
  MeteoSwissRadarSelection,
  MeteoSwissRadarWgs84Selection,
} from '../../types/meteoSwiss.js';

// EPSG:2056 definition published at https://epsg.io/2056.proj4.
const EPSG_2056_PROJECTION =
  '+proj=somerc +lat_0=46.9524055555556 +lon_0=7.43958333333333 +k_0=1 +x_0=2600000 +y_0=1200000 +ellps=bessel +towgs84=674.374,15.056,405.346,0,0,0,0 +units=m +no_defs +type=crs';
// ODIM corner coordinates in the published assets are rounded WGS84 values.
const CORNER_TOLERANCE_METERS = 20;

/*** Resolve ODIM grid cells and WGS84 locations from the asset's projected corner metadata. */
export function resolveMeteoSwissRadarSelections(
  grid: MeteoSwissRadarGrid,
  selections: readonly MeteoSwissRadarSelection[],
): readonly (MeteoSwissRadarGridSelection & {
  readonly location?: MeteoSwissRadarWgs84Selection;
})[] {
  const origin = readGridOrigin(grid);
  return selections.map((selection) => {
    if ('latitude' in selection) {
      const cell = resolveLocation(selection, grid, origin);
      assertGridSelection(cell, grid);
      return { ...cell, location: selection };
    }
    assertGridSelection(selection, grid);
    return selection;
  });
}

/*** Validate the projected ODIM corners and infer the raster's upper-left boundary. */
function readGridOrigin(grid: MeteoSwissRadarGrid): { readonly x: number; readonly y: number } {
  const { lowerLeft, lowerRight, upperLeft, upperRight } = grid.corners;
  const ul = projectWgs84(grid.projection, upperLeft);
  const ur = projectWgs84(grid.projection, upperRight);
  const ll = projectWgs84(grid.projection, lowerLeft);
  const lr = projectWgs84(grid.projection, lowerRight);
  const corners = [
    { location: upperLeft, projected: ul },
    { location: upperRight, projected: ur },
    { location: lowerLeft, projected: ll },
    { location: lowerRight, projected: lr },
  ];
  if (
    corners.some(({ location, projected }) => {
      const official = projectWgs84(EPSG_2056_PROJECTION, location);
      return (
        Math.hypot(projected.x - official.x, projected.y - official.y) > CORNER_TOLERANCE_METERS
      );
    })
  ) {
    throw new TypeError('ODIM projection does not match EPSG:2056.');
  }
  const width = grid.columns * grid.xScaleMeters;
  const height = grid.rows * grid.yScaleMeters;
  const x = (ul.x + ll.x + ur.x - width + lr.x - width) / 4;
  const y = (ul.y + ur.y + ll.y + height + lr.y + height) / 4;
  const placements = [
    { expectedX: x, expectedY: y, projected: ul },
    { expectedX: x + width, expectedY: y, projected: ur },
    { expectedX: x, expectedY: y - height, projected: ll },
    { expectedX: x + width, expectedY: y - height, projected: lr },
  ];
  if (
    !Number.isFinite(x) ||
    !Number.isFinite(y) ||
    placements.some(
      ({ expectedX, expectedY, projected }) =>
        Math.hypot(projected.x - expectedX, projected.y - expectedY) > CORNER_TOLERANCE_METERS,
    )
  ) {
    throw new TypeError('ODIM raster corners do not match its grid dimensions and orientation.');
  }
  return { x, y };
}

/*** Project one WGS84 position with proj4 and reject unsupported projection metadata. */
function projectWgs84(
  projection: string,
  location: MeteoSwissRadarWgs84Selection,
): { readonly x: number; readonly y: number } {
  const [x, y] = proj4('EPSG:4326', projection, [location.longitude, location.latitude]);
  if (!Number.isFinite(x) || !Number.isFinite(y)) {
    throw new TypeError('ODIM projection could not resolve a WGS84 position.');
  }
  return { x, y };
}

/*** Resolve a WGS84 monitoring position to its ODIM row and column. */
function resolveLocation(
  location: MeteoSwissRadarWgs84Selection,
  grid: MeteoSwissRadarGrid,
  origin: { readonly x: number; readonly y: number },
): MeteoSwissRadarGridSelection {
  if (
    !Number.isFinite(location.latitude) ||
    !Number.isFinite(location.longitude) ||
    Math.abs(location.latitude) > 90 ||
    Math.abs(location.longitude) > 180
  ) {
    throw new TypeError('Radar location must be a finite WGS84 position.');
  }
  const { x, y } = projectWgs84(grid.projection, location);
  return {
    column: Math.floor((x - origin.x) / grid.xScaleMeters),
    row: Math.floor((origin.y - y) / grid.yScaleMeters),
  };
}

/*** Reject non-integer or out-of-coverage matrix selections before slicing the raster. */
function assertGridSelection(
  selection: MeteoSwissRadarGridSelection,
  grid: MeteoSwissRadarGrid,
): void {
  if (
    !Number.isSafeInteger(selection.row) ||
    !Number.isSafeInteger(selection.column) ||
    selection.row < 0 ||
    selection.row >= grid.rows ||
    selection.column < 0 ||
    selection.column >= grid.columns
  ) {
    throw new RangeError('Radar grid selection is outside published coverage.');
  }
}
