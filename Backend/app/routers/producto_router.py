from typing import Annotated
from fastapi import APIRouter, Depends, Query, Path
from app.db.database import get_uow
from app.uow.unit_of_work import UnitOfWork
from app.schemas.producto_schema import ProductoCreate, ProductoRead
from app.services.producto_service import (
    get_productos,
    get_producto_by_id,
    create_producto,
    update_producto,
    delete_producto
)

router = APIRouter(prefix="/productos", tags=["Productos"])

@router.get("/", response_model=list[ProductoRead])
def listar_productos(
    uow: UnitOfWork = Depends(get_uow),
    skip: Annotated[int, Query(ge=0, description="Registros a saltar")] = 0,
    limit: Annotated[int, Query(le=100, description="Límite de registros")] = 100
):
    return get_productos(uow, skip=skip, limit=limit)

@router.get("/{id}", response_model=ProductoRead)
def obtener_producto(
    id: Annotated[int, Path(ge=1, description="ID del producto")], 
    uow: UnitOfWork = Depends(get_uow)
):
    return get_producto_by_id(uow, id)

@router.post("/", response_model=ProductoRead, status_code=201)
def crear_producto_endpoint(data: ProductoCreate, uow: UnitOfWork = Depends(get_uow)):
    return create_producto(uow, data)

@router.put("/{id}", response_model=ProductoRead)
def actualizar_producto_endpoint(id: int, data: ProductoCreate, uow: UnitOfWork = Depends(get_uow)):
    return update_producto(uow, id, data)

@router.delete("/{id}", status_code=204)
def eliminar_producto_endpoint(id: int, uow: UnitOfWork = Depends(get_uow)):
    delete_producto(uow, id)