from sqlmodel import Session, select
#from app.models.models import Categoria
from app.models.categoria_model import Categoria
from fastapi import HTTPException
from app.schemas.categoria_schema import CategoriaCreate

def get_categorias(session: Session):
    return session.exec(select(Categoria)).all()

def get_categoria_by_id(session: Session, categoria_id: int):
    categoria = session.get(Categoria, categoria_id)
    if not categoria:
        raise HTTPException(status_code=404, detail="Categoria no encontrada")
    return categoria

def create_categoria(session: Session, data: CategoriaCreate):
    categoria = Categoria(
        nombre=data.nombre,
        descripcion=data.descripcion,
        imagen_url=data.imagen_url,
        parent_id=data.parent_id
    )
    session.add(categoria)
    session.commit()
    session.refresh(categoria)
    return categoria

def update_categoria(session: Session, categoria_id: int, data: CategoriaCreate):
    categoria = session.get(Categoria, categoria_id)
    if not categoria:
        raise HTTPException(status_code=404, detail="Categoria no encontrada")
    
    categoria.nombre = data.nombre
    categoria.descripcion = data.descripcion
    categoria.imagen_url = data.imagen_url
    categoria.parent_id = data.parent_id
    
    session.add(categoria)
    session.commit()
    session.refresh(categoria)
    return categoria

def delete_categoria(session: Session, categoria_id: int):
    categoria = session.get(Categoria, categoria_id)
    if not categoria:
        raise HTTPException(status_code=404, detail="Categoria no encontrada")
    
    session.delete(categoria)
    session.commit()
