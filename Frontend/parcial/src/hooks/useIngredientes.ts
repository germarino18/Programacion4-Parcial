import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getIngredientes, createIngrediente, updateIngrediente, deleteIngrediente } from "../services/ingredienteService";
import type { Ingrediente, IngredienteCreate } from "../types";

export const useIngredientes = () => {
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

  const handleDelete = (id: number) => {
    if (window.confirm("¿Seguro que deseas eliminar este ingrediente?")) {
      deleteMutation.mutate(id);
    }
  };

  return {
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
    isSaving: createMutation.isPending || updateMutation.isPending
  };
};
