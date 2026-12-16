

export async function obtenerProducto(url) {
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status}`);
  }
  const datos = await respuesta.json();
  return datos;
}
