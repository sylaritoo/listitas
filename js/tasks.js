import { tareas, actualizarTareas, listaSeleccionadaId } from './state.js';
import { guardarTareas } from './storage.js';

const listaTareas = document.getElementById('lista');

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

    tareasRecordadas.appendChild(textoTarea);
    menuOpciones.appendChild(botonEditar);
    menuOpciones.appendChild(botonEliminar);
    tareasRecordadas.appendChild(botonOpciones);
    tareasRecordadas.appendChild(menuOpciones)
    listaTareas.appendChild(tareasRecordadas);
}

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

    const idTarea = Number(event.currentTarget.parentElement.dataset.id);
    const tareasActualizadas = tareas.filter(function (tarea) {
        return tarea.id !== idTarea;
    });

    actualizarTareas(tareasActualizadas);
    guardarTareas(tareasActualizadas);

    event.currentTarget.parentElement.remove();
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