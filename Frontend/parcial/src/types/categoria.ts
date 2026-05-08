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
