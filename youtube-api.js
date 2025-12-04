// YouTube API Integration
class YouTubeAPI {
    constructor() {
        this.apiKey = CONFIG.YOUTUBE_API_KEY;
        this.channelId = CONFIG.CHANNEL_ID;
        this.baseUrl = CONFIG.API_BASE_URL;
        this.cache = {
            stats: { data: null, timestamp: 0 },
            videos: { data: null, timestamp: 0 }
        };
    }

    // Check if cache is still valid
    isCacheValid(cacheKey) {
        const cache = this.cache[cacheKey];
        return cache.data && (Date.now() - cache.timestamp < CONFIG.CACHE_DURATION);
    }

    // Get channel statistics with better error handling
    async getChannelStats() {
        if (this.isCacheValid('stats')) {
            console.log('📊 Using cached stats');
            return this.cache.stats.data;
        }

        console.log('📡 Fetching fresh channel stats...');

        try {
            const url = `${this.baseUrl}/channels?part=statistics,snippet&id=${this.channelId}&key=${this.apiKey}`;
            console.log('API URL:', url);
            
            const response = await fetch(url);
            
            if (!response.ok) {
                const errorData = await response.json();
                console.error('API Error Response:', errorData);
                throw new Error(`API Error: ${errorData.error?.message || 'Unknown error'}`);
            }
            
            const data = await response.json();
            console.log('API Response:', data);
            
            if (data.items && data.items.length > 0) {
                const stats = {
                    subscribers: parseInt(data.items[0].statistics.subscriberCount),
                    views: parseInt(data.items[0].statistics.viewCount),
                    videos: parseInt(data.items[0].statistics.videoCount),
                    title: data.items[0].snippet.title,
                    thumbnail: data.items[0].snippet.thumbnails.high.url,
                    description: data.items[0].snippet.description
                };
                
                console.log('✅ Stats fetched successfully:', stats);
                this.cache.stats = { data: stats, timestamp: Date.now() };
                return stats;
            } else {
                console.warn('⚠️ No channel data found, using fallback');
                return this.getFallbackStats();
            }
        } catch (error) {
            console.error('❌ Error fetching channel stats:', error);
            console.log('Using fallback stats...');
            return this.getFallbackStats();
        }
    }

    // Get channel videos with better error handling
    async getChannelVideos(maxResults = 12, pageToken = '') {
        console.log(`📺 Fetching ${maxResults} videos... Page token:`, pageToken || 'first page');
        
        try {
            const url = `${this.baseUrl}/search?part=snippet&channelId=${this.channelId}&order=date&type=video&maxResults=${maxResults}&pageToken=${pageToken}&key=${this.apiKey}`;
            console.log('Videos API URL:', url);
            
            const response = await fetch(url);
            
            if (!response.ok) {
                const errorData = await response.json();
                console.error('Videos API Error:', errorData);
                throw new Error(`API Error: ${errorData.error?.message || 'Failed to fetch videos'}`);
            }
            
            const data = await response.json();
            console.log('✅ Videos fetched:', data.items?.length || 0);
            
            return {
                videos: data.items || [],
                nextPageToken: data.nextPageToken || null,
                totalResults: data.pageInfo?.totalResults || 0
            };
        } catch (error) {
            console.error('❌ Error fetching videos:', error);
            return { videos: [], nextPageToken: null, totalResults: 0 };
        }
    }

    // Get video details
    async getVideoDetails(videoIds) {
        try {
            const response = await fetch(
                `${this.baseUrl}/videos?part=statistics,contentDetails&id=${videoIds.join(',')}&key=${this.apiKey}`
            );
            
            if (!response.ok) throw new Error('Failed to fetch video details');
            
            const data = await response.json();
            return data.items || [];
        } catch (error) {
            console.error('Error fetching video details:', error);
            return [];
        }
    }

    // Fallback stats if API fails
    getFallbackStats() {
        return {
            subscribers: 6250000,
            views: 988500000,
            videos: 670,
            title: 'The Deshbhakt',
            thumbnail: null
        };
    }

    // Format large numbers
    formatNumber(num) {
        if (num >= 1000000000) {
            return (num / 1000000000).toFixed(2) + 'B';
        } else if (num >= 1000000) {
            return (num / 1000000).toFixed(2) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }

    // Format duration
    formatDuration(duration) {
        const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
        const hours = (match[1] || '').replace('H', '');
        const minutes = (match[2] || '').replace('M', '');
        const seconds = (match[3] || '').replace('S', '');
        
        if (hours) {
            return `${hours}:${minutes.padStart(2, '0')}:${seconds.padStart(2, '0')}`;
        }
        return `${minutes || '0'}:${seconds.padStart(2, '0')}`;
    }

    // Format time ago
    formatTimeAgo(date) {
        const seconds = Math.floor((new Date() - new Date(date)) / 1000);
        
        let interval = Math.floor(seconds / 31536000);
        if (interval > 1) return interval + ' years ago';
        if (interval === 1) return '1 year ago';
        
        interval = Math.floor(seconds / 2592000);
        if (interval > 1) return interval + ' months ago';
        if (interval === 1) return '1 month ago';
        
        interval = Math.floor(seconds / 86400);
        if (interval > 1) return interval + ' days ago';
        if (interval === 1) return '1 day ago';
        
        interval = Math.floor(seconds / 3600);
        if (interval > 1) return interval + ' hours ago';
        if (interval === 1) return '1 hour ago';
        
        interval = Math.floor(seconds / 60);
        if (interval > 1) return interval + ' minutes ago';
        
        return 'Just now';
    }
}

// Initialize API
const youtubeAPI = new YouTubeAPI();

