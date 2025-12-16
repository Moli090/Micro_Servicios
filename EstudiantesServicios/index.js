const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();

app.use(cors());
app.use(bodyParser.json());
let estudiantes = [
  { id: 1, nombre: 'Juan Pérez', email: 'juan@email.com', carreraId: 1 }
];
// GET todos
app.get('/estudiantes', (req, res) => {
  res.json(estudiantes);
});
// GET por ID
app.get('/estudiantes/:id', (req, res) => {
  const estudiante = estudiantes.find(e => e.id == req.params.id);
  if (estudiante) res.json(estudiante);
  else res.status(404).send('No encontrado');
});
// POST
app.post('/estudiantes', (req, res) => {
  const nuevo = req.body;
  nuevo.id = estudiantes.length + 1;
  estudiantes.push(nuevo);
  res.status(201).json(nuevo);
});
// PUT
app.put('/estudiantes/:id', (req, res) => {
  const index = estudiantes.findIndex(e => e.id == req.params.id);
  if (index >= 0) {
    estudiantes[index] = { ...req.body, id: parseInt(req.params.id) };
    res.json(estudiantes[index]);
  } else res.status(404).send('No encontrado');
});
// DELETE
app.delete('/estudiantes/:id', (req, res) => {
  estudiantes = estudiantes.filter(e => e.id != req.params.id);
  res.status(204).send();
});
const port = 3000;
app.listen(port, () => console.log(`Estudiantes corriendo en http://localhost:${port}`));