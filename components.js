document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       HEADER
    ========================== */

    const header = document.getElementById("site-header");

    if (header) {

        header.innerHTML = `

            <header>

                <a href="index.html">

                    <img
                        src="images/travel-trails-logo.png"
                        alt="Travel Trails logo"
                        class="site-logo"
                    >

                </a>


                <nav>

                    <a href="index.html">Home</a>

                    <a href="destinations.html">Destinations</a>

                    <a href="about.html">About</a>

                </nav>

            </header>

        `;

    }



    /* =========================
       FOOTER
    ========================== */

    const footer = document.getElementById("site-footer");

    if (footer) {

        footer.innerHTML = `

            <footer class="site-footer">

                <div class="footer-container">


                    <!-- LOGO -->

                    <div class="footer-column footer-about">

                        <img
                            src="images/travel-trails-logo2.png"
                            alt="Travel Trails"
                            class="footer-logo"
                        >

                        <p>
                            Discover Sri Lanka through unforgettable
                            destinations, culture and experiences.
                        </p>

                    </div>



                    <!-- EXPLORE -->

                    <div class="footer-column">

                        <h4>Explore</h4>

                        <a href="index.html">
                            Home
                        </a>

                        <a href="destinations.html">
                            Destinations
                        </a>

                        <a href="about.html">
                            About
                        </a>

                    </div>



                    <!-- PLAN YOUR TRIP -->

                    <div class="footer-column">

                        <h4>Plan Your Trip</h4>

                        <a href="index.html#booking">
                            Book Your Trip
                        </a>

                        <a
                            href="https://wa.me/351963048111"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            WhatsApp
                        </a>

                    </div>



                    <!-- LEGAL -->

                    <div class="footer-column">

                        <h4>Legal</h4>

                        <a
                            href="#"
                            onclick="openLegal('privacyPopup'); return false;"
                        >
                            Privacy Policy
                        </a>

                        <a href="terms.html">
                            Terms &amp; Conditions
                        </a>

                        <a
                            href="#"
                            onclick="openLegal('cookiePopup'); return false;"
                        >
                            Cookie Policy
                        </a>

                    </div>


                </div>



                <!-- FOOTER BOTTOM -->

                <div class="footer-bottom">

                    <p>
                        &copy;
                        <span id="currentYear"></span>
                        Travel Trails.
                        All rights reserved.
                    </p>

                </div>

            </footer>

        `;

        document.getElementById("currentYear").textContent =
            new Date().getFullYear();

    }



    /* =========================
       LEGAL POPUPS
    ========================== */

    const legalHTML = `

        <div
            class="legal-overlay"
            id="privacyPopup"
            onclick="closeLegalOutside(event, 'privacyPopup')"
        >

            <div class="legal-popup">

                <button
                    class="legal-close"
                    onclick="closeLegal('privacyPopup')"
                    aria-label="Close Privacy Policy"
                >
                    &times;
                </button>

                <h3>Privacy Policy</h3>

                <p>
                    Travel Trails respects your privacy. Any personal
                    information provided through this website, such as
                    your name or email address, is used only to respond
                    to enquiries and assist with travel planning.
                </p>

                <p>
                    We do not sell or share your personal information
                    for unrelated marketing purposes.
                </p>

            </div>

        </div>



        <div
            class="legal-overlay"
            id="cookiePopup"
            onclick="closeLegalOutside(event, 'cookiePopup')"
        >

            <div class="legal-popup">

                <button
                    class="legal-close"
                    onclick="closeLegal('cookiePopup')"
                    aria-label="Close Cookie Policy"
                >
                    &times;
                </button>

                <h3>Cookie Policy</h3>

                <p>
                    Travel Trails may use cookies or similar technologies
                    to improve your browsing experience and understand
                    how visitors use the website.
                </p>

                <p>
                    You can manage or disable cookies through your browser
                    settings. Disabling cookies may affect some website
                    features.
                </p>

            </div>

        </div>

    `;


    document.body.insertAdjacentHTML(
        "beforeend",
        legalHTML
    );



    /* =========================
       LEGAL FUNCTIONS
    ========================== */

    window.openLegal = function (id) {

        const popup = document.getElementById(id);

        if (popup) {

            popup.classList.add("active");

            document.body.classList.add("popup-open");

        }

    };


    window.closeLegal = function (id) {

        const popup = document.getElementById(id);

        if (popup) {

            popup.classList.remove("active");

            document.body.classList.remove("popup-open");

        }

    };


    window.closeLegalOutside = function (event, id) {

        if (event.target.id === id) {

            window.closeLegal(id);

        }

    };


    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {

                const openPopup =
                    document.querySelector(
                        ".legal-overlay.active"
                    );

                if (openPopup) {

                    window.closeLegal(openPopup.id);

                }

            }

        }
    );

});