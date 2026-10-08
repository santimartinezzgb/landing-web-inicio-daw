/**
 * Programa Programando - Frontend Script Principal Modular
 */

// ==========================================================================
// Carga Dinámica de Componentes HTML, CSS y JS
// ==========================================================================
async function loadComponents() {
    const placeholders = Array.from(document.querySelectorAll("[data-include]"));
    
    await Promise.all(
        placeholders.map(async (placeholder) => {
            const filePath = placeholder.getAttribute("data-include");
            try {
                const response = await fetch(filePath);
                if (response.ok) {
                    const html = await response.text();
                    placeholder.outerHTML = html;
                    
                    if (filePath.includes("components/")) {
                        // 1. Cargar CSS dinámicamente
                        const cssPath = filePath.replace(".html", ".css");
                        if (!document.querySelector(`link[href="${cssPath}"]`)) {
                            await new Promise((resolve) => {
                                const link = document.createElement("link");
                                link.rel = "stylesheet";
                                link.href = cssPath;
                                link.onload = resolve;
                                link.onerror = resolve;
                                document.head.appendChild(link);
                            });
                        }

                        // 2. Cargar JS dinámicamente
                        const jsPath = filePath.replace(".html", ".js");
                        // Verificar si existe un JS asociado
                        const jsCheck = await fetch(jsPath, { method: 'HEAD' });
                        if (jsCheck.ok && !document.querySelector(`script[src="${jsPath}"]`)) {
                            await new Promise((resolve) => {
                                const script = document.createElement("script");
                                script.src = jsPath;
                                script.defer = true;
                                script.onload = resolve;
                                script.onerror = resolve;
                                document.body.appendChild(script);
                            });
                        }
                    }
                } else {
                    console.error(`Error al cargar el componente: ${filePath} (Status: ${response.status})`);
                }
            } catch (err) {
                console.error(`Error de red al cargar el componente ${filePath}:`, err);
            }
        })
    );
}

// ==========================================================================
// Inicialización Principal
// ==========================================================================
document.addEventListener("DOMContentLoaded", async () => {
    await loadComponents();
    
    // Ejecutar inicializadores después de cargar todo para evitar flash (FOUC)
    if (typeof initLoader === "function") initLoader();
    if (typeof initNavigation === "function") initNavigation();
    if (typeof initBackgroundParticles === "function") initBackgroundParticles();
    if (typeof initCodeRain === "function") initCodeRain();
    if (typeof initContactForm === "function") initContactForm();
    if (typeof initTeachers === "function") initTeachers();
    if (typeof initOpinionesCarousel === "function") initOpinionesCarousel();
    if (typeof initFaqAccordion === "function") initFaqAccordion();
});