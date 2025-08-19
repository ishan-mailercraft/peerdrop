# Transfer Progress Wireframe

## 📱 Transfer Progress Design

```
┌─────────────────────────────────────────────────────────────┐
│                    PeerDrop                                 │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                    ┌─────────────────┐                     │
│                    │   📁 Transfer   │                     │
│                    └─────────────────┘                     │
│                                                             │
│                    ┌─────────────────────────────────────┐ │
│                    │  📄 presentation.pdf                │ │
│                    │  2.5 MB • PDF Document             │ │
│                    └─────────────────────────────────────┘ │
│                                                             │
│                    ┌─────────────────────────────────────┐ │
│                    │  ████████████████████░░░░ 80%      │ │
│                    │  Transferring... 2.0 MB / 2.5 MB   │ │
│                    │  Speed: 1.2 MB/s • ETA: 0:25       │ │
│                    └─────────────────────────────────────┘ │
│                                                             │
│                    ┌─────────────────────────────────────┐ │
│                    │  Connection: Direct P2P             │ │
│                    │  Status: Connected to John          │ │
│                    └─────────────────────────────────────┘ │
│                                                             │
│                    ┌─────────────────┐                     │
│                    │    Cancel       │                     │
│                    └─────────────────┘                     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 🎨 Design Specifications

### Layout
- **Centered progress display**
- **Real-time status updates**
- **Connection information**
- **Cancel option**

### Components

#### Header
- **Logo**: "PeerDrop" centered
- **Status**: "Transfer" with file icon

#### File Information
- **File Icon**: Based on file type
- **File Name**: Full filename
- **File Size**: Total size to transfer

#### Progress Bar
- **Visual Progress**: Animated progress bar
- **Percentage**: Current completion (80%)
- **Status Text**: "Transferring..."
- **Bytes Transferred**: Current/Total (2.0 MB / 2.5 MB)
- **Speed**: Transfer rate (1.2 MB/s)
- **ETA**: Estimated time remaining (0:25)

#### Connection Status
- **Connection Type**: "Direct P2P"
- **Peer Status**: "Connected to [Username]"
- **Connection Quality**: Optional indicator

#### Cancel Button
- **Text**: "Cancel"
- **Style**: Secondary button
- **Action**: Stop transfer and return

### Responsive Behavior

#### Desktop (1200px+)
- **Card width**: 600px
- **Large progress bar**: Easy to read
- **Detailed stats**: Full information display

#### Tablet (768px - 1199px)
- **Card width**: 500px
- **Medium progress bar**: Compact display
- **Essential stats**: Key information only

#### Mobile (320px - 767px)
- **Card width**: 95% of screen
- **Small progress bar**: Mobile optimized
- **Minimal stats**: Core information

### Color Scheme
- **Background**: #F8FAFC (Light Gray)
- **Card Background**: #FFFFFF (White)
- **Progress Bar**: #10B981 (Green)
- **Progress Background**: #E5E7EB (Light Gray)
- **Cancel Button**: #EF4444 (Red)
- **Status Text**: #6B7280 (Gray)

### Typography
- **Header**: Inter Bold, 24px
- **File Name**: Inter Medium, 18px
- **Progress Text**: Inter Regular, 16px
- **Stats**: Inter Regular, 14px
- **Status**: Inter Regular, 12px

### Progress Bar Animation
- **Smooth fill**: Animated progress
- **Color change**: Green to blue on completion
- **Pulse effect**: Active transfer indicator

### Real-time Updates
- **Progress**: Updates every 100ms
- **Speed**: Calculated from recent transfers
- **ETA**: Dynamic time estimation
- **Status**: Connection health monitoring

### Transfer States
- **Connecting**: Establishing P2P connection
- **Transferring**: Active file transfer
- **Paused**: User paused transfer
- **Completed**: Transfer finished
- **Failed**: Connection or transfer error
