import { useState, useEffect } from "react";

const API_URL = "https://team-404-grupo-4-del-integrante-jhamel.onrender.com/api/oficina";

const s = {
  body: { fontFamily: "Arial", background: "white", margin: 0 },
  container: {
    width: 900, margin: "30px auto", background: "#e6eef5",
    border: "2px solid #5b7fa6", boxShadow: "0 0 10px rgb(224, 224, 224)",
    paddingBottom: 20,
  },
  header: {
    background: "linear-gradient(#4f81bd, #2e5c8a)",
    color: "white", textAlign: "center", padding: 15,
  },
  titulo: { margin: 0, fontSize: 22 },
  subtitulo: { margin: 0, fontSize: 14 },
  info: { padding: "10px 20px", fontSize: 14, display: "flex", flexWrap: "wrap", alignItems: "center" },
  infoP: { margin: "5px 0", width: "50%" },
  subheader: {
    background: "linear-gradient(#4f81bd, #2e5c8a)", color: "white",
    textAlign: "center", padding: 10, fontWeight: "bold", margin: "10px 20px",
  },
  tabla: { width: "90%", margin: "0 auto", borderCollapse: "collapse", background: "white", border: "2px solid #5b7fa6" },
  th: { background: "linear-gradient(#4f81bd, #2e5c8a)", color: "white", padding: 8, border: "1px solid #5b7fa6", fontSize: 14 },
  td: { padding: 8, border: "1px solid #999", textAlign: "center", height: 28, fontSize: 13, cursor: "pointer" },
  botones: { textAlign: "center", marginTop: 20 },
  btn: { padding: "8px 15px", margin: 5, background: "linear-gradient(#0f4c75, #3282b8)", color: "white", border: "none", cursor: "pointer", fontSize: 13 },
  btnDisabled: { padding: "8px 15px", margin: 5, background: "#aaa", color: "white", border: "none", cursor: "not-allowed", fontSize: 13 },
  overlay: { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.45)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" },
  ventana: { background: "white", width: 420, border: "2px solid #333", boxShadow: "0 4px 20px rgba(0,0,0,0.3)" },
  ventanaChica: { background: "white", width: 350, border: "2px solid #333", boxShadow: "0 4px 20px rgba(0,0,0,0.3)" },
  barra: { background: "#1a1a1a", color: "white", padding: "8px 12px", display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: "bold", fontSize: 13 },
  cerrar: { cursor: "pointer", fontSize: 16, padding: "0 4px" },
  cuerpo: { padding: 20 },
  fila: { display: "flex", alignItems: "flex-start", marginBottom: 14 },
  filaLabel: { width: 110, paddingTop: 6, fontSize: 13, fontWeight: "bold" },
  filaInput: { flex: 1, padding: 6, border: "1px solid #888", fontSize: 13, fontFamily: "Arial" },
  filaTextarea: { flex: 1, padding: 6, border: "1px solid #888", fontSize: 13, fontFamily: "Arial", height: 70, resize: "vertical" },
  modalBotones: { textAlign: "center", marginTop: 18, display: "flex", justifyContent: "center", gap: 10 },
  btnGuardar: { padding: "8px 20px", background: "linear-gradient(#0f4c75, #3282b8)", color: "white", border: "none", cursor: "pointer", fontSize: 13 },
  btnCancelar: { padding: "8px 20px", background: "#888", color: "white", border: "none", cursor: "pointer", fontSize: 13 },
  btnEliminar: { padding: "8px 20px", background: "linear-gradient(#8b0000, #c0392b)", color: "white", border: "none", cursor: "pointer", fontSize: 13 },
};

export default function AdministracionUnidad() {
  const [datos, setDatos] = useState([]);
  const [filaActiva, setFilaActiva] = useState(null);
  const [idSeleccionado, setIdSeleccionado] = useState(null);
  const [cargando, setCargando] = useState(false);

 
  const [modalForm, setModalForm] = useState(false);
  const [modalTitulo, setModalTitulo] = useState("NUEVA OFICINA");
  const [inputId, setInputId] = useState("");
  const [inputNombre, setInputNombre] = useState("");
  const [txtDescripcion, setTxtDescripcion] = useState("");
  const [inputEstado, setInputEstado] = useState("");
  const [guardando, setGuardando] = useState(false);

  const [modalEliminar, setModalEliminar] = useState(false);
  const [eliminando, setEliminando] = useState(false);

 
  const [modalExito, setModalExito] = useState(false);
  const [mensajeExito, setMensajeExito] = useState("");

  useEffect(() => { cargarTabla(); }, []);

  async function cargarTabla() {
    setCargando(true);
    setFilaActiva(null);
    setIdSeleccionado(null);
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

  function seleccionar(i, item) {
    setFilaActiva(i);
    setIdSeleccionado(item.id);
  }

  function abrirNuevo() {
    setModalTitulo("NUEVA OFICINA");
    setInputId("");
    setInputNombre("");
    setTxtDescripcion("");
    setInputEstado("");
    setModalForm(true);
  }

  function abrirEditar() {
    if (!idSeleccionado) { alert("Seleccione un registro de la tabla."); return; }
    const item = datos.find((d) => d.id === idSeleccionado);
    if (!item) return;
    setModalTitulo("EDITAR OFICINA");
    setInputId(item.id);
    setInputNombre(item.nombre ?? "");
    setTxtDescripcion(item.descripcion ?? "");
    setInputEstado(item.estado ?? "");
    setModalForm(true);
  }

  async function guardar() {
    if (!inputNombre.trim()) { alert("El nombre es obligatorio."); return; }
    const esEdicion = !!inputId;
    const cuerpo = { nombre: inputNombre.trim(), descripcion: txtDescripcion.trim(), estado: inputEstado.trim() };
    const url = esEdicion ? `${API_URL}/${inputId}` : API_URL;
    const metodo = esEdicion ? "PUT" : "POST";
    setGuardando(true);
    try {
      const resp = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(cuerpo),
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      setModalForm(false);
      await cargarTabla();
      setMensajeExito(esEdicion ? "Registro actualizado correctamente." : "Registro creado correctamente.");
      setModalExito(true);
    } catch (error) {
      console.error("Error guardar:", error);
      alert("No se pudo guardar. Intenta de nuevo.");
    } finally {
      setGuardando(false);
    }
  }

  async function confirmarEliminar() {
    setEliminando(true);
    try {
      const resp = await fetch(`${API_URL}/${idSeleccionado}`, { method: "DELETE" });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      setModalEliminar(false);
      await cargarTabla();
      setMensajeExito("Registro eliminado correctamente.");
      setModalExito(true);
    } catch (error) {
      console.error("Error eliminar:", error);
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

        
        <div style={s.header}>
          <h1 style={s.titulo}>S.I.A.F</h1>
          <p style={s.subtitulo}>Sistema de Activos Fijos</p>
        </div>

      
        <div style={s.info}>
          <p style={s.infoP}><b>Entidad:</b> 0025</p>
          <label>Ministerio de la Presidencia</label>
          <p style={s.infoP}><b>Unidad:</b> 0</p>
        </div>

        
        <div style={s.subheader}>ADMINISTRACION UNIDAD ADMINISTRATIVA</div>

        
        <table style={s.tabla}>
          <thead>
            <tr>
              <th style={s.th}>ID</th>
              <th style={s.th}>Nombre</th>
              <th style={s.th}>Descripción</th>
              <th style={s.th}>Estado</th>
            </tr>
          </thead>
          <tbody>
            {cargando ? (
              <tr><td colSpan="4" style={{ textAlign: "center" }}>Cargando...</td></tr>
            ) : datos.length === 0 ? (
              <tr><td colSpan="4" style={{ textAlign: "center", color: "#888" }}>Sin registros</td></tr>
            ) : (
              datos.map((item, i) => (
                <tr
                  key={item.id}
                  onClick={() => seleccionar(i, item)}
                  onDoubleClick={() => { seleccionar(i, item); abrirEditar(); }}
                  style={{
                    background: filaActiva === i ? "#b8d4f0" : i % 2 === 0 ? "white" : "#f4f8fc",
                    fontWeight: filaActiva === i ? "bold" : "normal",
                  }}
                >
                  <td style={s.td}>{item.id}</td>
                  <td style={s.td}>{item.nombre}</td>
                  <td style={s.td}>{item.descripcion}</td>
                  <td style={s.td}>{item.estado}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        
        <div style={s.botones}>
          <button style={s.btn} onClick={abrirNuevo}>Nuevo</button>
          <button style={idSeleccionado ? s.btn : s.btnDisabled} disabled={!idSeleccionado} onClick={abrirEditar}>Editar</button>
          <button style={idSeleccionado ? s.btn : s.btnDisabled} disabled={!idSeleccionado} onClick={() => setModalEliminar(true)}>Eliminar</button>
          <button style={s.btn} onClick={salir}>Salir</button>
        </div>

      </div>

      
      {modalForm && (
        <div style={s.overlay} onClick={(e) => { if (e.target === e.currentTarget) setModalForm(false); }}>
          <div style={s.ventana}>
            <div style={s.barra}>
              <span>{modalTitulo}</span>
              <span style={s.cerrar} onClick={() => setModalForm(false)}>✕</span>
            </div>
            <div style={s.cuerpo}>
              <div style={s.fila}>
                <label style={s.filaLabel}>Nombre:</label>
                <input style={s.filaInput} type="text" value={inputNombre} onChange={(e) => setInputNombre(e.target.value)} placeholder="Ej: Oficina Administrativa" />
              </div>
              <div style={s.fila}>
                <label style={s.filaLabel}>Descripción:</label>
                <textarea style={s.filaTextarea} value={txtDescripcion} onChange={(e) => setTxtDescripcion(e.target.value)} placeholder="Ej: Área principal" />
              </div>
              <div style={s.fila}>
                <label style={s.filaLabel}>Estado:</label>
                <input style={s.filaInput} type="text" value={inputEstado} onChange={(e) => setInputEstado(e.target.value)} placeholder="Ej: Activo" />
              </div>
              <div style={s.modalBotones}>
                <button style={s.btnCancelar} onClick={() => setModalForm(false)}>Cancelar</button>
                <button style={guardando ? s.btnDisabled : s.btnGuardar} disabled={guardando} onClick={guardar}>
                  {guardando ? "Guardando..." : "Guardar"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      
      {modalEliminar && (
        <div style={s.overlay} onClick={(e) => { if (e.target === e.currentTarget) setModalEliminar(false); }}>
          <div style={s.ventanaChica}>
            <div style={s.barra}>
              <span>CONFIRMAR ELIMINACIÓN</span>
              <span style={s.cerrar} onClick={() => setModalEliminar(false)}>✕</span>
            </div>
            <div style={{ ...s.cuerpo, textAlign: "center" }}>
              <p>¿Está seguro de que desea eliminar el registro seleccionado?</p>
              <div style={s.modalBotones}>
                <button style={s.btnCancelar} onClick={() => setModalEliminar(false)}>Cancelar</button>
                <button style={eliminando ? s.btnDisabled : s.btnEliminar} disabled={eliminando} onClick={confirmarEliminar}>
                  {eliminando ? "Eliminando..." : "Sí, eliminar"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      
      {modalExito && (
        <div style={s.overlay}>
          <div style={{ ...s.ventanaChica, width: 320 }}>
            <div style={s.barra}>
              <span>WSIAF</span>
              <span style={s.cerrar} onClick={() => setModalExito(false)}>✕</span>
            </div>
            <div style={{ ...s.cuerpo, textAlign: "center" }}>
              <p>{mensajeExito}</p>
              <div style={s.modalBotones}>
                <button style={s.btnGuardar} onClick={() => setModalExito(false)}>Aceptar</button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
