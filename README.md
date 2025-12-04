# The Deshbhakt Website

A modern, responsive website for The Deshbhakt - Political Satirist.

## Features

- 🎨 Minimal, elegant design
- 🌙 Dark mode (always enabled)
- 📱 Fully responsive
- 🎯 Smooth animations and hover effects
- 📊 YouTube statistics integration
- 🎬 Video listing with YouTube API
- 💳 Membership plans display
- 📱 QR code for easy access

## Technologies Used

- HTML5
- CSS3 (Tailwind CSS)
- JavaScript (ES6+)
- YouTube Data API v3

## Setup

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/thedeshbhakt-website.git
cd thedeshbhakt-website
```

2. Start a local server:
```bash
python3 -m http.server 8000
```

3. Open in browser:
```
http://localhost:8000/index.html
```

## Configuration

To enable YouTube API features, edit `config.js` and add your YouTube API key:

```javascript
YOUTUBE_API_KEY: 'YOUR_API_KEY_HERE'
```

Get your API key from: https://console.developers.google.com/

## Project Structure

```
├── index.html              # Main website file
├── index-minimal.html      # Minimal version (backup)
├── config.js               # Configuration (API keys)
├── youtube-api.js          # YouTube API integration
├── app.js                  # Main application logic
├── animations.js           # Animation effects
├── advanced-features.js    # Advanced features
├── interactive.js          # Interactive elements
└── real-time-stats.js      # Real-time statistics

```

## License

All rights reserved © 2024 The Deshbhakt

