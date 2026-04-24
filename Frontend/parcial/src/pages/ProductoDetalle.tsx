import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProducto } from "../services/productoService";
import { ArrowLeft, Package, Tags, FlaskConical, AlertTriangle, PackageX, CheckCircle2 } from "lucide-react";

export const ProductoDetalle = () => {
  const { id } = useParams<{ id: string }>();

  const { data: producto, isLoading, isError } = useQuery({
    queryKey: ["producto", id],
    queryFn: () => getProducto(Number(id)),
    enabled: !!id,
  });

  if (isLoading) return <div className="text-center py-10 text-slate-400">Cargando detalle del producto...</div>;
  
  if (isError || !producto) return (
    <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-400">
      Error al cargar el producto.
    </div>
  );

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500 slide-in-from-bottom-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/productos" className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors">
            <ArrowLeft size={24} />
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              {producto.nombre}
              {!producto.disponible && (
                <span className="text-xs px-2 py-1 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg uppercase tracking-wider font-bold">Inactivo</span>
              )}
            </h1>
            <p className="text-slate-400 mt-1">Detalle del producto #{producto.id}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
        {/* Información General */}
        <div className="md:col-span-1 bg-slate-950/50 border border-slate-700 rounded-2xl p-6 backdrop-blur-sm shadow-xl relative overflow-hidden group hover:border-blue-500/50 transition-colors">
          <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-colors"></div>
          
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl">
              <Package size={24} />
            </div>
            <h2 className="text-xl font-semibold text-slate-100">Información</h2>
          </div>
          
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-sm font-medium text-slate-400 mb-1 uppercase tracking-wider">Precio Base</p>
              <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                ${producto.precio_base}
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-slate-400 mb-1 uppercase tracking-wider">Stock Disponible</p>
              <div className="flex items-center gap-2">
                {producto.stock_cantidad > 0 ? (
                  <span className="flex items-center gap-2 text-lg text-slate-200">
                    <CheckCircle2 size={20} className="text-emerald-500" /> {producto.stock_cantidad} unidades
                  </span>
                ) : (
                  <span className="flex items-center gap-2 text-lg text-red-400 font-medium">
                    <PackageX size={20} /> Sin Stock
                  </span>
                )}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-slate-400 mb-1 uppercase tracking-wider">Descripción</p>
              <p className="text-slate-300 text-sm leading-relaxed">
                {producto.descripcion || "Sin descripción disponible."}
              </p>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col gap-6">
          {/* Imágenes si existen */}
          {producto.imagenes_url && producto.imagenes_url.length > 0 && (
            <div className="bg-slate-950/50 border border-slate-700 rounded-2xl p-6 backdrop-blur-sm shadow-xl">
               <h2 className="text-lg font-semibold text-slate-100 mb-4">Imágenes</h2>
               <div className="flex gap-4 overflow-x-auto pb-2">
                 {producto.imagenes_url.map((url, idx) => (
                   <img key={idx} src={url} alt={`Imagen ${idx}`} className="h-32 w-32 object-cover rounded-xl border border-slate-700 bg-slate-900" />
                 ))}
               </div>
            </div>
          )}

          {/* Categorías */}
          <div className="bg-slate-950/50 border border-slate-700 rounded-2xl p-6 backdrop-blur-sm shadow-xl hover:border-indigo-500/50 transition-colors">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-indigo-500/20 text-indigo-400 rounded-xl">
                <Tags size={24} />
              </div>
              <h2 className="text-xl font-semibold text-slate-100">Clasificación (Categorías)</h2>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {producto.categorias && producto.categorias.length > 0 ? (
                producto.categorias.map(c => (
                  <span key={c.id} className="px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 rounded-lg text-sm font-medium flex items-center gap-2">
                    {c.nombre}
                    {c.parent_id && <span className="text-[10px] bg-indigo-900/50 px-1.5 py-0.5 rounded text-indigo-200">Sub</span>}
                  </span>
                ))
              ) : (
                <p className="text-slate-500 italic text-sm">Este producto no pertenece a ninguna categoría.</p>
              )}
            </div>
          </div>

          {/* Ingredientes */}
          <div className="bg-slate-950/50 border border-slate-700 rounded-2xl p-6 backdrop-blur-sm shadow-xl hover:border-emerald-500/50 transition-colors">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl">
                <FlaskConical size={24} />
              </div>
              <h2 className="text-xl font-semibold text-slate-100">Composición (Ingredientes)</h2>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {producto.ingredientes && producto.ingredientes.length > 0 ? (
                producto.ingredientes.map(i => (
                  <span key={i.id} className={`px-3 py-1.5 border rounded-lg text-sm font-medium flex items-center gap-2 ${
                    i.es_alergeno 
                      ? "bg-amber-500/10 border-amber-500/20 text-amber-500" 
                      : "bg-emerald-500/10 border-emerald-500/20 text-emerald-300"
                  }`}>
                    {i.nombre}
                    {i.es_alergeno && <AlertTriangle size={14} />}
                  </span>
                ))
              ) : (
                <p className="text-slate-500 italic text-sm">Este producto no tiene ingredientes asignados.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
