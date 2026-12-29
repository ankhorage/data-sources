import type {
  DatalakesDatasetResult,
  DatalakesDownload,
  DatalakesObservationResult,
  DatalakesValueSeries,
  DatalakesVariableResult,
  DatalakesWireValue,
} from '../../types/datalakes.js';

import { projectDatalakesObservations } from './projectDatalakesObservations.js';
import { deriveDatalakesFreshness } from './utils/deriveDatalakesFreshness.js';
import { toDatalakesValue } from './utils/toDatalakesValue.js';

/***
 * Map one Datalakes JSON file download into series that keep the dataset's attribution.
 *
 * Projects format-2 flat tables only when site, time and variable metadata are unambiguous.
 * Nested or mismatched dimensions remain explicitly unresolved; array lengths never establish
 * a matrix's dimension order. Repeated timestamps retain their source index and depth coordinates.
 * Rows retain decoded raw scalars, quality masks, units and dataset attribution. Model output stays
 * classified as model output; format_version is not a model version.
 *
 * Source timestamps and units are unchanged. Returns `undefined` when the download belongs to a
 * different dataset than the supplied metadata.
 */
export function mapDatalakesObservationResult(input: {
  readonly asOf: string;
  readonly dataset: DatalakesDatasetResult;
  readonly download: DatalakesDownload;
  readonly variables?: readonly DatalakesVariableResult[];
}): DatalakesObservationResult | undefined {
  const { download } = input;
  const { dataset } = input.dataset;
  if (download.dataset.id !== dataset.id) return undefined;

  const parameters = new Map(Object.entries(download.parameters));
  const series = Object.entries(download.data).map(([axis, values]) => {
    const parameter = parameters.get(axis);
    const variable = input.variables?.find(
      (result) => result.variable.datasetId === dataset.id && result.variable.axis === axis,
    )?.variable;
    return {
      axis,
      isTime: parameter?.is_time === true,
      values: toSeries(values),
      ...(parameter?.name ? { name: parameter.name } : {}),
      ...(parameter?.netcdf_name ? { sourceName: parameter.netcdf_name } : {}),
      ...(parameter?.unit ? { unit: parameter.unit } : {}),
      ...(variable === undefined ? {} : { variable }),
    };
  });

  return {
    provider: 'datalakes',
    wire: download,
    dataset,
    fileId: download.dataset.file_id,
    timeSpan: {
      ...(download.dataset.start ? { start: download.dataset.start } : {}),
      ...(download.dataset.end ? { end: download.dataset.end } : {}),
    },
    freshness: deriveDatalakesFreshness({
      latest: download.dataset.end,
      maxAgeSeconds: dataset.maxAgeSeconds,
      asOf: input.asOf,
    }),
    series,
    projection: projectDatalakesObservations(input),
    ...(download.time_encoding ? { timeEncoding: download.time_encoding } : {}),
  };
}

/*** Classifies every scalar of a possibly multi-dimensional axis while keeping its shape. */
function toSeries(value: DatalakesWireValue): DatalakesValueSeries {
  return value !== null && typeof value === 'object'
    ? value.map(toSeries)
    : toDatalakesValue(value);
}
