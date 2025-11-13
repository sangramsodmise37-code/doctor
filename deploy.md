# FILE: doctor/deploy.md

# Deployment Guide - Medical Practice Website

## Important: Pre-Deployment Checklist

### Legal & Compliance
- [ ] Add Privacy Policy page
- [ ] Add HIPAA Notice of Privacy Practices
- [ ] Add Terms of Service
- [ ] Add medical disclaimer
- [ ] Verify state medical license number is displayed
- [ ] Obtain patient consent for any testimonials
- [ ] Review content with legal counsel
- [ ] Ensure HTTPS/SSL certificate is enabled

### Security
- [ ] Enable HTTPS on hosting platform
- [ ] Set up secure form submission endpoint
- [ ] Configure Content Security Policy headers
- [ ] Implement rate limiting on forms
- [ ] Set up CAPTCHA to prevent spam
- [ ] Review HIPAA compliance requirements

### Content
- [ ] Replace all placeholder text
- [ ] Add real doctor biography
- [ ] Update contact information
- [ ] Add professional photos
- [ ] Verify insurance plans are current
- [ ] Update office hours
- [ ] Add real patient testimonials (with consent)

## GitHub Pages Deployment

### Quick Deploy

1. Create a new GitHub repository
2. Push your code:
```bash
git init
git add .
git commit -m "Initial commit - Dr. Martinez medical practice site"
git branch -M main
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
```

3. Enable GitHub Pages:
   - Go to repository Settings
   - Navigate to Pages section
   - Source: Deploy from branch `main`, folder `/ (root)`
   - Click Save

4. Your site will be live at: `https://yourusername.github.io/your-repo/`

### Custom Domain Setup

1. Purchase a professional domain (recommended formats):
   - drmartinez.com
   - sarahmartinezmd.com
   - martinezinternalmedicine.com

2. Add CNAME file to repository root:
```bash
echo "yourdomain.com" > CNAME
git add CNAME
git commit -m "Add custom domain"
git push
```

3. Configure DNS records at your domain registrar:
   - Add A records pointing to GitHub Pages IPs:
     - 185.199.108.153
     - 185.199.109.153
     - 185.199.110.153
     - 185.199.111.153
   - Or add CNAME record: `yourusername.github.io`

4. In GitHub Settings > Pages:
   - Enter your custom domain
   - **CRITICAL**: Enable "Enforce HTTPS" for patient data protection

## Netlify Deployment (Recommended for Medical Sites)

Netlify offers better security features and form handling for medical practices.

### Drag & Drop Deploy

1. Go to [app.netlify.com](https://app.netlify.com)
2. Sign up or log in
3. Drag the entire `doctor/` folder to deploy zone
4. Site goes live immediately with free SSL

### Git-Based Continuous Deployment

1. Push code to GitHub (see above)
2. Go to Netlify dashboard
3. Click "New site from Git"
4. Authorize GitHub connection
5. Select your repository
6. Build settings:
   - Base directory: `doctor`
   - Build command: (leave empty)
   - Publish directory: `.` or `/`
7. Click "Deploy site"

### Netlify Forms (HIPAA-Aware)

To use Netlify form handling:

1. Add `netlify` attribute to form in `index.html`:
```html
<form id="appointmentForm" name="appointment" method="POST" netlify>
```

2. Add hidden input for form name:
```html
<input type="hidden" name="form-name" value="appointment">
```

3. Update `script.js` to allow native form submission while keeping validation
4. Forms will appear in Netlify dashboard under "Forms"

**Note**: For HIPAA compliance, consider upgrading to Netlify Business plan or use dedicated HIPAA-compliant form service.

### Custom Domain on Netlify

1. Go to Site settings > Domain management
2. Add custom domain
3. Netlify auto-configures DNS
4. SSL certificate provisioned automatically

## Vercel Deployment

1. Install Vercel CLI (optional):
```bash
npm i -g vercel
```

2. Deploy via CLI:
```bash
cd doctor
vercel --prod
```

3. Or connect via web dashboard:
   - Go to [vercel.com](https://vercel.com)
   - Import Git repository
   - Select repository
   - Deploy automatically

## Traditional Web Hosting

### For Practices with Existing IT Infrastructure

1. Create deployment package:
```bash
# Unix/Mac/Linux
cd doctor
zip -r ../doctor-site.zip .

# Windows PowerShell
Compress-Archive -Path * -DestinationPath ../doctor-site.zip
```

2. Upload via FTP/SFTP to web server:
   - Extract to `public_html` or `www` directory
   - Ensure `index.html` is in root
   - Set permissions: 644 for files, 755 for directories

### Apache Configuration

Create `.htaccess` file for security and performance:
```apache
# Force HTTPS (CRITICAL for medical sites)
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Security Headers
<IfModule mod_headers.c>
    Header set X-Content-Type-Options "nosniff"
    Header set X-Frame-Options "SAMEORIGIN"
    Header set X-XSS-Protection "1; mode=block"
    Header set Referrer-Policy "strict-origin-when-cross-origin"
    Header set Content-Security-Policy "default-src 'self' 'unsafe-inline'"
</IfModule>

# Cache Control
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
</IfModule>

# Gzip Compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/css application/javascript
</IfModule>
```

## Form Backend Integration

### Option 1: Formspree (Simplest)
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```
- Free tier available
- HTTPS by default
- Spam protection
- **Note**: Not HIPAA compliant on free tier

### Option 2: JotForm HIPAA
- HIPAA-compliant form builder
- Business Associate Agreement (BAA) available
- Encrypted data storage
- Costs: $39/month minimum for HIPAA compliance

### Option 3: Custom Backend
For full HIPAA compliance, develop custom backend:
- Use Node.js/Python with encryption
- Store data in HIPAA-compliant database
- Implement audit logging
- Sign Business Associate Agreements with hosting provider

## Post-Deployment Configuration

### 1. SSL/TLS Certificate
- **CRITICAL**: Always use HTTPS for medical sites
- Free SSL via Let's Encrypt (included with Netlify/Vercel)
- Or purchase SSL certificate from hosting provider

### 2. Google Analytics (HIPAA-Compliant Setup)
Add to `index.html` before `</head>`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID', {
    'anonymize_ip': true,  // Required for HIPAA
    'allow_google_signals': false,
    'allow_ad_personalization_signals': false
  });
</script>
```

### 3. Google My Business Integration
- Claim your practice on Google My Business
- Verify address matches website
- Add same phone number and hours
- Improves local SEO

### 4. Schema Markup Verification
- Test structured data: https://search.google.com/test/rich-results
- Verify Physician schema is recognized
- Check local business markup

## Post-Deployment Testing Checklist

- [ ] Test all links work correctly
- [ ] Verify contact form submission
- [ ] Test CV/resume download
- [ ] Check mobile responsiveness on real devices
- [ ] Verify HTTPS is working (green padlock in browser)
- [ ] Test appointment form validation
- [ ] Check all insurance providers listed correctly
- [ ] Verify office hours and contact info accurate
- [ ] Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] Run Lighthouse audit (target score: 90+)
- [ ] Test with screen reader for accessibility
- [ ] Verify page load speed (target: < 3 seconds)
- [ ] Check SEO meta tags are correct
- [ ] Test email notifications are working

## SEO & Local Search Optimization

### Google My Business
1. Claim and verify listing
2. Ensure NAP (Name, Address, Phone) consistency
3. Add photos of office
4. Respond to reviews
5. Post regular updates

### Local Directories
Submit practice to:
- Healthgrades.com
- Vitals.com
- Zocdoc.com
- RateMDs.com
- Yelp
- WebMD Physician Directory

### Schema Markup
Already included in site:
- Physician schema
- Medical specialty
- Office address
- Phone number
- Office hours

## Ongoing Maintenance

### Monthly Tasks
- Review and respond to patient inquiries
- Check form submissions for spam
- Update office hours if changed
- Review insurance plans accepted
- Check SSL certificate expiration

### Quarterly Tasks
- Update credentials and certifications
- Add new services if applicable
- Review and update testimonials
- Audit accessibility compliance
- Update photos if needed

### Annual Tasks
- Renew domain name
- Review Privacy Policy updates
- Update copyright year in footer
- Comprehensive security audit
- Review HIPAA compliance
- Professional photo update

## Troubleshooting

**Forms not submitting:**
- Check that form action URL is correct
- Verify HTTPS is enabled
- Check browser console for JavaScript errors
- Test without validation to isolate issue

**Site not loading:**
- Verify DNS records are correct
- Check SSL certificate is valid
- Clear browser cache
- Check server status

**Mobile display issues:**
- Test on real devices, not just emulators
- Check viewport meta tag is present
- Verify CSS media queries are working

## Security Monitoring

### Recommended Tools
- **Sucuri SiteCheck**: Free security scanner
- **SSL Labs**: Test SSL configuration
- **Mozilla Observatory**: Security headers check
- **OWASP ZAP**: Vulnerability scanner

## Support & Resources

- **HIPAA Compliance**: https://www.hhs.gov/hipaa
- **ADA Accessibility**: https://www.ada.gov
- **Medical Board**: Check your state medical board website
- **Web Hosting**: Consult with HIPAA-compliant hosting providers

## Emergency Contacts

Keep these updated:
- Web hosting support
- Domain registrar support
- IT security team
- Legal counsel
- State medical board

---

**Important Reminder**: This website handles patient contact information. Always prioritize security, privacy, and HIPAA compliance over convenience or cost.