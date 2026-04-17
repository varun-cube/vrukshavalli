// Advanced Features for Vrukshvalli Website

// ========== Testimonials Carousel ==========
class TestimonialsCarousel {
    constructor() {
        this.carousel = document.querySelector('#testimonials-carousel');
        this.testimonials = Array.from(this.carousel?.querySelectorAll('.bg-surface-container, .bg-primary') || []);
        this.currentIndex = 0;
        this.autoPlayInterval = null;
        this.init();
    }

    init() {
        if (this.testimonials.length < 2) return;

        // Create carousel controls
        this.createControls();
        this.startAutoPlay();

        // Pause on hover
        this.carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.carousel.addEventListener('mouseleave', () => this.startAutoPlay());
    }

    createControls() {
        const controlsDiv = document.createElement('div');
        controlsDiv.className = 'flex justify-center gap-3 mt-8';

        // Create dots
        this.testimonials.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = `w-3 h-3 rounded-full transition-all ${
                index === 0 ? 'bg-primary w-8' : 'bg-outline-variant'
            }`;
            dot.addEventListener('click', () => this.goToSlide(index));
            controlsDiv.appendChild(dot);
        });

        // Create navigation buttons
        const prevBtn = document.createElement('button');
        prevBtn.innerHTML = '<span class="material-symbols-outlined">chevron_left</span>';
        prevBtn.className = 'absolute left-0 top-1/2 -translate-y-1/2 -translate-x-8 text-primary hover:scale-110 transition';
        prevBtn.addEventListener('click', () => this.prevSlide());

        const nextBtn = document.createElement('button');
        nextBtn.innerHTML = '<span class="material-symbols-outlined">chevron_right</span>';
        nextBtn.className = 'absolute right-0 top-1/2 -translate-y-1/2 translate-x-8 text-primary hover:scale-110 transition';
        nextBtn.addEventListener('click', () => this.nextSlide());

        const container = this.carousel.parentElement;
        container.style.position = 'relative';
        container.appendChild(controlsDiv);
        container.appendChild(prevBtn);
        container.appendChild(nextBtn);

        this.dotsContainer = controlsDiv;
    }

    goToSlide(index) {
        this.currentIndex = index;
        this.updateCarousel();
    }

    nextSlide() {
        this.currentIndex = (this.currentIndex + 1) % this.testimonials.length;
        this.updateCarousel();
    }

    prevSlide() {
        this.currentIndex = (this.currentIndex - 1 + this.testimonials.length) % this.testimonials.length;
        this.updateCarousel();
    }

    updateCarousel() {
        // Mobile: show 1, tablet: show 1-2, desktop: show 3
        const itemsToShow = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;

        // Hide all
        this.testimonials.forEach(t => {
            t.style.opacity = '0';
            t.style.position = 'absolute';
            t.style.visibility = 'hidden';
        });

        // Show current and next items
        for (let i = 0; i < itemsToShow && (this.currentIndex + i) < this.testimonials.length; i++) {
            const testimonial = this.testimonials[(this.currentIndex + i) % this.testimonials.length];
            testimonial.style.opacity = '1';
            testimonial.style.position = 'relative';
            testimonial.style.visibility = 'visible';
            testimonial.style.transition = 'all 0.5s ease';
        }

        // Update dots
        if (this.dotsContainer) {
            const dots = this.dotsContainer.querySelectorAll('button');
            dots.forEach((dot, idx) => {
                if (idx === this.currentIndex) {
                    dot.classList.add('w-8');
                    dot.classList.remove('w-3');
                    dot.classList.add('bg-primary');
                    dot.classList.remove('bg-outline-variant');
                } else {
                    dot.classList.remove('w-8');
                    dot.classList.add('w-3');
                    dot.classList.remove('bg-primary');
                    dot.classList.add('bg-outline-variant');
                }
            });
        }
    }

    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 5000);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
    }
}

// ========== Advanced Booking System ==========
class BookingSystem {
    constructor() {
        this.bookingData = {
            appointments: [],
            availableSlots: this.generateSlots()
        };
        this.init();
    }

    init() {
        // Add booking functionality to booking buttons
        document.querySelectorAll('button').forEach(btn => {
            if (btn.textContent.includes('Schedule') || btn.textContent.includes('Appointment')) {
                btn.addEventListener('click', () => this.openBookingModal());
            }
        });
    }

    generateSlots() {
        const slots = [];
        const startHour = 10;
        const endHour = 18;

        for (let hour = startHour; hour < endHour; hour++) {
            for (let minute = 0; minute < 60; minute += 30) {
                slots.push(`${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`);
            }
        }
        return slots;
    }

    openBookingModal() {
        const modal = this.createBookingModal();
        document.body.appendChild(modal);

        const form = modal.querySelector('form');
        form.addEventListener('submit', (e) => this.handleBookingSubmit(e, modal));

        // Close button
        modal.querySelector('.close-booking').addEventListener('click', () => modal.remove());

        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

        // Close on Escape key
        const closeOnEscape = (e) => {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', closeOnEscape);
            }
        };
        document.addEventListener('keydown', closeOnEscape);
    }

    createBookingModal() {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4';
        modal.innerHTML = `
            <div class="bg-white rounded-2xl max-w-2xl w-full p-8 relative">
                <button class="close-booking absolute top-6 right-6 text-gray-500 hover:text-gray-700 transition cursor-pointer" title="Close">
                    <span class="material-symbols-outlined text-2xl">close</span>
                </button>

                <h2 class="font-headline text-3xl text-primary mb-6">Book Your Free Site Visit</h2>

                <form class="space-y-6">
                    <div class="grid md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-sm font-bold mb-2">Full Name</label>
                            <input type="text" name="booking_name" class="w-full border-2 border-outline-variant rounded-lg p-3 focus:border-primary focus:outline-none" required>
                        </div>
                        <div>
                            <label class="block text-sm font-bold mb-2">Phone Number</label>
                            <input type="tel" name="booking_phone" class="w-full border-2 border-outline-variant rounded-lg p-3 focus:border-primary focus:outline-none" required>
                        </div>
                    </div>

                    <div>
                        <label class="block text-sm font-bold mb-2">Email Address</label>
                        <input type="email" name="booking_email" class="w-full border-2 border-outline-variant rounded-lg p-3 focus:border-primary focus:outline-none" required>
                    </div>

                    <div>
                        <label class="block text-sm font-bold mb-2">Preferred Date</label>
                        <input type="date" name="booking_date" class="w-full border-2 border-outline-variant rounded-lg p-3 focus:border-primary focus:outline-none" min="${new Date().toISOString().split('T')[0]}" required>
                    </div>

                    <div>
                        <label class="block text-sm font-bold mb-2">Preferred Time</label>
                        <select name="booking_time" class="w-full border-2 border-outline-variant rounded-lg p-3 focus:border-primary focus:outline-none" required>
                            <option value="">Select a time slot</option>
                            ${this.bookingData.availableSlots.map(slot => `<option value="${slot}">${slot}</option>`).join('')}
                        </select>
                    </div>

                    <div>
                        <label class="block text-sm font-bold mb-2">Space Type</label>
                        <select name="booking_space" class="w-full border-2 border-outline-variant rounded-lg p-3 focus:border-primary focus:outline-none" required>
                            <option value="">Select space type</option>
                            <option value="clinic">Private Clinic</option>
                            <option value="corporate">Corporate Office</option>
                            <option value="residential">Residential Society</option>
                            <option value="home">Individual Home</option>
                        </select>
                    </div>

                    <div>
                        <label class="block text-sm font-bold mb-2">Any Special Requirements?</label>
                        <textarea name="booking_notes" class="w-full border-2 border-outline-variant rounded-lg p-3 focus:border-primary focus:outline-none" rows="3" placeholder="Tell us about your space..."></textarea>
                    </div>

                    <button type="submit" class="w-full bg-primary text-white py-3 rounded-lg font-bold hover:shadow-lg transition">
                        Confirm Booking
                    </button>
                </form>
            </div>
        `;

        return modal;
    }

    handleBookingSubmit(e, modal) {
        e.preventDefault();

        const formData = new FormData(e.target);
        const booking = Object.fromEntries(formData);

        // Add to bookings
        this.bookingData.appointments.push({
            ...booking,
            id: Date.now(),
            status: 'pending'
        });

        // Show confirmation
        alert(`Your appointment has been booked for ${booking.booking_date} at ${booking.booking_time}. We'll confirm via phone/email shortly.`);

        // Log for backend integration
        console.log('New booking:', booking);

        modal.remove();
    }
}

// ========== Live Chat Widget ==========
class LiveChatWidget {
    constructor() {
        this.init();
    }

    init() {
        this.createChatWidget();
    }

    createChatWidget() {
        const widget = document.createElement('div');
        widget.id = 'chat-widget';
        widget.className = 'fixed bottom-8 right-8 z-40';
        widget.innerHTML = `
            <button id="chat-toggle" class="bg-primary text-white rounded-full p-4 shadow-lg hover:shadow-xl transition flex items-center justify-center w-16 h-16">
                <span class="material-symbols-outlined text-2xl">chat</span>
            </button>
            <div id="chat-window" class="hidden absolute bottom-20 right-0 w-80 bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-96">
                <div class="bg-primary text-white p-4">
                    <p class="font-bold">Vrukshvalli Chat Support</p>
                    <p class="text-xs text-on-primary-container">We typically reply in minutes</p>
                </div>
                <div id="chat-messages" class="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                    <div class="bg-white rounded-lg p-3 w-3/4">
                        <p class="text-sm">Hi! 👋 How can we help with your botanical needs today?</p>
                    </div>
                </div>
                <div class="p-4 border-t">
                    <form id="chat-form" class="flex gap-2">
                        <input type="text" id="chat-input" placeholder="Type a message..." class="flex-1 border rounded-lg px-3 py-2 text-sm" required>
                        <button type="submit" class="bg-primary text-white rounded-lg px-4 py-2">
                            <span class="material-symbols-outlined text-lg">send</span>
                        </button>
                    </form>
                </div>
            </div>
        `;

        document.body.appendChild(widget);

        // Toggle chat window
        const toggleBtn = widget.querySelector('#chat-toggle');
        const chatWindow = widget.querySelector('#chat-window');

        toggleBtn.addEventListener('click', () => {
            chatWindow.classList.toggle('hidden');
            if (!chatWindow.classList.contains('hidden')) {
                widget.querySelector('#chat-input')?.focus();
            }
        });

        // Handle chat messages
        const form = widget.querySelector('#chat-form');
        form.addEventListener('submit', (e) => this.handleChatMessage(e, widget));
    }

    handleChatMessage(e, widget) {
        e.preventDefault();

        const input = widget.querySelector('#chat-input');
        const message = input.value.trim();

        if (!message) return;

        const messagesDiv = widget.querySelector('#chat-messages');

        // Add user message
        const userMsg = document.createElement('div');
        userMsg.className = 'bg-primary text-white rounded-lg p-3 w-fit ml-auto';
        userMsg.innerHTML = `<p class="text-sm">${message}</p>`;
        messagesDiv.appendChild(userMsg);

        input.value = '';

        // Simulate bot response
        setTimeout(() => {
            const botMsg = document.createElement('div');
            botMsg.className = 'bg-white rounded-lg p-3 w-3/4';
            botMsg.innerHTML = `<p class="text-sm">Thanks for reaching out! Our team will get back to you shortly. 🌿</p>`;
            messagesDiv.appendChild(botMsg);
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
        }, 500);

        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }
}

// ========== Newsletter Signup ==========
class NewsletterSignup {
    constructor() {
        this.init();
    }

    init() {
        // Add newsletter signup form to footer
        this.addNewsletterForm();
    }

    addNewsletterForm() {
        const footer = document.querySelector('footer');
        if (!footer) return;

        // Create signup section before footer
        const section = document.createElement('section');
        section.className = 'bg-primary-container py-12 px-8';
        section.innerHTML = `
            <div class="max-w-7xl mx-auto text-center">
                <h3 class="font-headline text-3xl text-on-primary mb-4">Stay Updated with Plant Care Tips</h3>
                <p class="text-on-primary-container mb-6 max-w-2xl mx-auto">Subscribe to our newsletter for expert botanical advice, seasonal tips, and exclusive offers.</p>
                <form id="newsletter-form" class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                    <input type="email" name="newsletter_email" placeholder="Enter your email" class="flex-1 px-4 py-3 rounded-lg outline-none" required>
                    <button type="submit" class="bg-primary text-on-primary px-8 py-3 rounded-lg font-bold hover:shadow-lg transition">
                        Subscribe
                    </button>
                </form>
            </div>
        `;

        footer.parentElement.insertBefore(section, footer);

        // Handle subscription
        const form = section.querySelector('#newsletter-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = form.querySelector('input[name="newsletter_email"]').value;
            alert(`Thank you for subscribing with ${email}!`);
            form.reset();
            console.log('Newsletter signup:', email);
        });
    }
}

// ========== Performance Monitoring ==========
class PerformanceMonitor {
    constructor() {
        this.metrics = {};
        this.init();
    }

    init() {
        // Measure Core Web Vitals
        this.measurePageLoadTime();
        this.measureInteractionTiming();
    }

    measurePageLoadTime() {
        window.addEventListener('load', () => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            const connectTime = perfData.responseEnd - perfData.requestStart;
            const renderTime = perfData.domComplete - perfData.domLoading;

            this.metrics = {
                pageLoad: pageLoadTime,
                serverConnect: connectTime,
                domRender: renderTime
            };

            console.log('Performance Metrics:', this.metrics);
        });
    }

    measureInteractionTiming() {
        document.addEventListener('click', (e) => {
            const startTime = performance.now();
            setTimeout(() => {
                const duration = performance.now() - startTime;
                console.log(`Interaction duration: ${duration.toFixed(2)}ms`);
            }, 0);
        });
    }
}

// ========== Initialize Advanced Features ==========
document.addEventListener('DOMContentLoaded', () => {
    new TestimonialsCarousel();
    new BookingSystem();
    new LiveChatWidget();
    new NewsletterSignup();
    new PerformanceMonitor();

    console.log('Advanced features loaded');
});
