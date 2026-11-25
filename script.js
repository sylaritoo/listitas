const inputTarea = document.getElementById('add-task');
const botonAgregar = document.getElementById('send-task');
const listaTareas = document.getElementById('lista');

function agregarTarea() {
    if (inputTarea.value.trim() === '') {
        return;
    }
    const nuevaTarea = document.createElement('li');
    nuevaTarea.textContent = inputTarea.value.trim();
    listaTareas.appendChild(nuevaTarea);
    inputTarea.value = ''
}

botonAgregar.addEventListener('click', agregarTarea);