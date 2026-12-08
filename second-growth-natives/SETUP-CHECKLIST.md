# Second Growth Natives — Setup Checklist

## Before Going Live

### 1. Contact Info (search for `ADD-YOUR-` in all files)
Replace every instance of these placeholders across all HTML files:
- `ADD-YOUR-GOOGLE-VOICE-NUMBER` → your actual Google Voice number, e.g. `(269) 555-0100`
- `ADD-YOUR-CPANEL-EMAIL` → your cPanel email, e.g. `info@secondgrowthnatives.com`
- `ADD-GOOGLE-BUSINESS-PROFILE-URL` → your Google Business Profile URL (index.html schema)

### 2. Logo
- Drop your logo file into `/images/logo.png`
- Recommended: PNG with transparent background, at least 200×200px
- Also create a 1200×630px image at `/images/og-image.jpg` for social sharing previews

### 3. Photos
Add photos to `/images/` with these filenames (or update the `src` attributes):
- `hero-bg.jpg` — hero section background (full landscape)
- `why-us.jpg` — "Why Second Growth" section image
- `plant-health.jpg` — Plant health care service page
- `native-planting.jpg` — Native plantings service page
- `consultation.jpg` — Consultations service page
- `about-landscape.jpg` — About page

**Photo tips for SEO:** Name files descriptively, fill in the `alt` text in each `<img>` tag with specific descriptions.

### 4. Contact Form
The form currently uses a JS placeholder. Wire it up with one of:
- **Formspree** (easiest): Create free account at formspree.io, get your form ID,
  change `<form id="contact-form">` to `<form action="https://formspree.io/f/YOUR_ID" method="POST">`
  and remove the form JS in main.js
- **cPanel PHP Mail**: Create `mail.php` and change form action to `mail.php`
- **EmailJS**: Add their SDK and configure keys in main.js

### 5. Google Maps Embed
In `service-area.html`, replace the placeholder iframe src with your actual Google Maps embed URL:
1. Go to Google Maps, search "Paw Paw, MI"
2. Click Share → Embed a map → Copy the URL from the iframe src

### 6. Domain & Hosting
- Update all canonical URLs and og:url values from `secondgrowthnatives.com` to your actual domain
- Update the sitemap.xml with your real domain
- Upload all files to your cPanel hosting via File Manager or FTP

### 7. Google Search Console
- Verify ownership after uploading
- Submit sitemap.xml: `https://yourdomain.com/sitemap.xml`

### 8. Google Business Profile
- Ensure your profile URL and NAP (Name, Address, Phone) match exactly what's on the website
- Add your website URL to the Google Business Profile

---

## SEO What's Already Done

- **Title tags** — unique, keyword-targeted per page
- **Meta descriptions** — unique per page, under 160 chars
- **Canonical URLs** — set on every page
- **LocalBusiness JSON-LD schema** — homepage + service area page
- **Service schema** — services page
- **Geo meta tags** — Paw Paw coordinates
- **Open Graph tags** — for social sharing
- **Sitemap.xml** — all 5 pages
- **robots.txt** — allowing all, pointing to sitemap
- **City-specific content** — service area page has individual sections for Kalamazoo, Portage, South Haven, St. Joseph, Battle Creek, Holland, Mattawan, Dowagiac, Three Rivers
- **County-level keywords** — Van Buren, Kalamazoo, Allegan, Berrien, Cass throughout
- **FAQ schema-ready** — services page FAQ uses `<details>` elements (add FAQ schema if desired)
- **Semantic HTML** — proper heading hierarchy, landmarks, aria labels
- **Mobile responsive** — full breakpoints in CSS
- **Page speed** — Google Fonts preconnect, lazy loading images, deferred JS
