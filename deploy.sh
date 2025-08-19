#!/bin/bash

# PeerDrop Quick Deployment Script
echo "🚀 PeerDrop Deployment Script"
echo "=============================="

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Initialize git if not already done
if [ ! -d ".git" ]; then
    echo "📦 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial PeerDrop commit"
fi

echo ""
echo "🌐 Choose your deployment platform:"
echo "1. Railway (Recommended - Easy & Free)"
echo "2. Render (Alternative - Easy & Free)"
echo "3. Heroku (Alternative - Easy)"
echo "4. DigitalOcean (Advanced)"

read -p "Enter your choice (1-4): " choice

case $choice in
    1)
        echo "🚂 Deploying to Railway..."
        deploy_railway
        ;;
    2)
        echo "🎨 Deploying to Render..."
        deploy_render
        ;;
    3)
        echo "🦊 Deploying to Heroku..."
        deploy_heroku
        ;;
    4)
        echo "🐳 Deploying to DigitalOcean..."
        deploy_digitalocean
        ;;
    *)
        echo "❌ Invalid choice. Exiting."
        exit 1
        ;;
esac

deploy_railway() {
    echo ""
    echo "📋 Railway Deployment Steps:"
    echo "1. Go to https://railway.app"
    echo "2. Sign up/Login with GitHub"
    echo "3. Click 'New Project'"
    echo "4. Select 'Deploy from GitHub repo'"
    echo "5. Connect your GitHub account"
    echo "6. Select this repository"
    echo "7. Railway will automatically detect Node.js"
    echo "8. Set environment variables:"
    echo "   - PORT=5001"
    echo "   - NODE_ENV=production"
    echo "   - FRONTEND_URL=https://your-frontend-domain.com"
    echo ""
    echo "🔗 Your backend will be available at: https://your-app-name.railway.app"
    echo ""
    echo "📝 Next steps:"
    echo "1. Deploy frontend to Vercel/Netlify"
    echo "2. Update FRONTEND_URL in Railway environment variables"
    echo "3. Test your application"
}

deploy_render() {
    echo ""
    echo "📋 Render Deployment Steps:"
    echo "1. Go to https://render.com"
    echo "2. Sign up/Login with GitHub"
    echo "3. Click 'New +' and select 'Web Service'"
    echo "4. Connect your GitHub repository"
    echo "5. Configure:"
    echo "   - Name: peerdrop-backend"
    echo "   - Environment: Node"
    echo "   - Build Command: npm install"
    echo "   - Start Command: npm start"
    echo "   - Port: 5001"
    echo ""
    echo "🔗 Your backend will be available at: https://peerdrop-backend.onrender.com"
}

deploy_heroku() {
    echo ""
    echo "📋 Heroku Deployment Steps:"
    echo "1. Install Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli"
    echo "2. Run: heroku login"
    echo "3. Run: heroku create peerdrop-backend"
    echo "4. Run: git push heroku main"
    echo "5. Set environment variables:"
    echo "   heroku config:set NODE_ENV=production"
    echo "   heroku config:set PORT=5001"
    echo ""
    echo "🔗 Your backend will be available at: https://peerdrop-backend.herokuapp.com"
}

deploy_digitalocean() {
    echo ""
    echo "📋 DigitalOcean Deployment Steps:"
    echo "1. Create a Droplet (Ubuntu 20.04)"
    echo "2. SSH into your server"
    echo "3. Install Node.js and PM2"
    echo "4. Clone your repository"
    echo "5. Run: npm install && npm start"
    echo "6. Set up Nginx reverse proxy"
    echo "7. Configure domain DNS"
    echo ""
    echo "🔗 Your backend will be available at: https://your-domain.com"
}

echo ""
echo "🎉 Deployment instructions provided!"
echo "📚 For detailed instructions, see DEPLOYMENT.md"
