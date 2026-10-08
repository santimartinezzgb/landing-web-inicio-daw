
// ==========================================================================
// Módulo: Formulario de Contacto 3D y Conexión Backend
// ==========================================================================
function initContactForm() {
    const contactForm = document.getElementById("contact-form");
    const cylinderWrapper = document.getElementById("cylinder-wrapper");
    const btnSubmit = document.getElementById("btn-submit");
    let autoReturnTimeout;
    const timeout = 5000;

    if (btnSubmit && typeof gsap !== "undefined") {
        btnSubmit.addEventListener("mouseenter", () => {
            const overlay = document.createElement("span");
            overlay.style.cssText = "position:absolute;top:0;left:-100%;width:60%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent);pointer-events:none;";
            btnSubmit.appendChild(overlay);
            gsap.to(overlay, { left: "200%", duration: 0.6, ease: "power1.inOut", onComplete: () => overlay.remove() });
        });
    }

    if (contactForm && cylinderWrapper) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const originalBtnText = btnSubmit ? btnSubmit.textContent : "Enviar";

            const nombre = document.getElementById("nombre")?.value.trim();
            const email = document.getElementById("email")?.value.trim();
            const mensaje = document.getElementById("mensaje")?.value.trim();

            if (!nombre || !email || !mensaje) {
                alert("Por favor, completa todos los campos del formulario.");
                return;
            }

            if (btnSubmit) {
                btnSubmit.disabled = true;
                btnSubmit.textContent = "Enviando...";
            }

            try {
                const response = await fetch("/backend/enviar.php", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({ nombre, email, mensaje })
                });

                const data = await response.json();

                if (response.ok && data.success) {
                    console.log("Solicitud guardada en MongoDB Atlas:", data);

                    // Giro 3D hacia la cara de éxito
                    cylinderWrapper.classList.add("flipped");

                    clearTimeout(autoReturnTimeout);
                    autoReturnTimeout = setTimeout(() => {
                        cylinderWrapper.classList.remove("flipped");
                        contactForm.reset();
                    }, timeout);
                } else {
                    alert("⚠️ " + (data.message || "No se pudo procesar la solicitud. Inténtalo de nuevo."));
                }
            } catch (err) {
                console.error("Error de conexión al enviar el formulario:", err);
                alert("⚠️ Error de conexión con el servidor. Verifica que los servicios estén activos.");
            } finally {
                if (btnSubmit) {
                    btnSubmit.disabled = false;
                    btnSubmit.textContent = originalBtnText;
                }
            }
        });
    }
}
