
export default function Inicio() {
  return (
    <section id="inicio" className="inicio">

      <img
        src="/Imagenes/nike1.jpg"
        alt="Tenis Nike"
        className="inicio-fondo"
      />

      <div className="inicio-capa"></div>

      <div className="inicio-contenido">

        <span className="inicio-etiqueta">
          BIENVENIDO A TENIS WAMPISS
        </span>

        <h1>
          ENCUENTRA TU
          <span> ESTILO IDEAL</span>
        </h1>

        <p>
          Descubre nuestra colección de tenis,
          encuentra tus modelos favoritos y disfruta
          de diseños modernos para cada ocasión.
          ¡Camina con estilo!
        </p>

      </div>

    </section>
  );
}
