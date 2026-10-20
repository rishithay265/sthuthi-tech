import { readFileSync, mkdtempSync, writeFileSync, unlinkSync, rmdirSync } from 'node:fs';
import { parseEnv } from 'node:util';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const requiredKeys = ['RESEND_API_KEY', 'CONTACT_FROM_EMAIL', 'CONTACT_TO_EMAIL', 'VERIFY_TO_EMAIL'];

export function contactConfiguration(text) {
  const source = parseEnv(text);
  const result = {};
  for (const key of requiredKeys) {
    if (!source[key]?.trim()) throw new Error(`Missing required setting: ${key}`);
    result[key] = source[key].trim();
  }
  return result;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const configuration = contactConfiguration(readFileSync(new URL('../.env', import.meta.url), 'utf8'));
    if (process.argv.length === 2 || process.argv[2] === '--check') {
      console.log(JSON.stringify({configuredKeys: requiredKeys, valuesDisplayed: false, applied: false}));
    } else if (process.argv.length === 3 && process.argv[2] === '--apply') {
      const identity = spawnSync('aws', ['sts', 'get-caller-identity', '--profile', 'academy-production', '--region', 'ap-south-1', '--output', 'json', '--no-cli-pager'], {encoding: 'utf8'});
      if (identity.status !== 0) throw new Error('Deployment identity check failed; no secret was created.');
      const caller = JSON.parse(identity.stdout);
      if (caller.Account !== '355628740109' || !caller.Arn.startsWith('arn:aws:sts::355628740109:assumed-role/SthuthiAcademyProductionDeployment/')) throw new Error('Unexpected identity; no secret was created.');
      // macOS denies reopening the spawned stdin pipe via /dev/stdin.
      // Use a private ephemeral payload file, never secret values in argv.
      const payloadDirectory = mkdtempSync(join(tmpdir(), 'sthuthi-contact-secret-'));
      const payloadFile = join(payloadDirectory, 'payload.json');
      let result;
      try {
        writeFileSync(payloadFile, JSON.stringify({Name: 'sthuthi-tech-production/contact', Description: 'Existing main website Resend contact settings, migrated without displaying values.', SecretString: JSON.stringify(configuration), Tags: [{Key: 'Application', Value: 'SthuthiTech'}, {Key: 'Environment', Value: 'production'}, {Key: 'ManagedBy', Value: 'Codex'}]}), {mode: 0o600, flag: 'wx'});
        result = spawnSync('aws', ['secretsmanager', 'create-secret', '--cli-input-json', `file://${payloadFile}`, '--query', 'ARN', '--output', 'text', '--profile', 'academy-production', '--region', 'ap-south-1', '--no-cli-pager'], {encoding: 'utf8'});
      } finally {
        try { unlinkSync(payloadFile); } finally { rmdirSync(payloadDirectory); }
      }
      if (result.status !== 0) {
        const knownErrors = ['AccessDeniedException', 'AccessDenied', 'ResourceExistsException', 'ExpiredToken', 'Your session has expired', 'Invalid JSON', 'Unable to load paramfile', 'Could not connect to the endpoint URL'];
        const errorCode = knownErrors.find(code => result.stderr.includes(code)) ?? result.stderr.match(/\((\w+)\) when calling the CreateSecret operation/)?.[1] ?? result.error?.code ?? 'CreateSecretFailed';
        // Never print the input, provider key, or raw error payload.
        throw new Error(`${errorCode}; secret was not created. Existing secrets are never overwritten.`);
      }
      const arn = result.stdout.trim();
      if (!/^arn:aws:secretsmanager:ap-south-1:355628740109:secret:sthuthi-tech-production\/contact-[A-Za-z0-9]{6}$/.test(arn)) throw new Error('Unexpected creation response; inspect secret metadata before continuing.');
      console.log(JSON.stringify({createdSecretArn: arn, valuesDisplayed: false}));
    } else throw new Error('Use --check or --apply only.');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
