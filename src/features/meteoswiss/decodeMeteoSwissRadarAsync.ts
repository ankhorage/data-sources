import * as h5wasm from 'h5wasm';

import type {
  MeteoSwissRadarDecodeInput,
  MeteoSwissRadarDecodeResult,
  MeteoSwissRadarGrid,
  MeteoSwissRadarGridSample,
  MeteoSwissRadarGridValue,
  MeteoSwissRadarQuality,
  MeteoSwissRadarWgs84Selection,
} from '../../types/meteoSwiss.js';

import { METEOSWISS_SOURCE } from './constants/meteoSwiss.js';
import { resolveMeteoSwissRadarSelections } from './resolveMeteoSwissRadarSelections.js';
import { odimAttributes } from './utils/odimAttributes.js';

const DATASET_PATH = '/dataset1/data1/data';
const DATA_WHAT_PATH = '/dataset1/data1/what';
const DATASET_WHAT_PATH = '/dataset1/what';
const HOW_PATH = '/how/MeteoSwiss';
const WHERE_PATH = '/where';
const MAX_SELECTIONS = 100;

/***
 * Decode caller-supplied ODIM HDF5 bytes for one MeteoSwiss PRECIP or CombiPrecip product.
 *
 * The decoder uses HDF5 metadata, rather than the file name, for product, scale, time, and
 * no-data semantics. Selections are bounded matrix cells or WGS84 locations in the published grid.
 */
export async function decodeMeteoSwissRadarAsync(
  input: MeteoSwissRadarDecodeInput,
): Promise<MeteoSwissRadarDecodeResult> {
  assertSelectionCount(input.selections);
  await h5wasm.ready;
  const fileSystem = h5wasm.FS;
  if (fileSystem === null) throw new TypeError('HDF5 decoder filesystem is unavailable.');

  const path = `/meteoswiss-radar-${crypto.randomUUID()}.h5`;
  fileSystem.writeFile(path, input.bytes);

  try {
    const file = new h5wasm.File(path, 'r');
    try {
      return decodeFile(file, input);
    } finally {
      file.close();
    }
  } catch (error) {
    throw new TypeError(
      `Invalid MeteoSwiss ODIM HDF5 asset: ${error instanceof Error ? error.message : 'unreadable HDF5 content'}`,
      { cause: error },
    );
  } finally {
    fileSystem.unlink(path);
  }
}

/*** Decode the documented ODIM groups after h5wasm has opened the caller-owned bytes. */
function decodeFile(
  file: h5wasm.File,
  input: MeteoSwissRadarDecodeInput,
): MeteoSwissRadarDecodeResult {
  const data = requireDataset(file, DATASET_PATH);
  const dataWhat = requireGroup(file, DATA_WHAT_PATH);
  const datasetWhat = requireGroup(file, DATASET_WHAT_PATH);
  const how = requireGroup(file, HOW_PATH);
  const where = requireGroup(file, WHERE_PATH);
  const [rows, columns] = requireRasterShape(data.shape);
  assertGridDimensions(where, rows, columns);
  const grid = readGrid(where, rows, columns);
  const selections = resolveMeteoSwissRadarSelections(grid, input.selections ?? []);
  const product = readProduct(how);
  const unit = readUnit(dataWhat, how, product);
  const gain = odimAttributes.finiteNumber(dataWhat, 'gain');
  const offset = odimAttributes.finiteNumber(dataWhat, 'offset');
  const nodata = odimAttributes.number(dataWhat, 'nodata');
  const undetect = odimAttributes.number(dataWhat, 'undetect');
  const interval = readInterval(datasetWhat);
  const samples = readSamples(data, selections, {
    gain,
    nodata,
    offset,
    undetect,
  });
  return {
    asset: input.asset,
    grid,
    interval,
    product,
    quality: readQuality(how),
    samples,
    source: METEOSWISS_SOURCE,
    unit,
    ...(product === 'combiprecip'
      ? {
          accumulationMinutes: Math.round(
            (Date.parse(interval.end) - Date.parse(interval.start)) / 60_000,
          ),
        }
      : {}),
  };
}
/*** Bound caller selection work before any HDF5 data slices are read. */
function assertSelectionCount(selections: readonly unknown[] | undefined): void {
  if (selections !== undefined && selections.length > MAX_SELECTIONS) {
    throw new RangeError(`At most ${MAX_SELECTIONS} radar grid selections are supported.`);
  }
}
/*** Require an ODIM group at the documented HDF5 path. */
function requireGroup(file: h5wasm.File, path: string): h5wasm.Group {
  const entry = file.get(path);
  if (!(entry instanceof h5wasm.Group)) throw new TypeError(`Missing ODIM group ${path}.`);
  return entry;
}
/*** Require the one two-dimensional raster dataset supported by these products. */
function requireDataset(file: h5wasm.File, path: string): h5wasm.Dataset {
  const entry = file.get(path);
  if (!(entry instanceof h5wasm.Dataset)) throw new TypeError(`Missing ODIM dataset ${path}.`);
  return entry;
}
/*** Validate the HDF5 matrix shape against the published ODIM `/where` dimensions. */
function requireRasterShape(shape: null | number[]): readonly [number, number] {
  const [rows, columns] = shape ?? [];
  if (
    shape?.length !== 2 ||
    rows === undefined ||
    columns === undefined ||
    !Number.isSafeInteger(rows) ||
    !Number.isSafeInteger(columns) ||
    rows <= 0 ||
    columns <= 0
  ) {
    throw new TypeError('ODIM raster must have two positive integer dimensions.');
  }
  return [rows, columns];
}
/*** Confirm that ODIM `/where` dimensions describe the decoded data matrix exactly. */
function assertGridDimensions(where: h5wasm.Group, rows: number, columns: number): void {
  if (readDimension(where, 'xsize') !== columns || readDimension(where, 'ysize') !== rows) {
    throw new TypeError('ODIM grid dimensions do not match the raster dataset.');
  }
}

/*** Read the published Swiss LV95 grid metadata after its dimensions have been validated. */
function readGrid(where: h5wasm.Group, rows: number, columns: number): MeteoSwissRadarGrid {
  return {
    columns,
    crs: 'EPSG:2056',
    corners: {
      lowerLeft: readCorner(where, 'LL'),
      lowerRight: readCorner(where, 'LR'),
      upperLeft: readCorner(where, 'UL'),
      upperRight: readCorner(where, 'UR'),
    },
    projection: readProjection(where),
    rows,
    xScaleMeters: odimAttributes.finiteNumber(where, 'xscale'),
    yScaleMeters: odimAttributes.finiteNumber(where, 'yscale'),
  };
}

/*** Read one ODIM WGS84 raster corner without replacing absent or invalid metadata. */
function readCorner(where: h5wasm.Group, name: string): MeteoSwissRadarWgs84Selection {
  const latitude = odimAttributes.finiteNumber(where, `${name}_lat`);
  const longitude = odimAttributes.finiteNumber(where, `${name}_lon`);
  if (Math.abs(latitude) > 90 || Math.abs(longitude) > 180) {
    throw new TypeError(`ODIM ${name} corner is not a WGS84 position.`);
  }
  return { latitude, longitude };
}

/*** Read one positive, safely representable ODIM grid dimension. */
function readDimension(where: h5wasm.Group, name: string): number {
  const value = odimAttributes.optional(where, name);
  const dimension = typeof value === 'bigint' ? Number(value) : value;
  if (typeof dimension !== 'number' || !Number.isSafeInteger(dimension) || dimension <= 0) {
    throw new TypeError(`ODIM grid dimension ${name} must be a positive integer.`);
  }
  return dimension;
}
/*** Identify only the precipitation products documented by MeteoSwiss from ODIM producer metadata. */
function readProduct(how: h5wasm.Group): 'combiprecip' | 'precip' {
  const identifier = odimAttributes.string(how, ['PID', 'pid']);
  if (identifier === 'RZC') return 'precip';
  if (identifier.startsWith('CPC') || identifier.startsWith('CPCH')) return 'combiprecip';
  throw new TypeError(`Unsupported MeteoSwiss radar product ${identifier}.`);
}
/*** Validate the product-specific ODIM quantity and obtain its documented standard unit. */
function readUnit(
  dataWhat: h5wasm.Group,
  how: h5wasm.Group,
  product: 'combiprecip' | 'precip',
): 'mm' | 'mm/h' {
  const quantity = odimAttributes.string(dataWhat, ['quantity']);
  if (product === 'precip' && quantity !== 'RATE') {
    throw new TypeError(`PRECIP requires ODIM quantity RATE, received ${quantity}.`);
  }
  if (product === 'combiprecip' && quantity !== 'ACRR') {
    throw new TypeError(`CombiPrecip requires ODIM quantity ACRR, received ${quantity}.`);
  }

  const documentedUnit = product === 'precip' ? 'mm/h' : 'mm';
  const publishedUnit =
    odimAttributes.optionalString(dataWhat, ['unit']) ??
    odimAttributes.optionalString(how, ['data_unit']);
  if (publishedUnit !== undefined && publishedUnit !== documentedUnit) {
    throw new TypeError(`Unexpected ${product} unit ${publishedUnit}.`);
  }
  return documentedUnit;
}
/*** Parse the start and end dates supplied by the ODIM dataset group as UTC instants. */
function readInterval(group: h5wasm.Group): { readonly end: string; readonly start: string } {
  const start = toUtcTimestamp(
    odimAttributes.string(group, ['startdate']),
    odimAttributes.string(group, ['starttime']),
  );
  const end = toUtcTimestamp(
    odimAttributes.string(group, ['enddate']),
    odimAttributes.string(group, ['endtime']),
  );
  if (Date.parse(end) <= Date.parse(start))
    throw new TypeError('ODIM raster interval must be positive.');
  return { end, start };
}

/*** Convert documented YYYYMMDD and HHMMSS metadata into an ISO UTC timestamp. */
function toUtcTimestamp(date: string, time: string): string {
  if (!/^\d{8}$/.test(date) || !/^\d{6}$/.test(time)) {
    throw new TypeError('ODIM timestamps must use YYYYMMDD and HHMMSS.');
  }
  const value = new Date(
    Date.UTC(
      Number(date.slice(0, 4)),
      Number(date.slice(4, 6)) - 1,
      Number(date.slice(6, 8)),
      Number(time.slice(0, 2)),
      Number(time.slice(2, 4)),
      Number(time.slice(4, 6)),
    ),
  );
  const iso = value.toISOString();
  if (iso.slice(0, 4) !== date.slice(0, 4)) throw new TypeError('ODIM timestamp is invalid.');
  return iso;
}

/*** Read only bounded HDF5 cell slices and apply the documented gain and offset. */
function readSamples(
  data: h5wasm.Dataset,
  selections: readonly {
    readonly column: number;
    readonly row: number;
    readonly location?: MeteoSwissRadarWgs84Selection;
  }[],
  context: {
    readonly gain: number;
    readonly nodata: number;
    readonly offset: number;
    readonly undetect: number;
  },
): readonly MeteoSwissRadarGridSample[] {
  return selections.map((selection) => {
    const sampled = data.slice([
      [selection.row, selection.row + 1],
      [selection.column, selection.column + 1],
    ]);
    const raw = readSampledNumber(sampled);
    return { ...selection, value: toGridValue(raw, context) };
  });
}

/*** Convert the one-element HDF5 selection to a JavaScript number. */
function readSampledNumber(value: h5wasm.OutputData | null): number {
  if (
    value === null ||
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean' ||
    typeof value === 'bigint' ||
    Array.isArray(value) ||
    !('length' in value) ||
    value.length !== 1
  ) {
    throw new TypeError('ODIM raster sample must be one numeric value.');
  }
  const [sampled] = value;
  if (typeof sampled !== 'number') throw new TypeError('ODIM raster sample must be numeric.');
  return sampled;
}

/*** Keep ODIM no-data, below-detection-limit, zero, and invalid samples separate. */
function toGridValue(
  raw: number,
  context: {
    readonly gain: number;
    readonly nodata: number;
    readonly offset: number;
    readonly undetect: number;
  },
): MeteoSwissRadarGridValue {
  if (sameOdimNumber(raw, context.nodata)) return { status: 'missing' };
  if (sameOdimNumber(raw, context.undetect)) return { status: 'undetect' };
  if (!Number.isFinite(raw)) return { raw, status: 'invalid' };
  const value = raw * context.gain + context.offset;
  if (!Number.isFinite(value)) return { raw, status: 'invalid' };
  return value === 0 ? { raw, status: 'zero', value } : { raw, status: 'measured', value };
}

/*** Compare ODIM numeric sentinel values while preserving NaN sentinels. */
function sameOdimNumber(left: number, right: number): boolean {
  return left === right || (Number.isNaN(left) && Number.isNaN(right));
}

/*** Read the projection string required for the MeteoSwiss EPSG:2056 grid. */
function readProjection(where: h5wasm.Group): string {
  const projection = odimAttributes.string(where, ['projdef']);
  if (!projection.includes('+proj=somerc')) throw new TypeError('ODIM grid is not Swiss LV95.');
  return projection;
}

/*** Preserve product-quality metadata without inferring an undocumented quality scale. */
function readQuality(how: h5wasm.Group): readonly MeteoSwissRadarQuality[] {
  return ['quality', 'Qc', 'Qr', 'Qw'].flatMap((name) => {
    const value = odimAttributes.optional(how, name);
    return typeof value === 'string' || typeof value === 'number' ? [{ name, value }] : [];
  });
}
