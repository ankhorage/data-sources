import { DatabaseSync } from 'node:sqlite';

import type { UwoFieldObservation } from '../../types/eawagEric.js';

import { createUwoFieldObservationSelection } from './createUwoFieldObservationSelection.js';
import { mapUwoFieldObservation } from './mapUwoFieldObservation.js';

/*** Read a bounded site and time selection from an explicitly supplied local UWO SQLite file. */
export function readUwoFieldObservations(input: {
  readonly databasePath: string;
  readonly end: string;
  readonly limit: number;
  readonly site: string;
  readonly start: string;
}): readonly UwoFieldObservation[] {
  if (
    !input.databasePath ||
    input.databasePath === ':memory:' ||
    input.databasePath.startsWith('file:') ||
    !input.site.trim() ||
    !input.start ||
    !input.end ||
    input.start > input.end ||
    input.limit > 1000
  ) {
    throw new RangeError(
      'A local UWO file, site, ordered time interval and limit of 1–1000 are required.',
    );
  }
  const selection = createUwoFieldObservationSelection(input);
  if (!selection) throw new RangeError('The UWO selection limit must be a positive safe integer.');

  const database = new DatabaseSync(input.databasePath, { allowExtension: false, readOnly: true });
  try {
    const rows = database.prepare(selection.sql).all(...selection.parameters);
    return rows.map((row) => {
      const observation = mapUwoFieldObservation(row);
      if (!observation)
        throw new TypeError('The UWO SQLite row lacks required observation fields.');
      return observation;
    });
  } finally {
    database.close();
  }
}
