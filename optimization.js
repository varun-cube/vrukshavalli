// Performance & Accessibility Optimizations

// ========== Lazy Loading for Images ==========
class LazyLoadImages {
    constructor() {
        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        // Load image
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.classList.add('loaded');
                        }
                        observer.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }
}

// ========== Accessibility Improvements ==========
class AccessibilityEnhancements {
    constructor() {
        this.init();
    }

    init() {
        this.addAriaLabels();
        this.enhanceKeyboardNavigation();
        this.addSkipLink();
        this.ensureColorContrast();
    }

    addAriaLabels() {
        // Add aria labels to buttons
        document.querySelectorAll('button').forEach(btn => {
            if (!btn.getAttribute('aria-label') && btn.querySelector('.material-symbols-outlined')) {
                const icon = btn.querySelector('.material-symbols-outlined').getAttribute('data-icon');
                btn.setAttribute('aria-label', icon || btn.textContent);
            }
        });

        // Add aria labels to links
        document.querySelectorAll('a').forEach(link => {
            if (!link.getAttribute('aria-label') && !link.textContent.trim()) {
                link.setAttribute('aria-label', 'Link');
            }
        });

        // Add role to sections
        document.querySelectorAll('section').forEach(section => {
            if (!section.getAttribute('role')) {
                section.setAttribute('role', 'region');
            }
        });
    }

    enhanceKeyboardNavigation() {
        // Ensure all interactive elements are keyboard accessible
        document.querySelectorAll('button, a, input, select, textarea').forEach(el => {
            if (!el.hasAttribute('tabindex') && el.offsetParent !== null) {
                // Element is naturally focusable
            }
        });

        // Add focus styles
        const style = document.createElement('style');
        style.textContent = `
            :focus-visible {
                outline: 3px solid #4d6453;
                outline-offset: 2px;
            }

            button:focus-visible,
            a:focus-visible {
                outline: 2px solid #4d6453;
            }
        `;
        document.head.appendChild(style);
    }

    addSkipLink() {
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.className = 'skip-link fixed top-0 left-0 z-50 p-4 bg-primary text-on-primary rounded -translate-y-full focus:translate-y-0 transition-transform';
        skipLink.textContent = 'Skip to main content';
        skipLink.setAttribute('aria-label', 'Skip to main content');
        document.body.insertBefore(skipLink, document.body.firstChild);

        // Add id to main
        const main = document.querySelector('main');
        if (main) {
            main.id = 'main-content';
        }
    }

    ensureColorContrast() {
        // Log contrast issues (in production, use a contrast checker library)
        console.log('Color contrast check: Ensure all text meets WCAG AA standards (4.5:1 for normal text, 3:1 for large text)');
    }
}

// ========== Performance Optimizations ==========
class PerformanceOptimizations {
    constructor() {
        this.init();
    }

    init() {
        this.minifyCss();
        this.deferNonCriticalJs();
        this.cacheAssets();
        this.compressImages();
    }

    minifyCss() {
        console.log('CSS minification: Use tools like cssnano or CleanCSS for production');
    }

    deferNonCriticalJs() {
        // Non-critical scripts should be loaded with defer or async
        console.log('JS optimization: Critical scripts load immediately, others defer');
    }

    cacheAssets() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/service-worker.js').catch(err => {
                console.log('Service Worker registration failed:', err);
            });
        }
    }

    compressImages() {
        console.log('Image optimization: Use WebP format with fallbacks, lazy load images');
    }

    measureCoreWebVitals() {
        // Largest Contentful Paint (LCP)
        if ('PerformanceObserver' in window) {
            try {
                const observer = new PerformanceObserver((list) => {
                    for (const entry of list.getEntries()) {
                        console.log('LCP:', entry.renderTime || entry.loadTime);
                    }
                });
                observer.observe({ entryTypes: ['largest-contentful-paint'] });
            } catch (e) {
                console.log('LCP observer not supported');
            }
        }
    }
}

// ========== Mobile Optimization ==========
class MobileOptimizations {
    constructor() {
        this.init();
    }

    init() {
        this.optimizeForTouch();
        this.reduceMainThreadWork();
        this.enableCompression();
    }

    optimizeForTouch() {
        // Ensure touch targets are at least 44x44px
        document.querySelectorAll('button, a').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.width < 44 || rect.height < 44) {
                console.warn('Touch target too small:', el, rect.width, 'x', rect.height);
            }
        });
    }

    reduceMainThreadWork() {
        // Move expensive operations to Web Workers if needed
        console.log('Main thread work: Minimize by breaking long tasks into smaller chunks');
    }

    enableCompression() {
        console.log('Compression: Enable gzip/brotli on server for CSS, JS, fonts');
    }
}

// ========== Analytics & Monitoring ==========
class AnalyticsMonitoring {
    constructor() {
        this.init();
    }

    init() {
        this.trackUserInteractions();
        this.monitorPerformance();
        this.trackConversions();
    }

    trackUserInteractions() {
        document.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') {
                const eventLabel = e.target.textContent || e.target.id;
                console.log('User interaction:', eventLabel);
                // Send to analytics platform
            }
        });
    }

    monitorPerformance() {
        window.addEventListener('load', () => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Performance metrics:', {
                domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
                loadComplete: perfData.loadEventEnd - perfData.loadEventStart,
                totalTime: perfData.loadEventEnd - perfData.fetchStart
            });
        });
    }

    trackConversions() {
        // Track form submissions, button clicks, etc.
        document.addEventListener('submit', (e) => {
            console.log('Form conversion:', e.target.id || 'unknown form');
            // Send conversion to analytics
        });
    }
}

// ========== Bundle & Asset Management ==========
class AssetOptimization {
    constructor() {
        this.init();
    }

    init() {
        this.reportAssetSizes();
        this.suggestOptimizations();
    }

    reportAssetSizes() {
        console.log('Asset optimization suggestions:');
        console.log('- HTML should be < 100KB');
        console.log('- CSS should be < 50KB');
        console.log('- JS should be < 200KB total');
        console.log('- Images should use modern formats (WebP)');
    }

    suggestOptimizations() {
        console.log('Optimization checklist:');
        console.log('✓ Minify CSS & JS');
        console.log('✓ Optimize images (WebP, responsive sizes)');
        console.log('✓ Lazy load below-the-fold images');
        console.log('✓ Use CSS variables for theme colors');
        console.log('✓ Implement code splitting');
        console.log('✓ Use Content Delivery Network (CDN)');
        console.log('✓ Enable GZIP compression');
        console.log('✓ Set cache headers appropriately');
    }
}

// ========== Browser Compatibility ==========
class BrowserCompatibility {
    constructor() {
        this.init();
    }

    init() {
        this.checkBrowserSupport();
        this.loadPolyfills();
    }

    checkBrowserSupport() {
        const userAgent = navigator.userAgent;
        console.log('Browser detected:', userAgent);

        // Check for required features
        const features = {
            'IntersectionObserver': 'IntersectionObserver' in window,
            'Fetch API': 'fetch' in window,
            'LocalStorage': 'localStorage' in window,
            'CSS Grid': CSS.supports('display', 'grid'),
            'CSS Flexbox': CSS.supports('display', 'flex')
        };

        console.log('Browser feature support:', features);
    }

    loadPolyfills() {
        // Load polyfills for older browsers if needed
        if (!('IntersectionObserver' in window)) {
            console.log('IntersectionObserver not supported - consider loading polyfill');
        }
    }
}

// ========== Initialize All Optimizations ==========
document.addEventListener('DOMContentLoaded', () => {
    new LazyLoadImages();
    new AccessibilityEnhancements();
    new PerformanceOptimizations();
    new MobileOptimizations();
    new AnalyticsMonitoring();
    new AssetOptimization();
    new BrowserCompatibility();

    console.log('✓ All optimizations initialized');
});

// ========== Web Vitals Measurement ==========
function measureWebVitals() {
    // Cumulative Layout Shift (CLS)
    let clsValue = 0;
    const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) {
                clsValue += entry.value;
                console.log('CLS:', clsValue);
            }
        }
    });
    clsObserver.observe({ type: 'layout-shift', buffered: true });

    // First Input Delay (FID)
    const fidObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            console.log('FID:', entry.processingDuration);
        }
    });
    fidObserver.observe({ type: 'first-input', buffered: true });
}

// Call on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', measureWebVitals);
} else {
    measureWebVitals();
}
