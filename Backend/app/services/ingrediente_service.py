from sqlmodel import Session, select
#from app.models.models import Ingrediente
from app.models.ingrediente_model import Ingrediente
from fastapi import HTTPException
from app.schemas.ingrediente_schema import IngredienteCreate

def get_ingredientes(session: Session):
    return session.exec(select(Ingrediente)).all()

def get_ingrediente_by_id(session: Session, ingrediente_id: int):
    ingrediente = session.get(Ingrediente, ingrediente_id)
    if not ingrediente:
        raise HTTPException(status_code=404, detail="Ingrediente no encontrado")
    return ingrediente

def create_ingrediente(session: Session, data: IngredienteCreate):
    ingrediente = Ingrediente(
        nombre=data.nombre,
        descripcion=data.descripcion,
        es_alergeno=data.es_alergeno
    )
    session.add(ingrediente)
    session.commit()
    session.refresh(ingrediente)
    return ingrediente

def update_ingrediente(session: Session, ingrediente_id: int, data: IngredienteCreate):
    ingrediente = session.get(Ingrediente, ingrediente_id)
    if not ingrediente:
        raise HTTPException(status_code=404, detail="Ingrediente no encontrado")

    ingrediente.nombre = data.nombre
    ingrediente.descripcion = data.descripcion
    ingrediente.es_alergeno = data.es_alergeno

    session.add(ingrediente)
    session.commit()
    session.refresh(ingrediente)
    return ingrediente

def delete_ingrediente(session: Session, ingrediente_id: int):
    ingrediente = session.get(Ingrediente, ingrediente_id)
    if not ingrediente:
        raise HTTPException(status_code=404, detail="Ingrediente no encontrado")

    session.delete(ingrediente)
    session.commit()
