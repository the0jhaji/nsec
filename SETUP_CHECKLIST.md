# Setup Checklist

## Pre-Installation

- [ ] Node.js v16+ installed
- [ ] npm v8+ installed
- [ ] MongoDB installed locally OR MongoDB Atlas account
- [ ] Git installed
- [ ] Code editor (VS Code recommended)

---

## Initial Setup (Backend)

- [ ] Navigate to `backend` folder
- [ ] Run `npm install`
- [ ] Copy `.env.example` to `.env`
- [ ] Update MongoDB connection in `.env`
  - [ ] Set `MONGODB_URI` for local
  - [ ] OR set `MONGODB_ATLAS_URI` for cloud
- [ ] Verify connection by checking `src/config/database.js`

---

## Initial Setup (Frontend)

- [ ] Navigate to `frontend` folder
- [ ] Run `npm install`
- [ ] Verify Tailwind CSS configuration
- [ ] Check `vite.config.js` proxy settings
- [ ] Verify `src/utils/api.js` has correct API URL

---

## Running Locally

### Terminal 1: Start Backend

- [ ] `cd backend`
- [ ] `npm run dev`
- [ ] Verify message: "✓ Server running on http://localhost:5000"
- [ ] Test health: Visit `http://localhost:5000/health`

### Terminal 2: Start Frontend

- [ ] `cd frontend`
- [ ] `npm run dev`
- [ ] Verify message showing port 3000
- [ ] Frontend should open automatically or visit `http://localhost:3000`

### Terminal 3: MongoDB (if local)

- [ ] Start MongoDB: `mongod`
- [ ] Verify connection in backend console

---

## Data Setup

- [ ] MongoDB database `elsevier_journals` created
- [ ] Collections: `journals` and `categories` (optional)
- [ ] Import data using `mongodb_operations.py` or bulk upload
- [ ] Verify data in MongoDB Compass or Atlas

---

## Testing the Application

### Backend API Testing

- [ ] GET `/api/v1/journals` - Returns journals list
- [ ] GET `/api/v1/journals/stats` - Returns statistics
- [ ] GET `/api/v1/journals/search?q=test` - Search works
- [ ] POST `/api/v1/journals` - Can create journal
- [ ] PUT `/api/v1/journals/:id` - Can update journal
- [ ] DELETE `/api/v1/journals/:id` - Can delete journal

### Frontend Testing

- [ ] Homepage loads with stats
- [ ] Featured journals display
- [ ] Search bar is functional
- [ ] Can navigate to Journals page
- [ ] List pagination works
- [ ] Can view journal details
- [ ] Responsive on mobile (F12 DevTools)
- [ ] Responsive on tablet view
- [ ] Desktop view looks good

---

## Responsive Design Testing

### Mobile (320px - 640px)

- [ ] Menu hamburger toggle works
- [ ] Header is compact
- [ ] Cards stack vertically
- [ ] Buttons are touch-friendly
- [ ] Text is readable
- [ ] Images scale properly
- [ ] No horizontal scroll

### Tablet (641px - 1024px)

- [ ] Layout adapts to tablet size
- [ ] 2-column grid displays correctly
- [ ] Sidebar appears
- [ ] Touch interactions work well

### Desktop (1025px+)

- [ ] Full layout displays
- [ ] 3-column grid for journals
- [ ] Sidebar and content side-by-side
- [ ] Hover effects work

---

## Browser Testing

- [ ] Chrome/Edge - Latest version
- [ ] Firefox - Latest version
- [ ] Safari - Latest version (if macOS)
- [ ] Mobile Chrome
- [ ] Mobile Safari

---

## Environment Configuration

- [ ] Backend `.env` file created from `.env.example`
- [ ] All required variables set
- [ ] MongoDB connection string verified
- [ ] CORS_ORIGIN matches frontend URL
- [ ] NODE_ENV set to development
- [ ] No hardcoded secrets in code

---

## Project Structure Verification

- [ ] `backend/src/server.js` exists
- [ ] `backend/src/config/database.js` exists
- [ ] `backend/src/models/journal.js` exists
- [ ] `backend/src/controllers/journalController.js` exists
- [ ] `backend/src/routes/journals.js` exists
- [ ] `frontend/src/App.jsx` exists
- [ ] `frontend/src/pages/` has all pages
- [ ] `frontend/src/components/` has all components
- [ ] `frontend/index.html` exists
- [ ] Documentation files present

---

## Dependencies Check

### Backend

- [ ] express: ^4.18.2
- [ ] mongodb: ^6.3.0
- [ ] dotenv: ^16.3.1
- [ ] cors: ^2.8.5
- [ ] nodemon: ^3.0.1 (dev)

### Frontend

- [ ] react: ^18.2.0
- [ ] react-dom: ^18.2.0
- [ ] react-router-dom: ^6.16.0
- [ ] axios: ^1.5.0
- [ ] tailwindcss: ^3.3.5
- [ ] vite: ^5.0.0

---

## Code Quality

- [ ] No console.error in production code
- [ ] All imports are used
- [ ] No unused variables
- [ ] Code is properly formatted
- [ ] Comments where needed
- [ ] Error handling implemented
- [ ] No hardcoded URLs
- [ ] No logging sensitive data

---

## Documentation

- [ ] README.md reviewed
- [ ] QUICKSTART.md reviewed
- [ ] API_DOCS.md reviewed
- [ ] CONFIG.md reviewed
- [ ] DEPLOYMENT.md reviewed
- [ ] FILE_STRUCTURE.md reviewed
- [ ] .env.example has all required variables
- [ ] Comments in code are clear

---

## Git Setup

- [ ] `.gitignore` properly configured
- [ ] `node_modules` will be ignored
- [ ] `.env` file will be ignored
- [ ] `dist` folder will be ignored
- [ ] Repository initialized: `git init`
- [ ] Initial commit made: `git commit -m "Initial commit"`

---

## Optional: Pre-Deployment Checklist

- [ ] Security audit: `npm audit`
- [ ] Dependencies updated: `npm outdated`
- [ ] Tests written and passing
- [ ] Production build tested: `npm run build`
- [ ] Environment variables documented
- [ ] Backup strategy planned
- [ ] Monitoring setup considered
- [ ] SSL certificate obtained
- [ ] Domain name secured

---

## Troubleshooting Done

- [ ] MongoDB connection verified
- [ ] CORS errors resolved
- [ ] Port conflicts addressed
- [ ] Dependencies conflict resolved
- [ ] API endpoints tested
- [ ] Frontend components load
- [ ] Responsive design verified

---

## Team Onboarding

- [ ] Project cloned
- [ ] Dependencies installed
- [ ] `.env` file created
- [ ] Developers can run both services
- [ ] Developers can access documentation
- [ ] Developers understand project structure
- [ ] Communication channel setup (Slack/Teams)
- [ ] Access to MongoDB granted

---

## First Deploy Preparation

- [ ] Database backup taken
- [ ] Production environment variables ready
- [ ] Frontend build tested: `npm run build`
- [ ] Backend tested with production config
- [ ] SSL certificates ready
- [ ] Domain configured
- [ ] CDN setup (optional)
- [ ] Monitoring enabled
- [ ] Deployment strategy documented

---

## Post-Launch

- [ ] Monitor error logs
- [ ] Check API response times
- [ ] Verify database performance
- [ ] Monitor user traffic
- [ ] Gather user feedback
- [ ] Plan updates and improvements
- [ ] Schedule maintenance windows
- [ ] Update documentation if needed

---

## Quick Reset

If you need to restart everything:

```bash
# Reset backend
cd backend
rm -rf node_modules package-lock.json
npm install
npm run dev

# Reset frontend (in new terminal)
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev

# Reset MongoDB (optional)
# Drop database and re-import data
```

---

## Completed! 🎉

Once all checkboxes are marked, your Elsevier Journals Management System is ready for development and deployment!
