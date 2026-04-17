# Deployment Guide - Vrukshvalli Website

Complete guide for deploying the Vrukshvalli website to production.

## Pre-Deployment Checklist

### Performance
- [ ] Run Lighthouse audit (target: 90+ on all metrics)
- [ ] Minify CSS and JavaScript
- [ ] Optimize all images (WebP format with fallbacks)
- [ ] Test Core Web Vitals
- [ ] Set up caching headers
- [ ] Enable GZIP compression

### Security
- [ ] Enable HTTPS/SSL
- [ ] Add security headers (CSP, X-Frame-Options, etc.)
- [ ] Validate form inputs server-side
- [ ] Protect against XSS attacks
- [ ] Sanitize all user inputs
- [ ] Update all dependencies

### SEO
- [ ] Add all meta tags from SEO-META-TAGS.html
- [ ] Create and submit sitemap.xml
- [ ] Create robots.txt
- [ ] Set canonical URLs
- [ ] Verify structured data with Schema.org validator
- [ ] Set up Google Search Console

### Testing
- [ ] Cross-browser testing
- [ ] Mobile responsiveness testing
- [ ] Form validation testing
- [ ] Accessibility testing (WCAG 2.1 AA)
- [ ] Load testing
- [ ] Security testing

## Deployment Options

### Option 1: Netlify (Recommended)

1. **Connect Repository**
   - Push code to GitHub/GitLab
   - Connect repository to Netlify
   - https://netlify.com

2. **Configure Build Settings**
   ```
   Build command: (leave empty or: npm run build)
   Publish directory: /
   ```

3. **Environment Variables**
   ```
   SITE_URL=https://vrukshvalli.com
   ```

4. **Deploy**
   - Automatic deploys on push to main
   - Preview deploys for pull requests

5. **Setup Custom Domain**
   - Add domain in Netlify settings
   - Point DNS records to Netlify

### Option 2: Vercel

1. **Setup**
   - https://vercel.com
   - Import project from GitHub

2. **Configuration**
   ```json
   {
     "framework": "other",
     "buildCommand": "",
     "outputDirectory": "/"
   }
   ```

3. **Deploy**
   - Automatic deployments on push

### Option 3: Traditional Hosting (Shared/VPS)

1. **FTP/SFTP Upload**
   ```bash
   # Connect via FTP
   ftp host.com
   # Upload all files to public_html or www directory
   ```

2. **Configure .htaccess**
   ```apache
   # Enable mod_rewrite
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule ^(.*)$ index.html [L]
   </IfModule>

   # Enable gzip compression
   <IfModule mod_deflate.c>
     AddOutputFilterByType DEFLATE text/html
     AddOutputFilterByType DEFLATE text/plain
     AddOutputFilterByType DEFLATE text/xml
     AddOutputFilterByType DEFLATE text/css
     AddOutputFilterByType DEFLATE text/javascript
     AddOutputFilterByType DEFLATE application/javascript
     AddOutputFilterByType DEFLATE application/xml
   </IfModule>

   # Set cache headers
   <IfModule mod_expires.c>
     ExpiresActive On
     ExpiresByType text/html "access plus 1 day"
     ExpiresByType text/css "access plus 1 year"
     ExpiresByType text/javascript "access plus 1 year"
     ExpiresByType application/javascript "access plus 1 year"
     ExpiresByType image/gif "access plus 1 year"
     ExpiresByType image/jpeg "access plus 1 year"
     ExpiresByType image/png "access plus 1 year"
     ExpiresByType image/webp "access plus 1 year"
     ExpiresByType image/x-icon "access plus 1 year"
     ExpiresByType font/woff2 "access plus 1 year"
   </IfModule>

   # Security headers
   <IfModule mod_headers.c>
     Header set X-UA-Compatible "IE=edge"
     Header set X-Content-Type-Options "nosniff"
     Header set X-Frame-Options "SAMEORIGIN"
     Header set X-XSS-Protection "1; mode=block"
     Header set Referrer-Policy "strict-origin-when-cross-origin"
   </IfModule>
   ```

3. **Create robots.txt**
   ```
   User-agent: *
   Allow: /
   Disallow: /admin/
   Sitemap: https://vrukshvalli.com/sitemap.xml
   ```

4. **Create sitemap.xml**
   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <url>
       <loc>https://vrukshvalli.com/</loc>
       <lastmod>2026-04-17</lastmod>
       <changefreq>weekly</changefreq>
       <priority>1.0</priority>
     </url>
     <url>
       <loc>https://vrukshvalli.com/#services</loc>
       <lastmod>2026-04-17</lastmod>
       <changefreq>monthly</changefreq>
       <priority>0.8</priority>
     </url>
     <url>
       <loc>https://vrukshvalli.com/#portfolio</loc>
       <lastmod>2026-04-17</lastmod>
       <changefreq>monthly</changefreq>
       <priority>0.8</priority>
     </url>
   </urlset>
   ```

### Option 4: Docker Deployment

Create `Dockerfile`:
```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Create `docker-compose.yml`:
```yaml
version: '3'
services:
  web:
    build: .
    ports:
      - "80:80"
    environment:
      - NODE_ENV=production
```

Deploy:
```bash
docker-compose up -d
```

## Post-Deployment

### 1. DNS Configuration
```
A Record: @ → Your hosting IP
CNAME: www → Your hosting domain
MX Records: For email
TXT Records: SPF, DKIM
```

### 2. SSL Certificate
- Use Let's Encrypt (free)
- Install with Certbot
- Auto-renew enabled

### 3. Email Configuration
- Set up contact form handler
- Configure SMTP for notifications
- Add email validation

### 4. Analytics Setup
- Google Analytics
- Google Search Console
- Hotjar (heatmaps)
- Sentry (error tracking)

### 5. Monitoring
- Uptime monitoring (UptimeRobot)
- Error tracking (Sentry)
- Performance monitoring (New Relic)
- Log aggregation (Loggly)

## Optimization After Deployment

### CDN Setup
```
Use Cloudflare for:
- Global CDN
- Caching
- DDoS protection
- Automatic optimization
```

### Image Optimization
```
- Convert to WebP
- Use responsive images
- Lazy load below fold
- Compress with TinyPNG
```

### Code Optimization
```
- Minify CSS (cssnano)
- Minify JS (Terser)
- Inline critical CSS
- Code split JS
```

### Database Optimization
```
- Optimize queries
- Add indexes
- Use caching layers
- Regular backups
```

## Monitoring & Maintenance

### Daily
- Monitor uptime
- Check error logs
- Review analytics

### Weekly
- Check Core Web Vitals
- Review user feedback
- Update content

### Monthly
- Security audit
- Performance review
- Dependency updates

## Rollback Procedure

### If Issues Occur
```bash
# Revert to previous version
git revert <commit-hash>
git push origin main

# Or restore from backup
# (if deployed to server)
tar -xzf backup-2026-04-17.tar.gz
```

## Contact & Support

- **Hosting Support**: [Your Host Support]
- **SSL Issues**: [SSL Provider Support]
- **Domain Issues**: [Registrar Support]
- **WhatsApp**: +91 91566 49867

## Security Hardening Checklist

- [ ] HTTPS enabled
- [ ] Security headers set
- [ ] HSTS enabled
- [ ] CSP policy configured
- [ ] CORS headers set
- [ ] Rate limiting enabled
- [ ] Input validation active
- [ ] Regular backups
- [ ] Monitor for malware
- [ ] Keep dependencies updated

## Performance Targets

- **Lighthouse Score**: 90+
- **First Contentful Paint (FCP)**: < 1.8s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Cumulative Layout Shift (CLS)**: < 0.1
- **Time to Interactive (TTI)**: < 3.8s
- **Page Load Time**: < 3s
- **TTFB**: < 600ms

## Backup & Recovery

### Regular Backups
```bash
# Daily automated backups
# Weekly manual backups
# Monthly archive to cold storage
```

### Recovery Plan
1. Restore from latest backup
2. Verify data integrity
3. Test functionality
4. Restore to live

---

**Last Updated**: April 2026
**Version**: 2.0
