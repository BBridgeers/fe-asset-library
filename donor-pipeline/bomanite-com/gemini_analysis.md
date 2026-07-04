# Reconstructed assets for bomanite-com (17 pages)

## Page: Bomanite-Com-Logo.Png

### Brand Logo
- **Category:** Branding
- **Position:** above fold
- **Conversion Function:** credibility
- **Tags:** logo, brand-mark, header-asset
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-brand-logo">
  <style>
    .comp-brand-logo {
      /* Design Tokens */
      --color-primary-text: #000000; /* From --color-neutral-100 */
      
      display: inline-flex;
      align-items: center;
      justify-content: flex-start;
      /* Adding a subtle padding to ensure it doesn't clip if placed in a tight container */
      padding: 10px; 
    }
    
    .comp-brand-logo img {
      display: block;
      width: 100%;
      max-width: 400px; /* Approximate width to maintain a good aspect ratio display */
      height: auto;
      object-fit: contain;
      /* Applying a filter to ensure it matches the dark token color if the source image is slightly off */
      filter: brightness(0); 
    }
  </style>
  
  <!-- Placeholder for the complex stylized logo graphic -->
  <img src="/images/company-logo-dark.png" alt="[Company Name] Official Logo" />
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary-text: #000000`
- Spacing: `padding: 10px`
- Typography: N/A (Graphic element)

---

## Page: Button-Default-0.Png

### Texture Detail Image
- **Category:** Before/After Gallery
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** image-only, texture, detail-shot, concrete-pattern
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-texture-detail-image">
  <style>
    .comp-texture-detail-image {
      /* Design Tokens */
      --radius-sm: 4px;
      --shadow-sm: rgb(128, 128, 128) 0px 0px 5px 0px;
      --bg-color: #ffffff;
      --placeholder-bg: #e7e7e7;

      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      padding: 20px;
      box-sizing: border-box;
      background-color: var(--bg-color);
    }

    .comp-texture-detail-image .image-frame {
      width: 100%;
      max-width: 240px; /* Constrained width for a detail shot */
      border-radius: var(--radius-sm);
      overflow: hidden;
      box-shadow: var(--shadow-sm);
      background-color: var(--placeholder-bg);
      /* The provided screenshot is a tall, narrow crop */
      aspect-ratio: 1 / 2; 
    }

    .comp-texture-detail-image img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    @media (max-width: 768px) {
      .comp-texture-detail-image {
        padding: 10px;
      }
      .comp-texture-detail-image .image-frame {
        max-width: 100%; /* Allow it to fill more space on smaller screens if needed, though typically detail shots remain small */
        max-width: 200px;
      }
    }
  </style>
  
  <div class="image-frame">
    <img src="/images/concrete-striped-texture-detail.jpg" alt="Close-up detail of decorative concrete featuring a striped pattern and a structural step in the background" />
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #ffffff`, `--placeholder-bg: #e7e7e7`
- Spacing: `padding: 20px`
- Border Radius: `--radius-sm: 4px`
- Shadow: `--shadow-sm: rgb(128, 128, 128) 0px 0px 5px 0px`

---

## Page: Button-Default-1.Png

### Slider Next Button
- **Category:** UI Element
- **Position:** Overlay (mid-page)
- **Conversion Function:** Navigation
- **Tags:** button, slider-arrow, carousel-control, next-button, overlay
- **Reusability:** High

**Reconstructed HTML:**
```html
<div class="comp-slider-next-button">
  <style>
    .comp-slider-next-button {
      /* Design Tokens */
      --color-primary: #6e2405;
      --color-secondary: #23527c;
      --color-neutral-50: #3b3a3a;
      --color-neutral-100: #000000;
      --color-neutral-200: #ffffff;
      --color-neutral-300: #4c4c4c;
      --color-neutral-400: #808080;
      --color-neutral-500: #767769;
      --color-neutral-600: #dad8c6;
      --color-neutral-700: #cbcbcb;
      --color-neutral-800: #555555;
      --color-neutral-900: #e7e7e7;
      
      --font-sans: 'Open Sans', sans-serif;
      
      /* Component specific variables */
      --arrow-size: 60px;
      --arrow-thickness: 8px;

      /* Contextual wrapper to demonstrate the overlay effect seen in the screenshot */
      position: relative;
      width: 100%;
      max-width: 300px;
      height: 300px;
      background-color: var(--color-neutral-500);
      background-image: linear-gradient(135deg, var(--color-neutral-600) 0%, var(--color-neutral-500) 100%);
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding: 20px;
      overflow: hidden;
      font-family: var(--font-sans);
    }

    /* Simulated background texture/depth from the screenshot */
    .comp-slider-next-button::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: 
        linear-gradient(90deg, rgba(0,0,0,0.1) 0%, transparent 100%),
        repeating-linear-gradient(
          45deg,
          transparent,
          transparent 40px,
          rgba(0,0,0,0.05) 40px,
          rgba(0,0,0,0.05) 80px
        );
      z-index: 1;
      pointer-events: none;
    }

    .comp-slider-next-button .nav-button {
      position: relative;
      z-index: 2;
      background: transparent;
      border: none;
      padding: 15px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s ease, opacity 0.2s ease;
      opacity: 0.9;
    }

    .comp-slider-next-button .nav-button:hover {
      opacity: 1;
      transform: translateX(3px);
    }

    .comp-slider-next-button .nav-button:focus {
      outline: 2px solid var(--color-secondary);
      outline-offset: 4px;
    }

    /* Reconstructing the thick, sharp chevron using CSS borders for exact geometric matching */
    .comp-slider-next-button .chevron-right {
      display: inline-block;
      width: var(--arrow-size);
      height: var(--arrow-size);
      border-top: var(--arrow-thickness) solid var(--color-neutral-200);
      border-right: var(--arrow-thickness) solid var(--color-neutral-200);
      transform: rotate(45deg);
      /* Slight shadow to match the depth seen in the original image */
      box-shadow: 2px -2px 4px rgba(0,0,0,0.1);
    }

    @media (max-width: 768px) {
      .comp-slider-next-button {
        height: 200px;
      }
      .comp-slider-next-button .chevron-right {
        width: 40px;
        height: 40px;
        border-width: 6px;
      }
    }
  </style>

  <button class="nav-button" aria-label="Next Slide" type="button">
    <span class="chevron-right"></span>
  </button>
</div>
```

---

## Page: Desktop-Dark.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --font-sans: 'Open Sans', sans-serif;
      --text-main: #3b3a3a;
      --text-light: #808080;
      --border-color: #e7e7e7;
      --bg-color: #ffffff;
      font-family: var(--font-sans);
      background-color: var(--bg-color);
      padding: 20px 40px 0;
      border-bottom: 1px solid var(--border-color);
    }
    .comp-header-inner {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-header-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 20px;
    }
    .comp-header-brand {
      display: flex;
      align-items: baseline;
      gap: 15px;
    }
    .comp-header-logo {
      height: 45px;
      object-fit: contain;
    }
    .comp-header-slogan {
      font-size: 14px;
      font-style: italic;
      color: var(--text-light);
      font-weight: 300;
    }
    .comp-header-actions {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-top: 5px;
    }
    .comp-header-search {
      display: flex;
      align-items: center;
      border: 1px solid var(--border-color);
      padding: 5px 10px;
      background: #fff;
    }
    .comp-header-search input {
      border: none;
      outline: none;
      font-size: 13px;
      color: var(--text-main);
      width: 120px;
    }
    .comp-header-search svg {
      width: 14px;
      height: 14px;
      fill: var(--text-main);
    }
    .comp-header-login {
      font-size: 13px;
      color: var(--text-main);
      text-decoration: none;
      font-weight: 300;
    }
    .comp-header-nav {
      display: flex;
      gap: 30px;
      padding-bottom: 15px;
    }
    .comp-header-nav-item {
      display: flex;
      align-items: center;
      gap: 5px;
      text-decoration: none;
      color: var(--text-main);
      font-size: 14px;
      font-weight: 300;
    }
    .comp-header-nav-item:hover {
      color: #000;
    }
    .comp-header-nav-item svg {
      width: 8px;
      height: 5px;
      fill: currentColor;
    }
    @media (max-width: 768px) {
      .comp-header-top {
        flex-direction: column;
        align-items: center;
        gap: 20px;
      }
      .comp-header-brand {
        flex-direction: column;
        align-items: center;
      }
      .comp-header-nav {
        flex-wrap: wrap;
        justify-content: center;
        gap: 15px;
      }
    }
  </style>
  <div class="comp-header-inner">
    <div class="comp-header-top">
      <div class="comp-header-brand">
        <img src="/images/company-logo.png" alt="Company Logo" class="comp-header-logo" />
        <span class="comp-header-slogan">Realize the possibilities</span>
      </div>
      <div class="comp-header-actions">
        <div class="comp-header-search">
          <input type="text" placeholder="Search" />
          <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        </div>
        <a href="#" class="comp-header-login">Login</a>
      </div>
    </div>
    <nav class="comp-header-nav">
      <a href="#" class="comp-header-nav-item">Colors</a>
      <a href="#" class="comp-header-nav-item">Showroom</a>
      <a href="#" class="comp-header-nav-item">
        Systems
        <svg viewBox="0 0 8 5"><path d="M4 5L0 0H8L4 5Z"/></svg>
      </a>
      <a href="#" class="comp-header-nav-item">
        Resources
        <svg viewBox="0 0 8 5"><path d="M4 5L0 0H8L4 5Z"/></svg>
      </a>
      <a href="#" class="comp-header-nav-item">Find Licensed Contractors</a>
      <a href="#" class="comp-header-nav-item">About Us</a>
      <a href="#" class="comp-header-nav-item">
        Licensing Opportunities
        <svg viewBox="0 0 8 5"><path d="M4 5L0 0H8L4 5Z"/></svg>
      </a>
    </nav>
  </div>
</div>
```

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      position: relative;
      width: 100%;
      height: 500px;
      overflow: hidden;
      background-color: #f0f0f0;
    }
    .comp-hero-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }
    .comp-hero-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 50px;
      height: 100px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      opacity: 0.7;
      transition: opacity 0.3s;
    }
    .comp-hero-arrow:hover {
      opacity: 1;
    }
    .comp-hero-arrow.left {
      left: 20px;
    }
    .comp-hero-arrow.right {
      right: 20px;
    }
    .comp-hero-arrow svg {
      width: 40px;
      height: 80px;
      fill: rgba(255, 255, 255, 0.8);
      filter: drop-shadow(0px 0px 4px rgba(0,0,0,0.3));
    }
    .comp-hero-widget {
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      background: #fff;
      border: 1px solid #ccc;
      border-right: none;
      padding: 10px;
      border-radius: 4px 0 0 4px;
      box-shadow: -2px 0 5px rgba(0,0,0,0.1);
      cursor: pointer;
    }
    .comp-hero-widget svg {
      width: 24px;
      height: 24px;
      fill: #23527c;
    }
    @media (max-width: 768px) {
      .comp-hero {
        height: 300px;
      }
      .comp-hero-arrow {
        width: 30px;
        height: 60px;
      }
      .comp-hero-arrow svg {
        width: 24px;
        height: 48px;
      }
    }
  </style>
  <img src="/images/hero-architectural-concrete.jpg" alt="Architectural Concrete Courtyard" class="comp-hero-img" />
  <div class="comp-hero-arrow left">
    <svg viewBox="0 0 24 24"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/></svg>
  </div>
  <div class="comp-hero-arrow right">
    <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
  </div>
  <div class="comp-hero-widget">
    <svg viewBox="0 0 24 24"><path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"/></svg>
  </div>
</div>
```

```html
<div class="comp-systems">
  <style>
    .comp-systems {
      --font-sans: 'Open Sans', sans-serif;
      --text-dark: #000000;
      font-family: var(--font-sans);
      padding: 60px 20px;
      background-color: #ffffff;
      text-align: center;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-systems-title {
      font-size: 18px;
      font-weight: 800;
      letter-spacing: 4px;
      text-transform: uppercase;
      color: var(--text-dark);
      margin-bottom: 50px;
    }
    .comp-systems-grid {
      display: flex;
      justify-content: center;
      gap: 15px;
      flex-wrap: wrap;
    }
    .comp-systems-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 190px;
    }
    .comp-systems-hex {
      width: 190px;
      height: 220px;
      clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
      margin-bottom: 20px;
      background-color: #f0f0f0;
    }
    .comp-systems-hex img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-systems-logo {
      height: 24px;
      margin-bottom: 10px;
      object-fit: contain;
    }
    .comp-systems-label {
      font-size: 13px;
      font-weight: 800;
      text-transform: uppercase;
      color: var(--text-dark);
      line-height: 1.2;
    }
    @media (max-width: 1024px) {
      .comp-systems-grid {
        gap: 30px;
      }
    }
  </style>
  <h2 class="comp-systems-title">[Company Name] Architectural Concrete Systems</h2>
  <div class="comp-systems-grid">
    <div class="comp-systems-item">
      <div class="comp-systems-hex">
        <img src="/images/system-imprint.jpg" alt="Imprint Systems" />
      </div>
      <img src="/images/company-logo-small.png" alt="Company Logo" class="comp-systems-logo" />
      <div class="comp-systems-label">Imprint<br>Systems</div>
    </div>
    <div class="comp-systems-item">
      <div class="comp-systems-hex">
        <img src="/images/system-exposed.jpg" alt="Exposed Aggregate Systems" />
      </div>
      <img src="/images/company-logo-small.png" alt="Company Logo" class="comp-systems-logo" />
      <div class="comp-systems-label">Exposed<br>Aggregate<br>Systems</div>
    </div>
    <div class="comp-systems-item">
      <div class="comp-systems-hex">
        <img src="/images/system-toppings.jpg" alt="Toppings Systems" />
      </div>
      <img src="/images/company-logo-small.png" alt="Company Logo" class="comp-systems-logo" />
      <div class="comp-systems-label">Toppings<br>Systems</div>
    </div>
    <div class="comp-systems-item">
      <div class="comp-systems-hex">
        <img src="/images/system-polishing.jpg" alt="Custom Polishing Systems" />
      </div>
      <img src="/images/company-logo-small.png" alt="Company Logo" class="comp-systems-logo" />
      <div class="comp-systems-label">Custom<br>Polishing<br>Systems</div>
    </div>
    <div class="comp-systems-item">
      <div class="comp-systems-hex">
        <img src="/images/system-grasscrete.jpg" alt="Grasscrete Systems" />
      </div>
      <img src="/images/company-logo-small.png" alt="Company Logo" class="comp-systems-logo" />
      <div class="comp-systems-label">Grasscrete®<br>Systems</div>
    </div>
  </div>
</div>
```

```html
<div class="comp-content-grid">
  <style>
    .comp-content-grid {
      --font-sans: 'Open Sans', sans-serif;
      --primary: #6e2405;
      --text-dark: #3b3a3a;
      --text-body: #4c4c4c;
      --text-light: #808080;
      --border: #e7e7e7;
      font-family: var(--font-sans);
      max-width: 1200px;
      margin: 0 auto;
      padding: 45px 20px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px 40px;
      border-top: 1px solid var(--border);
    }
    .comp-article-left {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }
    .comp-article-right {
      display: flex;
      gap: 20px;
      align-items: flex-start;
    }
    .comp-article-img {
      width: 220px;
      flex-shrink: 0;
    }
    .comp-article-img img {
      width: 100%;
      height: auto;
      object-fit: cover;
      display: block;
    }
    .comp-article-content {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }
    .comp-article-title {
      font-size: 19px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 15px 0;
      line-height: 1.2;
    }
    .comp-article-date {
      font-size: 14px;
      color: var(--text-light);
      margin: 0 0 15px 0;
      font-weight: 300;
    }
    .comp-article-text {
      font-size: 14px;
      font-weight: 300;
      color: var(--text-body);
      line-height: 20px;
      margin: 0 0 20px 0;
    }
    .comp-btn-solid {
      background-color: var(--primary);
      color: #ffffff;
      padding: 10px 20px;
      text-decoration: none;
      font-size: 13px;
      font-weight: 400;
      border: none;
      cursor: pointer;
      display: inline-block;
    }
    .comp-btn-outline {
      background-color: #ffffff;
      color: var(--text-light);
      padding: 10px 20px;
      text-decoration: none;
      font-size: 13px;
      font-weight: 400;
      border: 1px solid #cbcbcb;
      cursor: pointer;
      display: inline-block;
    }
    @media (max-width: 900px) {
      .comp-content-grid {
        grid-template-columns: 1fr;
        gap: 40px;
      }
    }
    @media (max-width: 600px) {
      .comp-article-right {
        flex-direction: column;
      }
      .comp-article-img {
        width: 100%;
      }
    }
  </style>
  
  <!-- Row 1 -->
  <div class="comp-article-left">
    <h3 class="comp-article-title">Since the mid 1950's, [Company Name] has remained the most recognized decorative concrete systems brand.</h3>
    <p class="comp-article-text">Learn more about the ongoing legacy, the history, and the brand that started it all. With our network of thousands of licensed professionals, [Company Name] is the only brand in the United States and Canada with the products, systems, technology, training and tools to get the job done...</p>
    <a href="#" class="comp-btn-solid">Learn More</a>
  </div>
  
  <div class="comp-article-right">
    <div class="comp-article-img">
      <img src="/images/pros-blueprints.jpg" alt="Professionals reviewing blueprints" />
    </div>
    <div class="comp-article-content">
      <h3 class="comp-article-title">The Pros Know to Never Compromise on Quality</h3>
      <p class="comp-article-text">When it comes to concrete, from commercial, residential or municipal projects, [Company Name] has got you covered, and only [Company Name] licensed professionals can offer..</p>
      <a href="#" class="comp-btn-solid">Find Contractors</a>
    </div>
  </div>

  <!-- Row 2 -->
  <div class="comp-article-left">
    <h3 class="comp-article-title">The Art of Zen: [Company Name] Sandscape® at Enso Zen Apartments</h3>
    <div class="comp-article-date">February 27, 2026</div>
    <p class="comp-article-text">Architectural Excellence in Denver: The Enso Zen Project Overview Project Scope: [Company Name] Licensee: Colorado Hardscapes Project Name: Enso Zen Apartments [Company Name] System: [Company Name] Exposed Aggregate Systems [Company Name] Exposed Aggregate System: [Company Name] Sandscape® Texture and [Company Name] Sandscape Refined Project Owner: Weins Development Group Architect: N/A General Contractor: Bristlecone Construction Square Footage: 3,769 SF Type: Architectural decorative [...]</p>
    <a href="#" class="comp-btn-outline">Read Blog</a>
  </div>
  
  <div class="comp-article-right">
    <div class="comp-article-img">
      <img src="/images/museum-interior.jpg" alt="Museum interior with decorative concrete" />
    </div>
    <div class="comp-article-content">
      <h3 class="comp-article-title">Monolithic Reality at the Crow Museum</h3>
      <div class="comp-article-date">February 4, 2026</div>
      <p class="comp-article-text">Masterpiece in the Making at the Crow Museum of Asian Art Project Scope: [Company Name] Licensee: Texas [Company Name] Project Name: Crow Museu</p>
      <a href="#" class="comp-btn-outline">Read Blog</a>
    </div>
  </div>
</div>
```

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --font-sans: 'Open Sans', sans-serif;
      --primary: #6e2405;
      --text-dark: #000000;
      --text-muted: #767769;
      font-family: var(--font-sans);
      background-image: linear-gradient(rgb(218, 215, 198) 0%, rgb(186, 183, 168) 100%);
      padding: 45px 20px;
    }
    .comp-footer-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1.5fr 1fr 1.5fr;
      gap: 30px;
    }
    .comp-footer-col {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .comp-footer-title {
      font-size: 13px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 5px 0;
    }
    .comp-footer-link {
      font-size: 13px;
      font-weight: 600;
      color: var(--text-dark);
      text-decoration: none;
    }
    .comp-footer-link:hover {
      text-decoration: underline;
    }
    .comp-footer-text {
      font-size: 13px;
      font-weight: 600;
      color: var(--text-dark);
      line-height: 1.4;
      margin: 0;
    }
    .comp-footer-text span {
      font-weight: 400;
    }
    .comp-footer-social {
      display: grid;
      grid-template-columns: repeat(3, 30px);
      gap: 5px;
      margin-top: 5px;
    }
    .comp-footer-social-icon {
      width: 30px;
      height: 30px;
      background-color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #b3b3b3;
      text-decoration: none;
    }
    .comp-footer-social-icon svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-footer-btn {
      background-color: var(--primary);
      color: #ffffff;
      padding: 10px;
      text-align: center;
      text-decoration: none;
      font-size: 13px;
      font-weight: 400;
      margin-bottom: 10px;
      display: block;
    }
    .comp-footer-icon-link {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-weight: 600;
      color: var(--text-dark);
      text-decoration: none;
    }
    .comp-footer-icon-link svg {
      width: 12px;
      height: 12px;
      fill: var(--text-dark);
    }
    .comp-footer-copy {
      font-size: 13px;
      font-weight: 600;
      color: var(--text-dark);
      margin-top: 0;
    }
    .comp-footer-design {
      font-size: 13px;
      color: var(--text-muted);
      margin-top: 5px;
    }
    @media (max-width: 900px) {
      .comp-footer-inner {
        grid-template-columns: 1fr 1fr;
      }
    }
    @media (max-width: 480px) {
      .comp-footer-inner {
        grid-template-columns: 1fr;
      }
    }
  </style>
  <div class="comp-footer-inner">
    <div class="comp-footer-col">
      <a href="#" class="comp-footer-link">Home</a>
      <a href="#" class="comp-footer-link">Privacy Policy</a>
      <a href="#" class="comp-footer-link">Terms and Conditions</a>
    </div>
    
    <div class="comp-footer-col">
      <h4 class="comp-footer-title">Contact Us</h4>
      <p class="comp-footer-text">
        Corporate Headquarters:<br>
        34501 East Quincy Ave.<br>
        Building 28<br>
        Watkins, CO 80137<br>
        303-369-1115<br>
        imagine@[company].com
      </p>
    </div>
    
    <div class="comp-footer-col">
      <h4 class="comp-footer-title">Follow Us</h4>
      <div class="comp-footer-social">
        <a href="#" class="comp-footer-social-icon" aria-label="Facebook">
          <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
        </a>
        <a href="#" class="comp-footer-social-icon" aria-label="Twitter">
          <svg viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
        </a>
        <a href="#" class="comp-footer-social-icon" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
        </a>
        <a href="#" class="comp-footer-social-icon" aria-label="Pinterest">
          <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.63 7.9 6.44 9.32-.09-.79-.17-2.01.04-2.88.19-.8 1.22-5.18 1.22-5.18s-.31-.62-.31-1.54c0-1.44.84-2.52 1.88-2.52.88 0 1.31.66 1.31 1.45 0 .89-.57 2.22-.86 3.45-.24 1.03.52 1.87 1.53 1.87 1.84 0 3.26-1.94 3.26-4.74 0-2.48-1.78-4.22-4.34-4.22-2.96 0-4.7 2.22-4.7 4.51 0 .89.34 1.85.77 2.37.08.1.1.19.07.3-.09.38-.3 1.22-.34 1.39-.05.22-.18.27-.41.16-1.53-.72-2.49-2.98-2.49-4.8 0-3.91 2.84-7.5 8.2-7.5 4.31 0 7.66 3.07 7.66 7.17 0 4.28-2.7 7.73-6.44 7.73-1.26 0-2.44-.65-2.85-1.43l-.78 2.96c-.28 1.07-1.04 2.4-1.55 3.21 1.16.36 2.4.55 3.68.55 5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg>
        </a>
        <a href="#" class="comp-footer-social-icon" aria-label="Houzz">
          <svg viewBox="0 0 24 24"><path d="M1.33 0v7.62h7.11V0H1.33zm7.11 7.62v8.76h7.11V7.62H8.44zm7.11-7.62v7.62h7.12V0h-7.12zm0 15.24v8.76h7.12v-8.76h-7.12zM1.33 15.24v8.76h7.11v-8.76H1.33z"/></svg>
        </a>
        <a href="#" class="comp-footer-social-icon" aria-label="WordPress">
          <svg viewBox="0 0 24 24"><path d="M12.15 22.75c-1.38 0-2.69-.26-3.9-.74l3.6-9.84 3.6 9.84c-1.05.48-2.22.74-3.3.74zM3.15 12c0 2.05.69 3.94 1.85 5.44L8.7 6.11C5.45 7.37 3.15 10.43 3.15 12zm15.1-5.89c.65 1.05 1.05 2.3 1.05 3.64 0 1.69-.5 3.15-1.25 4.39l-3.5-9.64c1.4-.05 2.65.3 3.7 1.61zM12.15 1.25c-5.95 0-10.8 4.85-10.8 10.8 0 5.95 4.85 10.8 10.8 10.8 5.95 0 10.8-4.85 10.8-10.8 0-5.95-4.85-10.8-10.8-10.8zm0 1.45c2.15 0 4.15.75 5.7 2.0

---

## Page: Desktop-Light.Png

```html
<div class="comp-nav">
  <style>
    .comp-nav {
      --text-main: #3b3a3a;
      --text-light: #808080;
      --border-color: #e7e7e7;
      font-family: 'Open Sans', sans-serif;
      background: #ffffff;
      border-bottom: 1px solid var(--border-color);
    }
    .comp-nav-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      padding: 20px 40px 10px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-nav-logo {
      display: flex;
      align-items: flex-end;
      gap: 10px;
      text-decoration: none;
    }
    .comp-nav-logo-img {
      font-size: 42px;
      font-weight: 800;
      color: #000;
      line-height: 0.8;
      letter-spacing: -2px;
    }
    .comp-nav-logo-tagline {
      font-size: 14px;
      color: var(--text-light);
      font-style: italic;
      margin-bottom: 2px;
    }
    .comp-nav-actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-nav-search {
      display: flex;
      align-items: center;
      border: 1px solid var(--border-color);
      padding: 6px 10px;
      border-radius: 2px;
    }
    .comp-nav-search input {
      border: none;
      outline: none;
      font-size: 13px;
      width: 140px;
      color: var(--text-main);
    }
    .comp-nav-search svg {
      width: 14px;
      height: 14px;
      fill: var(--text-main);
      cursor: pointer;
    }
    .comp-nav-login {
      font-size: 13px;
      color: var(--text-light);
      text-decoration: none;
    }
    .comp-nav-menu {
      display: flex;
      gap: 30px;
      padding: 15px 40px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .

---

## Page: Full-Page.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --bg: #ffffff;
      --text-main: #3b3a3a;
      --text-light: #808080;
      --border-color: #e7e7e7;
      --font-sans: 'Open Sans', sans-serif;
      font-family: var(--font-sans);
      background: var(--bg);
      border-bottom: 1px solid var(--border-color);
    }
    .comp-header .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }
    .comp-header .top-bar {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      padding: 10px 0;
      gap: 20px;
      font-size: 13px;
      color: var(--text-main);
    }
    .comp-header .search-box {
      display: flex;
      align-items: center;
      border: 1px solid #cbcbcb;
      padding: 4px 8px;
      border-radius: 2px;
    }
    .comp-header .search-box input {
      border: none;
      outline: none;
      padding: 2px 5px;
      font-size: 13px;
      width: 150px;
    }
    .comp-header .search-box svg {
      width: 14px;
      height: 14px;
      fill: var(--text-main);
    }
    .comp-header .login-link {
      text-decoration: none;
      color: var(--text-main);
    }
    .comp-header .main-content {
      display: flex;
      flex-direction: column;
      padding-bottom: 15px;
    }
    .comp-header .brand-area {
      display: flex;
      align-items: baseline;
      gap: 15px;
      margin-bottom: 20px;
    }
    .comp-header .logo {
      font-size: 42px;
      font-weight: 800;
      color: #000;
      letter-spacing: -1px;
      margin: 0;
      line-height: 1;
    }
    .comp-header .tagline {
      font-size: 14px;
      color: var(--text-light);
      font-style: italic;
    }
    .comp-header .main-nav {
      display: flex;
      gap: 30px;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .comp-header .main-nav a {
      text-decoration: none;
      color: var(--text-main);
      font-size: 14px;
      font-weight: 400;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .comp-header .main-nav a:hover {
      color: #000;
    }
    .comp-header .dropdown-arrow {
      width: 8px;
      height: 8px;
      fill: currentColor;
    }
    @media (max-width: 768px) {
      .comp-header .main-nav {
        flex-wrap: wrap;
        gap: 15px;
      }
      .comp-header .brand-area {
        flex-direction: column;
        align-items: flex-start;
        gap: 5px;
      }
    }
  </style>
  <header>
    <div class="container">
      <div class="top-bar">
        <div class="search-box">
          <span>Search</span>
          <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
          <input type="text" placeholder="">
        </div>
        <a href="#" class="login-link">Login</a>
      </div>
      <div class="main-content">
        <div class="brand-area">
          <h1 class="logo">[Company Name]</h1>
          <span class="tagline">Realize the possibilities</span>
        </div>
        <ul class="main-nav">
          <li><a href="#">Colors</a></li>
          <li><a href="#">Showroom</a></li>
          <li><a href="#">Systems <svg class="dropdown-arrow" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
          <li><a href="#">Resources <svg class="dropdown-arrow" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
          <li><a href="#">Find Licensed Contractors</a></li>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Licensing Opportunities <svg class="dropdown-arrow" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
        </ul>
      </div>
    </div>
  </header>
</div>
```

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      width: 100%;
      height: 450px;
      overflow: hidden;
      background-color: #f0f0f0;
    }
    .comp-hero img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }
    @media (max-width: 768px) {
      .comp-hero {
        height: 250px;
      }
    }
  </style>
  <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1920&q=80" alt="Architectural concrete plaza with decorative pots">
</div>
```

```html
<div class="comp-systems-grid">
  <style>
    .comp-systems-grid {
      --bg: #ffffff;
      --text-main: #000000;
      --font-sans: 'Open Sans', sans-serif;
      font-family: var(--font-sans);
      background: var(--bg);
      padding: 60px 20px;
      text-align: center;
    }
    .comp-systems-grid .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-systems-grid h2 {
      font-size: 18px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 4px;
      color: var(--text-main);
      margin-bottom: 50px;
    }
    .comp-systems-grid .grid {
      display: flex;
      justify-content: center;
      align-items: flex-start;
      gap: 15px;
      flex-wrap: wrap;
    }
    .comp-systems-grid .item {
      width: 180px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-systems-grid .hex-img {
      width: 180px;
      height: 200px;
      clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
      background-color: #e7e7e7;
      margin-bottom: 20px;
      position: relative;
    }
    .comp-systems-grid .hex-img img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-systems-grid .item-logo {
      font-weight: 800;
      font-size: 18px;
      margin-bottom: 5px;
      line-height: 1;
      color: #000;
    }
    .comp-systems-grid .item-title {
      font-size: 13px;
      font-weight: 800;
      text-transform: uppercase;
      line-height: 1.2;
      color: #000;
    }
    @media (max-width: 900px) {
      .comp-systems-grid .grid {
        gap: 30px;
      }
    }
  </style>
  <div class="container">
    <h2>[Company Name] Architectural Concrete Systems</h2>
    <div class="grid">
      <div class="item">
        <div class="hex-img"><img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=300&q=80" alt="Imprint System"></div>
        <div

---

## Page: Home

```html
<div class="comp-header">
  <style>
    .comp-header {
      --text-main: #3b3a3a;
      --text-light: #808080;
      --border-color: #e7e7e7;
      font-family: 'Open Sans', sans-serif;
      background: #ffffff;
      border-bottom: 1px solid var(--border-color);
      width: 100%;
    }
    .comp-header .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px 20px 0 20px;
    }
    .comp-header .top-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 20px;
    }
    .comp-header .logo-area {
      display: flex;
      align-items: baseline;
      gap: 10px;
    }
    .comp-header .logo-text {
      font-size: 36px;
      font-weight: 800;
      color: var(--text-main);
      margin: 0;
      letter-spacing: -1px;
      text-transform: capitalize;
    }
    .comp-header .tagline {
      font-size: 14px;
      font-style: italic;
      color: var(--text-light);
      font-weight: 300;
    }
    .comp-header .utils {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-header .search-box {
      display: flex;
      border: 1px solid var(--border-color);
      padding: 6px 12px;
      border-radius: 2px;
      align-items: center;
    }
    .comp-header .search-box input {
      border: none;
      outline: none;
      font-size: 13px;
      width: 160px;
      color: var(--text-main);
    }
    .comp-header .search-box button {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--text-main);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
    }
    .comp-header .search-box button svg {
      width: 14px;
      height: 14px;
    }
    .comp-header .login-link {
      font-size: 13px;
      color: var(--text-main);
      text-decoration: none;
      font-weight: 300;
    }
    .comp-header nav {
      padding-bottom: 15px;
    }
    .comp-header nav ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      gap: 25px;
    }
    .comp-header nav a {
      text-decoration: none;
      color: var(--text-main);
      font-size: 14px;
      font-weight: 400;
    }
    .comp-header nav a:hover {
      color: #6e2405;
    }
    @media (max-width: 768px) {
      .comp-header .top-row { flex-direction: column; gap: 15px; }
      .comp-header nav ul { flex-wrap: wrap; gap: 15px; }
    }
  </style>
  <div class="container">
    <div class="top-row">
      <div class="logo-area">
        <h1 class="logo-text">[Company Name]</h1>
        <span class="tagline">[Slogan]</span>
      </div>
      <div class="utils">
        <div class="search-box">
          <input type="text" placeholder="Search">
          <button aria-label="Search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </button>
        </div>
        <a href="#" class="login-link">Login</a>
      </div>
    </div>
    <nav>
      <ul>
        <li><a href="#">Colors</a></li>
        <li><a href="#">Showroom</a></li>
        <li><a href="#">Systems ▾</a></li>
        <li><a href="#">Resources ▾</a></li>
        <li><a href="#">Find Licensed Contractors</a></li>
        <li><a href="#">About Us</a></li>
        <li><a href="#">Licensing Opportunities ▾</a></li>
      </ul>
    </nav>
  </div>
</div>
```

```html
<div class="comp-hero-carousel">
  <style>
    .comp-hero-carousel {
      position: relative;
      width: 100%;
      height: 550px;
      background-color: #e7e7e7;
      overflow: hidden;
    }
    .comp-hero-carousel img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-hero-carousel .nav-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 60px;
      height: 100px;
      background: rgba(255, 255, 255, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 0.3s;
    }
    .comp-hero-carousel .nav-arrow:hover {
      background: rgba(255, 255, 255, 0.4);
    }
    .comp-hero-carousel .nav-arrow.left {
      left: 0;
    }
    .comp-hero-carousel .nav-arrow.right {
      right: 0;
    }
    .comp-hero-carousel .nav-arrow svg {
      width: 40px;
      height: 40px;
      stroke: white;
      stroke-width: 1.5;
    }
    @media (max-width: 768px) {
      .comp-hero-carousel { height: 300px; }
      .comp-hero-carousel .nav-arrow { width: 40px; height: 60px; }
      .comp-hero-carousel .nav-arrow svg { width: 24px; height: 24px; }
    }
  </style>
  <img src="/images/hero-interior-concrete-stairs.jpg" alt="Modern interior with decorative concrete flooring and stairs">
  <div class="nav-arrow left">
    <svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </div>
  <div class="nav-arrow right">
    <svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </div>
</div>
```

```html
<div class="comp-systems-grid">
  <style>
    .comp-systems-grid {
      --text-main: #000000;
      font-family: 'Open Sans', sans-serif;
      padding: 60px 20px;
      text-align: center;
      max-width: 1200px;
      margin: 0 auto;
      background: #ffffff;
    }
    .comp-systems-grid h2 {
      font-size: 18px;
      font-weight: 800;
      letter-spacing: 4px;
      text-transform: uppercase;
      color: var(--text-main);
      margin-bottom: 50px;
    }
    .comp-systems-grid .grid {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
    }
    .comp-systems-grid .item {
      width: 210px;
      margin: 0 -15px; /* Creates the overlapping effect */
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      z-index: 1;
    }
    .comp-systems-grid .item:hover {
      z-index: 2;
    }
    .comp-systems-grid .hex-img {
      width: 190px;
      height: 190px;
      clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
      margin-bottom: 20px;
      background: #f0f0f0;
    }
    .comp-systems-grid .hex-img img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-systems-grid .brand-name {
      font-weight: 800;
      font-size: 18px;
      margin-bottom: 5px;
      color: var(--text-main);
      letter-spacing: -0.5px;
    }
    .comp-systems-grid .system-name {
      font-weight: 800;
      font-size: 12px;
      text-transform: uppercase;
      color: var(--text-main);
      line-height: 1.2;
    }
    @media (max-width: 900px) {
      .comp-systems-grid .item { margin: 10px; width: 160px; }
      .comp-systems-grid .hex-img { width: 150px; height: 150px; }
    }
  </style>
  <h2>[Company Name] Architectural Concrete Systems</h2>
  <div class="grid">
    <div class="item">
      <div class="hex-img"><img src="/images/system-imprint.jpg" alt="Imprint Systems"></div>
      <div class="brand-name">[Company Name]</div>
      <div class="system-name">Imprint<br>Systems</div>
    </div>
    <div class="item">
      <div class="hex-img"><img src="/images/system-exposed.jpg" alt="Exposed Aggregate Systems"></div>
      <div class="brand-name">[Company Name]</div>
      <div class="system-name">Exposed<br>Aggregate<br>Systems</div>
    </div>
    <div class="item">
      <div class="hex-img"><img src="/images/system-toppings.jpg" alt="Toppings Systems"></div>
      <div class="brand-name">[Company Name]</div>
      <div class="system-name">Toppings<br>Systems</div>
    </div>
    <div class="item">
      <div class="hex-img"><img src="/images/system-polishing.jpg" alt="Custom Polishing Systems"></div>
      <div class="brand-name">[Company Name]</div>
      <div class="system-name">Custom<br>Polishing<br>Systems</div>
    </div>
    <div class="item">
      <div class="hex-img"><img src="/images/system-grasscrete.jpg" alt="Grasscrete Systems"></div>
      <div class="brand-name">[Company Name]</div>
      <div class="system-name">Grasscrete®<br>Systems</div>
    </div>
  </div>
</div>
```

```html
<div class="comp-feature-row-1">
  <style>
    .comp-feature-row-1 {
      --primary: #6e2405;
      --text-heading: #3b3a3a;
      --text-body: #808080;
      --border: #e7e7e7;
      font-family: 'Open Sans', sans-serif;
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 20px;
      border-bottom: 1px solid var(--border);
      background: #ffffff;
    }
    .comp-feature-row-1 .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
    }
    .comp-feature-row-1 h3 {
      font-size: 19px;
      font-weight: 600;
      color: var(--text-heading);
      margin-bottom: 15px;
      line-height: 1.3;
      margin-top: 0;
    }
    .comp-feature-row-1 p {
      font-size: 14px;
      font-weight: 300;
      color: var(--text-body);
      line-height: 1.6;
      margin-bottom: 25px;
    }
    .comp-feature-row-1 .btn-primary {
      display: inline-block;
      background: var(--primary);
      color: #ffffff;
      padding: 10px 25px;
      text-decoration: none;
      font-size: 13px;


---

## Page: Input-Default-0.Png

### Main Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** desktop-nav, top-bar, horizontal-menu
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-main-navigation">
  <style>
    .comp-main-navigation {
      /* Design Tokens */
      --bg-color: #ffffff;
      --text-color: #3b3a3a;
      --hover-color: #6e2405;
      --font-family: 'Open Sans', sans-serif;
      --font-size: 14px;
      --height: 64px;
      
      width: 100%;
      height: var(--height);
      background-color: var(--bg-color);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 20px;
      box-sizing: border-box;
      font-family: var(--font-family);
      border-bottom: 1px solid #e7e7e7;
    }

    .comp-main-navigation__container {
      width: 100%;
      max-width: 1200px;
      display: flex;
      justify-content: center;
    }

    .comp-main-navigation__list {
      display: flex;
      list-style: none;
      margin: 0;
      padding: 0;
      gap: 33px; /* Using spacing-33 token approximation */
      align-items: center;
    }

    .comp-main-navigation__item {
      display: block;
    }

    .comp-main-navigation__link {
      text-decoration: none;
      color: var(--text-color);
      font-size: var(--font-size);
      font-weight: 600;
      transition: color 0.2s ease-in-out;
      white-space: nowrap;
    }

    .comp-main-navigation__link:hover,
    .comp-main-navigation__link:focus {
      color: var(--hover-color);
      outline: none;
    }

    /* Mobile Responsive Fallback */
    @media (max-width: 900px) {
      .comp-main-navigation {
        justify-content: flex-start;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none; /* Firefox */
      }
      
      .comp-main-navigation::-webkit-scrollbar {
        display: none; /* Chrome/Safari */
      }

      .comp-main-navigation__container {
        justify-content: flex-start;
      }

      .comp-main-navigation__list {
        gap: 20px;
        padding-right: 20px; /* Prevent last item from hugging edge */
      }
    }
  </style>

  <nav class="comp-main-navigation__container" aria-label="Main Navigation">
    <ul class="comp-main-navigation__list">
      <li class="comp-main-navigation__item">
        <a href="#" class="comp-main-navigation__link">Colors</a>
      </li>
      <li class="comp-main-navigation__item">
        <a href="#" class="comp-main-navigation__link">Showroom</a>
      </li>
      <li class="comp-main-navigation__item">
        <a href="#" class="comp-main-navigation__link">Systems</a>
      </li>
      <li class="comp-main-navigation__item">
        <a href="#" class="comp-main-navigation__link">Resources</a>
      </li>
      <li class="comp-main-navigation__item">
        <a href="#" class="comp-main-navigation__link">Find Licensed Contractors</a>
      </li>
      <li class="comp-main-navigation__item">
        <a href="#" class="comp-main-navigation__link">About Us</a>
      </li>
      <li class="comp-main-navigation__item">
        <a href="#" class="comp-main-navigation__link">Licensing</a>
      </li>
    </ul>
  </nav>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #ffffff`, `--text-color: #3b3a3a`, `--hover-color: #6e2405`
- Typography: `font-family: 'Open Sans', sans-serif`, `font-size: 14px`, `font-weight: 600`
- Spacing: `gap: 33px`, `height: 64px`

---

## Page: Input.Png

### Empty Spacer
- **Category:** Spacer
- **Position:** mid page
- **Conversion Function:** layout
- **Tags:** empty, spacer, white-space
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-empty-spacer">
  <style>
    .comp-empty-spacer {
      /* Colors — Backgrounds */
      --color-bg: #ffffff;
      
      width: 100%;
      min-height: 64px; /* Approximate height based on input image aspect ratio */
      background-color: var(--color-bg);
      display: block;
    }
  </style>
  <!-- The provided screenshot is completely blank white. This component represents that empty space. -->
</div>
```

**Design Tokens Used:**
- Colors: `--color-bg: #ffffff`
- Spacing: `min-height: 64px`

---

## Page: Mobile-Dark.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --text-main: #3b3a3a;
      --text-light: #808080;
      --border-color: #e7e7e7;
      font-family: 'Open Sans', sans-serif;
      padding: 20px;
      background: #ffffff;
    }
    .comp-header .logo {
      font-size: 42px;
      font-weight: 800;
      color: var(--text-main);
      margin-bottom: 5px;
      letter-spacing: -1px;
      line-height: 1;
    }
    .comp-header .tagline {
      font-size: 14px;
      font-style: italic;
      color: var(--text-light);
      margin-bottom: 20px;
    }
    .comp-header .search-label {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 5px;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .comp-header .search-label svg {
      width: 14px;
      height: 14px;
      fill: var(--text-main);
    }
    .comp-header .search-input {
      width: 100%;
      border: 1px solid var(--border-color);
      padding: 12px 10px;
      margin-bottom: 15px;
      box-sizing: border-box;
      border-radius: 2px;
    }
    .comp-header .login-link {
      font-size: 14px;
      color: var(--text-main);
      text-decoration: none;
      display: block;
      margin-bottom: 15px;
      padding-bottom: 15px;
      border-bottom: 1px solid var(--border-color);
    }
    .comp-header .menu-toggle {
      display: flex;
      justify-content: flex-end;
    }
    .comp-header .hamburger {
      border: 1px solid var(--border-color);
      background: #ffffff;
      padding: 8px 10px;
      border-radius: 4px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .comp-header .hamburger span {
      display: block;
      width: 20px;
      height: 2px;
      background-color: var(--text-main);
    }
  </style>
  <div class="logo">[Company Name]</div>
  <div class="tagline">Realize the possibilities</div>
  <div class="search-label">
    Search 
    <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
  </div>
  <input type="text" class="search-input" placeholder="">
  <a href="#" class="login-link">Login</a>
  <div class="menu-toggle">
    <button class="hamburger">
      <span></span>
      <span></span>
      <span></span>
    </button>
  </div>
</div>
```

```html
<div class="comp-hero-image">
  <style>
    .comp-hero-image {
      width: 100%;
      display: block;
      background: #ffffff;
    }
    .comp-hero-image img {
      width: 100%;
      height: auto;
      display: block;
      object-fit: cover;
    }
  </style>
  <img src="https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?auto=format&fit=crop&w=800&q=80" alt="Architectural concrete pattern with decorative elements">
</div>
```

```html
<div class="comp-systems-overview">
  <style>
    .comp-systems-overview {
      --text-main: #000000;
      font-family: 'Open Sans', sans-serif;
      padding: 40px 20px;
      text-align: center;
      background: #ffffff;
    }
    .comp-systems-overview h2 {
      font-size: 22px;
      font-weight: 800;
      color: var(--text-main);
      text-transform: uppercase;
      letter-spacing: 2px;
      line-height: 1.4;
      margin-bottom: 30px;
    }
    .comp-systems-overview .hex-grid {
      display: flex;
      justify-content: center;
      gap: 2px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }
    .comp-systems-overview .hex-item {
      width: 75px;
      height: 85px;
      background-color: #eeeeee;
      clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .comp-systems-overview .hex-item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-systems-overview .logo-grid {
      display: flex;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    .comp-systems-overview .logo-item {
      font-size: 10px;
      font-weight: 800;
      text-transform: uppercase;
      color: var(--text-main);
      text-align: center;
      width: 65px;
      line-height: 1.2;
    }
    .comp-systems-overview .logo-item span {
      display: block;
      font-size: 16px;
      margin-bottom: 2px;
      letter-spacing: -0.5px;
    }
  </style>
  <h2>[Company Name] Architectural<br>Concrete Systems</h2>
  <div class="hex-grid">
    <div class="hex-item"><img src="https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=150&q=80" alt="System 1"></div>
    <div class="hex-item"><img src="https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?auto=format&fit=crop&w=150&q=80" alt="System 2"></div>
    <div class="hex-item"><img src="https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=150&q=80" alt="System 3"></div>
    <div class="hex-item"><img src="https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?auto=format&fit=crop&w=150&q=80" alt="System 4"></div>
    <div class="hex-item"><img src="https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=150&q=80" alt="System 5"></div>
  </div>
  <div class="logo-grid">
    <div class="logo-item"><span>[Brand]</span>IMPRINT<br>SYSTEMS</div>
    <div class="logo-item"><span>[Brand]</span>EXPOSED<br>AGGREGATE<br>SYSTEMS</div>
    <div class="logo-item"><span>[Brand]</span>TOPPINGS<br>SYSTEMS</div>
    <div class="logo-item"><span>[Brand]</span>CUSTOM<br>POLISHING<br>SYSTEMS</div>
    <div class="logo-item"><span>[Brand]</span>GRASSCRETE<br>SYSTEMS</div>
  </div>
</div>
```

```html
<div class="comp-about-section">
  <style>
    .comp-about-section {
      --primary: #6e2405;
      --text-main: #3b3a3a;
      --text-light: #555555;
      font-family: 'Open Sans', sans-serif;
      padding: 30px 20px;
      background: #ffffff;
    }
    .comp-about-section h3 {
      font-size: 19px;
      font-weight: 600;
      color: var(--text-main);
      line-height: 1.3;
      margin-bottom: 15px;
    }
    .comp-about-section p {
      font-size: 14px;
      font-weight: 300;
      color: var(--text-light);
      line-height: 1.6;
      margin-bottom: 20px;
    }
    .comp-about-section .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 24px;
      text-decoration: none;
      font-size: 14px;
      font-weight: 400;
      border: none;
      cursor: pointer;
    }
  </style>
  <h3>Since the mid 1950's, [Company Name] remained the most recognized decorative concrete systems brand.</h3>
  <p>Learn more about the ongoing legacy, the history, and the brand that started it all. With our network of thousands of licensed professionals, [Company Name] is the only brand in the United States and Canada with the products, systems, technology, training and tools to get the job done...</p>
  <a href="#" class="btn">Learn More</a>
</div>
```

```html
<div class="comp-feature-article">
  <style>
    .comp-feature-article {
      --primary: #6e2405;
      --text-main: #000000;
      --text-light: #555555;
      font-family: 'Open Sans', sans-serif;
      padding: 20px;
      background: #ffffff;
    }
    .comp-feature-article img {
      width: 100%;
      height: auto;
      margin-bottom: 20px;
      display: block;
    }
    .comp-feature-article h3 {
      font-size: 19px;
      font-weight: 700;
      color: var(--text-main);
      line-height: 1.3;
      margin-bottom: 15px;
    }
    .comp-feature-article p {
      font-size: 14px;
      font-weight: 300;
      color: var(--text-light);
      line-height: 1.6;
      margin-bottom: 20px;
    }
    .comp-feature-article .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 24px;
      text-decoration: none;
      font-size: 14px;
      font-weight: 400;
      border: none;
      cursor: pointer;
    }
  </style>
  <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80" alt="Professionals reviewing construction plans">
  <h3>The Pros Know to Never Compromise on Quality</h3>
  <p>When it comes to concrete, from commercial, residential or municipal projects, [Company Name] has got you covered, and only [Company Name] licensed professionals can offer..</p>
  <a href="#" class="btn">Find Contractors</a>
</div>
```

```html
<div class="comp-blog-feed">
  <style>
    .comp-blog-feed {
      --text-main: #000000;
      --text-light: #555555;
      --text-meta: #808080;
      --border-color: #cbcbcb;
      font-family: 'Open Sans', sans-serif;
      padding: 20px;
      background: #ffffff;
    }
    .comp-blog-feed .post {
      margin-bottom: 40px;
    }
    .comp-blog-feed .post:last-child {
      margin-bottom: 0;
    }
    .comp-blog-feed h3 {
      font-size: 19px;
      font-weight: 600;
      color: var(--text-main);
      line-height: 1.3;
      margin-bottom: 10px;
    }
    .comp-blog-feed .meta {
      font-size: 14px;
      color: var(--text-meta);
      margin-bottom: 15px;
      font-weight: 300;
    }
    .comp-blog-feed p {
      font-size: 14px;
      font-weight: 300;
      color: var(--text-light);
      line-height: 1.6;
      margin-bottom: 20px;
    }
    .comp-blog-feed .btn-outline {
      display: inline-block;
      background-color: #ffffff;
      color: var(--text-light);
      padding: 10px 24px;
      text-decoration: none;
      font-size: 14px;
      font-weight: 300;
      border: 1px solid var(--border-color);
      cursor: pointer;
    }
  </style>
  
  <div class="post">
    <h3>The Art of Zen: [Company Name] Sandscape® at Enso Zen Apartments</h3>
    <div class="meta">February 27, 2026</div>
    <p>Architectural Excellence in Denver: The Enso Zen Project Overview Project Scope: [Company Name] Licensee: [Partner Name] Project Name: Enso Zen Apartments [Company Name] System: [Company Name] Exposed Aggregate Systems [Company Name] Exposed Aggregate System: [Company Name] Sandscape® Texture and [Company Name] Sandscape Refined Project Owner: Weins Development Group Architect: N/A General Contractor: Bristlecone Construction Square Footage: 3,769 SF Type: Architectural decorative [...]</p>
    <a href="#" class="btn-outline">Read Blog</a>
  </div>

  <div class="post">
    <h3>Monolithic Reality at the Crow Museum</h3>
    <div class="meta">February 4, 2026</div>
    <p>Masterpiece in the Making at the Crow Museum of Asian Art Project Scope: [Company Name] Licensee: Texas [Company Name] Project Name: Crow Museu</p>
    <a href="#" class="btn-outline">Read Blog</a>
  </div>
</div>
```

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-color: #dad8c6;
      --primary: #6e2405;
      --text-main: #000000;
      --text-light: #555555;
      font-family: 'Open Sans', sans-serif;
      background-color: var(--bg-color);
      padding: 40px 20px;
      font-size: 14px;
      color: var(--text-main);
    }
    .comp-footer a {
      color: var(--text-main);
      text-decoration: none;
      font-weight: 600;
    }
    .comp-footer .links {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 25px;
    }
    .comp-footer .contact-info {
      margin-bottom: 25px;
      line-height: 1.5;
      font-weight: 600;
    }
    .comp-footer .contact-info span {
      font-weight: 400;
    }
    .comp-footer .social-icons {
      display: flex;
      gap: 10px;
      margin-bottom: 25px;
    }
    .comp-footer .social-icon {
      width: 32px;
      height: 32px;
      background-color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-footer .social-icon svg {
      width: 18px;
      height: 18px;
      fill: var(--bg-color);
    }
    .comp-footer .newsletter-btn {
      display: block;
      width: 100%;
      background-color: var(--primary);
      color: #ffffff;
      text-align: left;
      padding: 15px 20px;
      font-weight: 400;
      font-size: 14px;
      margin-bottom: 25px;
      border: none;
      cursor: pointer;
    }
    .comp-footer .admin-links {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-bottom: 25px;
    }
    .comp-footer .admin-links a {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 600;
    }
    .comp-footer .admin-links svg {
      width: 16px;
      height: 16px;
      fill: var(--text-main);
    }
    .comp-footer .copyright {
      font-weight: 600;
      margin-bottom: 5px;
    }
    .comp-footer .credits {
      color: var(--text-light);
      font-weight: 400;
    }
  </style>
  
  <div class="links">
    <a href="#">Home</a>
    <a href="#">Privacy Policy</a>
    <a href="#">Terms and Conditions</a>
    <a href="#">Contact Us</a>
  </div>

  <div class="contact-info">
    Corporate Headquarters:<br>
    <span>34501 East Quincy Ave. Building 28<br>
    Watkins, CO 80137<br>
    303-369-1115 imagine@[company].com</span>
  </div>

  <div style="font-weight: 600; margin-bottom: 10px;">Follow Us</div>
  <div class="social-icons">
    <a href="#" class="social-icon">
      <svg viewBox="0 0 24 24"><path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z"/></svg>
    </a>
    <a href="#" class="social-icon">
      <svg viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1

---

## Page: Mobile-Light.Png

```html
<div class="comp-header-mobile">
  <style>
    .comp-header-mobile {
      --text-main: #3b3a3a;
      --text-light: #808080;
      --border-color: #e7e7e7;
      font-family: 'Open Sans', sans-serif;
      padding: 15px 20px;
      background: #ffffff;
    }
    .comp-header-mobile .logo-area {
      margin-bottom: 10px;
    }
    .comp-header-mobile .logo {
      font-size: 36px;
      font-weight: 800;
      color: #222222;
      letter-spacing: -1px;
      margin: 0;
      line-height: 1;
    }
    .comp-header-mobile .tagline {
      font-size: 14px;
      font-style: italic;
      color: var(--text-light);
      margin: 5px 0 15px 0;
    }
    .comp-header-mobile .search-bar {
      display: flex;
      align-items: center;
      border: 1px solid var(--border-color);
      padding: 8px 12px;
      margin-bottom: 15px;
    }
    .comp-header-mobile .search-bar span {
      font-weight: 600;
      font-size: 14px;
      margin-right: 5px;
      color: var(--text-main);
    }
    .comp-header-mobile .search-bar input {
      border: none;
      outline: none;
      flex-grow: 1;
      font-size: 14px;
      color: var(--text-main);
      width: 100%;
    }
    .comp-header-mobile .search-bar svg {
      width: 16px;
      height: 16px;
      fill: var(--text-main);
      margin-left: 8px;
      flex-shrink: 0;
    }
    .comp-header-mobile .nav-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid var(--border-color);
      padding-top: 15px;
    }
    .comp-header-mobile .login-link {
      font-size: 14px;
      color: var(--text-main);
      text-decoration: none;
      font-weight: 300;
    }
    .comp-header-mobile .hamburger {
      background: none;
      border: 1px solid #cbcbcb;
      border-radius: 4px;
      padding: 8px 10px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .comp-header-mobile .hamburger span {
      display: block;
      width: 22px;
      height: 2px;
      background-color: #888888;
    }
  </style>
  <div class="logo-area">
    <h1 class="logo">[Company Name]</h1>
    <p class="tagline">[Slogan - Realize the possibilities]</p>
  </div>
  <div class="search-bar">
    <span>Search</span>
    <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
    <input type="text" placeholder="">
  </div>
  <div class="nav-actions">
    <a href="#" class="login-link">Login</a>
    <button class="hamburger" aria-label="Menu">
      <span></span>
      <span></span>
      <span></span>
    </button>
  </div>
</div>
```

```html
<div class="comp-hero-image">
  <style>
    .comp-hero-image {
      width: 100%;
      display: block;
      background: #ffffff;
    }
    .comp-hero-image img {
      width: 100%;
      height: auto;
      display: block;
      object-fit: cover;
    }
  </style>
  <img src="/images/hero-concrete-pattern.jpg" alt="Decorative concrete floor pattern with modern seating">
</div>
```

```html
<div class="comp-systems-overview">
  <style>
    .comp-systems-overview {
      font-family: 'Open Sans', sans-serif;
      padding: 30px 15px;
      text-align: center;
      background: #ffffff;
    }
    .comp-systems-overview h2 {
      font-size: 22px;
      font-weight: 800;
      color: #000000;
      text-transform: uppercase;
      letter-spacing: 1px;
      line-height: 1.3;
      margin: 0 0 25px 0;
      padding: 0 10px;
    }
    .comp-systems-overview .hex-grid {
      display: flex;
      justify-content: center;
      gap: 2px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }
    .comp-systems-overview .hex-item {
      width: 65px;
      height: 75px;
      clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
      background-color: #eeeeee;
    }
    .comp-systems-overview .hex-item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-systems-overview .logos-grid {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 5px;
    }
    .comp-systems-overview .logo-item {
      width: 18%;
      min-width: 60px;
    }
    .comp-systems-overview .logo-item img {
      width: 100%;
      height: auto;
      display: block;
    }
  </style>
  <h2>[Company Name] Architectural<br>Concrete Systems</h2>
  <div class="hex-grid">
    <div class="hex-item"><img src="/images/hex-system-1.jpg" alt="Concrete System 1"></div>
    <div class="hex-item"><img src="/images/hex-system-2.jpg" alt="Concrete System 2"></div>
    <div class="hex-item"><img src="/images/hex-system-3.jpg" alt="Concrete System 3"></div>
    <div class="hex-item"><img src="/images/hex-system-4.jpg" alt="Concrete System 4"></div>
    <div class="hex-item"><img src="/images/hex-system-5.jpg" alt="Concrete System 5"></div>
  </div>
  <div class="logos-grid">
    <div class="logo-item"><img src="/images/logo-imprint.png" alt="Imprint Systems"></div>
    <div class="logo-item"><img src="/images/logo-exposed.png" alt="Exposed Aggregate Systems"></div>
    <div class="logo-item"><img src="/images/logo-toppings.png" alt="Toppings Systems"></div>
    <div class="logo-item"><img src="/images/logo-custom.png" alt="Custom Polishing Systems"></div>
    <div class="logo-item"><img src="/images/logo-grasscrete.png" alt="Grasscrete Systems"></div>
  </div>
</div>
```

```html
<div class="comp-about-section">
  <style>
    .comp-about-section {
      --primary: #6e2405;
      --text-dark: #3b3a3a;
      --text-light: #555555;
      font-family: 'Open Sans', sans-serif;
      padding: 30px 20px;
      background: #ffffff;
      position: relative;
    }
    .comp-about-section h3 {
      font-size: 20px;
      font-weight: 600;
      color: var(--text-dark);
      line-height: 1.4;
      margin: 0 0 15px 0;
      padding-right: 40px; /* Space for floating widget */
    }
    .comp-about-section p {
      font-size: 14px;
      font-weight: 300;
      color: var(--text-light);
      line-height: 1.6;
      margin: 0 0 20px 0;
    }
    .comp-about-section .btn-primary {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 10px 20px;
      text-decoration: none;
      font-size: 14px;
      font-weight: 400;
      border: none;
      cursor: pointer;
    }
    .comp-about-section .floating-widget {
      position: absolute;
      top: 20px;
      right: 0;
      background: #ffffff;
      border: 1px solid #cbcbcb;
      border-right: none;
      padding: 5px;
      display: flex;
      align-items: center;
      box-shadow: -2px 2px 5px rgba(0,0,0,0.05);
    }
    .comp-about-section .floating-widget .icon-box {
      width: 30px;
      height: 30px;
      background: #e7e7e7;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 2px;
    }
    .comp-about-section .floating-widget .blue-tab {
      width: 20px;
      height: 40px;
      background: #23527c;
      margin-left: 5px;
    }
  </style>
  
  <div class="floating-widget" aria-hidden="true">
    <div class="icon-box">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.59-9.21l5.67-5.67"/></svg>
    </div>
    <div class="blue-tab"></div>
  </div>

  <h3>Since the mid 1950's, [Company Name] remained the most recognized decorative concrete systems brand.</h3>
  <p>Learn more about the ongoing legacy, the history, and the brand that started it all. With our network of thousands of licensed professionals, [Company Name] is the only brand in the United States and Canada with the products, systems, technology, training and tools to get the job done...</p>
  <a href="#" class="btn-primary">Learn More</a>
</div>
```

```html
<div class="comp-quality-section">
  <style>
    .comp-quality-section {
      --primary: #6e2405;
      --text-dark: #000000;
      --text-light: #555555;
      font-family: 'Open Sans', sans-serif;
      padding: 20px;
      background: #ffffff;
    }
    .comp-quality-section img {
      width: 100%;
      height: auto;
      display: block;
      margin-bottom: 20px;
    }
    .comp-quality-section h3 {
      font-size: 22px;
      font-weight: 700;
      color: var(--text-dark);
      line-height: 1.3;
      margin: 0 0 15px 0;
    }
    .comp-quality-section p {
      font-size: 14px;
      font-weight: 300;
      color: var(--text-light);
      line-height: 1.6;
      margin: 0 0 20px 0;
    }
    .comp-quality-section .btn-primary {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 10px 20px;
      text-decoration: none;
      font-size: 14px;
      font-weight: 400;
      border: none;
      cursor: pointer;
    }
  </style>
  <img src="/images/pros-quality-plans.jpg" alt="Construction professionals reviewing architectural plans">
  <h3>The Pros Know to Never Compromise on Quality</h3>
  <p>When it comes to concrete, from commercial, residential or municipal projects, [Company Name] has got you covered, and only [Company Name] licensed professionals can offer..</p>
  <a href="#" class="btn-primary">Find Contractors</a>
</div>
```

```html
<div class="comp-blog-post-text">
  <style>
    .comp-blog-post-text {
      --text-dark: #000000;
      --text-gray: #808080;
      --text-body: #555555;
      --border-color: #cbcbcb;
      font-family: 'Open Sans', sans-serif;
      padding: 30px 20px;
      background: #ffffff;
      border-top: 1px solid #eeeeee;
    }
    .comp-blog-post-text h3 {
      font-size: 20px;
      font-weight: 600;
      color: var(--text-dark);
      line-height: 1.3;
      margin: 0 0 10px 0;
    }
    .comp-blog-post-text .date {
      font-size: 14px;
      color: var(--text-gray);
      margin: 0 0 15px 0;
      display: block;
      font-weight: 300;
    }
    .comp-blog-post-text p {
      font-size: 14px;
      font-weight: 300;
      color: var(--text-body);
      line-height: 1.6;
      margin: 0 0 20px 0;
    }
    .comp-blog-post-text .btn-outline {
      display: inline-block;
      background-color: transparent;
      color: var(--text-gray);
      padding: 8px 20px;
      text-decoration: none;
      font-size: 14px;
      font-weight: 400;
      border: 1px solid var(--border-color);
      cursor: pointer;
    }
  </style>
  <h3>The Art of Zen: [Company Name] Sandscape® at Enso Zen Apartments</h3>
  <span class="date">February 27, 2026</span>
  <p>Architectural Excellence in Denver: The Enso Zen Project Overview Project Scope: [Company Name] Licensee: [Licensee Name] Project Name: Enso Zen Apartments [Company Name] System: [Company Name] Exposed Aggregate Systems [Company Name] Exposed Aggregate System: [Company Name] Sandscape® Texture and [Company Name] Sandscape Refined Project Owner: [Owner Name] Architect: N/A General Contractor: [Contractor Name] Square Footage: 3,769 SF Type: Architectural decorative [...]</p>
  <a href="#" class="btn-outline">Read Blog</a>
</div>
```

```html
<div class="comp-blog-post-image">
  <style>
    .comp-blog-post-image {
      --text-dark: #000000;
      --text-gray: #808080;
      --text-body: #555555;
      --border-color: #cbcbcb;
      font-family: 'Open Sans', sans-serif;
      padding: 20px;
      background: #ffffff;
    }
    .comp-blog-post-image img {
      width: 100%;
      height: auto;
      display: block;
      margin-bottom: 20px;
    }
    .comp-blog-post-image h3 {
      font-size: 20px;
      font-weight: 700;
      color: var(--text-dark);
      line-height: 1.3;
      margin: 0 0 10px 0;
    }
    .comp-blog-post-image .date {
      font-size: 14px;
      color: var(--text-gray);
      margin: 0 0 15px 0;
      display: block;
      font-weight: 300;
    }
    .comp-blog-post-image p {
      font-size: 14px;
      font-weight: 300;
      color: var(--text-body);
      line-height: 1.6;
      margin: 0 0 20px 0;
    }
    .comp-blog-post-image .btn-outline {
      display: inline-block;
      background-color: transparent;
      color: var(--text-gray);
      padding: 8px 20px;
      text-decoration: none;
      font-size: 14px;
      font-weight: 400;
      border: 1px solid var(--border-color);
      cursor: pointer;
    }
  </style>
  <img src="/images/museum-exhibit-concrete.jpg" alt="Monolithic Reality at the Crow Museum exhibit featuring decorative concrete">
  <h3>Monolithic Reality at the Crow Museum</h3>
  <span class="date">February 4, 2026</span>
  <p>Masterpiece in the Making at the Crow Museum of Asian Art Project Scope: [Company Name] Licensee: [Licensee Name] Project Name: Crow Museu</p>
  <a href="#" class="btn-outline">Read Blog</a>
</div>
```

```html
<div class="comp-footer-mobile">
  <style>
    .comp-footer-mobile {
      --bg-color: #dad8c6;
      --text-main: #000000;
      --primary: #6e2405;
      --text-muted: #767769;
      font-family: 'Open Sans', sans-serif;
      background-color: var(--bg-color);
      padding: 30px 20px;
      color: var(--text-main);
    }
    .comp-footer-mobile

---

## Page: Nav.Png

### Main Navigation Bar
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** desktop-nav, dropdown-menu, horizontal-list
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-main-navigation">
  <style>
    .comp-main-navigation {
      /* Design Tokens */
      --font-sans: 'Open Sans', sans-serif;
      --color-text-main: #555555; /* n900 */
      --color-text-hover: #23527c; /* brand secondary */
      --color-arrow: #808080; /* n500 */
      --bg-color: #ffffff; /* bg0 */
      
      --font-size-nav: 14px;
      --spacing-gap: 25px; /* s2 */
      
      background-color: var(--bg-color);
      font-family: var(--font-sans);
      padding: 15px 20px;
      display: flex;
      justify-content: flex-start; /* Aligning left as per typical container flow, though image is a crop */
      border-bottom: 1px solid #e7e7e7; /* Subtle separator often found on navs */
    }

    .comp-main-navigation ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      align-items: center;
      gap: var(--spacing-gap);
      flex-wrap: wrap;
    }

    .comp-main-navigation li {
      position: relative;
    }

    .comp-main-navigation a {
      text-decoration: none;
      color: var(--color-text-main);
      font-size: var(--font-size-nav);
      font-weight: 400;
      display: flex;
      align-items: center;
      gap: 6px;
      transition: color 0.2s ease;
      white-space: nowrap;
    }

    .comp-main-navigation a:hover,
    .comp-main-navigation a:focus {
      color: var(--color-text-hover);
      outline: none;
    }

    .comp-main-navigation .dropdown-icon {
      width: 10px;
      height: 10px;
      fill: var(--color-arrow);
      transition: fill 0.2s ease;
      margin-top: 2px; /* Slight optical adjustment */
    }

    .comp-main-navigation a:hover .dropdown-icon,
    .comp-main-navigation a:focus .dropdown-icon {
      fill: var(--color-text-hover);
    }

    /* Mobile Fallback - Hiding desktop nav for mobile view */
    @media (max-width: 768px) {
      .comp-main-navigation ul {
        display: none;
      }
      .comp-main-navigation::after {
        content: '☰ Menu';
        color: var(--color-text-main);
        font-size: 16px;
        cursor: pointer;
        padding: 10px 0;
      }
    }
  </style>

  <nav aria-label="Main Navigation">
    <ul>
      <li><a href="#">Colors</a></li>
      <li><a href="#">Showroom</a></li>
      <li>
        <a href="#" aria-haspopup="true" aria-expanded="false">
          Systems
          <svg class="dropdown-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M7 10l5 5 5-5z"/>
          </svg>
        </a>
      </li>
      <li>
        <a href="#" aria-haspopup="true" aria-expanded="false">
          Resources
          <svg class="dropdown-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M7 10l5 5 5-5z"/>
          </svg>
        </a>
      </li>
      <li><a href="#">Find Licensed Contractors</a></li>
      <li><a href="#">About Us</a></li>
      <li>
        <a href="#" aria-haspopup="true" aria-expanded="false">
          Licensing Opportunities
          <svg class="dropdown-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M7 10l5 5 5-5z"/>
          </svg>
        </a>
      </li>
    </ul>
  </nav>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text-main: #555555`, `--color-text-hover: #23527c`, `--color-arrow: #808080`, `--bg-color: #ffffff`
- Spacing: `gap: 25px`, `padding: 15px 20px`
- Typography: `font-family: 'Open Sans', sans-serif`, `font-size: 14px`, `font-weight: 400`

---

## Page: Other

```html
<div class="comp-header">
  <style>
    .comp-header {
      --text-color: #4c4c4c;
      --border-color: #e7e7e7;
      --text-light: #808080;
      font-family: 'Open Sans', system-ui, -apple-system, sans-serif;
      background: #ffffff;
      border-bottom: 1px solid var(--border-color);
      width: 100%;
    }
    .comp-header-inner {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }
    .comp-header-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 20px;
    }
    .comp-header-logo {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    .comp-header-logo svg {
      height: 45px;
      width: auto;
    }
    .comp-header-tagline {
      font-style: italic;
      color: var(--text-light);
      font-size: 14px;
      font-weight: 300;
    }
    .comp-header-actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-header-search {
      display: flex;
      align-items: center;
      border: 1px solid var(--border-color);
      padding: 6px 12px;
      width: 200px;
    }
    .comp-header-search input {
      border: none;
      outline: none;
      font-size: 13px;
      width: 100%;
      color: var(--text-color);
    }
    .comp-header-search input::placeholder {
      color: var(--text-color);
      font-weight: 600;
    }
    .comp-header-search svg {
      width: 14px;
      height: 14px;
      fill: var(--text-color);
      margin-left: 5px;
    }
    .comp-header-login {
      font-size: 13px;
      color: var(--text-color);
      text-decoration: none;
    }
    .comp-header-nav {
      display: flex;
      gap: 30px;
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .comp-header-nav a {
      text-decoration: none;
      color: var(--text-color);
      font-size: 14px;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .comp-header-nav a:hover {
      color: #000000;
    }
    .comp-header-nav .has-dropdown::after {
      content: '▾';
      font-size: 10px;
      margin-top: 2px;
    }

    @media (max-width: 992px) {
      .comp-header-top {
        flex-direction: column;
        align-items: center;
        gap: 20px;
      }
      .comp-header-nav {
        flex-wrap: wrap;
        justify-content: center;
        gap: 15px;
      }
    }
    @media (max-width: 600px) {
      .comp-header-logo {
        flex-direction: column;
        text-align: center;
      }
    }
  </style>
  <div class="comp-header-inner">
    <div class="comp-header-top">
      <div class="comp-header-logo">
        <svg viewBox="0 0 200 50" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="50" fill="#3b3a3a"/>
          <text x="15" y="32" fill="white" font-family="sans-serif" font-size="24" font-weight="bold">CompanyLogo</text>
        </svg>
        <span class="comp-header-tagline">Realize the possibilities</span>
      </div>
      <div class="comp-header-actions">
        <div class="comp-header-search">
          <input type="text" placeholder="Search">
          <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        </div>
        <a href="#" class="comp-header-login">Login</a>
      </div>
    </div>
    <ul class="comp-header-nav">
      <li><a href="#">Colors</a></li>
      <li><a href="#">Showroom</a></li>
      <li><a href="#" class="has-dropdown">Systems</a></li>
      <li><a href="#" class="has-dropdown">Resources</a></li>
      <li><a href="#">Find Licensed Contractors</a></li>
      <li><a href="#">About Us</a></li>
      <li><a href="#" class="has-dropdown">Licensing Opportunities</a></li>
    </ul>
  </div>
</div>
```

```html
<div class="comp-hero-slider">
  <style>
    .comp-hero-slider {
      position: relative;
      width: 100%;
      overflow: hidden;
      background: #f0f0f0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-hero-slider img {
      width: 100%;
      height: auto;
      display: block;
      object-fit: cover;
      max-height: 600px;
    }
    .comp-hero-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 20px;
      opacity: 0.6;
      transition: opacity 0.3s ease;
      z-index: 10;
    }
    .comp-hero-arrow:hover {
      opacity: 1;
    }
    .comp-hero-arrow.left {
      left: 20px;
    }
    .comp-hero-arrow.right {
      right: 20px;
    }
    .comp-hero-arrow svg {
      width: 60px;
      height: 80px;
      fill: rgba(255, 255, 255, 0.8);
      filter: drop-shadow(0px 2px 4px rgba(0,0,0,0.3));
    }
    
    @media (max-width: 768px) {
      .comp-hero-arrow svg {
        width: 40px;
        height: 60px;
      }
      .comp-hero-arrow {
        padding: 10px;
      }
    }
  </style>
  <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80" alt="Modern interior with concrete flooring and stairs">
  <button class="comp-hero-arrow left" aria-label="Previous slide">
    <svg viewBox="0 0 24 24"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/></svg>
  </button>
  <button class="comp-hero-arrow right" aria-label="Next slide">
    <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 

---

## Page: Tablet-Dark.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --text-main: #3b3a3a;
      --text-light: #808080;
      --border-color: #e7e7e7;
      font-family: 'Open Sans', sans-serif;
      background: #fff;
      padding-top: 10px;
    }
    .comp-header-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      padding: 0 20px 15px 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-header-logo {
      flex: 1;
    }
    .comp-header-logo img {
      height: 40px;
      max-width: 100%;
    }
    .comp-header-center {
      flex: 2;
      text-align: center;
      padding-top: 5px;
    }
    .comp-header-tagline {
      font-style: italic;
      color: var(--text-light);
      font-size: 14px;
    }
    .comp-header-right {
      flex: 1;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 15px;
    }
    .comp-header-search {
      display: flex;
      align-items: center;
      border: 1px solid var(--border-color);
      padding: 5px 10px;
    }
    .comp-header-search input {
      border: none;
      outline: none;
      font-size: 13px;
      width: 80px;
      color: var(--text-main);
    }
    .comp-header-search svg {
      width: 14px;
      height: 14px;
      stroke: var(--text-main);
    }
    .comp-header-login {
      font-size: 13px;
      color: var(--text-main);
      text-decoration: none;
    }
    .comp-header-nav {
      display: flex;
      justify-content: center;
      gap: 25px;
      padding: 15px 20px;
      border-top: 1px solid var(--border-color);
      border-bottom: 1px solid var(--border-color);
      flex-wrap: wrap;
      max-width: 1200px;
      

---

## Page: Tablet-Light.Png

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, search
- **Tags:** logo, search-bar, main-nav, dropdown
- **Reusability:** high

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary: #6e2405;
      --text-main: #3b3a3a;
      --text-light: #808080;
      --border-color: #e7e7e7;
      --font-sans: 'Open Sans', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background: #ffffff;
      padding: 20px 40px 0;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-header-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 20px;
    }
    .comp-header-logo {
      display: flex;
      flex-direction: column;
    }
    .comp-header-logo img {
      height: 40px;
      width: auto;
    }
    .comp-header-tagline {
      font-style: italic;
      color: #b3b3b3;
      font-size: 14px;
      margin-left: 10px;
      margin-top: -5px;
    }
    .comp-header-actions {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    .comp-header-search {
      display: flex;
      align-items: center;
      border: 1px solid var(--border-color);
      padding: 5px 10px;
      border-radius: 2px;
    }
    .comp-header-search input {
      border: none;
      outline: none;
      font-size: 13px;
      color: var(--text-main);
      width: 150px;
    }
    .comp-header-search svg {
      width: 14px;
      height: 14px;
      fill: var(--text-main);
      cursor: pointer;
    }
    .comp-header-login {
      font-size: 13px;
      color: var(--text-main);
      text-decoration: none;
    }
    .comp-header-nav {
      border-top: 1px solid var(--border-color);
      padding: 15px 0;
      display: flex;
      gap: 25px;
      flex-wrap: wrap;
    }
    .comp-header-nav a {
      color: var(--text-light);
      text-decoration: none;
      font-size: 14px;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .comp-header-nav a:hover {
      color: var(--primary);
    }
    .comp-header-nav svg {
      width: 10px;
      height: 10px;
      fill: currentColor;
    }
    @media (max-width: 768px) {
      .comp-header {
        padding: 15px;
      }
      .comp-header-top {
        flex-direction: column;
        align-items: center;
        gap: 15px;
      }
      .comp-header-tagline {
        margin-left: 0;
        margin-top: 5px;
      }
      .comp-header-nav {
        justify-content: center;
      }
    }
  </style>
  
  <div class="comp-header-top">
    <div class="comp-header-logo">
      <!-- Placeholder for Logo -->
      <svg viewBox="0 0 200 40" style="height: 40px; width: 200px;">
        <text x="0" y="30" font-family="Arial Black, sans-serif" font-size="32" font-weight="900" fill="#3b3a3a" letter-spacing="-2">Bomanite</text>
        <path d="M0,5 L30,5 L30,15 L10,15 L10,25 L30,25 L30,35 L0,35 Z" fill="#3b3a3a" transform="translate(0, -2) scale(0.8)"/>
      </svg>
    </div>
    <div class="comp-header-tagline">Realize the possibilities</div>
    <div class="comp-header-actions">
      <div class="comp-header-search">
        <input type="text" placeholder="Search">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      </div>
      <a href="#" class="comp-header-login">Login</a>
    </div>
  </div>
  
  <div class="comp-header-nav">
    <a href="#">Colors</a>
    <a href="#">Showroom</a>
    <a href="#">Systems <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
    <a href="#">Resources <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
    <a href="#">Find Licensed Contractors</a>
    <a href="#">About Us</a>
    <a href="#">Licensing Opportunities <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
  </div>
</div>
```

### Hero Image Carousel
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** visual-impact
- **Tags:** carousel, full-width-image
- **Reusability:** medium

```html
<div class="comp-hero-carousel">
  <style>
    .comp-hero-carousel {
      position: relative;
      width: 100%;
      height: 400px;
      overflow: hidden;
      background-color: #f0f0f0;
    }
    .comp-hero-carousel img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }
    .comp-hero-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 60px;
      height: 100px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      opacity: 0.7;
      transition: opacity 0.3s;
    }
    .comp-hero-arrow:hover {
      opacity: 1;
    }
    .comp-hero-arrow-left {
      left: 20px;
    }
    .comp-hero-arrow-right {
      right: 20px;
    }
    .comp-hero-arrow svg {
      width: 40px;
      height: 60px;
      fill: rgba(255, 255, 255, 0.8);
      filter: drop-shadow(0px 2px 4px rgba(0,0,0,0.3));
    }
    @media (max-width: 768px) {
      .comp-hero-carousel {
        height: 250px;
      }
      .comp-hero-arrow {
        width: 40px;
        height: 60px;
      }
      .comp-hero-arrow svg {
        width: 30px;
        height: 40px;
      }
    }
  </style>
  
  <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="Architectural concrete courtyard with large decorative pots">
  
  <div class="comp-hero-arrow comp-hero-arrow-left">
    <svg viewBox="0 0 24 24"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/></svg>
  </div>
  <div class="comp-hero-arrow comp-hero-arrow-right">
    <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
  </div>
</div>
```

### Systems Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** hexagonal-grid, service-categories
- **Reusability:** high

```html
<div class="comp-systems-grid">
  <style>
    .comp-systems-grid {
      --text-main: #000000;
      --font-sans: 'Open Sans', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      max-width: 1200px;
      margin: 40px auto;
      padding: 0 20px;
      text-align: center;
    }
    .comp-systems-title {
      font-size: 18px;
      font-weight: 800;
      letter-spacing: 4px;
      text-transform: uppercase;
      color: var(--text-main);
      margin-bottom: 40px;
    }
    .comp-systems-container {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 20px;
    }
    .comp-system-item {
      width: 160px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-system-hex {
      width: 150px;
      height: 150px;
      clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
      background-color: #e0e0e0;
      margin-bottom: 15px;
      overflow: hidden;
    }
    .comp-system-hex img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-system-label {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-system-logo {
      height: 20px;
      margin-bottom: 5px;
    }
    .comp-system-text {
      font-size: 12px;
      font-weight: 800;
      text-transform: uppercase;
      line-height: 1.2;
      color: var(--text-main);
    }
    @media (max-width: 768px) {
      .comp-systems-title {
        font-size: 16px;
        letter-spacing: 2px;
      }
      .comp-system-item {
        width: 130px;
      }
      .comp-system-hex {
        width: 120px;
        height: 120px;
      }
    }
  </style>
  
  <h2 class="comp-systems-title">Bomanite Architectural Concrete Systems</h2>
  
  <div class="comp-systems-container">
    <!-- Item 1 -->
    <div class="comp-system-item">
      <div class="comp-system-hex">
        <img src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Imprint Systems">
      </div>
      <div class="comp-system-label">
        <svg viewBox="0 0 100 20" class="comp-system-logo"><text x="0" y="15" font-family="Arial Black" font-size="16" font-weight="900" fill="#000">Bomanite</text></svg>
        <div class="comp-system-text">IMPRINT<br>SYSTEMS</div>
      </div>
    </div>
    <!-- Item 2 -->
    <div class="comp-system-item">
      <div class="comp-system-hex">
        <img src="https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Exposed Aggregate Systems">
      </div>
      <div class="comp-system-label">
        <svg viewBox="0 0 100 20" class="comp-system-logo"><text x="0" y="15" font-family="Arial Black" font-size="16" font-weight="900" fill="#000">Bomanite</text></svg>
        <div class="comp-system-text">EXPOSED<br>AGGREGATE<br>SYSTEMS</div>
      </div>
    </div>
    <!-- Item 3 -->
    <div class="comp-system-item">
      <div class="comp-system-hex">
        <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Toppings Systems">
      </div>
      <div class="comp-system-label">
        <svg viewBox="0 0 100 20" class="comp-system-logo"><text x="0" y="15" font-family="Arial Black" font-size="16" font-weight="900" fill="#000">Bomanite</text></svg>
        <div class="comp-system-text">TOPPINGS<br>SYSTEMS</div>
      </div>
    </div>
    <!-- Item 4 -->
    <div class="comp-system-item">
      <div class="comp-system-hex">
        <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Custom Polishing Systems">
      </div>
      <div class="comp-system-label">
        <svg viewBox="0 0 100 20" class="comp-system-logo"><text x="0" y="15" font-family="Arial Black" font-size="16" font-weight="900" fill="#000">Bomanite</text></svg>
        <div class="comp-system-text">CUSTOM<br>POLISHING<br>SYSTEMS</div>
      </div>
    </div>
    <!-- Item 5 -->
    <div class="comp-system-item">
      <div class="comp-system-hex">
        <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Grasscrete Systems">
      </div>
      <div class="comp-system-label">
        <svg viewBox="0 0 100 20" class="comp-system-logo"><text x="0" y="15" font-family="Arial Black" font-size="16" font-weight="900" fill="#000">Bomanite</text></svg>
        <div class="comp-system-text">GRASSCRETE®<br>SYSTEMS</div>
      </div>
    </div>
  </div>
</div>
```

### About Section
- **Category:** Trust-Building
- **Position:** mid page
- **Conversion Function:** education, credibility
- **Tags:** text-block, floating-action
- **Reusability:** medium

```html
<div class="comp-about-section">
  <style>
    .comp-about-section {
      --primary: #6e2405;
      --text-main: #3b3a3a;
      --text-light: #808080;
      --font-sans: 'Open Sans', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 20px;
      position: relative;
      border-top: 1px solid #e7e7e7;
    }
    .comp-about-title {
      font-size: 19px;
      font-weight: 600;
      color: var(--text-main);
      margin-bottom: 15px;
      line-height: 1.3;
      max-width: 900px;
    }
    .comp-about-text {
      font-size: 14px;
      font-weight: 300;
      color: var(--text-light);
      line-height: 1.6;
      margin-bottom: 25px;
      max-width: 1000px;
    }
    .comp-about-btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 10px 25px;
      text-decoration: none;
      font-size: 14px;
      border-radius: 2px;
      transition: background-color 0.3s;
    }
    .comp-about-btn:hover {
      background-color: #521a03;
    }
    .comp-about-floating-icon {
      position: absolute;
      right: 0;
      top: 40px;
      width: 50px;
      height: 50px;
      background-color: #f5f5f5;
      border: 1px solid #ddd;
      border-right: none;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: -2px 2px 5px rgba(0,0,0,0.1);
      cursor: pointer;
    }
    .comp-about-floating-icon svg {
      width: 30px;
      height: 30px;
      fill: #23527c;
    }
    @media (max-width: 768px) {
      .comp-about-floating-icon {
        display: none; /* Hide on small screens to prevent overlap */
      }
    }
  </style>
  
  <h3 class="comp-about-title">Since the mid 1950's, Bomanite has remained the most recognized decorative concrete systems brand.</h3>
  <p class="comp-about-text">Learn more about the ongoing legacy, the history, and the brand that started it all. With our network of thousands of licensed professionals, Bomanite is the only brand in the United States and Canada with the products, systems, technology, training and tools to get the job done...</p>
  <a href="#" class="comp-about-btn">Learn More</a>
  
  <div class="comp-about-floating-icon">
    <svg viewBox="0 0 24 24"><path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>
  </div>
</div>
```

### Feature Section (Pros Know)
- **Category:** Feature Block
- **Position:** mid page
- **Conversion Function:** lead-gen, trust-building
- **Tags:** image-left, call-to-action
- **Reusability:** high

```html
<div class="comp-feature-section">
  <style>
    .comp-feature-section {
      --primary: #6e2405;
      --text-main: #000000;
      --text-light: #808080;
      --font-sans: 'Open Sans', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 20px;
      display: flex;
      gap: 40px;
      align-items: center;
    }
    .comp-feature-image {
      flex: 0 0 35%;
    }
    .comp-feature-image img {
      width: 100%;
      height: auto;
      display: block;
    }
    .comp-feature-content {
      flex: 1;
    }
    .comp-feature-title {
      font-size: 19px;
      font-weight: 600;
      color: var(--text-main);
      margin-bottom: 15px;
    }
    .comp-feature-text {
      font-size: 14px;
      font-weight: 300;
      color: var(--text-light);
      line-height: 1.6;
      margin-bottom: 25px;
    }
    .comp-feature-btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 10px 25px;
      text-decoration: none;
      font-size: 14px;
      border-radius: 2px;
      transition: background-color 0.3s;
    }
    .comp-feature-btn:hover {
      background-color: #521a03;
    }
    @media (max-width: 768px) {
      .comp-feature-section {
        flex-direction: column;
        align-items: flex-start;
      }
      .comp-feature-image {
        flex: 0 0 auto;
        width: 100%;
        max-width: 400px;
      }
    }
  </style>
  
  <div class="comp-feature-image">
    <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Professionals reviewing blueprints">
  </div>
  <div class="comp-feature-content">
    <h3 class="comp-feature-title">The Pros Know to Never Compromise on Quality</h3>
    <p class="comp-feature-text">When it comes to concrete, from commercial, residential or municipal projects, Bomanite has got you covered, and only Bomanite licensed professionals can offer..</p>
    <a href="#" class="comp-feature-btn">Find Contractors</a>
  </div>
</div>
```

### Blog / Project List
- **Category:** Content Feed
- **Position:** lower page
- **Conversion Function:** education, social-proof
- **Tags:** blog-list, project-showcase
- **Reusability:** high

```html
<div class="comp-blog-list">
  <style>
    .comp-blog-list {
      --text-main: #000000;
      --text-light: #808080;
      --border-color: #e7e7e7;
      --font-sans: 'Open Sans', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 20px;
      border-top: 1px solid var(--border-color);
    }
    .comp-blog-item {
      margin-bottom: 50px;
    }
    .comp-blog-item-flex {
      display: flex;
      gap: 30px;
      align-items: flex-start;
    }
    .comp-blog-title {
      font-size: 19px;
      font-weight: 600;
      color: var(--text-main);
      margin-bottom: 5px;
    }
    .comp-blog-date {
      font-size: 13px;
      color: var(--text-light);
      margin-bottom: 15px;
    }
    .comp-blog-excerpt {
      font-size: 14px;
      font-weight: 300;
      color: var(--text-light);
      line-height: 1.6;
      margin-bottom: 20px;
    }
    .comp-blog-btn {
      display: inline-block;
      background-color: transparent;
      color: #3b3a3a;
      border: 1px solid #cbcbcb;
      padding: 8px 20px;
      text-decoration: none;
      font-size: 13px;
      transition: all 0.3s;
    }
    .comp-blog-btn:hover {
      background-color: #f5f5f5;
      border-color: #3b3a3a;
    }
    .comp-blog-image {
      flex: 0 0 35%;
      max-width: 350px;
    }
    .comp-blog-image img {
      width: 100%;
      height: auto;
      display: block;
    }
    .comp-blog-content {
      flex: 1;
    }
    @media (max-width: 768px) {
      .comp-blog-item-flex {
        flex-direction: column;
      }
      .comp-blog-image {
        flex: 0 0 auto;
        width: 100%;
        max-width: 100%;
      }
    }
  </style>
  
  <!-- Article 1 -->
  <div class="comp-blog-item">
    <h3 class="comp-blog-title">The Art of Zen: Bomanite Sandscape® at Enso Zen Apartments</h3>
    <div class="comp-blog-date">February 27, 2026</div>
    <p class="comp-blog-excerpt">Architectural Excellence in Denver: The Enso Zen Project Overview Project Scope: Bomanite Licensee: Colorado Hardscapes Project Name: Enso Zen Apartments Bomanite System: Bomanite Exposed Aggregate Systems Bomanite Exposed Aggregate System: Bomanite Sandscape® Texture and Bomanite Sandscape Refined Project Owner: Weins Development Group Architect: N/A General Contractor: Bristlecone Construction Square Footage: 3,769 SF Type: Architectural decorative [...]</p>
    <a href="#" class="comp-blog-btn">Read Blog</a>
  </div>

  <!-- Article 2 -->
  <div class="comp-blog-item comp-blog-item-flex">
    <div class="comp-blog-image">
      <img src="https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Museum interior with statues">
    </div>
    <div class="comp-blog-content">
      <h3 class="comp-blog-title">Monolithic Reality at the Crow Museum</h3>
      <div class="comp-blog-date">February 4, 2026</div>
      <p class="comp-blog-excerpt">Masterpiece in the Making at the Crow Museum of Asian Art Project Scope: Bomanite Licensee: Texas Bomanite Project Name: Crow Museu</p>
      <a href="#" class="comp-blog-btn">Read Blog</a>
    </div>
  </div>
</div>
```

### Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, contact, social
- **Tags:** multi-column, social-links, newsletter
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-color: #dad8c6;
      --text-main: #000000;
      --primary: #6e2405;
      --font-sans: 'Open Sans', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg-color);
      padding: 40px 20px;
    }
    .comp-footer-grid {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 30px;
    }
    .comp-footer-col h4 {
      font-size: 13px;
      font-weight: 600;
      color: var(--text-main);
      margin-bottom: 15px;
      margin-top: 0;
    }
    .comp-footer-col ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .comp-footer-col li {
      margin-bottom: 8px;
    }
    .comp-footer-col a {
      color: var(--text-main);
      text-decoration: none;
      font-size: 13px;
      font-weight: 600;
    }
    .comp-footer-col a:hover {
      text-decoration: underline;
    }
    .comp-footer-text {
      font-size: 13px;
      color: var(--text-main);
      font-weight: 600;
      line-height: 1.5;
      margin-bottom: 5px;
    }
    .comp-footer-social {
      display: grid;
      grid-template-columns: repeat(2, 35px);
      gap: 10px;
    }
    .comp-footer-social a {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 35px;
      height: 35px;
      background-color: #ffffff;
      border-radius: 2px;
    }
    .comp-footer-social svg {
      width: 18px;
      height: 18px;
      fill: #b3b3b3;
      transition: fill 0.3s;
    }
    .comp-footer-social a:hover svg {
      fill: var(--primary);
    }
    .comp-footer-btn {
      display: block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 10px 15px;
      text-align: center;
      text-decoration: none;
      font-size: 13px;
      margin-bottom: 15px;
      border-radius: 2px;
    }
    .comp-footer-btn:hover {
      background-color: #521a03;
      text-decoration: none;
    }
    .comp-footer-admin-link {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 13px;
      color: var(--text-main);
      text-decoration: none;
      margin-bottom: 5px;
      font-weight: 600;
    }
    .comp-footer-admin-link svg {
      width: 12px;
      height: 12px;
      fill: currentColor;
    }
    .comp-footer-copy {
      font-size: 13px;
      color: var(--text-main);
      margin-top: 15px;
      font-weight: 600;
    }
    .comp-footer-credit {
      font-size: 13px;
      color: #767769;
      margin-top: 10px;
    }
    @media (max-width: 900px) {
      .comp-footer-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 600px) {
      .comp-footer-grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
  
  <div class="comp-footer-grid">
    <!-- Column 1 -->
    <div class="comp-footer-col">
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">Privacy Policy</a></li>
        <li><a href="#">Terms and Conditions</a></li>
      </ul>
    </div>
    
    <!-- Column 2 -->
    <div class="comp-footer-col">
      <h4>Contact Us</h4>
      <div class="comp-footer-text">Corporate Headquarters:</div>
      <div class="comp-footer-text">34501 East Quincy Ave.</div>
      <div class="comp-footer-text">Building 28</div>
      <div class="comp-footer-text">Watkins, CO 80137</div>
      <div class="comp-footer-text">303-369-1115</div>
      <div class="comp-footer-text">imagine@bomanite.com</div>
    </div>
    
    <!-- Column 3 -->
    <div class="comp-footer-col">
      <h4>Follow Us</h4>
      <div class="comp-footer-social">
        <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z"/></svg></a>
        <a href="#" aria-label="Twitter"><svg viewBox="0 0 24 24"><path d="M22.46 6C21.69 6.35 20.86 6.58 20 6.69C20.88 6.16 21.56 5.32 21.88 4.31C21.05 4.81 20.13 5.16 19.16 5.36C18.37 4.5 17.26 4 16 4C13.65 4 11.73 5.92 11.73 8.29C11.73 8.63 11.77 8.96 11.84 9.27C8.28 9.09 5.11 7.38 3 4.79C2.63 5.42 2.42 6.16 2.42 6.94C2.42 8.43 3.17 9.75 4.33 10.5C3.62 10.5 2.96 10.3 2.38 10V10.03C2.38 12.11 3.86 13.85 5.82 14.24C5.46 14.34 5.08 14.39 4.69 14.39C4.42 14.39 4.15 14.36 3.89 14.31C4.43 16.01 6.01 17.26 7.89 17.29C6.43 18.45 4.58 19.13 2.56 19.13C2.22 19.13 1.88 19.11 1.54 19.07C3.44 20.29 5.7 21 8.12 21C16.01 21 20.33 14.46 20.33 8.79C20.33 8.6 20.33 8.42 20.32 8.23C21.16 7.63 21.88 6.87 22.46 6Z"/></svg></a>
        <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14 9.94 13.4 10.6 13 11.2V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"/></svg></a>
        <a href="#" aria-label="Pinterest"><svg viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.951-7.252 4.168 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.624 0 12.017 0z"/></svg></a>
        <a href="#" aria-label="Houzz"><svg viewBox="0 0 24 24"><path d="M1.27 0V7.127H8.4V0H1.27ZM15.6 0V7.127H22.73V0H15.6ZM8.4 7.127V14.254H15.6V7.127H8.4ZM1.27 14.254V24H8.4V14.254H1.27ZM15.6 14.254V24H22.73V14.254H15.6Z"/></svg></a>
        <a href="#" aria-label="WordPress"><svg viewBox="0 0 24 24"><path d="M12.158 12.786l-2.698 7.84c.806.236 1.657.365 2.54.365 1.047 0 2.05-.18 2.986-.51-.024-.037-.046-.078-.065-.123l-2.763-7.572zm9.283-3.52c0 1.25-.24 2.41-.65 3.42l-4.52 12.35c3.67-1.93 6.17-5.75 6.17-10.17 0-1.95-.53-3.77-1.45-5.32-.01.01-.01.02-.02.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03.03-.01.01-.02.02-.03

---

## Page: Wide-Dark.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --text-main: #3b3a3a;
      --text-light: #808080;
      --border-color: #e7e7e7;
      --bg-main: #ffffff;
      font-family: 'Open Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-main);
      border-bottom: 1px solid var(--border-color);
      padding: 20px 0;
    }
    .comp-header .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
    .comp-header .logo-area {
      display: flex;
      flex-direction: column;
    }
    .comp-header .logo-text {
      font-size: 36px;
      font-weight: 800;
      color: #000000;
      line-height: 1;
      letter-spacing: -1px;
      text-transform: capitalize;
    }
    .comp-header .logo-tagline {
      font-size: 13px;
      color: var(--text-light);
      font-style: italic;
      margin-top: 4px;
    }
    .comp-header .nav-area {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
    }
    .comp-header .top-bar {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 15px;
    }
    .comp-header .search-container {
      display: flex;
      align-items: center;
      border: 1px solid var(--border-color);
      padding: 4px 8px;
      font-size: 13px;
      color: var(--text-main);
      background-color: #fff;
    }
    .comp-header .search-container svg {
      width: 12px;
      height: 12px;
      margin-left: 8px;
      stroke: currentColor;
    }
    .comp-header .login-link {
      font-size: 13px;
      color: var(--text-main);
      text-decoration: none;
    }
    .comp-header .main-nav {
      display: flex;
      gap: 25px;
    }
    .comp-header .main-nav a {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-main);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .comp-header .main-nav a:hover {
      color: #000000;
    }
    .comp-header .has-dropdown::after {
      content: "";
      display: inline-block;
      width: 0;
      height: 0;
      border-left: 4px solid transparent;
      border-right: 4px solid transparent;
      border-top: 4px solid var(--text-light);
      margin-top: 2px;
    }
    @media (max-width: 900px) {
      .comp-header .container {
        flex-direction: column;
        align-items: center;
        gap: 20px;
      }
      .comp-header .nav-area {
        align-items: center;
      }
      .comp-header .main-nav {
        flex-wrap: wrap;
        justify-content: center;
      }
    }
  </style>
  <div class="container">
    <div class="logo-area">
      <div class="logo-text">[Company Name]</div>
      <div class="logo-tagline">Realize the possibilities</div>
    </div>
    <div class="nav-area">
      <div class="top-bar">
        <div class="search-container">
          Search
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21

---

## Page: Wide-Light.Png

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** desktop-nav, search-bar, logo
- **Reusability:** high

```html
<div class="comp-header">
  <style>
    .comp-header {
      --text-main: #3b3a3a;
      --text-light: #808080;
      --border-color: #e7e7e7;
      font-family: 'Open Sans', system-ui, -apple-system, sans-serif;
      background: #ffffff;
      border-bottom: 1px solid var(--border-color);
      width: 100%;
    }
    .comp-header-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px 20px 10px;
    }
    .comp-header-logo {
      display: flex;
      align-items: baseline;
      gap: 10px;
      text-decoration: none;
    }
    .comp-header-logo-text {
      font-size: 36px;
      font-weight: 800;
      color: #000;
      letter-spacing: -1px;
    }
    .comp-header-logo-tagline {
      font-size: 14px;
      color: var(--text-light);
      font-style: italic;
      font-weight: 300;
    }
    .comp-header-actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-header-search {
      display: flex;
      align-items: center;
      border: 1px solid #e7e7e7;
      padding: 5px 10px;
      background: #fff;
    }
    .comp-header-search input {
      border: none;
      outline: none;
      font-size: 13px;
      width: 120px;
      color: var(--text-main);
    }
    .comp-header-search input::placeholder {
      color: #000;
      font-weight: 600;
    }
    .comp-header-search svg {
      width: 12px;
      height: 12px;
      fill: #000;
    }
    .comp-header-login {
      font-size: 13px;
      color: var(--text-light);
      text-decoration: none;
      font-weight: 300;
    }
    .comp-header-nav {
      max-width: 1200px;
      margin: 0 auto;
      padding: 10px 20px 20px;
      display: flex;
      gap: 30px;
    }
    .comp-header-nav a {
      text-decoration: none;
      color: var(--text-light);
      font-size: 13px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 5px;
      text-transform: capitalize;
    }
    .comp-header-nav a:hover {
      color: #000;
    }
    .comp-header-nav-caret {
      font-size: 8px;
      color: #b3b3b3;
    }
    @media (max-width: 768px) {
      .comp-header-top {
        flex-direction: column;
        align-items: center;
        gap: 15px;
      }
      .comp-header-nav {
        flex-wrap: wrap;
        justify-content: center;
        gap: 15px;
      }
    }
  </style>
  <div class="comp-header-top">
    <a href="#" class="comp-header-logo">
      <span class="comp-header-logo-text">[Company Name]</span>
      <span class="comp-header-logo-tagline">Realize the possibilities</span>
    </a>
    <div class="comp-header-actions">
      <div class="comp-header-search">
        <input type="text" placeholder="Search">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      </div>
      <a href="#" class="comp-header-login">Login</a>
    </div>
  </div>
  <nav class="comp-header-nav">
    <a href="#">Colors</a>
    <a href="#">Showroom</a>
    <a href="#">Systems <span class="comp-header-nav-caret">▼</span></a>
    <a href="#">Resources <span class="comp-header-nav-caret">▼</span></a>
    <a href="#">Find Licensed Contractors</a>
    <a href="#">About Us</a>
    <a href="#">Licensing Opportunities <span class="comp-header-nav-caret">▼</span></a>
  </nav>
</div>
```

### Hero Image Carousel
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** visual-engagement
- **Tags:** carousel, full-width-image
- **Reusability:** medium

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      position: relative;
      width: 100%;
      height: 450px;
      overflow: hidden;
      background-color: #f0f0f0;
    }
    .comp-hero img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-hero-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(255, 255, 255, 0.3);
      border: none;
      width: 60px;
      height: 120px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.3s;
    }
    .comp-hero-arrow:hover {
      background: rgba(255, 255, 255, 0.6);
    }
    .comp-hero-arrow.left {
      left: 0;
    }
    .comp-hero-arrow.right {
      right: 0;
    }
    .comp-hero-arrow svg {
      width: 40px;
      height: 40px;
      fill: #ffffff;
      filter: drop-shadow(0px 0px 2px rgba(0,0,0,0.5));
    }
    @media (max-width: 768px) {
      .comp-hero {
        height: 250px;
      }
      .comp-hero-arrow {
        width: 40px;
        height: 80px;
      }
    }
  </style>
  <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1920&q=80" alt="Architectural concrete plaza with decorative spheres">
  <button class="comp-hero-arrow left" aria-label="Previous image">
    <svg viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
  </button>
  <button class="comp-hero-arrow right" aria-label="Next image">
    <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
  </button>
</div>
```

### Systems Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, navigation
- **Tags:** hexagonal-grid, service-categories
- **Reusability:** medium

```html
<div class="comp-systems">
  <style>
    .comp-systems {
      max-width: 1200px;
      margin: 60px auto;
      text-align: center;
      font-family: 'Open Sans', system-ui, -apple-system, sans-serif;
      padding: 0 20px;
    }
    .comp-systems h2 {
      font-size: 18px;
      font-weight: 800;
      letter-spacing: 4px;
      text-transform: uppercase;
      margin-bottom: 50px;
      color: #000000;
    }
    .comp-systems-grid {
      display: flex;
      justify-content: center;
      gap: 15px;
      flex-wrap: wrap;
    }
    .comp-systems-item {
      width: 180px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-systems-hex {
      width: 180px;
      height: 208px; /* approx width * 1.154 for perfect hex */
      clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
      overflow: hidden;
      margin-bottom: 20px;
      background-color: #f5f5f5;
    }
    .comp-systems-hex img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-systems-brand {
      font-size: 16px;
      font-weight: 800;
      color: #000;
      margin-bottom: 2px;
      letter-spacing: -0.5px;
    }
    .comp-systems-title {
      font-size: 12px;
      font-weight: 800;
      text-transform: uppercase;
      line-height: 1.2;
      color: #000;
    }
    @media (max-width: 900px) {
      .comp-systems-grid {
        gap: 20px;
      }
    }
  </style>
  <h2>[Company Name] Architectural Concrete Systems</h2>
  <div class="comp-systems-grid">
    <div class="comp-systems-item">
      <div class="comp-systems-hex">
        <img src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=300&q=80" alt="Imprint Systems">
      </div>
      <div class="comp-systems-brand">[Company Name]</div>
      <div class="comp-systems-title">IMPRINT<br>SYSTEMS</div>
    </div>
    <div class="comp-systems-item">
      <div class="comp-systems-hex">
        <img src="https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=300&q=80" alt="Exposed Aggregate Systems">
      </div>
      <div class="comp-systems-brand">[Company Name]</div>
      <div class="comp-systems-title">EXPOSED<br>AGGREGATE<br>SYSTEMS</div>
    </div>
    <div class="comp-systems-item">
      <div class="comp-systems-hex">
        <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=300&q=80" alt="Toppings Systems">
      </div>
      <div class="comp-systems-brand">[Company Name]</div>
      <div class="comp-systems-title">TOPPINGS<br>SYSTEMS</div>
    </div>
    <div class="comp-systems-item">
      <div class="comp-systems-hex">
        <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=300&q=80" alt="Custom Polishing Systems">
      </div>
      <div class="comp-systems-brand">[Company Name]</div>
      <div class="comp-systems-title">CUSTOM<br>POLISHING<br>SYSTEMS</div>
    </div>
    <div class="comp-systems-item">
      <div class="comp-systems-hex">
        <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=300&q=80" alt="Grasscrete Systems">
      </div>
      <div class="comp-systems-brand">[Company Name]</div>
      <div class="comp-systems-title">GRASSCRETE®<br>SYSTEMS</div>
    </div>
  </div>
</div>
```

### About & Pros Section
- **Category:** Content Section
- **Position:** mid page
- **Conversion Function:** trust-building, lead-gen
- **Tags:** split-layout, cta-buttons
- **Reusability:** high

```html
<div class="comp-about-pros">
  <style>
    .comp-about-pros {
      --primary: #6e2405;
      --text-dark: #3b3a3a;
      --text-light: #808080;
      --border: #e7e7e7;
      max-width: 1200px;
      margin: 0 auto;
      padding: 50px 20px;
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      font-family: 'Open Sans', system-ui, -apple-system, sans-serif;
    }
    .comp-about-pros-col {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }
    .comp-about-pros h3 {
      font-size: 19px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 15px 0;
      line-height: 1.3;
    }
    .comp-about-pros p {
      font-size: 14px;
      font-weight: 300;
      color: var(--text-light);
      line-height: 1.6;
      margin: 0 0 25px 0;
    }
    .comp-about-pros .btn {
      background-color: var(--primary);
      color: #ffffff;
      padding: 10px 25px;
      text-decoration: none;
      font-size: 13px;
      font-weight: 600;
      border-radius: 2px;
      border: none;
      cursor: pointer;
      display: inline-block;
    }
    .comp-about-pros-split {
      display: flex;
      gap: 25px;
    }
    .comp-about-pros-split img {
      width: 220px;
      height: 180px;
      object-fit: cover;
    }
    .comp-about-pros-split-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }
    @media (max-width: 900px) {
      .comp-about-pros {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      .comp-about-pros-split {
        flex-direction: column;
      }
      .comp-about-pros-split img {
        width: 100%;
        height: auto;
      }
    }
  </style>
  <div class="comp-about-pros-col">
    <h3>Since the mid 1950's, [Company Name] has remained the most recognized decorative concrete systems brand.</h3>
    <p>Learn more about the ongoing legacy, the history, and the brand that started it all. With our network of thousands of licensed professionals, [Company Name] is the only brand in the United States and Canada with the products, systems, technology, training and tools to get the job done...</p>
    <a href="#" class="btn">Learn More</a>
  </div>
  <div class="comp-about-pros-split">
    <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=400&q=80" alt="Professionals reviewing blueprints">
    <div class="comp-about-pros-split-content">
      <h3>The Pros Know to Never Compromise on Quality</h3>
      <p>When it comes to concrete, from commercial, residential or municipal projects, [Company Name] has got you covered, and only [Company Name] licensed professionals can offer..</p>
      <a href="#" class="btn">Find Contractors</a>
    </div>
  </div>
</div>
```

### Blog & Projects Section
- **Category:** Content Section
- **Position:** mid page
- **Conversion Function:** education, social-proof
- **Tags:** blog-preview, project-showcase
- **Reusability:** high

```html
<div class="comp-blog-projects">
  <style>
    .comp-blog-projects {
      --text-dark: #3b3a3a;
      --text-light: #808080;
      --border: #cbcbcb;
      max-width: 1200px;
      margin: 50px auto;
      padding: 0 20px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      font-family: 'Open Sans', system-ui, -apple-system, sans-serif;
    }
    .comp-blog-projects-col {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }
    .comp-blog-projects h3 {
      font-size: 19px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 10px 0;
      line-height: 1.3;
    }
    .comp-blog-projects .date {
      font-size: 13px;
      color: var(--text-light);
      margin-bottom: 15px;
      font-weight: 300;
    }
    .comp-blog-projects p {
      font-size: 14px;
      font-weight: 300;
      color: var(--text-light);
      line-height: 1.6;
      margin: 0 0 25px 0;
    }
    .comp-blog-projects .btn-outline {
      background-color: transparent;
      color: var(--text-light);
      padding: 8px 25px;
      text-decoration: none;
      font-size: 13px;
      border: 1px solid var(--border);
      border-radius: 2px;
      display: inline-block;
    }
    .comp-blog-projects-split {
      display: flex;
      gap: 25px;
    }
    .comp-blog-projects-split img {
      width: 220px;
      height: 280px;
      object-fit: cover;
    }
    .comp-blog-projects-split-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }
    @media (max-width: 900px) {
      .comp-blog-projects {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      .comp-blog-projects-split {
        flex-direction: column;
      }
      .comp-blog-projects-split img {
        width: 100%;
        height: auto;
      }
    }
  </style>
  <div class="comp-blog-projects-col">
    <h3>The Art of Zen: [Company Name] Sandscape® at Enso Zen Apartments</h3>
    <div class="date">February 27, 2026</div>
    <p>Architectural Excellence in Denver: The Enso Zen Project Overview Project Scope: [Company Name] Licensee: Colorado Hardscapes Project Name: Enso Zen Apartments [Company Name] System: [Company Name] Exposed Aggregate Systems [Company Name] Exposed Aggregate System: [Company Name] Sandscape® Texture and [Company Name] Sandscape Refined Project Owner: Weins Development Group Architect: N/A General Contractor: Bristlecone Construction Square Footage: 3,769 SF Type: Architectural decorative [...]</p>
    <a href="#" class="btn-outline">Read Blog</a>
  </div>
  <div class="comp-blog-projects-split">
    <img src="https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=400&q=80" alt="Museum exhibit with concrete flooring">
    <div class="comp-blog-projects-split-content">
      <h3>Monolithic Reality at the Crow Museum</h3>
      <div class="date">February 4, 2026</div>
      <p>Masterpiece in the Making at the Crow Museum of Asian Art Project Scope: [Company Name] Licensee: Texas [Company Name] Project Name: Crow Museu</p>
      <a href="#" class="btn-outline">Read Blog</a>
    </div>
  </div>
</div>
```

### Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, contact, social-proof
- **Tags:** multi-column, newsletter-signup, social-links
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-gradient: linear-gradient(rgb(218, 215, 198) 0%, rgb(186, 183, 168) 100%);
      --text-color: #000000;
      --primary: #6e2405;
      background-image: var(--bg-gradient);
      padding: 50px 20px;
      font-family: 'Open Sans', system-ui, -apple-system, sans-serif;
      color: var(--text-color);
    }
    .comp-footer-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1.5fr 1.5fr 1fr;
      gap: 40px;
    }
    .comp-footer h4 {
      font-size: 13px;
      font-weight: 800;
      margin: 0 0 15px 0;
      color: var(--text-color);
    }
    .comp-footer ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .comp-footer li {
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 8px;
    }
    .comp-footer a {
      color: var(--text-color);
      text-decoration: none;
    }
    .comp-footer p {
      font-size: 13px;
      font-weight: 600;
      margin: 0 0 5px 0;
      line-height: 1.5;
    }
    .comp-footer-social {
      display: grid;
      grid-template-columns: repeat(3, 30px);
      gap: 8px;
      margin-bottom: 25px;
    }
    .comp-footer-social a {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      background: #ffffff;
      border-radius: 2px;
    }
    .comp-footer-social svg {
      width: 16px;
      height: 16px;
      fill: #bab7a8;
    }
    .comp-footer-btn {
      background-color: var(--primary);
      color: #ffffff;
      border: none;
      padding: 10px 15px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      width: 100%;
      text-align: left;
      margin-bottom: 20px;
      border-radius: 2px;
    }
    .comp-footer-admin-links {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .comp-footer-admin-links a {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-weight: 600;
    }
    .comp-footer-admin-links svg {
      width: 14px;
      height: 14px;
      fill: var(--text-color);
    }
    .comp-footer-copy {
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 10px;
    }
    .comp-footer-credit {
      font-size: 13px;
      font-weight: 300;
      color: #555555;
    }
    @media (max-width: 768px) {
      .comp-footer-inner {
        grid-template-columns: 1fr;
        gap: 30px;
      }
    }
  </style>
  <div class="comp-footer-inner">
    <div>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">Privacy Policy</a></li>
        <li><a href="#">Terms and Conditions</a></li>
      </ul>
    </div>
    <div>
      <h4>Contact Us</h4>
      <p><strong>Corporate Headquarters:</strong><br>
      34501 East Quincy Ave.<br>
      Building 28<br>
      Watkins, CO 80137<br>
      303-369-1115<br>
      imagine@[company].com</p>
    </div>
    <div>
      <h4>Follow Us</h4>
      <div class="comp-footer-social">
        <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3 10.5h-1.5v7h-3v-7H9v-2.5h1.5v-1.5c0-2.28 1.22-3.5 3.5-3.5h2v2.5h-1.25c-1.02 0-1.25.5-1.25 1.25v1.25H15l-.5 2.5z"/></svg></a>
        <a href="#" aria-label="Twitter"><svg viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.05c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/></svg></a>
        <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg></a>
        <a href="#" aria-label="Pinterest"><svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.25 2.66 7.9 6.44 9.34-.09-.78-.18-1.98.04-2.84.2-.79 1.28-5.45 1.28-5.45s-.33-.65-.33-1.62c0-1.52.88-2.65 1.98-2.65.94 0 1.39.7 1.39 1.55 0 .94-.6 2.35-.91 3.65-.26 1.09.55 1.98 1.62 1.98 1.95 0 3.44-2.05 3.44-5.01 0-2.62-1.88-4.45-4.57-4.45-3.1 0-4.92 2.33-4.92 4.73 0 .94.36 1.95.81 2.5.09.11.1.2.07.31-.09.38-.3 1.22-.34 1.4-.05.2-.18.24-.39.15-1.45-.65-2.36-2.69-2.36-4.33 0-3.53 2.56-6.77 7.4-6.77 3.89 0 6.91 2.77 6.91 6.47 0 3.87-2.44 6.98-5.83 6.98-1.14 0-2.21-.59-2.58-1.29l-.7 2.67c-.25.97-.93 2.18-1.39 2.92 1.13.35 2.32.53 3.55.53 5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg></a>
        <a href="#" aria-label="Houzz"><svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H8v-5h3v5zm0-6H8V7h3v3zm5 6h-3v-5h3v5zm0-6h-3V7h3v3z"/></svg></a>
        <a href="#" aria-label="WordPress"><svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 