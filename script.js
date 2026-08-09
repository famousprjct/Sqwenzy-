// =========================
// Elements
// =========================
const exploreBtn = document.getElementById("exploreBtn");
const portfolioBtn = document.getElementById("portfolioBtn");
const products = document.getElementById("products");
const portfolio = document.getElementById("portfolio");

const menu = document.getElementById("menu");
const menuButton = document.getElementById("menuButton");
const navLinks = document.querySelectorAll("#menu a[href^='#']");

// Smooth-scrolls to a section (waits a tick in case it was just revealed)
function scrollToSection(href) {
    const target = document.querySelector(href);
    if (target) {
        requestAnimationFrame(function () {
            target.scrollIntoView({ behavior: "smooth" });
        });
    }
}

// Active-nav highlight is ONLY used for Home & Portfolio
function setActiveNav(href) {
    navLinks.forEach(function (link) {
        link.classList.remove("active");
    });
    const match = document.querySelector('#menu a[href="' + href + '"]');
    if (match) {
        match.classList.add("active");
    }
}

// =========================
// Home
// =========================
function goHome() {
    products.classList.remove("show");
    portfolio.classList.remove("show");
    setActiveNav("#");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// =========================
// Portfolio (toggle feature: hides Products, highlights nav)
// =========================
function openPortfolio() {
    portfolio.classList.add("show");
    products.classList.remove("show");
    setActiveNav("#portfolio");
    scrollToSection("#portfolio");
}

// =========================
// Products (plain reveal, no active-nav highlight)
// =========================
function openProducts() {
    products.classList.add("show");
    portfolio.classList.remove("show");
    scrollToSection("#products");
}

exploreBtn.onclick = openProducts;
portfolioBtn.onclick = openPortfolio;

navLinks.forEach(function (link) {
    const href = link.getAttribute("href");

    link.onclick = function (e) {
        e.preventDefault();
        menu.classList.remove("active");

        if (href === "#") {
            goHome();
        } else if (href === "#portfolio") {
            openPortfolio();
        } else if (href === "#products") {
            openProducts();
        } else {
            // About, Contact: plain scroll, no toggle feature
            scrollToSection(href);
        }
    };
});

// Home is active by default on page load
setActiveNav("#");

// =========================
// Hamburger Menu
// =========================
menuButton.onclick = function () {
    menu.classList.toggle("active");
};

// =========================
// Contact Form
// =========================
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.onsubmit = function (e) {
    e.preventDefault();
    formStatus.textContent = "Thanks! Your message has been sent.";
    contactForm.reset();
};
