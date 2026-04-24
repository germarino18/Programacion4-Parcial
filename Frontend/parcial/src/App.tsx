import { Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Productos } from "./pages/Productos";
import { Categorias } from "./pages/Categorias";
import { Ingredientes } from "./pages/Ingredientes";
import { ProductoDetalle } from "./pages/ProductoDetalle";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/productos" replace />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/producto/:id" element={<ProductoDetalle />} />
        <Route path="/categorias" element={<Categorias />} />
        <Route path="/ingredientes" element={<Ingredientes />} />
      </Routes>
    </Layout>
  );
}

export default App;