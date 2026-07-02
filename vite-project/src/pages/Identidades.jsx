import { useState } from "react";

const BASE_URL = "https://team-404-grupo-4-del-integrante-jhamel.onrender.com/api/organismos-fin";

const s = {
  body: { fontFamily: "Arial, sans-serif", background: "white", margin: 0 },
  windowContainer: { width: 750, margin: "50px auto", background: "#e6eef5", border: "2px solid #5b7fa6", boxShadow: "0 0 10px rgba(0,0,0,0.2)" },
  windowHeader: { background: "black", color: "white", padding: 8, fontSize: 14, fontWeight: "bold" },
  mainHeader: { background: "linear-gradient(#4f81bd, #2e5c8a)", color: "white", textAlign: "center", padding: 15, fontSize: 20, fontWeight: "bold" },
  formBox: { padding: 30 },
  formGroup: { display: "flex", alignItems: "center", marginBottom: 20 },
  label: { width: 130, fontWeight: "bold", color: "#000" },
  input: { flex: 1, padding: 8, border: "1px solid #555", background: "#f8fbff", fontSize: 14 },
  inputId: { width: 80, padding: 8, border: "1px solid #555", background: "#eee", cursor: "not-allowed", color: "#555", fontSize: 14 },
  select: { flex: 1, padding: 8, border: "1px solid #555", background: "#f8fbff", fontSize: 14 },
  buttons: { textAlign: "center", marginTop: 25, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 8 },
  btn: { padding: "8px 25px", border: "none", cursor: "pointer", color: "white", fontWeight: "bold", background: "linear-gradient(#0f4c75, #3282b8)" },
  btnDanger: { padding: "8px 25px", border: "none", cursor: "pointer", color: "white", fontWeight: "bold", background: "linear-gradient(#8b0000, #c0392b)" },
  btnSecondary: { padding: "8px 25px", border: "none", cursor: "pointer", color: "white", fontWeight: "bold", background: "linear-gradient(#555, #888)" },
};

const ORGANISMOS = [
  { value: 6,  label: "0006 Vicepresidencia del Estado Plurinacional" },
  { value: 10, label: "0010 Ministerio de Relaciones Exteriores" },
  { value: 15, label: "0015 Ministerio de Gobierno" },
  { value: 16, label: "0016 Ministerio de Educación" },
  { value: 20, label: "0020 Ministerio de Defensa" },
  { value: 25, label: "0025 Ministerio de la Presidencia" },
  { value: 30, label: "0030 Ministerio de Justicia" },
];

export default function Identidades() {
  const [entidadId, setEntidadId] = useState(0);
  const [gestion, setGestion] = useState("");
  const [codigoOrganismo, setCodigoOrganismo] = useState(6);
  const [sigla, setSigla] = useState("");
  const [institucion, setInstitucion] = useState("");
  const [mensaje, setMensaje] = useState({ texto: "", tipo: "" });

  function mostrarMensaje(texto, tipo = "ok") {
    setMensaje({ texto, tipo });
    setTimeout(() => setMensaje({ texto: "", tipo: "" }), 5000);
  }

  function limpiarFormulario() {
    setEntidadId(0);
    setGestion("");
    setSigla("");
    setInstitucion("");
    setCodigoOrganismo(6);
    setMensaje({ texto: "", tipo: "" });
  }

  async function getOrganismoPorId() {
    if (!entidadId || entidadId === 0) {
      mostrarMensaje("⚠ Ingrese un ID válido para buscar.", "warning");
      return;
    }
    try {
      const res = await fetch(`${BASE_URL}/${entidadId}`, {
        headers: { "Content-Type": "application/json" },
      });
      if (res.status === 404) { mostrarMensaje(`⚠ No existe un organismo con ID ${entidadId}.`, "warning"); return; }
      if (!res.ok) throw new Error(`Error ${res.status}`);
      const data = await res.json();
      setEntidadId(data.id);
      setGestion(data.gestion ?? "");
      setSigla(data.sigla ?? "");
      setInstitucion(data.descripcion ?? "");
      setCodigoOrganismo(data.codigoOrganismo ?? 6);
      mostrarMensaje(`Organismo ID ${data.id} cargado.`, "ok");
    } catch (e) {
      mostrarMensaje("Error al buscar: " + e.message, "error");
    }
  }

  async function postOrganismo() {
    if (!gestion) { mostrarMensaje("⚠ Ingrese la Gestión.", "warning"); return; }
    if (!institucion) { mostrarMensaje("⚠ Ingrese la Institución / Descripción.", "warning"); return; }
    if (!sigla) { mostrarMensaje("⚠ Ingrese la Sigla.", "warning"); return; }

    const body = { gestion: parseInt(gestion) || 0, codigoOrganismo: parseInt(codigoOrganismo), descripcion: institucion.trim(), sigla: sigla.trim() };

    try {
      const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) { const msg = await res.text(); throw new Error(`${res.status} — ${msg}`); }
      const creado = await res.json();
      setEntidadId(creado.id);
      mostrarMensaje(`✔ Organismo creado con ID: ${creado.id}`, "ok");
    } catch (e) {
      mostrarMensaje("✘ Error al guardar: " + e.message, "error");
    }
  }

  async function putOrganismo() {
    if (!entidadId || entidadId === 0) { mostrarMensaje("⚠ Primero busque un registro para editar.", "warning"); return; }
    const body = { id: entidadId, gestion: parseInt(gestion) || 0, codigoOrganismo: parseInt(codigoOrganismo), descripcion: institucion.trim(), sigla: sigla.trim() };
    try {
      const res = await fetch(`${BASE_URL}/${entidadId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) { const msg = await res.text(); throw new Error(`${res.status} — ${msg}`); }
      mostrarMensaje(`✔ Organismo ID ${entidadId} actualizado correctamente.`, "ok");
    } catch (e) {
      mostrarMensaje("✘ Error al actualizar: " + e.message, "error");
    }
  }

  async function deleteOrganismo() {
    if (!entidadId || entidadId === 0) { mostrarMensaje("⚠ Ingrese un ID para eliminar.", "warning"); return; }
    if (!window.confirm(`¿Está seguro de eliminar el organismo con ID ${entidadId}?`)) return;
    try {
      const res = await fetch(`${BASE_URL}/${entidadId}`, { method: "DELETE", headers: { "Content-Type": "application/json" } });
      if (res.status === 404) { mostrarMensaje(`⚠ No existe un organismo con ID ${entidadId}.`, "warning"); return; }
      if (!res.ok) throw new Error(`Error ${res.status}`);
      mostrarMensaje(`✔ Organismo ID ${entidadId} eliminado.`, "ok");
      limpiarFormulario();
    } catch (e) {
      mostrarMensaje("✘ Error al eliminar: " + e.message, "error");
    }
  }

  const msgColor = mensaje.tipo === "ok" ? { background: "#d4edda", color: "#155724", border: "1px solid #c3e6cb" }
    : mensaje.tipo === "error" ? { background: "#f8d7da", color: "#721c24", border: "1px solid #f5c6cb" }
    : mensaje.tipo === "warning" ? { background: "#fff3cd", color: "#856404", border: "1px solid #ffeeba" }
    : {};

  return (
    <div style={s.body}>
      <div style={s.windowContainer}>

        <div style={s.windowHeader}>Entidades</div>
        <div style={s.mainHeader}>INSTALACION ENTIDAD</div>

        <div style={s.formBox}>

          <div style={s.formGroup}>
            <label style={s.label}>ID:</label>
            <input
              type="number"
              style={s.inputId}
              value={entidadId}
              onChange={(e) => setEntidadId(parseInt(e.target.value) || 0)}
              placeholder="Ingrese ID"
            />
          </div>

          <div style={s.formGroup}>
            <label style={s.label}>Gestión:</label>
            <input
              type="number"
              style={s.input}
              value={gestion}
              onChange={(e) => setGestion(e.target.value)}
              placeholder="Ej: 2024"
            />
          </div>

          <div style={s.formGroup}>
            <label style={s.label}>Entidad:</label>
            <select
              style={s.select}
              value={codigoOrganismo}
              onChange={(e) => setCodigoOrganismo(e.target.value)}
            >
              {ORGANISMOS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          <div style={s.formGroup}>
            <label style={s.label}>Sigla:</label>
            <input
              type="text"
              style={s.input}
              value={sigla}
              onChange={(e) => setSigla(e.target.value)}
              placeholder="Ej: MIN-EDU"
            />
          </div>

          <div style={s.formGroup}>
            <label style={s.label}>Institución:</label>
            <input
              type="text"
              style={s.input}
              value={institucion}
              onChange={(e) => setInstitucion(e.target.value)}
              placeholder="Descripción de la entidad"
            />
          </div>

          {mensaje.texto && (
            <div style={{ marginTop: 16, padding: "8px 14px", fontSize: 13, fontWeight: "bold", textAlign: "center", ...msgColor }}>
              {mensaje.texto}
            </div>
          )}

          <div style={s.buttons}>
            <button style={s.btn} onClick={postOrganismo}>OK (Guardar)</button>
            <button style={s.btnSecondary} onClick={getOrganismoPorId}>Buscar ID</button>
            <button style={s.btnSecondary} onClick={putOrganismo}>Actualizar</button>
            <button style={s.btnDanger} onClick={deleteOrganismo}>Eliminar</button>
            <button style={s.btnSecondary} onClick={limpiarFormulario}>Salir</button>
          </div>

        </div>
      </div>
    </div>
  );
}