export interface Categoria {
    id: number;
    parent_id?: number | null;
    nombre: string;
    descripcion: string;
    imagen_url?: string | null;
}

export interface CategoriaCreate {
    nombre: string;
    descripcion: string;
    parent_id?: number | null;
    imagen_url?: string | null;
}

export interface Ingrediente {
    id: number;
    nombre: string;
    descripcion: string;
    es_alergeno: boolean;
}

export interface IngredienteCreate {
    nombre: string;
    descripcion: string;
    es_alergeno: boolean;
}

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
