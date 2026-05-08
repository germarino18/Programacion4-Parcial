from sqlmodel import Session
from app.repositories.producto_repository import ProductoRepository
from app.repositories.categoria_repository import CategoriaRepository
from app.repositories.ingrediente_repository import IngredienteRepository

class UnitOfWork:
    def __init__(self, session: Session):
        self.session = session
        self.productos = ProductoRepository(self.session)
        self.categorias = CategoriaRepository(self.session)
        self.ingredientes = IngredienteRepository(self.session)

    def commit(self):
        self.session.commit()

    def rollback(self):
        self.session.rollback()
