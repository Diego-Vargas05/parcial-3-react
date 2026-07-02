import { BrowserRouter, Routes, Route } from "react-router-dom";


// Páginas
import Home from "./pages/Home.jsx";
import Administracion from "./pages/Administracion.jsx";
import AdministracionUnidad from "./pages/AdministracionUnidad.jsx";
import AdminRecursos from "./pages/AdminRecursos.jsx";
import GruposContables from "./pages/GrupoContable.jsx";
import Identidades from "./pages/Identidades.jsx";
import Oficina from "./pages/Oficina.jsx";
import Transferencia from "./pages/Transferencia.jsx";
import UnidadAdministrativa from "./pages/UnidadAdministrativa.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/grupos" element={<GruposContables />} />
        <Route path="/administracion" element={<Administracion />} />
        <Route path="/administracion-unidad" element={<AdministracionUnidad />} />
        <Route path="/admin-recursos" element={<AdminRecursos />} />
        <Route path="/identidades" element={<Identidades />} />
        <Route path="/oficina" element={<Oficina />} />
        <Route path="/transferencia" element={<Transferencia />} />
        <Route path="/unidad-administrativa" element={<UnidadAdministrativa />} />
        <Route path="*" element={<h2 style={{textAlign:"center", marginTop:"50px"}}>Página no encontrada</h2>} />
      </Routes>

    
    </BrowserRouter>
  );
}