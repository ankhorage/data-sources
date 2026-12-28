import type { UwoFieldObservation } from '../../types/eawagEric.js';

const quality = {
  dataset: {
    assessment: 'basic-quality-checks-reported',
    provenanceUrl: 'https://doi.org/10.5194/essd-18-5187-2026',
    temporalScope: { endsOn: '2021-12-31', startsOn: '2019-01-01' },
  },
  observationFlag: {
    availability: 'not-exposed-by-published-sqlite-access',
    provenanceUrl: 'https://doi.org/10.5281/zenodo.19071302',
  },
  operatorConfidence: {
    availability: 'not-exposed-by-published-sqlite-access',
    provenanceUrl: 'https://doi.org/10.5194/essd-18-5187-2026-supplement',
    scope: 'metadata-event-in-original-postgresql-datapool',
  },
} as const;

/*** Map the documented UWO SQLite selection row with its published dataset quality context. */
export function mapUwoFieldObservation(
  row: Readonly<Record<string, unknown>>,
): undefined | UwoFieldObservation {
  const timestamp = text(row.timestamp);
  const unit = text(row.unit);
  const variable = text(row.variable_name);
  const sensorType = text(row.sensor_type);
  const source = text(row.source_name);
  const site = text(row.site_name);
  if (
    timestamp === undefined ||
    unit === undefined ||
    variable === undefined ||
    sensorType === undefined ||
    source === undefined ||
    site === undefined ||
    !('value' in row)
  )
    return undefined;
  return {
    quality,
    timestamp,
    unit,
    variable,
    site,
    value: row.value,
    source: { id: source, sensorType },
  };
}
/*** Reads a non-blank SQLite text field. */
function text(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value : undefined;
}
