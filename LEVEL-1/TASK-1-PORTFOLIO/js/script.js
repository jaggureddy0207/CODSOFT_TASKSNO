// ===============================
// PORTFOLIO JAVASCRIPT
// ===============================


// Select all navigation links

const navLinks = document.querySelectorAll(".nav-links a");


// Add smooth scrolling to navigation links

navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// Console message

console.log("Jagadeeswari Portfolio Loaded Successfully!");