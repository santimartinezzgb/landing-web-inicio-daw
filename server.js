import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

export function createApp(phpPort = process.env.PHP_PORT || 8000) {
    const app = express();

    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    app.all(["/backend/enviar.php", "/enviar.php"], async (req, res) => {
        try {
            const phpUrl = `http://localhost:${phpPort}/backend/enviar.php`;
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
                message: "No se pudo conectar con el servidor PHP. Comprueba que esté activo."
            });
        }
    });

    app.use(express.static(path.join(import.meta.dirname, "src")));
    app.use("/node_modules", express.static(path.join(import.meta.dirname, "node_modules")));

    app.get("/", (req, res) => {
        res.sendFile(path.join(import.meta.dirname, "src", "index.html"));
    });

    return app;
}

export function startServer(port = process.env.PORT || 3000, phpPort = process.env.PHP_PORT || 8000) {
    const app = createApp(phpPort);
    return new Promise((resolve, reject) => {
        const server = app.listen(port, "127.0.0.1", () => {
            const addr = server.address();
            const actualPort = typeof addr === "object" && addr ? addr.port : port;
            console.log(`Servidor Express en http://localhost:${actualPort}`);
            console.log(`Proxy PHP en http://localhost:${phpPort}`);
            resolve({ server, port: actualPort });
        });
        server.on("error", reject);
    });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    startServer();
}
