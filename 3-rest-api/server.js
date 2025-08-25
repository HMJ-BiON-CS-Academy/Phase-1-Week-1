// server.js
const express = require('express');
const fs = require('fs');

const app = express();
app.use(express.json());

const file = 'users.json';

// GET all users
app.get('/users', (req, res) => {
  const users = JSON.parse(fs.readFileSync(file));
  res.json(users);
});

// POST add user
app.post('/users', (req, res) => {
  const users = JSON.parse(fs.readFileSync(file));
  const newUser = req.body;
  users.push(newUser);
  fs.writeFileSync(file, JSON.stringify(users, null, 2));
  res.status(201).json(newUser);
});

// PUT update user
app.put('/users/:id', (req, res) => {
  let users = JSON.parse(fs.readFileSync(file));
  const id = parseInt(req.params.id);
  users = users.map(u => u.id === id ? { ...u, ...req.body } : u);
  fs.writeFileSync(file, JSON.stringify(users, null, 2));
  res.json({ message: "User updated" });
});

// DELETE user
app.delete('/users/:id', (req, res) => {
  let users = JSON.parse(fs.readFileSync(file));
  const id = parseInt(req.params.id);
  users = users.filter(u => u.id !== id);
  fs.writeFileSync(file, JSON.stringify(users, null, 2));
  res.json({ message: "User deleted" });
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
