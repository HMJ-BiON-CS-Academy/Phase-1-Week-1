# Phase-1-Week-1

# Node.js Week 1 - File System & REST API Dasar

📅 **Week 1 (1 Pertemuan)** – Node.js, File System & REST API Dasar

## 🎯 Tujuan Pertemuan
- Mengenal Node.js & konsep asynchronous
- Memahami File System (CRUD pakai file)
- Membuat REST API sederhana dengan Express

## 📁 Struktur Project
```
Phase-1-Week-1/
├── 1-pengenalan-nodejs/
│   ├── hello.js
│   ├── math.js
│   ├── app.js
│   └── async-example.js
├── 2-file-system/
│   ├── users.json
│   └── users.js
├── 3-rest-api/
│   ├── package.json
│   ├── server.js
│   └── users.json
├── 4-pr-week1/
│   ├── pr1-kalkulator/
│   │   ├── math-operations.js
│   │   └── app.js
│   ├── pr2-notes-app/
│   │   ├── notes.json
│   │   └── notes.js
│   └── pr3-rest-api-todos/
│       ├── package.json
│       ├── server.js
│       └── todos.json
└── README.md
```

## 🚀 Cara Menjalankan

### 1. Pengenalan Node.js
```bash
cd 1-pengenalan-nodejs
node hello.js
node app.js
node async-example.js
```

### 2. File System
```bash
cd 2-file-system
node users.js
```

### 3. REST API
```bash
cd 3-rest-api
npm install
node server.js
```

### 4. Homework (PR)
```bash
# PR 1 - Kalkulator
cd 4-pr-week1/pr1-kalkulator
node app.js

# PR 2 - Notes App
cd 4-pr-week1/pr2-notes-app
node notes.js

# PR 3 - REST API Todos
cd 4-pr-week1/pr3-rest-api-todos
npm install
node server.js
```

## 📚 Materi Pembelajaran

### 1️⃣ Pengenalan Node.js & Asynchronous
- **hello.js**: Contoh dasar Node.js
- **math.js & app.js**: Modularisasi dengan require/module.exports
- **async-example.js**: Asynchronous handling dengan async/await

### 2️⃣ File System (CRUD dengan JSON)
- **users.json**: File JSON untuk menyimpan data
- **users.js**: Operasi CRUD dengan File System module

### 3️⃣ REST API dengan Express
- **server.js**: REST API lengkap dengan endpoint GET, POST, PUT, DELETE
- **users.json**: Database sederhana untuk API

### 4️⃣ PR Week 1
#### 🔹 PR 1 – Kalkulator Modular
- Operasi matematika dalam file terpisah
- Import dan penggunaan module

#### 🔹 PR 2 – Notes App (File JSON)
- CRUD catatan dengan File System
- Fitur: tambah, tampilkan, hapus note

#### 🔹 PR 3 – REST API Todos
- Endpoint: GET, POST, PUT, DELETE /todos
- Simpan data di todos.json

## 🛠️ Teknologi yang Digunakan
- Node.js
- Express.js
- File System module
- JSON untuk data storage

## 📝 Instalasi Dependencies
Untuk project yang menggunakan Express:
```bash
npm install
```

## 🌐 API Endpoints

### Users API (Port 3000)
- `GET /users` - Get all users
- `POST /users` - Add new user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Todos API (Port 3001)
- `GET /todos` - Get all todos
- `POST /todos` - Add new todo
- `PUT /todos/:id` - Update todo
- `DELETE /todos/:id` - Delete todo

## 📋 Contoh Penggunaan
```bash
# Test Users API
curl -X GET http://localhost:3000/users
curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d '{"id":1,"name":"John"}'

# Test Todos API
curl -X GET http://localhost:3001/todos
curl -X POST http://localhost:3001/todos -H "Content-Type: application/json" -d '{"title":"Learn Node.js","description":"Complete Week 1"}'
```

## 📊 Git Commands untuk Upload
```bash
git add .
git commit -m "Add Node.js Week 1 learning materials"
git push origin main
```

---

# JavaScript Week 1: Node.js Basic

## 1. Pengenalan Node.js

### Penjelasan
Node.js adalah runtime JavaScript yang berjalan di luar browser, menggunakan mesin V8 milik Google Chrome. Node.js memungkinkan kita untuk menjalankan JavaScript di sisi server dan membangun aplikasi berbasis jaringan, seperti web server dan API.

### Fitur Utama Node.js
- Asynchronous dan event-driven
- Non-blocking I/O
- Berbasis modul dengan npm (Node Package Manager)
- Dapat digunakan untuk membangun berbagai jenis aplikasi, termasuk API, server web, dan aplikasi real-time

### Instalasi Node.js
1. Unduh dan instal Node.js dari [nodejs.org](https://nodejs.org/)
2. Cek versi Node.js dan npm setelah instalasi:
   ```sh
   node -v  # Mengecek versi Node.js
   npm -v   # Mengecek versi npm
   ```

---

## 2. Contoh Penggunaan

### Menjalankan JavaScript dengan Node.js
Setelah Node.js terinstal, kita bisa menjalankan kode JavaScript menggunakan terminal.

#### Contoh: Menampilkan "Hello, Node.js!"
Buat file `app.js` dan tambahkan kode berikut:
```javascript
console.log("Hello, Node.js!");
```
Lalu jalankan perintah di terminal:
```sh
node app.js
```
Output:
```
Hello, Node.js!
```

### Membuat Server Sederhana dengan Node.js
Node.js dapat digunakan untuk membuat server HTTP dengan modul bawaan `http`.

```javascript
const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello, World!");
});

server.listen(3000, () => {
    console.log("Server berjalan di http://localhost:3000");
});
```
Jalankan dengan:
```sh
node server.js
```
Kemudian buka browser dan akses `http://localhost:3000`.

---

## 3. Assignment

### Tugas 1: Menjalankan Script dengan Node.js
1. Buat file `hello.js`.
2. Tulis kode JavaScript yang mencetak `Hello, Node.js!` ke terminal.
3. Jalankan file tersebut menggunakan Node.js.

### Tugas 2: Membuat Server HTTP Sederhana
1. Buat file `server.js`.
2. Buat server yang merespons dengan teks `Welcome to My Node.js Server` saat diakses.
3. Jalankan server dan akses melalui browser di `http://localhost:3000`.

Selamat belajar Node.js! 🚀

---

**Dibuat oleh HMJ-BiON-CS-Academy untuk pembelajaran Node.js Phase 1 Week 1**
