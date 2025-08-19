# 🚀 PeerDrop Quick Deployment Guide

## ⚡ **Deploy in 5 Minutes**

### **Option 1: Railway (Recommended - FREE)**

#### **Backend Deployment:**
1. **Go to Railway**: https://railway.app
2. **Sign up** with GitHub
3. **Create New Project** → "Deploy from GitHub repo"
4. **Connect GitHub** and select this repository
5. **Railway will auto-detect** Node.js
6. **Set Environment Variables**:
   ```
   PORT=5001
   NODE_ENV=production
   FRONTEND_URL=https://your-frontend-domain.com
   ```
7. **Deploy** - Railway will build and deploy automatically

#### **Frontend Deployment:**
1. **Go to Vercel**: https://vercel.com
2. **Sign up** with GitHub
3. **Import Project** → Select this repository
4. **Configure**:
   - Framework Preset: Create React App
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `build`
5. **Set Environment Variables**:
   ```
   REACT_APP_BACKEND_URL=https://your-railway-app.railway.app
   ```
6. **Deploy** - Vercel will build and deploy automatically

### **Option 2: Render (Alternative - FREE)**

#### **Backend Deployment:**
1. **Go to Render**: https://render.com
2. **Sign up** with GitHub
3. **New +** → "Web Service"
4. **Connect Repository** and select this repo
5. **Configure**:
   - Name: `peerdrop-backend`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Port: `5001`
6. **Deploy**

#### **Frontend Deployment:**
1. **Go to Netlify**: https://netlify.com
2. **Sign up** with GitHub
3. **New site from Git** → Select repository
4. **Configure**:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `build`
5. **Deploy**

## 🌐 **Custom Domain Setup**

### **For Railway Backend:**
1. **Go to Railway Dashboard**
2. **Select your project**
3. **Settings** → "Domains"
4. **Add Custom Domain**: `api.peerdrop.yourdomain.com`
5. **Update DNS** with Railway's CNAME record

### **For Vercel Frontend:**
1. **Go to Vercel Dashboard**
2. **Select your project**
3. **Settings** → "Domains"
4. **Add Custom Domain**: `peerdrop.yourdomain.com`
5. **Update DNS** with Vercel's records

## 🔧 **Environment Variables**

### **Backend (.env):**
```env
PORT=5001
NODE_ENV=production
FRONTEND_URL=https://peerdrop.yourdomain.com
```

### **Frontend (.env.production):**
```env
REACT_APP_BACKEND_URL=https://api.peerdrop.yourdomain.com
```

## 📱 **Quick Test**

After deployment:

1. **Test Backend**: Visit `https://your-backend-url/health`
2. **Test Frontend**: Visit `https://your-frontend-url`
3. **Test File Transfer**: Upload a file and share the link

## 🎯 **Expected URLs**

- **Frontend**: `https://peerdrop.yourdomain.com`
- **Backend**: `https://api.peerdrop.yourdomain.com`
- **Health Check**: `https://api.peerdrop.yourdomain.com/health`

## 🚨 **Troubleshooting**

### **Common Issues:**

1. **CORS Errors**:
   - Check `FRONTEND_URL` in backend environment variables
   - Ensure URLs match exactly

2. **Build Failures**:
   - Check Node.js version (16+ required)
   - Verify all dependencies are in package.json

3. **Port Issues**:
   - Backend should use `PORT=5001`
   - Let Railway/Render handle port assignment

4. **WebSocket Issues**:
   - Ensure backend supports WebSocket connections
   - Check firewall settings

## 📞 **Support**

If you encounter issues:
1. Check the deployment logs
2. Verify environment variables
3. Test endpoints individually
4. Check browser console for errors

---

**🎉 Your PeerDrop app will be live in minutes!**
