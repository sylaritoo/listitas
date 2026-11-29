import { listas, agregarLista, seleccionarLista, actualizarListas, actualizarTareas, tareas, listaSeleccionadaId } from './state.js';
import { guardarListas, guardarTareas } from './storage.js';
import { mostrarTareasDeLista, limpiarTareas } from './tasks.js'

const listaListas = document.getElementById('listas');

export function mostrarLista(lista) {

    const listasRecordadas = document.createElement('li');
    listasRecordadas.dataset.id = lista.id;
    const botonEliminarListas = document.createElement('button')

    listasRecordadas.textContent = lista.nombre;
    listaListas.appendChild(listasRecordadas);
    listasRecordadas.addEventListener('click', function () {
        seleccionarLista(lista.id)
        mostrarTareasDeLista(lista.id)
    });

    botonEliminarListas.addEventListener('click', eliminarLista);

    botonEliminarListas.textContent = 'Eliminar'
    listasRecordadas.appendChild(botonEliminarListas);
}

function eliminarLista(event) {
    event.stopPropagation();

    const idLista = Number(event.currentTarget.parentElement.dataset.id);
    const listasActualizadas = listas.filter(function (lista) {
        return lista.id !== idLista;
    });

    const tareasActualizadas = tareas.filter(function (tarea) {
        return tarea.listaId !== idLista;

    });

    if (listaSeleccionadaId === idLista) {
            seleccionarLista(null)
            limpiarTareas()
        }

    actualizarTareas(tareasActualizadas);
    guardarTareas(tareasActualizadas);

    actualizarListas(listasActualizadas);
    guardarListas(listasActualizadas);

    event.currentTarget.parentElement.remove();
}

export function crearLista(inputLista) {
    if (inputLista.value.trim() === '') {
        return;
    }

    const nuevaLista = {
        id: Date.now(),
        nombre: inputLista.value.trim(),
    };

    agregarLista(nuevaLista);
    guardarListas(listas);
    mostrarLista(nuevaLista);
    inputLista.value = '';
}