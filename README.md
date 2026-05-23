# Elsevier Journals Management System

A full-stack web application for managing and exploring Elsevier journal publications with a responsive design for mobile, tablet, and desktop devices.

## Project Structure

```
nsec/
├── backend/                 # Express.js REST API
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # Route handlers
│   │   ├── models/         # Data models
│   │   ├── routes/         # API endpoints
│   │   └── server.js       # Main server file
│   ├── package.json
│   └── .env.example
├── frontend/               # React.js UI
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/          # Page components
│   │   ├── styles/         # Global CSS
│   │   ├── utils/          # API client and helpers
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── database/               # Raw data files
└── mongodb_schema.js       # MongoDB schema definitions
```

## Tech Stack

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **CORS** - Cross-origin resource sharing
- **Nodemon** - Development auto-reload

### Frontend

- **React 18** - UI framework
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client

## Getting Started

### Prerequisites

- Node.js v16+ and npm
- MongoDB (local or cloud)
- Git

### Backend Setup

1. **Navigate to backend folder**

   ```bash
   cd backend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your MongoDB connection string:

   ```env
   MONGODB_URI=mongodb://localhost:27017/elsevier_journals
   PORT=5000
   CORS_ORIGIN=http://localhost:3000
   ```

4. **Start the server**

   ```bash
   # Development mode (with auto-reload)
   npm run dev

   # Production mode
   npm start
   ```

   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend folder**

   ```bash
   cd frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

   Frontend will run on `http://localhost:3000`

4. **Build for production**

   ```bash
   npm run build
   ```

   Output will be in `dist/` folder

## API Endpoints

### Base URL: `http://localhost:5000/api/v1`

#### Journals

- `GET /journals` - Get all journals (paginated)
- `GET /journals/:id` - Get journal by ID
- `GET /journals/issn/:issn` - Get journal by ISSN
- `GET /journals/subject/:subject` - Get journals by subject
- `GET /journals/level/:level` - Get journals by secondary level
- `POST /journals` - Create new journal
- `PUT /journals/:id` - Update journal
- `DELETE /journals/:id` - Delete journal

#### Search & Statistics

- `GET /journals/search?q=query` - Search journals
- `GET /journals/stats` - Get database statistics

#### Health

- `GET /health` - Check API status

### Query Parameters

- `page` (default: 1) - Page number for pagination
- `limit` (default: 20) - Items per page

### Response Format

```json
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 464,
    "pages": 24
  }
}
```

## Features

### Frontend

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Home page with statistics and featured journals
- ✅ Journals list with pagination
- ✅ Search functionality
- ✅ Filter by subject and category
- ✅ Journal detail view
- ✅ Mobile-friendly navigation
- ✅ Tailwind CSS styling
- ✅ Light and clean UI

### Backend

- ✅ RESTful API endpoints
- ✅ MongoDB integration
- ✅ CORS enabled for frontend
- ✅ Pagination support
- ✅ Search and filtering
- ✅ Statistics aggregation
- ✅ Error handling
- ✅ Environment configuration

## Responsive Breakpoints

The application is fully responsive with the following breakpoints:

- **Mobile**: 320px - 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px+

All components adapt to screen size automatically using Tailwind CSS.

## Database Schema

### journals collection

```javascript
{
  _id: ObjectId,
  issn: String (unique),
  productId: String,
  title: String,
  shortcutUrl: String,
  subjectCollections: [String],
  secondaryLevels: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### categories collection (optional)

```javascript
{
  _id: ObjectId,
  name: String (unique),
  type: String, // 'subject_collection' or 'secondary_level'
  count: Integer,
  createdAt: Date
}
```

## Importing Data

To import the Elsevier journals data from the Excel file:

1. Use the `mongodb_operations.py` script in the root directory
2. Run: `python mongodb_operations.py`
3. Update the connection string if needed

## Environment Variables

### Backend (.env)

```env
MONGODB_URI=mongodb://localhost:27017/elsevier_journals
MONGODB_ATLAS_URI=
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
API_VERSION=v1
```

### Frontend (.env.local) - Optional

```env
VITE_API_URL=http://localhost:5000/api/v1
```

## Development

### Backend Development

- Hot reload with Nodemon
- API testing with curl or Postman
- MongoDB Compass for database inspection

### Frontend Development

- Hot module replacement (HMR) with Vite
- React DevTools for debugging
- Responsive design testing in DevTools

## Building for Production

### Backend

```bash
cd backend
npm install --production
NODE_ENV=production node src/server.js
```

### Frontend

```bash
cd frontend
npm run build
# Deploy dist/ folder to static hosting
```

## Deployment

### Backend Deployment Options

- Heroku, Railway, Render, DigitalOcean
- Environment variables configuration required
- MongoDB Atlas for cloud database

### Frontend Deployment Options

- Vercel, Netlify, GitHub Pages
- Build outputs in `dist/` folder
- Update `CORS_ORIGIN` in backend for production URL

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

ISC License

## Support

For issues or questions, please open an issue in the repository.

---

**Created**: May 2026  
**Project ID**: 7835837546061828064
