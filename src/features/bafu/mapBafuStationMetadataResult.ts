import type { DataContractValue, DataSourceDiagnosticResult } from '@ankhorage/contracts/data';

import { isDataContractRecord } from '../../flow/dataContractGuards.js';
import type { BafuStation, BafuStationsResult } from '../../types/bafu.js';

import { BAFU_SOURCE } from './constants/bafu.js';
import { createBafuDiagnostic } from './utils/createBafuDiagnostic.js';
import { readBafuTable } from './utils/readBafuTable.js';

/*** Maps a station-metadata response into stations with stable numbers and source attribution. */
export function mapBafuStationMetadataResult(
  response: DataContractValue | undefined,
): DataSourceDiagnosticResult<BafuStationsResult> {
  const table = readBafuTable(response, 'stations');
  if (!table.ok) return table;

  const stations = table.data
    .map(mapStation)
    .filter((station): station is BafuStation => station !== undefined);
  const skipped = table.data.length - stations.length;

  return {
    ok: true,
    data: { stations, source: BAFU_SOURCE },
    diagnostics:
      skipped === 0
        ? []
        : [
            createBafuDiagnostic(
              'parse-error',
              `Skipped ${skipped} BAFU station row(s) without a station number.`,
              'warning',
            ),
          ],
  };
}

/*** Copies published station facts and omits absent ones instead of defaulting them. */
function mapStation(row: DataContractValue): BafuStation | undefined {
  if (!isDataContractRecord(row) || typeof row.no !== 'string') return undefined;
  return {
    stationNo: row.no,
    ...pickFields(row, STATION_TEXT_FIELDS, 'string'),
    ...pickFields(row, STATION_NUMBER_FIELDS, 'number'),
  };
}

/*** Keeps the listed fields whose value has the expected primitive type. */
function pickFields(
  row: Readonly<Record<string, DataContractValue>>,
  fields: readonly string[],
  type: 'number' | 'string',
): Partial<BafuStation> {
  return Object.fromEntries(
    Object.entries(row).filter(([field, value]) => fields.includes(field) && typeof value === type),
  );
}

const STATION_TEXT_FIELDS = [
  'name',
  'siteName',
  'riverName',
  'catchmentName',
  'status',
  'adminName',
  'adminLevel',
  'coverageFrom',
  'coverageTo',
];

const STATION_NUMBER_FIELDS = ['localX', 'localY', 'latitude', 'longitude', 'elevation'];
