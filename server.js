import express from "express";
import path from "node:path";

const app = express();
const PORT = process.env.PORT || 3000;

// Servir archivos estáticos desde la carpeta src y node_modules
app.use(express.static(path.join(import.meta.dirname, "src")));
app.use("/node_modules", express.static(path.join(import.meta.dirname, "node_modules")));

// Ruta raíz para servir index.html desde src
app.get("/", (req, res) => {
    res.sendFile(path.join(import.meta.dirname, "src", "index.html"));
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
