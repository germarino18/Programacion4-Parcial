import type { Producto } from "../types";
import { Edit2, Trash2, Eye, PackageX } from "lucide-react";
import { Link } from "react-router-dom";

interface Props {
  productos: Producto[];
  onEdit: (producto: Producto) => void;
  onDelete: (id: number) => void;
}

export const ProductoTable = ({ productos, onEdit, onDelete }: Props) => {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-800/50 backdrop-blur-sm">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-800/80 text-slate-300">
          <tr>
            <th className="px-6 py-4 font-semibold">ID</th>
            <th className="px-6 py-4 font-semibold">Nombre</th>
            <th className="px-6 py-4 font-semibold">Precio Base</th>
            <th className="px-6 py-4 font-semibold">Stock</th>
            <th className="px-6 py-4 font-semibold text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700/50">
          {productos.map((p) => (
            <tr key={p.id} className="hover:bg-slate-700/30 transition-colors">
              <td className="px-6 py-4 text-slate-400">#{p.id}</td>
              <td className="px-6 py-4 font-medium text-slate-200">
                <div className="flex flex-col">
                  <span>{p.nombre}</span>
                  {!p.disponible && (
                    <span className="text-[10px] text-red-400 uppercase tracking-wider font-bold">Deshabilitado</span>
                  )}
                </div>
              </td>
              <td className="px-6 py-4 text-emerald-400 font-medium">${p.precio_base}</td>
              <td className="px-6 py-4">
                {p.stock_cantidad === 0 ? (
                  <span className="inline-flex items-center gap-1 text-xs text-red-400 bg-red-500/10 px-2 py-1 rounded-md border border-red-500/20">
                    <PackageX size={12} /> Sin stock
                  </span>
                ) : (
                  <span className="text-slate-300">{p.stock_cantidad} uds.</span>
                )}
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-2">
                  <Link
                    to={`/producto/${p.id}`}
                    className="p-2 text-indigo-400 hover:bg-indigo-500/20 rounded-lg transition-colors"
                    title="Ver detalle"
                  >
                    <Eye size={16} />
                  </Link>
                  <button
                    onClick={() => onEdit(p)}
                    className="p-2 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors"
                    title="Editar"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={() => onDelete(p.id)}
                    className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                    title="Eliminar"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {productos.length === 0 && (
            <tr>
              <td colSpan={5} className="px-6 py-8 text-center text-slate-400">
                No hay productos registrados
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};