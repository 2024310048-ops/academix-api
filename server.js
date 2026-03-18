const express = require("express");
const cors = require("cors");

const app = express();

const alumnosRoutes = require("./routes/alumnosRoutes");

app.use(cors());
app.use(express.json());

app.use("/api/alumnos", alumnosRoutes);

app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});