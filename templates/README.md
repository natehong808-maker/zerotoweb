# ZeroToWeb - Client Website Templates

This directory contains three professional, high-performance website templates designed for small and medium businesses (SMEs) transitioning to a digital presence.

## Template List

1.  **/restaurant**: An elegant, image-focused template for cafes, diners, and fine dining establishments.
2.  **/services**: A conversion-oriented template for professional trades (plumbing, electrical, consulting, etc.).
3.  **/retail**: A minimalist, editorial-style template for boutique shops, artists, and creative portfolios.

---

## How to Customize for a Client

Each template follows a standard structure: `index.html`, `styles.css`, and `script.js`.

### 1. Branding (Logo & Colors)
-   **Logo:** Search for the `.logo` class in `index.html` and update the text or replace it with an `<img>` tag.
-   **Colors:** Open `styles.css` and locate the `:root` variables at the top. Update the `--primary` and `--accent` colors to match the client's brand.

### 2. Content & Copy
-   Replace all placeholder text (e.g., "The Golden Fork", "ProFix Solutions") with the client's business name and descriptions.
-   Update the **Menu** (Restaurant), **Service List** (Services), or **Product Catalog** (Retail) with the client's actual offerings.

### 3. SEO & Search Presence
In the `<head>` of each `index.html`, update the following:
-   `<title>`: The business name and primary keywords.
-   `<meta name="description">`: A short, compelling summary for Google search results.
-   `og:title`, `og:description`, `og:image`: Crucial for Naver and social media shares. Ensure `og:image` points to a high-quality preview of the site.

### 4. Contact & Forms
-   Update **Email Addresses**, **Phone Numbers**, and **Physical Addresses** in the Contact/Footer sections.
-   The forms in `script.js` are currently configured to show an alert on submission. For a live site, integrate these with a backend service (like our Node.js agency server) or a form-to-email provider.

### 5. Images
-   Replace Unsplash URLs with the client's original high-resolution photography.
-   Optimize images for web (WebP/JPEG) before deployment to maintain fast load times.

---

## Technical Standards
-   **Zero Frameworks:** Built with pure HTML5, CSS3, and Vanilla JS.
-   **Mobile-First:** Fully responsive layouts tested for smartphones and tablets.
-   **Lightweight:** Minimal external dependencies (Google Fonts only) to ensure instant loading.
