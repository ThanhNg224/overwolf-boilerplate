import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  closeCurrentWindow,
  readCpuInfo,
  restoreDeclaredWindow,
  waitForOverwolf,
} from '../src/app/utils/overwolf';

test('regular browser does not wait for host injection', async () => {
  const host = await waitForOverwolf({
    userAgent: 'Browser',
    readHost: () => undefined,
    sleep: () => assert.fail('Browser preview should not wait'),
  });
  assert.equal(host, undefined);
});

test('Overwolf readiness finds late native injection', async () => {
  let waits = 0;
  const host = { version: 'test' } as typeof overwolf;
  assert.equal(
    await waitForOverwolf({
      userAgent: 'OverwolfClient',
      readHost: () => (waits === 2 ? host : undefined),
      sleep: async () => {
        waits += 1;
      },
    }),
    host,
  );
  assert.equal(waits, 2);
});

test('Overwolf readiness exits when injection never arrives', async () => {
  let waits = 0;
  assert.equal(
    await waitForOverwolf({
      userAgent: 'OverwolfClient',
      readHost: () => undefined,
      sleep: async () => {
        waits += 1;
      },
    }),
    undefined,
  );
  assert.equal(waits, 20);
});

test('hardware feature handles no host, failed query and successful CPU result', () => {
  const values: (string | null)[] = [];
  readCpuInfo(undefined, (v) => values.push(v));
  readCpuInfo(
    { getSystemInformation: (done) => done({ success: false }) },
    (v) => values.push(v),
  );
  readCpuInfo(
    {
      getSystemInformation: (done) =>
        done({
          success: true,
          systemInfo: { CPU: ' example CPU ' } as overwolf.utils.SystemInfo,
        }),
    },
    (v) => values.push(v),
  );
  assert.deepEqual(values, [null, null, 'example CPU']);
});

test('background only restores successfully obtained windows', () => {
  const calls: string[] = [];
  const report: string[] = [];
  const windows = {
    obtainDeclaredWindow(
      name: string,
      done: (result: overwolf.windows.WindowResult) => void,
    ) {
      if (name === 'desktop') {
        done({
          success: true,
          window: { id: 'desktop-id' } as overwolf.windows.WindowInfo,
        });
      } else {
        done({ success: false } as overwolf.windows.WindowResult);
      }
    },
    restore(
      id: string,
      done: (result: overwolf.windows.WindowIdResult) => void,
    ) {
      calls.push(id);
      done({ success: true });
    },
  } as Pick<typeof overwolf.windows, 'obtainDeclaredWindow' | 'restore'>;
  restoreDeclaredWindow(undefined, 'desktop', (msg) => report.push(msg));
  restoreDeclaredWindow(windows, 'desktop', (msg) => report.push(msg));
  restoreDeclaredWindow(windows, 'development', (msg) => report.push(msg));
  assert.deepEqual(calls, ['desktop-id']);
  assert.deepEqual(report, ['Could not obtain the development window.']);
});

test('desktop close ignores absent/failed native APIs and closes only a known window', () => {
  const closed: string[] = [];
  closeCurrentWindow(undefined);
  closeCurrentWindow({
    getCurrentWindow: (done) =>
      done({ success: false } as overwolf.windows.WindowResult),
    close: (id) => closed.push(id),
  });
  closeCurrentWindow({
    getCurrentWindow: (done) =>
      done({
        success: true,
        window: { id: 'desktop-id' } as overwolf.windows.WindowInfo,
      }),
    close: (id) => closed.push(id),
  });
  assert.deepEqual(closed, ['desktop-id']);
});
