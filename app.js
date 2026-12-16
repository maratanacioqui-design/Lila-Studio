
$(document).ready(function () {

    // Abrir la ventana de inicio de sesión
    $("#abrirLogin").click(function () {
        $("#loginModal").addClass("visible");
        $("#loginMensaje").text("");
    });

    // Cerrar la ventana
    $("#cerrarLogin").click(function () {
        $("#loginModal").removeClass("visible");
    });

    // Cerrar al hacer clic fuera de la ventana
    $("#loginModal").click(function (e) {
        if (e.target === this) {
            $(this).removeClass("visible");
        }
    });

    // Validar usuario y contraseña
    $("#formLogin").submit(function (e) {
        e.preventDefault();

        const usuario = $("#usuario").val().trim();
        const clave = $("#clave").val();

        if (usuario === "admin" && clave === "123456") {

            $("#loginMensaje")
                .css("color", "#388d68")
                .text("¡Bienvenida! Inicio de sesión correcto.");

            setTimeout(function () {
                $("#loginModal").removeClass("visible");
                $("#formLogin")[0].reset();
            }, 1200);

        } else {

            $("#loginMensaje")
                .css("color", "#c04d69")
                .text("Usuario o contraseña incorrectos. Inténtalo otra vez.");
        }
    });

    // Filtrar los productos por categoría
    function filtrarProductos(categoria) {

        $(".filter").removeClass("active");

        $('.filter[data-categoria="' + categoria + '"]')
            .addClass("active");

        if (categoria === "todos") {

            $(".producto").fadeIn(250);

        } else {

            $(".producto").hide();

            $('.producto[data-categoria="' + categoria + '"]')
                .fadeIn(250);
        }
    }

    // Botones de filtros
    $(".filter").click(function () {

        const categoria = $(this).data("categoria");

        filtrarProductos(categoria);
    });

    // Filtros desde el menú principal
    $(".nav-link[data-filtro]").click(function () {

        const categoria = $(this).data("filtro");

        filtrarProductos(categoria);
    });

    // Carrusel de imágenes
    const carrusel = document.getElementById("carrusel");

    const slider = new bootstrap.Carousel(carrusel, {
        interval: 3500,
        ride: "carousel"
    });

    $("#siguiente").click(function () {
        slider.next();
    });

    $("#anterior").click(function () {
        slider.prev();
    });

    // Agregar productos al carrito
    let cantidad = 0;

    $(".add-cart").click(function () {

        cantidad++;

        $("#cantidad").text(cantidad);

        const boton = $(this);
        const textoOriginal = boton.text();

        boton.text("¡Agregado! ✓");

        setTimeout(function () {
            boton.text(textoOriginal);
        }, 1000);
    });

    // Desplazamiento suave por las secciones
    $("a[href^='#']").click(function (e) {

        const destino = $(this).attr("href");

        if (destino && destino.length > 1 && $(destino).length) {

            e.preventDefault();

            $("html, body").animate({
                scrollTop: $(destino).offset().top - 70
            }, 500);

            $(".navbar-collapse").removeClass("show");
        }
    });

});
