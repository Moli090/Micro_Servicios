const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();

app.use(cors());
app.use(bodyParser.json());
let carreras = [
  { id: 1, nombre: 'Ingeniería en Sistemas' },
  { id: 2, nombre: 'Administración' }
];
// GET todos
app.get('/carreras', (req, res) => {
  res.json(carreras);
});
// GET por ID
app.get('/carreras/:id', (req, res) => {
  const carrera = carreras.find(c => c.id == req.params.id);
  if (carrera) res.json(carrera);
  else res.status(404).send('No encontrado');
});
// POST
app.post('/carreras', (req, res) => {
  const nueva = req.body;
  nueva.id = carreras.length + 1;
  carreras.push(nueva);
  res.status(201).json(nueva);
});
// PUT
app.put('/carreras/:id', (req, res) => {
  const index = carreras.findIndex(c => c.id == req.params.id);
  if (index >= 0) {
    carreras[index] = { ...req.body, id: parseInt(req.params.id) };
    res.json(carreras[index]);
  } else res.status(404).send('No encontrado');
});
// DELETE
app.delete('/carreras/:id', (req, res) => {
  carreras = carreras.filter(c => c.id != req.params.id);
  res.status(204).send();
});
const port = 3001;
app.listen(port, () => console.log(`Carreras corriendo en http://localhost:${port}`));
