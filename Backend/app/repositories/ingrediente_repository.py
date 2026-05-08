from app.repositories.base_repository import BaseRepository
from app.models.ingrediente_model import Ingrediente

class IngredienteRepository(BaseRepository[Ingrediente]):
    def __init__(self, session):
        super().__init__(session, Ingrediente)
