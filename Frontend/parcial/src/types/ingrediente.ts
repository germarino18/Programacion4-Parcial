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
