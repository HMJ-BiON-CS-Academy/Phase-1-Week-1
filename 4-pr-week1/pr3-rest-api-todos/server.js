// server.js
const express = require('express');
const fs = require('fs');

const app = express();
app.use(express.json());

const file = 'todos.json';

// GET all todos
app.get('/todos', (req, res) => {
  const todos = JSON.parse(fs.readFileSync(file));
  res.json(todos);
});

// POST add todo
app.post('/todos', (req, res) => {
  const todos = JSON.parse(fs.readFileSync(file));
  const newTodo = {
    id: todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1,
    ...req.body,
    completed: false
  };
  todos.push(newTodo);
  fs.writeFileSync(file, JSON.stringify(todos, null, 2));
  res.status(201).json(newTodo);
});

// PUT update todo
app.put('/todos/:id', (req, res) => {
  let todos = JSON.parse(fs.readFileSync(file));
  const id = parseInt(req.params.id);
  todos = todos.map(t => t.id === id ? { ...t, ...req.body } : t);
  fs.writeFileSync(file, JSON.stringify(todos, null, 2));
  res.json({ message: "Todo updated" });
});

// DELETE todo
app.delete('/todos/:id', (req, res) => {
  let todos = JSON.parse(fs.readFileSync(file));
  const id = parseInt(req.params.id);
  todos = todos.filter(t => t.id !== id);
  fs.writeFileSync(file, JSON.stringify(todos, null, 2));
  res.json({ message: "Todo deleted" });
});

app.listen(3001, () => console.log("Todos API running at http://localhost:3001"));
