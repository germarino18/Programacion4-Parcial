from typing import List, Optional, TYPE_CHECKING
from datetime import datetime, timezone 
from sqlmodel import SQLModel, Field, Relationship 
from app.models.productoCategoria_model import ProductoCategoria

if TYPE_CHECKING:
    from app.models.producto_model import Producto

def get_utc_now():
    return datetime.now(timezone.utc)

class Categoria(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    parent_id: Optional[int] = Field(default=None, foreign_key="categoria.id")
    nombre: str = Field(max_length=100, unique=True)
    descripcion: str
    imagen_url: Optional[str] = None
    
    created_at: datetime = Field(default_factory=get_utc_now)
    updated_at: datetime = Field(default_factory=get_utc_now)
    deleted_at: Optional[datetime] = None

    productos: List["Producto"] = Relationship(
        back_populates="categorias", link_model=ProductoCategoria
    )