from typing import List, Optional 
from datetime import datetime, timezone 
from sqlmodel import SQLModel, Field, Relationship, Column, JSON

def get_utc_now():
    return datetime.now(timezone.utc)

class ProductoIngrediente(SQLModel, table=True):
    producto_id: Optional[int] = Field(default=None, foreign_key="producto.id", primary_key=True)
    ingrediente_id: Optional[int] = Field(default=None, foreign_key="ingrediente.id", primary_key=True)
    es_removible: bool = Field(default=False)