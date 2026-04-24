from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.db.database import engine
from sqlmodel import SQLModel

from app.routers import producto_router, categoria_router, ingrediente_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    SQLModel.metadata.create_all(engine)

app.include_router(producto_router.router)
app.include_router(categoria_router.router)
app.include_router(ingrediente_router.router)