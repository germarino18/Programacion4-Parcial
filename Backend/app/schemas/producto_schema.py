from sqlmodel import SQLModel
from pydantic import Field
from typing import List, Annotated
from app.schemas.categoria_schema import CategoriaRead
from app.schemas.ingrediente_schema import IngredienteRead

class ProductoBase(SQLModel):
    nombre: Annotated[str, Field(min_length=3, max_length=150, description="El nombre del producto")]
    descripcion: str = ""
    precio_base: Annotated[float, Field(ge=0, description="El precio base debe ser >= 0")]
    stock_cantidad: Annotated[int, Field(ge=0, description="El stock no puede ser negativo")] = 0
    disponible: bool = True
    imagenes_url: List[str] = []

class ProductoCreate(ProductoBase):
    categorias_ids: Annotated[List[int], Field(min_length=1, description="Debe tener al menos una categoría")]
    ingredientes_ids: List[int] = []

class ProductoRead(ProductoBase):
    id: int
    categorias: List[CategoriaRead] = []
    ingredientes: List[IngredienteRead] = []
