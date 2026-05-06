from typing import List, Optional 
from datetime import datetime, timezone 
from sqlmodel import SQLModel, Field, Relationship, Column, JSON

def get_utc_now():
    return datetime.now(timezone.utc)

class ProductoCategoria(SQLModel, table=True):
    producto_id: Optional[int] = Field(default=None, foreign_key="producto.id", primary_key=True)
    categoria_id: Optional[int] = Field(default=None, foreign_key="categoria.id", primary_key=True)
    es_principal: bool = Field(default=False)
    created_at: datetime = Field(default_factory=get_utc_now)