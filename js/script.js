
// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function() {

        navLinks.classList.toggle("active");

    });

}


// CLOSE MOBILE MENU AFTER CLICKING A LINK

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (navLinks) {
            navLinks.classList.remove("active");
        }

    });

});


// =====================================
// 2. AUTOMATIC CURRENT YEAR
// =====================================

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}


// =====================================
// 3. BACK TO TOP BUTTON
// =====================================

const topBtn = document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", function() {

        if (window.scrollY > 300) {

            topBtn.style.display = "block";

        } else {

            topBtn.style.display = "none";

        }

    });


    topBtn.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// =====================================
// 4. PROJECT CATEGORY FILTER
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");

const projectCards = document.querySelectorAll(".portfolio-project");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get selected category
        const selectedFilter = button.dataset.filter;

        // Remove active class from all buttons
        filterButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });

        // Highlight selected button
        button.classList.add("active");

        // Show matching projects
        projectCards.forEach(function(card) {

            const category = card.dataset.category;

            if (
                selectedFilter === "all" ||
                selectedFilter === category
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


// =====================================
// 5. CONTACT FORM
// =====================================

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Collect form information
        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const message = document.getElementById("message").value.trim();


        // Check empty fields
        if (!name || !email || !subject || !message) {

            formStatus.textContent =
                "Please complete all fields.";

            return;

        }


        // Prepare email message
        const recipient = "zebibaakmel546@gmail.com";

        const emailSubject = encodeURIComponent(subject);

        const emailBody = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );


        // Open the visitor's email application
        const mailtoLink =
            "mailto:" + recipient +
            "?subject=" + emailSubject +
            "&body=" + emailBody;


        formStatus.textContent =
            "Opening your email application. Please send the prepared message there.";

        window.location.href = mailtoLink;

    });

}
