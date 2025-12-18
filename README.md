# Blockchain Dev Environment — Cake API

## Project Description
This is a simple backend API built with **Node.js** and **Express** that allows CRUD operations on a list of cakes. All data is stored in a local `data.json` file. This project serves as an introduction to building RESTful APIs with Express and handling JSON storage.

---

## Project Setup

### 1. Install dependencies
Clone the repository and install dependencies using npm:

```bash
git clone <your-repo-url>
cd <your-project-folder>
npm install
```

Dependencies include:

* express — web server framework

* crypto-js — cryptography utilities (optional for future features)

* ethers — Ethereum library (optional for future features)

* web3 — Ethereum library (optional for future features)

# 2. Run the server

Start the server:
```
node server.js
```

The server will run on http://localhost:3000.

# API Routes
Test Routes
Method	Endpoint	Description
* GET	/	Returns "Server is running"
* GET	/hello	Returns { message: "Hello from server!" }
* GET	/time	Returns current server time
* GET	/status	Returns 200 OK and text

# Cake CRUD API

All data is stored in data.json.

Get all cakes
```
GET /cakes
```

Response:
```
[
  {
    "id": 1765964451636,
    "name": "Add your name in the body",
    "description": "",
    "price": 0
  },
  {
    "id": 1765970344917,
    "name": "Chocolate Cake",
    "description": "Very tasty cake",
    "price": 500
  }
]
```
Add a new cake

```
POST /cakes
Content-Type: application/json
Body:
{
  "name": "Vanilla Cake",
  "description": "Delicious vanilla cake",
  "price": 450
}
```

Response:
```
{
  "id": 1766000000000,
  "name": "Vanilla Cake",
  "description": "Delicious vanilla cake",
  "price": 450
}
```

Update a cake
```
PUT /cakes/:id
Content-Type: application/json
Body:
{
  "name": "Updated Cake Name",
  "price": 550
}
```

Response:
```
{
  "id": 1765970344917,
  "name": "Updated Cake Name",
  "description": "Very tasty cake",
  "price": 550
}
```

Delete a cake
```
DELETE /cakes/:id
```

Response:
```
{
  "success": true
}
```

# Example Postman Requests

GET all cakes: GET http://localhost:3000/cakes
<div>
 <img src="Снимок экрана 2025-12-18 170744.png" align="center" height="300">
</div>

POST new cake: POST http://localhost:3000/cakes with JSON body
<div>
 <img src="Снимок экрана 2025-12-18 171239.png" align="center" height="300">
</div>

PUT update cake: PUT http://localhost:3000/cakes/:id with JSON body
<div>
 <img src="Снимок экрана 2025-12-18 171313.png" align="center" height="300">
</div>


DELETE cake: DELETE http://localhost:3000/cakes/:id
<div>
 <img src="Снимок экрана 2025-12-18 171323.png" align="center" height="300">
</div>
