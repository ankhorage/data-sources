import type {
  DatalakesDatasetParameter,
  DatalakesParameter,
  DatalakesSensor,
  DatalakesVariable,
  DatalakesVariableResult,
} from '../../types/datalakes.js';

import {
  DATALAKES_QUALITY_PARAMETER_ID,
  DATALAKES_TIME_PARAMETER_ID,
  DATALAKES_UNRECORDED_SENSOR_ID,
} from './constants/datalakes.js';

/***
 * Map one Datalakes dataset parameter into a variable with its unit, sensor and quality relation.
 */
export function mapDatalakesVariableResult(
  wire: DatalakesDatasetParameter,
  context: DatalakesVariableContext = {},
): DatalakesVariableResult | undefined {
  const { id, datasets_id: datasetId, axis } = wire;
  if (id === undefined || datasetId === undefined || !axis) return undefined;

  const parameter = context.parameters?.find((record) => record.id === wire.parameters_id);
  const sensor =
    wire.sensors_id === DATALAKES_UNRECORDED_SENSOR_ID
      ? undefined
      : context.sensors?.find((record) => record.id === wire.sensors_id);

  return {
    provider: 'datalakes',
    wire,
    variable: {
      id,
      datasetId,
      axis,
      role: toRole(wire.parameters_id),
      ...(wire.parameters_id === undefined ? {} : { parameterId: wire.parameters_id }),
      ...(parameter?.name ? { name: parameter.name } : {}),
      ...toDescription(wire),
      ...(sensor === undefined ? {} : { sensor }),
      ...(typeof wire.link === 'number' && wire.parameters_id === DATALAKES_QUALITY_PARAMETER_ID
        ? { qualifiesVariableId: wire.link }
        : {}),
    },
  };
}

interface DatalakesVariableContext {
  readonly parameters?: readonly DatalakesParameter[];
  readonly sensors?: readonly DatalakesSensor[];
}

/*** Classifies a dataset parameter as time axis, quality mask or data value. */
function toRole(parameterId: number | undefined): DatalakesVariable['role'] {
  if (parameterId === DATALAKES_TIME_PARAMETER_ID) return 'time';
  return parameterId === DATALAKES_QUALITY_PARAMETER_ID ? 'quality-flag' : 'value';
}

/*** Keeps the provider's own naming, unit and detail text when it says something. */
function toDescription(
  wire: DatalakesDatasetParameter,
): Pick<DatalakesVariable, 'detail' | 'sourceName' | 'unit'> {
  return {
    ...(wire.parseparameter ? { sourceName: wire.parseparameter } : {}),
    ...(wire.unit ? { unit: wire.unit } : {}),
    ...(wire.detail && wire.detail !== 'none' ? { detail: wire.detail } : {}),
  };
}
