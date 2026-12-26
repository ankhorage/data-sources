import type { MeteoSwissParameter } from '../../types/meteoSwiss.js';

import { parseMeteoSwissCsv } from './utils/parseMeteoSwissCsv.js';

/***
 * Map the published parameter dictionary, using its English descriptions and source units.
 *
 * Returns `undefined` for a file that is not the dictionary. Throws when the file was not decoded
 * as Windows-1252, because that would silently corrupt units.
 */
export function mapMeteoSwissParametersCsv(
  csv: string,
): readonly MeteoSwissParameter[] | undefined {
  if (csv.includes('\uFFFD')) {
    throw new TypeError('MeteoSwiss CSV files must be decoded as Windows-1252.');
  }
  const [header, ...rows] = parseMeteoSwissCsv(csv);
  if (!header?.fields.includes('parameter_shortname')) return undefined;

  return rows.flatMap(({ fields }) => {
    const record = new Map(header.fields.map((name, index) => [name, fields.at(index) ?? '']));
    const parameterId = record.get('parameter_shortname');
    if (parameterId === undefined || parameterId === '') return [];
    const description = record.get('parameter_description_en');
    const group = record.get('parameter_group_en');
    const granularity = record.get('parameter_granularity');
    const decimals = record.get('parameter_decimals');
    const dataType = record.get('parameter_datatype');
    const unit = record.get('parameter_unit');
    return [
      {
        parameterId,
        ...(description ? { description } : {}),
        ...(group ? { group } : {}),
        ...(granularity ? { granularity } : {}),
        ...(decimals ? { decimals: Number(decimals) } : {}),
        ...(dataType ? { dataType } : {}),
        ...(unit ? { unit } : {}),
      },
    ];
  });
}
