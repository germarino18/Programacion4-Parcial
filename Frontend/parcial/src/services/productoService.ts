import axios from "axios";
import type { Producto, ProductoCreate } from "../types";

const API = "http://127.0.0.1:8000/productos";

export const getProductos = async (): Promise<Producto[]> => {
    const res = await axios.get(API);
    return res.data;
};

export const getProducto = async (id: number): Promise<Producto> => {
    const res = await axios.get(`${API}/${id}`);
    return res.data;
};

export const createProducto = async (data: ProductoCreate): Promise<Producto> => {
    const res = await axios.post(API, data);
    return res.data;
};

export const updateProducto = async (params: { id: number; data: ProductoCreate }): Promise<Producto> => {
    const res = await axios.put(`${API}/${params.id}`, params.data);
    return res.data;
};

export const deleteProducto = async (id: number): Promise<void> => {
    await axios.delete(`${API}/${id}`);
};
