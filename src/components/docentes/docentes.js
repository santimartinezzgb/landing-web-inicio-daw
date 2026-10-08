
// ==========================================================================
// Módulo: Tarjetas Interactivas de Docentes (Expansión FLIP)
// ==========================================================================
function initTeachers() {
    const teachersContainer = document.getElementById("teachers-container");
    const teacherCards = document.querySelectorAll(".teacher-card");

    if (!teachersContainer || teacherCards.length === 0) return;

    let activeCard = null;
    let originalRect = null;
    let isAnimating = false;

    const openCard = (card) => {
        if (isAnimating || card.classList.contains("expanded")) return;
        isAnimating = true;
        activeCard = card;

        const containerRect = teachersContainer.getBoundingClientRect();
        const cardRect = card.getBoundingClientRect();

        originalRect = {
            left: cardRect.left - containerRect.left,
            top: cardRect.top - containerRect.top,
            width: cardRect.width,
            height: cardRect.height
        };

        const containerHeight = Math.max(teachersContainer.offsetHeight, 360);
        teachersContainer.style.height = containerHeight + "px";
        teachersContainer.classList.add("has-expanded");
        card.classList.add("expanded");

        const closeBtn = card.querySelector(".close-teacher-btn");
        const expandedContent = card.querySelector(".teacher-expanded-content");

        if (typeof gsap !== "undefined") {
            gsap.fromTo(card,
                { left: originalRect.left, top: originalRect.top, width: originalRect.width, height: originalRect.height },
                { left: 0, top: 0, width: "100%", height: "100%", duration: 0.45, ease: "power3.out", onComplete: () => { isAnimating = false; } }
            );

            if (closeBtn) {
                gsap.fromTo(closeBtn,
                    { opacity: 0, scale: 0.4, rotation: -90 },
                    { opacity: 1, scale: 1, rotation: 0, duration: 0.35, delay: 0.2, ease: "back.out(1.7)" }
                );
            }

            if (expandedContent) {
                gsap.fromTo(expandedContent,
                    { opacity: 0, y: 15 },
                    { opacity: 1, y: 0, duration: 0.35, delay: 0.15, ease: "power2.out" }
                );
            }
        } else {
            isAnimating = false;
        }
    };

    const closeCard = (card) => {
        if (isAnimating || !card.classList.contains("expanded")) return;
        isAnimating = true;
        card.classList.add("closing");

        if (typeof gsap !== "undefined" && originalRect) {
            gsap.to(card, {
                left: originalRect.left,
                top: originalRect.top,
                width: originalRect.width,
                height: originalRect.height,
                duration: 0.35,
                ease: "power2.inOut",
                onComplete: () => {
                    card.classList.remove("expanded", "closing");
                    teachersContainer.classList.remove("has-expanded");
                    teachersContainer.style.height = "";
                    gsap.set(card, { clearProps: "all" });
                    activeCard = null;
                    originalRect = null;
                    isAnimating = false;
                }
            });
        } else {
            card.classList.remove("expanded", "closing");
            teachersContainer.classList.remove("has-expanded");
            teachersContainer.style.height = "";
            activeCard = null;
            originalRect = null;
            isAnimating = false;
        }
    };

    teacherCards.forEach(card => {
        card.addEventListener("click", () => {
            if (!card.classList.contains("expanded")) {
                openCard(card);
            }
        });

        const closeBtn = card.querySelector(".close-teacher-btn");
        if (closeBtn) {
            closeBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                closeCard(card);
            });
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && activeCard) {
            closeCard(activeCard);
        }
    });
}
