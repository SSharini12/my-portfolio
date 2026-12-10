document.querySelector("#home h1").textContent = "Welcome, I'm Sharini!";
const exploreButton = document.querySelector("#exploreBtn");

exploreButton.addEventListener("click", function() {
    alert("Let's explore my projects! ✨");
});
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
    });
});
const typingText = document.querySelector("#typing-text");

const phrases = [
    "Computer Science Student",
    "Curious Learner",
    "Aspiring Cloud Engineer"
];

let phraseIndex = 0;
let characterIndex = 0;

function typeText() {
    if (characterIndex < phrases[phraseIndex].length) {
        typingText.textContent += phrases[phraseIndex].charAt(characterIndex);
        characterIndex++;
        setTimeout(typeText, 100);
    } else {
        setTimeout(eraseText, 1500);
    }
}

function eraseText() {
    if (characterIndex > 0) {
        typingText.textContent = phrases[phraseIndex].substring(0, characterIndex - 1);
        characterIndex--;
        setTimeout(eraseText, 50);
    } else {
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeText, 500);
    }
}

typingText.textContent = "";
typeText();
const backToTopButton = document.querySelector("#backToTop");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }
});

backToTopButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
const menuToggle = document.querySelector("#menuToggle");
const navMenu = document.querySelector("nav ul");

menuToggle.onclick = function() {
    if (navMenu.style.display === "flex") {
        navMenu.style.display = "none";
        menuToggle.textContent = "☰";
    } else {
        navMenu.style.display = "flex";
        navMenu.style.flexDirection = "column";
        menuToggle.textContent = "✕";
    }
};
const mobileNavLinks = document.querySelectorAll("nav ul li a");

mobileNavLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navMenu.style.display = "none";
        menuToggle.textContent = "☰";
    });
});