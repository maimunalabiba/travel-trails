document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const siteNav = document.getElementById("siteNav");

    if (!menuToggle || !siteNav) return;


    function closeMenu() {

        siteNav.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");

    }


    menuToggle.addEventListener("click", function () {

        const isOpen = siteNav.classList.toggle("open");

        menuToggle.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });


    siteNav.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", closeMenu);

    });


    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeMenu();

        }

    });


    document.addEventListener("click", function (event) {

        if (
            siteNav.classList.contains("open") &&
            !siteNav.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            closeMenu();

        }

    });

});
