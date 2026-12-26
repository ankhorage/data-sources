import type { BafuLiveObservationsInput } from '../../../types/bafu.js';
import { BAFU_PARAMETERS } from '../constants/bafu.js';

import { assertBafuStationNo } from './assertBafuStationNo.js';
import { parseBafuTimestamp } from './parseBafuTimestamp.js';

/*** Validates one station, parameter selection and bounded half-open time window. */
export function createBafuSeriesVariables(
  input: BafuLiveObservationsInput,
  maxWindowDays: number | undefined,
): BafuSeriesVariables {
  const parameters = input.parameters ?? BAFU_PARAMETERS;
  if (parameters.length === 0) throw new TypeError('parameters must not be empty.');

  const duration = parseBafuTimestamp(input.to, 'to') - parseBafuTimestamp(input.from, 'from');
  if (duration <= 0) throw new TypeError('from must be earlier than to.');
  if (maxWindowDays !== undefined && duration > maxWindowDays * 86_400_000) {
    throw new TypeError(`The time window must not exceed ${maxWindowDays} days.`);
  }

  return {
    station: assertBafuStationNo(input.stationNo),
    parameters: [...parameters],
    from: input.from,
    to: input.to,
  };
}

type BafuSeriesVariables = Readonly<{
  from: string;
  parameters: string[];
  station: string;
  to: string;
}>;
