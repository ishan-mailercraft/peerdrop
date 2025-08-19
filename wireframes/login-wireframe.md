# Login Page Wireframe

## 📱 Login Page Design

```
┌─────────────────────────────────────────────────────────────┐
│                    PeerDrop                                 │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                                                             │
│                    ┌─────────────────┐                     │
│                    │   Welcome to    │                     │
│                    │   PeerDrop      │                     │
│                    └─────────────────┘                     │
│                                                             │
│                    Secure P2P File Sharing                 │
│                                                             │
│                    ┌─────────────────┐                     │
│                    │ Enter Username  │                     │
│                    └─────────────────┘                     │
│                                                             │
│                    ┌─────────────────┐                     │
│                    │    Continue     │                     │
│                    └─────────────────┘                     │
│                                                             │
│                    No password required                     │
│                    Files never touch our servers            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 🎨 Design Specifications

### Layout
- **Centered card design**
- **Full-screen background**
- **Clean, minimal interface**

### Components

#### Header
- **Logo**: "PeerDrop" in large, bold text
- **Tagline**: "Secure P2P File Sharing"

#### Username Input
- **Placeholder**: "Enter your username"
- **Type**: Text input
- **Validation**: Required field
- **Auto-focus**: Yes

#### Continue Button
- **Text**: "Continue"
- **Style**: Primary button (blue)
- **State**: Disabled until username entered
- **Action**: Proceed to dashboard

#### Footer Text
- **Security message**: "No password required"
- **Privacy message**: "Files never touch our servers"

### Responsive Behavior

#### Desktop (1200px+)
- Card width: 400px
- Centered horizontally and vertically
- Large input fields

#### Tablet (768px - 1199px)
- Card width: 350px
- Reduced padding
- Touch-friendly buttons

#### Mobile (320px - 767px)
- Card width: 90% of screen
- Full-width inputs
- Large touch targets

### Color Scheme
- **Background**: #F8FAFC (Light Gray)
- **Card Background**: #FFFFFF (White)
- **Primary Button**: #3B82F6 (Blue)
- **Text**: #1F2937 (Dark Gray)
- **Border**: #E5E7EB (Light Gray)

### Typography
- **Logo**: Inter Bold, 32px
- **Tagline**: Inter Regular, 16px
- **Input**: Inter Regular, 16px
- **Button**: Inter Medium, 16px
- **Footer**: Inter Regular, 14px

### Interactions
- **Input focus**: Blue border
- **Button hover**: Darker blue
- **Button disabled**: Gray, non-clickable
- **Form submission**: Smooth transition to dashboard
