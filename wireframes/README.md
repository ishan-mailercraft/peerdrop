# PeerDrop Wireframes

This directory contains wireframes and UI mockups for the PeerDrop application.

## 📱 Wireframe Overview

### 1. Login Page (`login-wireframe.md`)
- Simple username input
- Clean, modern design
- No password required for MVP

### 2. Dashboard (`dashboard-wireframe.md`)
- File upload area with drag & drop
- Generated link display
- User information

### 3. File Upload (`upload-wireframe.md`)
- Drag & drop interface
- File selection button
- Progress indicators

### 4. Share Link (`share-wireframe.md`)
- Generated link display
- Copy to clipboard functionality
- QR code for mobile sharing

### 5. Receiver Page (`receiver-wireframe.md`)
- File information display
- Accept/Decline buttons
- Transfer progress

### 6. Transfer Progress (`transfer-wireframe.md`)
- Real-time progress bar
- Transfer speed
- Estimated time remaining

## 🎨 Design Principles

### Color Scheme
- **Primary**: #3B82F6 (Blue)
- **Secondary**: #10B981 (Green)
- **Accent**: #F59E0B (Orange)
- **Background**: #F8FAFC (Light Gray)
- **Text**: #1F2937 (Dark Gray)

### Typography
- **Headings**: Inter, sans-serif
- **Body**: Inter, sans-serif
- **Monospace**: JetBrains Mono (for links/code)

### Components
- **Buttons**: Rounded corners, hover effects
- **Cards**: Subtle shadows, rounded corners
- **Inputs**: Clean borders, focus states
- **Progress**: Animated progress bars

## 📱 Responsive Design

### Desktop (1200px+)
- Full-width layout
- Sidebar navigation
- Large file upload area

### Tablet (768px - 1199px)
- Centered layout
- Stacked components
- Touch-friendly buttons

### Mobile (320px - 767px)
- Single column layout
- Large touch targets
- Simplified navigation

## 🔄 User Flow

1. **Landing** → Login Page
2. **Login** → Dashboard
3. **Dashboard** → File Upload
4. **Upload** → Generate Link
5. **Share** → Copy Link
6. **Receiver** → Accept File
7. **Transfer** → Progress Tracking
8. **Complete** → Download File

## 🎯 Key UI Elements

### File Upload Area
- Large drop zone with cloud icon
- "Drag & drop files here" text
- File type restrictions
- Size limits display

### Progress Indicators
- Circular progress for upload
- Linear progress for transfer
- Speed and time estimates
- Status messages

### Link Display
- Copyable link field
- QR code for mobile
- Share buttons (WhatsApp, Email, etc.)
- Link expiration info

### File Information
- File name and size
- File type icon
- Upload date
- Sender information
