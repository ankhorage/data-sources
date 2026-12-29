import type {
  DatalakesDatasetResult,
  DatalakesDownload,
  DatalakesDownloadParameter,
  DatalakesProjectionIssue,
  DatalakesVariable,
  DatalakesVariableResult,
} from '../../types/datalakes.js';

/*** Validates provider format, complete flat alignment and unique variable identities before joining. */
export function validateDatalakesProjection(input: {
  readonly dataset: DatalakesDatasetResult;
  readonly download: DatalakesDownload;
  readonly variables?: readonly DatalakesVariableResult[];
}) {
  const { download, dataset } = input;
  if (download.format_version !== 2) return issue('unsupported-format');
  if (download.time_encoding !== 'Unix seconds since 1970-01-01T00:00:00Z') {
    return issue('unsupported-time-encoding');
  }
  const times = Object.entries(download.parameters).filter(([, parameter]) => parameter.is_time);
  const timeAxis = times.length === 1 ? times[0]?.[0] : undefined;
  if (timeAxis === undefined) return issue('ambiguous-time-axis');
  const timeValues = new Map(Object.entries(download.data)).get(timeAxis);
  if (!Array.isArray(timeValues) || timeValues.length === 0) return issue('unaligned-dimensions');
  const axes = Object.keys(download.data);
  const columns = axes.map((axis) => resolveColumn(input, axis, timeAxis, timeValues.length));
  const failure = columns.find((column) => 'reason' in column);
  if (failure !== undefined && 'reason' in failure) return failure;
  const resolved = columns.flatMap((column) => ('reason' in column ? [] : [column]));
  if (new Set(resolved.map(({ variable }) => variable.id)).size !== resolved.length) {
    return issue('unresolved-variable');
  }
  const { position } = dataset.dataset;
  if (
    !validPosition(position) ||
    resolved.some(({ variable }) => variable.parameterId === 3 || variable.parameterId === 4)
  )
    return issue('unresolved-site');
  return { dataset: dataset.dataset, download, columns: resolved, timeAxis, position };
}

/*** Resolves exactly one provider variable and rejects shapes or metadata that would require guessing. */
function resolveColumn(
  input: {
    readonly dataset: DatalakesDatasetResult;
    readonly download: DatalakesDownload;
    readonly variables?: readonly DatalakesVariableResult[];
  },
  axis: string,
  timeAxis: string,
  length: number,
) {
  const values = new Map(Object.entries(input.download.data)).get(axis);
  if (
    !Array.isArray(values) ||
    values.length !== length ||
    values.some((value) => value !== null && typeof value !== 'number' && typeof value !== 'string')
  ) {
    return issue('unaligned-dimensions', axis);
  }
  const variables = input.variables?.filter(
    ({ variable }) => variable.datasetId === input.dataset.dataset.id && variable.axis === axis,
  );
  const variable = variables?.length === 1 ? variables[0]?.variable : undefined;
  if (variable?.parameterId === undefined) return issue('unresolved-variable', axis);
  const parameter = new Map(Object.entries(input.download.parameters)).get(axis);
  if (!matchesParameter(variable, parameter, axis === timeAxis)) {
    return issue('conflicting-variable-metadata', axis);
  }
  return {
    variable,
    values: values.filter(
      (value): value is null | number | string =>
        value === null || typeof value === 'number' || typeof value === 'string',
    ),
  };
}

/*** Names the source ambiguity without fabricating any observation rows. */
function issue(
  reason: DatalakesProjectionIssue['reason'],
  axis?: string,
): DatalakesProjectionIssue {
  return { reason, ...(axis === undefined ? {} : { axis }) };
}

/*** Accepts only finite geographic coordinates explicitly supplied by dataset metadata. */
function validPosition(
  position: DatalakesDatasetResult['dataset']['position'],
): position is { readonly latitude: number; readonly longitude: number } {
  return (
    position !== undefined &&
    Number.isFinite(position.latitude) &&
    Math.abs(position.latitude) <= 90 &&
    Number.isFinite(position.longitude) &&
    Math.abs(position.longitude) <= 180
  );
}

/*** Requires download metadata to agree with the unique provider variable, including its time role. */
function matchesParameter(
  variable: DatalakesVariable,
  parameter: DatalakesDownloadParameter | undefined,
  isTime: boolean,
) {
  return (
    parameter !== undefined &&
    (variable.role === 'time') === isTime &&
    (variable.sourceName === undefined || parameter.netcdf_name === variable.sourceName) &&
    (variable.unit ?? '') === (parameter.unit ?? '')
  );
}
