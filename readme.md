# User CRUD API (Node.js + Express + MongoDB + Mongoose)

A simple RESTful API built with **Node.js**, **Express**, and **Mongoose** for managing users in a MongoDB database.  
This project demonstrates how to implement full CRUD operations with validation for invalid `ObjectId`.

---

## 🚀 Features
- Create, Read, Update, Delete (CRUD) users
- MongoDB + Mongoose for data persistence
- Express.js for routing
- Input validation (including ObjectId format check)
- Error handling with proper HTTP status codes
- JSON-based API (easy to consume from frontend or Postman)

---

## 📂 Project Structure
```
.
├── index.js            # Entry point of the application
├── models/
│   └── User.js         # Mongoose schema/model for users
├── routers/
│   └── user.js         # Routes for user CRUD operations
└── package.json        # Project dependencies and scripts
```

---

## ⚙️ Setup & Installation

1. **Clone the repo**
   ```bash
   git clone https://github.com/djwang0805-web/Centivo_hometask.git
   cd Centivo_hometask
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start MongoDB locally**
   Make sure MongoDB is running at `mongodb://localhost:27017/db`  
   (or update the `mongoUri` in `index.js`).

4. **Run the server**
   ```bash
   node index.js
   ```

5. The server will be running at:
   ```
   http://localhost:3000
   ```

---

## 📌 API Endpoints

### Create a User
```http
POST /users
Content-Type: application/json

{
  "name": "Alice",
  "email": "alice@example.com",
  "age": 25
}
```

### Get All Users
```http
GET /users
```

### Get User by ID
```http
GET /users/:id
```
✅ Returns `400 Bad Request` if ID is invalid.  
✅ Returns `404 Not Found` if user doesn’t exist.

### Update User
```http
PUT /users/:id
Content-Type: application/json

{
  "name": "Updated Name"
}
```

### Delete User
```http
DELETE /users/:id
```

---

## 🛠 Tech Stack
- **Node.js** (runtime)
- **Express.js** (server framework)
- **MongoDB** (database)
- **Mongoose** (ODM for MongoDB)

---

## 📖 Notes
- Invalid `ObjectId`s are handled with `mongoose.Types.ObjectId.isValid(id)`.
- Errors return structured JSON responses.
- Timestamps (`createdAt`, `updatedAt`) are automatically added by Mongoose.

---

## 👨‍💻 Author
Developed by **[Daniel Wang]**
