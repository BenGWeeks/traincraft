#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
case "${1:-website}" in
  website) app=traincraft-website; folder=web/out; url=https://thetraincraft.com/ ;;
  demo) app=traincraft-demo; folder=web/out-demo; url=https://demo.thetraincraft.com/ ;;
  *) echo "Use website or demo" >&2; exit 2 ;;
esac
test -f "$folder/staticwebapp.config.json"
grep -Fq "rel=\"canonical\" href=\"$url\"" "$folder/index.html"
# Use an authenticated Azure CLI session. Never put a deployment token in Git or arguments.
SWA_CLI_DEPLOYMENT_TOKEN=$(az staticwebapp secrets list --subscription "${AZURE_SUBSCRIPTION:?Set AZURE_SUBSCRIPTION}" --resource-group "${AZURE_RESOURCE_GROUP:?Set AZURE_RESOURCE_GROUP}" --name "$app" --query properties.apiKey -o tsv)
test -n "$SWA_CLI_DEPLOYMENT_TOKEN"
export SWA_CLI_DEPLOYMENT_TOKEN
swa deploy "$folder" --env production --no-use-keychain
