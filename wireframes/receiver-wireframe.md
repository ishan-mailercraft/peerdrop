# Receiver Page Wireframe

## 📱 Receiver Page Design

```
┌─────────────────────────────────────────────────────────────┐
│                    PeerDrop                                 │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                    ┌─────────────────┐                     │
│                    │   📁 File Ready │                     │
│                    └─────────────────┘                     │
│                                                             │
│                    You are about to receive a file         │
│                                                             │
│                    ┌─────────────────────────────────────┐ │
│                    │  📄 presentation.pdf                │ │
│                    │  2.5 MB • PDF Document             │ │
│                    │  From: John                        │ │
│                    └─────────────────────────────────────┘ │
│                                                             │
│                    ┌─────────────────┐ ┌─────────────────┐ │
│                    │    Accept       │ │    Decline      │ │
│                    └─────────────────┘ └─────────────────┘ │
│                                                             │
│                    ⚠️  Files are transferred directly     │
│                    between devices. No server storage.     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 🎨 Design Specifications

### Layout
- **Centered card design**
- **File information display**
- **Action buttons**
- **Security notice**

### Components

#### Header
- **Logo**: "PeerDrop" centered
- **Status**: "File Ready" with file icon

#### File Information Card
- **File Icon**: Based on file type (📄, 🖼️, 🎥, etc.)
- **File Name**: Full filename with extension
- **File Size**: Human-readable size (2.5 MB)
- **File Type**: Document type (PDF Document)
- **Sender**: Username of file sender

#### Action Buttons
- **Accept Button**: Primary green button
- **Decline Button**: Secondary gray button
- **Equal width**: Both buttons same size

#### Security Notice
- **Warning Icon**: ⚠️
- **Text**: Privacy and security information
- **Small font**: Secondary information

### Responsive Behavior

#### Desktop (1200px+)
- **Card width**: 500px
- **Centered layout**: Horizontal and vertical
- **Large buttons**: Easy click targets

#### Tablet (768px - 1199px)
- **Card width**: 450px
- **Reduced padding**: More compact
- **Touch-friendly**: Large touch targets

#### Mobile (320px - 767px)
- **Card width**: 90% of screen
- **Full-width buttons**: Stacked vertically
- **Large text**: Readable on small screens

### Color Scheme
- **Background**: #F8FAFC (Light Gray)
- **Card Background**: #FFFFFF (White)
- **Accept Button**: #10B981 (Green)
- **Decline Button**: #6B7280 (Gray)
- **File Icon**: #3B82F6 (Blue)
- **Warning**: #F59E0B (Orange)

### Typography
- **Header**: Inter Bold, 24px
- **File Name**: Inter Medium, 18px
- **File Details**: Inter Regular, 14px
- **Buttons**: Inter Medium, 16px
- **Notice**: Inter Regular, 12px

### Interactions
- **Accept**: Start file transfer
- **Decline**: Close page, return to sender
- **Hover effects**: Button state changes
- **Loading state**: Show progress after accept

### File Type Icons
- **📄 Documents**: PDF, DOC, TXT
- **🖼️ Images**: JPG, PNG, GIF
- **🎥 Videos**: MP4, AVI, MOV
- **🎵 Audio**: MP3, WAV, FLAC
- **📦 Archives**: ZIP, RAR, 7Z
- **📁 Folders**: Directory icons
