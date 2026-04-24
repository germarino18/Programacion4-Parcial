import axios from "axios";
import type { Ingrediente, IngredienteCreate } from "../types";

const API = "http://127.0.0.1:8000/ingredientes";

export const getIngredientes = async (): Promise<Ingrediente[]> => {
    const res = await axios.get(API);
    return res.data;
};

export const getIngrediente = async (id: number): Promise<Ingrediente> => {
    const res = await axios.get(`${API}/${id}`);
    return res.data;
};

export const createIngrediente = async (data: IngredienteCreate): Promise<Ingrediente> => {
    const res = await axios.post(API, data);
    return res.data;
};

export const updateIngrediente = async (params: { id: number; data: IngredienteCreate }): Promise<Ingrediente> => {
    const res = await axios.put(`${API}/${params.id}`, params.data);
    return res.data;
};

export const deleteIngrediente = async (id: number): Promise<void> => {
    await axios.delete(`${API}/${id}`);
};
