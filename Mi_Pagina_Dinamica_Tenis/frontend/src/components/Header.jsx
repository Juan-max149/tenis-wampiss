
export default function Header() {
  return (
    <header className="encabezado">

      <a href="#inicio" className="logo-wampiss">
        TENIS <span>WAMPISS</span>
      </a>

      <nav className="menu-navegacion">

        <a href="#inicio">Inicio</a>
        <a href="#sobre-nosotros">Sobre nosotros</a>
        <a href="#mision-vision">Misión y visión</a>
        <a href="#servicios">Servicios</a>
        <a href="#clientes">Clientes</a>
        <a href="#galeria">Galería</a>
        <a href="#testimonios">Testimonios</a>
        <a href="#contacto">Contacto</a>
        <a href="#redes">Redes</a>
        <a href="#aviso-legal">Aviso legal</a>

        <details className="menu-desplegable">
          <summary>Administración</summary>

          <div className="submenu-administracion">
            <a href="#fabricantes">Fabricantes</a>
            <a href="#articulos">Artículos</a>
          </div>
        </details>

      </nav>

    </header>
  );
}
