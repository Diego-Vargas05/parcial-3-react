import { Link } from "react-router-dom";

const estilosNavbar = {
  nav: {
    background: "#1b4f8a",
    padding: "12px 20px",
    marginBottom: "20px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.15)"
  },
  lista: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    flexWrap: "wrap",
    gap: "15px"
  },
  enlace: {
    color: "#ffffff",
    textDecoration: "none",
    padding: "8px 14px",
    borderRadius: "4px",
    fontWeight: "bold",
    fontSize: "14px",
    transition: "background 0.2s ease"
  },
  enlaceActivo: {
    background: "#4f81bd"
  }
};

export default function Navbar() {
  return (
    <nav style={estilosNavbar.nav}>
      <ul style={estilosNavbar.lista}>
        <li>
          <Link 
            to="/" 
            style={estilosNavbar.enlace}
            onMouseOver={(e) => e.target.style.background = "#4f81bd"}
            onMouseOut={(e) => e.target.style.background = "transparent"}
          >
            
          </Link>
        </li>
        <li>
          <Link 
            to="/administracion" 
            style={estilosNavbar.enlace}
            onMouseOver={(e) => e.target.style.background = "#4f81bd"}
            onMouseOut={(e) => e.target.style.background = "transparent"}
          >
            
          </Link>
        </li>
        <li>
          <Link 
            to="/administracion-unidad" 
            style={estilosNavbar.enlace}
            onMouseOver={(e) => e.target.style.background = "#4f81bd"}
            onMouseOut={(e) => e.target.style.background = "transparent"}
          >
           
          </Link>
        </li>
        <li>
          <Link 
            to="/admin-recursos" 
            style={estilosNavbar.enlace}
            onMouseOver={(e) => e.target.style.background = "#4f81bd"}
            onMouseOut={(e) => e.target.style.background = "transparent"}
          >
            
          </Link>
        </li>
        <li>
          <Link 
            to="/identidades" 
            style={estilosNavbar.enlace}
            onMouseOver={(e) => e.target.style.background = "#4f81bd"}
            onMouseOut={(e) => e.target.style.background = "transparent"}
          >
           
          </Link>
        </li>
        <li>
          <Link 
            to="/oficina" 
            style={estilosNavbar.enlace}
            onMouseOver={(e) => e.target.style.background = "#4f81bd"}
            onMouseOut={(e) => e.target.style.background = "transparent"}
          >
            
          </Link>
        </li>
        <li>
          <Link 
            to="/transferencia" 
            style={estilosNavbar.enlace}
            onMouseOver={(e) => e.target.style.background = "#4f81bd"}
            onMouseOut={(e) => e.target.style.background = "transparent"}
          >
            
          </Link>
        </li>
        <li>
          <Link 
            to="/unidad-administrativa" 
            style={estilosNavbar.enlace}
            onMouseOver={(e) => e.target.style.background = "#4f81bd"}
            onMouseOut={(e) => e.target.style.background = "transparent"}
          >
            
          </Link>
        </li>
      </ul>
    </nav>
  );
}