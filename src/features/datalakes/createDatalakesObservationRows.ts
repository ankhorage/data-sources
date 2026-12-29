import type {
  DatalakesObservationCell,
  DatalakesObservationProjection,
  DatalakesObservationRow,
  DatalakesProjectionIssue,
} from '../../types/datalakes.js';

import { toDatalakesValue } from './utils/toDatalakesValue.js';
import type { validateDatalakesProjection } from './validateDatalakesProjection.js';

/*** Joins validated flat columns by source index, retaining depth and linked quality separately. */
export function createDatalakesObservationRows(
  input: ValidatedProjection,
): DatalakesObservationProjection {
  const timeColumn = input.columns.find(({ variable }) => variable.axis === input.timeAxis);
  const samples =
    timeColumn?.values.map((rawTime, sampleIndex) =>
      projectSample(input, rawTime, sampleIndex, timeColumn.variable.id),
    ) ?? [];
  const rows = samples.flatMap((sample) => sample.rows);
  const issues = samples.flatMap((sample) => sample.issues);
  return {
    status: issues.length === 0 ? 'complete' : rows.length === 0 ? 'unresolved' : 'partial',
    rows,
    issues,
  };
}

type ValidatedProjection = Exclude<
  ReturnType<typeof validateDatalakesProjection>,
  DatalakesProjectionIssue
>;

/*** Projects one shared source index after validating its time, keeping masks and coordinates distinct. */
function projectSample(
  input: ValidatedProjection,
  rawTime: null | number | string,
  sampleIndex: number,
  timeId: number,
) {
  const date = new Date(typeof rawTime === 'number' ? rawTime * 1000 : NaN);
  if (
    rawTime === input.download.missing_value ||
    toDatalakesValue(rawTime).status !== 'available' ||
    !Number.isFinite(date.getTime())
  ) {
    return {
      rows: [],
      issues: [{ reason: 'invalid-time', axis: input.timeAxis, sampleIndex }],
    } as const;
  }
  const cells = sampleCells(input, sampleIndex);
  const coordinates = cells.filter(({ variable }) => variable.parameterId === 2);
  const rows: readonly DatalakesObservationRow[] = cells
    .filter(({ variable }) => variable.role === 'value' && variable.parameterId !== 2)
    .map((cell) => ({
      ...cell,
      dataset: input.dataset,
      fileId: input.download.dataset.file_id,
      sampleIndex,
      site: { source: 'dataset', ...input.position },
      time: {
        axis: input.timeAxis,
        rawValue: Number(rawTime),
        encoding: 'Unix seconds since 1970-01-01T00:00:00Z',
        observedAt: date.toISOString(),
      },
      coordinates,
      quality: linkedQuality(cells, cell.variable.id, timeId),
    }));
  return { rows, issues: [] };
}

/*** Keeps provider-linked masks for this value and its time axis without interpreting quality codes. */
function linkedQuality(
  cells: readonly DatalakesObservationCell[],
  valueId: number,
  timeId: number,
) {
  return cells.filter(
    ({ variable }) =>
      variable.role === 'quality-flag' &&
      (variable.qualifiesVariableId === valueId || variable.qualifiesVariableId === timeId),
  );
}

/*** Preserves each raw scalar alongside its classification, including the declared missing marker. */
function sampleCells(input: ValidatedProjection, sampleIndex: number) {
  return input.columns.flatMap(({ variable, values }) => {
    const rawValue = values.at(sampleIndex);
    return rawValue === undefined
      ? []
      : [
          {
            variable,
            rawValue,
            value:
              rawValue === input.download.missing_value
                ? { status: 'missing' as const }
                : toDatalakesValue(rawValue),
          },
        ];
  });
}
