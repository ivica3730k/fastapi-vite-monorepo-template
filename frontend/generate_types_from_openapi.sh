#!/bin/bash
set -e

if [ -z "$1" ]; then
  echo "Usage: $0 /path/to/openapi.json"
  exit 1
fi

OPENAPI_JSON="$1"

# Ensure api folder exists
mkdir -p src/api

# Copy OpenAPI JSON to frontend
cp "$OPENAPI_JSON" src/api/openapi.json
echo "Copied $OPENAPI_JSON to src/api/openapi.json"

# Generate TypeScript types
npx openapi-typescript src/api/openapi.json --output src/api/api.d.ts

rm src/api/openapi.json

echo "TypeScript types generated at src/api/api.d.ts"
