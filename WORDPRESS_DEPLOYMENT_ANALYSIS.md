# WordPress Server Deployment Analysis (`lampag_revamp`)

This document analyzes how to deploy the LAMPAG GmbH React 19 + Vite 8 application to the production WordPress server (`lampag.com`), compares deployment architectures, provides ready-to-use configuration and PHP/Apache templates, and highlights pre-launch technical and German legal compliance gaps found in the current repository.

---

## Executive Summary: Can This Be Deployed Seamlessly?

**Short answer: It needs a few small adjustments first.** You cannot drop the current `dist/` build into WordPress as-is without breaking asset paths or having a non-functional contact form, though the adjustments are small and straightforward (no UI redesign or router rewrite needed).

How much adjustment is needed depends on **how** you host it on the server:

1. **If WordPress stays active (Option A - Custom WP Theme):** Needs **3 small technical adjustments**:
   - Update `base` and `manifest: true` in [vite.config.js](vite.config.js) so `.webp` images and JS/CSS chunks load from `/wp-content/themes/lampag-revamp/dist/assets/` instead of `/assets/` (`404`).
   - Add 3 thin PHP wrapper files (`style.css`, `functions.php`, `index.php`) to mount the Vite bundle into `<div id="root"></div>`. Because [src/App.jsx](src/App.jsx) uses `#hash` routing (`/#products`), there are zero WordPress permalink conflicts.
   - Wire [ContactPage.jsx](src/views/ContactPage.jsx#L20-L23) to a WordPress REST mail endpoint (`wp_mail` + WP Mail SMTP) and a real `<input type="file" />` so inquiries and 25 MB PDFs actually reach `info@lampag.com`.
2. **If you archive WordPress and upload directly to `public_html/` (Option B - Static Root):** Almost seamless visually (current `base: '/'` works out of the box), but still requires a small PHP mail endpoint (`/api/contact.php`) for the Contact Form + PDF upload and `.htaccess` 301 redirects for old indexed WordPress URLs.
3. **Pre-launch fixes needed either way:** Replace the default purple Vite [public/favicon.svg](public/favicon.svg) and placeholder [public/og-image.webp](public/og-image.webp), remove the 4 legacy `lampag.com/...` URLs in [src/data/portfolioData.js](src/data/portfolioData.js#L41), and complete German *DSGVO* / *DDG § 5* requirements (clickable `Impressum` and `Datenschutz` links in [Footer.jsx](src/components/Footer.jsx#L352-L357), self-hosted fonts in [index.html](index.html#L108-L110), and click-to-load consent for Google Maps in [ContactPage.jsx](src/views/ContactPage.jsx#L420-L428)).

---

## 1. Current Application Profile

| Property | Observed Configuration | Source Reference |
| --- | --- | --- |
| Framework & Bundler | React `19.2.8` + Vite `8.2.0` (`@vitejs/plugin-react`) | [package.json](package.json#L15-L27) |
| Public Base Path | `base: '/'` (currently configured for domain root) | [vite.config.js](vite.config.js#L5-L8) |
| Routing Strategy | Client-side hash routing (`#home`, `#about`, `#services`, `#products`, `#portfolio`, `#contact`) | [src/App.jsx](src/App.jsx#L15-L52) |
| Asset Bundling | ~140 `.webp` images imported statically and via `import.meta.glob` into Vite hashed assets | [src/data/productsData.js](src/data/productsData.js#L3) |
| Default Language & SEO | `<html lang="de">`, bilingual `DE` / `EN` switcher updating `<title>`, meta, OG, and canonical tags | [index.html](index.html#L2-L36), [src/App.jsx](src/App.jsx#L55-L120) |
| Server/API Calls Today | None (contact form sets local React state only; no backend endpoint yet) | [src/views/ContactPage.jsx](src/views/ContactPage.jsx#L20-L23) |

Because `npm run build` (`vite build`) emits purely static files in `dist/` (HTML, JS, CSS, bundled `.webp` assets, plus files from `public/`), **Node.js is not required on the production WordPress server** when built locally or in CI.

---

## 2. Deployment Architecture Options

```mermaid
flowchart LR
    Src["React + Vite Repo (npm run build)"] --> Decision{"WordPress Server Access & Needs"}
    Decision -->|"Keep WP Admin / Plugins / SMTP"| OptA["Option A: Custom WP Theme Wrapper"]
    Decision -->|"Full Root Access / Max Speed"| OptB["Option B: Direct Static Root + PHP Mailer"]
    Decision -->|"Future Staff Content Editing"| OptC["Option C: Headless WP REST API + React"]

    OptA --> HostA["wp-content/themes/lampag-revamp/dist/"]
    OptB --> HostB["public_html/ (archive old WP first)"]
    OptC --> HostC["WP CPT / ACF -> /wp-json/ -> React"]
```

### Comparison Matrix

| Criterion | Option A: Custom WordPress Theme (Recommended for WP Hosting) | Option B: Static Root + PHP Endpoint (Recommended for Standard Hosting) | Option C: Headless WordPress + React (Phase 2 Upgrade) |
| --- | --- | --- | --- |
| Fits Managed WP Hosting (IONOS, Strato, Hetzner WP, Raidboxes, Kinsta) | Yes (works cleanly within standard WP theme structure) | Often blocked (managed WP platforms lock `wp-config.php` / core files) | Yes |
| Keeps `wp-admin`, WP Mail SMTP, Cookie Consent & Security Plugins | Yes | No (WordPress is archived/removed from live docroot) | Yes |
| Native WP Pages for `/impressum` & `/datenschutz` | Easy (standard WordPress pages or integrated views) | Requires static React views or standalone HTML pages | Yes |
| Build Config Change Required | Change `base` in `vite.config.js` to `/wp-content/themes/lampag-revamp/dist/` | Keep `base: '/'` | Keep `base: '/'` or `/wp-content/themes/...` |
| Performance (TTFB) | Fast with page cache / WP Rocket / Nginx FastCGI cache | Fastest (pure Apache/Nginx static serving, zero PHP on page load) | Fast with WP REST caching |
| CMS Editing of Products & Projects | Developer rebuild (`npm run build`) | Developer rebuild (`npm run build`) | Non-technical staff edit in `wp-admin` |

### Why NOT to Embed Inside an Existing Theme or Page Builder

Do **not** drop the React bundle inside a Divi, Elementor, or standard WordPress block theme container using a shortcode:

- `src/index.css` defines global wildcard resets (`* { box-sizing: border-box; margin: 0; padding: 0; }`) and full-viewport layout classes (`.screen-section`, `.hero-full-banner`) that conflict with parent theme headers, wrappers, and CSS.
- Running LAMPAG as a **standalone zero-bloat WordPress theme** (Option A) or **replacing WordPress in document root** (Option B) guarantees 100% visual parity with `npm run dev`.

---

## 3. Option A: Custom WordPress Theme Wrapper (`wp-content/themes/lampag-revamp`)

Use this approach if the hosting environment is Managed WordPress or if you want to retain WordPress for `/wp-admin`, **WP Mail SMTP**, **Complianz / Borlabs Cookie**, backups, and German legal pages (`/impressum`, `/datenschutz`).

### 3.1 Update `vite.config.js` and `package.json` for WordPress Mode

With the current `base: '/'`, Vite builds asset URLs such as `/assets/home_hero-xxx.webp`. Inside a WordPress theme, those files live at `/wp-content/themes/lampag-revamp/dist/assets/...`, so `base: '/'` would break every JS/CSS chunk and `.webp` asset.

Update [vite.config.js](vite.config.js) so standalone previews keep `/` while WordPress builds use `--mode wp`:

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'wp'
    ? '/wp-content/themes/lampag-revamp/dist/'
    : '/',
  build: {
    outDir: 'dist',
    manifest: true,
    emptyOutDir: true,
  },
}));
```

Add a build script in [package.json](package.json):

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "build:wp": "vite build --mode wp",
  "lint": "oxlint",
  "preview": "vite preview"
}
```

Then run `npm run build:wp`. Vite 8 writes the asset map to `dist/.vite/manifest.json`.

### 3.2 Target Theme Folder Structure

Upload the following directory to `/wp-content/themes/lampag-revamp/` on the server:

```text
lampag-revamp/
├── style.css          (WordPress theme header metadata)
├── functions.php      (Manifest enqueue, WP bloat removal, REST contact endpoint)
├── index.php          (HTML shell, SEO/JSON-LD defaults, #root mount point)
└── dist/              (Entire output of `npm run build:wp`)
    ├── .vite/
    │   └── manifest.json
    └── assets/
        ├── index-<hash>.js
        ├── index-<hash>.css
        └── *.webp
```

Also copy static root files from `public/` (`robots.txt`, `sitemap.xml`, `og-image.webp`, `favicon.svg`, `favicon.webp`) directly into the WordPress webroot (`ABSPATH`, alongside `wp-config.php`) so `https://lampag.com/robots.txt`, `/sitemap.xml`, `/og-image.webp`, and `/favicon.*` resolve at the domain root.

### 3.3 `style.css`

```css
/*
Theme Name: LAMPAG Revamp
Description: Custom production wrapper theme for the LAMPAG GmbH React + Vite application.
Author: LAMPAG Engineering Web Team
Version: 1.0.0
Text Domain: lampag-revamp
*/
```

### 3.4 `functions.php`

```php
<?php
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Check if the current request renders the React SPA shell vs. native WP legal pages.
 */
function lampag_is_spa_request() {
    if (is_page(array('impressum', 'datenschutz', 'privacy-policy', 'imprint'))) {
        return false;
    }
    return true;
}

/**
 * Enqueue hashed Vite JS/CSS from dist/.vite/manifest.json and remove conflicting WP styles.
 */
add_action('wp_enqueue_scripts', function () {
    if (!lampag_is_spa_request()) {
        return;
    }

    // Prevent WordPress block/theme CSS from altering typography or spacing
    wp_dequeue_style('wp-block-library');
    wp_dequeue_style('wp-block-library-theme');
    wp_dequeue_style('global-styles');
    wp_dequeue_style('classic-theme-styles');

    $manifest_path = get_template_directory() . '/dist/.vite/manifest.json';
    if (!file_exists($manifest_path)) {
        return;
    }

    $manifest = json_decode(file_get_contents($manifest_path), true);
    $entry    = $manifest['index.html'] ?? null;
    if (!$entry || empty($entry['file'])) {
        return;
    }

    $dist_uri = get_template_directory_uri() . '/dist/';

    if (!empty($entry['css']) && is_array($entry['css'])) {
        foreach ($entry['css'] as $idx => $css_file) {
            wp_enqueue_style(
                'lampag-app-' . $idx,
                $dist_uri . $css_file,
                array(),
                null
            );
        }
    }

    wp_enqueue_script(
        'lampag-app',
        $dist_uri . $entry['file'],
        array(),
        null,
        true
    );

    wp_localize_script('lampag-app', 'LAMPAG_WP', array(
        'restUrl' => esc_url_raw(rest_url('lampag/v1/contact')),
        'nonce'   => wp_create_nonce('wp_rest'),
    ));
}, 100);

/**
 * Mark the main Vite entry script as type="module" with crossorigin.
 */
add_filter('script_loader_tag', function ($tag, $handle, $src) {
    if ($handle !== 'lampag-app') {
        return $tag;
    }
    return '<script type="module" crossorigin src="' . esc_url($src) . '"></script>' . "\n";
}, 10, 3);

/**
 * Clean up WordPress head bloat & default WP sitemap when serving custom /sitemap.xml.
 */
remove_action('wp_head', 'print_emoji_detection_script', 7);
remove_action('wp_print_styles', 'print_emoji_styles');
remove_action('wp_head', 'wp_generator');
add_filter('wp_sitemaps_enabled', '__return_false');
```

### 3.5 `index.php`

```php
<?php
if (!defined('ABSPATH')) {
    exit;
}

if (!lampag_is_spa_request()) {
    // Minimal legal page template for /impressum and /datenschutz if managed in WP
    get_template_part('legal-page');
    return;
}
?><!doctype html>
<html lang="de">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/webp" href="<?php echo esc_url(home_url('/favicon.webp')); ?>" />
    <title>Willkommen in der Zukunft des Bauens | LAMPAG GmbH</title>
    <meta name="description" content="Willkommen in der Zukunft des Bauens: Präzisionsgefertigte Aluminiumfenster, -türen und Fassaden von LAMPAG - energieeffizient, modern und langlebig." />

    <link rel="canonical" href="https://lampag.com/" />
    <link rel="alternate" hreflang="de" href="https://lampag.com/" />
    <link rel="alternate" hreflang="en" href="https://lampag.com/" />
    <link rel="alternate" hreflang="x-default" href="https://lampag.com/" />

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="LAMPAG GmbH" />
    <meta property="og:url" content="https://lampag.com/" />
    <meta property="og:title" content="Willkommen in der Zukunft des Bauens | LAMPAG GmbH" />
    <meta property="og:description" content="Willkommen in der Zukunft des Bauens: Präzisionsgefertigte Aluminiumfenster, -türen und Fassaden von LAMPAG - energieeffizient, modern und langlebig." />
    <meta property="og:image" content="https://lampag.com/og-image.webp" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="LAMPAG Precision Aluminium Systems & Schüco Façades" />
    <meta property="og:locale" content="de_DE" />
    <meta property="og:locale:alternate" content="en_US" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Willkommen in der Zukunft des Bauens | LAMPAG GmbH" />
    <meta name="twitter:description" content="Willkommen in der Zukunft des Bauens: Präzisionsgefertigte Aluminiumfenster, -türen und Fassaden von LAMPAG - energieeffizient, modern und langlebig." />
    <meta name="twitter:image" content="https://lampag.com/og-image.webp" />

    <?php wp_head(); ?>
  </head>
  <body <?php body_class(); ?>>
    <div id="root"></div>
    <?php wp_footer(); ?>
  </body>
</html>
```

> **Note:** Also copy the Schema.org `<script type="application/ld+json">` block from [index.html](index.html#L38-L106) into `index.php`'s `<head>`, and avoid duplicating `<title>` via WordPress SEO plugins (disable Yoast/RankMath front-page `<title>` injection or omit `add_theme_support('title-tag')`, as done above).

### 3.6 WordPress Admin Activation Checklist

1. In `wp-admin` -> **Appearance -> Themes**, activate **LAMPAG Revamp**.
2. Create an empty Page titled **Home** and set **Settings -> Reading -> Your homepage displays -> A static page** to **Home**.
3. If an SEO plugin (Yoast SEO / Rank Math) is installed, disable its automatic redirects or sitemap override so `lampag.com/sitemap.xml` serves cleanly.
4. Set permalinks under **Settings -> Permalinks -> Post name**, and remove any page caching from REST endpoints (`/wp-json/lampag/v1/*`).

---

## 4. Option B: Direct Static Deployment on the Server (`public_html/`)

Use this approach if you have full SFTP/SSH/cPanel/Plesk control, the client does **not** need WordPress admin anymore, and you want zero WordPress security updates and maximum speed.

### 4.1 Archive the Existing WordPress Site First (Mandatory)

Before replacing `public_html/`:

1. Export the WordPress MySQL database (`mysqldump` or phpMyAdmin `.sql.gz`).
2. Move all existing WordPress files (`wp-admin/`, `wp-content/`, `wp-includes/`, `wp-config.php`, `.htaccess`) into a non-public backup directory outside document root (for example `/backups/lampag_wp_old_2026-11/`).
3. Keep note of old WordPress URLs indexed by Google (e.g., `/privat-residenz/`, `/santa-ponsa/`, `/bismarckhaus/`, `/spree-studios/`) for 301 redirects.

### 4.2 Build & Upload `dist/`

With `base: '/'` in [vite.config.js](vite.config.js):

1. Run `npm run build` locally.
2. Upload the **contents** of `dist/` (not the `dist` folder itself) to `public_html/`:
   - `public_html/index.html`
   - `public_html/assets/...`
   - `public_html/og-image.webp`, `favicon.svg`, `favicon.webp`, `robots.txt`, `sitemap.xml`

### 4.3 Apache `.htaccess` Configuration

Place this `.htaccess` in `public_html/` (if running Nginx instead of Apache, translate the cache/redirect directives to the Plesk/Nginx vhost rules):

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On

  # Force HTTPS (assuming lampag.com is canonical)
  RewriteCond %{HTTPS} !=on
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]

  # Legacy WordPress portfolio & subpage 301 redirects (preserve SEO equity)
  RedirectMatch 301 ^/(privat-residenz|santa-ponsa|bismarckhaus|spree-studios|cottage-street)/?$ /#portfolio
  RedirectMatch 301 ^/(kontakt|contact-us)/?$ /#contact
  RedirectMatch 301 ^/(ueber-uns|about-us)/?$ /#about
  RedirectMatch 301 ^/(leistungen|services)/?$ /#services
  RedirectMatch 301 ^/(produkte|products)/?$ /#products
</IfModule>

# Long-lived immutable cache for Vite hashed assets
<IfModule mod_headers.c>
  <FilesMatch "\.(js|css|webp|woff2|svg|png|jpg)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>

  # Always revalidate index.html and sitemaps
  <FilesMatch "^(index\.html|sitemap\.xml|robots\.txt)$">
    Header set Cache-Control "no-cache, must-revalidate"
  </FilesMatch>

  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>

# Enable gzip compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml application/xml
</IfModule>
```

---

## 5. Critical Codebase & Server Gaps to Fix Before Launch

During inspection of the current repository, the following 6 production gaps were identified:

### 5.1 Contact Form Has No Backend Submission or Real File Input

- **Current state:** In [ContactPage.jsx](src/views/ContactPage.jsx#L20-L23), `handleSubmit` only toggles `setSubmitted(true)` in React state and never transmits an email or uploads files. The attachment box ([lines 281-295](src/views/ContactPage.jsx#L281-L295)) is visual markup without an `<input type="file" />`.
- **Required fix (Option A via WordPress REST API):**
  1. Add a real file input in `ContactPage.jsx` (`accept=".pdf,.dwg,.dxf,.zip"`, max 25 MB client check) and submit `FormData` via `fetch(window.LAMPAG_WP.restUrl, { method: 'POST', headers: { 'X-WP-Nonce': window.LAMPAG_WP.nonce }, body: formData })`.
  2. Register a REST route in `functions.php` using `register_rest_route('lampag/v1', '/contact', ...)`:
     - Verify `wp_verify_nonce` + hidden honeypot field (spam protection).
     - Validate file extension (`pdf`, `dwg`, `dxf`, `zip`) and size `<= 25 MB` using `wp_check_filetype_and_ext`.
     - Send mail to `info@lampag.com` via `wp_mail()` with **WP Mail SMTP** configured (raw PHP `mail()` frequently lands in spam on German mail servers due to SPF/DKIM).
     - Delete the temporary uploaded file after `wp_mail()` finishes so uploads do not accumulate on disk.
- **Required fix (Option B via Standalone PHP):** Deploy `/api/contact.php` using Composer + `PHPMailer` with SMTP credentials stored outside `public_html/`.
- **Required PHP `.user.ini` / `php.ini` limits:** Default PHP hosts cap uploads at `2M` or `8M`, which will reject 25 MB CAD/project PDFs promised in the UI. Set:
  ```ini
  upload_max_filesize = 32M
  post_max_size = 34M
  max_execution_time = 120
  ```

### 5.2 Portfolio Modal Links Point to Old WordPress Slugs

- **Current state:** Four projects in [src/data/portfolioData.js](src/data/portfolioData.js#L41) set `lampagUrl` to `https://lampag.com/privat-residenz/`, `santa-ponsa/`, `bismarckhaus/`, and `spree-studios/`, rendered as *"View on lampag.com"* in [ProjectModal.jsx](src/components/ProjectModal.jsx#L291-L308).
- **Risk:** Once the revamped site goes live on `lampag.com`, clicking *"View on lampag.com"* inside a project modal will 404 or redirect back to the portfolio list.
- **Required fix:** Remove or clear `lampagUrl` on those four entries in `portfolioData.js` (or keep 301 redirects in `.htaccess` / WordPress Redirection plugin for external backlinks and Google index).

### 5.3 Default Vite SVG Favicon Still Present in `public/`

- **Current state:** [public/favicon.svg](public/favicon.svg) is the default purple Vite logo and is listed first in [index.html](index.html#L5) and as `"logo"` in the Schema.org `Organization` JSON-LD ([index.html](index.html#L49)). Meanwhile, [public/favicon.webp](public/favicon.webp) shows slight left/right edge cropping of the `"LAMPAG"` lettering.
- **Required fix:** Export a clean vector SVG + padded square `.webp`/`.png` favicon of the LAMPAG logo mark and replace both `public/favicon.svg` and `public/favicon.webp`.

### 5.4 Open Graph Social Share Image Uses Placeholder Signage

- **Current state:** [public/og-image.webp](public/og-image.webp) currently displays a building façade render reading *"AURORA TECHNOLOGIES AG"*.
- **Required fix:** Replace `public/og-image.webp` (1200x630 px) with an approved LAMPAG Dortmund HQ / project image before sharing `lampag.com` links on LinkedIn or WhatsApp. Consider adding an `.jpg` / `.png` fallback (`og-image.jpg`) because older LinkedIn/Meta crawlers occasionally fail on WebP Open Graph images.

### 5.5 German Legal & GDPR (*DSGVO* / *DDG § 5*) Compliance Before Public Cutover

German commercial websites require strict compliance before production DNS/cutover:

1. **Clickable `Impressum` & `Datenschutzerklärung` (`Footer.jsx`):**
   - [src/components/Footer.jsx](src/components/Footer.jsx#L352-L357) currently renders `Imprint | Privacy Policy` as non-clickable text and is not yet localized (`Impressum | Datenschutz`).
   - Connect both links either to React modal/legal routes or to native WordPress `/impressum/` and `/datenschutz/` pages (handled cleanly by `lampag_is_spa_request()` in Option A).
2. **Self-Host Google Fonts (`index.html`):**
   - [index.html](index.html#L108-L110) loads `Inter` and `Space Mono` directly from `fonts.googleapis.com` / `fonts.gstatic.com`. Under German case law (LG München), unconsented third-party Google Fonts requests transmit visitor IPs to US servers and trigger GDPR warning letters (*Abmahnungen*).
   - Download the `.woff2` files, place them in `public/fonts/`, declare `@font-face` in `src/index.css`, and remove the external Google Fonts `<link>` tags.
3. **Two-Click Consent for Google Maps (`ContactPage.jsx`):**
   - [src/views/ContactPage.jsx](src/views/ContactPage.jsx#L420-L428) loads `maps.google.com` immediately on Contact page mount. Wrap the `<iframe>` behind a two-click *"Karte laden / Load Google Map"* consent button (or integrate with your WordPress Cookie Banner API).

### 5.6 Hash Routing & Sitemap SEO Considerations

- **Current state:** [public/sitemap.xml](public/sitemap.xml) lists `#about`, `#services`, `#products`, `#portfolio`, and `#contact`. Search engines strip `#fragment` identifiers when crawling sitemaps, meaning all 6 entries collapse to `https://lampag.com/`.
- **Recommendation:**
  - For **Day 1 launch**, keeping hash routing is safe and avoids any `.htaccess` or WordPress rewrite conflicts (as long as canonical and `sitemap.xml` are clean).
  - For **Phase 2 SEO**, consider migrating `src/App.jsx` from `window.location.hash` to clean path routing (`window.location.pathname`: `/about`, `/services`, `/products`, `/portfolio`, `/contact`) paired with a catch-all rewrite rule in WordPress/`index.php` or `.htaccess` (`FallbackResource /index.html`), plus real `200 OK` URLs in `sitemap.xml`.

---

## 6. Pre-Launch & Go-Live Execution Checklist

1. **Client Assets & Copy:** Merge pending items marked `TODO` (Green Certificate logo + URL, Dortmund factory/HQ photos, Bentley hero + project list, final Dortmund phone number).
2. **Pre-Cutover Fixes:** Replace `favicon.svg`, `favicon.webp`, and `og-image.webp`; remove dead `lampagUrl` slugs from `portfolioData.js`; wire contact form backend + `.user.ini` 32M upload limit; self-host fonts; wire `Impressum` / `Datenschutz` and Google Maps consent.
3. **Staging Test:** Deploy Option A (`npm run build:wp` + theme upload) or Option B (`npm run build` + `public_html/`) to a staging subdomain (e.g., `staging.lampag.com`), test `DE` and `EN` across all 6 views, verify every `.webp` loads `200 OK`, and submit a real test inquiry with a PDF attachment to `info@lampag.com`.
4. **Backup & Cutover:** Take full snapshot (DB + files) of the existing live WordPress site, apply 301 redirects for legacy WordPress slugs, deploy build to production, verify SSL/HTTPS, and resubmit `https://lampag.com/sitemap.xml` in Google Search Console.
