from sqlmodel import SQLModel
from pydantic import Field
from typing import Annotated

class IngredienteBase(SQLModel):
    nombre: Annotated[str, Field(min_length=3, max_length=100, description="El nombre del ingrediente")]
    descripcion: str = ""
    es_alergeno: bool = False

class IngredienteCreate(IngredienteBase):
    pass

class IngredienteRead(IngredienteBase):
    id: int
