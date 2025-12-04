// Main Application Logic
class DeshbhaktApp {
    constructor() {
        this.currentPage = '';
        this.videosLoaded = false;
        console.log('🚀 DeshbhaktApp initialized');
        this.init();
    }

    async init() {
        console.log('📊 Starting initialization...');
        try {
            await this.updateStats();
            this.setupAutoRefresh();
            this.setupVideos();
        } catch (error) {
            console.error('❌ Initialization error:', error);
        }
    }

    // Setup videos (simplified)
    setupVideos() {
        console.log('🎬 Setting up videos...');
        
        const loadMoreBtn = document.getElementById('load-more-btn');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => {
                console.log('🔄 Load more clicked');
                this.loadVideos(this.currentPage);
            });
        }
        
        // Load initial videos
        this.loadVideos();
    }

    // Update statistics in real-time
    async updateStats() {
        try {
            const stats = await youtubeAPI.getChannelStats();
            
            // Update subscriber count with animation
            this.animateCounter(
                document.querySelector('[data-target="6250000"]'),
                stats.subscribers
            );
            
            // Update views count
            this.animateCounter(
                document.querySelector('[data-target="988500000"]'),
                stats.views
            );
            
            // Update video count
            this.animateCounter(
                document.querySelector('[data-target="670"]'),
                stats.videos
            );
            
            console.log('✅ Stats updated successfully!');
        } catch (error) {
            console.error('Failed to update stats:', error);
        }
    }

    // Setup auto-refresh for stats
    setupAutoRefresh() {
        // Refresh stats every 5 minutes
        setInterval(() => {
            this.updateStats();
            console.log('🔄 Stats refreshed at', new Date().toLocaleTimeString());
        }, CONFIG.CACHE_DURATION);
    }

    // Animate counter
    animateCounter(element, targetValue) {
        if (!element) return;
        
        const duration = 2000;
        const startValue = 0;
        const increment = targetValue / (duration / 16);
        let current = startValue;
        
        element.setAttribute('data-target', targetValue);
        
        const updateCounter = () => {
            current += increment;
            if (current < targetValue) {
                element.textContent = youtubeAPI.formatNumber(Math.floor(current));
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = youtubeAPI.formatNumber(targetValue);
            }
        };
        updateCounter();
    }


    // Load videos from YouTube
    async loadVideos(pageToken = '') {
        console.log('🎥 Loading videos... Page token:', pageToken || 'first page');
        const container = document.getElementById('videos-container');
        const loadMoreBtn = document.getElementById('load-more-btn');
        
        if (!container) return;
        
        // Show loading
        if (!pageToken) {
            container.innerHTML = this.getLoadingHTML();
        } else {
            loadMoreBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Loading...';
            loadMoreBtn.disabled = true;
        }
        
        try {
            console.log('📡 Fetching videos from API...');
            const result = await youtubeAPI.getChannelVideos(CONFIG.VIDEOS_PER_PAGE, pageToken);
            console.log('✅ Videos fetched:', result.videos.length);
            
            // Get video IDs for details
            const videoIds = result.videos.map(v => v.id.videoId);
            const videoDetails = await youtubeAPI.getVideoDetails(videoIds);
            
            // Create video details map
            const detailsMap = {};
            videoDetails.forEach(detail => {
                detailsMap[detail.id] = detail;
            });
            
            // Clear loading or append
            if (!pageToken) {
                container.innerHTML = '';
            }
            
            // Add videos
            result.videos.forEach(video => {
                const details = detailsMap[video.id.videoId] || {};
                container.innerHTML += this.createVideoCard(video, details);
            });
            
            // Update page token
            this.currentPage = result.nextPageToken;
            
            // Hide load more if no more videos
            if (!result.nextPageToken) {
                loadMoreBtn.style.display = 'none';
            } else {
                loadMoreBtn.innerHTML = '<i class="fas fa-plus-circle mr-2"></i> Load More Videos';
                loadMoreBtn.disabled = false;
            }
            
            // Add animation to new cards
            this.animateVideoCards();
            
        } catch (error) {
            console.error('❌ Error loading videos:', error);
            console.error('Full error:', error.message, error.stack);
            container.innerHTML = `
                <div class="col-span-full text-center py-12">
                    <i class="fas fa-exclamation-circle text-6xl text-red-500 mb-4"></i>
                    <p class="text-gray-600 dark:text-gray-400">Failed to load videos. Please check your API key.</p>
                </div>
            `;
        }
    }

    // Create video card HTML
    createVideoCard(video, details) {
        const videoId = video.id.videoId;
        const title = video.snippet.title;
        const thumbnail = video.snippet.thumbnails.high.url;
        const publishedAt = video.snippet.publishedAt;
        const views = details.statistics?.viewCount || 'N/A';
        const duration = details.contentDetails?.duration || '';
        
        return `
            <div class="video-card bg-white dark:bg-gray-700 rounded-xl shadow-lg overflow-hidden card-hover cursor-pointer group"
                 onclick="window.open('https://www.youtube.com/watch?v=${videoId}', '_blank')">
                <div class="relative">
                    <img src="${thumbnail}" alt="${title}" class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500">
                    <div class="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded">
                        ${duration ? youtubeAPI.formatDuration(duration) : ''}
                    </div>
                    <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                        <i class="fas fa-play-circle text-white text-6xl opacity-0 group-hover:opacity-100 transform scale-0 group-hover:scale-100 transition-all duration-300"></i>
                    </div>
                </div>
                <div class="p-4">
                    <h3 class="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        ${title}
                    </h3>
                    <div class="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                        <span class="flex items-center">
                            <i class="fas fa-eye mr-1"></i>
                            ${youtubeAPI.formatNumber(parseInt(views))} views
                        </span>
                        <span class="flex items-center">
                            <i class="fas fa-clock mr-1"></i>
                            ${youtubeAPI.formatTimeAgo(publishedAt)}
                        </span>
                    </div>
                </div>
            </div>
        `;
    }

    // Loading skeleton
    getLoadingHTML() {
        let html = '';
        for (let i = 0; i < CONFIG.VIDEOS_PER_PAGE; i++) {
            html += `
                <div class="bg-white dark:bg-gray-700 rounded-xl shadow-lg overflow-hidden animate-pulse">
                    <div class="w-full h-48 bg-gray-300 dark:bg-gray-600"></div>
                    <div class="p-4">
                        <div class="h-4 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
                        <div class="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
                    </div>
                </div>
            `;
        }
        return html;
    }

    // Animate video cards
    animateVideoCards() {
        const cards = document.querySelectorAll('.video-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new DeshbhaktApp();
    });
} else {
    new DeshbhaktApp();
}

