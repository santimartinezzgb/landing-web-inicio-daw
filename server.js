import express from "express";
import path from "node:path";

const app = express();
const PORT = process.env.PORT || 3000;
const PHP_PORT = process.env.PHP_PORT || 8000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Proxy transparente para backend/enviar.php hacia el servidor PHP
app.all(["/backend/enviar.php", "/enviar.php"], async (req, res) => {
    try {
        const phpUrl = `http://localhost:${PHP_PORT}/backend/enviar.php`;
        const options = {
            method: req.method,
            headers: {
                "Content-Type": req.headers["content-type"] || "application/json",
            },
        };

        if (req.method === "POST" || req.method === "PUT") {
            options.body = JSON.stringify(req.body);
        }

        const phpResponse = await fetch(phpUrl, options);
        const data = await phpResponse.json();
        res.status(phpResponse.status).json(data);
    } catch (err) {
        console.error("Error al conectar con backend PHP:", err.message);
        res.status(502).json({
            success: false,
            message: "No se pudo conectar con el servidor PHP (puerto 8000). Asegúrate de que el script de servidores esté corriendo."
        });
    }
});

// Servir archivos estáticos desde la carpeta src y node_modules
app.use(express.static(path.join(import.meta.dirname, "src")));
app.use("/node_modules", express.static(path.join(import.meta.dirname, "node_modules")));

// Ruta raíz para servir index.html desde src
app.get("/", (req, res) => {
    res.sendFile(path.join(import.meta.dirname, "src", "index.html"));
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor Express corriendo en http://localhost:${PORT}`);
    console.log(`🔗 Proxy configurado hacia backend PHP en http://localhost:${PHP_PORT}`);
});
