
const imagenes = [
  {
    nombre: 'Jordan',
    descripcion: 'Estilo urbano y deportivo',
    imagen: '/Imagenes/Jordan1.jpg'
  },
  {
    nombre: 'Adidas',
    descripcion: 'Diseño y comodidad',
    imagen: '/Imagenes/Adidas2.jpg'
  },
  {
    nombre: 'Nike',
    descripcion: 'Innovación deportiva',
    imagen: '/Imagenes/Nike3.jpg'
  },
  {
    nombre: 'Charly',
    descripcion: 'Estilo para cada día',
    imagen: '/Imagenes/Charly4.jpg'
  },
  {
    nombre: 'ASICS',
    descripcion: 'Rendimiento y tecnología',
    imagen: '/Imagenes/Asi5.jpg'
  },
  {
    nombre: 'New Balance',
    descripcion: 'Comodidad y estilo',
    imagen: '/Imagenes/New6.jpg'
  }
];

export default function Galeria() {
  return (
    <section id="galeria" className="contenido">

      <span className="etiqueta">NUESTROS PRODUCTOS</span>

      <h1 className="titulo">Galería de tenis</h1>

      <div className="panel">

        <h2>Marcas destacadas</h2>

        <p>
          Conoce algunos modelos de calzado deportivo
          de las marcas más reconocidas.
        </p>

        <div className="galeria-grid">

          {imagenes.map((item, index) => (
            <div className="galeria-card" key={index}>

              <img
                src={item.imagen}
                alt={item.nombre}
              />

              <div className="galeria-info">
                <h3>{item.nombre}</h3>
                <p>{item.descripcion}</p>
              </div>

            </div>
          ))}

        </div>
      </div>

    </section>
  );
}
