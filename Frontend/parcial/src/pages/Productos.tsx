import { Plus } from "lucide-react";
import { ProductoTable } from "../components/ProductoTable";
import { ProductoForm } from "../components/ProductoForm";
import { Modal } from "../components/Modal";
import { useProductos } from "../hooks/useProductos";

export const Productos = () => {
  const {
    productos,
    isLoading,
    isError,
    isModalOpen,
    editingProducto,
    openCreateModal,
    openEditModal,
    closeModal,
    handleSubmit,
    handleDelete,
    isSaving
  } = useProductos();

  if (isError) {
    return (
      <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-400">
        Error al cargar los productos.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500 slide-in-from-bottom-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Productos</h1>
          <p className="text-slate-400 mt-1">Gestiona el catálogo de productos a la venta.</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all hover:scale-105"
        >
          <Plus size={20} />
          Nuevo Producto
        </button>
      </div>

      {isLoading ? (
        <div className="text-center py-10 text-slate-400">Cargando productos...</div>
      ) : (
        <ProductoTable
          productos={productos}
          onEdit={openEditModal}
          onDelete={handleDelete}
        />
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingProducto ? "Editar Producto" : "Nuevo Producto"}
      >
        <ProductoForm
          initialData={editingProducto}
          onSubmit={handleSubmit}
          onCancel={closeModal}
          isLoading={isSaving}
        />
      </Modal>
    </div>
  );
};