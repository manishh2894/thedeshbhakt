// Interactive Elements & Easter Eggs

// Confetti Celebration
function createConfetti(count = 100) {
    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}%;
            top: -10px;
            width: 10px;
            height: 10px;
            background: ${['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b'][Math.floor(Math.random() * 4)]};
            opacity: ${Math.random()};
            z-index: 9999;
            pointer-events: none;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
        `;
        document.body.appendChild(confetti);
        
        const duration = 3000 + Math.random() * 2000;
        const xMovement = (Math.random() - 0.5) * 200;
        
        confetti.animate([
            { transform: 'translateY(0) translateX(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(100vh) translateX(${xMovement}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
        ], {
            duration: duration,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => confetti.remove();
    }
}

// Fireworks Effect
function createFireworks(x, y) {
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        const angle = (Math.PI * 2 * i) / 30;
        const velocity = 5 + Math.random() * 10;
        
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 6px;
            height: 6px;
            background: ${['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'][Math.floor(Math.random() * 5)]};
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
        `;
        document.body.appendChild(particle);
        
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${vx * 50}px, ${vy * 50}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => particle.remove();
    }
}

// Shake Animation
function shakeElement(element, intensity = 10) {
    const animation = element.animate([
        { transform: 'translateX(0)' },
        { transform: `translateX(-${intensity}px)` },
        { transform: `translateX(${intensity}px)` },
        { transform: `translateX(-${intensity}px)` },
        { transform: `translateX(${intensity}px)` },
        { transform: 'translateX(0)' }
    ], {
        duration: 500,
        easing: 'ease-in-out'
    });
}

// Success Celebration on Membership Click
document.addEventListener('click', (e) => {
    if (e.target.closest('a[href*="patreon"]')) {
        const rect = e.target.getBoundingClientRect();
        createFireworks(rect.left + rect.width / 2, rect.top + rect.height / 2);
        
        if (window.notificationSystem) {
            notificationSystem.show('🎉 Awesome! Thank you for supporting!', 'success');
        }
    }
});

// Double Click Easter Egg
let clickCount = 0;
document.addEventListener('dblclick', () => {
    clickCount++;
    if (clickCount === 3) {
        createConfetti(150);
        if (window.notificationSystem) {
            notificationSystem.show('🎊 You found a secret! Use code: DESHBHAKT2024', 'success');
        }
        clickCount = 0;
    }
});

// Voice Command Support (Experimental)
if ('webkitSpeechRecognition' in window) {
    const recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';
    
    // Add voice search button
    const voiceHTML = `
        <button id="voice-search-btn" class="fixed bottom-40 right-8 bg-purple-600 text-white w-12 h-12 rounded-full shadow-lg hover:scale-110 transition z-40 hidden md:block">
            <i class="fas fa-microphone"></i>
        </button>
    `;
    document.body.insertAdjacentHTML('beforeend', voiceHTML);
    
    const voiceBtn = document.getElementById('voice-search-btn');
    voiceBtn.addEventListener('click', () => {
        recognition.start();
        voiceBtn.classList.add('animate-pulse-slow');
    });
    
    recognition.onresult = (event) => {
        const command = event.results[0][0].transcript.toLowerCase();
        console.log('Voice command:', command);
        
        if (command.includes('home')) {
            document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
        } else if (command.includes('video') || command.includes('youtube')) {
            document.getElementById('youtube').scrollIntoView({ behavior: 'smooth' });
        } else if (command.includes('membership') || command.includes('join')) {
            document.getElementById('membership').scrollIntoView({ behavior: 'smooth' });
        }
        
        voiceBtn.classList.remove('animate-pulse-slow');
    };
}

// Cursor Trail Effect
let cursorTrail = [];
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.8) { // Reduce frequency
        const trail = document.createElement('div');
        trail.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            width: 5px;
            height: 5px;
            background: #6366f1;
            border-radius: 50%;
            pointer-events: none;
            z-index: 1;
            opacity: 0.5;
        `;
        document.body.appendChild(trail);
        
        trail.animate([
            { transform: 'scale(1)', opacity: 0.5 },
            { transform: 'scale(0)', opacity: 0 }
        ], {
            duration: 500,
            easing: 'ease-out'
        }).onfinish = () => trail.remove();
    }
});

// Snow Effect (Seasonal)
function createSnowEffect() {
    setInterval(() => {
        const snowflake = document.createElement('div');
        snowflake.innerHTML = '❄️';
        snowflake.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}%;
            top: -20px;
            font-size: ${10 + Math.random() * 20}px;
            opacity: ${0.3 + Math.random() * 0.7};
            pointer-events: none;
            z-index: 1;
        `;
        document.body.appendChild(snowflake);
        
        const duration = 5000 + Math.random() * 5000;
        const drift = (Math.random() - 0.5) * 100;
        
        snowflake.animate([
            { transform: 'translateY(0) translateX(0) rotate(0deg)' },
            { transform: `translateY(100vh) translateX(${drift}px) rotate(360deg)` }
        ], {
            duration: duration,
            easing: 'linear'
        }).onfinish = () => snowflake.remove();
    }, 300);
}

// Uncomment for snow effect (seasonal)
// createSnowEffect();

// Performance Stats Display
function showPerformanceStats() {
    const stats = performance.getEntriesByType('navigation')[0];
    console.log('📊 Performance Stats:');
    console.log(`  Load Time: ${(stats.loadEventEnd - stats.fetchStart).toFixed(0)}ms`);
    console.log(`  DOM Ready: ${(stats.domContentLoadedEventEnd - stats.fetchStart).toFixed(0)}ms`);
    console.log(`  Page Size: ${(performance.memory?.usedJSHeapSize / 1048576).toFixed(2)}MB`);
}

// Show stats after load
window.addEventListener('load', () => {
    setTimeout(showPerformanceStats, 1000);
});

// Image Lazy Loading Enhancement
document.querySelectorAll('img').forEach(img => {
    img.loading = 'lazy';
    
    // Add loading animation
    img.addEventListener('load', function() {
        this.style.animation = 'fadeIn 0.5s ease-out';
    });
});

// Smooth Scroll with Progress Indicator
let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    document.body.classList.add('scrolling');
    
    scrollTimeout = setTimeout(() => {
        document.body.classList.remove('scrolling');
    }, 150);
});

// Add CSS for scrolling indicator
const scrollStyle = document.createElement('style');
scrollStyle.textContent = `
    body.scrolling {
        cursor: grabbing;
    }
    
    body.scrolling * {
        pointer-events: none;
    }
`;
document.head.appendChild(scrollStyle);

// Copy to Clipboard Feature
window.copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
        if (window.notificationSystem) {
            notificationSystem.show('📋 Copied to clipboard!', 'success');
        }
    });
};

// Share Functionality
window.shareWebsite = () => {
    if (navigator.share) {
        navigator.share({
            title: 'The Deshbhakt',
            text: 'Check out The Deshbhakt - Political Satire That Matters!',
            url: window.location.href
        });
    } else {
        window.copyToClipboard(window.location.href);
    }
};

// Add Share Button
const shareHTML = `
    <button onclick="shareWebsite()" class="fixed bottom-56 right-8 bg-green-600 text-white w-12 h-12 rounded-full shadow-lg hover:scale-110 transition z-40 hidden md:block">
        <i class="fas fa-share-alt"></i>
    </button>
`;
document.body.insertAdjacentHTML('beforeend', shareHTML);

console.log('🎮 Interactive features loaded!');

