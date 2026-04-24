import type { Categoria } from "../types";
import { Edit2, Trash2 } from "lucide-react";

interface Props {
  categorias: Categoria[];
  onEdit: (categoria: Categoria) => void;
  onDelete: (id: number) => void;
}

export const CategoriaTable = ({ categorias, onEdit, onDelete }: Props) => {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-800/50 backdrop-blur-sm">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-800/80 text-slate-300">
          <tr>
            <th className="px-6 py-4 font-semibold">ID</th>
            <th className="px-6 py-4 font-semibold">Nombre</th>
            <th className="px-6 py-4 font-semibold">Descripción</th>
            <th className="px-6 py-4 font-semibold text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700/50">
          {categorias.map((c) => (
            <tr key={c.id} className="hover:bg-slate-700/30 transition-colors">
              <td className="px-6 py-4 text-slate-400">#{c.id}</td>
              <td className="px-6 py-4 font-medium text-slate-200">
                {c.nombre}
                {c.parent_id && <span className="ml-2 text-xs text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">Subcategoría de #{c.parent_id}</span>}
              </td>
              <td className="px-6 py-4 text-slate-400 truncate max-w-xs">{c.descripcion || '-'}</td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onEdit(c)}
                    className="p-2 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors"
                    title="Editar"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={() => onDelete(c.id)}
                    className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                    title="Eliminar"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {categorias.length === 0 && (
            <tr>
              <td colSpan={4} className="px-6 py-8 text-center text-slate-400">
                No hay categorías registradas
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
