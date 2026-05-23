# API Documentation

## Base URL

```
http://localhost:5000/api/v1
```

## Authentication

Currently no authentication required. Add JWT in future if needed.

---

## Journals Endpoints

### List All Journals

```http
GET /journals?page=1&limit=20
```

**Query Parameters:**

- `page` (number, optional): Page number (default: 1)
- `limit` (number, optional): Items per page (default: 20)
- `subject` (string, optional): Filter by subject collection
- `level` (string, optional): Filter by secondary level

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "issn": "1570-8705",
      "productId": "05481",
      "title": "Ad Hoc Networks",
      "shortcutUrl": "http://...",
      "subjectCollections": ["Computer Science"],
      "secondaryLevels": ["Computer Networks and Communications"],
      "createdAt": "2026-05-23T10:00:00Z",
      "updatedAt": "2026-05-23T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 464,
    "pages": 24
  }
}
```

---

### Get Journal by ID

```http
GET /journals/:id
```

**Path Parameters:**

- `id` (string): MongoDB ObjectId

**Response:**

```json
{
  "success": true,
  "data": {
    /* journal object */
  }
}
```

---

### Get Journal by ISSN

```http
GET /journals/issn/:issn
```

**Path Parameters:**

- `issn` (string): International Standard Serial Number

**Example:**

```
GET /journals/issn/1570-8705
```

---

### Get Journals by Subject

```http
GET /journals/subject/:subject?page=1&limit=20
```

**Path Parameters:**

- `subject` (string): Subject collection name

**Query Parameters:**

- `page` (number): Page number
- `limit` (number): Items per page

**Example:**

```
GET /journals/subject/Computer%20Science?page=1&limit=10
```

---

### Get Journals by Secondary Level

```http
GET /journals/level/:level?page=1&limit=20
```

**Path Parameters:**

- `level` (string): Secondary level category

**Example:**

```
GET /journals/level/Artificial%20Intelligence?page=1&limit=10
```

---

### Search Journals

```http
GET /journals/search?q=query
```

**Query Parameters:**

- `q` (string, required): Search query (searches title, ISSN, productId)

**Response:**

```json
{
  "success": true,
  "data": [
    /* matching journals */
  ]
}
```

---

### Create Journal

```http
POST /journals
Content-Type: application/json

{
  "issn": "1234-5678",
  "productId": "12345",
  "title": "New Journal Title",
  "shortcutUrl": "http://...",
  "subjectCollections": ["Computer Science"],
  "secondaryLevels": ["AI"]
}
```

**Required Fields:**

- `issn`: Must be unique
- `title`: Journal name

**Response:** (201 Created)

```json
{
  "success": true,
  "data": {
    /* created journal */
  }
}
```

---

### Update Journal

```http
PUT /journals/:id
Content-Type: application/json

{
  "title": "Updated Title",
  "subjectCollections": ["Computer Science", "Engineering"]
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    /* updated journal */
  }
}
```

---

### Delete Journal

```http
DELETE /journals/:id
```

**Response:**

```json
{
  "success": true,
  "message": "Journal deleted successfully"
}
```

---

## Statistics & Analytics

### Get Database Statistics

```http
GET /journals/stats
```

**Response:**

```json
{
  "success": true,
  "data": {
    "total": 464,
    "bySubject": [
      {
        "_id": "Computer Science",
        "count": 150
      },
      {
        "_id": "Engineering",
        "count": 120
      }
    ],
    "byLevel": [
      {
        "_id": "Computer Science Applications",
        "count": 25
      }
    ]
  }
}
```

---

## Health Check

### API Health

```http
GET /health
```

**Response:**

```json
{
  "status": "API is running",
  "timestamp": "2026-05-23T10:00:00Z"
}
```

---

## Error Responses

### Bad Request (400)

```json
{
  "success": false,
  "error": "ISSN and Title are required"
}
```

### Conflict (409)

```json
{
  "success": false,
  "error": "Journal with this ISSN already exists"
}
```

### Not Found (404)

```json
{
  "success": false,
  "error": "Journal not found"
}
```

### Internal Server Error (500)

```json
{
  "success": false,
  "error": "Internal server error message"
}
```

---

## Rate Limiting

Currently no rate limiting. Can be added with express-rate-limit middleware.

---

## Pagination

All list endpoints support pagination:

```http
GET /journals?page=2&limit=50
```

**Pagination Response:**

```json
{
  "pagination": {
    "page": 2,
    "limit": 50,
    "total": 464,
    "pages": 10
  }
}
```

- `page`: Current page (1-indexed)
- `limit`: Items per page
- `total`: Total items in database
- `pages`: Total number of pages

---

## cURL Examples

```bash
# Get all journals
curl http://localhost:5000/api/v1/journals

# Get journals by subject
curl "http://localhost:5000/api/v1/journals/subject/Computer%20Science"

# Search journals
curl "http://localhost:5000/api/v1/journals/search?q=network"

# Get statistics
curl http://localhost:5000/api/v1/journals/stats

# Create new journal
curl -X POST http://localhost:5000/api/v1/journals \
  -H "Content-Type: application/json" \
  -d '{
    "issn": "1234-5678",
    "title": "Test Journal",
    "subjectCollections": ["Computer Science"],
    "secondaryLevels": ["AI"]
  }'

# Update journal
curl -X PUT http://localhost:5000/api/v1/journals/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated Title"}'

# Delete journal
curl -X DELETE http://localhost:5000/api/v1/journals/507f1f77bcf86cd799439011
```

---

## Postman Collection

Import this into Postman as a collection:

```json
{
  "info": {
    "name": "Elsevier Journals API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Get All Journals",
      "request": {
        "method": "GET",
        "url": {
          "raw": "{{base_url}}/journals?page=1&limit=20",
          "host": ["{{base_url}}"],
          "path": ["journals"],
          "query": [
            { "key": "page", "value": "1" },
            { "key": "limit", "value": "20" }
          ]
        }
      }
    }
  ],
  "variable": [
    {
      "key": "base_url",
      "value": "http://localhost:5000/api/v1"
    }
  ]
}
```
