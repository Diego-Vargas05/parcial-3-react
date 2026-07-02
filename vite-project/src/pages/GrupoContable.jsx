import { useState, useEffect } from "react";

const BASE_URL = "https://team-404-grupo-4-del-integrante-jhamel.onrender.com";
const API_URL = `${BASE_URL}/api/tiposbaja`;

const s = {
  page: {
    fontFamily: "Arial, sans-serif",
    background: "white",
    margin: 0,
    fontSize: 13,
  },
  container: {
    width: 850,
    margin: "20px auto",
    background: "#e6eef5",
    border: "2px solid #5b7fa6",
    boxShadow: "2px 2px 10px rgba(0,0,0,0.2)",
  },
  topBar: {
    background: "black",
    color: "white",
    padding: "5px 10px",
    fontSize: 12,
    fontWeight: "bold",
  },
  subBar: {
    background: "#4f81bd",
    color: "#fff",
    padding: "5px 10px",
    borderBottom: "1px solid #2e5c8a",
  },
  header: {
    background: "linear-gradient(#4f81bd, #2e5c8a)",
    color: "white",
    textAlign: "center",
    padding: 10,
    fontWeight: "bold",
    fontSize: 18,
    letterSpacing: 1,
  },
  formulario: { padding: 20 },
  seccionSuperior: { display: "flex", justifyContent: "space-between" },
  fila: { display: "flex", alignItems: "center", marginBottom: 8 },
  label: { width: 100, color: "#003366", fontWeight: "bold" },
  inputCorto: {
    width: 50,
    textAlign: "center",
    padding: 4,
    border: "1px solid #7a95b3",
    backgroundColor: "#ffffca",
  },
  inputLargo: {
    width: 450,
    padding: 4,
    border: "1px solid #7a95b3",
    backgroundColor: "#ffffca",
  },
  textarea: {
    height: 60,
    width: 450,
    resize: "none",
    padding: 4,
    border: "1px solid #7a95b3",
    backgroundColor: "#ffffca",
  },
  filaCheck: {
    marginLeft: 300,
    marginBottom: 10,
    display: "flex",
    alignItems: "center",
    gap: 6,
  },
  tablaContenedor: {
    width: 550,
    margin: "0 auto",
    border: "2px solid #2e5c8a",
    background: "white",
  },
  th: {
    background: "#1b4f8a",
    color: "white",
    padding: 5,
    borderRight: "1px solid white",
    textAlign: "left",
  },
  tablaScroll: {
    height: 180,
    overflowY: "scroll",
    borderTop: "1px solid #2e5c8a",
  },
  td: { border: "1px solid #a5c3de", padding: 4, color: "black" },
  botones: {
    marginTop: 25,
    textAlign: "center",
    borderTop: "1px solid #ccc",
    paddingTop: 15,
  },
  btn: {
    padding: "6px 15px",
    background: "linear-gradient(#4f81bd, #2e5c8a)",
    color: "white",
    border: "1px solid #1b4f8a",
    textDecoration: "none",
    marginRight: 5,
    cursor: "pointer",
    fontSize: 13,
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.3)",
  },
  btnDisabled: {
    padding: "6px 15px",
    background: "linear-gradient(#a0b8d0, #7a9ab8)",
    color: "#dce8f0",
    cursor: "not-allowed",
    border: "1px solid #7a9ab8",
    opacity: 0.6,
    marginRight: 5,
    fontSize: 13,
  },
  salir: {
    padding: "6px 15px",
    background: "linear-gradient(#4f81bd, #2e5c8a)",
    color: "white",
    border: "1px solid #1b4f8a",
    textDecoration: "none",
    marginRight: 5,
    cursor: "pointer",
    fontSize: 13,
    display: "inline-block",
  },
};

export default function GrupoContable() {
  const [grupo, setGrupo] = useState("");
  const [nombre, setNombre] = useState("MUEBLES Y ENSERES DE OFICINA");
  const [observaciones, setObservaciones] = useState("");
  const [filas, setFilas] = useState([]);
  const [filaActiva, setFilaActiva] = useState(null);
  const [idActual, setIdActual] = useState(null);
  const [modo, setModo] = useState("ver");

  const guardarHabilitado = modo === "nuevo" || modo === "modificar";
  const deshacerHabilitado = modo === "nuevo" || modo === "modificar";

  useEffect(() => {
    cargarDatos();
  }, []);

  async function cargarDatos() {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Error GET /api/tiposbaja");
      const data = await res.json();
      setFilas(data);
    } catch (err) {
      alert("No se pudo conectar con el servidor.\n" + err.message);
    }
  }

  function limpiarFormulario() {
    setGrupo("");
    setNombre("MUEBLES Y ENSERES DE OFICINA");
    setObservaciones("");
    setIdActual(null);
    setFilaActiva(null);
    setModo("ver");
  }

  const handleNuevo = () => {
    limpiarFormulario();
    setModo("nuevo");
  };

 
  const handleModificar = () => {
    if (idActual === null) {
      alert("Seleccione un registro de la tabla.");
      return;
    }
    setModo("modificar");
  };


  const handleGuardar = async () => {
    const body = { nombre, descripcion: observaciones };

    try {
      if (modo === "nuevo") {
        
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        if (!res.ok) throw new Error(`Error POST: ${res.status}`);
        alert("Registro guardado correctamente.");

      } else if (modo === "modificar") {
        
        const res = await fetch(`${API_URL}/${idActual}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...body, id: parseInt(grupo) || 0 }),
        });
        if (!res.ok) throw new Error(`Error PUT: ${res.status}`);
        alert("Registro modificado correctamente.");
      }

      limpiarFormulario();
      cargarDatos();
    } catch (err) {
      alert("No se pudo guardar.\n" + err.message);
    }
  };

  
  const handleEliminar = async () => {
    if (idActual === null) {
      alert("Seleccione un registro de la tabla.");
      return;
    }
    if (!window.confirm(`¿Eliminar el registro con ID ${idActual}?`)) return;

    try {
      const res = await fetch(`${API_URL}/${idActual}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Error DELETE: ${res.status}`);
      alert("Registro eliminado.");
      limpiarFormulario();
      cargarDatos();
    } catch (err) {
      alert("No se pudo eliminar.\n" + err.message);
    }
  };

  const handleDeshacer = () => {
    limpiarFormulario();
    cargarDatos();
  };

 
  const handleFilaClick = (i, fila) => {
    setFilaActiva(i);
    setIdActual(fila.id);
    setGrupo(fila.id);
    setNombre(fila.nombre ?? "MUEBLES Y ENSERES DE OFICINA");
    setObservaciones(fila.descripcion ?? "");
  };

  return (
    <div style={s.page}>
      <div style={s.container}>

        <div style={s.topBar}>GRUPOS CONTABLES</div>

        <div style={s.subBar}>
          UNIDAD: 0252 &nbsp;&nbsp;&nbsp;&nbsp; Nivel Central
        </div>

        <div style={s.header}>GRUPO CONTABLE</div>

        <div style={s.formulario}>

          <div style={s.seccionSuperior}>

            <div>
              <div style={s.fila}>
                <label style={s.label}>Grupo</label>
                <input
                  type="text"
                  style={s.inputCorto}
                  value={grupo}
                  onChange={(e) => setGrupo(e.target.value)}
                  disabled={modo === "ver"}
                />
              </div>
            </div>

            <div>
              <div style={s.fila}>
                <label style={s.label}>Nombre</label>
                <select
                  style={s.inputLargo}
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  disabled={modo === "ver"}
                >
                  <option>MUEBLES Y ENSERES DE OFICINA</option>
                  <option>EQUIPOS DE COMPUTACION</option>
                  <option>VEHICULOS</option>
                  <option>MAQUINARIA Y EQUIPO</option>
                </select>
              </div>
              <div style={s.fila}>
                <label style={s.label}>Observaciones</label>
                <textarea
                  style={s.textarea}
                  value={observaciones}
                  onChange={(e) => setObservaciones(e.target.value)}
                  disabled={modo === "ver"}
                />
              </div>
            </div>

          </div>

          <div style={s.tablaContenedor}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ ...s.th, width: "20%" }}>CODIGO</th>
                  <th style={{ ...s.th, width: "80%" }}>NOMBRE AUXILIAR</th>
                </tr>
              </thead>
            </table>
            <div style={s.tablaScroll}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                  {filas.map((fila, i) => (
                    <tr
                      key={fila.id}
                      onClick={() => handleFilaClick(i, fila)}
                      style={{
                        background:
                          filaActiva === i
                            ? "#c0d8f0"
                            : i % 2 === 0
                            ? "white"
                            : "#f0f5fa",
                        fontWeight: filaActiva === i ? "bold" : "normal",
                        cursor: "pointer",
                      }}
                    >
                      <td style={{ ...s.td, width: "20%" }}>{fila.id}</td>
                      <td style={{ ...s.td, width: "80%" }}>{fila.nombre}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={s.botones}>
            <button style={s.btn} onClick={handleNuevo}>Nuevo</button>
            <button style={s.btn} onClick={handleModificar}>Modificar</button>
            <button
              style={guardarHabilitado ? s.btn : s.btnDisabled}
              disabled={!guardarHabilitado}
              onClick={handleGuardar}
            >
              Guardar
            </button>
            <button style={s.btn} onClick={handleEliminar}>Eliminar</button>
            <button
              style={deshacerHabilitado ? s.btn : s.btnDisabled}
              disabled={!deshacerHabilitado}
              onClick={handleDeshacer}
            >
              
            </button>
            <a href="#" style={s.salir}>Salir</a>
          </div>

        </div>
      </div>
    </div>
  );
}
