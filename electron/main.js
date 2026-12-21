import { app, BrowserWindow } from "electron";
import { spawn } from "node:child_process";
import path from "node:path";
import { startServer } from "../server.js";

const PROJECT_ROOT = path.join(import.meta.dirname, "..");
const PHP_ROOT = app.isPackaged
    ? path.join(process.resourcesPath, "app.asar.unpacked")
    : PROJECT_ROOT;
const PHP_PORT = process.env.PHP_PORT || 8000;

let phpProcess = null;
let expressServer = null;
let mainWindow = null;
let serverPort = null;

function startPhpServer() {
    phpProcess = spawn("php", ["-S", `127.0.0.1:${PHP_PORT}`], {
        cwd: PHP_ROOT,
        stdio: "ignore",
    });

    phpProcess.on("error", (err) => {
        console.error("Error al iniciar el servidor PHP:", err.message);
    });
}

function stopServers() {
    if (phpProcess && !phpProcess.killed) {
        phpProcess.kill();
        phpProcess = null;
    }
    if (expressServer) {
        expressServer.close();
        expressServer = null;
    }
}

function createWindow(port) {
    mainWindow = new BrowserWindow({
        width: 1280,
        height: 800,
        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
        },
    });

    mainWindow.loadURL(`http://127.0.0.1:${port}`);

    mainWindow.on("closed", () => {
        mainWindow = null;
    });
}

app.whenReady().then(async () => {
    startPhpServer();
    try {
        const started = await startServer(0, PHP_PORT);
        expressServer = started.server;
        serverPort = started.port;
        createWindow(serverPort);
    } catch (err) {
        console.error("Error al arrancar el servidor Express:", err.message);
        app.quit();
    }

    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0 && serverPort) {
            createWindow(serverPort);
        }
    });
});

app.on("will-quit", () => {
    stopServers();
});

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
        app.quit();
    }
});
