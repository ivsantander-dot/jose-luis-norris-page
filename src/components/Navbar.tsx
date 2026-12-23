
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';

import logoColegio from '../assets/logo-colegio.webp';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const closeMenus = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  return (
    <nav className="navbar-school">
      <div className="navbar-container">

        {/* LOGOTIPO Y NOMBRE */}
        <Link
          to="/"
          className="navbar-brand"
          onClick={closeMenus}
        >
          <img
            src={logoColegio}
            alt="Logo Colegio José Luis Norris"
            className="navbar-logo"
          />

          <div className="navbar-title">
            <span>COLEGIO</span>
            <strong>JOSÉ LUIS NORRIS</strong>
          </div>
        </Link>

        {/* BOTÓN RESPONSIVE */}
        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        {/* ENLACES DE NAVEGACIÓN */}
        <div className={`navbar-links ${menuOpen ? 'active' : ''}`}>

          <Link to="/" onClick={closeMenus}>
            Inicio
          </Link>

          <Link to="/noticias" onClick={closeMenus}>
            Noticias
          </Link>

          {/* MENÚ DESPLEGABLE */}
          <div
            className="navbar-dropdown"
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') {
                setDropdownOpen(true);
              }
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse') {
                setDropdownOpen(false);
              }
            }}
          >
            <button
              type="button"
              className="dropdown-trigger"
              onClick={(event) => {
                if (event.detail > 0 && window.matchMedia(
                  '(hover: hover) and (pointer: fine)'
                ).matches) {
                  setDropdownOpen(true);
                } else {
                  setDropdownOpen(!dropdownOpen);
                }
              }}
              aria-expanded={dropdownOpen}
              aria-controls="school-dropdown"
            >
              Nuestro colegio
              <ChevronDown size={16} />
            </button>

            <div
              id="school-dropdown"
              className={`school-dropdown-menu ${dropdownOpen ? 'is-open' : ''}`}
            >
              <Link to="/mision-vision" onClick={closeMenus}>
                Misión y Visión
              </Link>

              <Link to="/infraestructura" onClick={closeMenus}>
                Infraestructura
              </Link>

              <Link to="/sellos-educativos" onClick={closeMenus}>
                Sellos educativos
              </Link>
            </div>
          </div>

          {/* REGLAMENTO */}
          <Link to="/reglamento" onClick={closeMenus}>
            Reglamento de convivencia escolar
          </Link>

          {/* CONTACTO */}
          <Link to="/contacto" onClick={closeMenus}>
            Contacto
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
