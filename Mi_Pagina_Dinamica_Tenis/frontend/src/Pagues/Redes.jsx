
export default function Redes() {
  const redes = [
    {
      nombre: "TikTok",
      descripcion: "Descubre nuestros modelos y novedades.",
      icono: "♪",
      enlace: "https://www.tiktok.com/",
      clase: "tiktok",
    },
    {
      nombre: "Instagram",
      descripcion: "Conoce nuestros tenis y nuevos diseños.",
      icono: "◎",
      enlace: "https://www.instagram.com/",
      clase: "instagram",
    },
    {
      nombre: "Facebook",
      descripcion: "Entérate de nuestras publicaciones.",
      icono: "f",
      enlace: "https://www.facebook.com/",
      clase: "facebook",
    },
    {
      nombre: "YouTube",
      descripcion: "Mira contenido sobre nuestros productos.",
      icono: "▶",
      enlace: "https://www.youtube.com/",
      clase: "youtube",
    },
  ];

  return (
    <section className="redes" id="redes">
      <div className="redes-encabezado">
        <span>SÍGUENOS</span>
        <h2>Conéctate con nosotros</h2>
        <p>
          Sigue a Tenis Wampiss en nuestras redes sociales
          y descubre todas nuestras novedades.
        </p>
      </div>

      <div className="redes-contenedor">
        {redes.map((red, index) => (
          <a
            href={red.enlace}
            target="_blank"
            rel="noopener noreferrer"
            className="redes-tarjeta"
            key={index}
          >
            <div className={`redes-icono ${red.clase}`}>
              {red.icono}
            </div>

            <h3>{red.nombre}</h3>

            <p>{red.descripcion}</p>

            <span className="redes-enlace">
              Visitar red social →
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
