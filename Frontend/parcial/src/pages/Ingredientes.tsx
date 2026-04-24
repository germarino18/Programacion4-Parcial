import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { getIngredientes, createIngrediente, updateIngrediente, deleteIngrediente } from "../services/ingredienteService";
import { IngredienteTable } from "../components/IngredienteTable";
import { IngredienteForm } from "../components/IngredienteForm";
import { Modal } from "../components/Modal";
import type { Ingrediente, IngredienteCreate } from "../types";

export const Ingredientes = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIngrediente, setEditingIngrediente] = useState<Ingrediente | null>(null);

  const { data: ingredientes = [], isLoading, isError } = useQuery({
    queryKey: ["ingredientes"],
    queryFn: getIngredientes,
  });

  const createMutation = useMutation({
    mutationFn: createIngrediente,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ingredientes"] });
      closeModal();
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateIngrediente,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ingredientes"] });
      closeModal();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteIngrediente,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ingredientes"] });
    },
  });

  const openCreateModal = () => {
    setEditingIngrediente(null);
    setIsModalOpen(true);
  };

  const openEditModal = (ingrediente: Ingrediente) => {
    setEditingIngrediente(ingrediente);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingIngrediente(null);
  };

  const handleSubmit = (data: IngredienteCreate) => {
    if (editingIngrediente) {
      updateMutation.mutate({ id: editingIngrediente.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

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
          onDelete={(id) => {
            if (window.confirm("¿Seguro que deseas eliminar este ingrediente?")) {
              deleteMutation.mutate(id);
            }
          }}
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
          isLoading={createMutation.isPending || updateMutation.isPending}
        />
      </Modal>
    </div>
  );
};
