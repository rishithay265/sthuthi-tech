# GitHub Actions deploy role (main website)

One-time AWS setup for [`.github/workflows/main-website-production.yml`](../../.github/workflows/main-website-production.yml).

## 1. OIDC provider

Skip if `token.actions.githubusercontent.com` already exists in IAM → Identity providers.

```bash
aws iam create-open-id-connect-provider \
  --url https://token.actions.githubusercontent.com \
  --client-id-list sts.amazonaws.com \
  --thumbprint-list 6938fd4d98bab03faadb97b34396831e3780aea1
```

## 2. Role and policy

```bash
aws iam create-role \
  --role-name SthuthiMainWebsiteGithubDeploy \
  --assume-role-policy-document file://infra/iam/github-deploy-trust.json

aws iam put-role-policy \
  --role-name SthuthiMainWebsiteGithubDeploy \
  --policy-name MainWebsiteGithubDeploy \
  --policy-document file://infra/iam/github-deploy-policy.json
```

Role ARN (for GitHub):

`arn:aws:iam::355628740109:role/SthuthiMainWebsiteGithubDeploy`

## 3. GitHub repository configuration

Set **Actions variable** (Settings → Secrets and variables → Actions → Variables):

| Name | Value |
|------|--------|
| `AWS_ROLE_ARN` | `arn:aws:iam::355628740109:role/SthuthiMainWebsiteGithubDeploy` |

Optional overrides (defaults live in [`infra/main-website/deploy-config.json`](../main-website/deploy-config.json)):

- `AWS_REGION`, `AWS_ACCOUNT_ID`, `ECR_REPOSITORY`, `ECS_CLUSTER`, `ECS_SERVICE`, `ECS_TASK_FAMILY`, `ECS_CONTAINER_NAME`

Using the GitHub CLI:

```bash
gh variable set AWS_ROLE_ARN --body 'arn:aws:iam::355628740109:role/SthuthiMainWebsiteGithubDeploy'
```

Trust policy `sub` is limited to `main` of this repo, in both the legacy and immutable-ID formats (this repo uses immutable subjects), so only runs on `main` (pushes and manual dispatches) can assume the role; pull requests cannot. Adjust [`github-deploy-trust.json`](github-deploy-trust.json) if the repository moves.

## 4. Automatic rollback (recommended, one-time)

Make ECS roll back by itself when a new deployment fails its health checks:

```bash
aws ecs update-service \
  --cluster sthuthi-academy-production \
  --service sthuthi-tech-production-main \
  --deployment-configuration 'deploymentCircuitBreaker={enable=true,rollback=true},maximumPercent=200,minimumHealthyPercent=100' \
  --region ap-south-1
```

## 5. Manual rollback

Point the service at a previous task definition revision:

```bash
aws ecs update-service --cluster sthuthi-academy-production \
  --service sthuthi-tech-production-main \
  --task-definition sthuthi-tech-production-main:<REVISION> --region ap-south-1
```
