import { expect, it } from 'bun:test';

import {
  buildEndpointTestRequest,
  createEawagEricApi,
  createUwoFieldObservationSelection,
  mapEawagEricDatasetResult,
  mapUwoFieldObservation,
} from '../../index.js';

it('describes the verified Eawag ERIC public CKAN metadata operation', async () => {
  const result = await buildEndpointTestRequest({
    api: createEawagEricApi(),
    endpointId: 'package-show',
    operationId: 'package.show',
    values: { id: 'uwo_field-observations_2019_to_2021' },
  });
  expect(result.request?.url).toBe(
    'https://opendata.eawag.ch/api/3/action/package_show?id=uwo_field-observations_2019_to_2021',
  );
});

it('retains DOI provenance and separates observation, model and document resources', () => {
  const result = mapEawagEricDatasetResult({
    id: 'a5d',
    name: 'uwo',
    title: 'UWO',
    doi: '10.25678/00091Y',
    version: '1.0',
    license_title: 'CC0',
    license_url: 'https://creativecommons.org/publicdomain/zero/1.0/',
    resources: [
      {
        id: 'field',
        name: 'data_UWO_2019.sqlite',
        size: 34_168_578_048,
        url: 'https://example.test/field',
      },
      { id: 'model', name: 'swmm_mdl.zip', url: 'https://example.test/model' },
      { id: 'document', name: 'case-study.pdf', url: 'https://example.test/document' },
    ],
  });
  expect(result?.dataset.doi).toBe('10.25678/00091Y');
  expect(result?.dataset.resources.map((value) => value.kind)).toEqual([
    'field-observation-slice',
    'model',
    'research-document',
  ]);
});

it('builds a bounded parameterized UWO selection and preserves documented row fields', () => {
  const selection = createUwoFieldObservationSelection({
    site: '11e_russikerstr',
    start: '2021-09-29T00:00:00Z',
    end: '2021-09-30T00:00:00Z',
    limit: 100,
  });
  expect(selection?.parameters).toEqual([
    '11e_russikerstr',
    '2021-09-29T00:00:00Z',
    '2021-09-30T00:00:00Z',
    '100',
  ]);
  expect(selection?.sql).toContain('LIMIT ?');
  expect(
    mapUwoFieldObservation({
      timestamp: '2021-09-29T01:00:00Z',
      value: 0,
      unit: 'mm',
      variable_name: 'rain',
      sensor_type: 'gauge',
      source_name: 'source-a',
      site_name: '11e_russikerstr',
    }),
  ).toEqual({
    quality: {
      dataset: {
        assessment: 'basic-quality-checks-reported',
        provenanceUrl: 'https://doi.org/10.5194/essd-18-5187-2026',
        temporalScope: { endsOn: '2021-12-31', startsOn: '2019-01-01' },
      },
      observationFlag: {
        availability: 'not-exposed-by-published-sqlite-access',
        provenanceUrl: 'https://doi.org/10.5281/zenodo.19071302',
      },
      operatorConfidence: {
        availability: 'not-exposed-by-published-sqlite-access',
        provenanceUrl: 'https://doi.org/10.5194/essd-18-5187-2026-supplement',
        scope: 'metadata-event-in-original-postgresql-datapool',
      },
    },
    timestamp: '2021-09-29T01:00:00Z',
    value: 0,
    unit: 'mm',
    variable: 'rain',
    site: '11e_russikerstr',
    source: { id: 'source-a', sensorType: 'gauge' },
  });
});
