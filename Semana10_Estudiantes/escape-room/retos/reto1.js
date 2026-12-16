
export async function obtenerNombres(url) {
  const respuesta = await fetch(url);
  const datos = await respuesta.json();
  return datos.products.map((p) => p.title);
}
