import { tareas, actualizarTareas, listaSeleccionadaId } from './state.js';
import { guardarTareas } from './storage.js';

const listaTareas = document.getElementById('lista');
let tareaArrastrada = null;
let temporizadorArrastre = null;
let movimientos = 0;

export function mostrarTarea(tarea) {

    const tareasRecordadas = document.createElement('li');
    const botonEliminar = document.createElement('button');
    const botonOpciones = document.createElement('button');
    const menuOpciones = document.createElement('div');
    const botonEditar = document.createElement('button');
    const textoTarea = document.createElement('span');

    menuOpciones.classList.add('oculto');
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

    tareasRecordadas.appendChild(textoTarea);
    menuOpciones.appendChild(botonEditar);
    menuOpciones.appendChild(botonEliminar);
    tareasRecordadas.appendChild(botonOpciones);
    tareasRecordadas.appendChild(menuOpciones)
    listaTareas.appendChild(tareasRecordadas);
}

document.addEventListener('pointermove', function (event) {
    movimientos++;

    let indicador = document.getElementById('indicadorDebug');

    if (!indicador) {
        indicador = document.createElement('div');
        indicador.id = 'indicadorDebug';

        indicador.style.position = 'fixed';
        indicador.style.top = '10px';
        indicador.style.right = '10px';
        indicador.style.zIndex = '99999';
        indicador.style.background = 'black';
        indicador.style.color = 'white';
        indicador.style.padding = '12px';
        indicador.style.borderRadius = '8px';

        document.body.appendChild(indicador);
    }

    indicador.textContent = `Movimientos: ${movimientos} | Puntero: ${event.pointerType}`;

    if (tareaArrastrada === null) {
        clearTimeout(temporizadorArrastre);
        return;
    }

    let posicionEncontrada = false;

    for (const tarea of listaTareas.children) {
        if (tarea === tareaArrastrada) {
            continue;
        }

        const rectangulo = tarea.getBoundingClientRect();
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

function completarTarea(event) {
    event.currentTarget.classList.toggle('completada');

    const idTarea = Number(event.currentTarget.dataset.id);

    const tareaEncontrada = tareas.find(function (tarea) {
        return tarea.id === idTarea;
    });

    tareaEncontrada.completada = !tareaEncontrada.completada;
    guardarTareas(tareas);
}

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

export function limpiarTareas() {
    listaTareas.innerHTML = '';
}

export function agregarTarea(inputTarea) {
    if (inputTarea.value.trim() === '') {
        return;
    }

    if (listaSeleccionadaId === null) {
        return;
    }

    const nuevaTarea = {
        id: Date.now(),
        texto: inputTarea.value.trim(),
        completada: false,
        listaId: listaSeleccionadaId,
    };

    mostrarTarea(nuevaTarea);
    tareas.push(nuevaTarea);
    guardarTareas(tareas);
    inputTarea.value = '';
}

export function mostrarTareasDeLista(idLista) {
    listaTareas.innerHTML = '';

    const tareasDeLaLista = tareas.filter(function (tarea) {
        return tarea.listaId === idLista;
    });

    tareasDeLaLista.forEach(function (tarea) {
        mostrarTarea(tarea)
    });
}