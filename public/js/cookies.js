document.addEventListener('DOMContentLoaded', function () {

    const banner = document.getElementById("cookieBanner");
    const settingsModal = document.getElementById("cookieSettingsModal");

    // Bootstrap modal instance
    const modalInstance = new bootstrap.Modal(settingsModal);

    /* =======================================================
       1) COMPROBAR ESTADO DE LAS COOKIES AL CARGAR LA PÁGINA
    ======================================================= */
    if (localStorage.getItem('cookiesAccepted') === 'true') {
        banner.classList.add("d-none");
        habilitarCookies();
    } else if (localStorage.getItem('cookiesAccepted') === 'false') {
        banner.classList.add("d-none");
        bloquearTodasLasCookies();
    }

    /* =======================================================
       2) ACEPTAR TODAS
    ======================================================= */
    document.getElementById("acceptCookies").addEventListener("click", function () {
        banner.classList.add("d-none");

        // Marcar todas como permitidas
        localStorage.setItem('cookiesPersonalizacion', 'Permitir');
        localStorage.setItem('cookiesAnalitica', 'Permitir');
        localStorage.setItem('cookiesPublicidad', 'Permitir');
        localStorage.setItem('cookiesAccepted', 'true');

        habilitarCookies();
    });

    /* =======================================================
       3) RECHAZAR TODAS
    ======================================================= */
    document.getElementById("rechazoCookies").addEventListener("click", function () {
        banner.classList.add("d-none");

        localStorage.setItem('cookiesAccepted', 'false');
        bloquearTodasLasCookies();
    });

    /* =======================================================
       4) ABRIR PANEL DE CONFIGURACIÓN (Modal Bootstrap)
    ======================================================= */
    document.getElementById("opcionesBtn").addEventListener("click", function () {
        banner.classList.add("d-none");
        modalInstance.show();
    });

    /* =======================================================
       5) CONFIRMAR CONFIGURACIÓN PERSONALIZADA
    ======================================================= */
    document.getElementById("confirmSettings").addEventListener("click", function () {

        const personalizacion = document.querySelector('input[name="cookiesPersonalizacion"]:checked');
        const analitica = document.querySelector('input[name="cookiesAnalitica"]:checked');
        const publicidad = document.querySelector('input[name="cookiesPublicidad"]:checked');

        if (!personalizacion || !analitica || !publicidad) {
            alert(banner.dataset.selectAllMsg || "Debes seleccionar una opción para cada categoría.");
            return;
        }

        // Guardar preferencias
        localStorage.setItem('cookiesPersonalizacion', personalizacion.value);
        localStorage.setItem('cookiesAnalitica', analitica.value);
        localStorage.setItem('cookiesPublicidad', publicidad.value);
        localStorage.setItem('cookiesAccepted', 'true');

        modalInstance.hide();
        habilitarCookies();
    });

    /* =======================================================
       6) BOTÓN: PERMITIR TODAS
    ======================================================= */
    document.getElementById("deacuerdoAll").addEventListener("click", function () {

        localStorage.setItem('cookiesPersonalizacion', 'Permitir');
        localStorage.setItem('cookiesAnalitica', 'Permitir');
        localStorage.setItem('cookiesPublicidad', 'Permitir');
        localStorage.setItem('cookiesAccepted', 'true');

        modalInstance.hide();
        habilitarCookies();
    });

    /* =======================================================
       7) BOTÓN: RECHAZAR TODAS
    ======================================================= */
    document.getElementById("rechazatAll").addEventListener("click", function () {

        localStorage.setItem('cookiesAccepted', 'false');

        modalInstance.hide();
        bloquearTodasLasCookies();
    });

    /* =======================================================
       8) FUNCIONES DE GESTIÓN (puedes completarlas)
    ======================================================= */

    // Aplicar cookies permitidas
    function habilitarCookies() {
        const personalizacion = localStorage.getItem('cookiesPersonalizacion');
        const analitica = localStorage.getItem('cookiesAnalitica');
        const publicidad = localStorage.getItem('cookiesPublicidad');

        console.log("Cookies activas:");
        console.log("Personalización:", personalizacion);
        console.log("Analítica:", analitica);
        console.log("Publicidad:", publicidad);

        // Aquí activas tus scripts de Google Analytics, Pixel, etc.
    }

    // Bloquear todas las cookies
    function bloquearTodasLasCookies() {
        console.log("Todas las cookies han sido bloqueadas.");

        // Aquí puedes desactivar scripts, borrar cookies, etc.
    }

});
