/***
 * Splits a MeteoSwiss CSV file into rows: semicolon separated, optionally double-quoted fields.
 *
 * Each row keeps its one-based line number; blank lines are skipped. Quoted fields spanning
 * several lines are not part of the published format handled here.
 */
export function parseMeteoSwissCsv(csv: string): readonly {
  readonly fields: readonly string[];
  readonly line: number;
  readonly rawFields: readonly string[];
}[] {
  return csv
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .flatMap((text, index) =>
      text.trim().length === 0 ? [] : [{ ...splitFields(text), line: index + 1 }],
    );
}

/*** Separates one line, retaining original field tokens alongside their decoded contents. */
function splitFields(text: string): {
  readonly fields: readonly string[];
  readonly rawFields: readonly string[];
} {
  const matches = Array.from(`;${text}`.matchAll(FIELD_PATTERN));
  return {
    fields: matches.map(([, quoted, plain]) =>
      quoted === undefined ? (plain ?? '') : quoted.replaceAll('""', '"'),
    ),
    rawFields: matches.map(([match]) => match.slice(1)),
  };
}

const FIELD_PATTERN = /;(?:"((?:[^"]|"")*)"|([^;]*))/g;
