
export default function Clientes() {
  return (
    <section id="clientes" className="clientes">

      <div className="clientes-encabezado">

        <span className="clientes-etiqueta">
          NUESTRA COMUNIDAD
        </span>

        <h2>
          NUESTROS <span>CLIENTES</span>
        </h2>

        <p>
          En Tenis Wampiss buscamos ofrecer una
          experiencia que se adapte a los gustos
          y necesidades de cada persona.
        </p>

      </div>

      <div className="clientes-contenedor">

        <div className="cliente-tarjeta">
          <span className="cliente-numero">01</span>
          <h3>Amantes del deporte</h3>
          <p>
            Personas que buscan comodidad y
            rendimiento en sus actividades deportivas.
          </p>
        </div>

        <div className="cliente-tarjeta">
          <span className="cliente-numero">02</span>
          <h3>Estilo urbano</h3>
          <p>
            Personas interesadas en tenis modernos
            que complementen su estilo cotidiano.
          </p>
        </div>

        <div className="cliente-tarjeta">
          <span className="cliente-numero">03</span>
          <h3>Amantes de la moda</h3>
          <p>
            Clientes que disfrutan conocer nuevos
            modelos, diseños y tendencias.
          </p>
        </div>

      </div>

    </section>
  );
}
