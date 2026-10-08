
// ==========================================================================
// Módulo: Pantalla de Carga (Loader)
// ==========================================================================
function initLoader() {
    if (typeof gsap === "undefined" || typeof TextPlugin === "undefined") return;

    gsap.registerPlugin(TextPlugin);

    const loaderWrapper = document.getElementById("loader-wrapper");
    const percentText = document.querySelector(".percent");

    if (loaderWrapper && percentText) {
        const tl = gsap.timeline({
            onComplete: () => {
                gsap.to(loaderWrapper, {
                    opacity: 0,
                    duration: 0.3,
                    ease: "power2.inOut",
                    onComplete: () => loaderWrapper.remove()
                });
            }
        });

        const count = { value: 0 };
        tl.to(".bar", { duration: 0.9, width: "100%", ease: "power1.inOut" })
          .to(count, {
              duration: 0.9,
              value: 100,
              ease: "power1.inOut",
              onUpdate: () => {
                  percentText.textContent = Math.round(count.value) + "%";
              }
          }, "<");
    }
}
