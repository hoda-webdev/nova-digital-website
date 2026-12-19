// Select menu elements
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

// Close mobile menu
function closeMenu() {
    navMenu.classList.remove("active");

    menuToggle.setAttribute("aria-label", "Open menu");
    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.textContent = "☰";
}

// Open and close mobile menu
menuToggle.addEventListener("click", function () {

    const isOpen = navMenu.classList.contains("active");

    if (isOpen) {
        closeMenu();
    } else {
        navMenu.classList.add("active");
        menuToggle.setAttribute("aria-label", "Close menu");

        menuToggle.setAttribute("aria-expanded", "true");

        menuToggle.textContent = "✕";
    }

});

// Close menu after clicking a link
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", closeMenu);

});

// Close menu when clicking outside
document.addEventListener("click", function (event) {

    const clickedOutside =
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target);

    if (navMenu.classList.contains("active") && clickedOutside) {
        closeMenu();
    }

});

// Close menu with Escape key
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeMenu();
    }

});
// Select contact form elements
const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

contactForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const userName = document.querySelector("#name").value.trim();
    const userEmail = document.querySelector("#email").value.trim();
    const userMessage = document.querySelector("#message").value.trim();

    // Check empty fields
    if (
        userName === "" ||
        userEmail === "" ||
        userMessage === ""
    ) {
        formMessage.textContent = "Please fill in all fields.";
        formMessage.className = "error-message";
        return;
    }

    // Create email pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Check email format
    if (!emailPattern.test(userEmail)) {
        formMessage.textContent = "Please enter a valid email address.";
        formMessage.className = "error-message";
        return;
    }

    // Select submit button
    const submitButton = contactForm.querySelector('button[type="submit"]');

    // Prevent multiple submissions
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    try {

        // Send form data to Formspree
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {

            formMessage.textContent = "Your message has been sent successfully!";
            formMessage.className = "success-message";

            // Clear form fields
            contactForm.reset();

        } else {

            formMessage.textContent = "Sorry, something went wrong. Please try again.";
            formMessage.className = "error-message";

        }

    } catch (error) {

        formMessage.textContent = "Unable to send your message. Please check your connection and try again.";
        formMessage.className = "error-message";

    }

    // Enable submit button again
    submitButton.disabled = false;
    submitButton.textContent = "Send Message ↗️";

});
// Select Service Cards
const serviceCards = document.querySelectorAll(".service-box");

// Check browser support
if ("IntersectionObserver" in window) {

    // Create Intersection Observer
    const serviceObserver = new IntersectionObserver(function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.2
    });

    // Observe Service Cards
    serviceCards.forEach(function (card) {

        card.classList.add("reveal");


        serviceObserver.observe(card);

    });

} else {

    // Show cards in unsupported browsers
    serviceCards.forEach(function (card) {

        card.classList.add("visible");

    });

}