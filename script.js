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

// --- Consumo de API: Repositorios públicos de GitHub ---
async function obtenerRepositorios() {
    const contenedorRepos = document.getElementById('lista-repos');
    if (!contenedorRepos) return;

    try {
        // 1. Consultamos tus repositorios públicos ordenados por los más recientes
        const respuesta = await fetch('https://api.github.com/users/johncas82/repos?sort=updated&per_page=6');
        const repos = await respuesta.json();

        // 2. Limpiamos el mensaje de "Cargando..."
        contenedorRepos.innerHTML = '';

        // 3. Por cada repositorio, creamos una tarjeta con tu estilo Cyber Slate
        repos.forEach(function (repo) {
            const tarjeta = document.createElement('article');
            tarjeta.className = 'tarjeta-proyecto';

            const lenguaje = repo.language ? repo.language : 'Código';
            const descripcion = repo.description
                ? repo.description
                : 'Proyecto público alojado en GitHub.';
            const nombreLimpio = repo.name.replace(/[-_]/g, ' ');

            tarjeta.innerHTML = `
                <span class="badge-lenguaje">${lenguaje}</span>
                <h3>${nombreLimpio}</h3>
                <p>${descripcion}</p>
                <a href="${repo.html_url}" target="_blank" class="enlace">Ver código en GitHub →</a>
            `;

            contenedorRepos.appendChild(tarjeta);
        });
    } catch (error) {
        contenedorRepos.innerHTML = '<p style="text-align: center; color: #ef4444;">No se pudieron cargar los repositorios en este momento.</p>';
        console.error('Error consultando GitHub:', error);
    }
}

obtenerRepositorios();