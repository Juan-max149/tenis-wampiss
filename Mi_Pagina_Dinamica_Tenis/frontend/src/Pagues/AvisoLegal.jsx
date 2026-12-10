
export default function AvisoLegal() {
  return (
    <section className="aviso-legal" id="aviso-legal">

      <span className="aviso-etiqueta">
        INFORMACIÓN
      </span>

      <h2>Aviso legal</h2>

      <div className="aviso-contenido">
        <p>
          La información presentada en Tenis Wampiss
          tiene fines informativos y comerciales.
          Nuestra página permite conocer diferentes
          modelos, diseños y características de tenis.
        </p>

        <p>
          Los precios, imágenes y descripciones
          publicados pueden estar sujetos a cambios.
          Se recomienda verificar la información
          antes de realizar cualquier compra.
        </p>

        <p>
          Tenis Wampiss busca ofrecer una experiencia
          sencilla y organizada para que los visitantes
          puedan conocer nuestros productos.
        </p>

        <p className="aviso-derechos">
          © 2026 Tenis Wampiss. Todos los derechos reservados.
        </p>
      </div>

      <div className="aviso-mapa">
        <h3>Encuéntranos</h3>

        <p>
          San Felipe del Progreso, Estado de México.
        </p>

        <iframe
          src="https://maps.google.com/maps?q=San%20Felipe%20del%20Progreso%2C%20Estado%20de%20Mexico&t=&z=14&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="350"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          title="Mapa de San Felipe del Progreso"
        ></iframe>
      </div>

    </section>
  );
}
