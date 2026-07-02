import { useState, useEffect } from "react";

const BASE_URL = "https://team-404-grupo-4-del-integrante-jhamel.onrender.com";

const s = {
  body: { fontFamily: "Arial, sans-serif", background: "white", margin: 0 },
  ventana: { width: 850, margin: "40px auto", background: "#e6eef5", border: "2px solid #5b7fa6", boxShadow: "0 0 10px rgba(0,0,0,0.2)" },
  barraSuperior: { background: "black", color: "white", padding: 8, fontSize: 14, fontWeight: "bold" },
  titulo: { background: "linear-gradient(#4f81bd, #2e5c8a)", color: "white", textAlign: "center", padding: 15, fontSize: 18, fontWeight: "bold" },
  contenido: { padding: 25 },
  seccion: { fontWeight: "bold", color: "#2e5c8a", fontSize: 13, borderBottom: "2px solid #5b7fa6", marginBottom: 16, paddingBottom: 4, marginTop: 8 },
  fila: { display: "flex", alignItems: "center", marginBottom: 18 },
  filaLabel: { width: 180, fontWeight: "bold", color: "#000" },
  input: { flex: 1, padding: 7, border: "1px solid #555", background: "#f8fbff", fontSize: 14 },
  inputReadonly: { flex: 1, padding: 7, border: "1px solid #555", background: "#dfe7ef", fontSize: 14 },
  select: { flex: 1, padding: 7, border: "1px solid #555", background: "#f8fbff", fontSize: 14 },
  filaBuscar: { display: "flex", alignItems: "center", marginBottom: 18 },
  filaBuscarLabel: { width: 180, fontWeight: "bold", color: "#000" },
  filaBuscarInput: { flex: 1, padding: 7, border: "1px solid #555", background: "#f8fbff", fontSize: 14 },
  filaBuscarBtn: { marginLeft: 8, padding: "7px 18px", border: "none", cursor: "pointer", color: "white", fontWeight: "bold", background: "linear-gradient(#0f4c75, #3282b8)" },
  botones: { textAlign: "center", paddingBottom: 20, display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" },
  btn: { padding: "8px 25px", border: "none", cursor: "pointer", color: "white", fontWeight: "bold", background: "linear-gradient(#0f4c75, #3282b8)" },
  btnCrear: { padding: "8px 25px", border: "none", cursor: "pointer", color: "white", fontWeight: "bold", background: "linear-gradient(#1a6b2a, #27ae60)" },
  btnEliminar: { padding: "8px 25px", border: "none", cursor: "pointer", color: "white", fontWeight: "bold", background: "linear-gradient(#8b0000, #c0392b)" },
  tablaSeccion: { padding: "0 25px 25px" },
  tablaTitulo: { fontWeight: "bold", color: "#2e5c8a", fontSize: 13, borderBottom: "2px solid #5b7fa6", marginBottom: 12, paddingBottom: 4 },
  tabla: { width: "100%", borderCollapse: "collapse", fontSize: 13, background: "white" },
  th: { padding: "9px 12px", textAlign: "left", fontWeight: "bold", background: "linear-gradient(#4f81bd, #2e5c8a)", color: "white" },
  td: { padding: "8px 12px", color: "#1a1a1a", borderBottom: "1px solid #c5d8ea" },
};

export default function Transferencia() {
  const [usuarios, setUsuarios] = useState([]);
  const [usuarioActual, setUsuarioActual] = useState(null);
  const [filaSelec, setFilaSelec] = useState(null);
  const [mensaje, setMensaje] = useState({ texto: "", tipo: "" });

  const [usuarioIdInput, setUsuarioIdInput] = useState("");
  const [nombreActual, setNombreActual] = useState("");
  const [correoActual, setCorreoActual] = useState("");
  const [nuevoResponsable, setNuevoResponsable] = useState("");
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevoCorreo, setNuevoCorreo] = useState("");

  useEffect(() => { cargarListaUsuarios(); }, []);

  function mostrarMensaje(texto, tipo) {
    setMensaje({ texto, tipo });
    if (tipo !== "cargando") setTimeout(() => setMensaje({ texto: "", tipo: "" }), 4000);
  }

  async function cargarListaUsuarios() {
    try {
      const res = await fetch(`${BASE_URL}/usuarios`, { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      const data = await res.json();
      setUsuarios(data);
    } catch (err) {
      mostrarMensaje("No se pudo cargar la lista: " + err.message, "error");
    }
  }

  function seleccionarDesdeTabla(u) {
    setFilaSelec(u.id);
    setUsuarioActual(u);
    setUsuarioIdInput(u.id);
    setNombreActual(u.nombre);
    setCorreoActual(u.correo);
    setNuevoNombre(u.nombre);
    setNuevoCorreo(u.correo);
    mostrarMensaje(`Usuario "${u.nombre}" seleccionado.`, "exito");
  }

  async function cargarUsuario() {
    if (!usuarioIdInput) { mostrarMensaje("Ingrese un ID de usuario.", "error"); return; }
    mostrarMensaje("Cargando usuario...", "cargando");
    try {
      const res = await fetch(`${BASE_URL}/usuarios/${usuarioIdInput}`, { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(`Usuario no encontrado (${res.status})`);
      const u = await res.json();
      setUsuarioActual(u);
      setFilaSelec(u.id);
      setNombreActual(u.nombre);
      setCorreoActual(u.correo);
      setNuevoNombre(u.nombre);
      setNuevoCorreo(u.correo);
      mostrarMensaje("Usuario cargado correctamente.", "exito");
    } catch (err) {
      mostrarMensaje("Error al cargar usuario: " + err.message, "error");
    }
  }

  async function actualizarUsuario() {
    if (!usuarioActual) { mostrarMensaje("Primero busque o seleccione un usuario.", "error"); return; }
    if (!nuevoNombre.trim() || !nuevoCorreo.trim()) { mostrarMensaje("El nombre y el correo son obligatorios.", "error"); return; }
    mostrarMensaje("Guardando transferencia...", "cargando");
    try {
      const res = await fetch(`${BASE_URL}/usuarios/${usuarioActual.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ id: usuarioActual.id, nombre: nuevoNombre.trim(), correo: nuevoCorreo.trim() }),
      });
      if (!res.ok) throw new Error(`${res.status}`);
      mostrarMensaje("Transferencia realizada con éxito.", "exito");
      limpiarTodo();
      cargarListaUsuarios();
    } catch (err) {
      mostrarMensaje("Error al actualizar: " + err.message, "error");
    }
  }

  async function eliminarUsuario() {
    if (!usuarioIdInput) { mostrarMensaje("Ingrese o seleccione un ID para eliminar.", "error"); return; }
    if (!window.confirm(`¿Seguro que desea eliminar al usuario con ID ${usuarioIdInput}?`)) return;
    mostrarMensaje("Eliminando usuario...", "cargando");
    try {
      const res = await fetch(`${BASE_URL}/usuarios/${usuarioIdInput}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`${res.status}`);
      mostrarMensaje(`Usuario ${usuarioIdInput} eliminado correctamente.`, "exito");
      limpiarTodo();
      cargarListaUsuarios();
    } catch (err) {
      mostrarMensaje("Error al eliminar: " + err.message, "error");
    }
  }

  async function crearUsuario() {
    if (!nuevoNombre.trim() || !nuevoCorreo.trim()) { mostrarMensaje("Nombre y correo son obligatorios para crear.", "error"); return; }
    mostrarMensaje("Creando usuario...", "cargando");
    try {
      const res = await fetch(`${BASE_URL}/usuarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ nombre: nuevoNombre.trim(), correo: nuevoCorreo.trim() }),
      });
      if (!res.ok) throw new Error(`${res.status}`);
      const creado = await res.json();
      mostrarMensaje(`Usuario creado con ID ${creado.id}.`, "exito");
      limpiarTodo();
      cargarListaUsuarios();
    } catch (err) {
      mostrarMensaje("Error al crear usuario: " + err.message, "error");
    }
  }

  function limpiarTodo() {
    setUsuarioIdInput("");
    setNombreActual("");
    setCorreoActual("");
    setNuevoNombre("");
    setNuevoCorreo("");
    setNuevoResponsable("");
    setFilaSelec(null);
    setUsuarioActual(null);
  }

  function cancelar() {
    limpiarTodo();
    mostrarMensaje("Operación cancelada.", "cargando");
  }

  const msgStyle = mensaje.tipo === "exito"
    ? { background: "#d4edda", color: "#155724", border: "1px solid #c3e6cb", display: "block" }
    : mensaje.tipo === "error"
    ? { background: "#f8d7da", color: "#721c24", border: "1px solid #f5c6cb", display: "block" }
    : mensaje.tipo === "cargando"
    ? { background: "#d1ecf1", color: "#0c5460", border: "1px solid #bee5eb", display: "block" }
    : { display: "none" };

  return (
    <div style={s.body}>
      <div style={s.ventana}>

        <div style={s.barraSuperior}>TRANSFERENCIA</div>
        <div style={s.titulo}>TRANSFERENCIA</div>

        {/* Mensaje */}
        {mensaje.texto && (
          <div style={{ margin: "0 25px 15px", padding: "9px 14px", fontSize: 13, borderRadius: 3, ...msgStyle }}>
            {mensaje.texto}
          </div>
        )}

        <div style={s.contenido}>

          <div style={s.seccion}>Buscar Usuario</div>
          <div style={s.filaBuscar}>
            <label style={s.filaBuscarLabel}>ID Usuario</label>
            <input
              type="number"
              style={s.filaBuscarInput}
              value={usuarioIdInput}
              onChange={(e) => setUsuarioIdInput(e.target.value)}
              placeholder="Ingrese el ID del usuario..."
              min="1"
            />
            <button style={s.filaBuscarBtn} onClick={cargarUsuario}>Buscar</button>
          </div>

          
          <div style={s.seccion}>Datos Actuales</div>
          <div style={s.fila}>
            <label style={s.filaLabel}>Nombre Actual</label>
            <input type="text" style={s.inputReadonly} value={nombreActual} readOnly />
          </div>
          <div style={s.fila}>
            <label style={s.filaLabel}>Correo Actual</label>
            <input type="text" style={s.inputReadonly} value={correoActual} readOnly />
          </div>

         
          <div style={s.seccion}>Nuevos Datos</div>
          <div style={s.fila}>
            <label style={s.filaLabel}>Nuevo Responsable</label>
            <select style={s.select} value={nuevoResponsable} onChange={(e) => setNuevoResponsable(e.target.value)}>
              <option value="">-- Seleccione un usuario --</option>
              {usuarios.map((u) => (
                <option key={u.id} value={u.id}>{u.id} - {u.nombre}</option>
              ))}
            </select>
          </div>
          <div style={s.fila}>
            <label style={s.filaLabel}>Nuevo Nombre</label>
            <input type="text" style={s.input} value={nuevoNombre} onChange={(e) => setNuevoNombre(e.target.value)} placeholder="Escriba el nuevo nombre..." />
          </div>
          <div style={s.fila}>
            <label style={s.filaLabel}>Nuevo Correo</label>
            <input type="email" style={s.input} value={nuevoCorreo} onChange={(e) => setNuevoCorreo(e.target.value)} placeholder="Escriba el nuevo correo..." />
          </div>

        </div>

    
        <div style={s.botones}>
          <button style={s.btnCrear} onClick={crearUsuario}>Crear</button>
          <button style={s.btnEliminar} onClick={eliminarUsuario}>Eliminar</button>
          <button style={s.btn} onClick={cancelar}>Cancelar</button>
          <button style={s.btn} onClick={actualizarUsuario}>Aceptar</button>
        </div>

        
        <div style={s.tablaSeccion}>
          <div style={s.tablaTitulo}>Lista de Usuarios</div>
          <table style={s.tabla}>
            <thead>
              <tr>
                <th style={s.th}>ID</th>
                <th style={s.th}>Nombre</th>
                <th style={s.th}>Correo</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.length === 0 ? (
                <tr><td colSpan="3" style={{ textAlign: "center", color: "#888", padding: 18, fontStyle: "italic" }}>No hay usuarios registrados.</td></tr>
              ) : (
                usuarios.map((u) => (
                  <tr
                    key={u.id}
                    onClick={() => seleccionarDesdeTabla(u)}
                    style={{
                      background: filaSelec === u.id ? "#b8d4ed" : "transparent",
                      cursor: "pointer",
                      borderBottom: "1px solid #c5d8ea",
                    }}
                  >
                    <td style={s.td}>{u.id}</td>
                    <td style={s.td}>{u.nombre}</td>
                    <td style={s.td}>{u.correo}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
