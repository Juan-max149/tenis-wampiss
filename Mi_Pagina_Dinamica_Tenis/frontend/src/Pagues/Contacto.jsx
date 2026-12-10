
import { useState } from "react";

export default function Contacto() {
  const [formulario, setFormulario] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    asunto: "",
    mensaje: "",
  });

  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const enviarFormulario = (e) => {
    e.preventDefault();

    const destinatario = "TU_CORREO@EJEMPLO.COM";

    const asunto = encodeURIComponent(formulario.asunto);

    const contenido = encodeURIComponent(
      `Nombre: ${formulario.nombre}
Correo: ${formulario.correo}
Teléfono: ${formulario.telefono}
Mensaje: ${formulario.mensaje}`
    );

    window.location.href =
      `mailto:${destinatario}?subject=${asunto}&body=${contenido}`;
  };

  return (
    <section className="contacto" id="contacto">

      <div className="contacto-encabezado">
        <span>ESTAMOS PARA AYUDARTE</span>
        <h2>Contáctanos</h2>
        <p>
          ¿Tienes alguna duda? En Tenis Wampiss
          estamos listos para atenderte.
        </p>
      </div>

      <div className="contacto-contenedor">

        <div className="contacto-informacion">
          <h3>¡Hablemos!</h3>

          <p>
            Queremos ayudarte a encontrar los tenis
            perfectos para tu estilo.
          </p>

          <div className="contacto-dato">
            <span>👟</span>
            <div>
              <h4>Productos</h4>
              <p>Conoce nuestros modelos de tenis.</p>
            </div>
          </div>

          <div className="contacto-dato">
            <span>✉️</span>
            <div>
              <h4>Correo electrónico</h4>
              <p>Atención a nuestros clientes.</p>
            </div>
          </div>

          <div className="contacto-dato">
            <span>⭐</span>
            <div>
              <h4>Tenis Wampiss</h4>
              <p>Calidad, estilo y comodidad.</p>
            </div>
          </div>
        </div>

        <form
          className="contacto-formulario"
          onSubmit={enviarFormulario}
        >
          <h3>Envíanos un mensaje</h3>

          <div className="contacto-campo">
            <label>Nombre completo</label>
            <input
              type="text"
              name="nombre"
              placeholder="Escribe tu nombre"
              value={formulario.nombre}
              onChange={manejarCambio}
              required
            />
          </div>

          <div className="contacto-campo">
            <label>Correo electrónico</label>
            <input
              type="email"
              name="correo"
              placeholder="ejemplo@gmail.com"
              value={formulario.correo}
              onChange={manejarCambio}
              required
            />
          </div>

          <div className="contacto-campo">
            <label>Teléfono</label>
            <input
              type="tel"
              name="telefono"
              placeholder="Tu número de teléfono"
              value={formulario.telefono}
              onChange={manejarCambio}
              required
            />
          </div>

          <div className="contacto-campo">
            <label>Asunto</label>
            <input
              type="text"
              name="asunto"
              placeholder="Motivo de tu mensaje"
              value={formulario.asunto}
              onChange={manejarCambio}
              required
            />
          </div>

          <div className="contacto-campo">
            <label>Mensaje</label>
            <textarea
              name="mensaje"
              placeholder="Escribe tu mensaje aquí..."
              value={formulario.mensaje}
              onChange={manejarCambio}
              required
            />
          </div>

          <button type="submit">
            Enviar mensaje →
          </button>
        </form>

      </div>
    </section>
  );
}
