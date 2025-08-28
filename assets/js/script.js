// Flash Communication - Main JavaScript File

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeNavigation();
    // Ensure dropdowns initializer exists (backwards compatible)
    if (typeof initializeDropdowns === 'function') {
        initializeDropdowns();
    } else if (typeof initializeDropdownNavigation === 'function') {
        // Fallback to existing dropdown navigation if legacy name missing
        initializeDropdownNavigation();
    }
    initializeScrollEffects();
    initializeTestimonialSlider();
    initializeAnimations();
    initializeFormHandlers();
    initializeLoadingScreen();
    initializeVideoBackground();
    initializeDropdownNavigation();
    initializeTestimonialsSlider();

    initializeEventBanner();
    
    // Test if dropdowns exist after initialization
    setTimeout(() => {
        const testDropdowns = document.querySelectorAll('.service-dropdown');
        console.log('🧪 Test after 1 second - dropdowns found:', testDropdowns.length);
        testDropdowns.forEach((dropdown, index) => {
            const toggle = dropdown.querySelector('.dropdown-toggle');
            const content = dropdown.querySelector('.dropdown-content');
            console.log(`🧪 Dropdown ${index + 1} elements:`, { toggle: !!toggle, content: !!content });
        });
    }, 1000);
});

// Navigation functionality
function initializeNavigation() {
    const header = document.getElementById('header');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.getElementById('hamburger');



    // Header scroll effect
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add scrolled class for styling
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Hide/show header on scroll
        if (scrollTop > lastScrollTop && scrollTop > 500) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active navigation highlighting
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link[href^="#"]');

    window.addEventListener('scroll', function() {
        let current = '';
        const scrollPos = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPos >= sectionTop && scrollPos <= sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });
}

// Scroll effects and animations
function initializeScrollEffects() {
    // Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }

    // Custom scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.service-card, .work-item, .feature').forEach(el => {
        observer.observe(el);
    });
}

// Testimonial slider functionality
function initializeTestimonialSlider() {
    const testimonials = document.querySelectorAll('.testimonial');
    const navDots = document.querySelectorAll('.nav-dot');
    const slider = document.querySelector('.testimonials-slider');

    // If the expected DOM structure doesn't exist, skip safely
    if (!slider || testimonials.length === 0 || navDots.length === 0) {
        return;
    }
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // Hide all testimonials
        testimonials.forEach(testimonial => {
            testimonial.classList.remove('active');
        });

        // Remove active class from all dots
        navDots.forEach(dot => {
            dot.classList.remove('active');
        });

        // Show current testimonial and activate dot
        if (testimonials[index]) {
            testimonials[index].classList.add('active');
            navDots[index].classList.add('active');
        }
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % testimonials.length;
        showSlide(currentSlide);
    }

    function startSlideshow() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function stopSlideshow() {
        clearInterval(slideInterval);
    }

    // Navigation dots click handlers
    navDots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            currentSlide = index;
            showSlide(currentSlide);
            stopSlideshow();
            startSlideshow();
        });
    });

    // Touch/swipe support for mobile
    let startX = 0;
    let endX = 0;

    if (slider) {
        slider.addEventListener('touchstart', function(e) {
            startX = e.touches[0].clientX;
        });

        slider.addEventListener('touchend', function(e) {
            endX = e.changedTouches[0].clientX;
            handleSwipe();
        });

        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = startX - endX;

            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    // Swipe left - next slide
                    nextSlide();
                } else {
                    // Swipe right - previous slide
                    currentSlide = currentSlide === 0 ? testimonials.length - 1 : currentSlide - 1;
                    showSlide(currentSlide);
                }
                stopSlideshow();
                startSlideshow();
            }
        }

        // Pause on hover
        slider.addEventListener('mouseenter', stopSlideshow);
        slider.addEventListener('mouseleave', startSlideshow);
    }

    // Start the slideshow
    if (testimonials.length > 0) {
        showSlide(0);
        startSlideshow();
    }
}

// Enhanced animations
function initializeAnimations() {
    // Typing effect for hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.innerHTML;
        heroTitle.innerHTML = '';
        heroTitle.style.opacity = '1';
        
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                if (text.charAt(i) === '<') {
                    // Handle HTML tags
                    const tagEnd = text.indexOf('>', i);
                    heroTitle.innerHTML += text.substring(i, tagEnd + 1);
                    i = tagEnd + 1;
                } else {
                    heroTitle.innerHTML += text.charAt(i);
                    i++;
                }
                setTimeout(typeWriter, 50);
            }
        }
        
        // Start typing effect after a delay
        setTimeout(typeWriter, 1000);
    }

    // Floating elements animation
    const floatingElements = document.querySelectorAll('.service-icon, .work-item');
    floatingElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.2}s`;
        element.classList.add('floating');
    });

    // Add floating animation CSS
    const style = document.createElement('style');
    style.textContent = `
        .floating {
            animation: float 6s ease-in-out infinite;
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
    `;
    document.head.appendChild(style);

    // Stagger animation for service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}

// Form handlers and interactions
function initializeFormHandlers() {
    // Contact form handling (if exists)
    const contactForms = document.querySelectorAll('form');
    
    contactForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
            if (submitBtn) {
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                // Simulate form submission
                setTimeout(() => {
                    showNotification('Thank you! Your message has been sent successfully.', 'success');
                    form.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            }
        });
    });

    // Newsletter signup
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = form.querySelector('input[type="email"]').value;
            if (validateEmail(email)) {
                showNotification('Successfully subscribed to our newsletter!', 'success');
                form.reset();
            } else {
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    });
}

// Loading screen
function initializeLoadingScreen() {
    const loading = document.querySelector('.loading');
    
    // Hide loading screen after page load
    window.addEventListener('load', function() {
        if (loading) {
            setTimeout(() => {
                loading.classList.add('hidden');
                setTimeout(() => {
                    loading.remove();
                }, 500);
            }, 1000);
        }
    });

    // Create loading screen if it doesn't exist
    if (!loading) {
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'loading';
        loadingDiv.innerHTML = '<div class="loading-spinner"></div>';
        document.body.appendChild(loadingDiv);
        
        window.addEventListener('load', function() {
            setTimeout(() => {
                loadingDiv.classList.add('hidden');
                setTimeout(() => {
                    loadingDiv.remove();
                }, 500);
            }, 500);
        });
    }
}



// Glitch Effect
function initializeGlitchEffect() {
    const glitchElements = document.querySelectorAll('.glitch');
    
    glitchElements.forEach(element => {
        setInterval(() => {
            if (Math.random() > 0.95) {
                element.style.animation = 'none';
                setTimeout(() => {
                    element.style.animation = 'glitch 2s infinite';
                }, 100);
            }
        }, 100);
    });
}

// Word Animations
function initializeWordAnimations() {
    const words = document.querySelectorAll('.word-animation');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animation = 'word-slide-up 0.8s ease-out forwards';
                }, index * 200);
            }
        });
    });
    
    words.forEach(word => observer.observe(word));
}

// Particle System
function initializeParticleSystem() {
    const heroParticles = document.getElementById('hero-particles');
    if (!heroParticles) return;
    
    // Create floating particles
    for (let i = 0; i < 20; i++) {
        createParticle(heroParticles, i);
    }
}

function createParticle(container, index) {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: absolute;
        width: 3px;
        height: 3px;
        background: ${Math.random() > 0.5 ? '#FF6B35' : '#F39C12'};
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: float-particles ${15 + Math.random() * 10}s infinite linear;
        animation-delay: ${index * 0.5}s;
        opacity: ${0.3 + Math.random() * 0.7};
    `;
    container.appendChild(particle);
}

// Service Card Effects
function initializeServiceCardEffects() {
    const serviceCards = document.querySelectorAll('.service-card-3d');
    
    serviceCards.forEach(card => {
        const cardInner = card.querySelector('.service-card-inner');
        
        card.addEventListener('mouseenter', () => {
            // Add particle burst effect
            createParticleBurst(card);
        });
        
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            cardInner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', () => {
            cardInner.style.transform = '';
        });
    });
}

function createParticleBurst(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: #FF6B35;
            border-radius: 50%;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            pointer-events: none;
            z-index: 1000;
            animation: particle-burst 1s ease-out forwards;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 1000);
    }
}











// Utility functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Performance optimizations
const debouncedResize = debounce(function() {
    // Handle resize events
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}, 250);

const throttledScroll = throttle(function() {
    // Handle scroll events efficiently
    initializeParallaxEffects();
}, 16);

window.addEventListener('resize', debouncedResize);
window.addEventListener('scroll', throttledScroll);

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Arrow keys for testimonial navigation
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const testimonialSlider = document.querySelector('.testimonials-slider');
        if (testimonialSlider && document.activeElement.closest('.testimonials')) {
            e.preventDefault();
            const navDots = document.querySelectorAll('.nav-dot');
            const activeIndex = Array.from(navDots).findIndex(dot => dot.classList.contains('active'));
            
            let newIndex;
            if (e.key === 'ArrowLeft') {
                newIndex = activeIndex === 0 ? navDots.length - 1 : activeIndex - 1;
            } else {
                newIndex = (activeIndex + 1) % navDots.length;
            }
            
            navDots[newIndex].click();
        }
    }
});

// Accessibility improvements
function improveAccessibility() {
    // Improve focus management
    const focusableElements = document.querySelectorAll(
        'a[href], button, input, textarea, select, details, [tabindex]:not([tabindex="-1"])'
    );
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #FF6B35';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
}

// Initialize accessibility improvements
improveAccessibility();

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // You could send error reports to your analytics service here
});

// Enhanced Parallax Effects
function initializeParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.parallax-element');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
    
    // Parallax for hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.3;
            heroContent.style.transform = `translateY(${rate}px)`;
        });
    }
}

// Modern Card Animations
function initializeModernCardAnimations() {
    const cards = document.querySelectorAll('.modern-card, .service-card-3d');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
        });
        
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)';
        });
    });
}

// Video Background Enhancement
function initializeVideoBackground() {
    const video = document.querySelector('.hero-video');
    if (!video) return;
    
    // Ensure video plays on mobile
    video.muted = true;
    video.playsInline = true;
    
    // Add loading state
    video.addEventListener('loadstart', () => {
        video.style.opacity = '0';
    });
    
    video.addEventListener('canplay', () => {
        video.style.opacity = '1';
        video.style.transition = 'opacity 1s ease-in-out';
    });
    
    // Add subtle zoom effect on scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.0002;
        const scale = 1 + rate;
        
        if (scale <= 1.2) { // Limit the zoom
            video.style.transform = `translate(-50%, -50%) scale(${scale})`;
        }
    });
    
    // Pause video when not in viewport to save resources
    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                video.play();
            } else {
                video.pause();
            }
        });
    });
    
    videoObserver.observe(video);
}

// Testimonials Slider
function initializeTestimonialsSlider() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.nav-prev');
    const nextBtn = document.querySelector('.nav-next');
    
    // If nothing to initialize, exit early
    if (slides.length === 0) return;
    
    let currentSlide = 0;
    let autoPlayInterval;

    function showSlide(index) {
        // Hide all slides
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show current slide and activate corresponding dot
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        
        currentSlide = index;
    }

    function nextSlide() {
        const nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    }

    function prevSlide() {
        const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prevIndex);
    }

    function goToSlide(index) {
        showSlide(index);
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 6000);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    // Event listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoPlay();
            startAutoPlay();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoPlay();
            startAutoPlay();
        });
    }

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            stopAutoPlay();
            startAutoPlay();
        });
    });

    // Pause auto-play on hover
    const slider = document.querySelector('.testimonials-slider');
    if (slider) {
        slider.addEventListener('mouseenter', stopAutoPlay);
        slider.addEventListener('mouseleave', startAutoPlay);
    }

    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    if (slider) {
        slider.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        slider.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });
    }

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next slide
                nextSlide();
            } else {
                // Swipe right - previous slide
                prevSlide();
            }
            stopAutoPlay();
            startAutoPlay();
        }
    }

    // Initialize first slide and start auto-play
    showSlide(0);
    startAutoPlay();
}

// Services Constellation Interactions
function initializeServicesConstellation() {
    const planets = document.querySelectorAll('.service-planet');
    const centerLogo = document.querySelector('.center-logo');
    
    planets.forEach(planet => {
        planet.addEventListener('click', function() {
            const service = this.dataset.service;
            
            // Add click animation
            this.style.transform = 'translateX(-50%) scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'translateX(-50%) scale(1.2)';
            }, 150);
            
            // Center logo pulse effect
            if (centerLogo) {
                centerLogo.style.animation = 'none';
                setTimeout(() => {
                    centerLogo.style.animation = 'pulse-center 0.5s ease-out';
                }, 10);
            }
            
            // Navigate to service page
            setTimeout(() => {
                switch(service) {
                    case 'advertising':
                        window.location.href = 'advertising-projects.html';
                        break;
                    case 'web':
                        window.location.href = 'web-projects.html';
                        break;
                    case 'models':
                        window.location.href = 'model-portfolio.html';
                        break;
                    case 'social':
                        window.location.href = 'social-media.html';
                        break;
                    case 'photo':
                        window.location.href = 'photography.html';
                        break;
                    case 'brand':
                        window.location.href = 'brand-activations.html';
                        break;
                }
            }, 300);
        });
        
        // Hover effects
        planet.addEventListener('mouseenter', function() {
            // Slow down orbit animation on hover
            const orbit = this.parentElement;
            orbit.style.animationPlayState = 'paused';
        });
        
        planet.addEventListener('mouseleave', function() {
            // Resume orbit animation
            const orbit = this.parentElement;
            orbit.style.animationPlayState = 'running';
        });
    });
}

// Dropdown Navigation
function initializeDropdownNavigation() {
    const dropdowns = document.querySelectorAll('.nav-dropdown');
    
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        const menu = dropdown.querySelector('.dropdown-menu');
        
        dropdown.addEventListener('mouseenter', () => {
            menu.style.display = 'block';
            setTimeout(() => {
                menu.style.opacity = '1';
                menu.style.visibility = 'visible';
                menu.style.transform = 'translateY(0)';
            }, 10);
        });
        
        dropdown.addEventListener('mouseleave', () => {
            menu.style.opacity = '0';
            menu.style.visibility = 'hidden';
            menu.style.transform = 'translateY(-10px)';
            setTimeout(() => {
                menu.style.display = 'none';
            }, 300);
        });
    });
}



// Event Card Functionality
function initializeEventBanner() {
    const eventCard = document.querySelector('.event-card');
    const collapsedCard = document.getElementById('event-card-collapsed');
    const expandedCard = document.getElementById('event-card-expanded');
    const expandIcon = document.getElementById('expand-icon');
    const closeBtn = document.getElementById('event-card-close');
    
    if (!eventCard || !collapsedCard || !expandedCard) return;
    
    // Toggle between collapsed and expanded states
    collapsedCard.addEventListener('click', () => {
        // Add click animation to collapsed card
        collapsedCard.style.transform = 'translateY(-2px) scale(0.98)';
        collapsedCard.style.transition = 'all 0.1s ease';
        
        // Add ripple effect
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            transition: all 0.6s ease;
            pointer-events: none;
            z-index: 1;
        `;
        collapsedCard.appendChild(ripple);
        
        setTimeout(() => {
            ripple.style.width = '300px';
            ripple.style.height = '300px';
            ripple.style.opacity = '0';
        }, 10);
        
        setTimeout(() => {
            collapsedCard.removeChild(ripple);
            collapsedCard.style.transform = 'translateY(0) scale(1)';
            collapsedCard.style.transition = 'all 0.3s ease';
        }, 100);
        
        // Expand the card with smooth animation
        expandedCard.style.display = 'block';
        
        // Trigger reflow for smooth animation
        expandedCard.offsetHeight;
        
        expandedCard.classList.add('active');
        expandIcon.classList.add('active');
        
        // Add entrance animation for expanded content
        const expandedElements = expandedCard.querySelectorAll('.event-expanded-header, .event-expanded-content');
        expandedElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, 200 + (index * 100));
        });
        
        // Scroll to ensure the expanded card is visible
        expandedCard.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'nearest' 
        });
    });
    
    // Close expanded card
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            // Add click animation to close button
            closeBtn.style.transform = 'scale(0.95)';
            closeBtn.style.transition = 'all 0.1s ease';
            
            // Add ripple effect to close button
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 0;
                height: 0;
                background: rgba(25, 54, 95, 0.3);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                transition: all 0.4s ease;
                pointer-events: none;
                z-index: 1;
            `;
            closeBtn.appendChild(ripple);
            
            setTimeout(() => {
                ripple.style.width = '100px';
                ripple.style.height = '100px';
                ripple.style.opacity = '0';
            }, 10);
            
            setTimeout(() => {
                closeBtn.removeChild(ripple);
                closeBtn.style.transform = 'scale(1)';
                closeBtn.style.transition = 'all 0.3s ease';
            }, 100);
            
            // Animate out expanded content
            const expandedElements = expandedCard.querySelectorAll('.event-expanded-header, .event-expanded-content');
            expandedElements.forEach((el, index) => {
                el.style.transition = 'all 0.3s ease';
                el.style.opacity = '0';
                el.style.transform = 'translateY(-20px)';
            });
            
            // Collapse the card with smooth animation
            setTimeout(() => {
                expandedCard.classList.remove('active');
                expandIcon.classList.remove('active');
            }, 200);
            
            // Hide expanded card after animation
            setTimeout(() => {
                expandedCard.style.display = 'none';
                // Reset expanded content for next time
                expandedElements.forEach(el => {
                    el.style.opacity = '';
                    el.style.transform = '';
                });
            }, 600);
        });
    }
    
    // Close expanded card when clicking outside
    document.addEventListener('click', (e) => {
        if (!eventCard.contains(e.target)) {
            expandedCard.classList.remove('active');
            expandIcon.classList.remove('active');
            
            setTimeout(() => {
                expandedCard.style.display = 'none';
            }, 600);
        }
    });
    
    // Countdown timer
    function updateCountdown() {
        const now = new Date().getTime();
        const eventDate = new Date('2025-03-15T09:00:00').getTime(); // Set your event date here
        const distance = eventDate - now;
        
        if (distance < 0) {
            // Event has passed
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        
        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    }
    
    // Update countdown every minute
    updateCountdown();
    setInterval(updateCountdown, 60000);
    
    // Add hover effects for collapsed card
    collapsedCard.addEventListener('mouseenter', () => {
        collapsedCard.style.transform = 'translateY(-5px) scale(1.02)';
        collapsedCard.style.boxShadow = '0 20px 50px rgba(0, 0, 0, 0.3)';
    });
    
    collapsedCard.addEventListener('mouseleave', () => {
        collapsedCard.style.transform = 'translateY(0) scale(1)';
        collapsedCard.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.2)';
    });
}

// Console welcome message
console.log('%c⚡ Flash Communications', 'color: #F4C430; font-size: 24px; font-weight: bold;');
console.log('%cLightning-fast marketing results for ambitious brands.', 'color: #2C3E50; font-size: 14px;');
console.log('%cWebsite built with modern web technologies.', 'color: #7F8C8D; font-size: 12px;'); 