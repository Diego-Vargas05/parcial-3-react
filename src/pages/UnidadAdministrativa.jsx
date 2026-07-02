import { useState, useEffect } from "react";

const API_URL = "https://team-404-grupo-4-del-integrante-jhamel.onrender.com/api/oficina";

const s = {
  body: { fontFamily: "Arial", background: "white", margin: 0 },
  container: { width: 900, margin: "40px auto", background: "#e6eef5", border: "2px solid #5b7fa6" },
  topBar: { background: "black", color: "white", padding: 8, fontSize: 14 },
  header: { background: "linear-gradient(#4f81bd, #2e5c8a)", color: "white", textAlign: "center", padding: 15, fontWeight: "bold" },
  formulario: { padding: 20 },
  fila: { display: "flex", alignItems: "center", marginBottom: 15 },
  label: { width: 200 },
  input: { width: 300, padding: 6, border: "1px solid #555" },
  inputDisabled: { width: 300, padding: 6, border: "1px solid #555", background: "#ddd", color: "#888", cursor: "not-allowed" },
  textarea: { width: 300, padding: 6, border: "1px solid #555", height: 80 },
  botones: { marginTop: 20, display: "flex", gap: 8, alignItems: "center" },
  btn: { padding: "8px 20px", background: "linear-gradient(#0f4c75, #3282b8)", color: "white", border: "none", cursor: "pointer", fontSize: 14 },
  btnActualizar: { padding: "8px 20px", background: "linear-gradient(#b87d0f, #e6a817)", color: "white", border: "none", cursor: "pointer", fontSize: 14 },
  btnCancelar: { padding: "8px 20px", background: "linear-gradient(#555, #888)", color: "white", border: "none", cursor: "pointer", fontSize: 14 },
  salir: { padding: "8px 20px", background: "linear-gradient(#0f4c75, #3282b8)", color: "white", border: "none", cursor: "pointer", fontSize: 14 },
  tablaWrap: { padding: 20 },
  tabla: { width: "100%", borderCollapse: "collapse", background: "white" },
  th: { background: "linear-gradient(#4f81bd, #2e5c8a)", color: "white", padding: "8px 10px", textAlign: "left", fontSize: 13 },
  td: { padding: "7px 10px", borderBottom: "1px solid #c5d5e8", fontSize: 13 },
  btnEditar: { padding: "4px 12px", background: "linear-gradient(#b87d0f, #e6a817)", color: "white", border: "none", cursor: "pointer", marginRight: 5, fontSize: 12 },
  btnEliminar: { padding: "4px 12px", background: "linear-gradient(#8b0000, #c0392b)", color: "white", border: "none", cursor: "pointer", fontSize: 12 },
  overlay: { position: "fixed", width: "100%", height: "100%", top: 0, left: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 },
  ventana: { background: "white", width: 350, border: "2px solid black", textAlign: "center", paddingBottom: 20 },
  barra: { background: "black", color: "white", padding: 8, textAlign: "left", display: "flex", justifyContent: "space-between" },
  cerrar: { cursor: "pointer" },
  aceptar: { display: "inline-block", marginTop: 15, padding: "8px 20px", border: "2px solid green", textDecoration: "none", color: "black", cursor: "pointer" },
};

export default function UnidadAdministrativa() {
  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(false);
o
  const [inputId, setInputId] = useState("");
  const [inputNombre, setInputNombre] = useState("");
  const [txtDescripcion, setTxtDescripcion] = useState("");
  const [inputEstado, setInputEstado] = useState("");
  const [modoEdicion, setModoEdicion] = useState(false);
  const [grabando, setGrabando] = useState(false);

  
  const [popupMsg, setPopupMsg] = useState("");
  const [popupVisible, setPopupVisible] = useState(false);
  const [popupEliminar, setPopupEliminar] = useState(false);
  const [idEliminar, setIdEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);

  useEffect(() => { cargarTabla(); }, []);

  async function cargarTabla() {
    setCargando(true);
    try {
      const resp = await fetch(API_URL, { headers: { Accept: "application/json" } });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const lista = await resp.json();
      setDatos(lista);
    } catch (error) {
      console.error("Error cargarTabla:", error);
      setDatos([]);
    } finally {
      setCargando(false);
    }
  }

  function limpiarFormulario() {
    setInputId("");
    setInputNombre("");
    setTxtDescripcion("");
    setInputEstado("");
    setModoEdicion(false);
  }

  function abrirEditar(item) {
    setInputId(item.id);
    setInputNombre(item.nombre ?? "");
    setTxtDescripcion(item.descripcion ?? "");
    setInputEstado(item.estado ?? "");
    setModoEdicion(true);
  }

  async function grabar() {
    if (!inputNombre.trim()) { alert("El nombre es obligatorio."); return; }
    setGrabando(true);
    const cuerpo = { nombre: inputNombre.trim(), descripcion: txtDescripcion.trim(), estado: inputEstado.trim() };
    try {
      const resp = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(cuerpo),
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      await cargarTabla();
      limpiarFormulario();
      setPopupMsg("Registro creado correctamente.");
      setPopupVisible(true);
    } catch (error) {
      alert("No se pudo guardar. Intenta de nuevo.");
    } finally {
      setGrabando(false);
    }
  }

  async function actualizar() {
    if (!inputNombre.trim()) { alert("El nombre es obligatorio."); return; }
    setGrabando(true);
    const cuerpo = { nombre: inputNombre.trim(), descripcion: txtDescripcion.trim(), estado: inputEstado.trim() };
    try {
      const resp = await fetch(`${API_URL}/${inputId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(cuerpo),
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      await cargarTabla();
      limpiarFormulario();
      setPopupMsg("Registro actualizado correctamente.");
      setPopupVisible(true);
    } catch (error) {
      alert("No se pudo actualizar. Intenta de nuevo.");
    } finally {
      setGrabando(false);
    }
  }

  function pedirEliminar(id) {
    setIdEliminar(id);
    setPopupEliminar(true);
  }

  async function confirmarEliminar() {
    setEliminando(true);
    try {
      const resp = await fetch(`${API_URL}/${idEliminar}`, { method: "DELETE" });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      setPopupEliminar(false);
      await cargarTabla();
      setPopupMsg("Registro eliminado correctamente.");
      setPopupVisible(true);
    } catch (error) {
      alert("No se pudo eliminar. Intenta de nuevo.");
    } finally {
      setEliminando(false);
    }
  }

  function salir() {
    if (window.confirm("¿Está seguro de que desea salir?")) window.history.back();
  }

  return (
    <div style={s.body}>
      <div style={s.container}>

        <div style={s.topBar}>Unidad Administrativa</div>
        <div style={s.header}>UNIDAD ADMINISTRATIVA</div>

        {/* Formulario */}
        <div style={s.formulario}>
          <div style={s.fila}>
            <label style={s.label}>ID:</label>
            <input type="text" style={s.inputDisabled} value={inputId} disabled placeholder="(automático)" />
          </div>
          <div style={s.fila}>
            <label style={s.label}>Nombre:</label>
            <input type="text" style={s.input} value={inputNombre} onChange={(e) => setInputNombre(e.target.value)} placeholder="Ej: Oficina Administrativa" />
          </div>
          <div style={s.fila}>
            <label style={s.label}>Descripción:</label>
            <textarea style={s.textarea} value={txtDescripcion} onChange={(e) => setTxtDescripcion(e.target.value)} placeholder="Ej: Área principal" />
          </div>
          <div style={s.fila}>
            <label style={s.label}>Estado:</label>
            <input type="text" style={s.input} value={inputEstado} onChange={(e) => setInputEstado(e.target.value)} placeholder="Ej: Activo" />
          </div>

          <div style={s.botones}>
            {!modoEdicion && (
              <button style={s.btn} onClick={grabar} disabled={grabando}>
                {grabando ? "Grabando..." : "Grabar"}
              </button>
            )}
            {modoEdicion && (
              <>
                <button style={s.btnActualizar} onClick={actualizar} disabled={grabando}>
                  {grabando ? "Actualizando..." : "Actualizar"}
                </button>
                <button style={s.btnCancelar} onClick={limpiarFormulario}>Cancelar</button>
              </>
            )}
            <button style={s.salir} onClick={salir}>Salir</button>
          </div>
        </div>

       
        <div style={s.tablaWrap}>
          <h3 style={{ color: "#2e5c8a", marginBottom: 10 }}>Registros</h3>
          <table style={s.tabla}>
            <thead>
              <tr>
                <th style={s.th}>ID</th>
                <th style={s.th}>Nombre</th>
                <th style={s.th}>Descripción</th>
                <th style={s.th}>Estado</th>
                <th style={s.th}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {cargando ? (
                <tr><td colSpan="5" style={{ textAlign: "center" }}>Cargando...</td></tr>
              ) : datos.length === 0 ? (
                <tr><td colSpan="5" style={{ textAlign: "center", color: "#888" }}>Sin registros</td></tr>
              ) : (
                datos.map((item, i) => (
                  <tr key={item.id} style={{ background: i % 2 === 0 ? "white" : "#f0f5fb" }}>
                    <td style={s.td}>{item.id}</td>
                    <td style={s.td}>{item.nombre}</td>
                    <td style={s.td}>{item.descripcion}</td>
                    <td style={s.td}>{item.estado}</td>
                    <td style={s.td}>
                      <button style={s.btnEditar} onClick={() => abrirEditar(item)}>Editar</button>
                      <button style={s.btnEliminar} onClick={() => pedirEliminar(item.id)}>Eliminar</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>

      {popupVisible && (
        <div style={s.overlay}>
          <div style={s.ventana}>
            <div style={s.barra}>
              <span>WSIAF</span>
              <span style={s.cerrar} onClick={() => setPopupVisible(false)}>X</span>
            </div>
            <p style={{ marginTop: 20 }}>{popupMsg}</p>
            <span style={s.aceptar} onClick={() => setPopupVisible(false)}>Aceptar</span>
          </div>
        </div>
      )}

      
      {popupEliminar && (
        <div style={s.overlay}>
          <div style={s.ventana}>
            <div style={s.barra}>
              <span>WSIAF</span>
              <span style={s.cerrar} onClick={() => setPopupEliminar(false)}>X</span>
            </div>
            <p style={{ marginTop: 20 }}>¿Está seguro de que desea eliminar este registro?</p>
            <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 15 }}>
              <button style={s.btn} onClick={confirmarEliminar} disabled={eliminando}>
                {eliminando ? "Eliminando..." : "Sí, eliminar"}
              </button>
              <span style={s.aceptar} onClick={() => setPopupEliminar(false)}>Cancelar</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
