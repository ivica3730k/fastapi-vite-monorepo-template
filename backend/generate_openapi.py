# backend/generate_openapi.py
import json
from pathlib import Path

from fastapi.openapi.utils import get_openapi

from main import app

# Generate OpenAPI schema
openapi_schema = get_openapi(title=app.title, version=app.version, routes=app.routes)

# Output file path
output_file = Path(__file__).parent / "openapi.json"

# Write JSON to file
with open(output_file, "w", encoding="utf-8") as f:
    json.dump(openapi_schema, f, indent=2)

# Print only absolute path
print(output_file.resolve())
