
// ==========================================================================
// Módulo: Carrusel Interactivo de Opiniones
// ==========================================================================
function initOpinionesCarousel() {
    const opinionCards = document.querySelectorAll(".opinion-card");
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    const dots = document.querySelectorAll(".carousel-dots .dot");
    const carouselTrack = document.getElementById("carousel-track");

    if (opinionCards.length === 0) return;

    let currentIndex = 0;
    const total = opinionCards.length;

    const updateCarousel = (index) => {
        currentIndex = ((index % total) + total) % total;

        opinionCards.forEach((card, i) => {
            card.classList.remove("card-active", "card-prev", "card-next", "card-hidden");

            const diff = ((i - currentIndex) % total + total) % total;

            if (diff === 0) {
                card.classList.add("card-active");
            } else if (diff === 1) {
                card.classList.add("card-next");
            } else if (diff === total - 1) {
                card.classList.add("card-prev");
            } else {
                card.classList.add("card-hidden");
            }
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentIndex);
        });
    };

    if (prevBtn) prevBtn.addEventListener("click", () => updateCarousel(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => updateCarousel(currentIndex + 1));

    dots.forEach(dot => {
        dot.addEventListener("click", () => {
            const targetIndex = parseInt(dot.getAttribute("data-index"), 10);
            if (!isNaN(targetIndex)) updateCarousel(targetIndex);
        });
    });

    opinionCards.forEach(card => {
        card.addEventListener("click", () => {
            if (card.classList.contains("card-prev")) updateCarousel(currentIndex - 1);
            else if (card.classList.contains("card-next")) updateCarousel(currentIndex + 1);
        });
    });

    if (carouselTrack) {
        let startX = 0;
        carouselTrack.addEventListener("touchstart", (e) => {
            startX = e.changedTouches[0].screenX;
        }, { passive: true });

        carouselTrack.addEventListener("touchend", (e) => {
            const endX = e.changedTouches[0].screenX;
            const threshold = 40;
            if (startX - endX > threshold) updateCarousel(currentIndex + 1);
            else if (endX - startX > threshold) updateCarousel(currentIndex - 1);
        }, { passive: true });
    }

    updateCarousel(0);
}
