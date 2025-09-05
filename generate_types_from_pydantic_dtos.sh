#!/bin/bash
set -e

# Step 1: Run the backend Python generator inside backend/
OPENAPI_JSON_PATH=$(cd backend && python3 generate_openapi.py)

# Step 2: Run frontend script inside frontend/, passing the absolute path
(cd frontend && ./generate_types_from_openapi.sh "$OPENAPI_JSON_PATH")

rm "$OPENAPI_JSON_PATH"