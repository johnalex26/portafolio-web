// 1. Seleccionamos los elementos del HTML
const inputTarea = document.getElementById('input-tarea');
const btnAgregar = document.getElementById('btn-agregar');
const listaTareas = document.getElementById('lista-tareas');

// 2. Función que lee lo que está en pantalla y lo guarda en el "cuaderno" (localStorage)
function guardarTareas() {
    const tareas = []; // Creamos una lista vacía

    // Recorremos cada renglón <li> que existe actualmente en la pantalla
    listaTareas.querySelectorAll('li').forEach(function (li) {
        tareas.push({
            texto: li.querySelector('span').textContent,
            completada: li.classList.contains('completada') // true si está tachada, false si no
        });
    });

    // Convertimos la lista a texto (JSON) y la guardamos en localStorage
    localStorage.setItem('tareas', JSON.stringify(tareas));
}

// 3. Función que crea visualmente una tarea en la pantalla
function crearElementoTarea(texto, completada = false) {
    const li = document.createElement('li');
    if (completada) {
        li.classList.add('completada');
    }

    const span = document.createElement('span');
    span.textContent = texto;
    span.addEventListener('click', function () {
        li.classList.toggle('completada');
        guardarTareas(); // Guardamos cada vez que se tacha o destacha
    });

    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'X';
    btnEliminar.className = 'btn-eliminar';
    btnEliminar.addEventListener('click', function () {
        li.remove();
        guardarTareas(); // Guardamos cada vez que se borra una tarea
    });

    li.appendChild(span);
    li.appendChild(btnEliminar);
    listaTareas.appendChild(li);
}

// 4. Función que se ejecuta al hacer clic en "Agregar" o presionar Enter
function agregarTarea() {
    const texto = inputTarea.value.trim();
    if (texto === '') return;

    crearElementoTarea(texto);
    guardarTareas(); // Guardamos la nueva tarea en localStorage

    inputTarea.value = '';
    inputTarea.focus();
}

// 5. Función que carga las tareas guardadas cuando se abre la página
function cargarTareas() {
    const datosGuardados = localStorage.getItem('tareas');
    if (!datosGuardados) return; // Si el cuaderno está vacío, no hace nada

    // Convertimos el texto de vuelta a una lista de JavaScript
    const tareas = JSON.parse(datosGuardados);
    tareas.forEach(function (tarea) {
        crearElementoTarea(tarea.texto, tarea.completada);
    });
}

// 6. Eventos principales
btnAgregar.addEventListener('click', agregarTarea);

inputTarea.addEventListener('keydown', function (evento) {
    if (evento.key === 'Enter') {
        agregarTarea();
    }
});

// 7. ¡Al abrir la página, cargamos inmediatamente las tareas guardadas!
cargarTareas();