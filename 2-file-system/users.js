// users.js
const fs = require('fs');

function readUsers() {
  const data = fs.readFileSync('users.json');
  return JSON.parse(data);
}

function addUser(user) {
  const users = readUsers();
  users.push(user);
  fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
}

// Example
addUser({ id: 1, name: "Rey" });
console.log(readUsers());
