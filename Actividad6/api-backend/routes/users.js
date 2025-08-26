const express = require('express');
const router = express.Router();

let users = [
  { id: 1, nombre: "Juan", correo: "juan@example.com" },
  { id: 2, nombre: "María", correo: "maria@example.com" }
];

// GET: obtener todos los usuarios
router.get('/', (req, res) => {
  res.json(users);
});

// GET: obtener un usuario por id
router.get('/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  user ? res.json(user) : res.status(404).json({ mensaje: "Usuario no encontrado" });
});

// POST: agregar un nuevo usuario
router.post('/', (req, res) => {
  const nuevo = { id: users.length + 1, ...req.body };
  users.push(nuevo);
  res.status(201).json(nuevo);
});

// PUT: actualizar usuario existente
router.put('/:id', (req, res) => {
  const index = users.findIndex(u => u.id == req.params.id);
  if (index !== -1) {
    users[index] = { ...users[index], ...req.body };
    res.json(users[index]);
  } else {
    res.status(404).json({ mensaje: "Usuario no encontrado" });
  }
});

module.exports = router;
