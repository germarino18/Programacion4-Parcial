from sqlmodel import Session, select
#from app.models.models import Producto, Categoria, Ingrediente
from app.models.producto_model import Producto
from app.models.categoria_model import Categoria
from app.models.ingrediente_model import Ingrediente
#from app.models.productoIngrediente_model import ProductoIngrediente
#from app.models.productoCategoria_model import ProductoCategoria
from fastapi import HTTPException


def get_productos(session: Session, skip: int = 0, limit: int = 100):
    return session.exec(select(Producto).offset(skip).limit(limit)).all()


def get_producto_by_id(session: Session, producto_id: int):
    producto = session.get(Producto, producto_id)
    if not producto:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    return producto


def create_producto(session: Session, data):
    producto = Producto(
        nombre=data.nombre, 
        descripcion=data.descripcion,
        precio_base=data.precio_base,
        stock_cantidad=data.stock_cantidad,
        disponible=data.disponible,
        imagenes_url=data.imagenes_url
    )

    categorias = session.exec(
        select(Categoria).where(Categoria.id.in_(data.categorias_ids))
    ).all()

    ingredientes = session.exec(
        select(Ingrediente).where(Ingrediente.id.in_(data.ingredientes_ids))
    ).all()

    producto.categorias = categorias
    producto.ingredientes = ingredientes

    session.add(producto)
    session.commit()
    session.refresh(producto)

    return producto


def update_producto(session: Session, producto_id: int, data):
    producto = session.get(Producto, producto_id)

    if not producto:
        raise HTTPException(status_code=404, detail="Producto no encontrado")

    producto.nombre = data.nombre
    producto.descripcion = data.descripcion
    producto.precio_base = data.precio_base
    producto.stock_cantidad = data.stock_cantidad
    producto.disponible = data.disponible
    producto.imagenes_url = data.imagenes_url

    categorias = session.exec(
        select(Categoria).where(Categoria.id.in_(data.categorias_ids))
    ).all()

    ingredientes = session.exec(
        select(Ingrediente).where(Ingrediente.id.in_(data.ingredientes_ids))
    ).all()

    producto.categorias = categorias
    producto.ingredientes = ingredientes

    session.add(producto)
    session.commit()
    session.refresh(producto)

    return producto


def delete_producto(session: Session, producto_id: int):
    producto = session.get(Producto, producto_id)

    if not producto:
        raise HTTPException(status_code=404, detail="Producto no encontrado")

    session.delete(producto)
    session.commit()