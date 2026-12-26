import type { DataContractValue } from '@ankhorage/contracts/data';

import type {
  ZurichHydrometricParameter,
  ZurichHydrometricPosition,
  ZurichHydrometricStation,
  ZurichHydrometricStationFeature,
} from '../../types/geodata.js';

/***
 * Map one Canton of Zurich GeoJSON station record into portable station metadata.
 *
 * `crs` is the `crs.properties.name` of the WFS feature collection. Empty and `null` source values
 * stay absent and are never turned into zero. Returns `undefined` without a source station code.
 */
export function mapZurichHydrometricStation(
  wire: ZurichHydrometricStationFeature,
  crs: string,
): undefined | ZurichHydrometricStation {
  const { properties } = wire;
  const stationId = text(properties.code_eindeutig);
  if (stationId === undefined) return undefined;

  const [x, y] = wire.geometry?.type === 'Point' ? wire.geometry.coordinates : [];
  const position = toPosition(crs, x, y);
  const lv95 = toPosition('EPSG:2056', properties.x_lv95, properties.y_lv95);
  const name = text(properties.name);
  const operator = text(properties.organisation);
  const status = text(properties.status);
  const waterBody = text(properties.gewaessername);

  return {
    provider: 'canton-zurich',
    recordType: 'station-metadata',
    stationId,
    attribution: 'Geoinformation Kanton Zürich',
    termsUrl: 'https://data.stadt-zuerich.ch/dataset/ktzh_hydrometrische_stationen__ogd_',
    parameters: (['w', 't', 'n'] as const).flatMap((code) => toParameter(properties, code)),
    wire,
    ...(position === undefined ? {} : { position }),
    ...(lv95 === undefined ? {} : { lv95 }),
    ...(name === undefined ? {} : { name }),
    ...(operator === undefined ? {} : { operator }),
    ...(status === undefined ? {} : { status }),
    ...(waterBody === undefined ? {} : { waterBody }),
  };
}

/*** Builds one published measuring programme, or nothing when the station does not list it. */
function toParameter(
  properties: ZurichHydrometricStationFeature['properties'],
  code: ZurichHydrometricParameter['code'],
): readonly ZurichHydrometricParameter[] {
  const name = text(properties[`parameter_${code}`]);
  if (name === undefined) return [];

  // Discharge units live in their own `einheit_q` column, beside the water-level unit.
  const unit = text(properties[name === 'Abfluss' ? 'einheit_q' : `einheit_${code}`]);
  const periodicity = finiteNumber(properties[`periodizitaet_${code}`]);
  const publicationUrl = text(properties[`publ_${code}`]);
  const validFrom = text(properties[`gueltig_von_${code}`]);
  const validTo = text(properties[`gueltig_bis_${code}`]);

  return [
    {
      code,
      name,
      ...(unit === undefined ? {} : { unit }),
      ...(periodicity === undefined ? {} : { periodicity }),
      ...(publicationUrl === undefined ? {} : { publicationUrl }),
      ...(validFrom === undefined ? {} : { validFrom }),
      ...(validTo === undefined ? {} : { validTo }),
    },
  ];
}

/*** Keeps a coordinate pair only when both values are finite numbers in a named CRS. */
function toPosition(
  crs: string,
  x: DataContractValue | undefined,
  y: DataContractValue | undefined,
): undefined | ZurichHydrometricPosition {
  const easting = finiteNumber(x);
  const northing = finiteNumber(y);
  return crs === '' || easting === undefined || northing === undefined
    ? undefined
    : { crs, x: easting, y: northing };
}

/*** Reads a non-blank published string. */
function text(value: DataContractValue | undefined): string | undefined {
  return typeof value === 'string' && value.trim() !== '' ? value : undefined;
}

/*** Reads a published finite number without coercing missing values. */
function finiteNumber(value: DataContractValue | undefined): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
}
