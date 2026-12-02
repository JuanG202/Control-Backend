require("dotenv").config();

const app = require("./src/app");

app.get("/api/test", (req, res) => {
  res.json({
    ok: true
  });
});

module.exports = app;