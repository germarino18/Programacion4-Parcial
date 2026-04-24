import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Producto, ProductoCreate } from "../types";
import { getCategorias } from "../services/categoriaService";
import { getIngredientes } from "../services/ingredienteService";
import { AlertTriangle } from "lucide-react";

interface Props {
  initialData?: Producto | null;
  onSubmit: (data: ProductoCreate) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export const ProductoForm = ({ initialData, onSubmit, onCancel, isLoading }: Props) => {
  const [nombre, setNombre] = useState(initialData?.nombre || "");
  const [descripcion, setDescripcion] = useState(initialData?.descripcion || "");
  const [precioBase, setPrecioBase] = useState<number | string>(initialData?.precio_base || "");
  const [stock, setStock] = useState<number | string>(initialData?.stock_cantidad ?? 0);
  const [disponible, setDisponible] = useState<boolean>(initialData?.disponible ?? true);
  const [imagenesUrl, setImagenesUrl] = useState<string>(initialData?.imagenes_url?.join(", ") || "");

  const [categoriasIds, setCategoriasIds] = useState<number[]>([]);
  const [ingredientesIds, setIngredientesIds] = useState<number[]>([]);

  const { data: categorias = [] } = useQuery({ queryKey: ["categorias"], queryFn: getCategorias });
  const { data: ingredientes = [] } = useQuery({ queryKey: ["ingredientes"], queryFn: getIngredientes });

  useEffect(() => {
    if (initialData) {
      setNombre(initialData.nombre);
      setDescripcion(initialData.descripcion);
      setPrecioBase(initialData.precio_base);
      setStock(initialData.stock_cantidad);
      setDisponible(initialData.disponible);
      setImagenesUrl(initialData.imagenes_url?.join(", ") || "");
      setCategoriasIds(initialData.categorias?.map(c => c.id) || []);
      setIngredientesIds(initialData.ingredientes?.map(i => i.id) || []);
    } else {
      setNombre("");
      setDescripcion("");
      setPrecioBase("");
      setStock(0);
      setDisponible(true);
      setImagenesUrl("");
      setCategoriasIds([]);
      setIngredientesIds([]);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (categoriasIds.length === 0) {
      alert("Error: Debes seleccionar al menos una categoría para guardar el producto.");
      return;
    }
    onSubmit({
      nombre,
      descripcion,
      precio_base: Number(precioBase),
      stock_cantidad: Number(stock),
      disponible,
      imagenes_url: imagenesUrl.split(",").map(url => url.trim()).filter(url => url),
      categorias_ids: categoriasIds,
      ingredientes_ids: ingredientesIds
    });
  };

  const toggleCategoria = (id: number) => {
    setCategoriasIds(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]);
  };

  const toggleIngrediente = (id: number) => {
    setIngredientesIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5 col-span-2">
          <label className="text-sm font-medium text-slate-300">Nombre del Producto</label>
          <input required type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-slate-950/50 border border-slate-700 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500" placeholder="Ej: Hamburguesa Especial" />
        </div>

        <div className="flex flex-col gap-1.5 col-span-2">
          <label className="text-sm font-medium text-slate-300">Descripción</label>
          <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-slate-950/50 border border-slate-700 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 resize-none h-16" placeholder="Descripción del producto..." />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-300">Precio Base ($)</label>
          <input required type="number" min="0" step="0.01" value={precioBase} onChange={(e) => setPrecioBase(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-slate-950/50 border border-slate-700 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500" placeholder="Ej: 1500" />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-300">Stock (Cantidad)</label>
          <input required type="number" min="0" value={stock} onChange={(e) => setStock(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-slate-950/50 border border-slate-700 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500" placeholder="Ej: 50" />
        </div>

        <div className="flex flex-col gap-1.5 col-span-2">
          <label className="text-sm font-medium text-slate-300">URLs de Imágenes (separadas por coma)</label>
          <input type="text" value={imagenesUrl} onChange={(e) => setImagenesUrl(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-slate-950/50 border border-slate-700 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500" placeholder="https://img1.jpg, https://img2.jpg" />
        </div>
        
        <div className="col-span-2 flex items-center gap-3 mt-1 p-3 bg-slate-800/50 border border-slate-700 rounded-xl">
          <input type="checkbox" id="disponible" checked={disponible} onChange={(e) => setDisponible(e.target.checked)} className="w-5 h-5 accent-blue-500 bg-slate-900 border-slate-600 rounded cursor-pointer" />
          <label htmlFor="disponible" className="cursor-pointer select-none text-slate-300 font-medium">
            Producto Disponible para la venta
          </label>
        </div>
      </div>

      <div className="flex flex-col gap-1.5 mt-2">
        <label className="text-sm font-medium text-slate-300">Categorías (Agrupa)</label>
        <div className="flex flex-wrap gap-2 p-3 rounded-xl bg-slate-950/50 border border-slate-700 max-h-32 overflow-y-auto custom-scrollbar">
          {categorias.map(c => (
            <label key={c.id} className="flex items-center gap-2 cursor-pointer bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-600 hover:bg-slate-700 transition-colors">
              <input type="checkbox" checked={categoriasIds.includes(c.id)} onChange={() => toggleCategoria(c.id)} className="accent-blue-500" />
              <span className="text-sm text-slate-200">{c.nombre}</span>
            </label>
          ))}
          {categorias.length === 0 && <span className="text-sm text-slate-500">No hay categorías disponibles.</span>}
        </div>
      </div>

      <div className="flex flex-col gap-1.5 mt-2">
        <label className="text-sm font-medium text-slate-300">Ingredientes (Contiene)</label>
        <div className="flex flex-wrap gap-2 p-3 rounded-xl bg-slate-950/50 border border-slate-700 max-h-32 overflow-y-auto custom-scrollbar">
          {ingredientes.map(i => (
            <label key={i.id} className="flex items-center gap-2 cursor-pointer bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-600 hover:bg-slate-700 transition-colors">
              <input type="checkbox" checked={ingredientesIds.includes(i.id)} onChange={() => toggleIngrediente(i.id)} className="accent-emerald-500" />
              <span className="text-sm text-slate-200 flex items-center gap-1">
                {i.nombre} {i.es_alergeno && <AlertTriangle size={12} className="text-amber-500" />}
              </span>
            </label>
          ))}
          {ingredientes.length === 0 && <span className="text-sm text-slate-500">No hay ingredientes disponibles.</span>}
        </div>
      </div>
      
      <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-slate-800 sticky bottom-0 bg-slate-900 pb-2">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-colors">
          Cancelar
        </button>
        <button type="submit" disabled={isLoading} className="px-6 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl shadow-lg shadow-blue-500/25 transition-all disabled:opacity-50">
          {isLoading ? "Guardando..." : "Guardar Producto"}
        </button>
      </div>
    </form>
  );
};
