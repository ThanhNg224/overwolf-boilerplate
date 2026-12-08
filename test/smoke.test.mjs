import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import net from 'node:net';
import { test } from 'node:test';

test('built manifest references files that exist', () => {
  const root = new URL('../dist/overwolf/', import.meta.url);
  const manifest = JSON.parse(
    fs.readFileSync(new URL('manifest.json', root), 'utf8'),
  );
  assert.ok(manifest.data.windows[manifest.data.start_window]);
  for (const win of Object.values(manifest.data.windows)) {
    assert.ok(fs.statSync(new URL(win.file, root)).isFile(), win.file);
  }
});

test('built API serves its hello route', { timeout: 10000 }, async (t) => {
  const listener = net.createServer();
  listener.listen(0, '127.0.0.1');
  await once(listener, 'listening');
  const { port } = listener.address();
  await new Promise((resolve) => listener.close(resolve));

  const server = spawn(process.execPath, ['dist/server/server.js'], {
    env: { ...process.env, PORT: String(port) },
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  t.after(() => server.kill());
  const ready = once(server.stdout, 'data');
  const exited = once(server, 'exit').then(([code]) => {
    throw new Error(`Server exited before becoming ready (code ${code})`);
  });
  await Promise.race([ready, exited]);
  const res = await fetch(`http://127.0.0.1:${port}/api/hello`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { message: 'Hello World!' });
});
