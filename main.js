
/* =========================================
   HANGUL WORLD
   Main JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // GLOBAL LANGUAGE SETTINGS
    // =====================================

    const languageSelect = document.getElementById("languageSelect");

    const savedLanguage = localStorage.getItem("hangul_language") || "en";

    function setLanguage(language) {

        const selectedLanguage = language === "ko" ? "ko" : "en";

        // Save language preference
        localStorage.setItem("hangul_language", selectedLanguage);

        // Update document language
        document.documentElement.lang = selectedLanguage;

        // Update body language
        document.body.dataset.language = selectedLanguage;

        // Update selector
        if (languageSelect) {
            languageSelect.value = selectedLanguage;
        }

        // Translate all elements
        const translatableElements = document.querySelectorAll(
            "[data-en][data-ko]"
        );

        translatableElements.forEach(element => {

            const translatedText = element.dataset[selectedLanguage];

            if (translatedText !== undefined) {
                element.textContent = translatedText;
            }

        });

        // Update page title
        document.title = selectedLanguage === "ko"
            ? "한글 월드 | 재미있게 한국어 배우기"
            : "Hangul World | Learn Korean with Fun";

    }


    // Apply saved language
    setLanguage(savedLanguage);


    // Listen for language changes
    if (languageSelect) {

        languageSelect.addEventListener("change", (event) => {

            setLanguage(event.target.value);

        });

    }


    // =====================================
    // NAVIGATION ACTIVE STATE
    // =====================================

    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {

            link.classList.add("active");

        } else {

            link.classList.remove("active");

        }

    });


    // =====================================
    // FEATURE CARD INTERACTIONS
    // =====================================

    const featureCards = document.querySelectorAll(".feature-card");

    featureCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.zIndex = "2";

        });

        card.addEventListener("mouseleave", () => {

            card.style.zIndex = "1";

        });

    });


    // =====================================
    // LEARNING PATH INTERACTIONS
    // =====================================

    const levelItems = document.querySelectorAll(".level-item");

    levelItems.forEach(level => {

        level.addEventListener("click", () => {

            if (level.classList.contains("locked")) {

                level.animate(
                    [
                        { transform: "translateX(0)" },
                        { transform: "translateX(-4px)" },
                        { transform: "translateX(4px)" },
                        { transform: "translateX(0)" }
                    ],
                    {
                        duration: 300,
                        iterations: 1
                    }
                );

            }

        });

    });


    // =====================================
    // HERO BUTTON FEEDBACK
    // =====================================

    const primaryButton = document.querySelector(".primary-button");

    if (primaryButton) {

        primaryButton.addEventListener("mouseenter", () => {

            primaryButton.style.filter = "brightness(1.05)";

        });

        primaryButton.addEventListener("mouseleave", () => {

            primaryButton.style.filter = "brightness(1)";

        });

    }


    // =====================================
    // SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(
        ".learning-panel, .feature-card"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {

            element.classList.add("reveal-ready");

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("revealed");

        });

    }


    console.log("Hangul World initialized successfully!");

});
// Scroll Reveal

const revealElements = document.querySelectorAll(".reveal-ready");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});