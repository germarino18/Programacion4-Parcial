import { Categoria } from "./categoria";
import { Ingrediente } from "./ingrediente";

export interface Producto {
    id: number;
    nombre: string;
    descripcion: string;
    precio_base: number;
    stock_cantidad: number;
    disponible: boolean;
    imagenes_url: string[];
    categorias: Categoria[];
    ingredientes: Ingrediente[];
}

export interface ProductoCreate {
    nombre: string;
    descripcion: string;
    precio_base: number;
    stock_cantidad: number;
    disponible: boolean;
    imagenes_url: string[];
    categorias_ids: number[];
    ingredientes_ids: number[];
}