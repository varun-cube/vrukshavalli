// Vrukshvalli Website - Main JavaScript

// ========== Mobile Menu Toggle ==========
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('button[data-icon="menu"]');
    const nav = document.querySelector('nav');
    let menuOpen = false;

    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', () => {
            menuOpen = !menuOpen;
            if (menuOpen) {
                nav.classList.remove('hidden');
                nav.classList.add('mobile-menu');
            } else {
                nav.classList.add('hidden');
                nav.classList.remove('mobile-menu');
            }
        });

        // Close menu when link is clicked
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuOpen = false;
                nav.classList.add('hidden');
                nav.classList.remove('mobile-menu');
            });
        });
    }
}

// ========== Smooth Scrolling ==========
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ========== Form Submission ==========
function initFormSubmission() {
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = {
                fullName: form.querySelector('input[name="fullName"]').value,
                phone: form.querySelector('input[name="phone"]').value,
                location: form.querySelector('input[name="location"]').value,
                spaceType: form.querySelector('select[name="spaceType"]').value,
            };

            // Validate form
            if (!formData.fullName || !formData.phone || !formData.location || !formData.spaceType) {
                alert('Please fill in all fields');
                return;
            }

            // Show success message
            alert(`Thank you ${formData.fullName}! Your request has been received. Our team will contact you at ${formData.phone} within 24 hours.`);

            // Reset form
            form.reset();

            // Log form data (in production, send to server)
            console.log('Form submitted:', formData);
        });
    }
}

// ========== Button Event Handlers ==========
function initButtonHandlers() {
    document.querySelectorAll('button:not([type="submit"])').forEach(btn => {
        // Book/Schedule buttons scroll to contact form
        if (btn.textContent.includes('Book') || btn.textContent.includes('Schedule')) {
            btn.addEventListener('click', () => {
                const contactForm = document.querySelector('#contact-form');
                if (contactForm) {
                    contactForm.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }

        // WhatsApp buttons open WhatsApp
        if (btn.textContent.includes('WhatsApp')) {
            btn.addEventListener('click', () => {
                const phoneNumber = '919156649867';
                const message = 'Hi Vrukshvalli, I am interested in your botanical solutions';
                const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank');
            });
        }
    });
}

// ========== Header Scroll Effect ==========
function initHeaderScrollEffect() {
    const header = document.querySelector('header');
    if (!header) return;

    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > 100) {
            header.classList.add('shadow-md');
        } else {
            header.classList.remove('shadow-md');
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
}

// ========== Service Cards Click Handler ==========
function initServiceCards() {
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('click', () => {
            const serviceType = card.getAttribute('data-service');
            console.log('Service clicked:', serviceType);
            // Could navigate to detailed service page or show modal
        });
    });
}

// ========== Image Error Handling ==========
function initImageErrorHandling() {
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            this.style.opacity = '0.5';
            this.style.backgroundColor = '#e0e0e0';
            this.alt = 'Image failed to load';
            console.warn('Image failed to load:', this.src);
        });
    });
}

// ========== Testimonials Carousel (Optional Enhancement) ==========
function initTestimonialCarousel() {
    const carousel = document.querySelector('#testimonials-carousel');
    if (!carousel) return;

    // Store original testimonials
    const testimonials = carousel.querySelectorAll('.bg-surface-container, .bg-primary');
    let currentIndex = 0;

    // Optional: Add carousel controls
    // This is a placeholder for future enhancement
    console.log('Testimonials carousel ready with', testimonials.length, 'items');
}

// ========== Scroll to Top Button ==========
function initScrollToTop() {
    // Create scroll to top button
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<span class="material-symbols-outlined">arrow_upward</span>';
    scrollBtn.className = 'fixed bottom-8 right-8 bg-primary text-on-primary p-4 rounded-full shadow-lg opacity-0 transition-opacity duration-300 z-40';
    scrollBtn.style.pointerEvents = 'none';
    document.body.appendChild(scrollBtn);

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

// ========== Analytics & Tracking ==========
function initAnalytics() {
    // Track user interactions
    document.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') {
            console.log('User interaction:', e.target.textContent, e.target.href || e.target.id);
        }
    });
}

// ========== Intersection Observer for Animations ==========
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.6s ease';
        observer.observe(section);
    });
}

// ========== Initialize Everything ==========
document.addEventListener('DOMContentLoaded', () => {
    console.log('Vrukshvalli website loaded');

    initMobileMenu();
    initSmoothScroll();
    initFormSubmission();
    initButtonHandlers();
    initHeaderScrollEffect();
    initServiceCards();
    initImageErrorHandling();
    initTestimonialCarousel();
    initScrollToTop();
    initAnalytics();
    initScrollAnimations();
});

// ========== Utility Functions ==========

// Validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Format phone number
function formatPhoneNumber(phone) {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length !== 10) return null;
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
}

// Debounce function for scroll events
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

// Log page views
window.addEventListener('load', () => {
    console.log('Page fully loaded at', new Date().toLocaleTimeString());
    console.log('User Agent:', navigator.userAgent);
});
