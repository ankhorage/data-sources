import type {
  DatalakesDatasetResult,
  DatalakesLatestValue,
  DatalakesLatestValueResult,
  DatalakesVariableResult,
} from '../../types/datalakes.js';

import { deriveDatalakesFreshness } from './utils/deriveDatalakesFreshness.js';
import { toDatalakesValue } from './utils/toDatalakesValue.js';

/***
 * Map a Datalakes latest-value response, adding the unit and attribution it does not carry itself.
 *
 * Returns `undefined` when the variable belongs to a different dataset than the supplied metadata.
 */
export function mapDatalakesLatestValueResult(input: {
  readonly asOf: string;
  readonly dataset: DatalakesDatasetResult;
  readonly latest: DatalakesLatestValue;
  readonly variable: DatalakesVariableResult;
}): DatalakesLatestValueResult | undefined {
  const { latest } = input;
  const { dataset } = input.dataset;
  const { variable } = input.variable;
  if (variable.datasetId !== dataset.id) return undefined;

  return {
    provider: 'datalakes',
    wire: latest,
    dataset,
    variable,
    value: toDatalakesValue(latest.value),
    freshness: deriveDatalakesFreshness({
      latest: latest.time,
      maxAgeSeconds: dataset.maxAgeSeconds,
      asOf: input.asOf,
    }),
    ...(latest.time ? { observedAt: latest.time } : {}),
  };
}
