# Generic 404 DTO
from typing import Dict

from fastapi import FastAPI
from fastapi.responses import JSONResponse
from pydantic import BaseModel


class NotFoundDTO(BaseModel):
    message: str
