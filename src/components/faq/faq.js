
// ==========================================================================
// Módulo: Acordeón de Preguntas Frecuentes (FAQ)
// ==========================================================================
function initFaqAccordion() {
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
        const questionBtn = item.querySelector(".faq-question");
        if (!questionBtn) return;

        questionBtn.addEventListener("click", () => {
            const isOpen = item.classList.contains("active");

            // Cerrar otros ítems para mantener efecto acordeón pulcro
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove("active");
                    const otherBtn = otherItem.querySelector(".faq-question");
                    if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
                }
            });

            if (isOpen) {
                item.classList.remove("active");
                questionBtn.setAttribute("aria-expanded", "false");
            } else {
                item.classList.add("active");
                questionBtn.setAttribute("aria-expanded", "true");
            }
        });
    });
}
