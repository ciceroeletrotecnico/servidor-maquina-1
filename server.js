const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let estadoMaquina = "DESLIGADA";

app.get("/api/status", (req, res) => res.json({ estado: estadoMaquina }));
app.post("/api/ligar", (req, res) => { estadoMaquina = "LIGADA"; res.json({ estado: estadoMaquina }); });
app.post("/api/desligar", (req, res) => { estadoMaquina = "DESLIGADA"; res.json({ estado: estadoMaquina }); });

app.post("/api/esp/status", (req, res) => {
  estadoMaquina = req.body.estado;
  res.json({ ok: true });
});

app.get("/api/esp/comando", (req, res) => res.json({ comando: estadoMaquina }));

app.get("/", (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

app.listen(PORT, "0.0.0.0", () => {
  console.log("Servidor Online na porta " + PORT);
});