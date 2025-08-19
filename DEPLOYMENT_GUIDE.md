# PeerDrop Production Deployment Guide

## 🚀 **Quick Deployment Options**

### Option 1: Railway + Vercel (Recommended)
- **Backend**: Railway (Node.js)
- **Frontend**: Vercel (React)
- **Domain**: Custom domain support

### Option 2: Render + Netlify
- **Backend**: Render (Node.js)
- **Frontend**: Netlify (React)
- **Domain**: Custom domain support

---

## 📋 **Prerequisites**

1. **GitHub Account** - For code repository
2. **Railway Account** - For backend hosting
3. **Vercel Account** - For frontend hosting
4. **Custom Domain** (Optional) - For professional URL

---

## 🔧 **Backend Deployment (Railway)**

### Step 1: Prepare Backend
```bash
cd backend
npm install
```

### Step 2: Deploy to Railway
1. Go to [Railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your PeerDrop repository
4. Set root directory to `backend`
5. Add environment variables:
   ```
   PORT=5001
   NODE_ENV=production
   FRONTEND_URL=https://peerdrop.vercel.app
   CORS_ORIGIN=https://peerdrop.vercel.app
   ```
6. Deploy

### Step 3: Get Backend URL
- Railway will provide a URL like: `https://peerdrop-backend-production.up.railway.app`
- Copy this URL for frontend configuration

---

## 🎨 **Frontend Deployment (Vercel)**

### Step 1: Prepare Frontend
```bash
cd frontend
npm install
npm run build
```

### Step 2: Deploy to Vercel
1. Go to [Vercel.com](https://vercel.com)
2. Click "New Project" → "Import Git Repository"
3. Select your PeerDrop repository
4. Set root directory to `frontend`
5. Add environment variables:
   ```
   REACT_APP_BACKEND_URL=https://peerdrop-backend-production.up.railway.app
   ```
6. Deploy

### Step 3: Configure Domain
1. In Vercel dashboard, go to "Settings" → "Domains"
2. Add custom domain: `peerdrop.anycustomfreedomain.name`
3. Configure DNS records as instructed

---

## 🌐 **Custom Domain Setup**

### Option 1: Free Domain Providers
- **Freenom**: Get free `.tk`, `.ml`, `.ga` domains
- **InfinityFree**: Free hosting with domains
- **000webhost**: Free hosting with subdomains

### Option 2: Paid Domain Providers
- **Namecheap**: Affordable domains
- **GoDaddy**: Popular domain provider
- **Google Domains**: Clean interface

### DNS Configuration
```
Type: CNAME
Name: peerdrop
Value: peerdrop.vercel.app
TTL: 3600
```

---

## 🔒 **Environment Variables**

### Backend (Railway)
```env
PORT=5001
NODE_ENV=production
FRONTEND_URL=https://peerdrop.anycustomfreedomain.name
CORS_ORIGIN=https://peerdrop.anycustomfreedomain.name
```

### Frontend (Vercel)
```env
REACT_APP_BACKEND_URL=https://peerdrop-backend-production.up.railway.app
```

---

## 📊 **Health Checks**

### Backend Health Check
- URL: `https://peerdrop-backend-production.up.railway.app/health`
- Expected Response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "rooms": 0,
  "connections": 0,
  "environment": "production"
}
```

### Frontend Health Check
- URL: `https://peerdrop.anycustomfreedomain.name`
- Should load the PeerDrop application

---

## 🔧 **Troubleshooting**

### Common Issues

1. **CORS Errors**
   - Ensure `FRONTEND_URL` and `CORS_ORIGIN` are set correctly
   - Check that URLs match exactly (including protocol)

2. **WebSocket Connection Issues**
   - Verify backend URL is accessible
   - Check firewall settings

3. **Build Failures**
   - Ensure all dependencies are installed
   - Check for TypeScript/ESLint errors

4. **Domain Not Working**
   - Verify DNS propagation (can take 24-48 hours)
   - Check SSL certificate status

### Debug Commands
```bash
# Test backend locally
cd backend
npm start

# Test frontend locally
cd frontend
npm start

# Check build
cd frontend
npm run build
```

---

## 📈 **Monitoring & Analytics**

### Railway Monitoring
- CPU/Memory usage
- Request logs
- Error tracking

### Vercel Analytics
- Page views
- Performance metrics
- Error tracking

---

## 🔄 **Continuous Deployment**

### GitHub Actions (Optional)
```yaml
name: Deploy to Production
on:
  push:
    branches: [main]
jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Railway
        run: |
          # Railway CLI commands
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        run: |
          # Vercel CLI commands
```

---

## 🎉 **Post-Deployment Checklist**

- [ ] Backend is accessible at Railway URL
- [ ] Frontend is accessible at Vercel URL
- [ ] Custom domain is configured
- [ ] SSL certificates are active
- [ ] Health checks are passing
- [ ] File upload functionality works
- [ ] WebRTC connections establish
- [ ] Error monitoring is set up

---

## 📞 **Support**

If you encounter issues:
1. Check the troubleshooting section
2. Review Railway/Vercel logs
3. Test locally first
4. Contact support with specific error messages

---

**🎯 Your PeerDrop application will be live at: `https://peerdrop.anycustomfreedomain.name`**
