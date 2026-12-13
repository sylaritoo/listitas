import { cargarTareas, cargarListas } from './storage.js';
import { mostrarTarea, agregarTarea, mostrarTareasDeLista } from './tasks.js';
import { tareas, establecerTareas, establecerListas, listas, listaSeleccionadaId } from './state.js';
import { crearLista, mostrarLista } from './lists.js';

// =====================================================================

const inputTarea = document.getElementById('add-task');
const botonAgregar = document.getElementById('send-task');
const inputLista = document.getElementById('add-list');
const botonAgregarLista = document.getElementById('send-list');
const seleccionPrioridad = document.getElementById('prioridad');
const inputFecha = document.getElementById('fecha');
const inputHeader = document.getElementById('input-header');
const botonHeader = document.getElementById('boton-header');
const busquedaMain = document.getElementById('resultados-busqueda');
const mensajeMain = document.getElementById('mensaje-inicial');
const tareasMain = document.getElementById('tareas-de-lista-seleccionada');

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
});

inputHeader.addEventListener('input', function (event) {
    if (inputHeader.value === "") {
        busquedaMain.classList.add('oculto')

        if (listaSeleccionadaId !== null) {
            mostrarTareasDeLista(listaSeleccionadaId)
            tareasMain.classList.remove('oculto')
        } else {
            mensajeMain.classList.remove('oculto')
        }
        return;
    }

    let busquedasEncontradas = tareas.filter(function (tarea) {
        return tarea.texto.toLowerCase().includes(inputHeader.value.toLowerCase())
    });
    busquedaMain.innerHTML = ""
    mensajeMain.classList.add('oculto')
    tareasMain.classList.add('oculto')
    busquedaMain.classList.remove('oculto')

    if (busquedasEncontradas.length === 0) {
        const noSeEncontraronTareas = document.createElement('p');
        noSeEncontraronTareas.textContent = "No se encontraron tareas que coincidan con la búsqueda";
        busquedaMain.appendChild(noSeEncontraronTareas);
    } else {
        busquedasEncontradas.forEach(function (tarea) {
            mostrarTarea(tarea, busquedaMain)
        });
    }
});