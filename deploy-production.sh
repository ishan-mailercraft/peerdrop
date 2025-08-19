#!/bin/bash

echo "🚀 PeerDrop Production Deployment Script"
echo "========================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if git is installed
if ! command -v git &> /dev/null; then
    print_error "Git is not installed. Please install Git first."
    exit 1
fi

# Check if node is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed. Please install npm first."
    exit 1
fi

print_status "Checking project structure..."

# Check if we're in the right directory
if [ ! -d "frontend" ] || [ ! -d "backend" ]; then
    print_error "Please run this script from the PeerDrop root directory."
    exit 1
fi

print_success "Project structure verified!"

# Build frontend
print_status "Building frontend for production..."
cd frontend

if npm run build; then
    print_success "Frontend build completed successfully!"
else
    print_error "Frontend build failed!"
    exit 1
fi

cd ..

# Check backend dependencies
print_status "Checking backend dependencies..."
cd backend

if npm install; then
    print_success "Backend dependencies installed!"
else
    print_error "Backend dependency installation failed!"
    exit 1
fi

cd ..

echo ""
echo "🎉 Build completed successfully!"
echo ""
echo "📋 Next Steps for Deployment:"
echo "============================="
echo ""
echo "1. 🚂 Deploy Backend to Railway:"
echo "   - Go to https://railway.app"
echo "   - Create new project from GitHub repo"
echo "   - Set root directory to 'backend'"
echo "   - Add environment variables:"
echo "     PORT=5001"
echo "     NODE_ENV=production"
echo "     FRONTEND_URL=https://peerdrop.vercel.app"
echo "     CORS_ORIGIN=https://peerdrop.vercel.app"
echo ""
echo "2. 🎨 Deploy Frontend to Vercel:"
echo "   - Go to https://vercel.com"
echo "   - Import GitHub repository"
echo "   - Set root directory to 'frontend'"
echo "   - Add environment variable:"
echo "     REACT_APP_BACKEND_URL=<your-railway-backend-url>"
echo ""
echo "3. 🌐 Configure Custom Domain:"
echo "   - In Vercel dashboard, go to Settings → Domains"
echo "   - Add custom domain: peerdrop.anycustomfreedomain.name"
echo "   - Configure DNS records as instructed"
echo ""
echo "📚 For detailed instructions, see DEPLOYMENT_GUIDE.md"
echo ""
print_success "Deployment script completed!"
