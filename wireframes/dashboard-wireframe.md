# Dashboard Wireframe

## 📱 Dashboard Design

```
┌─────────────────────────────────────────────────────────────┐
│ PeerDrop                    Welcome, John! [Logout]        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                     │   │
│  │              📁 Drag & Drop Files Here              │   │
│  │                                                     │   │
│  │              or click to browse                     │   │
│  │                                                     │   │
│  │              [Select File]                          │   │
│  │                                                     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  File: presentation.pdf (2.5 MB)                   │   │
│  │  [Generate Link]                                    │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Share Link:                                        │   │
│  │  https://peerdrop.app/r/abc123                      │   │
│  │  [Copy Link] [QR Code]                              │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Recent Transfers:                                  │   │
│  │  • document.docx - 1.2 MB - 2 hours ago            │   │
│  │  • image.jpg - 500 KB - 1 day ago                  │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 🎨 Design Specifications

### Layout
- **Header**: Navigation with logo and user info
- **Main Content**: File upload area
- **Sidebar**: Recent transfers and settings

### Components

#### Header
- **Logo**: "PeerDrop" on the left
- **User Info**: "Welcome, [Username]!" on the right
- **Logout**: Button to return to login

#### File Upload Area
- **Drop Zone**: Large dashed border area
- **Icon**: Cloud upload icon (📁)
- **Text**: "Drag & Drop Files Here"
- **Subtext**: "or click to browse"
- **Button**: "Select File" button

#### File Information
- **File Name**: Display selected file name
- **File Size**: Show file size in MB/KB
- **Generate Button**: "Generate Link" button

#### Share Link Section
- **Link Display**: Full URL in monospace font
- **Copy Button**: "Copy Link" with clipboard icon
- **QR Code**: Button to show QR code for mobile

#### Recent Transfers
- **List**: Recent file transfers
- **Details**: File name, size, and time
- **Status**: Transfer completion status

### Responsive Behavior

#### Desktop (1200px+)
- **Two-column layout**: Upload area + sidebar
- **Large drop zone**: 600px width
- **Sidebar**: 300px width

#### Tablet (768px - 1199px)
- **Single column**: Stacked layout
- **Medium drop zone**: 500px width
- **Collapsible sidebar**: Hamburger menu

#### Mobile (320px - 767px)
- **Full width**: Single column
- **Small drop zone**: 90% width
- **Hidden sidebar**: Access via menu

### Color Scheme
- **Background**: #F8FAFC (Light Gray)
- **Card Background**: #FFFFFF (White)
- **Drop Zone**: #F1F5F9 (Light Blue Gray)
- **Primary Button**: #3B82F6 (Blue)
- **Success Button**: #10B981 (Green)
- **Border**: #E5E7EB (Light Gray)

### Typography
- **Header**: Inter Bold, 24px
- **Drop Zone**: Inter Medium, 18px
- **File Info**: Inter Regular, 16px
- **Link**: JetBrains Mono, 14px
- **Recent**: Inter Regular, 14px

### Interactions
- **Drag Over**: Highlight drop zone
- **File Select**: Show file info
- **Generate Link**: Create unique URL
- **Copy Link**: Copy to clipboard
- **QR Code**: Show mobile-friendly QR
