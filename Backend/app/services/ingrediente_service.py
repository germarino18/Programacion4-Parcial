from app.models.ingrediente_model import Ingrediente
from app.uow.unit_of_work import UnitOfWork
from fastapi import HTTPException
from app.schemas.ingrediente_schema import IngredienteCreate

def get_ingredientes(uow: UnitOfWork):
    return uow.ingredientes.get_all()

def get_ingrediente_by_id(uow: UnitOfWork, ingrediente_id: int):
    ingrediente = uow.ingredientes.get_by_id(ingrediente_id)
    if not ingrediente:
        raise HTTPException(status_code=404, detail="Ingrediente no encontrado")
    return ingrediente

def create_ingrediente(uow: UnitOfWork, data: IngredienteCreate):
    ingrediente = Ingrediente(
        nombre=data.nombre,
        descripcion=data.descripcion,
        es_alergeno=data.es_alergeno
    )
    uow.ingredientes.create(ingrediente)
    uow.commit()
    uow.ingredientes.refresh(ingrediente)
    return ingrediente

def update_ingrediente(uow: UnitOfWork, ingrediente_id: int, data: IngredienteCreate):
    ingrediente = uow.ingredientes.get_by_id(ingrediente_id)
    if not ingrediente:
        raise HTTPException(status_code=404, detail="Ingrediente no encontrado")

    ingrediente.nombre = data.nombre
    ingrediente.descripcion = data.descripcion
    ingrediente.es_alergeno = data.es_alergeno

    uow.ingredientes.update(ingrediente)
    uow.commit()
    uow.ingredientes.refresh(ingrediente)
    return ingrediente

def delete_ingrediente(uow: UnitOfWork, ingrediente_id: int):
    ingrediente = uow.ingredientes.get_by_id(ingrediente_id)
    if not ingrediente:
        raise HTTPException(status_code=404, detail="Ingrediente no encontrado")

    uow.ingredientes.delete(ingrediente)
    uow.commit()
