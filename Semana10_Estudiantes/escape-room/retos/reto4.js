export async function conIndicador(tarea, ui) {
  ui.cargando = true;
  try {
    return await tarea();
  } finally {
    ui.cargando = false;
  }
}
