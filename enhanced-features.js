// Enhanced Features for Vrukshvalli Website

// ========== Enhanced Contact Form with Validation ==========
class ContactForm {
    constructor() {
        this.form = document.querySelector('form');
        this.submitBtn = this.form?.querySelector('button[type="submit"]');
        this.init();
    }

    init() {
        if (!this.form) return;
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.addRealTimeValidation();
    }

    addRealTimeValidation() {
        const inputs = this.form.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('change', () => this.validateField(input));
        });
    }

    validateField(field) {
        const value = field.value.trim();
        const name = field.name;
        let isValid = true;
        let errorMsg = '';

        if (!value) {
            isValid = false;
            errorMsg = 'This field is required';
        } else if (name === 'phone') {
            isValid = /^[\d\s\-\+]{10,}$/.test(value);
            errorMsg = isValid ? '' : 'Please enter a valid phone number';
        } else if (name === 'fullName') {
            isValid = value.length >= 3;
            errorMsg = isValid ? '' : 'Name must be at least 3 characters';
        } else if (name === 'location') {
            isValid = value.length >= 3;
            errorMsg = isValid ? '' : 'Location must be at least 3 characters';
        }

        this.showFieldError(field, isValid, errorMsg);
        return isValid;
    }

    showFieldError(field, isValid, errorMsg) {
        const parent = field.closest('.space-y-2');
        let errorElement = parent?.querySelector('.error-message');

        if (!isValid && !errorElement) {
            errorElement = document.createElement('p');
            errorElement.className = 'error-message text-error text-xs mt-1';
            parent.appendChild(errorElement);
        }

        if (errorElement) {
            errorElement.textContent = errorMsg;
            errorElement.style.display = isValid ? 'none' : 'block';
        }

        field.style.borderColor = isValid ? 'inherit' : '#ba1a1a';
    }

    handleSubmit(e) {
        e.preventDefault();

        const inputs = this.form.querySelectorAll('input, select');
        let isFormValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            this.submitForm();
        }
    }

    submitForm() {
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);

        // Show loading state
        const originalText = this.submitBtn.textContent;
        this.submitBtn.textContent = 'Sending...';
        this.submitBtn.disabled = true;

        // Simulate submission (replace with actual API call)
        setTimeout(() => {
            this.showSuccessMessage(data);
            this.form.reset();
            this.submitBtn.textContent = originalText;
            this.submitBtn.disabled = false;
        }, 1500);
    }

    showSuccessMessage(data) {
        const successDiv = document.createElement('div');
        successDiv.className = 'bg-primary text-on-primary p-4 rounded-lg mb-6 animate-pulse';
        successDiv.innerHTML = `
            <div class="flex items-center gap-3">
                <span class="material-symbols-outlined">check_circle</span>
                <p>Thank you <strong>${data.fullName}</strong>! Your free site visit request has been received. We'll contact you at <strong>${data.phone}</strong> within 24 hours.</p>
            </div>
        `;

        this.form.parentElement.insertBefore(successDiv, this.form);

        // Remove success message after 5 seconds
        setTimeout(() => {
            successDiv.style.opacity = '0';
            successDiv.style.transition = 'opacity 0.3s ease';
            setTimeout(() => successDiv.remove(), 300);
        }, 5000);
    }
}

// ========== Gallery Lightbox Modal ==========
class GalleryLightbox {
    constructor() {
        this.images = document.querySelectorAll('[id="portfolio"] img');
        this.currentIndex = 0;
        this.init();
    }

    init() {
        this.images.forEach((img, index) => {
            img.style.cursor = 'pointer';
            img.addEventListener('click', () => this.openLightbox(index));
        });
    }

    openLightbox(index) {
        this.currentIndex = index;
        const modal = this.createModal();
        document.body.appendChild(modal);

        // Add keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    createModal() {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4';
        modal.innerHTML = `
            <div class="relative max-w-4xl w-full">
                <button class="close-lightbox absolute -top-12 right-0 text-white hover:text-gray-300 transition">
                    <span class="material-symbols-outlined text-4xl">close</span>
                </button>
                <img src="${this.images[this.currentIndex].src}" alt="${this.images[this.currentIndex].alt}" class="w-full rounded-lg">
                <button class="prev-slide absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full p-3 transition">
                    <span class="material-symbols-outlined">chevron_left</span>
                </button>
                <button class="next-slide absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full p-3 transition">
                    <span class="material-symbols-outlined">chevron_right</span>
                </button>
                <p class="text-white text-center mt-4">${this.currentIndex + 1} of ${this.images.length}</p>
            </div>
        `;

        modal.querySelector('.close-lightbox').addEventListener('click', () => modal.remove());
        modal.querySelector('.prev-slide').addEventListener('click', () => this.prevSlide(modal));
        modal.querySelector('.next-slide').addEventListener('click', () => this.nextSlide(modal));

        return modal;
    }

    nextSlide(modal) {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.updateModal(modal);
    }

    prevSlide(modal) {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.updateModal(modal);
    }

    updateModal(modal) {
        const img = modal.querySelector('img');
        img.src = this.images[this.currentIndex].src;
        img.alt = this.images[this.currentIndex].alt;
        modal.querySelector('p').textContent = `${this.currentIndex + 1} of ${this.images.length}`;
    }

    handleKeyboard(e) {
        if (e.key === 'Escape') {
            const modal = document.querySelector('[class*="inset-0"]');
            if (modal) modal.remove();
        }
    }
}

// ========== Service Card Details Modal ==========
class ServiceDetails {
    constructor() {
        this.services = {
            'indoor-plants': {
                title: 'Indoor Plants for Offices & Clinics',
                description: 'Our curated selection of indoor plants is specifically chosen for their air-purifying properties and low-maintenance requirements.',
                benefits: [
                    'Removes VOCs and toxins from the air',
                    'Improves focus and productivity',
                    'Low-light tolerant varieties',
                    'Perfect for workspaces without natural light'
                ],
                plants: ['Snake Plant', 'Pothos', 'Peace Lily', 'Spider Plant', 'Rubber Plant'],
                pricing: 'Starting from ₹5,000 per month'
            },
            'outdoor-landscaping': {
                title: 'Outdoor Landscaping',
                description: 'Transform your residential societies and corporate campuses into lush green spaces.',
                benefits: [
                    'Increased property value',
                    'Enhanced curb appeal',
                    'Improved air quality',
                    'Community wellness improvement'
                ],
                plants: ['Coconut Palms', 'Bougainvillea', 'Ornamental Grasses', 'Flowering Shrubs'],
                pricing: 'Custom quotes based on space'
            },
            'customized-setup': {
                title: 'Customized Plant Setup',
                description: 'Bespoke plant arrangements designed specifically for your space\'s architecture and aesthetics.',
                benefits: [
                    'Personalized design consultation',
                    'Custom planter selection',
                    'Space optimization',
                    'Brand alignment'
                ],
                plants: ['Vertical gardens', 'Living walls', 'Green screens', 'Modular planters'],
                pricing: 'Custom quotes'
            },
            'maintenance-free': {
                title: 'Maintenance Plans',
                description: 'Our expert horticulturists handle all the care, so you can enjoy healthy plants without any effort.',
                benefits: [
                    'Weekly maintenance visits',
                    'Pest management',
                    'Fertilization & pruning',
                    '24/7 emergency support'
                ],
                plants: ['All varieties supported'],
                pricing: 'Starting from ₹2,000 per month'
            }
        };

        this.init();
    }

    init() {
        document.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('click', () => {
                const service = card.getAttribute('data-service');
                this.openModal(service);
            });
        });
    }

    openModal(serviceKey) {
        const service = this.services[serviceKey];
        if (!service) return;

        const modal = this.createModal(service);
        document.body.appendChild(modal);

        modal.querySelector('.close-modal').addEventListener('click', () => modal.remove());
        window.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    createModal(service) {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4';
        modal.innerHTML = `
            <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8">
                <button class="close-modal absolute top-6 right-6 text-gray-500 hover:text-gray-700">
                    <span class="material-symbols-outlined text-2xl">close</span>
                </button>

                <h2 class="font-headline text-3xl text-primary mb-4">${service.title}</h2>
                <p class="text-gray-600 mb-6">${service.description}</p>

                <h3 class="font-bold text-lg mb-3 text-primary">Key Benefits</h3>
                <ul class="space-y-2 mb-6">
                    ${service.benefits.map(benefit => `
                        <li class="flex items-start gap-3">
                            <span class="material-symbols-outlined text-primary mt-1">check_circle</span>
                            <span>${benefit}</span>
                        </li>
                    `).join('')}
                </ul>

                <h3 class="font-bold text-lg mb-3 text-primary">Featured Plants/Solutions</h3>
                <div class="flex flex-wrap gap-2 mb-6">
                    ${service.plants.map(plant => `
                        <span class="bg-primary-fixed text-primary px-3 py-1 rounded-full text-sm">${plant}</span>
                    `).join('')}
                </div>

                <p class="text-lg font-bold text-primary mb-6">${service.pricing}</p>

                <button class="w-full bg-primary text-white py-3 rounded-lg font-bold hover:shadow-lg transition">
                    Schedule Consultation
                </button>
            </div>
        `;

        modal.style.position = 'fixed';
        return modal;
    }
}

// ========== Initialize Enhanced Features ==========
document.addEventListener('DOMContentLoaded', () => {
    new ContactForm();
    new GalleryLightbox();
    new ServiceDetails();

    console.log('Enhanced features loaded');
});
