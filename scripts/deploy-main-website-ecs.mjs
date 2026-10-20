#!/usr/bin/env node
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const config = JSON.parse(readFileSync(join(__dirname, '../infra/main-website/deploy-config.json'), 'utf8'));

const imageDigest = process.env.IMAGE_DIGEST?.replace(/^sha256:/, '');
assert.ok(imageDigest, 'IMAGE_DIGEST is required (sha256 hex, with or without sha256: prefix)');

const account = process.env.AWS_ACCOUNT_ID ?? config.account;
const region = process.env.AWS_REGION ?? config.region;
const repository = process.env.ECR_REPOSITORY ?? config.ecrRepository;
const cluster = process.env.ECS_CLUSTER ?? config.cluster;
const service = process.env.ECS_SERVICE ?? config.service;
const taskFamily = process.env.ECS_TASK_FAMILY ?? config.taskFamily;
const containerName = process.env.ECS_CONTAINER_NAME ?? config.containerName;

const image = `${account}.dkr.ecr.${region}.amazonaws.com/${repository}@sha256:${imageDigest}`;

const described = JSON.parse(execFileSync('aws', [
  'ecs', 'describe-task-definition',
  '--task-definition', taskFamily,
  '--region', region,
  '--output', 'json',
], { encoding: 'utf8' }));

const taskDefinition = described.taskDefinition;
for (const key of [
  'taskDefinitionArn', 'revision', 'status', 'requiresAttributes',
  'compatibilities', 'registeredAt', 'registeredBy', 'deregisteredAt',
]) {
  delete taskDefinition[key];
}

const container = taskDefinition.containerDefinitions.find(def => def.name === containerName);
assert.ok(container, `Container ${containerName} not found in ${taskFamily}`);
container.image = image;

const registered = JSON.parse(execFileSync('aws', [
  'ecs', 'register-task-definition',
  '--region', region,
  '--cli-input-json', JSON.stringify(taskDefinition),
  '--output', 'json',
], { encoding: 'utf8' }));

const newArn = registered.taskDefinition.taskDefinitionArn;
const newRevision = registered.taskDefinition.revision;
const newId = `${taskFamily}:${newRevision}`;

execFileSync('aws', [
  'ecs', 'update-service',
  '--cluster', cluster,
  '--service', service,
  '--task-definition', newId,
  '--force-new-deployment',
  '--region', region,
  '--output', 'json',
], { stdio: 'inherit' });

console.log(JSON.stringify({
  cluster,
  service,
  taskDefinition: newId,
  taskDefinitionArn: newArn,
  image,
  imageDigest: `sha256:${imageDigest}`,
}));
