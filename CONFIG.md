# Project Configuration

## Environment Setup

### Backend Configuration

#### .env File

```env
# Database
MONGODB_URI=mongodb://localhost:27017/elsevier_journals
MONGODB_ATLAS_URI=mongodb+srv://user:password@cluster.mongodb.net/elsevier_journals

# Server
PORT=5000
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:3000

# API
API_VERSION=v1
```

#### Development vs Production

```env
# Development
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/...

# Production
NODE_ENV=production
MONGODB_ATLAS_URI=mongodb+srv://...
PORT=8000
CORS_ORIGIN=https://your-domain.com
```

---

### Frontend Configuration

#### Vite Config

- Port: 3000 (change in vite.config.js)
- API proxy to backend
- HMR enabled for development

#### Tailwind Config

- Responsive breakpoints defined
- Custom colors configured
- Utility classes available

#### Environment Variables

```env
VITE_API_URL=http://localhost:5000/api/v1
```

---

## Features Configuration

### Pagination

- Default limit: 20 journals per page
- Adjustable in API calls
- UI components handle pagination state

### Search

- Full-text search on: title, ISSN, productId
- Case-insensitive
- Real-time search not implemented (use form submit)

### Filtering

- By subject collection
- By secondary level
- Combinable filters

---

## Responsive Design

### Breakpoints

```css
xs: 320px    /* Mobile phones */
sm: 640px    /* Large phones/small tablets */
md: 768px    /* Tablets */
lg: 1024px   /* Desktops */
xl: 1280px   /* Large desktops */
2xl: 1536px  /* Extra large screens */
```

### Mobile-First Approach

- Base styles for mobile
- Enhanced with `sm:`, `md:`, `lg:` prefixes
- Menu toggle for small screens
- Stack layout on mobile, grid on desktop

---

## Component Hierarchy

```
App
├── Header
│   └── Navigation (responsive menu)
├── Main Routes
│   ├── HomePage
│   │   ├── SearchBar
│   │   ├── Statistics (responsive grid)
│   │   └── JournalsList
│   ├── JournalsListPage
│   │   ├── SearchBar
│   │   ├── Sidebar (hidden on mobile)
│   │   └── JournalsList
│   ├── JournalDetailPage
│   │   └── Journal detail info
│   └── NotFoundPage
└── Footer
```

---

## API Integration

### Axios Configuration

- Base URL from environment
- CORS enabled
- Error handling on requests
- Timeout: 30s (default)

### Error Handling

- 400: Bad request (validation error)
- 404: Not found
- 409: Conflict (duplicate ISSN)
- 500: Server error

---

## Database Indexes

Automatically created indexes:

1. `issn` - Unique index
2. `title` - Text index (full-text search)
3. `subjectCollections` - Array index
4. `secondaryLevels` - Array index
5. `productId` - Regular index
6. `createdAt` - Timestamp index

---

## Performance Considerations

### Backend

- Pagination reduces load
- Indexes on frequently queried fields
- Response compression with gzip
- Connection pooling for MongoDB

### Frontend

- Code splitting with React.lazy()
- CSS purging with Tailwind
- Image optimization
- Caching with HTTP headers

---

## Security Considerations

### Frontend

- Input validation on forms
- XSS protection with React
- HTTPS in production
- Secure headers

### Backend

- Input validation on all endpoints
- CORS properly configured
- No sensitive data in responses
- Rate limiting (recommended)
- Environment variable protection

### Database

- MongoDB Atlas encryption
- IP whitelist
- Database user permissions
- Regular backups

---

## Development Tools

### Frontend

- React DevTools browser extension
- Vite HMR for fast reload
- Tailwind IntelliSense (VS Code)
- Prettier for formatting

### Backend

- Nodemon for auto-reload
- MongoDB Compass for DB inspection
- Postman for API testing
- VS Code extensions for debugging

---

## Build Optimization

### Frontend Build

- Minification: Enabled
- Code splitting: Enabled
- Source maps: Optional
- Asset optimization: Enabled

### Backend

- No build step required
- Assets served as-is
- Environment variables injected

---

## Testing (Future)

### Frontend

- Unit tests: Jest + React Testing Library
- E2E tests: Cypress or Playwright

### Backend

- Unit tests: Mocha/Jest
- Integration tests: Test endpoints
- Database tests: Test queries

---

## Maintenance

### Regular Tasks

1. Update dependencies: `npm outdated`
2. Security audit: `npm audit`
3. Database optimization: `db.collection.reIndex()`
4. Log rotation: Enable in production
5. Monitoring: Check alerts weekly

### Backup Schedule

- MongoDB: Daily snapshots
- Code: Push to GitHub
- Documentation: Keep updated

---

## Scaling Strategy

### Phase 1: Current

- Single backend server
- Single MongoDB instance
- Frontend on CDN

### Phase 2: Growth

- Load balancer
- MongoDB Atlas (auto-scaling)
- Caching layer (Redis)
- CDN for static assets

### Phase 3: Enterprise

- Horizontal scaling
- Sharding for MongoDB
- Message queues
- Microservices
