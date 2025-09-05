import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.dao.fact import InMemoryFactDAO
from app.dto.fact import FactDTO
from app.dto.http import NotFoundDTO
from app.exceptions import FactNotFoundException

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

fact_dao = InMemoryFactDAO()


@app.get(
    "/facts/{id}",
    response_model=FactDTO,
    responses={404: {"model": NotFoundDTO, "description": "Fact not found"}},
)
def get_fact(id: int):
    try:
        return fact_dao.get_fact(id)
    except FactNotFoundException:
        # Construct and return NotFoundDTO
        return JSONResponse(
            status_code=404,
            content=NotFoundDTO(message=f"Fact with ID {id} not found").dict(),
        )


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
