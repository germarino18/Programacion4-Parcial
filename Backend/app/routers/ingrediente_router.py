from fastapi import APIRouter, Depends
from app.db.database import get_uow
from app.uow.unit_of_work import UnitOfWork
from app.schemas.ingrediente_schema import IngredienteCreate, IngredienteRead
from app.services.ingrediente_service import (
    get_ingredientes,
    get_ingrediente_by_id,
    create_ingrediente,
    update_ingrediente,
    delete_ingrediente
)

router = APIRouter(prefix="/ingredientes", tags=["Ingredientes"])

@router.get("/", response_model=list[IngredienteRead])
def listar_ingredientes(uow: UnitOfWork = Depends(get_uow)):
    return get_ingredientes(uow)

@router.get("/{id}", response_model=IngredienteRead)
def obtener_ingrediente(id: int, uow: UnitOfWork = Depends(get_uow)):
    return get_ingrediente_by_id(uow, id)

@router.post("/", response_model=IngredienteRead, status_code=201)
def crear_ingrediente_endpoint(data: IngredienteCreate, uow: UnitOfWork = Depends(get_uow)):
    return create_ingrediente(uow, data)

@router.put("/{id}", response_model=IngredienteRead)
def actualizar_ingrediente_endpoint(id: int, data: IngredienteCreate, uow: UnitOfWork = Depends(get_uow)):
    return update_ingrediente(uow, id, data)

@router.delete("/{id}", status_code=204)
def eliminar_ingrediente_endpoint(id: int, uow: UnitOfWork = Depends(get_uow)):
    delete_ingrediente(uow, id)