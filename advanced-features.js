// Advanced Features & Animations
class AdvancedFeatures {
    constructor() {
        this.init();
    }

    init() {
        this.addVideoModal();
        this.addSearchFunctionality();
        this.addNewsletterPopup();
        this.addScrollToTop();
        this.addTypingEffect();
        this.addParallaxEffect();
        this.addVideoFilters();
        this.addLiveCounter();
        this.addSocialFeed();
    }

    // Video Modal Player
    addVideoModal() {
        const modalHTML = `
            <div id="video-modal" class="fixed inset-0 bg-black bg-opacity-90 z-[9999] hidden items-center justify-center p-4">
                <div class="relative w-full max-w-6xl">
                    <button onclick="closeVideoModal()" class="absolute -top-12 right-0 text-white text-4xl hover:scale-110 transition">
                        <i class="fas fa-times-circle"></i>
                    </button>
                    <div class="bg-black rounded-xl overflow-hidden shadow-2xl">
                        <div id="modal-video-container" class="aspect-video">
                            <iframe id="modal-iframe" width="100%" height="100%" frameborder="0" allowfullscreen></iframe>
                        </div>
                        <div class="bg-gray-900 p-6">
                            <h3 id="modal-title" class="text-2xl font-bold text-white mb-2"></h3>
                            <p id="modal-description" class="text-gray-400"></p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // Global functions for modal
        window.openVideoModal = (videoId, title) => {
            const modal = document.getElementById('video-modal');
            const iframe = document.getElementById('modal-iframe');
            const titleEl = document.getElementById('modal-title');
            
            iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
            titleEl.textContent = title;
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        };
        
        window.closeVideoModal = () => {
            const modal = document.getElementById('video-modal');
            const iframe = document.getElementById('modal-iframe');
            
            iframe.src = '';
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = 'auto';
        };
    }

    // Search Functionality
    addSearchFunctionality() {
        const searchHTML = `
            <div class="fixed bottom-24 right-8 z-50" id="search-container">
                <button onclick="toggleSearch()" class="bg-indigo-600 text-white w-14 h-14 rounded-full shadow-2xl hover:scale-110 transition flex items-center justify-center">
                    <i class="fas fa-search text-xl"></i>
                </button>
                <div id="search-box" class="hidden absolute bottom-16 right-0 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-4">
                    <input type="text" id="video-search" placeholder="Search videos..." 
                           class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white">
                    <div id="search-results" class="mt-3 max-h-64 overflow-y-auto"></div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', searchHTML);
        
        window.toggleSearch = () => {
            const searchBox = document.getElementById('search-box');
            searchBox.classList.toggle('hidden');
        };
        
        // Search input handler
        const searchInput = document.getElementById('video-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchVideos(e.target.value);
            });
        }
    }

    searchVideos(query) {
        if (!query) {
            document.getElementById('search-results').innerHTML = '';
            return;
        }
        
        const videoCards = document.querySelectorAll('.video-card');
        const results = [];
        
        videoCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            if (title.includes(query.toLowerCase())) {
                results.push(card.cloneNode(true));
            }
        });
        
        const resultsContainer = document.getElementById('search-results');
        if (results.length > 0) {
            resultsContainer.innerHTML = `<p class="text-sm text-gray-600 dark:text-gray-400 mb-2">Found ${results.length} videos</p>`;
        } else {
            resultsContainer.innerHTML = `<p class="text-sm text-gray-500">No videos found</p>`;
        }
    }

    // Newsletter Popup
    addNewsletterPopup() {
        setTimeout(() => {
            const popupHTML = `
                <div id="newsletter-popup" class="fixed bottom-8 right-8 bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 w-96 z-50 transform translate-y-full transition-all duration-500">
                    <button onclick="closeNewsletter()" class="absolute top-2 right-2 text-gray-500 hover:text-gray-700 dark:text-gray-400">
                        <i class="fas fa-times"></i>
                    </button>
                    <div class="flex items-center mb-4">
                        <i class="fas fa-envelope-open-text text-4xl text-indigo-600 mr-3"></i>
                        <div>
                            <h3 class="text-lg font-bold text-gray-800 dark:text-white">Stay Updated!</h3>
                            <p class="text-sm text-gray-600 dark:text-gray-400">Get latest videos in your inbox</p>
                        </div>
                    </div>
                    <input type="email" placeholder="Enter your email..." 
                           class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white">
                    <button class="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition">
                        Subscribe
                    </button>
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', popupHTML);
            
            setTimeout(() => {
                const popup = document.getElementById('newsletter-popup');
                if (popup) popup.style.transform = 'translateY(0)';
            }, 100);
            
            window.closeNewsletter = () => {
                const popup = document.getElementById('newsletter-popup');
                if (popup) {
                    popup.style.transform = 'translateY(150%)';
                    setTimeout(() => popup.remove(), 500);
                }
            };
        }, 15000); // Show after 15 seconds
    }

    // Scroll to Top Button
    addScrollToTop() {
        const buttonHTML = `
            <button id="scroll-to-top" class="fixed bottom-8 right-8 bg-indigo-600 text-white w-12 h-12 rounded-full shadow-lg hover:scale-110 transition opacity-0 pointer-events-none z-40">
                <i class="fas fa-arrow-up"></i>
            </button>
        `;
        document.body.insertAdjacentHTML('beforeend', buttonHTML);
        
        const scrollBtn = document.getElementById('scroll-to-top');
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollBtn.style.opacity = '1';
                scrollBtn.style.pointerEvents = 'auto';
            } else {
                scrollBtn.style.opacity = '0';
                scrollBtn.style.pointerEvents = 'none';
            }
        });
        
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Typing Effect for Hero
    addTypingEffect() {
        const subtitle = document.querySelector('#home p.text-xl');
        if (!subtitle) return;
        
        const text = subtitle.textContent;
        subtitle.textContent = '';
        let index = 0;
        
        const typeWriter = () => {
            if (index < text.length) {
                subtitle.textContent += text.charAt(index);
                index++;
                setTimeout(typeWriter, 100);
            }
        };
        
        setTimeout(typeWriter, 1000);
    }

    // Enhanced Parallax
    addParallaxEffect() {
        const parallaxElements = document.querySelectorAll('.stat-card, .membership-card');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach((el, index) => {
                const speed = 0.1 + (index * 0.05);
                const yPos = -(scrolled * speed);
                el.style.transform = `translateY(${yPos}px)`;
            });
        });
    }

    // Video Filters
    addVideoFilters() {
        const videosSection = document.getElementById('videos');
        if (!videosSection) return;
        
        const filterHTML = `
            <div class="flex flex-wrap gap-3 justify-center mb-8">
                <button onclick="filterVideos('all')" class="filter-btn bg-indigo-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-indigo-700 transition">
                    All Videos
                </button>
                <button onclick="filterVideos('popular')" class="filter-btn bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-6 py-2 rounded-full font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition">
                    Most Popular
                </button>
                <button onclick="filterVideos('recent')" class="filter-btn bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-6 py-2 rounded-full font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition">
                    Recent
                </button>
            </div>
        `;
        
        const container = videosSection.querySelector('.max-w-7xl');
        const heading = container.querySelector('.text-center');
        heading.insertAdjacentHTML('afterend', filterHTML);
        
        window.filterVideos = (type) => {
            console.log('Filtering by:', type);
            const buttons = document.querySelectorAll('.filter-btn');
            buttons.forEach(btn => {
                btn.classList.remove('bg-indigo-600', 'text-white');
                btn.classList.add('bg-gray-200', 'dark:bg-gray-700', 'text-gray-700', 'dark:text-gray-300');
            });
            event.target.classList.add('bg-indigo-600', 'text-white');
            event.target.classList.remove('bg-gray-200', 'dark:bg-gray-700', 'text-gray-700', 'dark:text-gray-300');
        };
    }

    // Live Subscriber Counter
    addLiveCounter() {
        const subscriberCard = document.querySelector('[data-target="6250000"]');
        if (!subscriberCard) return;
        
        setInterval(() => {
            const current = parseInt(subscriberCard.textContent.replace(/[^0-9]/g, ''));
            const newCount = current + Math.floor(Math.random() * 3);
            subscriberCard.textContent = youtubeAPI.formatNumber(newCount);
        }, 5000); // Update every 5 seconds with random increment
    }

    // Social Media Feed Simulation
    addSocialFeed() {
        const aboutSection = document.getElementById('about');
        if (!aboutSection) return;
        
        const feedHTML = `
            <div class="mt-12 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
                <h3 class="text-2xl font-bold mb-6 gradient-text text-center">Latest Social Updates</h3>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4" id="social-feed">
                    <!-- Will be populated -->
                </div>
            </div>
        `;
        
        aboutSection.querySelector('.max-w-7xl').insertAdjacentHTML('beforeend', feedHTML);
        this.loadSocialFeed();
    }

    loadSocialFeed() {
        const feed = document.getElementById('social-feed');
        if (!feed) return;
        
        const posts = [
            { platform: 'twitter', icon: 'fa-x-twitter', text: 'New video on political satire dropping soon! Stay tuned 🎬', time: '2h ago', color: 'text-black' },
            { platform: 'instagram', icon: 'fa-instagram', text: 'Behind the scenes of our latest episode 📸', time: '5h ago', color: 'text-pink-600' },
            { platform: 'youtube', icon: 'fa-youtube', text: 'Just crossed 6M subscribers! Thank you all! 🎉', time: '1d ago', color: 'text-red-600' }
        ];
        
        feed.innerHTML = posts.map(post => `
            <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 hover:shadow-lg transition card-hover">
                <div class="flex items-center mb-3">
                    <i class="fab ${post.icon} ${post.color} text-2xl mr-3"></i>
                    <span class="text-sm text-gray-500 dark:text-gray-400">${post.time}</span>
                </div>
                <p class="text-gray-700 dark:text-gray-300">${post.text}</p>
            </div>
        `).join('');
    }
}

// Notification System
class NotificationSystem {
    constructor() {
        this.container = this.createContainer();
    }

    createContainer() {
        const container = document.createElement('div');
        container.id = 'notification-container';
        container.className = 'fixed top-20 right-4 z-[9999] space-y-3';
        document.body.appendChild(container);
        return container;
    }

    show(message, type = 'info') {
        const colors = {
            success: 'bg-green-500',
            error: 'bg-red-500',
            info: 'bg-indigo-600',
            warning: 'bg-yellow-500'
        };

        const notification = document.createElement('div');
        notification.className = `${colors[type]} text-white px-6 py-4 rounded-lg shadow-2xl transform translate-x-full transition-all duration-500 max-w-sm`;
        notification.innerHTML = `
            <div class="flex items-center justify-between">
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-white hover:scale-110 transition">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        this.container.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(120%)';
            setTimeout(() => notification.remove(), 500);
        }, 5000);
    }
}

// Video Player with Preview
class VideoPlayer {
    constructor() {
        this.setupVideoHoverPreview();
    }

    setupVideoHoverPreview() {
        document.addEventListener('mouseover', (e) => {
            const videoCard = e.target.closest('.video-card');
            if (videoCard && !videoCard.classList.contains('preview-active')) {
                videoCard.classList.add('preview-active');
                this.showPreview(videoCard);
            }
        });
    }

    showPreview(card) {
        const thumbnail = card.querySelector('img');
        if (!thumbnail) return;
        
        // Add glow effect
        thumbnail.style.boxShadow = '0 0 30px rgba(99, 102, 241, 0.5)';
        
        setTimeout(() => {
            thumbnail.style.boxShadow = '';
            card.classList.remove('preview-active');
        }, 2000);
    }
}

// Skeleton Loader with shimmer
function addShimmerEffect() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shimmer {
            0% {
                background-position: -1000px 0;
            }
            100% {
                background-position: 1000px 0;
            }
        }
        
        .shimmer {
            background: linear-gradient(
                90deg,
                #f0f0f0 25%,
                #e0e0e0 50%,
                #f0f0f0 75%
            );
            background-size: 1000px 100%;
            animation: shimmer 2s infinite;
        }
        
        body.dark-mode .shimmer {
            background: linear-gradient(
                90deg,
                #374151 25%,
                #4b5563 50%,
                #374151 75%
            );
        }
    `;
    document.head.appendChild(style);
}

// Initialize all advanced features
const notificationSystem = new NotificationSystem();
const advancedFeatures = new AdvancedFeatures();
const videoPlayer = new VideoPlayer();
addShimmerEffect();

// Welcome notification
setTimeout(() => {
    notificationSystem.show('🎉 Welcome to The Deshbhakt!', 'success');
}, 2000);

// Show tips
setTimeout(() => {
    notificationSystem.show('💡 Tip: Hover over videos for preview effects!', 'info');
}, 8000);

console.log('✨ Advanced features loaded successfully!');

