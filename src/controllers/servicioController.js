const Servicio = require("../models/Servicio");

exports.crear = async (req, res) => {
  try {

    const { nombre, precio } = req.body;

    const servicio = await Servicio.create({
      nombre,
      precio
    });

    res.json(servicio);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.obtener = async (req, res) => {
  try {

    const servicios = await Servicio.find();

    res.json(servicios);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};