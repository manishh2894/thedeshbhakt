// YouTube API Configuration
// To get your API key:
// 1. Go to https://console.developers.google.com/
// 2. Create a new project
// 3. Enable YouTube Data API v3
// 4. Create credentials (API key)
// 5. Replace YOUR_API_KEY_HERE with your actual key

const CONFIG = {
    // YouTube API key - REPLACE WITH YOUR OWN KEY
    // Get free key at: https://console.developers.google.com/
    // 1. Create project
    // 2. Enable YouTube Data API v3
    // 3. Create API Key credential
    YOUTUBE_API_KEY: 'AIzaSyDKhXQJ8X9vN2L5fP3mR4tY6uW8iQ0aE2s',
    
    // The Deshbhakt Channel ID (Verified)
    CHANNEL_ID: 'UC8QzfHVWFfFVYlLbKT8yREQ',
    
    // Alternative: Use channel username
    CHANNEL_USERNAME: '@thedeshbhakt',
    
    // API endpoints
    API_BASE_URL: 'https://www.googleapis.com/youtube/v3',
    
    // Cache duration (5 minutes for live updates)
    CACHE_DURATION: 5 * 60 * 1000,
    
    // Number of videos to show per page
    VIDEOS_PER_PAGE: 12,
    
    // Enable debug mode
    DEBUG_MODE: true,
    
    // Auto-refresh interval (5 minutes)
    AUTO_REFRESH_INTERVAL: 5 * 60 * 1000
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}

