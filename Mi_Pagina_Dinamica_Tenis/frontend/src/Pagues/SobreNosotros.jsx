
export default function SobreNosotros() {
  return (
    <section id="sobre-nosotros" className="sobre-nosotros">

      <div className="sobre-contenido">

        <span className="sobre-etiqueta">
          CONÓCENOS
        </span>

        <h2>
          SOBRE <span>NOSOTROS</span>
        </h2>

        <p>
          En Tenis Wampiss somos una tienda dedicada
          a ofrecer tenis deportivos y urbanos para
          personas que buscan comodidad, calidad y estilo.
        </p>

        <p>
          Nuestro propósito es brindar una experiencia
          de compra sencilla, ofreciendo diferentes
          modelos para acompañarte en cada ocasión.
        </p>

        <p>
          Nos apasiona la moda urbana y queremos que
          encuentres el estilo que mejor represente
          tu personalidad.
        </p>

      </div>

      <div className="sobre-video">
        <video controls muted loop playsInline>
          <source src="/Imagenes/tenis.mp4" type="video/mp4" />
          Tu navegador no puede reproducir este video.
        </video>
      </div>

    </section>
  );
}
