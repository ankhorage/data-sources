import { describe, expect, it } from 'bun:test';

import * as h5wasm from 'h5wasm';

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
        {
          column: 488,
          row: 126,
          value: { raw: 0.10000000149011612, status: 'measured', value: 0.10000000149011612 },
        },
      ],
      source: { attribution: 'Source: MeteoSwiss' },
      unit: 'mm/h',
    });
    expect(result.grid.projection).toContain('+proj=somerc');
  });
});

describe('MeteoSwiss ODIM radar location and raw samples', () => {
  it('resolves a WGS84 monitoring location using the ODIM corners and EPSG:2056 grid', async () => {
    const location = { latitude: 46.948, longitude: 7.4474 };
    const result = await decodeMeteoSwissRadarAsync({
      asset: RADAR_ASSET,
      bytes: await fixtureBytes('rzc263480000vl.001.h5'),
      selections: [location, { column: 345, row: 280 }],
    });

    expect(result.grid.corners.upperLeft).toEqual({
      latitude: 49.3744010925293,
      longitude: 2.689419984817505,
    });
    expect(result.samples[0]).toMatchObject({ column: 345, location, row: 280 });
    expect(result.samples[0]?.value).toEqual(result.samples[1]?.value);
  });

  it('preserves the source raw value when the ODIM gain changes', async () => {
    await h5wasm.ready;
    const fileSystem = h5wasm.FS;
    if (fileSystem === null) throw new TypeError('HDF5 fixture filesystem is unavailable.');
    const path = `/scaled-radar-${crypto.randomUUID()}.h5`;
    fileSystem.writeFile(path, await fixtureBytes('rzc263480000vl.001.h5'));
    const file = new h5wasm.File(path, 'a');
    try {
      const what = file.get('/dataset1/data1/what');
      if (!(what instanceof h5wasm.Group)) throw new TypeError('Missing fixture scaling metadata.');
      what.delete_attribute('gain');
      what.create_attribute('gain', 2);
    } finally {
      file.close();
    }
    const bytes = fileSystem.readFile(path);
    fileSystem.unlink(path);

    const result = await decodeMeteoSwissRadarAsync({
      asset: RADAR_ASSET,
      bytes,
      selections: [{ column: 488, row: 126 }],
    });
    expect(result.samples[0]?.value).toEqual({
      raw: 0.10000000149011612,
      status: 'measured',
      value: 0.20000000298023224,
    });
  });
});

describe('MeteoSwiss ODIM radar decoder failures', () => {
  it('rejects invalid content and selections outside documented raster coverage', async () => {
    await expect(
      decodeMeteoSwissRadarAsync({ asset: RADAR_ASSET, bytes: new Uint8Array([1, 2, 3]) }),
    ).rejects.toThrow('Invalid MeteoSwiss ODIM HDF5 asset');

    await expect(
      decodeMeteoSwissRadarAsync({
        asset: RADAR_ASSET,
        bytes: await fixtureBytes('rzc263480000vl.001.h5'),
        selections: [{ column: 0, row: 640 }],
      }),
    ).rejects.toThrow('outside published coverage');

    await expect(
      decodeMeteoSwissRadarAsync({
        asset: RADAR_ASSET,
        bytes: await fixtureBytes('rzc263480000vl.001.h5'),
        selections: [{ latitude: 48.8566, longitude: 2.3522 }],
      }),
    ).rejects.toThrow('outside published coverage');

    await expect(
      decodeMeteoSwissRadarAsync({
        asset: RADAR_ASSET,
        bytes: await fixtureBytes('rzc263480000vl.001.h5'),
        selections: [{ latitude: Number.NaN, longitude: 7.4474 }],
      }),
    ).rejects.toThrow('finite WGS84 position');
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
        { column: 379, row: 1, value: { raw: 0, status: 'zero', value: 0 } },
        { column: 247, row: 74, value: { raw: 0.01, status: 'measured', value: 0.01 } },
      ],
      unit: 'mm',
    });
  });
});
