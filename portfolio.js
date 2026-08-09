
window.addEventListener("load", function () {

    const navigation = document.querySelector(".nav");
    const navToggle = document.querySelector(".nav-toggle");

    if (navigation && navToggle) {
        navToggle.addEventListener("click", function () {
            const isOpen = navigation.classList.toggle("open");
            navToggle.setAttribute("aria-expanded", String(isOpen));
            navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
        });

        navigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navigation.classList.remove("open");
                navToggle.setAttribute("aria-expanded", "false");
                navToggle.setAttribute("aria-label", "Open navigation menu");
            });
        });
    }

    /* =========================
       PROJECT IMAGE MODAL
    ========================= */

    const projects = document.querySelectorAll(".project-preview img");

    const imageModal = document.getElementById("imageModal");
    const modalImage = document.getElementById("modalImage");
    const closeModal = document.getElementById("closeModal");


    /* CLICK ANY PROJECT IMAGE */

    projects.forEach(function (image) {

        image.onclick = function () {

            modalImage.src = image.getAttribute("src");
            modalImage.alt = image.alt;

            imageModal.classList.add("show");
            imageModal.setAttribute("aria-hidden", "false");
            closeModal.focus();

        };

    });


    /* CLOSE BUTTON */

    closeModal.onclick = function () {

        imageModal.classList.remove("show");
        imageModal.setAttribute("aria-hidden", "true");

    };


    /* CLICK OUTSIDE IMAGE */

    imageModal.onclick = function (event) {

        if (event.target === imageModal) {

            imageModal.classList.remove("show");
            imageModal.setAttribute("aria-hidden", "true");

        }

    };


    /* ESCAPE KEY */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            imageModal.classList.remove("show");
            imageModal.setAttribute("aria-hidden", "true");

        }

    });


    /* =========================
       CONTACT FORM
    ========================= */

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("form-status");


    if (contactForm) {

        contactForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            console.log("Contact form submitted");


            const formData = new FormData(contactForm);

            formStatus.textContent = "Sending...";


            try {

                const response = await fetch(
                    "https://formspree.io/f/xdenavpl",
                    {
                        method: "POST",
                        body: formData,
                        headers: {
                            "Accept": "application/json"
                        }
                    }
                );


                if (response.ok) {

                    formStatus.textContent =
                        "Message sent successfully!";

                    contactForm.reset();

                } else {

                    const data = await response.json();

                    console.log("Formspree error:", data);


                    if (data.errors) {

                        formStatus.textContent =
                            data.errors
                            .map(error => error.message)
                            .join(", ");

                    } else {

                        formStatus.textContent =
                            "Something went wrong. Please try again.";

                    }

                }


            } catch (error) {

                console.error("Error:", error);

                formStatus.textContent =
                    "Unable to send message. Please try again.";

            }

        });

    }

});
