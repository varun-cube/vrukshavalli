# Quick Start Guide - Vrukshvalli Website

Fast reference for running and using the Vrukshvalli website.

## 📋 Files Overview

| File | Purpose |
|------|---------|
| `index.html` | Main HTML structure |
| `styles.css` | Custom CSS styles |
| `main.js` | Core functionality |
| `enhanced-features.js` | Forms, gallery, modals |
| `advanced-features.js` | Carousel, booking, chat |
| `optimization.js` | Performance & accessibility |

## 🚀 Run Locally (30 seconds)

### Quick Server
```bash
# Python 3
python -m http.server 8000

# Node.js
npx http-server

# Or use VS Code Live Server extension
```

Then open: `http://localhost:8000`

## ✨ Key Features at a Glance

### User-Facing Features
- ✅ Mobile menu - Click hamburger on mobile
- ✅ Smooth scrolling - Click navigation links
- ✅ Service details - Click any service card
- ✅ Gallery lightbox - Click portfolio images
- ✅ Book appointment - Click "Schedule" buttons
- ✅ Live chat - Click chat bubble (bottom right)
- ✅ Newsletter - Scroll to footer

### Technical Features
- ✅ Form validation (real-time)
- ✅ Testimonials carousel (auto-rotating)
- ✅ Lazy image loading
- ✅ Accessibility (keyboard nav, ARIA)
- ✅ SEO optimized (meta tags, schema)
- ✅ Mobile responsive
- ✅ Performance monitoring

## 🎨 Customize Quickly

### Change Brand Colors
1. Open `index.html`
2. Find `<script id="tailwind-config">`
3. Edit color values:
   ```javascript
   "primary": "#061b0e",    // Main green
   "secondary": "#526352",  // Secondary green
   ```

### Update Contact Info
Find and replace:
- `+91 91566 49867` → Your phone
- `Sector 7, HSR Layout` → Your location
- `contact@vrukshvalli.com` → Your email

### Change Logo Text
In `<header>`:
```html
<h1 class="font-serif text-2xl">Vrukshvalli</h1>
```

### Update Service Descriptions
Find `<section id="services">` and edit service cards.

## 📱 Test Responsiveness

```
Mobile (320px):    Dev Tools → Responsive → 320x568
Tablet (768px):    Dev Tools → Responsive → 768x1024
Desktop (1920px):  Dev Tools → Responsive → 1920x1080
```

## 🔍 Test Features

### Mobile Menu
1. Resize to mobile (< 768px)
2. Click hamburger ≡ icon
3. Should show menu

### Form Validation
1. Go to Contact section
2. Try submitting empty fields
3. Should show error messages
4. Fill correctly → Success message

### Gallery
1. Scroll to Portfolio
2. Click any image
3. Should open lightbox
4. Click arrows to navigate

### Booking
1. Click "Schedule Appointment" button
2. Should open booking modal
3. Fill in details
4. Select date and time
5. Submit

### Chat
1. Look for chat bubble (bottom right)
2. Click to open
3. Type message
4. Should see response

## 📊 Performance Check

Open browser DevTools → Lighthouse:

1. Click "Analyze page load"
2. Check scores:
   - Performance: 85+
   - Accessibility: 90+
   - Best Practices: 90+
   - SEO: 100

## 🔗 Integration Checklist

- [ ] Add Google Analytics
- [ ] Set up contact form backend
- [ ] Connect booking system to calendar
- [ ] Set up email notifications
- [ ] Add payment gateway (if needed)
- [ ] Configure chat to real support system
- [ ] Set up newsletter backend

## 📞 API Endpoints Needed

For full functionality, create backend endpoints for:

```
POST /api/contact          - Contact form submission
POST /api/booking          - Booking request
POST /api/newsletter       - Newsletter signup
POST /api/chat            - Chat messages
GET  /api/availability     - Available time slots
```

## 🚀 Deploy in 5 Minutes

### Netlify
```bash
# Push to GitHub
git push origin main

# Connect to Netlify
# Select repository → Deploy
```

### Vercel
```bash
npm install -g vercel
vercel
```

### Traditional Host
```bash
# FTP upload all files
# Done!
```

## 🐛 Quick Troubleshooting

### Styles not showing
```
Clear cache: Ctrl+Shift+Delete (or Cmd+Shift+Delete on Mac)
Hard refresh: Ctrl+Shift+R
```

### JavaScript not working
```
Open DevTools → Console
Check for red errors
```

### Images not loading
```
Check image URLs
Ensure images are in correct location
Use absolute URLs for external images
```

### Mobile menu not toggling
```
Check mobile screen width (< 768px)
Open console for errors
Verify JavaScript is loaded
```

## 📈 Next Steps

1. ✅ Customize content
2. ✅ Test all features
3. ✅ Add SEO meta tags (copy from SEO-META-TAGS.html)
4. ✅ Set up analytics
5. ✅ Configure contact backend
6. ✅ Deploy to live server
7. ✅ Monitor performance
8. ✅ Gather user feedback

## 📚 Full Documentation

- **README.md** - Complete documentation
- **DEPLOYMENT.md** - Deployment guide
- **SEO-META-TAGS.html** - SEO setup
- **code comments** - Inline documentation

## 💡 Pro Tips

1. Use browser DevTools to inspect elements
2. Check console for any errors/warnings
3. Test on actual mobile devices
4. Use Lighthouse for performance metrics
5. Monitor Core Web Vitals
6. Keep dependencies updated
7. Regular backups

## 🆘 Need Help?

- Check README.md for detailed info
- Review DEPLOYMENT.md for hosting
- Inspect code comments
- Check browser console for errors
- Test with Lighthouse
- Use accessibility checker

---

**Ready to launch!** 🚀

For questions or issues, refer to the full documentation or check the inline code comments.
