# Deployment Guide

## Deploying to Production

### Backend Deployment

#### Option 1: Heroku

1. Install Heroku CLI
2. Create Heroku account and app
3. Add MongoDB Atlas connection string to Heroku Config Vars
4. Deploy:
   ```bash
   heroku login
   git init
   heroku create your-app-name
   git push heroku main
   ```

#### Option 2: Railway

1. Connect GitHub repository
2. Add MongoDB Atlas connection string
3. Deploy automatically

#### Option 3: Render

1. Connect GitHub repository
2. Create Web Service
3. Set environment variables:
   - `MONGODB_ATLAS_URI`
   - `PORT=10000` (Render default)
   - `CORS_ORIGIN=your-frontend-url.com`

#### Option 4: DigitalOcean App Platform

1. Connect GitHub
2. Add MongoDB connection string
3. Deploy

**Important Environment Variables for Production:**

```env
NODE_ENV=production
MONGODB_ATLAS_URI=mongodb+srv://user:pass@cluster.mongodb.net/elsevier_journals
CORS_ORIGIN=https://your-frontend-domain.com
PORT=8000
```

---

### Frontend Deployment

#### Option 1: Vercel (Recommended)

1. Install Vercel CLI: `npm i -g vercel`
2. Push code to GitHub
3. Connect repository to Vercel
4. Configure environment:
   ```env
   VITE_API_URL=https://your-backend-api.com/api/v1
   ```
5. Deploy automatically on push

#### Option 2: Netlify

1. Connect GitHub repository
2. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Add environment variables:
   ```env
   VITE_API_URL=https://your-backend-api.com/api/v1
   ```

#### Option 3: GitHub Pages

1. Build: `npm run build`
2. Deploy `dist/` folder to GitHub Pages
3. Update `vite.config.js`:
   ```js
   export default {
     base: "/your-repo-name/",
   };
   ```

#### Option 4: AWS S3 + CloudFront

1. Build frontend: `npm run build`
2. Upload `dist/` to S3
3. Create CloudFront distribution
4. Set CORS and API endpoints

---

## Using MongoDB Atlas

### Setup MongoDB Atlas

1. Create account at mongodb.com/cloud/atlas
2. Create a cluster
3. Create database user
4. Add IP whitelist (allow all or specific)
5. Get connection string: `mongodb+srv://user:pass@cluster.mongodb.net/elsevier_journals`

### Add to Backend

```env
MONGODB_ATLAS_URI=mongodb+srv://user:password@cluster.mongodb.net/elsevier_journals
MONGODB_URI=mongodb://localhost:27017/elsevier_journals
```

---

## Docker Deployment (Advanced)

### Dockerfile for Backend

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY src ./src
EXPOSE 5000
CMD ["node", "src/server.js"]
```

### Docker Compose

```yaml
version: "3.8"
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      MONGODB_URI: mongodb://mongo:27017/elsevier_journals
    depends_on:
      - mongo

  mongo:
    image: mongo:6
    volumes:
      - mongo_data:/data/db

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      VITE_API_URL: http://backend:5000/api/v1

volumes:
  mongo_data:
```

---

## Performance Optimization

### Backend

1. Enable compression:

   ```js
   import compression from "compression";
   app.use(compression());
   ```

2. Add caching headers
3. Use database indexes (already configured)
4. Add rate limiting

### Frontend

1. Code splitting with React.lazy()
2. Image optimization
3. CSS minification (Vite does this)
4. Remove unused dependencies

---

## Monitoring & Logging

### Backend Monitoring

- Use Sentry for error tracking
- Winston for logging
- PM2 for process management

### Frontend Monitoring

- Sentry for JS errors
- LogRocket for user sessions
- Google Analytics

---

## SSL/HTTPS

### Auto with Let's Encrypt

- Heroku/Railway/Render: Automatic
- AWS Certificate Manager: Free
- Cloudflare: Free tier

---

## Backup Strategy

### MongoDB Atlas

- Automatic backups enabled
- Daily snapshots
- Point-in-time recovery

### Scheduled Backups

```bash
# Backup MongoDB
mongodump --uri "mongodb+srv://..." --out ./backup

# Restore
mongorestore ./backup
```

---

## CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: 18
      - run: cd backend && npm install && npm test
      - run: cd frontend && npm install && npm run build
      - run: git push heroku main
```

---

## Cost Estimation

- **MongoDB Atlas**: $0 (free tier) - $23+/month
- **Backend Hosting**: $0 (free tier) - $25+/month
- **Frontend Hosting**: $0 (free tier) - $20+/month
- **Domain**: $10-15/year
- **Total**: $0-80+/month

---

## Domain Configuration

### Setup Custom Domain

1. Buy domain from registrar (GoDaddy, Namecheap, etc.)
2. Point DNS to hosting provider:
   - Vercel: Add nameservers
   - Netlify: Add custom domain in settings
   - Route 53: Create hosted zone

### SSL Certificate

- Automatic with Vercel/Netlify
- Let's Encrypt with custom servers

---

## Rollback Strategy

### Quick Rollback

- Use `git revert` for code changes
- MongoDB: Point-in-time recovery
- Frontend: Previous deployment versions

---

## Post-Deployment Checklist

- [ ] Database connected and populated
- [ ] API endpoints responding
- [ ] Frontend loading correctly
- [ ] CORS configured properly
- [ ] Environment variables set
- [ ] SSL certificate active
- [ ] Monitoring enabled
- [ ] Backups configured
- [ ] Team has access
- [ ] Documentation updated
