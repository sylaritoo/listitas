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