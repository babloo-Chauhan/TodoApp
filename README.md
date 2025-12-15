# MERN Todo App with Authentication

A full‑stack **MERN Todo Application** with **JWT authentication**, built as an interview‑ready assignment.

---

##  Features

* User registration & login (JWT)
* Protected routes
* Create, read, update, delete tasks
* User‑specific tasks
* Secure password hashing
* Clean & modular folder structure

---

##  Tech Stack

**Frontend:** React, Axios, React Router

**Backend:** Node.js, Express, MongoDB, Mongoose

**Auth:** JWT, bcrypt

---

##  Folder Structure

```
mern-todo-auth/
 ├── backend/
 │   ├── config/
 │   │   └── db.js
 │   ├── models/
 │   │   ├── User.js
 │   │   └── Task.js
 │   ├── routes/
 │   │   ├── authRoutes.js
 │   │   └── taskRoutes.js
 │   ├── middleware/
 │   │   └── authMiddleware.js
 │   ├── index.js
 │   ├── .env.example
 │   └── package.json
 │
 └── frontend/
     ├── src/
     │   ├── pages/
     │   │   ├── Login.jsx
     │   │   ├── Register.jsx
     │   │   └── Tasks.jsx
     │   ├── services/
     │   │   └── api.js
     │   └── App.js
     └── package.json
```

---

##  Backend Setup

```bash
cd backend
npm install
npm run dev
```

### `.env.example`

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todoapp
JWT_SECRET=your_secret_key
```

---

## ⚛️ Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on: **[http://localhost:5173]**

---

##  API Endpoints

### Auth

* `POST /auth/register`
* `POST /auth/login`

### Tasks (Protected)

* `POST /tasks`
* `GET /tasks`
* `PUT /tasks/:id`
* `DELETE /tasks/:id`

**Auth Header:**

```
Authorization: Bearer <JWT_TOKEN>
```

---

## 📮 Postman Collection (Public)

You can test the API using this public Postman collection:

🔗 https://gg2222-9847.postman.co/workspace/My-Workspace~93308d87-4491-48eb-850e-54381ac8119a/folder/28746530-de7d2e9b-2b4d-401f-abaf-bacc1f61e352?sideView=agentMode

### How to import:
1. Open Postman
2. Click **Import**
3. Choose **Link**
4. Paste the URL above
5. Click **Import**



##  Deployment (Optional)

* Backend: Render 
* Frontend: Netlify

---

##  Author
Babloo Chauhan
