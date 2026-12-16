
export async function cargarSeguro(tarea) {
  try {
    const datos = await tarea();
    return { ok: true, datos };
  } catch (error) {
    return {
      ok: false,
      mensaje: error instanceof Error ? error.message : String(error),
    };
  }
}
