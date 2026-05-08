from typing import List, Optional, TYPE_CHECKING
from datetime import datetime, timezone 
from sqlmodel import SQLModel, Field, Relationship, Column, JSON
from app.models.productoCategoria_model import ProductoCategoria
from app.models.productoIngrediente_model import ProductoIngrediente 

if TYPE_CHECKING:
    from app.models.categoria_model import Categoria
    from app.models.ingrediente_model import Ingrediente 

def get_utc_now():
    return datetime.now(timezone.utc)

class Producto(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str = Field(max_length=150)
    descripcion: str
    precio_base: float = Field(default=0.0)
    imagenes_url: List[str] = Field(default=[], sa_column=Column(JSON))
    stock_cantidad: int = Field(default=0)
    disponible: bool = Field(default=True)
    
    created_at: datetime = Field(default_factory=get_utc_now)
    updated_at: datetime = Field(default_factory=get_utc_now)
    deleted_at: Optional[datetime] = None
    
    categorias: List["Categoria"] = Relationship(
        back_populates="productos", link_model=ProductoCategoria
    )
    
    ingredientes: List["Ingrediente"] = Relationship(
        back_populates="productos", link_model=ProductoIngrediente
    )