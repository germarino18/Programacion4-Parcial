from fastapi import APIRouter, Depends
from app.db.database import get_uow
from app.uow.unit_of_work import UnitOfWork
from app.schemas.categoria_schema import CategoriaCreate, CategoriaRead
from app.services.categoria_service import (
    get_categorias,
    get_categoria_by_id,
    create_categoria,
    update_categoria,
    delete_categoria
)

router = APIRouter(prefix="/categorias", tags=["Categorias"])

@router.get("/", response_model=list[CategoriaRead])
def listar_categorias(uow: UnitOfWork = Depends(get_uow)):
    return get_categorias(uow)

@router.get("/{id}", response_model=CategoriaRead)
def obtener_categoria(id: int, uow: UnitOfWork = Depends(get_uow)):
    return get_categoria_by_id(uow, id)

@router.post("/", response_model=CategoriaRead, status_code=201)
def crear_categoria_endpoint(data: CategoriaCreate, uow: UnitOfWork = Depends(get_uow)):
    return create_categoria(uow, data)

@router.put("/{id}", response_model=CategoriaRead)
def actualizar_categoria_endpoint(id: int, data: CategoriaCreate, uow: UnitOfWork = Depends(get_uow)):
    return update_categoria(uow, id, data)

@router.delete("/{id}", status_code=204)
def eliminar_categoria_endpoint(id: int, uow: UnitOfWork = Depends(get_uow)):
    delete_categoria(uow, id)