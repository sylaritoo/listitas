import { listas, agregarLista, actualizarListas } from './state.js';
import { guardarListas } from './storage.js';

const listaListas = document.getElementById('listas');

export function mostrarLista(lista) {

    const listasRecordadas = document.createElement('li');

    listasRecordadas.textContent = lista.nombre;
    listaListas.appendChild(listasRecordadas);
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