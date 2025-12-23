const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();

// O Koyeb/Render define a porta automaticamente
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Serve os arquivos da pasta public
app.use(express.static(path.join(__dirname, "public")));

let estadoMaquina = "DESLIGADA";

// --- ROTAS DO PAINEL WEB ---
app.get("/api/status", (req, res) => {
    res.json({ estado: estadoMaquina });
});

app.post("/api/ligar", (req, res) => {
    estadoMaquina = "LIGADA";
    console.log("Comando recebido: LIGAR");
    res.json({ estado: estadoMaquina });
});

app.post("/api/desligar", (req, res) => {
    estadoMaquina = "DESLIGADA";
    console.log("Comando recebido: DESLIGAR");
    res.json({ estado: estadoMaquina });
});

// --- ROTAS DO ESP32 ---
app.post("/api/esp/status", (req, res) => {
    estadoMaquina = req.body.estado;
    res.json({ ok: true });
});

app.get("/api/esp/comando", (req, res) => {
    res.json({ comando: estadoMaquina });
});

// Rota principal para o HTML
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor online na porta ${PORT}`);
});