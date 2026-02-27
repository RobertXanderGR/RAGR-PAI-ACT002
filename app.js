const express = require('express');
const taskRoutes = require('./routes/tasks');
const app = express();
const port = 3000;

app.use(express.json());
app.use("/tasks", taskRoutes);

app.get("/", (req, res) => {
    res.json(">>> BACKEND DE TAREAS <<<");
});

app.listen(port, () => {
    console.log(`Servidor escuchando en el puerto ${port}`);
});
