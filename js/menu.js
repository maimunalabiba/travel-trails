/* =========================
   HAMBURGER MENU
   Works at every screen size,
   not just on mobile.
========================= */

document.addEventListener("DOMContentLoaded", function () {


    const menuToggle = document.getElementById("menuToggle");

    const siteNav = document.getElementById("siteNav");


    if (!menuToggle || !siteNav) return;



    /* OPEN / CLOSE HELPERS */

    function openMenu() {

        siteNav.classList.add("open");

        menuToggle.classList.add("open");

        menuToggle.setAttribute("aria-expanded", "true");

    }


    function closeMenu() {

        siteNav.classList.remove("open");

        menuToggle.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    }



    /* CLICK THE HAMBURGER */

    menuToggle.addEventListener("click", function () {

        if (siteNav.classList.contains("open")) {

            closeMenu();

        } else {

            openMenu();

        }

    });



    /* CLICK A LINK -> CLOSE */

    siteNav.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", closeMenu);

    });



    /* PRESS ESCAPE -> CLOSE */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeMenu();

        }

    });



    /* CLICK OUTSIDE -> CLOSE */

    document.addEventListener("click", function (event) {

        const clickedInsideMenu =
            siteNav.contains(event.target) ||
            menuToggle.contains(event.target);

        if (siteNav.classList.contains("open") && !clickedInsideMenu) {

            closeMenu();

        }

    });

});
