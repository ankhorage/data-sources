import type {
  EawagEricDataset,
  EawagEricDatasetResult,
  EawagEricResource,
  EawagEricResourceKind,
  EawagEricResourceResult,
} from '../../types/eawagEric.js';

/*** Map Eawag ERIC CKAN metadata while retaining published identity, attribution and resource roles. */
export function mapEawagEricDatasetResult(
  wire: EawagEricDataset,
): EawagEricDatasetResult | undefined {
  const id = text(wire.id);
  const name = text(wire.name);
  const title = text(wire.title);
  if (id === undefined || name === undefined || title === undefined) return undefined;
  return {
    provider: 'eawag-eric',
    wire,
    dataset: {
      id,
      title,
      landingPage: `https://opendata.eawag.ch/dataset/${encodeURIComponent(name)}`,
      resources: (wire.resources ?? [])
        .map(resource)
        .filter((value): value is EawagEricResourceResult => value !== undefined),
      ...defined({
        doi: text(wire.doi),
        version: text(wire.version),
        citation: text(wire.citation),
        description: text(wire.notes),
        sourceUrl: text(wire.url),
        metadataCreated: text(wire.metadata_created),
        metadataModified: text(wire.metadata_modified),
        license: nonEmpty(defined({ name: text(wire.license_title), url: text(wire.license_url) })),
        contact: nonEmpty(
          defined({ name: text(wire.maintainer), email: text(wire.maintainer_email) }),
        ),
      }),
    },
  };
}

/*** Classify resources only from their published package role and file representation. */
function resource(wire: EawagEricResource): EawagEricResourceResult | undefined {
  const id = text(wire.id);
  const url = text(wire.url);
  if (id === undefined || url === undefined) return undefined;
  return {
    id,
    url,
    kind: kind(wire),
    ...defined({
      name: text(wire.name),
      format: text(wire.format),
      created: text(wire.created),
      modified: text(wire.last_modified),
      sizeBytes: positive(wire.size),
    }),
  };
}

/*** Keeps SWMM archives distinct from measurements and marks SQLite annual slices as observations. */
function kind(resource: EawagEricResource): EawagEricResourceKind {
  const name = `${resource.name ?? ''} ${resource.format ?? ''}`.toLowerCase();
  if (name.includes('.sqlite') || name.includes('sqlite')) return 'field-observation-slice';
  if (name.includes('swmm')) return 'model';
  if (name.includes('geodata') || name.includes('uwm')) return 'geodata';
  if (name.includes('.pdf')) return 'research-document';
  if (name.includes('readme') || name.includes('query') || name.includes('.csv'))
    return 'supporting-document';
  return 'unknown';
}

/*** Keeps non-blank provider text and never converts absent metadata to a value. */
function text(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value : undefined;
}
/*** Keeps only a published positive byte size. */
function positive(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0 ? value : undefined;
}
/*** Omits undefined properties from a curated provider result. */
function defined<Value extends object>(
  value: Value,
): { [Key in keyof Value]?: Exclude<Value[Key], undefined> } {
  return Object.fromEntries(Object.entries(value).filter(([, item]) => item !== undefined)) as {
    [Key in keyof Value]?: Exclude<Value[Key], undefined>;
  };
}
/*** Returns undefined for an empty metadata object. */
function nonEmpty<Value extends object>(value: Value): undefined | Value {
  return Object.keys(value).length === 0 ? undefined : value;
}
