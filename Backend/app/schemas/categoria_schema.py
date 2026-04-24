from sqlmodel import SQLModel
from pydantic import Field
from typing import Annotated, Optional

class CategoriaBase(SQLModel):
    nombre: Annotated[str, Field(min_length=3, max_length=100, description="El nombre de la categoría")]
    descripcion: str = ""
    imagen_url: Optional[str] = None
    parent_id: Optional[int] = None

class CategoriaCreate(CategoriaBase):
    pass

class CategoriaRead(CategoriaBase):
    id: int
