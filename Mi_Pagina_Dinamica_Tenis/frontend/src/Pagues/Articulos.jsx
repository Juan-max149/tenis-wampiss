
import { useEffect, useState } from 'react';

const API_URL = 'https://tenis-wampiss-api.onrender.com/api';

export default function Articulos() {
  const [articulos, setArticulos] = useState([]);
  const [fabricantes, setFabricantes] = useState([]);

  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [idfabricante, setIdfabricante] = useState('');

  const [idEditar, setIdEditar] = useState(null);
  const [busquedaId, setBusquedaId] = useState('');

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    cargarDatos();
  }, []);

  async function cargarDatos() {
    try {
      setCargando(true);
      setError('');

      const [respuestaArticulos, respuestaFabricantes] =
        await Promise.all([
          fetch(`${API_URL}/articulos`),
          fetch(`${API_URL}/fabricantes`)
        ]);

      if (!respuestaArticulos.ok || !respuestaFabricantes.ok) {
        throw new Error('No se pudieron cargar los datos');
      }

      const datosArticulos = await respuestaArticulos.json();
      const datosFabricantes = await respuestaFabricantes.json();

      setArticulos(datosArticulos);
      setFabricantes(datosFabricantes);
    } catch (error) {
      setError(error.message);
    } finally {
      setCargando(false);
    }
  }

  // BUSCAR ARTICULO POR ID
  const articulosFiltrados = articulos.filter((articulo) =>
    String(articulo.idarticulo).includes(busquedaId.trim())
  );

  function limpiarBusqueda() {
    setBusquedaId('');
  }

  function limpiarFormulario() {
    setNombre('');
    setPrecio('');
    setIdfabricante('');
    setIdEditar(null);
  }

  async function guardarArticulo(e) {
    e.preventDefault();
    setError('');
    setMensaje('');

    if (!nombre.trim() || precio === '' || !idfabricante) {
      setError('Completa todos los campos.');
      return;
    }

    if (Number(precio) <= 0 || !Number.isFinite(Number(precio))) {
      setError('Ingresa un precio válido.');
      return;
    }

    const articulo = {
      nombre: nombre.trim(),
      precio: Number(precio),
      idfabricante: Number(idfabricante)
    };

    try {
      const respuesta = await fetch(
        idEditar
          ? `${API_URL}/articulos/${idEditar}`
          : `${API_URL}/articulos`,
        {
          method: idEditar ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(articulo)
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.mensaje || datos.error || 'No se pudo guardar el artículo'
        );
      }

      setMensaje(
        idEditar
          ? 'Artículo actualizado correctamente.'
          : 'Artículo registrado correctamente.'
      );

      limpiarFormulario();
      limpiarBusqueda();
      await cargarDatos();
    } catch (error) {
      setError(error.message);
    }
  }

  function editarArticulo(articulo) {
    setNombre(articulo.nombre);
    setPrecio(articulo.precio);
    setIdfabricante(String(articulo.idfabricante));
    setIdEditar(articulo.idarticulo);
    setMensaje('');
    setError('');
  }

  async function eliminarArticulo(id) {
    const confirmar = window.confirm(
      '¿Estás seguro de eliminar este artículo?'
    );

    if (!confirmar) return;

    try {
      setError('');
      setMensaje('');

      const respuesta = await fetch(
        `${API_URL}/articulos/${id}`,
        { method: 'DELETE' }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.mensaje || datos.error || 'No se pudo eliminar el artículo'
        );
      }

      setMensaje('Artículo eliminado correctamente.');
      await cargarDatos();

      if (idEditar === id) {
        limpiarFormulario();
      }
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <section id="articulos" className="contenido">

      <span className="etiqueta">ADMINISTRACIÓN</span>

      <h1 className="titulo">Artículos</h1>

      <div className="panel">

        <h2>Gestión de artículos</h2>

        <p>
          Registra, consulta, modifica y elimina los artículos
          de Tenis Wampiss, relacionándolos con sus fabricantes.
        </p>

        <h3>
          {idEditar ? 'Modificar artículo' : 'Registrar artículo'}
        </h3>

        <form onSubmit={guardarArticulo}>

          <div>
            <label>Nombre del artículo:</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Raqueta de tenis"
              required
            />
          </div>

          <div>
            <label>Precio:</label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              placeholder="Ej. 1500"
              required
            />
          </div>

          <div>
            <label>Fabricante:</label>
            <select
              value={idfabricante}
              onChange={(e) => setIdfabricante(e.target.value)}
              required
            >
              <option value="">Selecciona un fabricante</option>

              {fabricantes.map((fabricante) => (
                <option
                  key={fabricante.idfabricante}
                  value={fabricante.idfabricante}
                >
                  {fabricante.nombre}
                </option>
              ))}
            </select>
          </div>

          <button type="submit">
            {idEditar ? 'Guardar cambios' : 'Registrar artículo'}
          </button>

          {idEditar && (
            <button type="button" onClick={limpiarFormulario}>
              Cancelar edición
            </button>
          )}

        </form>

        {mensaje && <p>{mensaje}</p>}
        {error && <p>{error}</p>}

        <h3>Buscar artículo por ID</h3>

        <div>
          <label>ID del artículo:</label>

          <input
            type="number"
            min="1"
            value={busquedaId}
            onChange={(e) => setBusquedaId(e.target.value)}
            placeholder="Escribe el ID que deseas buscar"
          />

          <button
            type="button"
            onClick={limpiarBusqueda}
          >
            Limpiar búsqueda
          </button>
        </div>

        <h3>Artículos registrados</h3>

        {cargando && <p>Cargando artículos...</p>}

        {!cargando && (
          <div className="tabla-contenedor">

            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Precio</th>
                  <th>Fabricante</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {articulosFiltrados.map((articulo) => (
                  <tr key={articulo.idarticulo}>
                    <td>{articulo.idarticulo}</td>
                    <td>{articulo.nombre}</td>
                    <td>
                      ${Number(articulo.precio).toFixed(2)}
                    </td>
                    <td>{articulo.fabricante}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => editarArticulo(articulo)}
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          eliminarArticulo(articulo.idarticulo)
                        }
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {articulosFiltrados.length === 0 && (
              <p>
                {articulos.length === 0
                  ? 'No hay artículos registrados.'
                  : 'No se encontró ningún artículo con ese ID.'}
              </p>
            )}

          </div>
        )}

      </div>
    </section>
  );
}
