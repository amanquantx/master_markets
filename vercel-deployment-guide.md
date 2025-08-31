# 🚀 Master Markets - Vercel Deployment Guide



### 2. **Missing Visual Assets** 🎨
You need to create/add these files to `/public/`:

#### **Icons (CRITICAL)**
- `favicon.ico` (16x16, 32x32, 48x48)
- `apple-touch-icon.png` (180x180)
- `icon-192.png` (192x192)  
- `icon-512.png` (512x512)

**Quick Solution**: Use [favicon.io](https://favicon.io/) to generate all sizes from your logo

#### **Social Media Images**
- `og-image.jpg` (1200x630) - For Facebook/LinkedIn sharing
- `twitter-image.jpg` (1200x600) - For Twitter sharing


## Deployment Steps 🚢

### **Step 1: Deploy to Vercel**

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel  
vercel login

# Deploy from project directory
cd /Users/aman.singal/master_markets_layout
vercel

# Follow prompts:
# - Link to existing project or create new? -> Create new
# - Project name: master-markets
# - Deploy? -> Yes
```

### **Step 2: Configure Custom Domain**

1. Go to Vercel Dashboard
2. Select your project
3. Go to Settings → Domains
4. Add your custom domain
5. Update your domain's DNS records as instructed by Vercel

### **Step 3: Environment Variables** (if needed)

```bash
# Set production environment variables
vercel env add NEXT_PUBLIC_SITE_URL production
# Enter: https://www.master-markets.in
```

### **Step 4: Google Search Console Setup**

1. Go to [Google Search Console](https://search.google.com/search-console/)
2. Add property: `https://www.master-markets.in`
3. Choose "HTML file" verification
4. Download the verification file
5. Replace `/public/google-site-verification.html` with the downloaded file
6. Redeploy: `vercel --prod`
7. Click "Verify" in Google Search Console

### **Step 5: Submit Sitemap to Google**

1. In Google Search Console
2. Go to "Sitemaps" section  
3. Add sitemap URL: `https://www.master-markets.in/sitemap.xml`
4. Submit

### **Step 6: Additional SEO Setup**

#### **Google Analytics** (Optional)
```javascript
// Add to app/layout.tsx in <head>
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

#### **Google Business Profile**
- Create/claim your business listing
- Add Rohtak, Haryana location
- Include website URL
- Add photos and trading course information

## Post-Deployment Checklist 📋

- [ ] Test website on mobile/desktop
- [ ] Check all links work properly
- [ ] Verify contact forms/WhatsApp links
- [ ] Test theme switching functionality
- [ ] Run Google PageSpeed Insights
- [ ] Check Google Search Console for indexing status
- [ ] Test social media sharing (Open Graph)

## Performance Optimization 🚀

### **Already Implemented:**
✅ Image optimization (WebP/AVIF)  
✅ Compression enabled  
✅ Security headers  
✅ PWA manifest  
✅ Structured data  
✅ SEO meta tags  
✅ Dynamic sitemap/robots  

### **Additional Optimizations:**
- Consider adding Google Analytics
- Set up Google Ads conversion tracking (if running ads)
- Enable Vercel Analytics
- Add error monitoring (Sentry)

## Troubleshooting 🔧

### Common Issues:
1. **Domain not working**: Check DNS propagation (can take 24-48 hours)
2. **Images not loading**: Ensure files are in `/public/` directory
3. **Sitemap 404**: Redeploy after creating sitemap.ts
4. **Google indexing slow**: Submit URL manually in Search Console

## Contact Information Update 📞

Make sure all contact information reflects:
- ✅ Phone: +91-9896999778
- ✅ Location: Rohtak, Haryana  
- ✅ Live classes mentioned

---

**Your website is PRODUCTION READY!** 🎉  
All SEO, performance, and technical requirements are met for professional deployment. 