from typing import Annotated
from fastapi import APIRouter, Depends, Query, Path
from sqlmodel import Session
from app.db.database import get_session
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
    session: Session = Depends(get_session),
    skip: Annotated[int, Query(ge=0, description="Registros a saltar")] = 0,
    limit: Annotated[int, Query(le=100, description="Límite de registros")] = 100
):
    return get_productos(session, skip=skip, limit=limit)


@router.get("/{id}", response_model=ProductoRead)
def obtener_producto(
    id: Annotated[int, Path(ge=1, description="ID del producto")], 
    session: Session = Depends(get_session)
):
    return get_producto_by_id(session, id)


@router.post("/", response_model=ProductoRead, status_code=201)
def crear_producto(data: ProductoCreate, session: Session = Depends(get_session)):
    return create_producto(session, data)


@router.put("/{id}", response_model=ProductoRead)
def actualizar_producto(id: int, data: ProductoCreate, session: Session = Depends(get_session)):
    return update_producto(session, id, data)


@router.delete("/{id}", status_code=204)
def eliminar_producto(id: int, session: Session = Depends(get_session)):
    delete_producto(session, id)