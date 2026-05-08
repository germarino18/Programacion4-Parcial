from app.repositories.base_repository import BaseRepository
from app.models.producto_model import Producto

class ProductoRepository(BaseRepository[Producto]):
    def __init__(self, session):
        super().__init__(session, Producto)
