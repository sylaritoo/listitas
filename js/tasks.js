import { tareas, actualizarTareas } from './state.js';
import { guardarTareas } from './storage.js';

const listaTareas = document.getElementById('lista');

export function mostrarTarea(tarea) {

    const tareasRecordadas = document.createElement('li');
    const botonEliminar = document.createElement('button');

    tareasRecordadas.textContent = tarea.texto;
    botonEliminar.textContent = 'Eliminar';
    tareasRecordadas.dataset.id = tarea.id;
    if (tarea.completada === true) {
        tareasRecordadas.classList.add('completada')
    }

    botonEliminar.addEventListener('click', eliminarTarea);
    tareasRecordadas.addEventListener('click', completarTarea);

    tareasRecordadas.appendChild(botonEliminar);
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

export function agregarTarea(inputTarea) {
    if (inputTarea.value.trim() === '') {
        return;
    }

    const nuevaTarea = {
        id: Date.now(),
        texto: inputTarea.value.trim(),
        completada: false
    };

    mostrarTarea(nuevaTarea);
    tareas.push(nuevaTarea);
    guardarTareas(tareas);
    inputTarea.value = '';
}