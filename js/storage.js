// CARGA DE TAREAS ===================================================================================
export function cargarTareas() {
    const tareasGuardadas = JSON.parse(localStorage.getItem('tareas'));

    if (tareasGuardadas === null) {
        return [];
    }

    return tareasGuardadas;
}

// GUARDADO DE TAREAS =================================================================================
export function guardarTareas(tareas) {
    localStorage.setItem('tareas', JSON.stringify(tareas));
}

// CARGA DE LISTAS ===================================================================================
export function cargarListas() {
    const listasGuardadas = JSON.parse(localStorage.getItem('listas'));

    if (listasGuardadas === null) {
        return [];
    }

    return listasGuardadas;
}

// GUARDADO DE LISTAS ===============================================================================
export function guardarListas(listas) {
    localStorage.setItem('listas', JSON.stringify(listas));
}