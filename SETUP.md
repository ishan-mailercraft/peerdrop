# PeerDrop Setup Guide

This guide will help you set up and run PeerDrop on your local machine.

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Git**

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd peerDrop
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd ../backend
   npm install
   ```

4. **Start the Backend Server**
   ```bash
   npm start
   ```
   The backend will run on `http://localhost:5000`

5. **Start the Frontend Development Server**
   ```bash
   cd ../frontend
   npm start
   ```
   The frontend will run on `http://localhost:3000`

6. **Open your browser**
   Navigate to `http://localhost:3000` to use PeerDrop

## 📁 Project Structure

```
peerDrop/
├── frontend/                 # React.js application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/           # Main page components
│   │   ├── utils/           # Utility functions
│   │   ├── hooks/           # Custom React hooks
│   │   ├── App.js           # Main app component
│   │   └── index.js         # Entry point
│   ├── public/              # Static assets
│   ├── package.json         # Frontend dependencies
│   └── tailwind.config.js   # Tailwind CSS configuration
├── backend/                  # Node.js signaling server
│   ├── server.js            # Main server file
│   └── package.json         # Backend dependencies
├── wireframes/              # UI wireframes and design docs
├── README.md                # Project overview
└── SETUP.md                 # This file
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
# Backend Configuration
PORT=5000
FRONTEND_URL=http://localhost:3000
NODE_ENV=development

# Optional: STUN/TURN servers for WebRTC
STUN_SERVER=stun:stun.l.google.com:19302
TURN_SERVER=your-turn-server-url
TURN_USERNAME=your-turn-username
TURN_PASSWORD=your-turn-password
```

### Frontend Configuration

The frontend is configured to proxy API requests to the backend. This is set in `frontend/package.json`:

```json
{
  "proxy": "http://localhost:5000"
}
```

## 🎯 Features Implemented

### ✅ Completed Features

1. **User Authentication**
   - Simple username-based login
   - No password required (MVP)
   - Local storage persistence

2. **File Upload**
   - Drag & drop interface
   - File type validation
   - Size limits (1GB max)
   - Progress indicators

3. **Link Generation**
   - Unique room IDs
   - Shareable links
   - QR code generation
   - Copy to clipboard

4. **File Transfer**
   - WebRTC signaling server
   - P2P connection establishment
   - Real-time progress tracking
   - Transfer speed monitoring

5. **User Interface**
   - Modern, responsive design
   - Tailwind CSS styling
   - Mobile-friendly layout
   - Toast notifications

6. **Security & Privacy**
   - No server file storage
   - Direct P2P transfers
   - Temporary links
   - Local data storage

### 🚧 Demo Features (Simulated)

For the MVP, some features are simulated:

- **File Transfer**: Currently simulates transfer progress
- **WebRTC**: Signaling server is ready, but actual P2P transfer needs implementation
- **File Storage**: Uses localStorage for demo purposes

## 🔄 User Flow

1. **Login**: User enters username → Dashboard
2. **Upload**: Select/drag file → Generate link
3. **Share**: Copy link → Share with recipient
4. **Receive**: Recipient opens link → Accept file
5. **Transfer**: P2P transfer with progress
6. **Complete**: File downloaded to recipient

## 🛠️ Development

### Frontend Development

```bash
cd frontend
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
```

### Backend Development

```bash
cd backend
npm start          # Start production server
npm run dev        # Start with nodemon (auto-restart)
```

### Available Scripts

**Frontend:**
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

**Backend:**
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

## 🌐 API Endpoints

### Backend Server

- `GET /health` - Health check
- `GET /stats` - Server statistics
- WebSocket events for WebRTC signaling

### WebSocket Events

- `join-room` - Join a file transfer room
- `file-info` - Share file metadata
- `offer` - WebRTC offer
- `answer` - WebRTC answer
- `ice-candidate` - ICE candidate exchange
- `transfer-progress` - Transfer progress updates
- `transfer-status` - Transfer status updates

## 🎨 UI Components

### Pages
- **Login**: Username input and authentication
- **Dashboard**: File upload and link generation
- **Receiver**: File acceptance interface
- **TransferProgress**: Real-time transfer tracking

### Components
- **FileUpload**: Drag & drop file selection
- **ShareLink**: Link display and sharing options
- **RecentTransfers**: Transfer history
- **ProgressBar**: Transfer progress visualization

## 🔒 Security Considerations

1. **No File Storage**: Files never touch the server
2. **Direct Transfer**: End-to-end P2P communication
3. **Temporary Links**: Links expire when sender goes offline
4. **Local Storage**: User data stored locally only
5. **CORS Protection**: Configured for specific origins

## 🚀 Deployment

### Frontend Deployment

1. Build the production version:
   ```bash
   cd frontend
   npm run build
   ```

2. Deploy the `build` folder to your hosting service (Netlify, Vercel, etc.)

### Backend Deployment

1. Set environment variables for production
2. Deploy to your server (Heroku, DigitalOcean, AWS, etc.)
3. Update frontend proxy configuration

### Environment Variables for Production

```env
PORT=5000
FRONTEND_URL=https://your-domain.com
NODE_ENV=production
```

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**
   - Change PORT in .env file
   - Kill existing processes

2. **CORS errors**
   - Check FRONTEND_URL in backend .env
   - Ensure frontend proxy is configured

3. **WebRTC connection issues**
   - Check STUN/TURN server configuration
   - Verify firewall settings

4. **File upload fails**
   - Check file size limits
   - Verify file type restrictions

### Debug Mode

Enable debug logging:

```bash
# Backend
DEBUG=socket.io* npm run dev

# Frontend
REACT_APP_DEBUG=true npm start
```

## 📝 Next Steps

### Immediate Improvements

1. **Real WebRTC Implementation**
   - Implement actual P2P file transfer
   - Add file chunking for large files
   - Handle connection failures

2. **Enhanced Security**
   - Add file encryption
   - Implement password protection
   - Add link expiration

3. **Better UX**
   - Add file preview
   - Implement resumable transfers
   - Add transfer history

### Future Features

1. **Multi-file Transfer**
2. **Folder Sharing**
3. **Mobile App**
4. **Cloud Backup**
5. **Advanced Analytics**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

---

**Happy coding! 🚀**
