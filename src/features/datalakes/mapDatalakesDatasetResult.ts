import type {
  DatalakesAttribution,
  DatalakesDataKind,
  DatalakesDataset,
  DatalakesDatasetResult,
  DatalakesDatasetSummary,
  DatalakesLake,
  DatalakesLicense,
  DatalakesOrganisation,
} from '../../types/datalakes.js';

import { DATALAKES_DATASET_PAGE_URL } from './constants/datalakes.js';
import { deriveDatalakesFreshness } from './utils/deriveDatalakesFreshness.js';
import { toDatalakesValue } from './utils/toDatalakesValue.js';

/***
 * Map one Datalakes dataset into a portable result with source, license and time provenance.
 *
 * `asOf` is the caller's ISO 8601 evaluation time for freshness. Selection-table records are
 * optional; an unresolved reference is omitted instead of being guessed.
 */
export function mapDatalakesDatasetResult(
  wire: DatalakesDataset,
  context: DatalakesDatasetContext,
): DatalakesDatasetResult | undefined {
  const { id, title } = wire;
  if (id === undefined || !Number.isSafeInteger(id) || id <= 0 || !title) return undefined;

  const maxAgeSeconds = typeof wire.monitor === 'number' ? Math.abs(wire.monitor) : undefined;
  const license = context.licenses?.find((record) => record.id === wire.licenses_id);
  const lake = context.lakes?.find((record) => record.id === wire.lakes_id);

  return {
    provider: 'datalakes',
    wire,
    dataset: {
      id,
      title,
      dataKind: toDataKind(wire.origin),
      attribution: toAttribution(wire, id, context.organisations),
      timeSpan: {
        ...(wire.mindatetime ? { start: wire.mindatetime } : {}),
        ...(wire.maxdatetime ? { end: wire.maxdatetime } : {}),
      },
      freshness: deriveDatalakesFreshness({
        latest: wire.maxdatetime,
        maxAgeSeconds,
        asOf: context.asOf,
      }),
      live: wire.liveconnect === 'true',
      access: toAccess(wire.embargo),
      ...(wire.description ? { description: wire.description } : {}),
      ...(license === undefined ? {} : { license }),
      ...(lake === undefined ? {} : { lake }),
      ...toExtent(wire),
      ...(maxAgeSeconds === undefined ? {} : { maxAgeSeconds }),
    },
  };
}

interface DatalakesDatasetContext {
  readonly asOf: string;
  readonly lakes?: readonly DatalakesLake[];
  readonly licenses?: readonly DatalakesLicense[];
  readonly organisations?: readonly DatalakesOrganisation[];
}

/*** Collects the source and citation facts that must accompany reused data. */
function toAttribution(
  wire: DatalakesDataset,
  id: number,
  organisations: readonly DatalakesOrganisation[] | undefined,
): DatalakesAttribution {
  const organisation = organisations?.find((record) => record.id === wire.organisations_id);
  return {
    datasetUrl: `${DATALAKES_DATASET_PAGE_URL}/${id}`,
    ...(wire.citation ? { citation: wire.citation } : {}),
    ...(wire.datasource ? { datasource: wire.datasource } : {}),
    ...(wire.datasourcelink ? { sourceReference: wire.datasourcelink } : {}),
    ...(wire.datasourcelink?.startsWith('https://') ? { sourceUrl: wire.datasourcelink } : {}),
    ...(organisation === undefined ? {} : { organisation }),
  };
}

/*** Projects the published position and depth range, omitting incomplete or placeholder pairs. */
function toExtent(
  wire: DatalakesDataset,
): Pick<DatalakesDatasetSummary, 'depthRangeMeters' | 'position'> {
  const latitude = toNumber(wire.latitude);
  const longitude = toNumber(wire.longitude);
  const min = toNumber(wire.mindepth);
  const max = toNumber(wire.maxdepth);
  return {
    ...(latitude === undefined || longitude === undefined
      ? {}
      : { position: { latitude, longitude } }),
    ...(min === undefined || max === undefined ? {} : { depthRangeMeters: { min, max } }),
  };
}

/*** Keeps measured datasets distinct from model output. */
function toDataKind(origin: string | undefined): DatalakesDataKind {
  if (origin === 'measurement') return 'observation';
  return origin === 'model' ? 'model' : 'unknown';
}

/*** Reports whether the provider has set a download embargo. */
function toAccess(embargo: null | number | undefined): 'open' | 'restricted' | 'unknown' {
  if (typeof embargo !== 'number') return 'unknown';
  return embargo === 0 ? 'open' : 'restricted';
}

/*** Parses a numeric metadata string and drops empty or placeholder values. */
function toNumber(value: null | string | undefined): number | undefined {
  const parsed = toDatalakesValue(value?.trim() ? Number(value) : undefined);
  return parsed.status === 'available' ? parsed.value : undefined;
}
