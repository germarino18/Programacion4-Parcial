import { useState, useEffect } from "react";
import type { Ingrediente, IngredienteCreate } from "../types";
import { AlertTriangle } from "lucide-react";

interface Props {
  initialData?: Ingrediente | null;
  onSubmit: (data: IngredienteCreate) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export const IngredienteForm = ({ initialData, onSubmit, onCancel, isLoading }: Props) => {
  const [nombre, setNombre] = useState(initialData?.nombre || "");
  const [descripcion, setDescripcion] = useState(initialData?.descripcion || "");
  const [esAlergeno, setEsAlergeno] = useState(initialData?.es_alergeno || false);

  useEffect(() => {
    if (initialData) {
      setNombre(initialData.nombre);
      setDescripcion(initialData.descripcion);
      setEsAlergeno(initialData.es_alergeno);
    } else {
      setNombre("");
      setDescripcion("");
      setEsAlergeno(false);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ nombre, descripcion, es_alergeno: esAlergeno });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-slate-300">Nombre del Ingrediente</label>
        <input
          required
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-slate-950/50 border border-slate-700 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
          placeholder="Ej: Harina, Maní..."
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-slate-300">Descripción</label>
        <textarea
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-slate-950/50 border border-slate-700 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all resize-none h-20"
          placeholder="Breve descripción..."
        />
      </div>

      <div className="flex items-center gap-3 mt-2 p-3 bg-slate-800/50 border border-slate-700 rounded-xl">
        <input
          type="checkbox"
          id="alergeno"
          checked={esAlergeno}
          onChange={(e) => setEsAlergeno(e.target.checked)}
          className="w-5 h-5 accent-amber-500 bg-slate-900 border-slate-600 rounded cursor-pointer"
        />
        <label htmlFor="alergeno" className="flex items-center gap-2 cursor-pointer select-none text-slate-300 font-medium">
          <AlertTriangle size={18} className="text-amber-500" />
          Marcar como Alérgeno
        </label>
      </div>
      
      <div className="flex justify-end gap-3 mt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-6 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl shadow-lg shadow-blue-500/25 transition-all disabled:opacity-50"
        >
          {isLoading ? "Guardando..." : "Guardar"}
        </button>
      </div>
    </form>
  );
};
