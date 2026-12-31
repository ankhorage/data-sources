import { expect, it } from 'bun:test';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

import { readUwoFieldObservations } from '../../server/index.js';

const fixtureSql = `
  CREATE TABLE site (site_id INTEGER PRIMARY KEY, name TEXT);
  CREATE TABLE variable (variable_id INTEGER PRIMARY KEY, name TEXT);
  CREATE TABLE source_type (source_type_id INTEGER PRIMARY KEY, name TEXT);
  CREATE TABLE source (source_id INTEGER PRIMARY KEY, source_type_id INTEGER, name TEXT);
  CREATE TABLE signal (site_id INTEGER, variable_id INTEGER, source_id INTEGER, timestamp TEXT, value REAL, unit TEXT);
  INSERT INTO site VALUES (1, 'A'), (2, 'B');
  INSERT INTO variable VALUES (1, 'temperature');
  INSERT INTO source_type VALUES (1, 'probe');
  INSERT INTO source VALUES (1, 1, 'sensor-7');
  INSERT INTO signal VALUES
    (1, 1, 1, '2020-01-01T00:00:00Z', 3.5, '°C'),
    (1, 1, 1, '2020-01-02T00:00:00Z', 4.5, '°C'),
    (2, 1, 1, '2020-01-01T00:00:00Z', 9, '°C');
`;

it('reads only the requested site and interval with original observation fields', () => {
  const directory = mkdtempSync(join(tmpdir(), 'uwo-sqlite-'));
  const databasePath = join(directory, 'uwo.sqlite');
  try {
    const database = new DatabaseSync(databasePath);
    try {
      database.exec(fixtureSql);
    } finally {
      database.close();
    }

    const observations = readUwoFieldObservations({
      databasePath,
      site: 'A',
      start: '2020-01-01T00:00:00Z',
      end: '2020-01-02T00:00:00Z',
      limit: 1,
    });
    expect(observations).toHaveLength(1);
    expect(observations[0]).toMatchObject({
      site: 'A',
      timestamp: '2020-01-01T00:00:00Z',
      value: 3.5,
      unit: '°C',
      variable: 'temperature',
      source: { id: 'sensor-7', sensorType: 'probe' },
      quality: {
        observationFlag: { availability: 'not-exposed-by-published-sqlite-access' },
        operatorConfidence: { availability: 'not-exposed-by-published-sqlite-access' },
      },
    });
    expect(
      readUwoFieldObservations({ databasePath, site: 'B', start: '2021', end: '2022', limit: 5 }),
    ).toEqual([]);
    expect(() =>
      readUwoFieldObservations({
        databasePath,
        site: 'A',
        start: '2020',
        end: '2021',
        limit: 1001,
      }),
    ).toThrow(RangeError);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
