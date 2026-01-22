# WebRTC Socket.io Video Chat

A peer-to-peer video chat application using WebRTC for video streaming and Socket.io for real-time signaling.

![App Screenshot](assets/screenshot.png)

## Features

- Multi-participant video calls (up to 6 users)
- Room-based joining via shared Room ID
- Real-time video and audio communication
- Toggle microphone and camera
- Copy Room ID for easy sharing
- Responsive design for desktop and mobile

## Tech Stack

- **Frontend:** Vanilla JavaScript, WebRTC API
- **Backend:** Node.js, Express, Socket.io
- **Video:** WebRTC (peer-to-peer)
- **Signaling:** Socket.io

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Open in browser:**
   ```
   http://localhost:3000
   ```

## Usage

### Starting a Call
1. Enter your name
2. Click "Start New Call"
3. Allow camera/microphone access when prompted
4. Share the Room ID with others

### Joining a Call
1. Enter your name
2. Paste the Room ID from the person who started the call
3. Click "Join Call"
4. Allow camera/microphone access when prompted

### During the Call
- Use "Mic On/Off" button to toggle microphone
- Use "Camera On/Off" button to toggle camera
- Click "Copy" button to copy the Room ID
- Click "End Call" to disconnect

## How It Works

1. **Signaling:** Socket.io relays WebRTC offers, answers, and ICE candidates between peers
2. **Video Streaming:** WebRTC handles peer-to-peer video/audio streaming
3. **Room Management:** Server tracks rooms and participants
4. **Media Devices:** Browser's MediaDevices API handles camera/microphone access

## Architecture

```
├── server.js          # Express + Socket.io backend
├── public/
│   ├── index.html     # Main app (HTML + JS)
│   └── styles.css     # Styling
├── package.json       # Dependencies
└── README.md          # This file
```

## Troubleshooting

**Camera not working:**
- Check browser permissions
- Ensure camera is not in use by another application
- Try refreshing the page

**Can't connect to other users:**
- Make sure both users are on the same Room ID
- Check if firewall is blocking WebRTC connections
- Try on a different network (some corporate networks block P2P)

## License

MIT

## License

MIT
