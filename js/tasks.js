// IMPORTACIONES ======================================================================================
import { tareas, actualizarTareas, listaSeleccionadaId } from './state.js';
import { guardarTareas } from './storage.js';

// VARIABLES ============================================================================================
const listaTareas = document.getElementById('lista');
const seleccionPrioridad = document.getElementById('prioridad');
const creacionTareas = document.getElementById('creacionDeTareas');
let tareaArrastrada = null;
let temporizadorArrastre = null;
let movimientos = 0;

// FUNCION MOSTRAR TAREA ==========================================================================================
export function mostrarTarea(tarea) {

    const tareasRecordadas = document.createElement('li');
    const botonEliminar = document.createElement('button');
    const botonOpciones = document.createElement('button');
    const menuOpciones = document.createElement('div');
    const botonEditar = document.createElement('button');
    const textoTarea = document.createElement('span');
    const botonPrioridad = document.createElement('button');
    const menuPrioridades = document.createElement('div');
    const botonPrioridadNula = document.createElement('button');
    const botonPrioridadAlta = document.createElement('button');
    const botonPrioridadMedia = document.createElement('button');
    const botonPrioridadBaja = document.createElement('button');

    if (tarea.prioridad) {
        textoTarea.classList.add(tarea.prioridad);
    }

    botonPrioridadNula.textContent = 'Sin prioridad';
    botonPrioridadAlta.textContent = 'Alta';
    botonPrioridadMedia.textContent = 'Media';
    botonPrioridadBaja.textContent = 'Baja';
    botonPrioridad.textContent = 'Cambiar Prioridad';
    menuOpciones.classList.add('oculto');
    menuPrioridades.classList.add('oculto');
    botonOpciones.textContent = '⁝'
    botonEliminar.textContent = 'Eliminar';
    botonEditar.textContent = 'Editar';
    textoTarea.textContent = tarea.texto;
    tareasRecordadas.dataset.id = tarea.id;

    if (tarea.completada === true) {
        tareasRecordadas.classList.add('completada')
    }

    botonEliminar.addEventListener('click', eliminarTarea);
    tareasRecordadas.addEventListener('click', completarTarea);
    botonOpciones.addEventListener('click', function (event) {
        event.stopPropagation();
        menuOpciones.classList.toggle('oculto');
    });

    botonEditar.addEventListener('click', function (event) {
        event.stopPropagation();
        botonEditar.disabled = true;
        const inputEditar = document.createElement('input');
        inputEditar.value = tarea.texto;
        inputEditar.addEventListener('click', function (event) {
            event.stopPropagation();
        });
        textoTarea.replaceWith(inputEditar)

        const botonGuardar = document.createElement('button');
        botonGuardar.textContent = 'Guardar';
        tareasRecordadas.appendChild(botonGuardar);
        botonGuardar.addEventListener('click', function (event) {
            event.stopPropagation();
            if (inputEditar.value.trim() === '') {
                return;
            }
            tarea.texto = inputEditar.value.trim();
            guardarTareas(tareas);
            textoTarea.textContent = tarea.texto;
            inputEditar.replaceWith(textoTarea);
            botonGuardar.remove();
            botonEditar.disabled = false;
        });
    });

    tareasRecordadas.addEventListener('pointerdown', function (event) {
        event.stopPropagation();
        temporizadorArrastre = setTimeout(function () {
            tareaArrastrada = tareasRecordadas;
            tareaArrastrada.classList.add('arrastrando');
        }, 500);
    });

    botonPrioridad.addEventListener('click', function (event) {
        event.stopPropagation();
        menuPrioridades.classList.toggle('oculto');
    });
    botonPrioridadNula.addEventListener('click', function (event) {
        event.stopPropagation();
        tarea.prioridad = null;
        textoTarea.classList.remove('alta', 'media', 'baja');
        guardarTareas(tareas);
        menuPrioridades.classList.add('oculto');
        menuOpciones.classList.add('oculto');
    });
    botonPrioridadAlta.addEventListener('click', function (event) {
        event.stopPropagation();
        tarea.prioridad = 'alta';
        textoTarea.classList.remove('media', 'baja');
        textoTarea.classList.add('alta');
        guardarTareas(tareas);
        menuPrioridades.classList.add('oculto');
        menuOpciones.classList.add('oculto');
    });
    botonPrioridadMedia.addEventListener('click', function (event) {
        event.stopPropagation();
        tarea.prioridad = 'media';
        textoTarea.classList.remove('alta', 'baja');
        textoTarea.classList.add('media');
        guardarTareas(tareas);
        menuPrioridades.classList.add('oculto');
        menuOpciones.classList.add('oculto');
    });
    botonPrioridadBaja.addEventListener('click', function (event) {
        event.stopPropagation();
        tarea.prioridad = 'baja';
        textoTarea.classList.remove('alta', 'media');
        textoTarea.classList.add('baja');
        guardarTareas(tareas);
        menuPrioridades.classList.add('oculto');
        menuOpciones.classList.add('oculto');
    });

    tareasRecordadas.appendChild(textoTarea);
    menuOpciones.appendChild(botonEditar);
    menuOpciones.appendChild(botonEliminar);
    menuOpciones.appendChild(botonPrioridad);
    tareasRecordadas.appendChild(botonOpciones);
    tareasRecordadas.appendChild(menuOpciones)
    listaTareas.appendChild(tareasRecordadas);
    menuOpciones.appendChild(menuPrioridades);
    menuPrioridades.appendChild(botonPrioridadNula);
    menuPrioridades.appendChild(botonPrioridadAlta);
    menuPrioridades.appendChild(botonPrioridadMedia);
    menuPrioridades.appendChild(botonPrioridadBaja);
}

// ARRASTRAR Y REORDENAR TAREAS ==========================================================================================
document.addEventListener('pointermove', function (event) {
    console.log('pointermove funciona');
    if (tareaArrastrada === null) {
        clearTimeout(temporizadorArrastre);
        return;
    }
    let posicionEncontrada = false
    for (const tarea of listaTareas.children) {
        if (tarea === tareaArrastrada) {
            continue;
        }
        const rectangulo = tarea.getBoundingClientRect()
        const mitad = (rectangulo.top + rectangulo.bottom) / 2;

        if (event.clientY < mitad) {
            listaTareas.insertBefore(tareaArrastrada, tarea);
            posicionEncontrada = true;
            break;
        }
    }
    if (posicionEncontrada === false) {
        listaTareas.appendChild(tareaArrastrada);
    }
});

document.addEventListener('pointerup', function (event) {
    clearTimeout(temporizadorArrastre);
    if (tareaArrastrada === null) {
        return;
    }
    tareaArrastrada.classList.remove('arrastrando');
    const ordenIds = Array.from(listaTareas.children).map(function (tarea) {
        return Number(tarea.dataset.id);
    });

    const tareasOrdenadas = ordenIds.map(function (id) {
        return tareas.find(function (tarea) {
            return tarea.id === id;
        });
    });

    let indiceTareaOrdenada = 0

    const tareasReordenadas = tareas.map(function (tarea) {
        if (tarea.listaId === listaSeleccionadaId) {
            tareasOrdenadas[indiceTareaOrdenada]
            indiceTareaOrdenada += 1
            return tareasOrdenadas[indiceTareaOrdenada - 1]
        } else {
            return tarea
        }
    });

    actualizarTareas(tareasReordenadas);
    guardarTareas(tareasReordenadas);
    tareaArrastrada = null;
});

// FUNCION COMPLETAR TAREA ==========================================================================================
function completarTarea(event) {
    event.currentTarget.classList.toggle('completada');

    const idTarea = Number(event.currentTarget.dataset.id);

    const tareaEncontrada = tareas.find(function (tarea) {
        return tarea.id === idTarea;
    });

    tareaEncontrada.completada = !tareaEncontrada.completada;
    guardarTareas(tareas);
}

// FUNCION ELIMINAR TAREA ==========================================================================================
function eliminarTarea(event) {
    event.stopPropagation();

    const idTarea = Number(event.currentTarget.closest('li').dataset.id);
    const tareasActualizadas = tareas.filter(function (tarea) {
        return tarea.id !== idTarea;
    });

    actualizarTareas(tareasActualizadas);
    guardarTareas(tareasActualizadas);

    event.currentTarget.closest('li').remove();
}

// FUNCION LIMPIAR TAREAS ==========================================================================================
export function limpiarTareas() {
    listaTareas.innerHTML = '';
}

// FUNCION AGREGAR TAREA ==========================================================================================
export function agregarTarea(inputTarea) {
    if (inputTarea.value.trim() === '') {
        return;
    }

    if (listaSeleccionadaId === null) {
        return;
    }

    let prioridadSeleccionada = seleccionPrioridad.value;
    if (prioridadSeleccionada === "") {
        prioridadSeleccionada = null;
    }

    const nuevaTarea = {
        id: Date.now(),
        texto: inputTarea.value.trim(),
        completada: false,
        listaId: listaSeleccionadaId,
        prioridad: prioridadSeleccionada
    };

    mostrarTarea(nuevaTarea);
    tareas.push(nuevaTarea);
    guardarTareas(tareas);
    inputTarea.value = '';
    seleccionPrioridad.classList.add('oculto');
    seleccionPrioridad.value = '';
}

// FUNCION MOSTRAR TAREAS DE LISTA ==========================================================================================
export function mostrarTareasDeLista(idLista) {
    listaTareas.innerHTML = '';

    const tareasDeLaLista = tareas.filter(function (tarea) {
        return tarea.listaId === idLista;
    });

    tareasDeLaLista.forEach(function (tarea) {
        mostrarTarea(tarea)
    });
}