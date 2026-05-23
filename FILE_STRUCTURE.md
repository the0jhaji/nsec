# File Structure Guide

## Complete Project Tree

```
nsec/
│
├── 📁 backend/                          # Express.js REST API
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js              # MongoDB connection setup
│   │   ├── controllers/
│   │   │   └── journalController.js     # API endpoint handlers
│   │   ├── models/
│   │   │   └── journal.js               # Journal data model & queries
│   │   ├── middleware/                  # (Reserved for future middleware)
│   │   ├── routes/
│   │   │   └── journals.js              # API route definitions
│   │   └── server.js                    # Main server entry point
│   ├── package.json                     # Backend dependencies
│   ├── .env.example                     # Environment variables template
│   ├── .gitignore                       # Git ignore rules
│   └── README.md                        # Backend-specific docs
│
├── 📁 frontend/                         # React.js UI Application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx               # Top navigation bar
│   │   │   ├── Footer.jsx               # Footer component
│   │   │   ├── SearchBar.jsx            # Journal search input
│   │   │   ├── JournalsList.jsx         # Grid/list of journals
│   │   │   └── JournalCard.jsx          # Individual journal card
│   │   ├── pages/
│   │   │   ├── HomePage.jsx             # Landing page
│   │   │   ├── JournalsListPage.jsx     # All journals page
│   │   │   ├── JournalDetailPage.jsx    # Single journal detail
│   │   │   └── NotFoundPage.jsx         # 404 page
│   │   ├── styles/
│   │   │   └── globals.css              # Global Tailwind styles
│   │   ├── utils/
│   │   │   └── api.js                   # Axios API client
│   │   ├── App.jsx                      # Main app component
│   │   └── main.jsx                     # React entry point
│   ├── public/                          # Static assets
│   ├── index.html                       # HTML entry point
│   ├── vite.config.js                   # Vite configuration
│   ├── tailwind.config.js               # Tailwind CSS config
│   ├── postcss.config.js                # PostCSS config
│   ├── package.json                     # Frontend dependencies
│   ├── .gitignore                       # Git ignore rules
│   └── README.md                        # Frontend-specific docs
│
├── 📁 database/                         # Original data files
│   └── Elsevier 464 Title...xlsx        # Source Excel file
│
├── 📄 README.md                         # Main project documentation
├── 📄 QUICKSTART.md                     # Quick setup guide
├── 📄 API_DOCS.md                       # API endpoint documentation
├── 📄 DEPLOYMENT.md                     # Production deployment guide
├── 📄 CONFIG.md                         # Configuration reference
├── 📄 mongodb_schema.js                 # MongoDB schema definitions
├── 📄 mongodb_schema.json               # Schema in JSON format
├── 📄 mongodb_operations.py             # Python MongoDB operations
├── 📄 .gitignore                        # Root git ignore
└── 📄 PROJECT_ID: 7835837546061828064  # Stitch project ID
```

---

## Key File Descriptions

### Backend Files

#### `src/server.js`

- Main Express application
- Middleware setup (CORS, body parser)
- Route registration
- Server startup and MongoDB connection

#### `src/config/database.js`

- MongoDB connection management
- Connection pooling setup
- Database initialization

#### `src/models/journal.js`

- Journal class with database operations
- CRUD methods (create, read, update, delete)
- Query methods (search, filter, aggregate)
- Statistics calculations

#### `src/controllers/journalController.js`

- Request handlers for all API endpoints
- Input validation
- Error handling
- Response formatting

#### `src/routes/journals.js`

- API route definitions
- HTTP method mapping
- Route parameters and query strings

---

### Frontend Files

#### `src/App.jsx`

- Main application component
- React Router setup
- Global layout wrapper (Header, Footer)

#### `src/main.jsx`

- React DOM render entry point
- imports global CSS

#### `src/pages/HomePage.jsx`

- Landing page with statistics
- Featured journals showcase
- Search bar

#### `src/pages/JournalsListPage.jsx`

- Full journals list with pagination
- Filter sidebar
- Search functionality

#### `src/pages/JournalDetailPage.jsx`

- Single journal detailed view
- All metadata display
- Related actions

#### `src/components/Header.jsx`

- Responsive navigation
- Mobile menu toggle
- Logo and branding

#### `src/components/JournalCard.jsx`

- Individual journal preview card
- Subject badges
- Quick actions

#### `src/utils/api.js`

- Axios client configuration
- All API endpoint methods
- Response/error handling

---

### Configuration Files

#### Backend

- `package.json` - Dependencies and scripts
- `.env` - Environment variables (not in git)
- `.env.example` - Template for env vars
- `.gitignore` - Git exclusions

#### Frontend

- `vite.config.js` - Vite build configuration
- `tailwind.config.js` - Tailwind CSS config
- `postcss.config.js` - PostCSS plugins
- `index.html` - HTML template
- `package.json` - Dependencies and scripts

---

### Documentation Files

- `README.md` - Main overview and setup
- `QUICKSTART.md` - Fast setup guide
- `API_DOCS.md` - Complete API reference
- `DEPLOYMENT.md` - Production deployment
- `CONFIG.md` - Configuration options
- `mongodb_schema.js` - MongoDB schema code
- `mongodb_schema.json` - Schema documentation

---

## File Size Guide

- `src/server.js`: ~100 lines
- `src/models/journal.js`: ~150 lines
- `src/controllers/journalController.js`: ~200 lines
- `src/routes/journals.js`: ~40 lines
- `frontend/src/App.jsx`: ~30 lines
- `frontend/index.html`: ~15 lines
- Average component: 50-100 lines

---

## Modifying Files

### To Add New API Endpoint:

1. Add handler in `controllers/journalController.js`
2. Add route in `routes/journals.js`
3. Update `frontend/src/utils/api.js` with new method
4. Use in component and update docs

### To Add New Page:

1. Create `pages/YourPage.jsx`
2. Add route in `App.jsx`
3. Update `Header.jsx` navigation
4. Create components if needed

### To Change Database Schema:

1. Update `models/journal.js`
2. Update MongoDB schema files
3. Run migrations (if data exists)

---

## File Naming Conventions

- **Components**: PascalCase (Header.jsx)
- **Pages**: PascalCase + Page suffix (HomePage.jsx)
- **Utils**: camelCase (api.js)
- **Styles**: CSS files or globals.css
- **Backend routes**: camelCase (journals.js)
- **Backend models**: PascalCase (journal.js)
