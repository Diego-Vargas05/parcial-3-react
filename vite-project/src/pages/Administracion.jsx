import { useState, useEffect } from "react";

const BASE = "https://team-404-grupo-4-del-integrante-jhamel.onrender.com";

const s = {
  body: {
    fontFamily: "Arial",
    background: "white",
    margin: 0,
  },
  contenedor: {
    width: 850,
    margin: "20px auto",
    background: "#e6eef5",
    border: "2px solid #5b7fa6",
    boxShadow: "0 0 10px rgba(0,0,0,0.2)",
  },
  titulo: {
    background: "linear-gradient(#4f81bd, #2e5c8a)",
    color: "white",
    textAlign: "center",
    padding: 15,
    fontWeight: "bold",
    fontSize: 16,
  },
  tabla: {
    width: "90%",
    margin: "20px auto",
    borderCollapse: "collapse",
    background: "white",
    border: "2px solid #5b7fa6",
  },
  th: {
    background: "linear-gradient(#4f81bd, #2e5c8a)",
    color: "white",
    padding: 10,
    border: "1px solid #5b7fa6",
    fontSize: 14,
  },
  td: {
    padding: 8,
    border: "1px solid #999",
    textAlign: "center",
    height: 30,
    cursor: "pointer",
  },
  botones: {
    textAlign: "center",
    paddingBottom: 15,
  },
  btn: {
    background: "#5b7fa6",
    color: "white",
    border: "none",
    padding: "10px 14px",
    fontSize: 14,
    cursor: "pointer",
    borderRadius: 5,
    margin: 2,
  },
  btnDisabled: {
    background: "#aaa",
    color: "white",
    border: "none",
    padding: "10px 14px",
    fontSize: 14,
    cursor: "not-allowed",
    borderRadius: 5,
    margin: 2,
  },
  modalOverlay: {
    position: "fixed",
    top: 0, left: 0,
    width: "100%", height: "100%",
    background: "rgba(0,0,0,0.5)",
    zIndex: 100,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    background: "#e6eef5",
    border: "2px solid #5b7fa6",
    borderRadius: 6,
    width: 400,
    boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
  },
  modalTitulo: {
    background: "linear-gradient(#4f81bd, #2e5c8a)",
    color: "white",
    padding: "12px 16px",
    fontWeight: "bold",
    fontSize: 14,
  },
  modalCuerpo: { padding: 20 },
  modalLabel: {
    display: "block",
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#2e5c8a",
  },
  modalInput: {
    width: "100%",
    padding: 7,
    marginBottom: 12,
    border: "1px solid #5b7fa6",
    borderRadius: 4,
    fontSize: 13,
    boxSizing: "border-box",
  },
  modalBotones: {
    textAlign: "right",
    padding: "10px 20px 15px",
  },
  mensaje: { textAlign: "center", padding: 6, fontSize: 13, minHeight: 24 },
};

export default function Administracion() {
  const [datos, setDatos] = useState([]);
  const [filaActiva, setFilaActiva] = useState(null);
  const [idSeleccionado, setIdSeleccionado] = useState(null);
  const [mensaje, setMensaje] = useState({ texto: "Cargando datos...", tipo: "cargando" });
  const [modalVisible, setModalVisible] = useState(false);
  const [modoEditar, setModoEditar] = useState(false);
  const [modalTitulo, setModalTitulo] = useState("NUEVA OFICINA");

  
  const [fNombre, setFNombre] = useState("");
  const [fDescripcion, setFDescripcion] = useState("");
  const [fEstado, setFEstado] = useState("ACTIVO");

  useEffect(() => { cargarDatos(); }, []);

  async function cargarDatos() {
    setMensaje({ texto: "Cargando datos...", tipo: "cargando" });
    try {
      const res = await fetch(`${BASE}/api/oficina`);
      if (!res.ok) throw new Error("Error " + res.status);
      const data = await res.json();
      setDatos(data);
      setMensaje({ texto: "", tipo: "" });
    } catch {
      setMensaje({ texto: "No se pudo conectar con el servidor.", tipo: "err" });
    }
  }

  function seleccionar(i, id) {
    setFilaActiva(i);
    setIdSeleccionado(id);
  }

  function deseleccionar() {
    setFilaActiva(null);
    setIdSeleccionado(null);
  }

  function abrirModalNuevo() {
    setModoEditar(false);
    setModalTitulo("NUEVA OFICINA");
    setFNombre("");
    setFDescripcion("");
    setFEstado("ACTIVO");
    setModalVisible(true);
  }

  async function abrirModalEditar() {
    if (!idSeleccionado) return;
    setModoEditar(true);
    setModalTitulo("EDITAR OFICINA");
    try {
      const res = await fetch(`${BASE}/api/oficina/${idSeleccionado}`);
      const o = await res.json();
      setFNombre(o.nombre ?? "");
      setFDescripcion(o.descripcion ?? "");
      setFEstado(o.estado ?? "ACTIVO");
      setModalVisible(true);
    } catch {
      setMensaje({ texto: "No se pudo cargar el registro.", tipo: "err" });
    }
  }

  function cerrarModal() { setModalVisible(false); }

  async function guardar() {
    if (!fNombre.trim()) { alert("El nombre es obligatorio"); return; }
    const body = { nombre: fNombre.trim(), descripcion: fDescripcion.trim(), estado: fEstado };
    const url = modoEditar ? `${BASE}/api/oficina/${idSeleccionado}` : `${BASE}/api/oficina`;
    const method = modoEditar ? "PUT" : "POST";
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Error " + res.status);
      cerrarModal();
      deseleccionar();
      await cargarDatos();
      setMensaje({ texto: modoEditar ? "Registro actualizado." : "Registro creado.", tipo: "ok" });
    } catch {
      setMensaje({ texto: "Error al guardar.", tipo: "err" });
    }
  }

  async function eliminar() {
    if (!idSeleccionado) return;
    if (!window.confirm(`¿Eliminar la oficina con ID ${idSeleccionado}?`)) return;
    try {
      const res = await fetch(`${BASE}/api/oficina/${idSeleccionado}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Error " + res.status);
      deseleccionar();
      await cargarDatos();
      setMensaje({ texto: "Registro eliminado.", tipo: "ok" });
    } catch {
      setMensaje({ texto: "No se pudo eliminar.", tipo: "err" });
    }
  }

  const colorMensaje = mensaje.tipo === "ok" ? "#2a7a2a" : mensaje.tipo === "err" ? "#cc0000" : "#555";

  return (
    <div style={s.body}>
      <div style={s.contenedor}>

        <div style={s.titulo}>ADMINISTRACIÓN UNIDAD ADMINISTRATIVA</div>

        <div style={{ ...s.mensaje, color: colorMensaje }}>{mensaje.texto}</div>

        <table style={s.tabla}>
          <thead>
            <tr>
              <th style={s.th}>ID</th>
              <th style={s.th}>NOMBRE</th>
              <th style={s.th}>DESCRIPCIÓN</th>
              <th style={s.th}>ESTADO</th>
            </tr>
          </thead>
          <tbody>
            {datos.length === 0 ? (
              <tr><td colSpan="4" style={{ ...s.td, color: "#888" }}>Sin registros</td></tr>
            ) : (
              datos.map((o, i) => (
                <tr
                  key={o.id}
                  onClick={() => seleccionar(i, o.id)}
                  style={{
                    background: filaActiva === i ? "#b8d4ed" : i % 2 === 0 ? "white" : "#f4f8fc",
                    fontWeight: filaActiva === i ? "bold" : "normal",
                  }}
                >
                  <td style={s.td}>{o.id}</td>
                  <td style={s.td}>{o.nombre ?? ""}</td>
                  <td style={s.td}>{o.descripcion ?? ""}</td>
                  <td style={s.td}>{o.estado ?? ""}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div style={s.botones}>
          <button style={s.btn} onClick={abrirModalNuevo}>Nuevo</button>
          <button style={idSeleccionado ? s.btn : s.btnDisabled} disabled={!idSeleccionado} onClick={abrirModalEditar}>Editar</button>
          <button style={idSeleccionado ? s.btn : s.btnDisabled} disabled={!idSeleccionado} onClick={eliminar}>Eliminar</button>
          <button style={s.btn} onClick={deseleccionar}>Limpiar selección</button>
          <button style={s.btn} onClick={cargarDatos}>Actualizar</button>
        </div>

      </div>

      
      {modalVisible && (
        <div style={s.modalOverlay} onClick={(e) => { if (e.target === e.currentTarget) cerrarModal(); }}>
          <div style={s.modal}>
            <div style={s.modalTitulo}>{modalTitulo}</div>
            <div style={s.modalCuerpo}>
              <label style={s.modalLabel}>Nombre</label>
              <input style={s.modalInput} type="text" value={fNombre} onChange={(e) => setFNombre(e.target.value)} placeholder="Nombre de la oficina" />
              <label style={s.modalLabel}>Descripción</label>
              <input style={s.modalInput} type="text" value={fDescripcion} onChange={(e) => setFDescripcion(e.target.value)} placeholder="Descripción" />
              <label style={s.modalLabel}>Estado</label>
              <select style={s.modalInput} value={fEstado} onChange={(e) => setFEstado(e.target.value)}>
                <option value="ACTIVO">ACTIVO</option>
                <option value="INACTIVO">INACTIVO</option>
              </select>
            </div>
            <div style={s.modalBotones}>
              <button style={{ ...s.btn, background: "#888", marginRight: 8 }} onClick={cerrarModal}>Cancelar</button>
              <button style={s.btn} onClick={guardar}>Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
