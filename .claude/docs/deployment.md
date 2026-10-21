# Deployment & Infrastructure

Single production environment; there is no staging.

## Site deploy

`.github/workflows/deploy-site.yml` — **manual trigger only** (`workflow_dispatch`). It runs `npm install && npm run build` on Node 22, then `aws s3 sync dist s3://seyva-static-site` (us-west-2) and invalidates the CloudFront distribution whose comment is `SEyVA CF distribution` (`/*`).

Implications:
- The build output dir must stay `dist/` (`distDir` in `next.config.mjs`); the workflow depends on it.
- Anything that breaks static export breaks deploy.
- Merging to `main` does not deploy the site. It does update the docs site (GitHub Pages from `docs/`).

## Infrastructure (`infra/`)

Terraform, AWS provider. Remote state in S3 bucket `tf-state-seyva`. Manages: S3 buckets (`storage.tf`: site + media), two CloudFront distributions (`network.tf`: site + media), Route53 zone, ACM cert and records for `seyva.mx` / `www` / `media` / `docs` (`dns.tf`, Hostinger mail records in `locals.tf`), and IAM (`iam.tf`).

Flow: `terraform init` → `terraform plan` → `terraform apply`. Never run `apply` without the user's explicit go-ahead — it changes production.

Human-facing procedures (in Spanish): `docs/deployment.md`, `docs/procedures.md`, `docs/iac.md`.
