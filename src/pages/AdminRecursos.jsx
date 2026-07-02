import { useState } from "react";

const API = "https://team-404-grupo-4-del-integrante-jhamel.onrender.com";

const s = {
  body: { fontFamily: "Arial, sans-serif", background: "#9ec3d8", margin: 0, padding: "40px 0" },
  ventana: { width: 800, margin: "0 auto", background: "#e6e6e6", border: "1px solid #666" },
  barraSuperior: { background: "black", color: "white", padding: "5px 8px", fontSize: 13 },
  barraTitulo: { background: "linear-gradient(#5a8bb0, #2f5f85)", color: "white", textAlign: "center", padding: 12, fontWeight: "bold", fontSize: 14, letterSpacing: 1 },
  contenido: { display: "flex", padding: 15, gap: 10 },
  izquierda: { width: "40%" },
  h4: { marginBottom: 10, fontSize: 13 },
  menu: { marginTop: 8, display: "flex", flexDirection: "column", gap: 0 },
  btn: { display: "block", width: 180, margin: "4px 0", padding: "6px 10px", background: "linear-gradient(#dfefff, #a9c3db)", border: "1px solid #666", textAlign: "center", textDecoration: "none", color: "black", cursor: "pointer", fontSize: 12, fontFamily: "Arial, sans-serif" },
  btnActivo: { display: "block", width: 180, margin: "4px 0", padding: "6px 10px", background: "linear-gradient(#dfefff, #a9c3db)", border: "2px solid green", textAlign: "center", textDecoration: "none", color: "black", cursor: "pointer", fontSize: 12, fontFamily: "Arial, sans-serif" },
  derecha: { width: "60%", display: "flex", flexDirection: "column", gap: 10 },
  input: { width: 200, padding: "5px 8px", border: "1px solid #666", fontSize: 13, fontFamily: "Arial, sans-serif", background: "#fff" },
  caja: { width: "100%", minHeight: 160, maxHeight: 260, background: "#dbe7f0", border: "1px solid #666", overflowY: "auto", fontSize: 11 },
  salir: { alignSelf: "flex-end", marginTop: "auto", padding: "6px 20px", background: "linear-gradient(#5a8bb0, #2f5f85)", color: "white", border: "1px solid #333", cursor: "pointer", fontSize: 12, fontFamily: "Arial, sans-serif" },
  
  overlay: { position: "fixed", width: "100%", height: "100%", background: "rgba(0,0,0,0.35)", top: 0, left: 0, zIndex: 999, display: "flex", alignItems: "flex-start", justifyContent: "center" },
  ventanaPopup: { width: 320, marginTop: 150, background: "#e6e6e6", border: "1px solid #333", boxShadow: "3px 3px 8px rgba(0,0,0,0.4)" },
  barraPopup: { background: "black", color: "white", padding: "5px 8px", fontSize: 12, display: "flex", justifyContent: "space-between", alignItems: "center" },
  cerrar: { color: "white", textDecoration: "none", fontWeight: "bold", fontSize: 13, padding: "0 4px", cursor: "pointer" },
  contenidoPopup: { padding: "20px 15px", textAlign: "center", fontSize: 13 },
  si: { display: "inline-block", margin: "0 8px", padding: "5px 20px", border: "2px solid green", textDecoration: "none", color: "black", background: "#dcdcdc", fontSize: 12, cursor: "pointer" },
  no: { display: "inline-block", margin: "0 8px", padding: "5px 20px", border: "1px solid #333", textDecoration: "none", color: "black", background: "#dcdcdc", fontSize: 12, cursor: "pointer" },
};

function hacerTabla(datos, campos, cabeceras) {
  if (!datos || datos.length === 0) return <p style={{ padding: 8, fontSize: 12 }}>Sin registros.</p>;
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
      <thead>
        <tr>
          {cabeceras.map((c) => (
            <th key={c} style={{ background: "#2f5f85", color: "#fff", padding: "4px 6px", textAlign: "left" }}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {datos.map((fila, i) => (
          <tr key={i} style={{ background: i % 2 === 0 ? "#fff" : "#dbe7f0" }}>
            {campos.map((campo) => (
              <td key={campo} style={{ padding: "4px 6px", borderBottom: "1px solid #ccc" }}>
                {fila[campo] !== undefined ? String(fila[campo]) : "—"}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function AdminRecursos() {
  const [gestion, setGestion] = useState("2013");
  const [caja, setCaja] = useState(null);
  const [popup, setPopup] = useState(false);

  async function apiCall(endpoint) {
    const res = await fetch(API + endpoint, {
      headers: { "Content-Type": "application/json", Accept: "application/json" },
    });
    if (!res.ok) throw new Error("Error " + res.status + " al llamar " + endpoint);
    const texto = await res.text();
    return texto ? JSON.parse(texto) : null;
  }

  function cajaLoading() {
    setCaja(<p style={{ padding: 8, fontSize: 12, color: "#333" }}>⏳ Cargando...</p>);
  }

  function cajaError(msg) {
    setCaja(<p style={{ padding: 8, fontSize: 12, color: "red" }}>✘ {msg}</p>);
  }

  async function cerrarGestion() {
    cajaLoading();
    try {
      const datos = await apiCall("/api/estado");
      setCaja(<>
        <p style={{ padding: "4px 8px", fontSize: 11, color: "#2f5f85", fontWeight: "bold" }}>Gestión: {gestion}</p>
        {hacerTabla(datos, ["id", "descripcion"], ["ID", "Estado"])}
      </>);
    } catch (e) { cajaError(e.message); }
  }

  async function cambiarGestion() {
    cajaLoading();
    try {
      const datos = await apiCall("/api/estado");
      setCaja(<>
        <p style={{ padding: "4px 8px", fontSize: 11, color: "#2f5f85", fontWeight: "bold" }}>Cambiar a gestión: {gestion}</p>
        {hacerTabla(datos, ["id", "descripcion"], ["ID", "Estado"])}
      </>);
    } catch (e) { cajaError(e.message); }
  }

  async function importarExportar() {
    cajaLoading();
    try {
      const datos = await apiCall("/api/organismos-fin");
      setCaja(hacerTabla(datos, ["id", "descripcion", "sigla"], ["ID", "Organismo", "Sigla"]));
    } catch (e) { cajaError(e.message); }
  }

  async function indicesUFV() {
    cajaLoading();
    try {
      const datos = await apiCall("/api/meses");
      setCaja(hacerTabla(datos, ["id", "nombre", "numero"], ["ID", "Mes", "Número"]));
    } catch (e) { cajaError(e.message); }
  }

  async function seguridad() {
    cajaLoading();
    try {
      const datos = await apiCall("/usuarios");
      setCaja(hacerTabla(datos, ["id", "nombre", "email", "rol"], ["ID", "Nombre", "Email", "Rol"]));
    } catch (e) { cajaError(e.message); }
  }

  async function reIndexar() {
    cajaLoading();
    try {
      const datos = await apiCall("/api/tiposbaja");
      setCaja(hacerTabla(datos, ["id", "descripcion"], ["ID", "Tipo de Baja"]));
    } catch (e) { cajaError(e.message); }
  }

  async function migrarSi() {
    setPopup(false);
    cajaLoading();
    try {
      const datos = await apiCall("/api/oficina");
      setCaja(<>
        <p style={{ padding: "4px 8px", fontSize: 11, color: "green", fontWeight: "bold" }}>✔ Migración iniciada</p>
        {hacerTabla(datos, ["id", "nombre", "descripcion"], ["ID", "Oficina", "Descripción"])}
      </>);
    } catch (e) { cajaError(e.message); }
  }

  function migrarNo() {
    setPopup(false);
    setCaja(<p style={{ padding: 8, fontSize: 12, color: "red" }}>Migración cancelada.</p>);
  }

  function salir() {
    if (window.confirm("¿Desea salir del sistema?")) {
      setCaja(<p style={{ padding: 8, fontSize: 12 }}>Sesión finalizada.</p>);
    }
  }

  return (
    <div style={s.body}>
      <div style={s.ventana}>

        <div style={s.barraSuperior}>ADMINISTRACION DE RECURSOS</div>
        <div style={s.barraTitulo}>ADMINISTRACION DE RECURSOS</div>

        <div style={s.contenido}>

          
          <div style={s.izquierda}>
            <h4 style={s.h4}>CIERRE DE GESTION</h4>
            <button style={s.btn} onClick={cerrarGestion}>Cerrar Gestión</button>
            <button style={s.btn} onClick={cambiarGestion}>Cambiar Gestión</button>
            <div style={s.menu}>
              <button style={s.btn} onClick={importarExportar}>Importar/Exportar</button>
              <button style={s.btn} onClick={indicesUFV}>Índices UFV</button>
              <button style={s.btn} onClick={seguridad}>Seguridad</button>
              <button style={s.btn} onClick={reIndexar}>Re-indexar</button>
              <button style={s.btnActivo} onClick={() => setPopup(true)}>Migrador</button>
            </div>
          </div>

          <div style={s.derecha}>
            <input
              type="text"
              style={s.input}
              value={gestion}
              onChange={(e) => setGestion(e.target.value)}
            />
            <div style={s.caja}>{caja}</div>
            <button style={s.salir} onClick={salir}>Salir</button>
          </div>

        </div>
      </div>

      
      {popup && (
        <div style={s.overlay} onClick={(e) => { if (e.target === e.currentTarget) setPopup(false); }}>
          <div style={s.ventanaPopup}>
            <div style={s.barraPopup}>
              <span>Microsoft Visual FoxPro</span>
              <span style={s.cerrar} onClick={() => setPopup(false)}>X</span>
            </div>
            <div style={s.contenidoPopup}>
              <p style={{ marginBottom: 16 }}>¿Es usted el único usuario del sistema?</p>
              <button style={s.si} onClick={migrarSi}>Sí</button>
              <button style={s.no} onClick={migrarNo}>No</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
