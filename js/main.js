import { cargarTareas } from './storage.js';
import { mostrarTarea, agregarTarea } from './tasks.js';
import { tareas, establecerTareas } from './state.js';

const inputTarea = document.getElementById('add-task');
const botonAgregar = document.getElementById('send-task');

botonAgregar.addEventListener('click', function () {
    agregarTarea(inputTarea);
});

inputTarea.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        agregarTarea(inputTarea);
    }
});

establecerTareas(cargarTareas());

tareas.forEach(function (tarea) {
    mostrarTarea(tarea);
});