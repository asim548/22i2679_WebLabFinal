# Question 1 — API Endpoint Tests

Base URL: `https://dummyjson.com`

All endpoints below were tested live. Sample request/response JSON is in the `responses/` folder.

---

## 1. GET — Initial Orders/Products

**HTTP Request**
```http
GET https://dummyjson.com/products?limit=7
Accept: application/json
```

**cURL**
```bash
curl -X GET "https://dummyjson.com/products?limit=7"
```

**Response JSON** (`responses/01-get-products-limit-7.json`)
```json
{
  "products": [
    {
      "id": 1,
      "title": "Essence Mascara Lash Princess",
      "category": "beauty",
      "price": 9.99,
      "stock": 99,
      "brand": "Essence",
      "thumbnail": "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp"
    }
  ],
  "total": 194,
  "skip": 0,
  "limit": 7
}
```

**Used in app:** Analytics Recent Orders table, initial product load

---

## 2. GET — Search Products

**HTTP Request**
```http
GET https://dummyjson.com/products/search?q=phone
Accept: application/json
```

**cURL**
```bash
curl -X GET "https://dummyjson.com/products/search?q=phone"
```

**Response JSON** (`responses/02-get-search-products.json`)
```json
{
  "products": [
    {
      "id": 101,
      "title": "Apple AirPods Max Silver",
      "category": "mobile-accessories",
      "price": 549.99,
      "stock": 59,
      "brand": "Apple"
    }
  ],
  "total": 23,
  "skip": 0,
  "limit": 23
}
```

**Used in app:** Products screen search bar

---

## 3. POST — Add Product

**HTTP Request**
```http
POST https://dummyjson.com/products/add
Content-Type: application/json

{
  "title": "WebLab Test Product",
  "category": "electronics",
  "price": 99,
  "stock": 10
}
```

**cURL**
```bash
curl -X POST "https://dummyjson.com/products/add" \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"WebLab Test Product\",\"category\":\"electronics\",\"price\":99,\"stock\":10}"
```

**Request Body JSON**
```json
{
  "title": "WebLab Test Product",
  "category": "electronics",
  "price": 99,
  "stock": 10
}
```

**Response JSON** (`responses/03-post-add-product.json`)
```json
{
  "id": 195,
  "title": "WebLab Test Product",
  "price": 99,
  "stock": 10,
  "category": "electronics"
}
```

**Used in app:** Add Product screen (Publish button)

---

## 4. PUT — Update Product

**HTTP Request**
```http
PUT https://dummyjson.com/products/1
Content-Type: application/json

{
  "title": "iPhone 9 Updated",
  "price": 599,
  "stock": 99
}
```

**cURL**
```bash
curl -X PUT "https://dummyjson.com/products/1" \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"iPhone 9 Updated\",\"price\":599,\"stock\":99}"
```

**Request Body JSON**
```json
{
  "title": "iPhone 9 Updated",
  "price": 599,
  "stock": 99
}
```

**Response JSON** (`responses/04-put-update-product.json`)
```json
{
  "id": 1,
  "title": "iPhone 9 Updated",
  "price": 599,
  "stock": 99,
  "category": "beauty",
  "brand": "Essence"
}
```

**Used in app:** Edit Product modal, Add Product edit route (`/add-product/:id`)

---

## 5. DELETE — Delete Product

**HTTP Request**
```http
DELETE https://dummyjson.com/products/1
Accept: application/json
```

**cURL**
```bash
curl -X DELETE "https://dummyjson.com/products/1"
```

**Response JSON** (`responses/05-delete-product.json`)
```json
{
  "id": 1,
  "title": "Essence Mascara Lash Princess",
  "category": "beauty",
  "price": 9.99,
  "stock": 99,
  "brand": "Essence",
  "isDeleted": true,
  "deletedOn": "2026-06-10T08:32:00.000Z"
}
```

**Used in app:** Products screen Delete button

---

## How to run tests

### Option A — VS Code REST Client
1. Install **REST Client** extension
2. Open `endpoints.http`
3. Click **Send Request** above each endpoint

### Option B — Browser (GET only)
- Open: `https://dummyjson.com/products?limit=7`
- Open: `https://dummyjson.com/products/search?q=phone`

### Option C — cURL
Use the cURL commands listed above for each endpoint.

### Option D — Postman
Import `endpoints.http` or create requests manually using the URLs and JSON bodies above.

---

## Run the React Dashboard

```bash
cd 1
npm run dev
```

Open: http://localhost:5173
