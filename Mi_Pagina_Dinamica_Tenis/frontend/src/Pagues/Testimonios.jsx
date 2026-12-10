
export default function Testimonios() {
  const opiniones = [
    {
      nombre: "Carlos Hernández",
      inicial: "C",
      comentario:
        "Me encantaron mis tenis. Tienen excelentes diseños y la página es muy fácil de utilizar.",
      estrellas: 5,
    },
    {
      nombre: "Mariana López",
      inicial: "M",
      comentario:
        "Encontré el modelo que estaba buscando. Me gusta mucho la variedad de tenis que ofrecen.",
      estrellas: 5,
    },
    {
      nombre: "Daniel Martínez",
      inicial: "D",
      comentario:
        "Una tienda muy buena, con modelos modernos y opciones para diferentes gustos.",
      estrellas: 5,
    },
  ];

  return (
    <section className="testimonios" id="testimonios">
      <span className="testimonios-etiqueta">
        EXPERIENCIAS
      </span>

      <h2>Lo que dicen nuestros clientes</h2>

      <p className="testimonios-descripcion">
        Conoce las opiniones de nuestros clientes
        sobre Tenis Wampiss.
      </p>

      <div className="testimonios-contenedor">
        {opiniones.map((opinion, index) => (
          <div className="testimonio-card" key={index}>
            <div className="testimonio-inicial">
              {opinion.inicial}
            </div>

            <h3>{opinion.nombre}</h3>

            <div className="testimonio-estrellas">
              {"★".repeat(opinion.estrellas)}
            </div>

            <p>{opinion.comentario}</p>

            <span className="testimonio-verificado">
              ✓ Opinión de ejemplo
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
