export function cargarTareas() {
    const tareasGuardadas = JSON.parse(localStorage.getItem('tareas'));

    if (tareasGuardadas === null) {
        return [];
    }

    return tareasGuardadas;
}

export function guardarTareas(tareas) {
    localStorage.setItem('tareas', JSON.stringify(tareas));
}

// ====================================================================

export function cargarListas() {
    const listasGuardadas = JSON.parse(localStorage.getItem('listas'));

    if (listasGuardadas === null) {
        return [];
    }

    return listasGuardadas;
}

export function guardarListas(listas) {
    localStorage.setItem('listas', JSON.stringify(listas));
}