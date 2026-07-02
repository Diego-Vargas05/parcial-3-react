import { useState, useEffect } from "react";

const BASE = "https://team-404-grupo-4-del-integrante-jhamel.onrender.com";

const s = {
   body: { background: "#d8d8d8", fontFamily: "Arial, Helvetica, sans-serif", margin: 0, padding: "20px 0" },
  ventana: { width: 950, margin: "0 auto", border: "2px solid #555", background: "#ece8d8", boxShadow: "0 0 10px rgb(255, 252, 252)" },
  titulo: { height: 70, background: "linear-gradient(#3d7ab3, #0e4370)", color: "white", position: "relative", borderBottom: "2px solid #2b2b2b" },
  tituloH1: { textAlign: "center", margin: 0, lineHeight: "70px", fontSize: 28 },
  unidad: { position: "absolute", left: 10, top: 10, fontSize: 14 },
  cuerpo: { display: "flex", alignItems: "flex-start", padding: "20px 20px 10px 20px", gap: 15 },
  formulario: { flex: 1 },
  fila: { display: "flex", alignItems: "center", marginBottom: 12 },
  filaLabel: { width: 110, fontWeight: "bold", color: "#0f3d67", flexShrink: 0 },
  oficinaBox: { display: "flex", gap: 5, alignItems: "center", flex: 1 },
  inputCodigo: { width: 50, padding: 6, border: "1px solid #666", background: "#f8f5d0" },
  selectOficina: { flex: 1, padding: 6, border: "1px solid #666", background: "#f8f5d0" },
  estadoBox: { width: 80, background: "white", border: "1px solid #666", textAlign: "center", padding: 6, fontWeight: "bold", fontSize: 13, flexShrink: 0 },
  textareaWrapper: { position: "relative", flex: 1 },
  textarea: { width: "100%", height: 80, resize: "none", border: "2px solid #666", background: "#f8f5d0", padding: "8px 50px 8px 8px", boxSizing: "border-box" },
  textareaBtns: { position: "absolute", right: 8, top: 8, display: "flex", flexDirection: "column", gap: 4 },
  textareaBtn: { width: 34, height: 34, border: "1px solid #666", background: "#ddd", cursor: "pointer", fontWeight: "bold" },
  menuDerecha: { display: "flex", flexDirection: "column", gap: 5, flexShrink: 0 },
  menuBtn: { width: 100, padding: 7, border: "none", background: "#2d5d88", color: "white", cursor: "pointer", fontWeight: "bold" },
  tablaContenedor: { padding: "5px 20px 10px 20px" },
  tabla: { width: "100%", borderCollapse: "collapse", background: "#f8f5d0" },
  th: { background: "#0f4370", color: "white", border: "1px solid #555", padding: 5, fontSize: 14 },
  td: { border: "1px solid #999", height: 28, paddingLeft: 5, fontSize: 13 },
  footer: { display: "flex", justifyContent: "center", gap: 8, padding: 20 },
  footerBtn: { padding: "8px 15px", border: "none", background: "#1f4f7c", color: "white", cursor: "pointer", fontWeight: "bold" },
  footerBtnDesac: { padding: "8px 15px", border: "none", background: "#8a8a8a", color: "white", cursor: "pointer", fontWeight: "bold" },
  footerBtnGuardar: { padding: "8px 15px", border: "none", background: "#0d5b8f", color: "white", cursor: "pointer", fontWeight: "bold" },
};

const MIN_FILAS = 8;

async function apiFetch(url, method = "GET", body = null) {
  const opts = { method, headers: { "Content-Type": "application/json" } };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(BASE + url, opts);
  if (!res.ok) { const txt = await res.text().catch(() => ""); throw new Error(`HTTP ${res.status}: ${txt}`); }
  if (res.status === 204) return null;
  return res.json();
}

export default function Oficina() {
  const [oficinas, setOficinas] = useState([]);
  const [estados, setEstados] = useState([]);
  const [tablaFiltrada, setTablaFiltrada] = useState([]);
  const [seleccionId, setSeleccionId] = useState(null);
  const [modoActual, setModoActual] = useState(null);

  // Campos formulario
  const [inputCodigo, setInputCodigo] = useState("");
  const [selectVal, setSelectVal] = useState("");
  const [estadoBox, setEstadoBox] = useState("-");
  const [descripcion, setDescripcion] = useState("");
  const [edicion, setEdicion] = useState(false);

  useEffect(() => { inicializar(); }, []);

  async function inicializar() {
    try {
      const est = await apiFetch("/api/estado");
      setEstados(est);
      await cargarOficinas();
    } catch (e) { alert("Error al inicializar:\n" + e.message); }
  }

  async function cargarOficinas() {
    try {
      const data = await apiFetch("/api/oficina");
      setOficinas(data);
      setTablaFiltrada(data);
    } catch (e) { alert("Error al cargar oficinas:\n" + e.message); }
  }

  function seleccionarFila(of) {
    setSeleccionId(of.id);
    setInputCodigo(of.id ?? "");
    setSelectVal(String(of.id));
    setDescripcion(of.descripcion ?? "");
    setEstadoBox(of.estado ?? "-");
  }

  function limpiarFormulario() {
    setInputCodigo("");
    setDescripcion("");
    setEstadoBox("-");
    setSeleccionId(null);
    setModoActual(null);
    setEdicion(false);
    setSelectVal("");
  }

  function accionNuevo() {
    limpiarFormulario();
    setModoActual("nuevo");
    setEdicion(true);
    setEstadoBox(estados[0]?.nomestado ?? "ACTIVO");
  }

  function accionModificar() {
    if (!seleccionId) { alert("Seleccioná una fila de la tabla primero."); return; }
    setModoActual("modificar");
    setEdicion(true);
  }

  async function accionGuardar() {
    if (!modoActual) { alert("Presioná Nuevo o Modificar antes de guardar."); return; }
    if (!inputCodigo.toString().trim()) { alert("El nombre es obligatorio."); return; }
    const payload = { nombre: inputCodigo.toString().trim(), descripcion: descripcion.trim(), estado: estadoBox.trim() || "ACTIVO" };
    try {
      if (modoActual === "nuevo") {
        await apiFetch("/api/oficina", "POST", payload);
        alert("Oficina creada correctamente.");
      } else {
        await apiFetch(`/api/oficina/${seleccionId}`, "PUT", payload);
        alert("Oficina actualizada correctamente.");
      }
      await cargarOficinas();
      limpiarFormulario();
    } catch (e) { alert("Error al guardar:\n" + e.message); }
  }

  async function cambiarEstado(nuevoEstado) {
    if (!seleccionId) { alert("Seleccioná una fila primero."); return; }
    const oficina = oficinas.find((o) => o.id === seleccionId);
    if (!oficina) return;
    try {
      await apiFetch(`/api/oficina/${seleccionId}`, "PUT", { ...oficina, estado: nuevoEstado });
      setEstadoBox(nuevoEstado);
      await cargarOficinas();
    } catch (e) { alert("Error al cambiar estado:\n" + e.message); }
  }

  function filtrarTabla(estado) {
    setTablaFiltrada(oficinas.filter((o) => (o.estado ?? "").toUpperCase() === estado.toUpperCase()));
  }

  async function accionDeshacer() {
    limpiarFormulario();
    await cargarOficinas();
  }

  function accionSalir() {
    if (modoActual && !window.confirm("¿Salir sin guardar los cambios?")) return;
    window.history.back();
  }

  
  const filasVacias = Math.max(0, MIN_FILAS - tablaFiltrada.length);

  return (
    <div style={s.body}>
      <div style={s.ventana}>

        <div style={s.titulo}>
          <div style={s.unidad}><span>UNIDAD: 0252</span><br /><small>Nivel Central</small></div>
          <h1 style={s.tituloH1}>OFICINA</h1>
        </div>

       
        <div style={s.cuerpo}>

          
          <div style={s.formulario}>
            <div style={s.fila}>
              <label style={s.filaLabel}>Oficina</label>
              <div style={s.oficinaBox}>
                <input
                  type="text"
                  style={s.inputCodigo}
                  value={inputCodigo}
                  onChange={(e) => setInputCodigo(e.target.value)}
                  disabled={!edicion}
                  placeholder="ID"
                />
                <select
                  style={s.selectOficina}
                  value={selectVal}
                  onChange={(e) => {
                    setSelectVal(e.target.value);
                    const of = oficinas.find((o) => String(o.id) === e.target.value);
                    if (of) seleccionarFila(of);
                  }}
                  disabled={!edicion}
                >
                  {oficinas.map((of) => (
                    <option key={of.id} value={String(of.id)}>{of.id} - {of.nombre ?? ""}</option>
                  ))}
                </select>
                <div style={s.estadoBox}>{estadoBox}</div>
              </div>
            </div>

            <div style={s.fila}>
              <label style={s.filaLabel}>Descripción</label>
              <div style={s.textareaWrapper}>
                <textarea
                  style={s.textarea}
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  disabled={!edicion}
                />
                <div style={s.textareaBtns}>
                  <button style={s.textareaBtn}>▲</button>
                  <button style={s.textareaBtn}>▼</button>
                </div>
              </div>
            </div>
          </div>

          <div style={s.menuDerecha}>
            <button style={s.menuBtn} onClick={() => cambiarEstado("ACTIVO")}>Activar</button>
            <button style={s.menuBtn} onClick={() => cambiarEstado("INACTIVO")}>Inactivar</button>
          </div>

        </div>

      
        <div style={s.tablaContenedor}>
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
              {tablaFiltrada.map((of) => (
                <tr
                  key={of.id}
                  onClick={() => seleccionarFila(of)}
                  style={{
                    background: seleccionId === of.id ? "#b8d4f0" : "transparent",
                    fontWeight: seleccionId === of.id ? "bold" : "normal",
                    cursor: "pointer",
                  }}
                >
                  <td style={s.td}>{of.id ?? ""}</td>
                  <td style={s.td}>{of.nombre ?? ""}</td>
                  <td style={s.td}>{of.descripcion ?? ""}</td>
                  <td style={s.td}>{of.estado ?? ""}</td>
                </tr>
              ))}
              {Array.from({ length: filasVacias }).map((_, i) => (
                <tr key={"vacia-" + i}>
                  <td style={s.td}>&nbsp;</td>
                  <td style={s.td}></td>
                  <td style={s.td}></td>
                  <td style={s.td}></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        
        <div style={s.footer}>
          <button style={s.footerBtnDesac} onClick={() => filtrarTabla("ACTIVO")}>Activo</button>
          <button style={s.footerBtnDesac} onClick={() => filtrarTabla("INACTIVO")}>Inactivo</button>
          <button style={s.footerBtn} onClick={accionNuevo}>Nuevo</button>
          <button style={s.footerBtn} onClick={accionModificar}>Modificar</button>
          <button style={s.footerBtnGuardar} onClick={accionGuardar}>Guardar</button>
          <button style={s.footerBtn} onClick={accionDeshacer}>Deshacer</button>
          <button style={s.footerBtn} onClick={accionSalir}>Salir</button>
        </div>

      </div>
    </div>
  );
}
