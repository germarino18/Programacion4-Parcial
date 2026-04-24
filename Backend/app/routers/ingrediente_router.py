from fastapi import APIRouter, Depends
from sqlmodel import Session
from app.db.database import get_session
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
def listar_ingredientes(session: Session = Depends(get_session)):
    return get_ingredientes(session)

@router.post("/", response_model=IngredienteRead, status_code=201)
def crear_ingrediente_endpoint(data: IngredienteCreate, session: Session = Depends(get_session)):
    return create_ingrediente(session, data)

@router.get("/{id}", response_model=IngredienteRead)
def obtener_ingrediente(id: int, session: Session = Depends(get_session)):
    return get_ingrediente_by_id(session, id)

@router.put("/{id}", response_model=IngredienteRead)
def actualizar_ingrediente(id: int, data: IngredienteCreate, session: Session = Depends(get_session)):
    return update_ingrediente(session, id, data)

@router.delete("/{id}", status_code=204)
def eliminar_ingrediente(id: int, session: Session = Depends(get_session)):
    delete_ingrediente(session, id)