const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json()); // Muy importante para leer JSON en POST

// Conexión a MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Conectado a MongoDB Atlas"))
  .catch(err => console.error("❌ Error al conectar:", err));

// Esquema y modelo
const UsuarioSchema = new mongoose.Schema({
  usuario: String,
  clave: String
});
const Usuario = mongoose.model("Usuario", UsuarioSchema);

// Ruta POST /registro
app.post("/registro", async (req, res) => {
  try {
    const nuevoUsuario = new Usuario({
      usuario: req.body.usuario,
      clave: req.body.clave
    });
    await nuevoUsuario.save();
    res.status(201).json({ mensaje: "Usuario guardado" });
  } catch (err) {
    res.status(500).json({ error: "Error al guardar" });
  }
});

// Ruta GET /usuarios (para listar)
app.get("/usuarios", async (req, res) => {
  const usuarios = await Usuario.find();
  res.json(usuarios);
});

// Levantar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor en http://localhost:${PORT}`);
});
