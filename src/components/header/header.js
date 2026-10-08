
// ==========================================================================
// Módulo: Cabecera Sticky y Menú Hamburguesa
// ==========================================================================
function initNavigation() {
    const header = document.querySelector("header");
    const navBar = document.getElementById("header-nav-bar") || header;

    if (navBar) {
        const toggleHeaderScrolled = () => {
            const isScrolled = window.scrollY > 20;
            navBar.classList.toggle("scrolled", isScrolled);
            if (header && header !== navBar) {
                header.classList.toggle("scrolled", isScrolled);
            }
        };
        window.addEventListener("scroll", toggleHeaderScrolled, { passive: true });
        toggleHeaderScrolled();
    }

    const hamburgerBtn = document.getElementById("hamburger-btn");
    const navMenu = document.getElementById("nav-menu");

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener("click", () => {
            hamburgerBtn.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                hamburgerBtn.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });
    }
}

// ==========================================================================
// Módulo: Fondo Espacial con Partículas GSAP
// ==========================================================================
function initBackgroundParticles() {
    if (typeof gsap === "undefined") return;

    const spaceContainer = document.getElementById("space-container");
    if (!spaceContainer) return;

    let particles = [];
    let resizeTimeout;

    const createParticles = () => {
        spaceContainer.innerHTML = "";
        particles = [];

        const isMobile = window.innerWidth <= 768;
        const isTablet = window.innerWidth > 768 && window.innerWidth <= 1024;
        const particleCount = isMobile ? 65 : isTablet ? 100 : 150;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement("div");
            particle.classList.add("particle");

            const size = gsap.utils.random(1.5, isMobile ? 4 : 5.5);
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

    window.addEventListener("resize", () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(createParticles, 250);
    });
}
// ==========================================================================
// Módulo: Lluvia de Código Horizontal (Canvas HTML5 con requestAnimationFrame)
// ==========================================================================
function initCodeRain() {
    const canvases = document.querySelectorAll(".code-rain-canvas, .section-code-canvas");
    if (!canvases || canvases.length === 0) return;

    // Fragmentos de código amplios y realistas en HTML, CSS, JS/TS, Python, SQL y DevOps
    const CODE_SNIPPETS = [
        // JavaScript / TypeScript / React / Node
        "const [courses, setCourses] = useState<Course[]>([]);",
        "export default async function handler(req: NextApiRequest, res: NextApiResponse) {",
        "await Promise.all(tasks.map(t => worker.execute(t)));",
        "const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: '7d' });",
        "import { useEffect, useMemo, useCallback } from 'react';",
        "const response = await fetch('/api/v1/courses', { headers });",
        "const client = new MongoClient(process.env.MONGODB_URI);",
        "const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };",
        "export const routes = createBrowserRouter([{ path: '/', element: <App /> }]);",
        "document.addEventListener('DOMContentLoaded', () => initApp());",
        
        // Python / AI / Machine Learning
        "def train_model(X_train, y_train, epochs=50, lr=0.001):",
        "model = tf.keras.models.Sequential([Dense(128, activation='relu')])",
        "embeddings = genai.embed_content(model='text-embedding-004', content=prompt)",
        "optimizer = torch.optim.AdamW(model.parameters(), lr=3e-4, weight_decay=0.01)",
        "df['sentiment'] = df['review'].apply(lambda x: analyze_sentiment(x))",
        "@app.route('/predict', methods=['POST']) def predict(): return jsonify(res)",
        "accuracy = (predictions == labels).sum().item() / len(labels)",
        "from sklearn.model_selection import train_test_split",
        
        // HTML / CSS / Modern Web
        "<header class='main-header' id='main-header'>",
        "backdrop-filter: blur(20px) saturate(180%); -webkit-backdrop-filter: blur(20px);",
        "display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));",
        ":root { --brand-cyan: #38bdf8; --neon-accent: #a855f7; --bg-glass: rgba(15,23,42,0.85); }",
        "@keyframes streamFlow { from { transform: translateX(0); } to { transform: translateX(-50%); } }",
        "<canvas class='section-code-canvas'></canvas>",
        "box-shadow: 0 20px 40px -15px rgba(2, 132, 199, 0.35);",
        
        // SQL / Cloud / DevOps
        "SELECT id, title, instructor, rating FROM courses WHERE active = true ORDER BY rating DESC;",
        "await prisma.course.findMany({ include: { modules: true, reviews: true } });",
        "docker build -t app:v1 . && docker run -p 3000:3000 --env-file .env",
        "git commit -m 'feat: infinite horizontal code rain stream canvas loop'",
        "gcloud run deploy api-service --image gcr.io/proj/api:latest --platform managed",
        "res.status(200).json({ success: true, timestamp: Date.now() });"
    ];

    // Colores de sintaxis atenuados con opacidad controlada (0.16 a 0.24) para garantizar legibilidad
    const SYNTAX_COLORS = [
        "rgba(56, 189, 248, 0.22)",  // Cyan
        "rgba(52, 211, 153, 0.20)",  // Verde esmeralda
        "rgba(168, 85, 247, 0.20)",  // Púrpura neón
        "rgba(96, 165, 250, 0.22)",  // Azul cielo
        "rgba(251, 191, 36, 0.18)",  // Ámbar
        "rgba(244, 114, 182, 0.19)", // Rosa
        "rgba(203, 213, 225, 0.18)"  // Slate
    ];

    const SEPARATORS = ["   //   ", "   /* · */   ", "   ;   ", "   -->   "];

    canvases.forEach((canvas, canvasIndex) => {
        const ctx = canvas.getContext("2d", { alpha: true });
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let dpr = 1;
        let animationFrameId = null;
        let isVisible = true;
        let rows = [];

        function setupCanvasSize() {
            const container = canvas.closest("section, header, .header-canvas-container, .section-canvas-container") || canvas.parentElement;
            const rect = container ? container.getBoundingClientRect() : canvas.getBoundingClientRect();
            
            width = Math.floor(rect.width || window.innerWidth);
            height = Math.floor(rect.height || 500);
            dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = width + "px";
            canvas.style.height = height + "px";

            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.scale(dpr, dpr);

            buildRows();
        }

        function buildRows() {
            const isMobile = width < 768;
            const fontSize = isMobile ? 12 : 13.5;
            const rowHeight = isMobile ? 32 : 36;
            ctx.font = `${fontSize}px 'JetBrains Mono', 'Fira Code', 'Courier New', monospace`;

            const numRows = Math.ceil(height / rowHeight) + 1;
            rows = [];

            for (let r = 0; r < numRows; r++) {
                const y = (r + 0.85) * rowHeight;
                const speed = 0.35 + ((r + canvasIndex) % 4) * 0.08 + (r % 2) * 0.05;
                
                const items = [];
                let totalRowWidth = 0;
                let snippetIdx = (r * 5 + canvasIndex * 9) % CODE_SNIPPETS.length;

                while (totalRowWidth < width * 2.2 + 800) {
                    const text = CODE_SNIPPETS[snippetIdx % CODE_SNIPPETS.length];
                    const sep = SEPARATORS[(snippetIdx + r) % SEPARATORS.length];
                    const fullText = text + sep;
                    const textWidth = ctx.measureText(fullText).width;
                    const color = SYNTAX_COLORS[(snippetIdx + r + canvasIndex) % SYNTAX_COLORS.length];

                    items.push({
                        text: fullText,
                        width: textWidth,
                        color: color
                    });

                    totalRowWidth += textWidth;
                    snippetIdx++;
                }

                rows.push({
                    y: y,
                    speed: speed,
                    offsetX: -((r * 113 + canvasIndex * 71) % (totalRowWidth * 0.4)),
                    items: items,
                    fontSize: fontSize
                });
            }
        }

        let lastTime = performance.now();

        function render(currentTime) {
            if (!isVisible) {
                animationFrameId = null;
                return;
            }

            const delta = Math.min((currentTime - lastTime) / 16.67, 2);
            lastTime = currentTime;

            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < rows.length; i++) {
                const row = rows[i];
                row.offsetX -= row.speed * delta;

                while (row.items.length > 0 && row.offsetX + row.items[0].width < 0) {
                    const shifted = row.items.shift();
                    row.offsetX += shifted.width;
                    row.items.push(shifted);
                }

                ctx.font = `${row.fontSize}px 'JetBrains Mono', 'Fira Code', 'Courier New', monospace`;

                let currentX = row.offsetX;
                for (let j = 0; j < row.items.length; j++) {
                    const item = row.items[j];
                    if (currentX + item.width >= -20 && currentX <= width + 20) {
                        ctx.fillStyle = item.color;
                        ctx.fillText(item.text, currentX, row.y);
                    }
                    currentX += item.width;
                    if (currentX > width + 100) break;
                }
            }

            animationFrameId = requestAnimationFrame(render);
        }

        setupCanvasSize();
        lastTime = performance.now();
        animationFrameId = requestAnimationFrame(render);

        const observedSection = canvas.closest("section, header") || canvas.parentElement;
        if ("IntersectionObserver" in window && observedSection) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        if (!isVisible) {
                            isVisible = true;
                            lastTime = performance.now();
                            if (!animationFrameId) animationFrameId = requestAnimationFrame(render);
                        }
                    } else {
                        isVisible = false;
                        if (animationFrameId) {
                            cancelAnimationFrame(animationFrameId);
                            animationFrameId = null;
                        }
                    }
                });
            }, { threshold: 0.02 });
            observer.observe(observedSection);
        }

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                isVisible = false;
                if (animationFrameId) {
                    cancelAnimationFrame(animationFrameId);
                    animationFrameId = null;
                }
            } else {
                const inView = !observedSection || (observedSection.getBoundingClientRect().bottom > 0 && observedSection.getBoundingClientRect().top < window.innerHeight);
                if (inView) {
                    isVisible = true;
                    lastTime = performance.now();
                    if (!animationFrameId) animationFrameId = requestAnimationFrame(render);
                }
            }
        });

        let resizeTimer = null;
        window.addEventListener("resize", () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                setupCanvasSize();
            }, 150);
        });
    });
}
