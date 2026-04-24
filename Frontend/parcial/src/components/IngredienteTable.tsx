import type { Ingrediente } from "../types";
import { Edit2, Trash2, AlertTriangle } from "lucide-react";

interface Props {
  ingredientes: Ingrediente[];
  onEdit: (ingrediente: Ingrediente) => void;
  onDelete: (id: number) => void;
}

export const IngredienteTable = ({ ingredientes, onEdit, onDelete }: Props) => {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-800/50 backdrop-blur-sm">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-800/80 text-slate-300">
          <tr>
            <th className="px-6 py-4 font-semibold">ID</th>
            <th className="px-6 py-4 font-semibold">Nombre</th>
            <th className="px-6 py-4 font-semibold">Descripción</th>
            <th className="px-6 py-4 font-semibold">Alérgeno</th>
            <th className="px-6 py-4 font-semibold text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700/50">
          {ingredientes.map((i) => (
            <tr key={i.id} className="hover:bg-slate-700/30 transition-colors">
              <td className="px-6 py-4 text-slate-400">#{i.id}</td>
              <td className="px-6 py-4 font-medium text-slate-200">{i.nombre}</td>
              <td className="px-6 py-4 text-slate-400 truncate max-w-[200px]">{i.descripcion || '-'}</td>
              <td className="px-6 py-4">
                {i.es_alergeno ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-500 border border-amber-500/20">
                    <AlertTriangle size={14} />
                    Sí
                  </span>
                ) : (
                  <span className="text-slate-500">No</span>
                )}
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onEdit(i)}
                    className="p-2 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors"
                    title="Editar"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={() => onDelete(i.id)}
                    className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                    title="Eliminar"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {ingredientes.length === 0 && (
            <tr>
              <td colSpan={5} className="px-6 py-8 text-center text-slate-400">
                No hay ingredientes registrados
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
