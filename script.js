const elementosAnimables = document.querySelectorAll('.animar');

const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');
            observador.unobserve(entrada.target);
        }
    });
}, {
    threshold: 0.15
});

elementosAnimables.forEach(function (elemento) {
    observador.observe(elemento);
});

// --- Consumo de API: Dólar en Colombia (USD a COP) ---
async function obtenerDolar() {
    const elementoValor = document.getElementById('valor-dolar');
    const elementoFecha = document.getElementById('fecha-dolar');

    if (!elementoValor) return; // Por seguridad, si no existe el elemento no hace nada

    try {
        // 1. Mandamos al mensajero (fetch) a la API pública gratuita
        const respuesta = await fetch('https://open.er-api.com/v6/latest/USD');
        
        // 2. Convertimos la respuesta a un objeto que JavaScript entienda (JSON)
        const datos = await respuesta.json();

        // 3. Sacamos el valor del peso colombiano (COP) y lo formateamos con puntos y comas
        const precioCop = datos.rates.COP;
        const precioFormateado = precioCop.toLocaleString('es-CO', {
            style: 'currency',
            currency: 'COP',
            maximumFractionDigits: 2
        });

        // 4. Lo pintamos en la pantalla
        elementoValor.textContent = precioFormateado;
        elementoFecha.textContent = 'Actualizado desde API pública en vivo';
    } catch (error) {
        // Si falla el internet o la API, mostramos un mensaje amable en vez de romper la página
        elementoValor.textContent = 'No disponible';
        elementoFecha.textContent = 'Error al conectar con la API';
        console.error('Error consultando la API:', error);
    }
}

obtenerDolar();