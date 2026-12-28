import { describe, expect, it } from 'bun:test';

import { decodeMeteoSwissRadarAsync } from '../../index.js';

const RADAR_ASSET = {
  href: 'https://data.geo.admin.ch/ch.meteoschweiz.ogd-radar-precip/20261214-ch/rzc263480000vl.001.h5',
  id: 'rzc263480000vl.001.h5',
};

const COMBIPRECIP_ASSET = {
  href: 'https://data.geo.admin.ch/ch.meteoschweiz.ogd-radar-precip/20261214-ch/cpc2634800005_00060.001.h5',
  id: 'cpc2634800005_00060.001.h5',
};

const fixtureBytes = async (name: string): Promise<Uint8Array> =>
  new Uint8Array(await Bun.file(new URL(`./fixtures/${name}`, import.meta.url)).arrayBuffer());

describe('MeteoSwiss ODIM radar decoder', () => {
  it('decodes documented PRECIP metadata and bounded HDF5 raster samples from caller bytes', async () => {
    const result = await decodeMeteoSwissRadarAsync({
      asset: RADAR_ASSET,
      bytes: await fixtureBytes('rzc263480000vl.001.h5'),
      selections: [
        { column: 0, row: 0 },
        { column: 378, row: 0 },
        { column: 488, row: 126 },
      ],
    });

    expect(result).toMatchObject({
      asset: RADAR_ASSET,
      grid: { columns: 710, crs: 'EPSG:2056', rows: 640, xScaleMeters: 1000, yScaleMeters: 1000 },
      interval: { end: '2026-12-14T00:00:00.000Z', start: '2026-12-13T23:55:00.000Z' },
      product: 'precip',
      samples: [
        { column: 0, row: 0, value: { status: 'missing' } },
        { column: 378, row: 0, value: { status: 'undetect' } },
        { column: 488, row: 126, value: { status: 'measured', value: 0.10000000149011612 } },
      ],
      source: { attribution: 'Source: MeteoSwiss' },
      unit: 'mm/h',
    });
    expect(result.grid.projection).toContain('+proj=somerc');
  });
});

describe('MeteoSwiss ODIM radar decoder failures', () => {
  it('rejects invalid content and selections outside documented raster coverage', async () => {
    expect(
      decodeMeteoSwissRadarAsync({ asset: RADAR_ASSET, bytes: new Uint8Array([1, 2, 3]) }),
    ).rejects.toThrow('Invalid MeteoSwiss ODIM HDF5 asset');

    expect(
      decodeMeteoSwissRadarAsync({
        asset: RADAR_ASSET,
        bytes: await fixtureBytes('rzc263480000vl.001.h5'),
        selections: [{ column: 0, row: 640 }],
      }),
    ).rejects.toThrow('outside published coverage');
  });
});

describe('MeteoSwiss CombiPrecip decoder', () => {
  it('uses CombiPrecip metadata rather than the file name and keeps valid zero distinct', async () => {
    const result = await decodeMeteoSwissRadarAsync({
      asset: COMBIPRECIP_ASSET,
      bytes: await fixtureBytes('cpc2634800005_00060.001.h5'),
      selections: [
        { column: 379, row: 1 },
        { column: 247, row: 74 },
      ],
    });

    expect(result).toMatchObject({
      accumulationMinutes: 60,
      product: 'combiprecip',
      samples: [
        { column: 379, row: 1, value: { status: 'zero', value: 0 } },
        { column: 247, row: 74, value: { status: 'measured', value: 0.01 } },
      ],
      unit: 'mm',
    });
  });
});
