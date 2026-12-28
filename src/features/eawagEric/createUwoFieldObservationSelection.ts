import type { UwoFieldObservationSelection } from '../../types/eawagEric.js';

/*** Build the documented, parameterized and bounded UWO SQLite observation selection for one site and time interval. */
export function createUwoFieldObservationSelection(input: {
  readonly end: string;
  readonly limit: number;
  readonly site: string;
  readonly start: string;
}): undefined | UwoFieldObservationSelection {
  if (!Number.isSafeInteger(input.limit) || input.limit < 1) return undefined;
  return {
    parameters: [input.site, input.start, input.end, String(input.limit)],
    sql: 'SELECT signal.timestamp, signal.value, signal.unit, variable.name AS variable_name, source_type.name AS sensor_type, source.name AS source_name, site.name AS site_name FROM signal INNER JOIN site ON signal.site_id = site.site_id INNER JOIN variable ON signal.variable_id = variable.variable_id INNER JOIN source ON signal.source_id = source.source_id INNER JOIN source_type ON source.source_type_id = source_type.source_type_id WHERE site.name = ? AND signal.timestamp >= ? AND signal.timestamp <= ? ORDER BY signal.timestamp ASC LIMIT ?',
  };
}
