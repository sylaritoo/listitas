import { cargarTareas, cargarListas } from './storage.js';
import { mostrarTarea, agregarTarea } from './tasks.js';
import { tareas, establecerTareas, establecerListas, listas } from './state.js';
import { crearLista, mostrarLista } from './lists.js';

// =====================================================================

const inputTarea = document.getElementById('add-task');
const botonAgregar = document.getElementById('send-task');
const inputLista = document.getElementById('add-list');
const botonAgregarLista = document.getElementById('send-list');
const seleccionPrioridad = document.getElementById('prioridad');
const inputFecha = document.getElementById('fecha');
const inputHeader = document.getElementById('input-header');
const botonHeader = document.getElementById('boton-header')

// =====================================================================

botonAgregar.addEventListener('click', function () {
    agregarTarea(inputTarea);
});
inputTarea.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        agregarTarea(inputTarea);
    }
});
inputTarea.addEventListener('focus', function () {
    seleccionPrioridad.classList.remove('oculto');
    inputFecha.classList.remove('oculto');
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

establecerListas(cargarListas());

listas.forEach(function (lista) {
    mostrarLista(lista);
});

// ======================================================================

botonHeader.addEventListener('click', function () {
    inputHeader.classList.toggle('despliegue')
})