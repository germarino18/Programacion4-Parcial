import { Plus } from "lucide-react";
import { IngredienteTable } from "../components/IngredienteTable";
import { IngredienteForm } from "../components/IngredienteForm";
import { Modal } from "../components/Modal";
import { useIngredientes } from "../hooks/useIngredientes";

export const Ingredientes = () => {
  const {
    ingredientes,
    isLoading,
    isError,
    isModalOpen,
    editingIngrediente,
    openCreateModal,
    openEditModal,
    closeModal,
    handleSubmit,
    handleDelete,
    isSaving
  } = useIngredientes();

  if (isError) {
    return (
      <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-400">
        Error al cargar los ingredientes.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500 slide-in-from-bottom-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Ingredientes</h1>
          <p className="text-slate-400 mt-1">Administra la materia prima disponible.</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all hover:scale-105"
        >
          <Plus size={20} />
          Nuevo Ingrediente
        </button>
      </div>

      {isLoading ? (
        <div className="text-center py-10 text-slate-400">Cargando ingredientes...</div>
      ) : (
        <IngredienteTable
          ingredientes={ingredientes}
          onEdit={openEditModal}
          onDelete={handleDelete}
        />
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingIngrediente ? "Editar Ingrediente" : "Nuevo Ingrediente"}
      >
        <IngredienteForm
          initialData={editingIngrediente}
          onSubmit={handleSubmit}
          onCancel={closeModal}
          isLoading={isSaving}
        />
      </Modal>
    </div>
  );
};
