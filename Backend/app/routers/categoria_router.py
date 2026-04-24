from fastapi import APIRouter, Depends
from sqlmodel import Session
from app.db.database import get_session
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
def listar_categorias(session: Session = Depends(get_session)):
    return get_categorias(session)

@router.post("/", response_model=CategoriaRead, status_code=201)
def crear_categoria_endpoint(data: CategoriaCreate, session: Session = Depends(get_session)):
    return create_categoria(session, data)

@router.get("/{id}", response_model=CategoriaRead)
def obtener_categoria(id: int, session: Session = Depends(get_session)):
    return get_categoria_by_id(session, id)

@router.put("/{id}", response_model=CategoriaRead)
def actualizar_categoria(id: int, data: CategoriaCreate, session: Session = Depends(get_session)):
    return update_categoria(session, id, data)

@router.delete("/{id}", status_code=204)
def eliminar_categoria(id: int, session: Session = Depends(get_session)):
    delete_categoria(session, id)