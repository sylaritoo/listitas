import { listas, agregarLista, seleccionarLista, actualizarListas, actualizarTareas, tareas, listaSeleccionadaId } from './state.js';
import { guardarListas, guardarTareas } from './storage.js';
import { mostrarTareasDeLista, limpiarTareas } from './tasks.js'

// REFERENCIAS A ELEMENTOS DEL DOM ====================================================================
const listaListas = document.getElementById('listas');
const mensajeMain = document.getElementById('mensaje-inicial');
const tareasMain = document.getElementById('tareas-de-lista-seleccionada');
const sidebar = document.querySelector('.sidebar');
const botonSidebar = document.getElementById('boton-sidebar');
const inputHeader = document.getElementById('input-header');
const busquedaMain = document.getElementById('resultados-busqueda');
const tituloTareas = document.getElementById('titulo-tareas');

// CREACIÓN Y VISUALIZACIÓN DE LISTAS =================================================================
export function mostrarLista(lista) {

    const listasRecordadas = document.createElement('li');
    listasRecordadas.classList.add('d-flex', 'justify-content-between', 'me-2')
    const botonEliminarListas = document.createElement('button')
    const botonOpciones = document.createElement('button');
    botonOpciones.classList.add('boton-opciones-lista', 'bg-transparent', 'border-0')
    const botonEditar = document.createElement('button');
    const menuOpciones = document.createElement('div');
    const textoLista = document.createElement('span');
    textoLista.classList.add('texto-lista');
    const incialesListaElemento= document.createElement('span');

    menuOpciones.classList.add('oculto');
    listasRecordadas.dataset.id = lista.id;
    textoLista.textContent = lista.nombre;
    botonEliminarListas.textContent = 'Eliminar';
    botonOpciones.innerHTML = '<i class="bi bi-three-dots-vertical"></i>';
    botonEditar.textContent = 'Editar';

    const palabrasLista = lista.nombre.split(' ')
    const inicialesLista = palabrasLista.map(function(nombreDeLista) {
        return nombreDeLista.charAt(0)
    }).join('');
    incialesListaElemento.textContent = inicialesLista;
    incialesListaElemento.classList.add('iniciales-lista');

    listasRecordadas.addEventListener('click', function () {
        tituloTareas.textContent = lista.nombre
        seleccionarLista(lista.id)
        mostrarTareasDeLista(lista.id)
        inputHeader.value = ""
        busquedaMain.classList.add('oculto')
        mensajeMain.classList.add('oculto')
        tareasMain.classList.remove('oculto')
    });

    botonEliminarListas.addEventListener('click', eliminarLista);

    botonOpciones.addEventListener('click', function (event) {
        event.stopPropagation();
        menuOpciones.classList.toggle('oculto');
    });

    botonEditar.addEventListener('click', function (event) {
        event.stopPropagation();
        botonEditar.disabled = true;
        const inputEditar = document.createElement('input');
        inputEditar.value = lista.nombre;
        inputEditar.addEventListener('click', function (event) {
            event.stopPropagation();

        });
        textoLista.replaceWith(inputEditar)

        const botonGuardar = document.createElement('button');
        botonGuardar.textContent = 'Guardar';
        listasRecordadas.appendChild(botonGuardar);
        botonGuardar.addEventListener('click', function (event) {
            event.stopPropagation();
            if (inputEditar.value.trim() === '') {
                return;
            }
            lista.nombre = inputEditar.value.trim();
            guardarListas(listas);
            textoLista.textContent = lista.nombre;
            inputEditar.replaceWith(textoLista);
            botonGuardar.remove();
            botonEditar.disabled = false;
        });
    });

    listaListas.appendChild(listasRecordadas);
    listasRecordadas.appendChild(textoLista);
    listasRecordadas.appendChild(incialesListaElemento);
    listasRecordadas.appendChild(botonOpciones);
    menuOpciones.appendChild(botonEliminarListas);
    menuOpciones.appendChild(botonEditar);
    listasRecordadas.appendChild(menuOpciones);
}

// ELIMINACIÓN DE LISTAS Y SUS TAREAS =================================================================
function eliminarLista(event) {
    event.stopPropagation();

    const idLista = Number(event.currentTarget.closest('li').dataset.id);
    const listasActualizadas = listas.filter(function (lista) {
        return lista.id !== idLista;
    });

    const tareasActualizadas = tareas.filter(function (tarea) {
        return tarea.listaId !== idLista;

    });

    if (listaSeleccionadaId === idLista) {
        seleccionarLista(null)
        limpiarTareas()
        mensajeMain.classList.remove('oculto')
        tareasMain.classList.add('oculto')
    }

    actualizarTareas(tareasActualizadas);
    guardarTareas(tareasActualizadas);

    actualizarListas(listasActualizadas);
    guardarListas(listasActualizadas);

    event.currentTarget.closest('li').remove();
}

// CREACIÓN DE NUEVAS LISTAS ==========================================================================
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

// APERTURA Y CIERRE DE LA SIDEBAR ====================================================================

const pantallaGrande = window.matchMedia('(min-width: 992px)');

function ajustarSidebar() {
    sidebar.classList.toggle('abierta', pantallaGrande.matches);
    actualizarIconoSidebar()
}

ajustarSidebar();
pantallaGrande.addEventListener('change', ajustarSidebar);

botonSidebar.addEventListener('click', function () {
    sidebar.classList.toggle('abierta')
    actualizarIconoSidebar()
})

function actualizarIconoSidebar() {
    if (sidebar.classList.contains('abierta')) {
        botonSidebar.innerHTML = '<i class="bi bi-arrow-left-circle-fill"></i>';
    } else {
        botonSidebar.innerHTML = '<i class="bi bi-arrow-right-circle-fill"></i>';
    }
}