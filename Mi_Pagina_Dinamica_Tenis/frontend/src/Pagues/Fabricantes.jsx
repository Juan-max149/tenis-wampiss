
import { useEffect, useState } from 'react';

const API_URL = 'https://tenis-wampiss-api.onrender.com/api/fabricantes';

export default function Fabricantes() {
  const [fabricantes, setFabricantes] = useState([]);
  const [nombre, setNombre] = useState('');
  const [pais, setPais] = useState('');
  const [fecha, setFecha] = useState('');
  const [idEditar, setIdEditar] = useState(null);
  const [busquedaId, setBusquedaId] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    obtenerFabricantes();
  }, []);

  async function obtenerFabricantes() {
    try {
      setCargando(true);
      setError('');

      const respuesta = await fetch(API_URL);

      if (!respuesta.ok) {
        throw new Error('No se pudieron consultar los fabricantes');
      }

      const datos = await respuesta.json();
      setFabricantes(datos);
    } catch (error) {
      setError(error.message);
    } finally {
      setCargando(false);
    }
  }

  const fabricantesFiltrados = fabricantes.filter((fabricante) =>
    String(fabricante.idfabricante).includes(busquedaId.trim())
  );

  function limpiarBusqueda() {
    setBusquedaId('');
  }

  function limpiarFormulario() {
    setNombre('');
    setPais('');
    setFecha('');
    setIdEditar(null);
  }

  async function guardarFabricante(e) {
    e.preventDefault();
    setError('');
    setMensaje('');

    if (!nombre.trim() || !pais.trim()) {
      setError('El nombre y el país son obligatorios.');
      return;
    }

    const fabricante = {
      nombre: nombre.trim(),
      pais: pais.trim(),
      fecha_fundacion: fecha || null
    };

    try {
      const respuesta = await fetch(
        idEditar ? `${API_URL}/${idEditar}` : API_URL,
        {
          method: idEditar ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(fabricante)
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || datos.error || 'No se pudo guardar el fabricante');
      }

      setMensaje(
        idEditar
          ? 'Fabricante actualizado correctamente.'
          : 'Fabricante registrado correctamente.'
      );

      limpiarFormulario();
      limpiarBusqueda();
      await obtenerFabricantes();
    } catch (error) {
      setError(error.message);
    }
  }

  function editarFabricante(fabricante) {
    setNombre(fabricante.nombre);
    setPais(fabricante.pais);

    setFecha(
      fabricante.fecha_fundacion
        ? String(fabricante.fecha_fundacion).slice(0, 10)
        : ''
    );

    setIdEditar(fabricante.idfabricante);
    setMensaje('');
    setError('');
  }

  async function eliminarFabricante(id) {
    const confirmar = window.confirm(
      '¿Estás seguro de eliminar este fabricante?'
    );

    if (!confirmar) return;

    try {
      setError('');
      setMensaje('');

      const respuesta = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || datos.error || 'No se pudo eliminar el fabricante');
      }

      setMensaje('Fabricante eliminado correctamente.');
      await obtenerFabricantes();

      if (idEditar === id) {
        limpiarFormulario();
      }
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <section id="fabricantes" className="contenido">

      <span className="etiqueta">ADMINISTRACIÓN</span>

      <h1 className="titulo">Fabricantes</h1>

      <div className="panel">

        <h2>Gestión de fabricantes</h2>

        <p>
          Registra, consulta, modifica y elimina los fabricantes
          de los productos de Tenis Wampiss.
        </p>

        <h3>
          {idEditar ? 'Modificar fabricante' : 'Registrar fabricante'}
        </h3>

        <form onSubmit={guardarFabricante}>

          <div>
            <label>Nombre del fabricante:</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Wilson"
              required
            />
          </div>

          <div>
            <label>País:</label>
            <input
              type="text"
              value={pais}
              onChange={(e) => setPais(e.target.value)}
              placeholder="Ej. Estados Unidos"
              required
            />
          </div>

          <div>
            <label>Fecha de fundación:</label>
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
            />
          </div>

          <button type="submit">
            {idEditar ? 'Guardar cambios' : 'Registrar fabricante'}
          </button>

          {idEditar && (
            <button type="button" onClick={limpiarFormulario}>
              Cancelar edición
            </button>
          )}

        </form>

        {mensaje && <p>{mensaje}</p>}
        {error && <p>{error}</p>}

        <h3>Buscar fabricante por ID</h3>

        <div>
          <label>ID del fabricante:</label>

          <input
            type="number"
            min="1"
            value={busquedaId}
            onChange={(e) => setBusquedaId(e.target.value)}
            placeholder="Escribe el ID que deseas buscar"
          />

          <button type="button" onClick={limpiarBusqueda}>
            Limpiar búsqueda
          </button>
        </div>

        <h3>Fabricantes registrados</h3>

        {cargando && <p>Cargando fabricantes...</p>}

        {!cargando && (
          <div className="tabla-contenedor">

            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>País</th>
                  <th>Fecha de fundación</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {fabricantesFiltrados.map((fabricante) => (
                  <tr key={fabricante.idfabricante}>
                    <td>{fabricante.idfabricante}</td>
                    <td>{fabricante.nombre}</td>
                    <td>{fabricante.pais}</td>
                    <td>
                      {fabricante.fecha_fundacion
                        ? String(fabricante.fecha_fundacion).slice(0, 10)
                        : 'No registrada'}
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => editarFabricante(fabricante)}
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        onClick={() => eliminarFabricante(fabricante.idfabricante)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {fabricantesFiltrados.length === 0 && (
              <p>
                {fabricantes.length === 0
                  ? 'No hay fabricantes registrados.'
                  : 'No se encontró ningún fabricante con ese ID.'}
              </p>
            )}

          </div>
        )}

      </div>
    </section>
  );
}
