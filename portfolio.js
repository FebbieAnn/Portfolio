
window.addEventListener("load", function () {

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
