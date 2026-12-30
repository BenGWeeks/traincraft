#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
test -f web/out/index.html
test -f web/out/staticwebapp.config.json
# Use an authenticated Azure CLI session. Never put a deployment token in Git or arguments.
SWA_CLI_DEPLOYMENT_TOKEN=$(az staticwebapp secrets list --subscription "${AZURE_SUBSCRIPTION:?Set AZURE_SUBSCRIPTION}" --resource-group "${AZURE_RESOURCE_GROUP:?Set AZURE_RESOURCE_GROUP}" --name traincraft-website --query properties.apiKey -o tsv)
test -n "$SWA_CLI_DEPLOYMENT_TOKEN"
export SWA_CLI_DEPLOYMENT_TOKEN
swa deploy ./web/out --env production
