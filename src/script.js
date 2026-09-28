document.addEventListener("DOMContentLoaded", () => {

    // Background (Efecto espacial con partículas adaptativo y responsive)
    if (typeof gsap !== "undefined") {
        const spaceContainer = document.getElementById("space-container");
        if (spaceContainer) {
            let particles = [];
            let resizeTimeout;

            const createParticles = () => {
                // Limpiar partículas anteriores si existen
                spaceContainer.innerHTML = "";
                particles = [];

                // Cantidad adaptativa según el tamaño de la pantalla
                const isMobile = window.innerWidth <= 768;
                const isTablet = window.innerWidth > 768 && window.innerWidth <= 1024;
                const particleCount = isMobile ? 65 : isTablet ? 100 : 150;

                for (let i = 0; i < particleCount; i++) {
                    const particle = document.createElement("div");
                    particle.classList.add("particle");

                    // Tamaño aleatorio para la partícula
                    const size = gsap.utils.random(1.5, isMobile ? 4 : 5.5);

                    // Posicionar de manera uniforme en % de viewport
                    const posX = gsap.utils.random(0, window.innerWidth);
                    const posY = gsap.utils.random(0, window.innerHeight);

                    gsap.set(particle, {
                        x: posX,
                        y: posY,
                        width: size,
                        height: size,
                        opacity: gsap.utils.random(0.2, 0.95)
                    });

                    spaceContainer.appendChild(particle);
                    particles.push(particle);

                    // Animación de estrellas suave
                    gsap.to(particle, {
                        opacity: gsap.utils.random(0.1, 0.4),
                        scale: gsap.utils.random(0.7, 1.3),
                        x: "+=" + gsap.utils.random(-6, 6),
                        y: "+=" + gsap.utils.random(-6, 6),
                        duration: gsap.utils.random(3, 8),
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                        delay: gsap.utils.random(0, 3)
                    });
                }
            };

            createParticles();

            // Reajustar partículas al redimensionar la ventana o rotar el dispositivo
            window.addEventListener("resize", () => {
                clearTimeout(resizeTimeout);
                resizeTimeout = setTimeout(() => {
                    createParticles();
                }, 250);
            });
        }
    }

    // Efecto de apertura (Loader) y animación de texto
    if (typeof gsap !== "undefined" && typeof TextPlugin !== "undefined") {
        gsap.registerPlugin(TextPlugin);

        const loaderWrapper = document.getElementById("loader-wrapper");
        const percentText = document.querySelector(".percent");

        if (loaderWrapper && percentText) {
            // Progress bar counter
            const tl = gsap.timeline({
                onComplete: () => {
                    // Desvanecer el loader al terminar
                    gsap.to(loaderWrapper, {
                        opacity: 0,
                        duration: 0.3,
                        ease: "power2.inOut",
                        onComplete: () => {
                            loaderWrapper.remove();

                        }
                    });
                }
            });

            const count = { value: 0 };
            tl.to(".bar", { duration: 1, width: "100%", ease: "power1.inOut" })
                .to(count, {
                    duration: 1,
                    value: 100,
                    ease: "power1.inOut",
                    onUpdate: () => {
                        percentText.textContent = Math.round(count.value) + "%";
                    }
                }, "<");
        }
    }

    // Header Sticky con scroll
    const header = document.querySelector("header");
    if (header) {
        const toggleHeaderScrolled = () => {
            if (window.scrollY > 20) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        };

        window.addEventListener("scroll", toggleHeaderScrolled);
        toggleHeaderScrolled();
    }

    // Menú Hamburguesa
    const hamburgerBtn = document.getElementById("hamburger-btn");
    const navMenu = document.getElementById("nav-menu");

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener("click", () => {
            hamburgerBtn.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        const navLinks = navMenu.querySelectorAll("a");
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                hamburgerBtn.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });
    }

    // Giro en cilindro 3D y procesamiento al enviar formulario
    const contactForm = document.getElementById("contact-form");
    const cylinderWrapper = document.getElementById("cylinder-wrapper");
    let autoReturnTimeout;
    let timeout = 5000

    if (contactForm && cylinderWrapper) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault(); // para que no recargue la página

            // Obtener valores actualizados al enviar el formulario
            const nombre = document.getElementById("nombre").value;
            const email = document.getElementById("email").value;
            const mensaje = document.getElementById("mensaje").value;

            // Mostrar los datos en consola
            console.log("Datos del formulario enviados:", {
                nombre,
                email,
                mensaje
            });

            // Girar tarjeta tras el envío
            cylinderWrapper.classList.add("flipped");

            // Volver a dar la vuelta automáticamente a los 5 segundos
            clearTimeout(autoReturnTimeout);
            autoReturnTimeout = setTimeout(() => {
                cylinderWrapper.classList.remove("flipped");
                contactForm.reset();
            }, timeout);
        });
    }

    // Efecto de brillo (shine) en el botón al pasar el ratón
    const btnSubmit = document.getElementById("btn-submit");
    if (btnSubmit) {
        btnSubmit.addEventListener("mouseenter", () => {
            if (typeof gsap !== "undefined") {
                const overlay = document.createElement("span");
                overlay.style.cssText = "position:absolute;top:0;left:-100%;width:60%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent);pointer-events:none;";
                btnSubmit.appendChild(overlay);
                gsap.to(overlay, { left: "200%", duration: 0.6, ease: "power1.inOut", onComplete: () => overlay.remove() });
            }
        });
    }

    // Efecto interactivo: Expansión deslizante de tarjeta de profesor en el grid
    const teachersContainer = document.getElementById("teachers-container");
    const teacherCards = document.querySelectorAll(".teacher-card");

    if (teachersContainer && teacherCards.length > 0) {
        let activeCard = null;
        let originalRect = null;
        let isAnimating = false;

        const openCard = (card) => {
            if (isAnimating || card.classList.contains("expanded")) return;
            isAnimating = true;
            activeCard = card;

            // Medir dimensiones y posición relativas al contenedor antes de expandir
            const containerRect = teachersContainer.getBoundingClientRect();
            const cardRect = card.getBoundingClientRect();

            originalRect = {
                left: cardRect.left - containerRect.left,
                top: cardRect.top - containerRect.top,
                width: cardRect.width,
                height: cardRect.height
            };

            // Asegurar que el contenedor mantenga su altura completa durante la animación
            const containerHeight = Math.max(teachersContainer.offsetHeight, 360);
            teachersContainer.style.height = containerHeight + "px";
            teachersContainer.classList.add("has-expanded");
            card.classList.add("expanded");

            const closeBtn = card.querySelector(".close-teacher-btn");
            const expandedContent = card.querySelector(".teacher-expanded-content");

            if (typeof gsap !== "undefined") {
                // Efecto deslizante FLIP desde la posición en el grid hacia todo el contenedor
                gsap.fromTo(card,
                    {
                        left: originalRect.left,
                        top: originalRect.top,
                        width: originalRect.width,
                        height: originalRect.height
                    },
                    {
                        left: 0,
                        top: 0,
                        width: "100%",
                        height: "100%",
                        duration: 0.45,
                        ease: "power3.out",
                        onComplete: () => {
                            isAnimating = false;
                        }
                    }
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

            // Añadir clase de cierre para ocultar inmediatamente el contenido expandido y evitar bugs visuales
            card.classList.add("closing");

            if (typeof gsap !== "undefined" && originalRect) {
                gsap.to(card, {
                    left: originalRect.left,
                    top: originalRect.top,
                    width: originalRect.width,
                    height: originalRect.height,
                    padding: 0,
                    gap: 0,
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

        // Cerrar con Escape
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && activeCard) {
                closeCard(activeCard);
            }
        });
    }

    // ==========================================================================
    // Carrusel Interactivo de Opiniones con Enfoque Central y Desenfoque Lateral
    // ==========================================================================
    const opinionCards = document.querySelectorAll(".opinion-card");
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    const dots = document.querySelectorAll(".carousel-dots .dot");
    const carouselTrack = document.getElementById("carousel-track");

    if (opinionCards.length > 0) {
        let currentIndex = 0;
        const total = opinionCards.length;

        const updateCarousel = (index) => {
            // Normalizar índice cíclico
            currentIndex = ((index % total) + total) % total;

            opinionCards.forEach((card, i) => {
                // Limpiar estados previos
                card.classList.remove("card-active", "card-prev", "card-next", "card-hidden");

                const diff = ((i - currentIndex) % total + total) % total;

                if (diff === 0) {
                    // Elemento central: Nítido y enfocado
                    card.classList.add("card-active");
                } else if (diff === 1) {
                    // Elemento derecho: Borroso y en segundo plano
                    card.classList.add("card-next");
                } else if (diff === total - 1) {
                    // Elemento izquierdo: Borroso y en segundo plano
                    card.classList.add("card-prev");
                } else {
                    // Elementos restantes ocultos
                    card.classList.add("card-hidden");
                }
            });

            // Actualizar indicadores / dots
            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === currentIndex);
            });
        };

        // Navegación con botones
        if (prevBtn) {
            prevBtn.addEventListener("click", () => updateCarousel(currentIndex - 1));
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", () => updateCarousel(currentIndex + 1));
        }

        // Navegación con dots
        dots.forEach(dot => {
            dot.addEventListener("click", () => {
                const targetIndex = parseInt(dot.getAttribute("data-index"), 10);
                if (!isNaN(targetIndex)) {
                    updateCarousel(targetIndex);
                }
            });
        });

        // Clic directo sobre tarjeta lateral para enfocarla
        opinionCards.forEach(card => {
            card.addEventListener("click", () => {
                if (card.classList.contains("card-prev")) {
                    updateCarousel(currentIndex - 1);
                } else if (card.classList.contains("card-next")) {
                    updateCarousel(currentIndex + 1);
                }
            });
        });

        // Soporte para gestos táctiles (Swipe) en móvil
        if (carouselTrack) {
            let startX = 0;
            let endX = 0;

            carouselTrack.addEventListener("touchstart", (e) => {
                startX = e.changedTouches[0].screenX;
            }, { passive: true });

            carouselTrack.addEventListener("touchend", (e) => {
                endX = e.changedTouches[0].screenX;
                const threshold = 40;
                if (startX - endX > threshold) {
                    updateCarousel(currentIndex + 1); // Deslizar a la izquierda -> siguiente
                } else if (endX - startX > threshold) {
                    updateCarousel(currentIndex - 1); // Deslizar a la derecha -> anterior
                }
            }, { passive: true });
        }

        // Inicializar estado del carrusel
        updateCarousel(0);
    }

    // ==========================================================================
    // Acordeón de Preguntas Frecuentes (FAQ Desplegable)
    // ==========================================================================
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
        const questionBtn = item.querySelector(".faq-question");

        if (questionBtn) {
            questionBtn.addEventListener("click", () => {
                const isOpen = item.classList.contains("active");

                // Cerrar cualquier otra pregunta abierta para un efecto acordeón pulcro
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove("active");
                        const otherBtn = otherItem.querySelector(".faq-question");
                        if (otherBtn) {
                            otherBtn.setAttribute("aria-expanded", "false");
                        }
                    }
                });

                // Alternar el estado del ítem pulsado
                if (isOpen) {
                    item.classList.remove("active");
                    questionBtn.setAttribute("aria-expanded", "false");
                } else {
                    item.classList.add("active");
                    questionBtn.setAttribute("aria-expanded", "true");
                }
            });
        }
    });
});