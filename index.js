const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello world Render!");
});

// Render usa PORT del entorno
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("Servidor escuchando en el puerto " + port);
});
