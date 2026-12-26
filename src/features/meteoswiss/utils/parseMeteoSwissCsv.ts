/***
 * Splits a MeteoSwiss CSV file into rows: semicolon separated, optionally double-quoted fields.
 *
 * Each row keeps its one-based line number; blank lines are skipped. Quoted fields spanning
 * several lines are not part of the published format handled here.
 */
export function parseMeteoSwissCsv(
  csv: string,
): readonly { readonly fields: readonly string[]; readonly line: number }[] {
  return csv
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .flatMap((text, index) =>
      text.trim().length === 0 ? [] : [{ fields: splitFields(text), line: index + 1 }],
    );
}

/*** Separates one line and removes the quoting of each field. */
function splitFields(text: string): readonly string[] {
  return Array.from(`;${text}`.matchAll(FIELD_PATTERN), ([, quoted, plain]) =>
    quoted === undefined ? (plain ?? '') : quoted.replaceAll('""', '"'),
  );
}

const FIELD_PATTERN = /;(?:"((?:[^"]|"")*)"|([^;]*))/g;
