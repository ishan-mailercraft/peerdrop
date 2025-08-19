# PeerDrop - P2P File Sharing

A privacy-first, peer-to-peer file sharing web application built with React.js and WebRTC.

## 🚀 Features

- **Direct P2P Transfer**: Files transfer directly between browsers using WebRTC
- **No Server Storage**: Files never touch our servers
- **Instant Sharing**: Generate shareable links instantly
- **Real-time Progress**: Live transfer progress indicators
- **Cross-browser**: Works on Chrome, Firefox, Safari, Edge
- **Mobile Friendly**: Responsive design for all devices

## 🏗️ Architecture

```
Sender → Upload File → Generate Link → Share Link → Receiver Opens → P2P Transfer
```

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI framework
- **TailwindCSS** - Styling
- **WebRTC** - Peer-to-peer connections
- **Socket.IO Client** - Signaling communication

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **Socket.IO** - Real-time signaling server

## 📁 Project Structure

```
peerDrop/
├── frontend/          # React.js application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   └── utils/
│   ├── public/
│   └── package.json
├── backend/           # Node.js signaling server
│   ├── server.js
│   └── package.json
└── wireframes/        # UI wireframes
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd peerDrop
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd ../backend
   npm install
   ```

4. **Start the backend server**
   ```bash
   npm start
   ```

5. **Start the frontend development server**
   ```bash
   cd ../frontend
   npm start
   ```

6. **Open your browser**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

## 🔄 User Flow

1. **Login**: User enters username (no password required for MVP)
2. **Upload**: Drag & drop or select file to upload
3. **Generate Link**: System creates unique shareable link
4. **Share**: Copy and share the link with recipient
5. **Receive**: Recipient opens link and accepts file
6. **Transfer**: Direct P2P transfer with progress tracking
7. **Download**: File downloads to recipient's device

## 🔒 Privacy & Security

- **No File Storage**: Files never stored on servers
- **Direct Transfer**: End-to-end file transfer
- **Temporary Links**: Links expire when sender goes offline
- **Optional Encryption**: File encryption for sensitive data

## 🎨 UI/UX Features

- **Modern Design**: Clean, intuitive interface
- **Drag & Drop**: Easy file upload experience
- **Progress Tracking**: Real-time transfer progress
- **Mobile Responsive**: Works on all device sizes
- **Dark/Light Mode**: User preference support

## 🔧 Development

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
npm start          # Start server
npm run dev        # Start with nodemon
```

## 📝 API Endpoints

### Signaling Server (WebSocket)
- `join-room`: Join a file transfer room
- `signal`: Exchange WebRTC signaling data
- `file-info`: Share file metadata
- `transfer-progress`: Update transfer progress

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For support and questions:
- Create an issue on GitHub
- Check the documentation
- Review the wireframes for UI guidance

---

**Built with ❤️ for secure, private file sharing**
