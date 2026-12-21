
// Close mobile navbar when a navigation link is clicked
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navbarCollapse = document.querySelector(".navbar-collapse");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        if (navbarCollapse && navbarCollapse.classList.contains("show")) {
            const navbarToggle = document.querySelector(".navbar-toggler");
            navbarToggle.click();
        }
    });
});

// Highlight active navbar link while scrolling
const sections = document.querySelectorAll("section[id]");

function updateActiveLink() {
    let currentSection = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);

// Project detail popups
document.querySelectorAll("[data-open]").forEach((button) => {
    button.addEventListener("click", () => document.getElementById(button.dataset.open).showModal());
});
document.querySelectorAll(".project-dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
        // close on the X button or on the dark backdrop
        if (event.target === dialog || event.target.closest(".dialog-close")) dialog.close();
    });
});

// Fade cards in as they scroll into view
const revealer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        e.target.style.transitionDelay = `${i * 0.12}s`;
        e.target.classList.add("show");
        // drop the delay afterwards so hover reacts at once
        setTimeout(() => (e.target.style.transitionDelay = ""), 900);
        revealer.unobserve(e.target);
    });
}, { threshold: 0.15 });
document.querySelectorAll(".section-heading, .glow-card, .skill-card, .project-card").forEach((el) => {
    el.classList.add("reveal");
    revealer.observe(el);
});
