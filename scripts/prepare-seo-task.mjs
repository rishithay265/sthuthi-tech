import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const args = ['--profile', 'academy-production', '--region', 'ap-south-1', '--output', 'json']
const task = JSON.parse(execFileSync('aws', ['ecs', 'describe-task-definition', '--task-definition', 'sthuthi-tech-production-main:2', ...args])).taskDefinition
assert.equal(task.family, 'sthuthi-tech-production-main')
assert.equal(task.containerDefinitions.length, 1)
assert.equal(task.runtimePlatform.cpuArchitecture, 'ARM64')
const previous = task.containerDefinitions[0].image
task.containerDefinitions[0].image = '355628740109.dkr.ecr.ap-south-1.amazonaws.com/sthuthi-tech-production/main@sha256:bd33ac3639467638bffaffdd245a9154e10decc4f22d6f7c9dffa843153ce3fa'
for (const key of ['taskDefinitionArn', 'revision', 'status', 'requiresAttributes', 'compatibilities', 'registeredAt', 'registeredBy', 'deregisteredAt']) delete task[key]
task.tags = JSON.parse(readFileSync('infra/main-website/task-definition-articles-20261016.json')).tags
writeFileSync('infra/main-website/task-definition-seo-20261016.json', JSON.stringify(task, null, 2) + '\n')
console.log(JSON.stringify({ previous, next: task.containerDefinitions[0].image, changed: 'containerDefinitions[0].image only; preserved existing tags' }))
