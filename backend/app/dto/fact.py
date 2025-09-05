from typing import Optional

from pydantic import BaseModel


class FactDTO(BaseModel):
    id: int
    fact: str
    name: str
    extra_field: Optional[str] = None
