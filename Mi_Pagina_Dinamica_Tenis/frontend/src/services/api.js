const API_URL = 'http://localhost:3000/api';

export async function obtenerFabricantes() {
  const respuesta = await fetch(`${API_URL}/fabricantes`);

  if (!respuesta.ok) {
    throw new Error('No fue posible consultar fabricantes');
  }

  return respuesta.json();
}
