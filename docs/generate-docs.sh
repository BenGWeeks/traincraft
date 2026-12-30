#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
asciidoctor-pdf --failure-level WARN -a pdf-theme=themes/traincraft-theme.yml \
  TECHNICAL_SOLUTION_DOCUMENT.adoc -o TECHNICAL_SOLUTION_DOCUMENT.pdf
