from abc import ABC, abstractmethod
from typing import Optional

from app.dto.fact import FactDTO
from app.exceptions import FactNotFoundException


class FactDAO(ABC):
    @abstractmethod
    def get_fact(self, id: int) -> FactDTO:
        pass


class InMemoryFactDAO(FactDAO):
    def __init__(self):
        self.facts = [
            FactDTO(id=1, fact="Cats are great pets.", name="Cat Fact"),
            FactDTO(id=2, fact="The Earth is round.", name="Earth Fact"),
            FactDTO(
                id=3,
                fact="Python is a programming language.",
                name="Python Fact",
                extra_field="Extra Info",
            ),
        ]

    def get_fact(self, id: int) -> FactDTO:
        fact: Optional[FactDTO] = next((fact for fact in self.facts if fact.id == id), None)
        if fact is None:
            raise FactNotFoundException
        return fact
