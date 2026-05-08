import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getProductos, createProducto, updateProducto, deleteProducto } from "../services/productoService";
import type { Producto, ProductoCreate } from "../types";

export const useProductos = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProducto, setEditingProducto] = useState<Producto | null>(null);

  const { data: productos = [], isLoading, isError } = useQuery({
    queryKey: ["productos"],
    queryFn: getProductos,
  });

  const createMutation = useMutation({
    mutationFn: createProducto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["productos"] });
      closeModal();
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateProducto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["productos"] });
      closeModal();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteProducto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["productos"] });
    },
  });

  const openCreateModal = () => {
    setEditingProducto(null);
    setIsModalOpen(true);
  };

  const openEditModal = (producto: Producto) => {
    setEditingProducto(producto);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProducto(null);
  };

  const handleSubmit = (data: ProductoCreate) => {
    if (editingProducto) {
      updateMutation.mutate({ id: editingProducto.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleDelete = (id: number) => {
    if (window.confirm("¿Seguro que deseas eliminar este producto?")) {
      deleteMutation.mutate(id);
    }
  };

  return {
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
    isSaving: createMutation.isPending || updateMutation.isPending
  };
};
