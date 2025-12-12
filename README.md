Patient Document Portal – Full Stack Application

A simple full-stack web application that allows users to upload, list, download, and delete PDF medical documents such as prescriptions and test results.
Built as part of the Full Stack Developer Assessment (Entry Level).

## 🚀 Features

✔ Upload PDF files
✔ List all uploaded documents
✔ Download any file
✔ Delete documents
✔ Stores metadata in SQLite DB
✔ Clean, user-friendly UI
✔ Backend handles file storage securely

## 🖥️ Tech Stack
Frontend

React (Vite)

Fetch API

HTML/CSS/JS

Backend

Node.js

Express.js

Multer (for handling file uploads)

SQLite3 (metadata storage)

File Storage

Local folder: /uploads

## 📁 Project Structure
project-root/
│── backend/
│     ├── server.js
│     ├── uploads/
│     └── documents.db
│── frontend/
│     └── src/
│── design.md (or design.pdf)
│── README.md

## 🧩 How It Works
1. Upload

User selects a PDF → frontend sends multipart/form-data → backend saves PDF to /uploads → metadata stored in SQLite.

2. List

Frontend calls GET /documents → displays all uploaded docs.

3. Download

Frontend opens GET /documents/:id → file downloads.

4. Delete

Frontend calls DELETE /documents/:id → file + metadata removed.

## ⚙️ Backend Setup
1. Install dependencies
cd backend
npm install express cors multer sqlite3

2. Run server
node server.js


Backend runs at:
➡ http://localhost:5000

## 🎨 Frontend Setup
1. Install
cd frontend
npm install

2. Start dev server
npm run dev


Frontend runs at:
➡ http://localhost:5173

## 🔌 API Endpoints
1. Upload PDF
POST /documents/upload


Receives PDF using multipart/form-data

2. List all documents
GET /documents

3. Download a file
GET /documents/:id

4. Delete a file
DELETE /documents/:id

## 📥 Example API Calls (Postman / cURL)
Upload PDF
curl -X POST -F "file=@report.pdf" http://localhost:5000/documents/upload

Get list
curl http://localhost:5000/documents

Download
curl -O http://localhost:5000/documents/1

Delete
curl -X DELETE http://localhost:5000/documents/1

## 📘 Design Document

The repository includes:

design.md

or design.pdf

Containing:

Architecture

Stack justification

API Spec

Assumptions

Data flow
