from sqlmodel import create_engine, Session
from fastapi import Depends

DATABASE_URL = "postgresql://postgres:cementista@localhost:5432/integrador"

engine = create_engine(DATABASE_URL, echo=True)

from app.uow.unit_of_work import UnitOfWork

def get_session():
    with Session(engine) as session:
        yield session

def get_uow(session: Session = Depends(get_session)):
    return UnitOfWork(session)

