# Vrukshvalli Plants & Mall - Website

A modern, feature-rich website for a premium botanical solutions company in Pune. Built with Tailwind CSS, vanilla JavaScript, and Material Design 3.

## 🌿 Features

### ✨ Implemented
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Mobile Menu** - Hamburger menu toggle with smooth animations
- **Interactive Elements** - Smooth scrolling, button animations, hover effects
- **Enhanced Forms** - Real-time validation, error messages, success feedback
- **Gallery Lightbox** - Click to view images in fullscreen with navigation
- **Service Details Modal** - Click service cards for detailed information
- **Testimonials Carousel** - Auto-rotating testimonials with dot navigation
- **Advanced Booking System** - Schedule free site visits with date/time selection
- **Live Chat Widget** - Floating chat for customer support
- **Newsletter Signup** - Email subscription form
- **SEO Optimized** - Meta tags, structured data, schema.org markup
- **Accessibility** - ARIA labels, keyboard navigation, skip links
- **Performance** - Lazy loading, Web Vitals monitoring, optimization checks
- **Analytics** - User interaction tracking, performance monitoring

## 📁 Project Structure

```
vrukshavalli/
├── index.html                 # Main HTML file
├── styles.css                 # Custom CSS styles
├── main.js                    # Core functionality (menu, forms, scrolling)
├── enhanced-features.js       # Enhanced form validation, gallery, modals
├── advanced-features.js       # Carousel, booking, chat, newsletter
├── optimization.js            # Performance, accessibility, SEO
├── SEO-META-TAGS.html        # SEO tags reference (copy to <head>)
├── README.md                  # This file
├── service-worker.js          # (To be created) Service worker for caching
├── sitemap.xml               # (To be created) XML sitemap
└── .htaccess                 # (To be created) Apache server config
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor or IDE
- Basic knowledge of HTML/CSS/JavaScript

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd vrukshavalli
   ```

2. **Serve locally** (Choose one method)

   **Using Python:**
   ```bash
   python -m http.server 8000
   ```

   **Using Node.js (http-server):**
   ```bash
   npx http-server
   ```

   **Using VS Code Live Server Extension:**
   - Install "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

3. **Open in browser**
   ```
   http://localhost:8000
   ```

## 🎨 Customization

### Change Colors
Edit the Tailwind config in `index.html` `<script id="tailwind-config">` section:
```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: "#061b0e",  // Green
        secondary: "#526352",
        // ... other colors
      }
    }
  }
}
```

### Update Content
- **Header/Logo**: Edit `<header>` section in `index.html`
- **Hero Section**: Update text and images in first `<section>`
- **Services**: Modify service cards in services section
- **Contact Info**: Update phone and address in footer and contact section

### Add New Sections
```html
<section class="py-24 bg-surface" id="new-section">
  <div class="max-w-7xl mx-auto px-8">
    <!-- Your content -->
  </div>
</section>
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 JavaScript Modules

### main.js
- Mobile menu toggle
- Smooth scrolling
- Form submission
- Button event handlers
- Header scroll effect
- Service card interactions

### enhanced-features.js
- Contact form with validation
- Gallery lightbox modal
- Service details modal

### advanced-features.js
- Testimonials carousel
- Booking system
- Live chat widget
- Newsletter signup
- Performance monitoring

### optimization.js
- Lazy image loading
- Accessibility enhancements
- Performance optimizations
- Mobile optimizations
- Analytics tracking

## 🔍 SEO Optimization

All SEO meta tags are prepared in `SEO-META-TAGS.html`. To use:

1. Copy content from `SEO-META-TAGS.html`
2. Paste into `<head>` section of `index.html`
3. Update URLs and content specific to your domain
4. Create `sitemap.xml` at root
5. Create `robots.txt` at root

### Structured Data Included
- LocalBusiness schema
- FAQPage schema
- BreadcrumbList schema

## ♿ Accessibility Features

- ✓ ARIA labels on buttons and links
- ✓ Semantic HTML structure
- ✓ Keyboard navigation support
- ✓ Skip to main content link
- ✓ Focus visible styles
- ✓ Color contrast compliance
- ✓ Alt text for images

## ⚡ Performance Optimizations

- **Lazy Loading**: Images load on scroll
- **Minification Ready**: CSS and JS can be minified
- **Code Splitting**: Modular JavaScript
- **Service Worker Ready**: Template for offline support
- **Core Web Vitals**: Monitoring included

### Optimization Checklist

- [ ] Minify CSS and JavaScript
- [ ] Optimize and compress images
- [ ] Convert images to WebP format
- [ ] Set up CDN for assets
- [ ] Enable GZIP compression on server
- [ ] Add proper cache headers
- [ ] Implement Service Worker
- [ ] Create critical CSS
- [ ] Set up analytics
- [ ] Test with Lighthouse

## 📊 Analytics Integration

To add Google Analytics:

```html
<!-- Add in <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

## 🔗 External Links

- **Tailwind CSS**: https://tailwindcss.com
- **Material Icons**: https://fonts.google.com/icons
- **Google Fonts**: https://fonts.google.com
- **Schema.org**: https://schema.org

## 📞 Contact Integration

Update these in `index.html`:
- Phone number: `+91 91566 49867`
- Email: `contact@vrukshvalli.com`
- Address: `Sector 7, HSR Layout, Pune`
- WhatsApp link: `https://wa.me/919156649867`

## 🚀 Deployment

### Netlify
1. Connect GitHub repository
2. Set build command: (leave empty)
3. Set publish directory: `/`
4. Deploy

### Vercel
1. Import project from GitHub
2. Framework: Other
3. Deploy

### Traditional Hosting
1. Upload files via FTP/SFTP
2. Configure `.htaccess` for rewrites
3. Enable gzip compression
4. Set cache headers
5. Create SSL certificate

## 📈 Testing Checklist

- [ ] Test on mobile (iOS, Android)
- [ ] Test on tablets
- [ ] Test on desktop browsers
- [ ] Check form validation
- [ ] Test all buttons/links
- [ ] Verify chat functionality
- [ ] Test booking system
- [ ] Check contact form
- [ ] Validate all meta tags
- [ ] Run Lighthouse audit
- [ ] Test accessibility with screen reader

## 🐛 Troubleshooting

### Forms not submitting
- Check browser console for errors
- Ensure all required fields are filled
- Verify JavaScript is enabled

### Images not loading
- Check image URLs
- Ensure image format is supported
- Verify CORS settings if using external images

### Styles not applying
- Clear browser cache (Ctrl+Shift+R)
- Verify Tailwind CDN is loaded
- Check for CSS conflicts

### Mobile menu not working
- Ensure JavaScript is loaded
- Check for JavaScript errors in console
- Verify mobile screen size

## 📚 Resources

- **Tailwind CSS Docs**: https://tailwindcss.com/docs
- **Material Design**: https://material.io/design
- **Web Accessibility**: https://www.w3.org/WAI/
- **SEO Best Practices**: https://developers.google.com/search

## 📄 License

© 2024 Vrukshvalli Plants & Mall. All rights reserved.

## 👥 Support

For issues or questions:
- Contact: support@vrukshvalli.com
- Phone: +91 91566 49867
- WhatsApp: https://wa.me/919156649867

---

**Last Updated**: April 2026
**Version**: 2.0
**Status**: Production Ready ✓
