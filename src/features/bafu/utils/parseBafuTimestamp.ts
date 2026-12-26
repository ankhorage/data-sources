/*** Parses a canonical UTC timestamp and rejects other formats and impossible calendar dates. */
export function parseBafuTimestamp(value: string, name: string): number {
  const time = Date.parse(value);
  if (Number.isNaN(time) || new Date(time).toISOString() !== value.replace(/Z$/, '.000Z')) {
    throw new TypeError(`${name} must be a UTC timestamp formatted as YYYY-MM-DDTHH:MM:SSZ.`);
  }
  return time;
}
