export let tareas = [];
export let listas = [];

export function establecerTareas(nuevasTareas) {
    tareas = nuevasTareas;
}

export function actualizarTareas(nuevasTareas) {
    tareas = nuevasTareas;
}

// ==============================================================

export function establecerListas(nuevasListas) {
    listas = nuevasListas;
}

export function actualizarListas(nuevasListas) {
    listas = nuevasListas;
}

export function agregarLista(nuevaLista) {
    listas.push(nuevaLista);
}