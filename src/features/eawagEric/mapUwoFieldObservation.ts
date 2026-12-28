import type { UwoFieldObservation } from '../../types/eawagEric.js';

/*** Map the documented UWO SQLite selection row without modifying its timestamp, unit or value. */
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
  return { timestamp, unit, variable, site, value: row.value, source: { id: source, sensorType } };
}
/*** Reads a non-blank SQLite text field. */
function text(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value : undefined;
}
