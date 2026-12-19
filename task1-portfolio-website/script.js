
/* Navigation, filtering and interactive features */


// ==========================================
// 1. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const header = document.querySelector(".header");


// Function to close the mobile menu
function closeMobileMenu() {

    if (!menuToggle || !navMenu) return;

    navMenu.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

}


// Function to open or close the mobile menu
if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // Close menu when a navigation link is clicked
    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            closeMobileMenu();

        });

    });


    // Close menu when clicking outside the navigation
    document.addEventListener("click", (event) => {

        const clickedInsideHeader = header && header.contains(event.target);

        if (!clickedInsideHeader) {

            closeMobileMenu();

        }

    });


    // Close menu when Escape key is pressed
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            closeMobileMenu();

            menuToggle.focus();

        }

    });


    // Close mobile menu when switching to desktop layout
    window.addEventListener("resize", () => {

        if (window.innerWidth > 767) {

            closeMobileMenu();

        }

    });

}


// ==========================================
// 2. PROJECT FILTERING
// ==========================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");


filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // Get selected category
        const selectedFilter = button.getAttribute("data-filter");


        // Update active filter button
        filterButtons.forEach((btn) => {

            btn.classList.remove("active");

            btn.setAttribute("aria-pressed", "false");

        });


        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");


        // Show or hide projects based on category
        projectCards.forEach((card) => {

            const projectCategory = card.getAttribute("data-category");

            const shouldShow =
                selectedFilter === "all" ||
                selectedFilter === projectCategory;


            card.style.display = shouldShow ? "" : "none";

        });

    });

});


// ==========================================
// 3. ACTIVE NAVIGATION ON SCROLL
// ==========================================

const sections = document.querySelectorAll("main section[id]");


// Function to update the active navigation link
function updateActiveNav(sectionId) {

    navLinks.forEach((link) => {

        const isActive =
            link.getAttribute("href") === `#${sectionId}`;


        link.classList.toggle("active", isActive);


        if (isActive) {

            link.setAttribute("aria-current", "location");

        } else {

            link.removeAttribute("aria-current");

        }

    });

}


// Intersection Observer settings
const observerOptions = {

    root: null,

    rootMargin: "-25% 0px -65% 0px",

    threshold: 0

};


// Observe sections and highlight the corresponding navigation link
if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const currentSectionId = entry.target.id;

                updateActiveNav(currentSectionId);

            }

        });

    }, observerOptions);


    sections.forEach((section) => {

        sectionObserver.observe(section);

    });

}


// Handle the top and bottom of the page
window.addEventListener("scroll", () => {

    const scrollPosition = window.scrollY + window.innerHeight;

    const pageHeight = document.documentElement.scrollHeight;


    // Highlight Home when at the top
    if (window.scrollY < 100) {

        updateActiveNav("home");

    }


    // Highlight Contact when reaching the bottom
    else if (scrollPosition >= pageHeight - 5) {

        updateActiveNav("contact");

    }

});


// ==========================================
// 4. DYNAMIC COPYRIGHT YEAR
// ==========================================

const currentYear = document.getElementById("current-year");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


// ==========================================
// 5. CONSOLE MESSAGE
// ==========================================

console.log("Welcome to Harshini Y's Portfolio!");

console.log("Portfolio JavaScript loaded successfully.");
