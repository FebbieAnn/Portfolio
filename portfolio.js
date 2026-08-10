window.addEventListener("load", function () {


    /* ==================================================
       RESPONSIVE PORTFOLIO
    ================================================== */

    const portfolio =
        document.querySelector(".portfolio");

    const DESIGN_WIDTH = 1440;

    const DESIGN_HEIGHT = 7200;


    function resizePortfolio() {

        if (!portfolio) return;


        const screenWidth =
            window.innerWidth;


        /*
        Calculate how much the
        original 1440px design
        needs to shrink.
        */

        let scale =
            screenWidth / DESIGN_WIDTH;


        /*
        Don't enlarge the design
        on screens wider than 1440px.
        */

        scale =
            Math.min(scale, 1);


        /*
        Apply scaling.
        */

        portfolio.style.transform =
            `scale(${scale})`;


        portfolio.style.transformOrigin =
            "top left";


        /*
        The scaled portfolio needs
        a scaled page height.
        */

        document.body.style.height =
            `${DESIGN_HEIGHT * scale}px`;

    }


    /*
    Run immediately.
    */

    resizePortfolio();


    /*
    Run again whenever the
    browser is resized.
    */

    window.addEventListener(
        "resize",
        resizePortfolio
    );



    /* ==================================================
       PROJECT IMAGE MODAL
    ================================================== */


    const projects =
        document.querySelectorAll(
            ".project-preview img"
        );


    const imageModal =
        document.getElementById(
            "imageModal"
        );


    const modalImage =
        document.getElementById(
            "modalImage"
        );


    const closeModal =
        document.getElementById(
            "closeModal"
        );


    /*
    Make sure the modal exists.
    */

    if (
        imageModal &&
        modalImage &&
        closeModal
    ) {


        /*
        CLICK PROJECT IMAGE
        */

        projects.forEach(
            function (image) {


                image.onclick =
                    function () {


                        console.log(
                            image.id +
                            " clicked"
                        );


                        modalImage.src =
                            image.getAttribute(
                                "src"
                            );


                        imageModal.classList.add(
                            "show"
                        );

                    };

            }
        );


        /*
        CLOSE BUTTON
        */

        closeModal.onclick =
            function () {

                imageModal.classList.remove(
                    "show"
                );

            };


        /*
        CLICK OUTSIDE IMAGE
        */

        imageModal.onclick =
            function (event) {


                if (
                    event.target ===
                    imageModal
                ) {

                    imageModal.classList.remove(
                        "show"
                    );

                }

            };


        /*
        ESCAPE KEY
        */

        document.addEventListener(
            "keydown",
            function (event) {


                if (
                    event.key ===
                    "Escape"
                ) {

                    imageModal.classList.remove(
                        "show"
                    );

                }

            }
        );

    }



    /* ==================================================
       CONTACT FORM
    ================================================== */


    const contactForm =
        document.getElementById(
            "contactForm"
        );


    const formStatus =
        document.getElementById(
            "form-status"
        );


    if (contactForm) {


        contactForm.addEventListener(
            "submit",
            async function (event) {


                event.preventDefault();


                console.log(
                    "Contact form submitted"
                );


                const formData =
                    new FormData(
                        contactForm
                    );


                if (formStatus) {

                    formStatus.textContent =
                        "Sending...";

                }


                try {


                    const response =
                        await fetch(
                            "https://formspree.io/f/xdenavpl",
                            {
                                method: "POST",

                                body: formData,

                                headers: {
                                    "Accept":
                                        "application/json"
                                }
                            }
                        );


                    if (response.ok) {


                        if (formStatus) {

                            formStatus.textContent =
                                "Message sent successfully!";

                        }


                        contactForm.reset();


                    } else {


                        const data =
                            await response.json();


                        console.log(
                            "Formspree error:",
                            data
                        );


                        if (
                            data.errors &&
                            formStatus
                        ) {


                            formStatus.textContent =
                                data.errors
                                    .map(
                                        error =>
                                            error.message
                                    )
                                    .join(", ");


                        } else if (
                            formStatus
                        ) {


                            formStatus.textContent =
                                "Something went wrong. Please try again.";

                        }

                    }


                } catch (error) {


                    console.error(
                        "Error:",
                        error
                    );


                    if (formStatus) {

                        formStatus.textContent =
                            "Unable to send message. Please try again.";

                    }

                }

            }
        );

    }

});