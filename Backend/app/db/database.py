from sqlmodel import create_engine, Session

DATABASE_URL = "postgresql://postgres:cementista@localhost:5432/integrador"

engine = create_engine(DATABASE_URL, echo=True)

def get_session():
    with Session(engine) as session:
        yield session

