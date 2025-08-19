# PeerDrop - Application Flowcharts & Architecture

## 🏗️ **System Architecture Overview**

```
┌─────────────────────────────────────────────────────────────────┐
│                        PEERDROP SYSTEM                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────┐ │
│  │   FRONTEND      │    │    BACKEND      │    │   WEBRTC    │ │
│  │   (React.js)    │◄──►│  (Node.js)      │◄──►│  SIGNALING  │ │
│  │                 │    │                 │    │             │ │
│  │ • Login         │    │ • Socket.IO     │    │ • P2P       │ │
│  │ • Dashboard     │    │ • Express       │    │ • Data      │ │
│  │ • File Upload   │    │ • Room Mgmt     │    │ • Transfer  │ │
│  │ • Link Gen      │    │ • CORS          │    │             │ │
│  │ • Progress      │    │ • Security      │    │             │ │
│  └─────────────────┘    └─────────────────┘    └─────────────┘ │
│           │                       │                            │
│           │                       │                            │
│  ┌─────────────────┐    ┌─────────────────┐                    │
│  │   LOCAL STORAGE │    │   ENVIRONMENT   │                    │
│  │                 │    │   VARIABLES     │                    │
│  │ • User Data     │    │                 │                    │
│  │ • Transfer Info │    │ • PORT=5001     │                    │
│  │ • File History  │    │ • NODE_ENV      │                    │
│  │                 │    │ • FRONTEND_URL  │                    │
│  └─────────────────┘    └─────────────────┘                    │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 **User Flow Diagram**

```
┌─────────────┐
│   START     │
│  (Landing)  │
└─────┬───────┘
      │
      ▼
┌─────────────┐     ┌─────────────┐
│   LOGIN     │────►│  DASHBOARD  │
│             │     │             │
│ • Username  │     │ • File      │
│ • No Pass   │     │ • Upload    │
│ • Local     │     │ • Generate  │
│   Storage   │     │   Link      │
└─────────────┘     └─────┬───────┘
                          │
                          ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   SHARE     │◄────│  LINK GEN   │────►│  RECEIVER   │
│             │     │             │     │             │
│ • Copy Link │     │ • Room ID   │     │ • Accept    │
│ • QR Code   │     │ • File Info │     │ • Decline   │
│ • WhatsApp  │     │ • Storage   │     │ • File Info │
│ • Email     │     │             │     │             │
└─────────────┘     └─────────────┘     └─────┬───────┘
                                              │
                                              ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  COMPLETE   │◄────│  TRANSFER   │◄────│  PROGRESS   │
│             │     │             │     │             │
│ • Download  │     │ • P2P       │     │ • Real-time │
│ • Success   │     │ • WebRTC    │     │ • Speed     │
│ • History   │     │ • Direct    │     │ • ETA       │
│             │     │             │     │ • Status    │
└─────────────┘     └─────────────┘     └─────────────┘
```

## 📁 **File Structure Flowchart**

```
peerDrop/
├── frontend/                          # React.js Application
│   ├── src/
│   │   ├── components/                # Reusable UI Components
│   │   │   ├── FileUpload.js         # Drag & Drop Interface
│   │   │   ├── ShareLink.js          # Link Display & Sharing
│   │   │   └── RecentTransfers.js    # Transfer History
│   │   ├── pages/                    # Main Application Pages
│   │   │   ├── Login.js              # Authentication
│   │   │   ├── Dashboard.js          # Main Interface
│   │   │   ├── Receiver.js           # File Acceptance
│   │   │   └── TransferProgress.js   # Transfer Tracking
│   │   ├── utils/                    # Utility Functions
│   │   │   └── fileUtils.js          # File Handling
│   │   ├── App.js                    # Main App Component
│   │   └── index.js                  # Entry Point
│   ├── public/                       # Static Assets
│   ├── package.json                  # Dependencies
│   └── tailwind.config.js            # Styling Configuration
├── backend/                          # Node.js Server
│   ├── server.js                     # Main Server File
│   └── package.json                  # Backend Dependencies
└── wireframes/                       # UI/UX Documentation
```

## 🔧 **Component Architecture**

```
┌─────────────────────────────────────────────────────────────┐
│                        APP.JS                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                ROUTER                               │   │
│  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐   │   │
│  │  │   LOGIN     │ │ DASHBOARD   │ │  RECEIVER   │   │   │
│  │  │             │ │             │ │             │   │   │
│  │  │ • Username  │ │ • FileUpload│ │ • File Info │   │   │
│  │  │ • Auth      │ │ • ShareLink │ │ • Accept    │   │   │
│  │  │ • Storage   │ │ • Recent    │ │ • Decline   │   │   │
│  │  └─────────────┘ └─────────────┘ └─────────────┘   │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              TRANSFER PROGRESS                      │   │
│  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐   │   │
│  │  │   PROGRESS  │ │   SPEED     │ │   STATUS    │   │   │
│  │  │             │ │             │ │             │   │   │
│  │  │ • Bar       │ │ • MB/s      │ │ • Connecting│   │   │
│  │  │ • %         │ │ • ETA       │ │ • Transfer  │   │   │
│  │  │ • Bytes     │ │ • Remaining │ │ • Complete  │   │   │
│  │  └─────────────┘ └─────────────┘ └─────────────┘   │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## 🌐 **Network Communication Flow**

```
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│   SENDER    │         │   SERVER    │         │  RECEIVER   │
│  (Browser)  │         │ (Railway)   │         │  (Browser)  │
└─────┬───────┘         └─────┬───────┘         └─────┬───────┘
      │                       │                       │
      │ 1. Upload File        │                       │
      │──────────────────────►│                       │
      │                       │                       │
      │ 2. Generate Link      │                       │
      │◄──────────────────────│                       │
      │                       │                       │
      │ 3. Share Link         │                       │
      │──────────────────────────────────────────────►│
      │                       │                       │
      │ 4. Join Room          │                       │ 4. Join Room
      │──────────────────────►│◄──────────────────────│
      │                       │                       │
      │ 5. WebRTC Offer       │                       │ 5. WebRTC Answer
      │──────────────────────►│◄──────────────────────│
      │                       │                       │
      │ 6. ICE Candidates     │                       │ 6. ICE Candidates
      │◄──────────────────────│◄──────────────────────│
      │                       │                       │
      │ 7. Direct P2P         │                       │ 7. Direct P2P
      │◄──────────────────────────────────────────────►│
      │                       │                       │
      │ 8. File Transfer      │                       │ 8. File Transfer
      │◄──────────────────────────────────────────────►│
      │                       │                       │
      │ 9. Complete           │                       │ 9. Complete
      │──────────────────────►│◄──────────────────────│
```

## 🔒 **Security & Privacy Flow**

```
┌─────────────────────────────────────────────────────────────┐
│                    SECURITY MODEL                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐     │
│  │   CLIENT    │    │   SERVER    │    │   PEER      │     │
│  │             │    │             │    │             │     │
│  │ • No Files  │    │ • Signaling │    │ • Direct    │     │
│  │ • Local     │    │ • Room Mgmt │    │ • P2P       │     │
│  │   Storage   │    │ • No Data   │    │ • Encrypted │     │
│  │ • Temporary │    │ • CORS      │    │ • Private   │     │
│  │   Links     │    │ • Security  │    │ • Secure    │     │
│  └─────────────┘    └─────────────┘    └─────────────┘     │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              PRIVACY FEATURES                       │   │
│  │                                                     │   │
│  │ • No Server Storage                                 │   │
│  │ • Direct P2P Transfer                               │   │
│  │ • Temporary Links                                   │   │
│  │ • Local Data Only                                   │   │
│  │ • No Registration Required                          │   │
│  │ • End-to-End Encryption                             │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## 📊 **Data Flow Diagram**

```
┌─────────────┐
│ USER INPUT  │
│             │
│ • Username  │
│ • File      │
│ • Actions   │
└─────┬───────┘
      │
      ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  REACT      │────►│  STATE      │────►│  LOCAL      │
│  STATE      │     │  MANAGEMENT │     │  STORAGE    │
│             │     │             │     │             │
│ • useState  │     │ • User      │     │ • User Data │
│ • useEffect │     │ • Files     │     │ • Transfer  │
│ • Context   │     │ • Links     │     │   History   │
└─────────────┘     └─────────────┘     └─────────────┘
      │                       │                       │
      ▼                       ▼                       ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  API CALLS  │     │  SOCKET.IO  │     │  WEBRTC     │
│             │     │             │     │             │
│ • HTTP      │     │ • Real-time │     │ • P2P       │
│ • REST      │     │ • Signaling │     │ • Data      │
│ • Fetch     │     │ • Events    │     │ • Transfer  │
└─────────────┘     └─────────────┘     └─────────────┘
```

## 🎨 **UI Component Hierarchy**

```
┌─────────────────────────────────────────────────────────────┐
│                    COMPONENT TREE                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  App.js                                                     │
│  ├── Router                                                 │
│  │   ├── Login                                             │
│  │   │   ├── Form                                          │
│  │   │   └── Features                                      │
│  │   ├── Dashboard                                         │
│  │   │   ├── Header                                        │
│  │   │   ├── FileUpload                                    │
│  │   │   │   ├── DropZone                                  │
│  │   │   │   └── FileInfo                                  │
│  │   │   ├── ShareLink                                     │
│  │   │   │   ├── LinkDisplay                               │
│  │   │   │   ├── QRCode                                    │
│  │   │   │   └── ShareButtons                              │
│  │   │   └── RecentTransfers                               │
│  │   ├── Receiver                                          │
│  │   │   ├── FileInfo                                      │
│  │   │   └── ActionButtons                                 │
│  │   └── TransferProgress                                  │
│  │       ├── ProgressBar                                   │
│  │       ├── TransferStats                                 │
│  │       └── StatusDisplay                                 │
│  └── Toaster                                               │
└─────────────────────────────────────────────────────────────┘
```

## 🔄 **State Management Flow**

```
┌─────────────┐
│  INITIAL    │
│   STATE     │
│             │
│ • user: null│
│ • transfer: │
│   null      │
└─────┬───────┘
      │
      ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   LOGIN     │────►│  USER       │────►│  DASHBOARD  │
│             │     │  STATE      │     │             │
│ • Username  │     │             │     │ • File      │
│ • Validation│     │ • user: {}  │     │ • Link      │
│ • Storage   │     │ • Local     │     │ • History   │
└─────────────┘     └─────────────┘     └─────────────┘
      │                       │                       │
      ▼                       ▼                       ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  TRANSFER   │     │  PROGRESS   │     │  COMPLETE   │
│             │     │             │     │             │
│ • File Data │     │ • Progress  │     │ • Download  │
│ • Room ID   │     │ • Speed     │     │ • Success   │
│ • Sender    │     │ • ETA       │     │ • History   │
└─────────────┘     └─────────────┘     └─────────────┘
```

## 🚀 **Deployment Architecture**

```
┌─────────────────────────────────────────────────────────────┐
│                    DEPLOYMENT STACK                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┐         ┌─────────────┐                   │
│  │   FRONTEND  │         │   BACKEND   │                   │
│  │             │         │             │                   │
│  │ • Vercel    │◄────────┤ • Railway   │                   │
│  │ • React.js  │         │ • Node.js   │                   │
│  │ • CDN       │         │ • Express   │                   │
│  │ • SSL       │         │ • Socket.IO │                   │
│  └─────────────┘         └─────────────┘                   │
│           │                       │                        │
│           │                       │                        │
│  ┌─────────────┐         ┌─────────────┐                   │
│  │   DOMAIN    │         │   ENV VARS  │                   │
│  │             │         │             │                   │
│  │ • Custom    │         │ • PORT      │                   │
│  │ • SSL       │         │ • NODE_ENV  │                   │
│  │ • DNS       │         │ • FRONTEND  │                   │
│  │ • Redirect  │         │   _URL      │                   │
│  └─────────────┘         └─────────────┘                   │
└─────────────────────────────────────────────────────────────┘
```

---

**📊 These flowcharts provide a comprehensive view of PeerDrop's architecture, data flow, and component relationships.**
