import { Link } from "react-router-dom";


const estilos = {
  global: {
    margin: 0,
    padding: 0,
    boxSizing: "border-box"
  },
  body: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "white"
  },
  principal: {
    width: "1100px",
    margin: "20px auto",
    border: "2px solid #5b7fa6",
    backgroundColor: "#e6eef5",
    boxShadow: "0 0 10px rgba(0,0,0,0.2)"
  },
  header: {
    background: "linear-gradient(#4f81bd, #2e5c8a)",
    color: "white",
    padding: "15px"
  },
  tituloSuperior: {
    textAlign: "center",
    marginBottom: "15px",
    fontSize: "22px",
    color: "white"
  },
  nav: {
    display: "flex",
    alignItems: "center",
    gap: "20px"
  },
  bandera: {
    width: "120px",
    height: "70px",
    border: "2px solid white",
    objectFit: "contain"
  },
  tituloPrincipal: {
    fontSize: "35px",
    margin: 0,
    color: "white"
  },
  subtitulo: {
    fontSize: "16px",
    textTransform: "uppercase",
    margin: 0,
    color: "white"
  },
  contenido: {
    display: "flex",
    padding: "20px",
    gap: "20px"
  },
  menuLateral: {
    width: "35%",
    backgroundColor: "white",
    border: "2px solid #5b7fa6",
    padding: "15px"
  },
  tituloMenu: {
    color: "rgb(18, 31, 214)",
    textAlign: "center",
    padding: "10px",
    marginBottom: "15px",
    fontSize: "18px"
  },
  botonMenu: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    border: "none",
    background: "linear-gradient(#0f4c75, #3282b8)",
    color: "white",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
    textAlign: "center",
    textDecoration: "none",
    display: "block"
  },
  zonaContenido: {
    width: "65%",
    backgroundColor: "white",
    border: "2px solid #5b7fa6",
    padding: "20px"
  },
  filaDato: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "10px"
  },
  textoDato: {
    color: "#2e5c8a",
    margin: 0
  },

  cuadroImagen: {
    width: "100%",
    height: "350px",
    border: "2px solid #5b7fa6",
    overflow: "hidden",   
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  
  imagenCentral: {
    width: "100%",
    height: "100%",
    objectFit: "cover"   
  }
};

export default function Home() {
  return (
    <div style={estilos.global}>
      <div style={estilos.body}>
        <div style={estilos.principal}>

          
          <div style={estilos.header}>
            <h3 style={estilos.tituloSuperior}>SISTEMA DE ACTIVOS FIJOS</h3>
            <div style={estilos.nav}>
              <img 
                src="/bandera.jpg"
                alt="Bandera"
                style={estilos.bandera}
              />
              <div>
                <h1 style={estilos.tituloPrincipal}>VS.I.A.F</h1>
                <p style={estilos.subtitulo}>SISTEMA DE ACTIVOS FIJOS</p>
              </div>
            </div>
          </div>

          
          <div style={estilos.contenido}>
            <div style={estilos.menuLateral}>
              <h3 style={estilos.tituloMenu}>MENU PRINCIPAL</h3>
              <Link to="/transferencia" style={estilos.botonMenu}>Transferencia</Link>
              <Link to="/grupos" style={estilos.botonMenu}>Grupos y Auxiliares</Link>
              <Link to="/oficina" style={estilos.botonMenu}>Oficinas</Link>
              <Link to="/admin-recursos" style={estilos.botonMenu}>Administración De Recursos</Link>
              <Link to="/administracion" style={estilos.botonMenu}>Administración</Link>
              <Link to="/identidades" style={estilos.botonMenu}>Entidades</Link>
              <Link to="/Administracion-Unidad" style={estilos.botonMenu}>Administracion Unidad</Link>
              <Link to="/unidad-administrativa" style={estilos.botonMenu}>Unidad Administrativa</Link>
            </div>

            <div style={estilos.zonaContenido}>
              <div style={estilos.filaDato}>
                <h3 style={estilos.textoDato}>Entidad: 0</h3>
              </div>
              <div style={estilos.filaDato}>
                <h3 style={estilos.textoDato}>Unidad:</h3>
              </div>

              <div style={estilos.cuadroImagen}>
                <img
                  src="/bugsitos.jpeg"
                  alt="Los Bosquitos"
                  style={estilos.imagenCentral}
                />
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}