# Blog Project — Node.js / Express

Three tasks in one server: Blog API, Auth pages, and a Proxy server.

## Setup

```bash
npm install
node app.js
# → http://localhost:3000
```

---

## Task 1 — Blog API (`/api/articles`)

Full CRUD for articles. Data is in-memory (no DB needed).

| Method | Endpoint               | Description       |
|--------|------------------------|-------------------|
| GET    | `/api/articles`        | List all articles |
| GET    | `/api/articles/:id`    | Get one article   |
| POST   | `/api/articles`        | Create article    |
| PUT    | `/api/articles/:id`    | Update article    |
| DELETE | `/api/articles/:id`    | Delete article    |

### Request body (POST / PUT)
```json
{
  "title": "My Post",
  "content": "Post content here...",
  "author": "Marten"
}
```

### GET with search
```
GET /api/articles?search=node
```

---

## Task 2 — Authentication Pages (`/auth`)

Built with EJS template engine + bcryptjs + express-session.

| Route           | Method   | Description              |
|-----------------|----------|--------------------------|
| `/auth/signup`  | GET/POST | Register a new account   |
| `/auth/login`   | GET/POST | Login to existing account|
| `/auth/profile` | GET      | View username & email    |
| `/auth/logout`  | GET      | Destroy session          |

- Passwords hashed with **bcryptjs** (salt rounds: 10)
- Sessions managed with **express-session**
- Profile is protected — redirects to login if not authenticated

---

## Task 3 — Proxy Server (`/proxy/request`)

Accepts a `request_url`, `method`, `headers`, and `body` — forwards to the target API and returns the response.

**POST** `/proxy/request`

```json
{
  "request_url": "https://jsonplaceholder.typicode.com/posts/1",
  "method": "GET",
  "headers": {
    "Accept": "application/json"
  }
}
```

### Response
```json
{
  "success": true,
  "proxy": {
    "request_url": "...",
    "method": "GET",
    "duration_ms": 120
  },
  "response": {
    "status": 200,
    "statusText": "OK",
    "headers": { ... },
    "data": { ... }
  }
}
```

Supports: GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS.
Handles timeouts (10s), connection errors, and invalid URLs gracefully.

---

## Project Structure

```
blog-project/
├── app.js              ← Entry point
├── routes/
│   ├── articles.js     ← Task 1: Blog CRUD API
│   ├── auth.js         ← Task 2: Auth routes
│   └── proxy.js        ← Task 3: Proxy server
├── middleware/
│   └── auth.js         ← Session guard middleware
├── views/
│   ├── login.ejs       ← Login page
│   ├── signup.ejs      ← Signup page
│   └── profile.ejs     ← Profile page
└── data/
    └── store.js        ← In-memory data store
```
