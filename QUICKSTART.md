# Quick Start Guide

## First Time Setup (5 minutes)

### 1. Start MongoDB

```bash
# If using local MongoDB
mongod

# Or if using MongoDB Atlas, get your connection string
```

### 2. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URL
npm run dev
```

✓ Backend running on `http://localhost:5000`

### 3. Setup Frontend (new terminal)

```bash
cd frontend
npm install
npm run dev
```

✓ Frontend running on `http://localhost:3000`

### 4. Open in Browser

Visit `http://localhost:3000`

---

## File Structure Overview

```
backend/
├── src/server.js           ← Main server entry point
├── src/config/database.js  ← MongoDB connection
├── src/models/journal.js   ← Journal model
├── src/controllers/        ← API handlers
└── src/routes/journals.js  ← API routes

frontend/
├── src/App.jsx             ← Main app component
├── src/pages/              ← Page components
├── src/components/         ← Reusable components
├── src/utils/api.js        ← API client
└── src/styles/             ← Tailwind CSS
```

---

## Common Commands

### Backend

```bash
npm run dev     # Start with auto-reload
npm start       # Start production
npm test        # Run tests
```

### Frontend

```bash
npm run dev     # Start dev server
npm run build   # Build for production
npm run preview # Preview build locally
```

---

## Troubleshooting

### MongoDB Connection Error

- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Verify database exists or create it

### Port Already in Use

- Backend: Change `PORT` in `.env`
- Frontend: Vite uses 3000, change in `vite.config.js`

### CORS Errors

- Frontend and backend must be able to communicate
- Backend `CORS_ORIGIN` must match frontend URL
- Default: Backend=`http://localhost:5000`, Frontend=`http://localhost:3000`

### Module Not Found

- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

---

## API Testing

### Using cURL

```bash
# Get all journals
curl http://localhost:5000/api/v1/journals

# Search journals
curl "http://localhost:5000/api/v1/journals/search?q=AI"

# Get statistics
curl http://localhost:5000/api/v1/journals/stats
```

### Using Postman

1. Import endpoints from API documentation
2. Set Base URL to `http://localhost:5000/api/v1`
3. Test each endpoint

---

## Next Steps

1. **Import Data**: Use `mongodb_operations.py` to populate database
2. **Customize UI**: Edit components in `frontend/src/components/`
3. **Add Features**: Extend API endpoints in `backend/src/routes/`
4. **Deploy**: Push to Heroku (backend) and Vercel (frontend)
