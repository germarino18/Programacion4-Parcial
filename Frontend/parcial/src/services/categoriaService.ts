import axios from "axios";
import type { Categoria, CategoriaCreate } from "../types";

const API = "http://127.0.0.1:8000/categorias";

export const getCategorias = async (): Promise<Categoria[]> => {
    const res = await axios.get(API);
    return res.data;
};

export const getCategoria = async (id: number): Promise<Categoria> => {
    const res = await axios.get(`${API}/${id}`);
    return res.data;
};

export const createCategoria = async (data: CategoriaCreate): Promise<Categoria> => {
    const res = await axios.post(API, data);
    return res.data;
};

export const updateCategoria = async (params: { id: number; data: CategoriaCreate }): Promise<Categoria> => {
    const res = await axios.put(`${API}/${params.id}`, params.data);
    return res.data;
};

export const deleteCategoria = async (id: number): Promise<void> => {
    await axios.delete(`${API}/${id}`);
};
