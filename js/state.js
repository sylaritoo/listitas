// VARIABLES DEL ESTADO ===============================================================================
export let tareas = [];
export let listas = [];
export let listaSeleccionadaId = null;

// INICIALIZACIÓN DEL ESTADO ==========================================================================

export function establecerTareas(nuevasTareas) {
    tareas = nuevasTareas;
}

export function establecerListas(nuevasListas) {
    listas = nuevasListas;
}

// ACTUALIZACIÓN DEL ESTADO ===========================================================================
export function actualizarTareas(nuevasTareas) {
    tareas = nuevasTareas;
}

export function actualizarListas(nuevasListas) {
    listas = nuevasListas;
}

// GESTIÓN DE LISTAS ==================================================================================
export function agregarLista(nuevaLista) {
    listas.push(nuevaLista);
}

// SELECCIÓN DE LISTAS ================================================================================
export function seleccionarLista(id) {
    listaSeleccionadaId = id;
}