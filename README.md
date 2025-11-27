# User Management REST API

A simple and clean REST API built with Node.js & Express for managing users.
This project demonstrates backend fundamentals such as routing, controllers,
data validation, middleware usage and CRUD operations.

The service uses a lightweight JSON-based storage layer instead of a database,
making it ideal for portfolio and learning purposes.

---

## 🚀 Features

- Create a new user  
- Get all users  
- Get a user by ID  
- Update user information  
- Delete a user  
- Input validation  
- Clean controller/service structure  

---

## 📁 Project Structure

```
user-management-rest-api/
│── src/
│   ├── controllers/
│   │   └── userController.js
│   ├── services/
│   │   └── userService.js
│   ├── routes/
│   │   └── userRoutes.js
│   ├── data/
│   │   └── users.json
│   ├── app.js
│
│── package.json
│── README.md
```

---

## ▶️ Running the API

Install dependencies:
```bash
npm install
```

Start the server:
```bash
npm start
```

API will run at:
```bash
http://localhost:3000
```

---

## 📌 Example Endpoints

**GET all users**
```http
GET /api/users
```

**POST create user**
```http
POST /api/users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**PUT update user**
```http
PUT /api/users/1
```

**DELETE user**
```http
DELETE /api/users/1
```
