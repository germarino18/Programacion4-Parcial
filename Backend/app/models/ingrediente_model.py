from typing import List, Optional, TYPE_CHECKING
from datetime import datetime, timezone
from sqlmodel import SQLModel, Field, Relationship
from app.models.productoIngrediente_model import ProductoIngrediente

if TYPE_CHECKING:
    from app.models.producto_model import Producto

def get_utc_now():
    return datetime.now(timezone.utc)

class Ingrediente(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str = Field(max_length=100, unique=True)
    descripcion: str
    es_alergeno: bool = Field(default=False)
    
    created_at: datetime = Field(default_factory=get_utc_now)
    updated_at: datetime = Field(default_factory=get_utc_now)

    productos: List["Producto"] = Relationship(
        back_populates="ingredientes", link_model=ProductoIngrediente
    )
