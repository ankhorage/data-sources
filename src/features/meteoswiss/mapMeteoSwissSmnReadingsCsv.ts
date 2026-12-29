import type {
  MeteoSwissAsset,
  MeteoSwissParameter,
  MeteoSwissSmnReading,
  MeteoSwissSmnReadingsResult,
  MeteoSwissValue,
} from '../../types/meteoSwiss.js';

import { METEOSWISS_SOURCE } from './constants/meteoSwiss.js';
import { parseMeteoSwissCsv } from './utils/parseMeteoSwissCsv.js';

/***
 * Map one retrieved SwissMetNet station CSV into timestamped readings of every published column.
 *
 * Empty fields are `missing`, which MeteoSwiss also uses for parameters a station does not
 * measure. The files publish no per-value quality flag, so none is derived. Returns `undefined`
 * when the file or its asset is not a SwissMetNet station data file.
 *
 * Every present value keeps its exact CSV token in `rawValue` before unquoting, trimming or
 * numeric conversion, including empty and invalid tokens. Absent columns have no raw value.
 * The existing invalid `raw` field remains the trimmed, decoded text.
 *
 * Staleness is evaluated only with `freshness`, against the published reference time.
 */
export function mapMeteoSwissSmnReadingsCsv(input: {
  readonly asset: MeteoSwissAsset;
  readonly csv: string;
  readonly freshness?: { readonly asOf: string; readonly maxAgeMs: number };
  readonly headers?: Readonly<Record<string, string>>;
  readonly parameters?: readonly MeteoSwissParameter[];
}): MeteoSwissSmnReadingsResult | undefined {
  const granularity = SMN_DATA_FILE_PATTERN.exec(input.asset.id)?.[1];
  if (!isGranularity(granularity)) return undefined;
  const [header, ...rows] = parseMeteoSwissCsv(input.csv);
  const [stationColumn, timeColumn, ...parameterIds] = header?.fields ?? [];
  if (stationColumn !== 'station_abbr' || timeColumn !== 'reference_timestamp') return undefined;

  const staleBefore = toStaleBefore(input.freshness);
  const parameters = new Map(input.parameters?.map((item) => [item.parameterId, item]));
  const results = rows.map(({ fields, rawFields, line }) => {
    const [stationAbbreviation = '', timestamp = '', ...values] = fields;
    const time = toUtcTime(timestamp);
    if (stationAbbreviation === '' || time === undefined) return line;
    return {
      stationAbbreviation,
      referenceTime: new Date(time).toISOString(),
      freshness: toFreshness(time, staleBefore),
      values: parameterIds.map((id, index) =>
        toValue(id, values.at(index), rawFields.at(index + 2), parameters.get(id)),
      ),
    } satisfies MeteoSwissSmnReading;
  });
  const etag = readHeader(input.headers, 'etag');
  const lastModified = readHeader(input.headers, 'last-modified');

  return {
    source: METEOSWISS_SOURCE,
    granularity,
    referenceTimeMarks:
      granularity === 't' || granularity === 'h' ? 'interval-end' : 'interval-start',
    file: {
      ...input.asset,
      ...(etag === undefined ? {} : { etag }),
      ...(lastModified === undefined ? {} : { lastModified }),
    },
    readings: results.filter((result) => typeof result !== 'number'),
    rejectedLines: results.filter((result) => typeof result === 'number'),
  };
}

const SMN_DATA_FILE_PATTERN = /^ogd-smn_[a-z0-9]+_([thdmy])(?:_[a-z0-9_-]+)?\.csv$/;

/*** Narrows the granularity token of a published data file name. */
function isGranularity(
  value: string | undefined,
): value is MeteoSwissSmnReadingsResult['granularity'] {
  return value === 't' || value === 'h' || value === 'd' || value === 'm' || value === 'y';
}

/*** Converts the caller's age limit into the oldest current instant. */
function toStaleBefore(
  freshness: undefined | { readonly asOf: string; readonly maxAgeMs: number },
): number | undefined {
  if (freshness === undefined) return undefined;
  const staleBefore = Date.parse(freshness.asOf) - freshness.maxAgeMs;
  if (!Number.isFinite(staleBefore) || freshness.maxAgeMs < 0) {
    throw new TypeError('freshness requires an ISO asOf time and a non-negative maxAgeMs.');
  }
  return staleBefore;
}

/*** Classifies one reference time against the optional age limit. */
function toFreshness(
  time: number,
  staleBefore: number | undefined,
): MeteoSwissSmnReading['freshness'] {
  if (staleBefore === undefined) return 'unknown';
  return time < staleBefore ? 'stale' : 'current';
}

/*** Parses the published `dd.mm.yyyy HH:MM` UTC timestamp and rejects impossible dates. */
function toUtcTime(timestamp: string): number | undefined {
  const match = /^(\d{2})\.(\d{2})\.(\d{4}) (\d{2}):(\d{2})$/.exec(timestamp);
  if (match === null) return undefined;
  const [, day = '', month = '', year = '', hour = '', minute = ''] = match;
  const iso = `${year}-${month}-${day}T${hour}:${minute}:00.000Z`;
  const time = Date.parse(iso);
  return Number.isFinite(time) && new Date(time).toISOString() === iso ? time : undefined;
}

/*** Keeps measured, missing, and unreadable source fields distinct. */
function toValue(
  parameterId: string,
  field: string | undefined,
  rawField: string | undefined,
  parameter: MeteoSwissParameter | undefined,
): MeteoSwissValue {
  const identity = {
    parameterId,
    ...(rawField === undefined
      ? {}
      : { rawValue: { representation: 'csv-field', value: rawField } as const }),
    ...(parameter?.description === undefined ? {} : { description: parameter.description }),
    ...(parameter?.unit === undefined ? {} : { unit: parameter.unit }),
  };
  const raw = field?.trim() ?? '';
  if (raw === '') return { ...identity, status: 'missing' };
  return NUMBER_PATTERN.test(raw)
    ? { ...identity, status: 'measured', value: Number(raw) }
    : { ...identity, status: 'invalid', raw };
}

const NUMBER_PATTERN = /^-?(?:\d+(?:\.\d*)?|\.\d+)$/;

/*** Reads one HTTP response header regardless of the casing the host's fetch used. */
function readHeader(
  headers: Readonly<Record<string, string>> | undefined,
  name: string,
): string | undefined {
  return Object.entries(headers ?? {}).find(([key]) => key.toLowerCase() === name)?.[1];
}
