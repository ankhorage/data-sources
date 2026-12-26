/*** Rejects values that are not a published four-digit station number. */
export function assertBafuStationNo(stationNo: string): string {
  if (!/^\d{4}$/.test(stationNo)) {
    throw new TypeError('stationNo must be a four-digit BAFU station number.');
  }
  return stationNo;
}
