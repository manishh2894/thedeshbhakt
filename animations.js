// Advanced CSS Animations Controller
class AnimationController {
    constructor() {
        this.init();
    }

    init() {
        this.addScrollReveal();
        this.addHoverEffects();
        this.addTextAnimations();
        this.addBackgroundAnimations();
        this.addButtonRipples();
        this.addFloatingElements();
        this.addMagneticButtons();
        this.addGlitchEffect();
    }

    // Scroll Reveal Animations
    addScrollReveal() {
        const reveals = document.querySelectorAll('.scroll-animate, .stat-card, .membership-card, .video-card');
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }
            });
        }, { threshold: 0.1 });

        reveals.forEach((element) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(50px) scale(0.95)';
            element.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            revealObserver.observe(element);
        });
    }

    // Advanced Hover Effects
    addHoverEffects() {
        // Card Tilt Effect (3D)
        document.querySelectorAll('.card-hover').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    // Text Reveal Animations
    addTextAnimations() {
        const titles = document.querySelectorAll('h1, h2, h3');
        
        titles.forEach(title => {
            const text = title.textContent;
            title.innerHTML = '';
            
            [...text].forEach((char, i) => {
                const span = document.createElement('span');
                span.textContent = char === ' ' ? '\u00A0' : char;
                span.style.display = 'inline-block';
                span.style.opacity = '0';
                span.style.animation = `fadeInChar 0.5s ease forwards ${i * 0.03}s`;
                title.appendChild(span);
            });
        });
        
        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeInChar {
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Animated Background Gradients
    addBackgroundAnimations() {
        const hero = document.querySelector('.gradient-bg');
        if (!hero) return;
        
        let hue = 0;
        setInterval(() => {
            hue = (hue + 1) % 360;
            hero.style.filter = `hue-rotate(${hue}deg)`;
        }, 100);
    }

    // Button Ripple Effect (Enhanced)
    addButtonRipples() {
        document.querySelectorAll('button, a').forEach(element => {
            element.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.6);
                    pointer-events: none;
                    transform: scale(0);
                    animation: ripple 0.6s ease-out;
                `;
                
                this.style.position = 'relative';
                this.style.overflow = 'hidden';
                this.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
            });
        });
    }

    // Floating Elements
    addFloatingElements() {
        const sections = document.querySelectorAll('section');
        sections.forEach((section, index) => {
            if (index % 2 === 0) {
                const float = document.createElement('div');
                float.className = 'absolute top-10 right-10 w-32 h-32 bg-indigo-200 dark:bg-indigo-800 rounded-full opacity-20 blur-3xl animate-float';
                float.style.animationDelay = `${index * 0.5}s`;
                section.style.position = 'relative';
                section.style.overflow = 'hidden';
                section.appendChild(float);
            }
        });
    }

    // Magnetic Buttons (Follow Mouse)
    addMagneticButtons() {
        const magneticElements = document.querySelectorAll('button, .nav-link');
        
        magneticElements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            });
            
            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
            });
        });
    }

    // Glitch Effect for Headers
    addGlitchEffect() {
        const mainTitle = document.querySelector('#home h1');
        if (!mainTitle) return;
        
        mainTitle.addEventListener('mouseenter', function() {
            this.style.animation = 'glitch 0.3s infinite';
        });
        
        mainTitle.addEventListener('mouseleave', function() {
            this.style.animation = '';
        });
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes glitch {
                0%, 100% {
                    transform: translate(0);
                }
                20% {
                    transform: translate(-2px, 2px);
                }
                40% {
                    transform: translate(-2px, -2px);
                }
                60% {
                    transform: translate(2px, 2px);
                }
                80% {
                    transform: translate(2px, -2px);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Smooth Page Transitions
class PageTransitions {
    constructor() {
        this.setupTransitions();
    }

    setupTransitions() {
        // Fade in on load
        document.body.style.opacity = '0';
        window.addEventListener('load', () => {
            document.body.style.transition = 'opacity 0.5s';
            document.body.style.opacity = '1';
        });
        
        // Section transitions
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.style.transform = 'scale(0.95)';
                    target.style.transition = 'transform 0.3s';
                    setTimeout(() => {
                        target.style.transform = 'scale(1)';
                    }, 300);
                }
            });
        });
    }
}

// Performance Monitoring
class PerformanceMonitor {
    constructor() {
        this.monitorScrollPerformance();
    }

    monitorScrollPerformance() {
        let lastScrollTime = Date.now();
        let scrollCount = 0;
        
        window.addEventListener('scroll', () => {
            scrollCount++;
            const now = Date.now();
            
            if (now - lastScrollTime > 1000) {
                const fps = scrollCount;
                console.log(`📊 Scroll FPS: ${fps}`);
                scrollCount = 0;
                lastScrollTime = now;
            }
        });
    }
}

// Initialize Advanced Animations
setTimeout(() => {
    const animController = new AnimationController();
    const pageTransitions = new PageTransitions();
    const perfMonitor = new PerformanceMonitor();
    
    console.log('🎨 Advanced animations loaded!');
}, 1000);

