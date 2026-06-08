// Resume Download
function downloadResume() {
    window.location.href = "./Keerthana_Resume.pdf";
}

// Hire Me Button
function sendMail() {
    window.location.href =
    "mailto:keerthanat733@gmail.com?subject=Job Opportunity";
}

// Active Navbar Highlight on Scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

}); 