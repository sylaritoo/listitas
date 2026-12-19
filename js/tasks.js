// IMPORTACIONES ==================================================================================================
import { tareas, listas, actualizarTareas, listaSeleccionadaId, seleccionarLista } from './state.js';
import { guardarTareas } from './storage.js';

// VARIABLES Y REFERENCIAS AL DOM =================================================================================
const listaTareas = document.getElementById('lista');
const seleccionPrioridad = document.getElementById('prioridad');
let tareaArrastrada = null;
let temporizadorArrastre = null;
const inputFecha = document.getElementById('fecha');
const tareasMain = document.getElementById('tareas-de-lista-seleccionada');
const inputHeader = document.getElementById('input-header');
const tituloTareas = document.getElementById('titulo-tareas');

// FUNCION MOSTRAR TAREA ==========================================================================================
export function mostrarTarea(tarea, resultadosBusqueda = listaTareas) {

    // Crear elementos de la tarea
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
    const botonFechaLimite = document.createElement('button');
    const botonQuitarFechaLimite = document.createElement('button');
    const vtoFechaLimite = document.createElement('span');
    const contenedorOpciones = document.createElement('div');
    const fechaLimite = document.createElement('input');
    fechaLimite.type = 'date';

    // Configurar elementos de la tarea
    fechaLimite.classList.add('oculto')
    fechaLimite.value = tarea.fechaLimite || '';

    if (tarea.prioridad) {
        textoTarea.classList.add(tarea.prioridad);
    }

    // Configurar texto de botones y clases
    botonFechaLimite.textContent = 'Cambiar fecha';
    botonQuitarFechaLimite.textContent = 'Quitar fecha';
    botonPrioridadNula.textContent = 'Sin prioridad';
    botonPrioridadAlta.textContent = 'Alta';
    botonPrioridadMedia.textContent = 'Media';
    botonPrioridadBaja.textContent = 'Baja';
    botonPrioridad.textContent = 'Cambiar Prioridad';
    menuOpciones.classList.add('oculto', 'menu-opciones-tareas');
    menuPrioridades.classList.add('oculto');
    botonOpciones.innerHTML = '<i class="bi bi-three-dots-vertical"></i>';
    botonOpciones.classList.add('bg-transparent', 'border-0')
    botonEliminar.textContent = 'Eliminar';
    botonEditar.textContent = 'Editar';
    textoTarea.textContent = tarea.texto;
    tareasRecordadas.classList.add('list-group-item', 'rounded-3', 'mb-2', 'border-0', 'mx-2', 'd-flex', 'justify-content-between', 'tarjeta-tarea');
    tareasRecordadas.dataset.id = tarea.id;
    if (tarea.fechaLimite) {
        vtoFechaLimite.textContent = ` Vto: ${tarea.fechaLimite}`;
    }

    if (tarea.completada === true) {
        tareasRecordadas.classList.add('completada')
    }

    // Agregar eventos a los botones
    botonEliminar.addEventListener('click', eliminarTarea);

    if (resultadosBusqueda === listaTareas) {
        textoTarea.addEventListener('click', completarTarea);
    } else {
        textoTarea.addEventListener('click', function () {
            const listaEncontrada = listas.find(lista => lista.id === tarea.listaId);

            tituloTareas.textContent = listaEncontrada.nombre
            seleccionarLista(tarea.listaId)
            mostrarTareasDeLista(tarea.listaId)
            resultadosBusqueda.classList.add('oculto')
            tareasMain.classList.remove('oculto')
            inputHeader.value = ""
        });
    }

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
        botonGuardar.classList.add('boton-guardar');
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

    // Evento para arrastrar la tarea (inicio)
    tareasRecordadas.addEventListener('pointerdown', function (event) {
        event.stopPropagation();
        temporizadorArrastre = setTimeout(function () {
            tareaArrastrada = tareasRecordadas;
            tareaArrastrada.classList.add('arrastrando');
        }, 500);
    });

    // Función para asignar prioridad a las tareas
    function asignarPrioridad(prioridad) {
        tarea.prioridad = prioridad;
        textoTarea.classList.remove('alta', 'media', 'baja');
        if (prioridad) {
            textoTarea.classList.add(prioridad);
        }
        guardarTareas(tareas);
        menuPrioridades.classList.add('oculto');
        menuOpciones.classList.add('oculto');
    }

    botonPrioridad.addEventListener('click', function (event) {
        event.stopPropagation();
        menuPrioridades.classList.toggle('oculto');
    });
    botonPrioridadNula.addEventListener('click', function (event) {
        event.stopPropagation();
        asignarPrioridad(null)
    });
    botonPrioridadAlta.addEventListener('click', function (event) {
        event.stopPropagation();
        asignarPrioridad('alta')
    });
    botonPrioridadMedia.addEventListener('click', function (event) {
        event.stopPropagation();
        asignarPrioridad('media')
    });
    botonPrioridadBaja.addEventListener('click', function (event) {
        event.stopPropagation();
        asignarPrioridad('baja')
    });

    // Eventos para cambiar/eliminar la fecha límite de las tareas
    botonFechaLimite.addEventListener('click', function (event) {
        event.stopPropagation();
        fechaLimite.classList.toggle('oculto');
    });

    fechaLimite.addEventListener('change', function (event) {
        tarea.fechaLimite = fechaLimite.value;
        vtoFechaLimite.textContent = ` Vto: ${tarea.fechaLimite}`;
        actualizarUrgencia(tarea, vtoFechaLimite);
        guardarTareas(tareas);
    });

    fechaLimite.addEventListener('click', function (event) {
        event.stopPropagation();
    });

    botonQuitarFechaLimite.addEventListener('click', function (event) {
        event.stopPropagation();
        tarea.fechaLimite = null;
        fechaLimite.value = '';
        fechaLimite.classList.add('oculto');
        vtoFechaLimite.textContent = '';
        actualizarUrgencia(tarea, vtoFechaLimite)
        guardarTareas(tareas);
    });

    actualizarUrgencia(tarea, vtoFechaLimite)

    // Agregar elementos al DOM y establecer la estructura de la tarea
    tareasRecordadas.appendChild(textoTarea);
    tareasRecordadas.appendChild(vtoFechaLimite);
    menuPrioridades.appendChild(botonPrioridadNula);
    menuPrioridades.appendChild(botonPrioridadAlta);
    menuPrioridades.appendChild(botonPrioridadMedia);
    menuPrioridades.appendChild(botonPrioridadBaja);
    menuOpciones.appendChild(botonFechaLimite);
    menuOpciones.appendChild(fechaLimite);
    menuOpciones.appendChild(botonQuitarFechaLimite);
    menuOpciones.appendChild(botonEditar);
    menuOpciones.appendChild(botonEliminar);
    menuOpciones.appendChild(botonPrioridad);
    menuOpciones.appendChild(menuPrioridades);
    contenedorOpciones.appendChild(botonOpciones);
    contenedorOpciones.appendChild(menuOpciones);
    tareasRecordadas.appendChild(contenedorOpciones);
    resultadosBusqueda.appendChild(tareasRecordadas);
}

// ARRASTRAR Y REORDENAR TAREAS ==========================================================================================
document.addEventListener('pointermove', function (event) {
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

document.addEventListener('pointerup', function () {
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
    event.currentTarget.closest('li').classList.toggle('completada');

    const idTarea = Number(event.currentTarget.closest('li').dataset.id);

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
        prioridad: prioridadSeleccionada,
        fechaLimite: inputFecha.value || null,
    };

    mostrarTarea(nuevaTarea);
    tareas.push(nuevaTarea);
    guardarTareas(tareas);
    inputTarea.value = '';
    seleccionPrioridad.classList.add('oculto');
    seleccionPrioridad.value = '';
    inputFecha.classList.add('oculto');
    inputFecha.value = '';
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

// FUNCION CALCULAR URGENCIA ==========================================================================================
function calcularUrgencia(tarea) {
    if (tarea.fechaLimite === null) {
        return;
    }
    const porcentajeTranscurrido = (Date.now() - tarea.id) / (Date.parse(tarea.fechaLimite) - tarea.id) * 100;
    return porcentajeTranscurrido;
}

function actualizarUrgencia(tarea, vtoFechaLimite) {
    vtoFechaLimite.classList.remove('urgente-rojo', 'urgente-amarillo', 'urgente-verde', 'urgente-apagado');
    const urgencia = calcularUrgencia(tarea);
    if (urgencia !== undefined) {
        if (urgencia > 100) {
            vtoFechaLimite.classList.add('urgente-apagado');
        }
        else if (urgencia >= 80) {
            vtoFechaLimite.classList.add('urgente-rojo');
        }
        else if (urgencia >= 50) {
            vtoFechaLimite.classList.add('urgente-amarillo');
        }
    }
}