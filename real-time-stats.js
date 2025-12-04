// Real-Time Statistics Manager
class RealTimeStats {
    constructor() {
        this.subscribers = 6250000;
        this.views = 988500000;
        this.videos = 670;
        this.isLive = false;
        this.init();
    }

    async init() {
        console.log('📊 Initializing real-time stats...');
        await this.fetchLiveStats();
        this.startLiveUpdates();
        this.simulateGrowth();
    }

    async fetchLiveStats() {
        try {
            const api = new YouTubeAPI();
            const stats = await api.getChannelStats();
            
            if (stats && stats.subscribers > 0) {
                this.subscribers = stats.subscribers;
                this.views = stats.views;
                this.videos = stats.videos;
                this.isLive = true;
                
                console.log('✅ Live stats fetched:', {
                    subscribers: this.formatNumber(stats.subscribers),
                    views: this.formatNumber(stats.views),
                    videos: stats.videos
                });
                
                this.updateUI();
                
                // Show success notification
                if (window.notificationSystem) {
                    notificationSystem.show('🔴 Live stats connected!', 'success');
                }
            } else {
                console.warn('⚠️ Using fallback stats');
            }
        } catch (error) {
            console.error('❌ Failed to fetch live stats:', error);
            console.log('Using fallback stats with simulation...');
        }
    }

    startLiveUpdates() {
        // Fetch real data every 5 minutes
        setInterval(async () => {
            console.log('🔄 Refreshing stats...');
            await this.fetchLiveStats();
        }, CONFIG.AUTO_REFRESH_INTERVAL);
    }

    simulateGrowth() {
        // Simulate realistic growth between API calls
        setInterval(() => {
            // Random small increments (realistic growth simulation)
            const subscriberGrowth = Math.floor(Math.random() * 5);
            const viewGrowth = Math.floor(Math.random() * 100) + 50;
            
            this.subscribers += subscriberGrowth;
            this.views += viewGrowth;
            
            this.updateUI();
        }, 10000); // Update every 10 seconds
    }

    updateUI() {
        const subElement = document.querySelector('[data-target="6250000"]');
        const viewElement = document.querySelector('[data-target="988500000"]');
        const videoElement = document.querySelector('[data-target="670"]');
        
        if (subElement) {
            subElement.textContent = this.formatNumber(this.subscribers);
            subElement.classList.add('animate-pulse-slow');
            setTimeout(() => subElement.classList.remove('animate-pulse-slow'), 1000);
        }
        
        if (viewElement) {
            viewElement.textContent = this.formatNumber(this.views);
        }
        
        if (videoElement) {
            videoElement.textContent = this.videos;
        }
        
        // Update live indicator
        const liveIndicators = document.querySelectorAll('.live-indicator');
        liveIndicators.forEach(indicator => {
            if (this.isLive) {
                indicator.style.background = '#22c55e'; // Green
            } else {
                indicator.style.background = '#6b7280'; // Gray
            }
        });
    }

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
}

// Initialize real-time stats
let realTimeStats;
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        realTimeStats = new RealTimeStats();
    });
} else {
    realTimeStats = new RealTimeStats();
}

console.log('📡 Real-time stats module loaded');

