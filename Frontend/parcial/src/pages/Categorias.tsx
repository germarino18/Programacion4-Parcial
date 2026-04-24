import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { getCategorias, createCategoria, updateCategoria, deleteCategoria } from "../services/categoriaService";
import { CategoriaTable } from "../components/CategoriaTable";
import { CategoriaForm } from "../components/CategoriaForm";
import { Modal } from "../components/Modal";
import type { Categoria, CategoriaCreate } from "../types";

export const Categorias = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategoria, setEditingCategoria] = useState<Categoria | null>(null);

  const { data: categorias = [], isLoading, isError } = useQuery({
    queryKey: ["categorias"],
    queryFn: getCategorias,
  });

  const createMutation = useMutation({
    mutationFn: createCategoria,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categorias"] });
      closeModal();
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateCategoria,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categorias"] });
      closeModal();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteCategoria,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categorias"] });
    },
  });

  const openCreateModal = () => {
    setEditingCategoria(null);
    setIsModalOpen(true);
  };

  const openEditModal = (categoria: Categoria) => {
    setEditingCategoria(categoria);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCategoria(null);
  };

  const handleSubmit = (data: CategoriaCreate) => {
    if (editingCategoria) {
      updateMutation.mutate({ id: editingCategoria.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  if (isError) {
    return (
      <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-400">
        Error al cargar las categorías.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500 slide-in-from-bottom-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Categorías</h1>
          <p className="text-slate-400 mt-1">Gestiona las clasificaciones de tus productos.</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all hover:scale-105"
        >
          <Plus size={20} />
          Nueva Categoría
        </button>
      </div>

      {isLoading ? (
        <div className="text-center py-10 text-slate-400">Cargando categorías...</div>
      ) : (
        <CategoriaTable
          categorias={categorias}
          onEdit={openEditModal}
          onDelete={(id) => {
            if (window.confirm("¿Seguro que deseas eliminar esta categoría?")) {
              deleteMutation.mutate(id);
            }
          }}
        />
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingCategoria ? "Editar Categoría" : "Nueva Categoría"}
      >
        <CategoriaForm
          initialData={editingCategoria}
          onSubmit={handleSubmit}
          onCancel={closeModal}
          isLoading={createMutation.isPending || updateMutation.isPending}
        />
      </Modal>
    </div>
  );
};
