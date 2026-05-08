from app.models.producto_model import Producto
from app.uow.unit_of_work import UnitOfWork
from fastapi import HTTPException

def get_productos(uow: UnitOfWork, skip: int = 0, limit: int = 100):
    return uow.productos.get_all(skip=skip, limit=limit)

def get_producto_by_id(uow: UnitOfWork, producto_id: int):
    producto = uow.productos.get_by_id(producto_id)
    if not producto:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    return producto

def create_producto(uow: UnitOfWork, data):
    producto = Producto(
        nombre=data.nombre, 
        descripcion=data.descripcion,
        precio_base=data.precio_base,
        stock_cantidad=data.stock_cantidad,
        disponible=data.disponible,
        imagenes_url=data.imagenes_url
    )

    producto.categorias = uow.categorias.get_by_ids(data.categorias_ids)
    producto.ingredientes = uow.ingredientes.get_by_ids(data.ingredientes_ids)

    uow.productos.create(producto)
    uow.commit()
    uow.productos.refresh(producto)

    return producto

def update_producto(uow: UnitOfWork, producto_id: int, data):
    producto = uow.productos.get_by_id(producto_id)

    if not producto:
        raise HTTPException(status_code=404, detail="Producto no encontrado")

    producto.nombre = data.nombre
    producto.descripcion = data.descripcion
    producto.precio_base = data.precio_base
    producto.stock_cantidad = data.stock_cantidad
    producto.disponible = data.disponible
    producto.imagenes_url = data.imagenes_url

    producto.categorias = uow.categorias.get_by_ids(data.categorias_ids)
    producto.ingredientes = uow.ingredientes.get_by_ids(data.ingredientes_ids)

    uow.productos.update(producto)
    uow.commit()
    uow.productos.refresh(producto)

    return producto

def delete_producto(uow: UnitOfWork, producto_id: int):
    producto = uow.productos.get_by_id(producto_id)

    if not producto:
        raise HTTPException(status_code=404, detail="Producto no encontrado")

    uow.productos.delete(producto)
    uow.commit()