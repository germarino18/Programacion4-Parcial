from app.repositories.base_repository import BaseRepository
from app.models.categoria_model import Categoria

class CategoriaRepository(BaseRepository[Categoria]):
    def __init__(self, session):
        super().__init__(session, Categoria)
