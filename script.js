const inputTarea = document.getElementById('add-task');
const botonAgregar = document.getElementById('send-task');
const listaTareas = document.getElementById('lista');

let tareas = JSON.parse(localStorage.getItem('tareas')) || [];

tareas.forEach(function (tarea) {
    mostrarTarea(tarea)
});

function mostrarTarea(tarea) {

    const tareasRecordadas = document.createElement('li');
    const botonEliminar = document.createElement('button');

    tareasRecordadas.textContent = tarea.texto;
    botonEliminar.textContent = 'Eliminar';
    tareasRecordadas.dataset.id = tarea.id;

    botonEliminar.addEventListener('click', eliminarTarea);
    tareasRecordadas.addEventListener('click', completarTarea);

    tareasRecordadas.appendChild(botonEliminar);
    listaTareas.appendChild(tareasRecordadas);
}

function agregarTarea() {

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
    localStorage.setItem('tareas', JSON.stringify(tareas));
    inputTarea.value = ''
}

botonAgregar.addEventListener('click', agregarTarea);

function completarTarea(event) {
    event.currentTarget.classList.toggle('completada');
}

function eliminarTarea(event) {
    event.stopPropagation();

    const idTarea = Number(event.currentTarget.parentElement.dataset.id);
    const tareasActualizadas = tareas.filter(function (tarea) {
        return tarea.id !== idTarea;
    });
    tareas = tareasActualizadas;
    localStorage.setItem('tareas', JSON.stringify(tareas));

    event.currentTarget.parentElement.remove();
}