export async function pedirConLimite(url, ms) {
  const controller = new AbortController();
  const temporizador = setTimeout(() => controller.abort(), ms);
  try {
    const respuesta = await fetch(url, { signal: controller.signal });
    return await respuesta.json();
  } finally {
    clearTimeout(temporizador);
  }
}
