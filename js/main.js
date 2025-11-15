/* ============================================= */
/* JAVASCRIPT PRINCIPAL DEL SITIO                */
/* ============================================= */

// Esperamos a que todo el contenido del DOM (HTML) esté cargado
document.addEventListener("DOMContentLoaded", function() {

    /* ============================================= */
    /* BLOQUE 1: SMOOTH SCROLL CON OFFSET         */
    /* ============================================= */

    // 1. Definimos la altura de nuestro header fijo (70px)
    //    Esto es para el cálculo del 'smooth scroll'.
    const headerOffset = 70;

    // 2. Seleccionamos TODOS los enlaces <a> que su 'href' comience con '#'
    const links = document.querySelectorAll('a[href^="#"]');

    // 3. Recorremos cada enlace y le agregamos un "escuchador" de clics
    links.forEach(link => {
        link.addEventListener("click", function(e) {
            
            // Obtenemos el ID del objetivo (ej: "#intro")
            const targetId = this.getAttribute("href");

            // Si el enlace no es solo un "#" vacío
            if (targetId.length > 1) {
                
                // 4. Prevenimos el comportamiento por defecto (el "salto" brusco)
                e.preventDefault();

                // 5. Encontramos el elemento en la página con ese ID
                const targetElement = document.querySelector(targetId);

                // Si el elemento existe...
                if (targetElement) {
                    
                    // 6. Calculamos la posición a la que queremos ir
                    const targetPosition = targetElement.getBoundingClientRect().top;
                    const currentPosition = window.pageYOffset;
                    
                    // La posición final es:
                    // Posición actual + Posición del objetivo - El offset del header
                    // Usamos 70 como offset genérico para los clics
                    const finalPosition = targetPosition + currentPosition - headerOffset;

                    // 7. Realizamos el scroll suave a la posición calculada
                    window.scrollTo({
                        top: finalPosition,
                        behavior: "smooth"
                    });
                }
            }
        });
    }); // <-- Fin del forEach de links

    
    /* ============================================= */
    /* BLOQUE 2: CAMBIO DE HEADER AL HACER SCROLL    */
    /* ============================================= */

    const header = document.querySelector('.main-header');
    
    // Define cuántos píxeles debe bajar el usuario antes de que cambie el header
    const triggerPoint = 100; // 100px es un buen punto de partida.

    // Comprobamos si el header existe antes de añadir el 'listener'
    if (header) {
        window.addEventListener('scroll', function() {
            // Si el usuario ha bajado más que el triggerPoint...
            if (window.scrollY > triggerPoint) {
                // ...añadimos la clase 'scrolled'
                header.classList.add('scrolled');
            } else {
                // ...sino, la quitamos
                header.classList.remove('scrolled');
            }
        });
    }

}); // <-- ESTE ES EL CIERRE FINAL DEL "DOMContentLoaded"