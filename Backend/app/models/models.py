#from typing import List, Optional
#from datetime import datetime, timezone
#from sqlmodel import SQLModel, Field, Relationship, Column, JSON

#def get_utc_now():
    #return datetime.now(timezone.utc)

# Tablas intermedias

#class ProductoCategoria(SQLModel, table=True):
    #producto_id: Optional[int] = Field(default=None, foreign_key="producto.id", primary_key=True)
    #categoria_id: Optional[int] = Field(default=None, foreign_key="categoria.id", primary_key=True)
    #es_principal: bool = Field(default=False)
    #created_at: datetime = Field(default_factory=get_utc_now)


#class ProductoIngrediente(SQLModel, table=True):
    #producto_id: Optional[int] = Field(default=None, foreign_key="producto.id", primary_key=True)
    #ingrediente_id: Optional[int] = Field(default=None, foreign_key="ingrediente.id", primary_key=True)
    #es_removible: bool = Field(default=False)


# Tablas Principales

#class Producto(SQLModel, table=True):
    #id: Optional[int] = Field(default=None, primary_key=True)
    #nombre: str = Field(max_length=150)
    #descripcion: str
    #precio_base: float = Field(default=0.0)
    #imagenes_url: List[str] = Field(default=[], sa_column=Column(JSON))
    #stock_cantidad: int = Field(default=0)
    #disponible: bool = Field(default=True)
    
    #created_at: datetime = Field(default_factory=get_utc_now)
    #updated_at: datetime = Field(default_factory=get_utc_now)
    #deleted_at: Optional[datetime] = None
    
    #categorias: List["Categoria"] = Relationship(
    #    back_populates="productos", link_model=ProductoCategoria
    #)
    
    #ingredientes: List["Ingrediente"] = Relationship(
    #    back_populates="productos", link_model=ProductoIngrediente
    #)


#class Categoria(SQLModel, table=True):
    #id: Optional[int] = Field(default=None, primary_key=True)
    #parent_id: Optional[int] = Field(default=None, foreign_key="categoria.id")
    #nombre: str = Field(max_length=100, unique=True)
    #descripcion: str
    #imagen_url: Optional[str] = None
    
    #created_at: datetime = Field(default_factory=get_utc_now)
    #updated_at: datetime = Field(default_factory=get_utc_now)
    #deleted_at: Optional[datetime] = None

    #productos: List[Producto] = Relationship(
        #back_populates="categorias", link_model=ProductoCategoria
    #)


#class Ingrediente(SQLModel, table=True):
    #id: Optional[int] = Field(default=None, primary_key=True)
    #nombre: str = Field(max_length=100, unique=True)
    #descripcion: str
    #es_alergeno: bool = Field(default=False)
    
    #created_at: datetime = Field(default_factory=get_utc_now)
    #updated_at: datetime = Field(default_factory=get_utc_now)

    #productos: List[Producto] = Relationship(
        #back_populates="ingredientes", link_model=ProductoIngrediente
    #)