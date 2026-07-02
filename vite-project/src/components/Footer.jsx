const estilosFooter = {
  footer: {
    background: "#1b4f8a",
    color: "white",
    padding: "15px 20px",
    marginTop: "30px",
    textAlign: "center",
    fontSize: "13px",
    borderTop: "2px solid #2e5c8a"
  }
};

export default function Footer() {
  return (
    <footer style={estilosFooter.footer}>
      <p>© 2026 Sistema de Gestión de Activos Fijos</p>
      <p>Unidad Administrativa - Nivel Central | Proyecto Grupo 4</p>
    </footer>
  );
}