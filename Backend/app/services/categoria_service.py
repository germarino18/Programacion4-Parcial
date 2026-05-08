from app.models.categoria_model import Categoria
from app.uow.unit_of_work import UnitOfWork
from fastapi import HTTPException
from app.schemas.categoria_schema import CategoriaCreate

def get_categorias(uow: UnitOfWork):
    return uow.categorias.get_all()

def get_categoria_by_id(uow: UnitOfWork, categoria_id: int):
    categoria = uow.categorias.get_by_id(categoria_id)
    if not categoria:
        raise HTTPException(status_code=404, detail="Categoria no encontrada")
    return categoria

def create_categoria(uow: UnitOfWork, data: CategoriaCreate):
    categoria = Categoria(
        nombre=data.nombre,
        descripcion=data.descripcion,
        imagen_url=data.imagen_url,
        parent_id=data.parent_id
    )
    uow.categorias.create(categoria)
    uow.commit()
    uow.categorias.refresh(categoria)
    return categoria

def update_categoria(uow: UnitOfWork, categoria_id: int, data: CategoriaCreate):
    categoria = uow.categorias.get_by_id(categoria_id)
    if not categoria:
        raise HTTPException(status_code=404, detail="Categoria no encontrada")
    
    categoria.nombre = data.nombre
    categoria.descripcion = data.descripcion
    categoria.imagen_url = data.imagen_url
    categoria.parent_id = data.parent_id
    
    uow.categorias.update(categoria)
    uow.commit()
    uow.categorias.refresh(categoria)
    return categoria

def delete_categoria(uow: UnitOfWork, categoria_id: int):
    categoria = uow.categorias.get_by_id(categoria_id)
    if not categoria:
        raise HTTPException(status_code=404, detail="Categoria no encontrada")
    
    uow.categorias.delete(categoria)
    uow.commit()
