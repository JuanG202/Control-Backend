const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());




app.use(express.json());

// Rutas

app.get("/api/test", (req, res) => {
  res.json({
    ok: true,
    mensaje: "Backend funcionando"
  });
});
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/movimientos", require("./routes/movimientoRoutes"));
app.use("/api/servicios", require("./routes/servicioRoutes"));
app.use("/api", require("./routes/productoRoutes")); // 👈 FIX

module.exports = app;