# Q2 — Library Management System API Tests

**Base URL:** `http://localhost:5000`

## Setup

```bash
cd 2
npm install
npm run seed
npm start
```

## Seeded Accounts (Required)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@library.com | Admin@1234 |
| Librarian | librarian@library.com | Lib@1234 |

---

## 1. POST `/api/auth/login` — Login

```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "admin@library.com",
  "password": "Admin@1234"
}
```

**Response 200:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "...",
    "name": "System Admin",
    "email": "admin@library.com",
    "role": "admin",
    "status": "active"
  }
}
```

---

## 2. POST `/api/auth/register` — Member Registration

```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Asim Shehzad",
  "email": "asim@library.com",
  "password": "Member@1234"
}
```

---

## 3. GET `/api/auth/profile` — Get Profile

```http
GET http://localhost:5000/api/auth/profile
Authorization: Bearer YOUR_TOKEN
```

---

## 4. PATCH `/api/auth/profile` — Update Profile

```http
PATCH http://localhost:5000/api/auth/profile
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "name": "Asim Shehzad",
  "phone": "03001234567"
}
```

---

## 5. GET `/api/books` — Search / List Books

```http
GET http://localhost:5000/api/books?q=clean
Authorization: Bearer YOUR_TOKEN
```

---

## 6. POST `/api/borrow` — Borrow Book (Member)

```http
POST http://localhost:5000/api/borrow
Authorization: Bearer MEMBER_TOKEN
Content-Type: application/json

{
  "bookId": "BOOK_ID_HERE"
}
```

---

## 7. GET `/api/borrow` — Borrow History

```http
GET http://localhost:5000/api/borrow
Authorization: Bearer YOUR_TOKEN
```

---

## 8. PATCH `/api/borrow/:id/return` — Return Book

```http
PATCH http://localhost:5000/api/borrow/BORROW_ID/return
Authorization: Bearer YOUR_TOKEN
```

---

## 9. PATCH `/api/borrow/:id/renew` — Renew Borrow (Member)

```http
PATCH http://localhost:5000/api/borrow/BORROW_ID/renew
Authorization: Bearer MEMBER_TOKEN
```

---

## 10. POST `/api/catalog` — Add Book (Librarian/Admin)

```http
POST http://localhost:5000/api/catalog
Authorization: Bearer LIBRARIAN_TOKEN
Content-Type: application/json

{
  "title": "Design Patterns",
  "author": "Gang of Four",
  "isbn": "978-0201633610",
  "category": "Programming",
  "copies": 3
}
```

---

## 11. PATCH `/api/catalog/:id` — Update Book (Librarian/Admin)

```http
PATCH http://localhost:5000/api/catalog/BOOK_ID
Authorization: Bearer LIBRARIAN_TOKEN
Content-Type: application/json

{
  "copies": 5
}
```

---

## 12. DELETE `/api/catalog/:id` — Delete Book (Admin)

```http
DELETE http://localhost:5000/api/catalog/BOOK_ID
Authorization: Bearer ADMIN_TOKEN
```

---

## 13. GET `/api/borrow/overdue` — Overdue Borrowings (Librarian)

```http
GET http://localhost:5000/api/borrow/overdue
Authorization: Bearer LIBRARIAN_TOKEN
```

---

## 14. GET `/api/members` — All Members (Librarian/Admin)

```http
GET http://localhost:5000/api/members
Authorization: Bearer LIBRARIAN_TOKEN
```

---

## 15. PATCH `/api/members/:id/status` — Suspend/Activate (Admin)

```http
PATCH http://localhost:5000/api/members/MEMBER_ID/status
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json

{
  "status": "suspended"
}
```

---

## Error Codes

| Code | Meaning |
|------|---------|
| 400 | Bad request / validation error |
| 401 | Not logged in / invalid token |
| 403 | Not allowed for your role |
| 404 | Resource not found |
