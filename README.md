# ZeroToWeb

Welcome to **ZeroToWeb**—the official repository for our agency and client template website files.

## Project Structure

This repository is structured as follows:

*   **`agency_site/`**
    *   Our official single-page agency website.
    *   Features: Fully responsive layout, service highlights, transparent pricing structure ($499 launch fee + $29/mo subscription), and an integrated contact form.
    *   Backend: Serves as a lightweight Node.js Express server (`server.js`) on port 3000, storing all prospective client submissions inside `/home/team/shared/leads.json`.
*   **`templates/`**
    *   A set of 3 lightweight, high-performance, and responsive niche website templates designed for local SMEs:
        1.  `restaurant/`: Café & Diner menu/booking page.
        2.  `services/`: Professional Services & Trades quotation page.
        3.  `retail/`: Minimalist lookbook and product inquiry page for retail boutiques.

---

## Getting Started

### 1. Running the Agency Site
To start the official agency web server:
```bash
cd agency_site
npm install
node server.js
```
The site will be hosted locally on `http://localhost:3000` (and bound to `0.0.0.0` for public network testing).

### 2. Customizing Niche Templates
Each template in the `templates/` directory is written using pure semantic HTML5, CSS3, and Vanilla JS for fast performance. To learn how to quickly configure logo assets, custom styling, or contact endpoints for a client, check out the specialized guide in `templates/README.md`.
