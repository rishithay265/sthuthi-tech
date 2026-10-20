#!/usr/bin/env node
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);
const credentialsDir = join(process.cwd(), 'public', 'credentials');
let files = [];
try {
  files = readdirSync(credentialsDir).filter(name => name.endsWith('.json'));
} catch {
  files = [];
}

if (files.length === 0) {
  console.log(JSON.stringify({ credentialFiles: 0, skipped: true }));
  process.exit(0);
}

async function fetchCredential(path) {
  const { stdout } = await run('curl', [
    '-sS', '--connect-timeout', '10', '--max-time', '20',
    '-D', '-', '-o', '/dev/null',
    `https://sthuthi-tech.com${path}`,
  ], { maxBuffer: 1024 * 1024 });
  const headerBlock = stdout.split('\r\n\r\n').filter(Boolean).pop() ?? '';
  const lines = headerBlock.split('\r\n');
  const status = Number(lines[0]?.match(/^HTTP\/\S+\s+(\d+)/)?.[1]);
  const headers = new Map(lines.slice(1).map(line => {
    const split = line.indexOf(':');
    return [line.slice(0, split).toLowerCase(), line.slice(split + 1).trim()];
  }));
  return { status, cacheControl: headers.get('cache-control') ?? '' };
}

for (const file of files) {
  const path = `/credentials/${file}`;
  const result = await fetchCredential(path);
  assert.equal(result.status, 200, path);
  assert.match(result.cacheControl, /no-store/i, `${path} must not be cached`);
}

console.log(JSON.stringify({ credentialFiles: files.length, cacheControl: 'no-store', verified: true }));
