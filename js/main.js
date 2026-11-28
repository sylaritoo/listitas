import { cargarTareas, cargarListas } from './storage.js';
import { mostrarTarea, agregarTarea } from './tasks.js';
import { tareas, establecerTareas, establecerListas, listas } from './state.js';
import { crearLista, mostrarLista } from './lists.js';

// =====================================================================


const inputTarea = document.getElementById('add-task');
const botonAgregar = document.getElementById('send-task');
const inputLista = document.getElementById('add-list');
const botonAgregarLista = document.getElementById('send-list');

// =====================================================================

botonAgregar.addEventListener('click', function () {
    agregarTarea(inputTarea);
});
inputTarea.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        agregarTarea(inputTarea);
    }
});

// =====================================================================

botonAgregarLista.addEventListener('click', function () {
    crearLista(inputLista);
});
inputLista.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        crearLista(inputLista);
    }
});

// =====================================================================


establecerTareas(cargarTareas());

tareas.forEach(function (tarea) {
    mostrarTarea(tarea);
});

establecerListas(cargarListas());

listas.forEach(function (lista) {
    mostrarLista(lista);
});