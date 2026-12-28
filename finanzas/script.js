const form = document.getElementById('form-movimiento');
const inputDesc = document.getElementById('descripcion');
const inputMonto = document.getElementById('monto');
const selectTipo = document.getElementById('tipo');
const lista = document.getElementById('lista-movimientos');
const elBalance = document.getElementById('balance-total');
const elIngresos = document.getElementById('total-ingresos');
const elGastos = document.getElementById('total-gastos');
const botonesFiltro = document.querySelectorAll('.btn-filtro');
const textoPorcentaje = document.getElementById('texto-porcentaje');
const barraRelleno = document.getElementById('barra-relleno');

// Cargamos movimientos guardados o empezamos con una lista vacía
let movimientos = JSON.parse(localStorage.getItem('finanzas_john')) || [];
let filtroActual = 'todos';

// Formatea un número a pesos colombianos
function formatearCOP(valor) {
    return valor.toLocaleString('es-CO', {
        style: 'currency',
        currency: 'COP',
        maximumFractionDigits: 0
    });
}

function guardarDatos() {
    localStorage.setItem('finanzas_john', JSON.stringify(movimientos));
}

function renderizar() {
    // 1. Calculamos totales usando todos los movimientos
    let ingresos = 0;
    let gastos = 0;

    movimientos.forEach(function (mov) {
        if (mov.tipo === 'ingreso') {
            ingresos += mov.monto;
        } else {
            gastos += mov.monto;
        }
    });

    elIngresos.textContent = formatearCOP(ingresos);
    elGastos.textContent = formatearCOP(gastos);
    elBalance.textContent = formatearCOP(ingresos - gastos);

    // Actualizamos la barra de progreso (gastos vs ingresos)
let porcentaje = 0;
if (ingresos > 0) {
    porcentaje = Math.round((gastos / ingresos) * 100);
}

textoPorcentaje.textContent = `${porcentaje}% de tus ingresos`;
// Limitamos el ancho visual al 100% para que no se salga de la barra
barraRelleno.style.width = `${Math.min(porcentaje, 100)}%`;

// Cambiamos el color según el nivel de gasto
if (porcentaje >= 90) {
    barraRelleno.style.backgroundColor = '#f43f5e'; // Rojo (alerta)
} else if (porcentaje >= 60) {
    barraRelleno.style.backgroundColor = '#f59e0b'; // Amarillo (precaución)
} else {
    barraRelleno.style.backgroundColor = '#10b981'; // Verde (saludable)
}

    // 2. Filtramos según el botón activo
    const filtrados = movimientos.filter(function (mov) {
        if (filtroActual === 'todos') return true;
        return mov.tipo === filtroActual;
    });

    // 3. Pintamos la lista
    lista.innerHTML = '';

    if (filtrados.length === 0) {
        lista.innerHTML = '<li class="vacio">Aún no hay movimientos en esta vista.</li>';
        return;
    }

    filtrados.forEach(function (mov) {
        const li = document.createElement('li');
        li.className = `item ${mov.tipo}`;

        const signo = mov.tipo === 'ingreso' ? '+' : '-';

        li.innerHTML = `
            <div class="item-info">
                <strong>${mov.descripcion}</strong>
                <span class="item-fecha">${mov.fecha}</span>
            </div>
            <div class="item-derecha">
                <span class="item-monto ${mov.tipo}">${signo} ${formatearCOP(mov.monto)}</span>
                <button class="btn-borrar" data-id="${mov.id}" title="Eliminar">✕</button>
            </div>
        `;

        lista.appendChild(li);
    });
}

// Agregar un nuevo movimiento
form.addEventListener('submit', function (e) {
    e.preventDefault(); // Evita que la página se recargue

    const nuevoMovimiento = {
        id: Date.now(),
        descripcion: inputDesc.value.trim(),
        monto: Number(inputMonto.value),
        tipo: selectTipo.value,
        fecha: new Date().toLocaleDateString('es-CO')
    };

    movimientos.unshift(nuevoMovimiento); // Lo pone de primero
    guardarDatos();
    renderizar();
    form.reset();
});

// Borrar movimiento (delegación de eventos)
lista.addEventListener('click', function (e) {
    if (e.target.classList.contains('btn-borrar')) {
        const id = Number(e.target.dataset.id);
        movimientos = movimientos.filter(function (mov) {
            return mov.id !== id;
        });
        guardarDatos();
        renderizar();
    }
});

// Cambiar filtro
botonesFiltro.forEach(function (boton) {
    boton.addEventListener('click', function () {
        botonesFiltro.forEach(function (b) {
            b.classList.remove('activo');
        });
        boton.classList.add('activo');
        filtroActual = boton.dataset.filtro;
        renderizar();
    });
});

// Primera carga al abrir la página
renderizar();