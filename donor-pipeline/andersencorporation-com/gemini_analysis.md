# Reconstructed assets for andersencorporation-com (20 pages)

## Page: Button-Default-0.Png

### Search Icon Button
- **Category:** Navigation
- **Position:** Header / Navigation Bar
- **Conversion Function:** navigation, search
- **Tags:** icon-button, search, circular, utility
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-search-icon-button">
  <style>
    .comp-search-icon-button {
      /* Design Tokens */
      --btn-bg: #f8f6f4; /* Maps to --color-light-gray */
      --btn-icon-color: #000000; /* Maps to --color-black */
      --btn-size: 48px; /* Standard touch target size */
      --icon-size: 20px;
      
      display: inline-flex;
    }
    
    .comp-search-icon-button .btn-circle {
      display: flex;
      align-items: center;
      justify-content: center;
      width: var(--btn-size);
      height: var(--btn-size);
      background-color: var(--btn-bg);
      border-radius: 50%;
      border: none;
      cursor: pointer;
      padding: 0;
      outline: none;
      transition: background-color 0.2s ease;
    }
    
    .comp-search-icon-button .btn-circle:hover {
      background-color: #e8e6e4; /* Slight darken for hover state */
    }
    
    .comp-search-icon-button .btn-circle:focus-visible {
      /* Using primary brand color for accessibility focus ring */
      box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #f26924; 
    }
    
    .comp-search-icon-button svg {
      width: var(--icon-size);
      height: var(--icon-size);
      stroke: var(--btn-icon-color);
      stroke-width: 2.5;
      stroke-linecap: round;
      stroke-linejoin: round;
      fill: none;
    }
  </style>
  
  <button class="btn-circle" aria-label="Search">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="7.5"></circle>
      <line x1="21" y1="21" x2="15.8" y2="15.8"></line>
    </svg>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--btn-bg: #f8f6f4`, `--btn-icon-color: #000000`
- Spacing: `width: 48px`, `height: 48px` (container sizing)
- Typography: N/A

---

## Page: Button-Default-1.Png

### Circular Icon Button
- **Category:** Navigation
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** button, icon-only, circular, back-navigation, ui-element
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-circular-icon-button">
  <style>
    .comp-circular-icon-button {
      /* Design Tokens */
      --primary-icon-color: #001722; /* Secondary color from tokens */
      --border-color: #c4bfb6; /* Neutral 400 from tokens */
      --hover-bg-color: #f8f6f4; /* Accent color from tokens */
      --button-size: 48px;
      --icon-size: 20px;
      --border-width: 2px;
      
      display: inline-block;
    }

    .comp-circular-icon-button .icon-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--button-size);
      height: var(--button-size);
      border-radius: 50%;
      border: var(--border-width) solid var(--border-color);
      background-color: transparent;
      color: var(--primary-icon-color);
      cursor: pointer;
      padding: 0;
      transition: all 0.2s ease-in-out;
      text-decoration: none;
      -webkit-appearance: none;
      appearance: none;
      box-sizing: border-box;
    }

    .comp-circular-icon-button .icon-btn:hover,
    .comp-circular-icon-button .icon-btn:focus-visible {
      background-color: var(--hover-bg-color);
      border-color: var(--primary-icon-color);
      outline: none;
    }

    .comp-circular-icon-button .icon-btn svg {
      width: var(--icon-size);
      height: var(--icon-size);
      display: block;
      /* Visually center the chevron within the circle */
      transform: translateX(-1px);
    }
  </style>
  <button class="icon-btn" aria-label="Previous">
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M14.5 18L8.5 12L14.5 6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--primary-icon-color: #001722`, `--border-color: #c4bfb6`, `--hover-bg-color: #f8f6f4`
- Spacing: `--button-size: 48px`, `--icon-size: 20px`, `--border-width: 2px`
- Typography: N/A (Icon only)

---

## Page: Button-Default-2.Png

### [Header Navigation]
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** mobile-responsive, sticky-bar, logo, top-bar
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --bg-top: #000000;
      --text-top: #ffffff;
      --bg-main: #ffffff;
      --text-main: #001722;
      --border-color: #c4bfb6;
      --primary: #f26924;
      font-family: 'futura-pt', system-ui, -apple-system, sans-serif;
      width: 100%;
      display: block;
    }
    .comp-header-nav .top-bar {
      background-color: var(--bg-top);
      color: var(--text-top);
      padding: 12px 24px;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 0.5px;
    }
    .comp-header-nav .top-bar svg {
      width: 16px;
      height: 16px;
      margin-right: 8px;
      fill: currentColor;
    }
    .comp-header-nav .main-nav {
      background-color: var(--bg-main);
      padding: 24px 48px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid var(--border-color);
    }
    .comp-header-nav .logo {
      display: flex;
      align-items: center;
      gap: 16px;
      text-decoration: none;
    }
    .comp-header-nav .logo-mark {
      display: flex;
    }
    .comp-header-nav .logo-text {
      display: flex;
      flex-direction: column;
      line-height: 1;
    }
    .comp-header-nav .logo-text-main {
      font-size: 32px;
      font-weight: 700;
      letter-spacing: 3px;
      color: var(--text-main);
    }
    .comp-header-nav .logo-text-sub {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 5px;
      color: var(--text-main);
      text-transform: uppercase;
      margin-top: 6px;
    }
    .comp-header-nav .nav-links {
      display: flex;
      gap: 32px;
    }
    .comp-header-nav .nav-link {
      font-weight: 600;
      font-size: 16px;
      color: var(--text-main);
      text-decoration: none;
    }
    @media (max-width: 768px) {
      .comp-header-nav .main-nav {
        padding: 16px 24px;
      }
      .comp-header-nav .logo-text-main {
        font-size: 24px;
      }
      .comp-header-nav .logo-text-sub {
        font-size: 9px;
      }
      .comp-header-nav .nav-links {
        display: none;
      }
    }
  </style>
  <div class="top-bar">
    <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
    <span>Where to buy</span>
  </div>
  <div class="main-nav">
    <a href="#" class="logo">
      <div class="logo-mark">
        <svg width="64" height="32" viewBox="0 0 64 32">
          <polygon points="0,32 18,0 18,32" fill="#001722" />
          <polygon points="22,0 64,32 22,32" fill="#f26924" />
        </svg>
      </div>
      <div class="logo-text">
        <span class="logo-text-main">COMPANY</span>
        <span class="logo-text-sub">WINDOWS & DOORS</span>
      </div>
    </a>
    <div class="nav-links">
      <a href="#" class="nav-link">Windows & Doors</a>
    </div>
  </div>
</div>
```

### [Awards & Recognition Section]
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** social-proof, awards, credibility, grid-layout
- **Reusability:** medium

```html
<div class="comp-awards-section">
  <style>
    .comp-awards-section {
      --bg: #ffffff;
      --text-main: #000000;
      --badge-outer: #d5dadd;
      --badge-inner: #a8b8c8;
      --ribbon-bg: #f28b72; 
      padding: 64px 48px;
      font-family: 'futura-pt', system-ui, -apple-system, sans-serif;
      max-width: 1400px;
      margin: 0 auto;
      background-color: var(--bg);
    }
    .comp-awards-section h2 {
      font-size: 48px;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 48px;
      line-height: 1.1;
      letter-spacing: -0.5px;
    }
    .comp-awards-section .badges-container {
      display: flex;
      gap: 48px;
      flex-wrap: wrap;
    }
    .comp-awards-section .badge-wrapper {
      flex: 1;
      min-width: 340px;
      background-color: var(--badge-outer);
      padding: 6px;
      position: relative;
    }
    .comp-awards-section .badge-content {
      background-color: var(--badge-inner);
      border: 2px solid #ffffff;
      height: 100%;
      padding: 24px;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-height: 160px;
    }
    
    /* Shared Ribbon Styles */
    .comp-awards-section .ribbon {
      position: absolute;
      background-color: var(--ribbon-bg);
      color: #ffffff;
      font-weight: 700;
      font-size: 15px;
      z-index: 10;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .comp-awards-section .ribbon::after {
      content: '';
      position: absolute;
      bottom: -6px;
      right: 0;
      border-width: 6px 6px 0 0;
      border-style: solid;
      border-color: #d0604a transparent transparent transparent;
    }

    /* Badge 1 (Left) */
    .comp-awards-section .badge-1 .badge-content {
      align-items: flex-start;
    }
    .comp-awards-section .badge-1 .title {
      font-size: 20px;
      line-height: 1.1;
      color: rgba(255,255,255,0.95);
      font-weight: 600;
      letter-spacing: 0.5px;
    }
    .comp-awards-section .badge-1 .year {
      position: absolute;
      top: 16px;
      right: 24px;
      font-size: 18px;
      color: rgba(255,255,255,0.8);
      font-weight: 600;
    }
    .comp-awards-section .badge-1 .ribbon {
      right: -8px;
      top: 50%;
      transform: translateY(-50%);
      padding: 6px 20px 6px 32px;
      clip-path: polygon(16px 0, 100% 0, 100% 100%, 16px 100%, 0 50%);
    }
    .comp-awards-section .badge-1 .statista {
      position: absolute;
      bottom: 16px;
      right: 24px;
      font-size: 14px;
      color: rgba(255,255,255,0.9);
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: 600;
    }

    /* Badge 2 (Right) */
    .comp-awards-section .badge-2 .badge-content {
      align-items: center;
      text-align: center;
    }
    .comp-awards-section .badge-2 .stars {
      font-size: 13px;
      color: rgba(255,255,255,0.9);
      margin-bottom: 6px;
      letter-spacing: 1.5px;
      font-weight: 600;
    }
    .comp-awards-section .badge-2 .title {
      font-size: 26px;
      color: #ffffff;
      margin-bottom: 6px;
      font-weight: 700;
      letter-spacing: 0.5px;
    }
    .comp-awards-section .badge-2 .year {
      font-size: 16px;
      color: rgba(255,255,255,0.8);
      font-weight: 600;
    }
    .comp-awards-section .badge-2 .ribbon {
      right: -8px;
      bottom: 24px;
      padding: 4px 16px 4px 24px;
      clip-path: polygon(12px 0, 100% 0, 100% 100%, 12px 100%, 0 50%);
      font-size: 13px;
    }
    .comp-awards-section .badge-2 .top-text {
      position: absolute;
      top: 16px;
      right: 24px;
      font-size: 9px;
      color: rgba(255,255,255,0.7);
      text-align: right;
      line-height: 1.3;
      text-transform: uppercase;
    }

    @media (max-width: 768px) {
      .comp-awards-section {
        padding: 40px 24px;
      }
      .comp-awards-section h2 {
        font-size: 36px;
        margin-bottom: 32px;
      }
      .comp-awards-section .badges-container {
        gap: 32px;
      }
      .comp-awards-section .badge-wrapper {
        min-width: 100%;
      }
    }
  </style>
  
  <h2>Awards & recognition</h2>
  
  <div class="badges-container">
    <div class="badge-wrapper badge-1">
      <div class="badge-content">
        <div class="year">2023</div>
        <div class="title">MOST<br>TRUSTWORTHY<br>COMPANIES<br>IN AMERICA</div>
        <div class="ribbon">Newsweek</div>
        <div class="statista">statista <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 9h-2V7h2v5zm4 4h-2v-9h2v9zm-8 0H6v-5h2v5z"/></svg></div>
      </div>
    </div>

    <div class="badge-wrapper badge-2">
      <div class="badge-content">
        <div class="top-text">PLANT-<br>INSIGHT</div>
        <div class="stars">★★★ AMERICA'S ★★★</div>
        <div class="title">GREATEST WORKPLACES</div>
        <div class="year">2023</div>
        <div class="ribbon">Newsweek</div>
      </div>
    </div>
  </div>
</div>
```

---

## Page: Button-Default-Lg-0.Png

### Button Large Outline
- **Category:** Direct-Response
- **Position:** mid page
- **Conversion Function:** lead-gen
- **Tags:** button, cta, outline, large, primary-action
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-large-outline">
  <style>
    .comp-button-large-outline {
      /* Design Tokens */
      --primary-color: #f26924;
      --text-color: #000000;
      --bg-color: #ffffff;
      --font-main: 'futura-pt', system-ui, -apple-system, sans-serif;
      --radius-pill: 65px;
      
      /* Container styles for isolation */
      display: inline-block;
      padding: 16px;
    }

    .comp-button-large-outline .btn-primary-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 14px 42px;
      border: 5px solid var(--primary-color);
      border-radius: var(--radius-pill);
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-main);
      font-size: 24px;
      font-weight: 700;
      text-decoration: none;
      text-align: center;
      cursor: pointer;
      transition: all 0.2s ease-in-out;
      line-height: 1.2;
      white-space: nowrap;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .comp-button-large-outline .btn-primary-outline:hover,
    .comp-button-large-outline .btn-primary-outline:focus {
      background-color: var(--primary-color);
      color: var(--bg-color);
      outline: none;
    }
    
    /* Responsive adjustments for smaller screens */
    @media (max-width: 768px) {
      .comp-button-large-outline .btn-primary-outline {
        font-size: 20px;
        padding: 12px 32px;
        border-width: 4px;
      }
    }
  </style>
  
  <a href="#request-quote" class="btn-primary-outline">Request A Quote</a>
</div>
```

**Design Tokens Used:**
- Colors: `--primary-color: #f26924`, `--text-color: #000000`, `--bg-color: #ffffff`
- Spacing: `padding: 14px 42px`, `border-width: 5px`
- Typography: `font-size: 24px`, `font-weight: 700`, `font-family: 'futura-pt'`
- Radius: `border-radius: 65px`

---

## Page: Button-Default-Lg-1.Png

### Text Snippet
- **Category:** Typography Element
- **Position:** unknown
- **Conversion Function:** navigation
- **Tags:** text, fragment, typography
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-text-snippet">
  <style>
    .comp-text-snippet {
      /* Colors */
      --color-text: #000000;
      --color-bg: #ffffff;
      
      /* Typography */
      --font-sans: "futura-pt", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
      --font-size: 24px; /* Selected from type scale for visibility */
      --font-weight: 400;
      --line-height: 29.76px;
      
      background-color: var(--color-bg);
      display: inline-block;
      padding: 10px; /* Added for context */
    }

    .comp-text-snippet .fragment {
      color: var(--color-text);
      font-family: var(--font-sans);
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      line-height: var(--line-height);
      margin: 0;
      padding: 0;
    }
  </style>
  <span class="fragment">ut</span>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #000000`, `--color-bg: #ffffff`
- Typography: `font-family: "futura-pt"`, `font-size: 24px`, `font-weight: 400`, `line-height: 29.76px`

---

## Page: Button-Default-Lg-2.Png

### [Text Fragment]
- **Category:** Typography
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** text, fragment, typography
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-text-fragment">
  <style>
    .comp-text-fragment {
      /* Design Tokens */
      --color-text: #000000;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      --font-size-24: 24px;
      --font-weight-regular: 400;
      
      /* Component Styles */
      display: inline-block;
      font-family: var(--font-sans);
      color: var(--color-text);
      font-size: var(--font-size-24);
      font-weight: var(--font-weight-regular);
      line-height: 1.2;
      letter-spacing: normal;
      background-color: #ffffff; /* Assuming white background from image */
      padding: 4px 8px; /* Minimal padding to match crop */
    }
    
    .comp-text-fragment .fragment {
      display: inline;
    }
  </style>
  <span class="fragment">out</span>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #000000`, background: `#ffffff`
- Typography: `font-size: 24px`, `font-family: 'futura-pt', sans-serif`, `font-weight: 400`

---

## Page: Button-Secondary-Lg-0.Png

### Button Secondary Large
- **Category:** Navigation
- **Position:** inline
- **Conversion Function:** navigation
- **Tags:** button, secondary, large, pill-shape, icon-right
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-secondary-lg">
  <style>
    .comp-button-secondary-lg {
      /* Design Tokens */
      --btn-bg: #ffffff;
      --btn-text: #000000;
      --btn-border: #000000;
      --btn-border-width: 4px;
      --btn-radius: 9999px; /* Pill shape */
      --btn-padding-y: 14px;
      --btn-padding-x: 36px;
      --btn-font-family: 'futura-pt', system-ui, -apple-system, sans-serif;
      --btn-font-size: 20px;
      --btn-font-weight: 700;
      --btn-gap: 12px;
      
      /* Hover States based on tokens */
      --btn-hover-bg: #000000;
      --btn-hover-text: #ffffff;
      
      display: inline-block;
    }

    .comp-button-secondary-lg .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--btn-gap);
      background-color: var(--btn-bg);
      color: var(--btn-text);
      border: var(--btn-border-width) solid var(--btn-border);
      border-radius: var(--btn-radius);
      padding: var(--btn-padding-y) var(--btn-padding-x);
      font-family: var(--btn-font-family);
      font-size: var(--btn-font-size);
      font-weight: var(--btn-font-weight);
      text-decoration: none;
      cursor: pointer;
      transition: background-color 0.2s ease, color 0.2s ease;
      line-height: 1.2;
      letter-spacing: 0.5px;
    }

    .comp-button-secondary-lg .btn:hover {
      background-color: var(--btn-hover-bg);
      color: var(--btn-hover-text);
    }

    .comp-button-secondary-lg .btn svg {
      width: 20px;
      height: 20px;
      stroke-width: 3px;
    }
  </style>
  
  <a href="#" class="btn">
    <span>Explore our terms and policies</span>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  </a>
</div>
```

**Design Tokens Used:**
- Colors: `--btn-bg: #ffffff`, `--btn-text: #000000`, `--btn-border: #000000`
- Spacing: `--btn-padding-y: 14px`, `--btn-padding-x: 36px`, `--btn-gap: 12px`
- Typography: `--btn-font-size: 20px`, `--btn-font-weight: 700`, `--btn-font-family: 'futura-pt'`
- Borders: `--btn-border-width: 4px`, `--btn-radius: 9999px`

---

## Page: Button.Png

### Request Quote Button
- **Category:** Call to Action
- **Position:** Any
- **Conversion Function:** lead-gen
- **Tags:** button, cta, outline, pill-shape
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-request-quote-btn">
  <style>
    .comp-request-quote-btn {
      /* Design Tokens */
      --color-primary: #f26924;
      --color-text: #000000;
      --color-bg: #ffffff;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      --radius-full: 50px;
      --border-width: 3px;
      --padding-y: 8px;
      --padding-x: 24px;
      --font-size: 16px;
      --font-weight: 700;
      --transition-speed: 0.2s;
    }

    .comp-request-quote-btn .btn-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: var(--padding-y) var(--padding-x);
      background-color: var(--color-bg);
      color: var(--color-text);
      font-family: var(--font-sans);
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      text-decoration: none;
      border: var(--border-width) solid var(--color-primary);
      border-radius: var(--radius-full);
      cursor: pointer;
      transition: background-color var(--transition-speed) ease, color var(--transition-speed) ease;
      text-align: center;
      white-space: nowrap;
      line-height: 1.5;
      letter-spacing: 0.5px;
    }

    .comp-request-quote-btn .btn-outline:hover,
    .comp-request-quote-btn .btn-outline:focus {
      background-color: var(--color-primary);
      color: var(--color-bg);
      outline: none;
    }
    
    .comp-request-quote-btn .btn-outline:active {
      transform: translateY(1px);
    }
  </style>
  
  <a href="#request-quote" class="btn-outline" aria-label="Request a quote for services">
    Request A Quote
  </a>
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary: #f26924`, `--color-text: #000000`, `--color-bg: #ffffff`
- Spacing: `--padding-y: 8px`, `--padding-x: 24px`, `--border-width: 3px`
- Typography: `--font-size: 16px`, `--font-weight: 700`, `--font-sans: 'futura-pt', system-ui, -apple-system, sans-serif`
- Radius: `--radius-full: 50px`

---

## Page: Desktop-Dark.Png

### Top Utility Navigation
- **Category:** Utility Bar
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** utility-nav, dark-theme, contact-info
- **Reusability:** high

```html
<div class="comp-utility-nav">
  <style>
    .comp-utility-nav {
      --bg: #000000;
      --text: #ffffff;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      font-family: var(--font-sans);
      font-size: 12px;
      padding: 8px 24px;
    }
    .comp-utility-nav .inner {
      max-width: 1440px;
      margin: 0 auto;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
    }
    .comp-utility-nav a {
      color: var(--text);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 6px;
      transition: opacity 0.2s;
    }
    .comp-utility-nav a:hover {
      opacity: 0.8;
    }
    .comp-utility-nav .separator {
      color: #686869;
    }
    .comp-utility-nav svg {
      width: 12px;
      height: 12px;
      fill: currentColor;
    }
    .comp-utility-nav .phone {
      font-weight: 600;
    }
    @media (max-width: 768px) {
      .comp-utility-nav .inner {
        justify-content: center;
        gap: 12px;
      }
      .comp-utility-nav .hide-mobile {
        display: none;
      }
    }
  </style>
  <div class="inner">
    <a href="#" class="hide-mobile">
      <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
      Where to Buy
    </a>
    <span class="separator hide-mobile">|</span>
    <a href="#" class="hide-mobile">Find A Contractor</a>
    <span class="separator hide-mobile">|</span>
    <a href="#" class="hide-mobile">Installed Product Service</a>
    <span class="separator hide-mobile">|</span>
    <a href="#" class="hide-mobile">Become A Certified Contractor</a>
    <span class="separator hide-mobile">|</span>
    <a href="#">
      <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
      My Favorites (0)
    </a>
    <span class="separator">|</span>
    <a href="tel:1-800-555-0199" class="phone">1-800-555-0199</a>
  </div>
</div>
```

### Main Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, lead-gen
- **Tags:** main-nav, sticky-header, logo, cta-button
- **Reusability:** high

```html
<div class="comp-main-nav">
  <style>
    .comp-main-nav {
      --bg: #ffffff;
      --text: #000000;
      --primary: #f26924;
      --border: #e5e5e5;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      border-bottom: 1px solid var(--border);
      font-family: var(--font-sans);
      position: relative;
      z-index: 100;
    }
    .comp-main-nav .inner {
      max-width: 1440px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 24px;
    }
    .comp-main-nav .logo {
      display: flex;
      align-items: center;
      text-decoration: none;
      color: var(--text);
      font-weight: 700;
      font-size: 20px;
      gap: 8px;
    }
    .comp-main-nav .logo-icon {
      width: 32px;
      height: 32px;
      background-color: var(--primary);
      clip-path: polygon(0 0, 100% 0, 50% 100%);
    }
    .comp-main-nav .nav-links {
      display: flex;
      gap: 24px;
      align-items: center;
    }
    .comp-main-nav .nav-link {
      color: var(--text);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      transition: color 0.2s;
    }
    .comp-main-nav .nav-link:hover {
      color: var(--primary);
    }
    .comp-main-nav .actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .comp-main-nav .btn-quote {
      border: 2px solid var(--primary);
      color: var(--text);
      background: transparent;
      padding: 8px 20px;
      border-radius: 50px;
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      transition: all 0.2s;
    }
    .comp-main-nav .btn-quote:hover {
      background-color: var(--primary);
      color: #ffffff;
    }
    .comp-main-nav .btn-search {
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-main-nav .btn-search svg {
      width: 20px;
      height: 20px;
      fill: var(--text);
    }
    .comp-main-nav .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px;
    }
    .comp-main-nav .mobile-menu-btn svg {
      width: 24px;
      height: 24px;
      fill: var(--text);
    }
    @media (max-width: 1024px) {
      .comp-main-nav .nav-links {
        display: none;
      }
      .comp-main-nav .mobile-menu-btn {
        display: block;
      }
    }
    @media (max-width: 600px) {
      .comp-main-nav .btn-quote {
        display: none;
      }
    }
  </style>
  <div class="inner">
    <a href="#" class="logo">
      <div class="logo-icon"></div>
      <div>
        <div style="line-height: 1; letter-spacing: 1px;">COMPANY</div>
        <div style="font-size: 10px; font-weight: 400; letter-spacing: 2px; color: #686869;">WINDOWS & DOORS</div>
      </div>
    </a>
    
    <nav class="nav-links">
      <a href="#" class="nav-link">Windows & Doors</a>
      <a href="#" class="nav-link">Inspiration</a>
      <a href="#" class="nav-link">Parts & Product Support</a>
      <a href="#" class="nav-link">Technical Documents</a>
      <a href="#" class="nav-link">For Professionals</a>
    </nav>

    <div class="actions">
      <a href="#" class="btn-quote">Request A Quote</a>
      <button class="btn-search" aria-label="Search">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      </button>
      <button class="mobile-menu-btn" aria-label="Menu">
        <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
      </button>
    </div>
  </div>
</div>
```

### Hero Section with Breadcrumb
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** trust-building, credibility
- **Tags:** hero-image, breadcrumb, feedback-tab, large-heading
- **Reusability:** medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --primary: #f26924;
      --text-light: #ffffff;
      --text-dark: #000000;
      --text-gray: #686869;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      position: relative;
    }
    .comp-hero-section .breadcrumb {
      padding: 12px 24px;
      font-size: 12px;
      color: var(--text-gray);
      max-width: 1440px;
      margin: 0 auto;
    }
    .comp-hero-section .breadcrumb a {
      color: var(--text-dark);
      text-decoration: none;
    }
    .comp-hero-section .breadcrumb a:hover {
      text-decoration: underline;
    }
    .comp-hero-section .hero-container {
      position: relative;
      width: 100%;
      height: 500px;
      background-color: #333;
      overflow: hidden;
    }
    .comp-hero-section .hero-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 20%;
    }
    .comp-hero-section .hero-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0) 100%);
      display: flex;
      align-items: center;
    }
    .comp-hero-section .hero-content {
      max-width: 1440px;
      width: 100%;
      margin: 0 auto;
      padding: 0 24px;
    }
    .comp-hero-section h1 {
      color: var(--text-light);
      font-size: 48px;
      font-weight: 600;
      line-height: 1.2;
      max-width: 600px;
      margin: 0;
    }
    .comp-hero-section h1 sup {
      font-size: 20px;
      top: -1em;
    }
    .comp-hero-section .feedback-tab {
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%) rotate(-90deg);
      transform-origin: left bottom;
      background-color: var(--primary);
      color: var(--text-light);
      padding: 8px 16px;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      cursor: pointer;
      border-radius: 4px 4px 0 0;
      z-index: 10;
    }
    .comp-hero-section .footnote {
      padding: 12px 24px;
      font-size: 10px;
      color: var(--text-gray);
      max-width: 1440px;
      margin: 0 auto;
    }
    @media (max-width: 768px) {
      .comp-hero-section .hero-container {
        height: 400px;
      }
      .comp-hero-section h1 {
        font-size: 36px;
      }
      .comp-hero-section .hero-overlay {
        background: rgba(0,0,0,0.4);
      }
    }
  </style>
  
  <div class="breadcrumb">
    <a href="#">Home</a> > About
  </div>

  <div class="hero-container">
    <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Worker in manufacturing facility" class="hero-image">
    <div class="hero-overlay">
      <div class="hero-content">
        <h1>America's most loved brand of windows and doors<sup>1</sup></h1>
      </div>
    </div>
    <div class="feedback-tab">Feedback</div>
  </div>

  <div class="footnote">
    ¹2022 Company Brand Surveys of U.S. realtors, contractors, builders & homeowners
  </div>
</div>
```

### About Us Text Block
- **Category:** Content Block
- **Position:** mid page
- **Conversion Function:** education, credibility
- **Tags:** text-block, about-us
- **Reusability:** high

```html
<div class="comp-about-text">
  <style>
    .comp-about-text {
      --text-dark: #000000;
      --text-gray: #686869;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      padding: 66px 24px;
      background-color: #ffffff;
    }
    .comp-about-text .inner {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-about-text h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 24px 0;
      line-height: 1.2;
    }
    .comp-about-text p {
      font-size: 16px;
      color: var(--text-gray);
      line-height: 1.6;
      margin: 0;
      max-width: 1000px;
    }
    @media (max-width: 768px) {
      .comp-about-text {
        padding: 48px 24px;
      }
      .comp-about-text h2 {
        font-size: 28px;
      }
    }
  </style>
  <div class="inner">
    <h2>About us</h2>
    <p>We see possibility everywhere, every day and in everything we do. The possibility for our employees to achieve their dreams, for our communities to be stronger and for everyone to have a healthier, happier place to live. Our portfolio of brands — Company Windows & Doors, Renewal by Company and Fenetres MQ — is crafted to serve customers across the new residential, home improvement and light commercial building sector, and our more than 12,000 employees are inspired every day to deliver exceptional experiences that turn possibility into reality.</p>
  </div>
</div>
```

### Turning Possibility Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, navigation
- **Tags:** image-grid, core-values, pill-buttons
- **Reusability:** high

```html
<div class="comp-feature-grid">
  <style>
    .comp-feature-grid {
      --primary: #f26924;
      --text-dark: #000000;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      padding: 66px 24px;
      background-color: #ffffff;
    }
    .comp-feature-grid .inner {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-feature-grid h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 48px 0;
      line-height: 1.2;
    }
    .comp-feature-grid .grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 48px 40px;
    }
    .comp-feature-grid .card {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
    .comp-feature-grid .card-image {
      width: 100%;
      aspect-ratio: 16 / 9;
      object-fit: cover;
      margin-bottom: 24px;
      background-color: #f0f0f0;
    }
    .comp-feature-grid h3 {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 20px 0;
    }
    .comp-feature-grid .btn-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      border: 2px solid var(--primary);
      color: var(--text-dark);
      background: transparent;
      padding: 10px 32px;
      border-radius: 50px;
      font-size: 16px;
      font-weight: 700;
      text-decoration: none;
      transition: all 0.2s;
    }
    .comp-feature-grid .btn-pill:hover {
      background-color: var(--primary);
      color: #ffffff;
    }
    .comp-feature-grid .btn-pill svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    @media (max-width: 768px) {
      .comp-feature-grid {
        padding: 48px 24px;
      }
      .comp-feature-grid h2 {
        font-size: 28px;
        margin-bottom: 32px;
      }
      .comp-feature-grid .grid {
        grid-template-columns: 1fr;
        gap: 40px;
      }
    }
  </style>
  <div class="inner">
    <h2>Turning possibility into reality</h2>
    <div class="grid">
      <div class="card">
        <img src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Worker inspecting window frame" class="card-image">
        <h3>Quality</h3>
        <a href="#" class="btn-pill">
          We do what's right
          <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
        </a>
      </div>
      <div class="card">
        <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Worker in safety gear" class="card-image">
        <h3>Innovation</h3>
        <a href="#" class="btn-pill">
          We imagine what's possible
          <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
        </a>
      </div>
      <div class="card">
        <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Diverse group of employees smiling" class="card-image">
        <h3>Company Culture</h3>
        <a href="#" class="btn-pill">
          We're stronger together
          <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
        </a>
      </div>
      <div class="card">
        <img src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Employee volunteering at construction site" class="card-image">
        <h3>Community</h3>
        <a href="#" class="btn-pill">
          We support our communities
          <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
        </a>
      </div>
    </div>
  </div>
</div>
```

### Awards & Recognition Carousel
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof, trust-building
- **Tags:** awards, logos, carousel
- **Reusability:** medium

```html
<div class="comp-awards-carousel">
  <style>
    .comp-awards-carousel {
      --text-dark: #000000;
      --text-gray: #686869;
      --border: #e5e5e5;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      padding: 66px 24px;
      background-color: #ffffff;
    }
    .comp-awards-carousel .inner {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-awards-carousel h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 48px 0;
      line-height: 1.2;
    }
    .comp-awards-carousel .carousel-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }
    .comp-awards-carousel .nav-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid var(--text-gray);
      background: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: all 0.2s;
    }
    .comp-awards-carousel .nav-btn:hover {
      border-color: var(--text-dark);
      background: #f8f6f4;
    }
    .comp-awards-carousel .nav-btn svg {
      width: 20px;
      height: 20px;
      fill: var(--text-dark);
    }
    .comp-awards-carousel .logos-wrapper {
      display: flex;
      gap: 24px;
      overflow: hidden;
      flex-grow: 1;
      justify-content: center;
      align-items: center;
    }
    .comp-awards-carousel .logo-item {
      flex: 0 0 auto;
      width: 200px;
      height: 200px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 16px;
    }
    .comp-awards-carousel .logo-item.highlight {
      background-color: #000;
      color: #fff;
      border: 4px solid #00a077; /* Forbes green accent */
    }
    .comp-awards-carousel .logo-item.highlight h4 {
      color: #fff;
      font-size: 24px;
      margin: 0 0 8px;
    }
    .comp-awards-carousel .logo-item.highlight p {
      color: #fff;
      font-size: 14px;
      margin: 0;
    }
    .comp-awards-carousel .logo-img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
      opacity: 0.5; /* Faded for non-active items in screenshot */
    }
    .comp-awards-carousel .logo-caption {
      font-size: 12px;
      color: var(--text-dark);
      margin-top: 16px;
      text-align: center;
    }
    .comp-awards-carousel .pagination {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-top: 32px;
    }
    .comp-awards-carousel .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: #e5e5e5;
      cursor: pointer;
    }
    .comp-awards-carousel .dot.active {
      background-color: var(--text-dark);
    }
    @media (max-width: 768px) {
      .comp-awards-carousel {
        padding: 48px 24px;
      }
      .comp-awards-carousel h2 {
        font-size: 28px;
      }
      .comp-awards-carousel .logo-item {
        width: 150px;
        height: 150px;
      }
      .comp-awards-carousel .logos-wrapper {
        justify-content: flex-start;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
      }
      .comp-awards-carousel .logo-item {
        scroll-snap-align: center;
      }
      .comp-awards-carousel .nav-btn {
        display: none;
      }
    }
  </style>
  <div class="inner">
    <h2>Awards & recognition</h2>
    <div class="carousel-container">
      <button class="nav-btn" aria-label="Previous">
        <svg viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
      </button>
      
      <div class="logos-wrapper">
        <div class="logo-item">
          <div style="border: 2px solid #ccc; padding: 20px; color: #ccc; font-weight: bold;">Newsweek 2023</div>
        </div>
        <div class="logo-item highlight">
          <h4>Forbes</h4>
          <p>AMERICA'S<br>BEST EMPLOYERS<br>FOR ENGINEERS</p>
          <div style="background: #00a077; color: #fff; padding: 4px 8px; margin-top: 12px; font-weight: bold;">2024</div>
        </div>
        <div class="logo-item">
          <div style="border: 2px solid #ccc; padding: 20px; color: #ccc; font-weight: bold;">Newsweek 2024</div>
        </div>
      </div>

      <button class="nav-btn" aria-label="Next">
        <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
      </button>
    </div>
    
    <div class="logo-caption">
      Forbes America's Best Employer for Engineers - 2024
    </div>

    <div class="pagination">
      <div class="dot active"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
    </div>
  </div>
</div>
```

### Recent Company News Grid
- **Category:** Blog Grid
- **Position:** mid page
- **Conversion Function:** education, content-discovery
- **Tags:** news, grid, cards, read-more
- **Reusability:** high

```html
<div class="comp-news-grid">
  <style>
    .comp-news-grid {
      --text-dark: #000000;
      --text-gray: #686869;
      --border: #e5e5e5;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      padding: 66px 24px;
      background-color: #ffffff;
    }
    .comp-news-grid .inner {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-news-grid h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 48px 0;
      line-height: 1.2;
    }
    .comp-news-grid .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 32px;
    }
    .comp-news-grid .card {
      display: flex;
      flex-direction: column;
    }
    .comp-news-grid .card-image {
      width: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
      margin-bottom: 24px;
      background-color: #f0f0f0;
    }
    .comp-news-grid .category {
      font-size: 12px;
      text-transform: uppercase;
      color: var(--text-gray);
      letter-spacing: 1px;
      margin-bottom: 8px;
    }
    .comp-news-grid h3 {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 12px 0;
      line-height: 1.3;
    }
    .comp-news-grid p {
      font-size: 14px;
      color: var(--text-gray);
      line-height: 1.5;
      margin: 0 0 24px 0;
      flex-grow: 1;
    }
    .comp-news-grid .read-more {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      font-weight: 700;
      color: var(--text-dark);
      text-decoration: none;
      padding-bottom: 8px;
      border-bottom: 1px solid var(--border);
      transition: border-color 0.2s;
    }
    .comp-news-grid .read-more:hover {
      border-color: var(--text-dark);
    }
    .comp-news-grid .read-more svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    @media (max-width: 900px) {
      .comp-news-grid .grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 600px) {
      .comp-news-grid {
        padding: 48px 24px;
      }
      .comp-news-grid h2 {
        font-size: 28px;
      }
      .comp-news-grid .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
  <div class="inner">
    <h2>Recent company news and announcements</h2>
    <div class="grid">
      
      <div class="card">
        <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Group of volunteers" class="card-image">
        <h3>Company Corporate Foundation Announces $1.2 Million in spring 2024 grants</h3>
        <p>Company's philanthropic foundation donated over $1.2 million dollars in community grants this spring.</p>
        <div>
          <a href="#" class="read-more">
            Read more
            <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
          </a>
        </div>
      </div>

      <div class="card">
        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Group of interns posing" class="card-image">
        <h3>Fueling the Future: Meet Company's 2024 interns</h3>
        <p>Company welcomes its 2024 intern class, investing in future leaders through hands-on experience, mentorship and meaningful work across the enterprise.</p>
        <div>
          <a href="#" class="read-more">
            Read more
            <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
          </a>
        </div>
      </div>

      <div class="card">
        <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Portrait of executive" class="card-image">
        <div class="category">COMPANY NEWS</div>
        <h3>Company Corporation Names John Doe President of Bright Wood Company</h3>
        <p>Company announced the appointment of John Doe as president of Bright Wood Company LLC ("Bright Wood").</p>
        <div>
          <a href="#" class="read-more">
            Read more
            <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
          </a>
        </div>
      </div>

    </div>
  </div>
</div>
```

### Our Story Split Section
- **Category:** Split Content
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** split-layout, history, pill-button
- **Reusability:** high

```html
<div class="comp-story-split">
  <style>
    .comp-story-split {
      --primary: #f26924;
      --text-dark: #000000;
      --text-gray: #686869;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      padding: 66px 24px;
      background-color: #ffffff;
    }
    .comp-story-split .inner {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 66px;
      align-items: center;
    }
    .comp-story-split .content {
      padding-right: 24px;
    }
    .comp-story-split h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 24px 0;
      line-height: 1.2;
    }
    .comp-story-split p {
      font-size: 16px;
      color: var(--text-gray);
      line-height: 1.6;
      margin: 0 0 32px 0;
    }
    .comp-story-split .btn-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      border: 2px solid var(--primary);
      color: var(--text-dark);
      background: transparent;
      padding: 10px 32px;
      border-radius: 50px;
      font-size: 16px;
      font-weight: 700;
      text-decoration: none;
      transition: all 0.2s;
    }
    .comp-story-split .btn-pill:hover {
      background-color: var(--primary);
      color: #ffffff;
    }
    .comp-story-split .btn-pill svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-story-split .image-wrapper {
      width: 100%;
    }
    .comp-story-split img {
      width: 100%;
      height: auto;
      display: block;
      filter: grayscale(100%);
    }
    @media (max-width: 900px) {
      .comp-story-split .inner {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      .comp-story-split .content {
        padding-right: 0;
        order: 2;
      }
      .comp-story-split .image-wrapper {
        order: 1;
      }
    }
    @media (max-width: 768px) {
      .comp-story-split {
        padding: 48px 24px;
      }
      .comp-story-split h2 {
        font-size: 28px;
      }
    }
  </style>
  <div class="inner">
    <div class="content">
      <h2>Our story</h2>
      <p>Since 1903, our drive to make windows and doors that are different and better has been at the heart of our company. It has led us to innovate new products, set higher standards for our entire industry and, ultimately, be the #1 trusted and recommended window and door brand².</p>
      <a href="#" class="btn-pill">
        Learn more about who we are
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
      </a>
    </div>
    <div class="image-wrapper">
      <img src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Historical black and white photo of workers">
    </div>
  </div>
</div>
```

### Corporate Responsibility Split Section
- **Category:** Split Content
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** split-layout, responsibility, multiple-buttons
- **Reusability:** high

```html
<div class="comp-responsibility-split">
  <style>
    .comp-responsibility-split {
      --primary: #f26924;
      --text-dark: #000000;
      --text-gray: #686869;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      padding: 66px 24px;
      background-color: #ffffff;
    }
    .comp-responsibility-split .inner {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 66px;
      align-items: center;
    }
    .comp-responsibility-split .image-wrapper {
      width: 100%;
    }
    .comp-responsibility-split img {
      width: 100%;
      height: auto;
      display: block;
    }
    .comp-responsibility-split .content {
      padding-left: 24px;
    }
    .comp-responsibility-split h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 24px 0;
      line-height: 1.2;
    }
    .comp-responsibility-split p {
      font-size: 16px;
      color: var(--

---

## Page: Desktop-Light.Png

### Top Navigation Bar
- **Category:** Utility Bar
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** utility-nav, contact-info, dark-theme
- **Reusability:** high

```html
<div class="comp-top-nav">
  <style>
    .comp-top-nav {
      --bg-color: #000000;
      --text-color: #ffffff;
      --font-family: 'futura-pt', system-ui, sans-serif;
      --font-size: 12px;
      --spacing-x: 16px;
      
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-family);
      font-size: var(--font-size);
      padding: 8px 24px;
      display: flex;
      justify-content: flex-end;
      align-items: center;
    }

    .comp-top-nav ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      align-items: center;
    }

    .comp-top-nav li {
      display: flex;
      align-items: center;
    }

    .comp-top-nav li:not(:last-child)::after {
      content: "|";
      margin: 0 var(--spacing-x);
      color: #686869;
    }

    .comp-top-nav a {
      color: var(--text-color);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 6px;
      transition: opacity 0.2s;
    }

    .comp-top-nav a:hover {
      opacity: 0.8;
    }

    .comp-top-nav svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }

    .comp-top-nav .phone-number {
      font-weight: 600;
    }

    @media (max-width: 768px) {
      .comp-top-nav {
        justify-content: center;
        padding: 8px 12px;
      }
      .comp-top-nav ul {
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
      }
      .comp-top-nav li:not(:last-child)::after {
        display: none;
      }
    }
  </style>
  <ul>
    <li>
      <a href="#">
        <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
        Where to Buy
      </a>
    </li>
    <li><a href="#">Find A Contractor</a></li>
    <li><a href="#">Installed Product Service</a></li>
    <li><a href="#">Become A Certified Contractor</a></li>
    <li>
      <a href="#">
        <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        My Favorites (0)
      </a>
    </li>
    <li><a href="#" class="phone-number">1-800-426-4261</a></li>
  </ul>
</div>
```

### Main Header
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, lead-gen
- **Tags:** primary-nav, logo, cta-button, search
- **Reusability:** high

```html
<div class="comp-main-header">
  <style>
    .comp-main-header {
      --bg-color: #ffffff;
      --text-color: #000000;
      --primary-color: #f26924;
      --font-family: 'futura-pt', system-ui, sans-serif;
      
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-family);
      padding: 16px 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #e5e5e5;
    }

    .comp-main-header .logo {
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
      color: var(--text-color);
    }

    .comp-main-header .logo-mark {
      width: 40px;
      height: 40px;
      background: linear-gradient(135deg, var(--primary-color) 50%, #001722 50%);
    }

    .comp-main-header .logo-text {
      font-size: 18px;
      font-weight: 700;
      line-height: 1.1;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    .comp-main-header nav ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      gap: 32px;
      align-items: center;
    }

    .comp-main-header nav a {
      color: var(--text-color);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      transition: color 0.2s;
    }

    .comp-main-header nav a:hover {
      color: var(--primary-color);
    }

    .comp-main-header .actions {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    .comp-main-header .btn-quote {
      display: inline-block;
      padding: 10px 24px;
      border: 2px solid var(--primary-color);
      border-radius: 65px;
      color: var(--text-color);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      transition: all 0.2s;
    }

    .comp-main-header .btn-quote:hover {
      background-color: var(--primary-color);
      color: #ffffff;
    }

    .comp-main-header .btn-search {
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .comp-main-header .btn-search svg {
      width: 20px;
      height: 20px;
      fill: var(--text-color);
    }

    @media (max-width: 1024px) {
      .comp-main-header nav {
        display: none; /* Hide on smaller screens for this reconstruction */
      }
      .comp-main-header {
        padding: 16px 20px;
      }
    }
  </style>
  
  <a href="#" class="logo">
    <div class="logo-mark"></div>
    <div class="logo-text">[COMPANY]<br>WINDOWS & DOORS</div>
  </a>

  <nav>
    <ul>
      <li><a href="#">Windows & Doors</a></li>
      <li><a href="#">Inspiration</a></li>
      <li><a href="#">Parts & Product Support</a></li>
      <li><a href="#">Technical Documents</a></li>
      <li><a href="#">For Professionals</a></li>
    </ul>
  </nav>

  <div class="actions">
    <a href="#" class="btn-quote">Request A Quote</a>
    <button class="btn-search" aria-label="Search">
      <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
    </button>
  </div>
</div>
```

### Breadcrumbs & Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** brand-building, credibility
- **Tags:** hero-image, breadcrumbs, large-heading, feedback-tab
- **Reusability:** medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --font-family: 'futura-pt', system-ui, sans-serif;
      --primary: #f26924;
      position: relative;
      font-family: var(--font-family);
    }

    .comp-hero-section .breadcrumbs {
      padding: 16px 40px;
      font-size: 12px;
      color: #686869;
    }

    .comp-hero-section .breadcrumbs a {
      color: #000000;
      text-decoration: none;
    }

    .comp-hero-section .breadcrumbs a:hover {
      text-decoration: underline;
    }

    .comp-hero-section .hero-container {
      position: relative;
      width: 100%;
      height: 600px;
      overflow: hidden;
    }

    .comp-hero-section .hero-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 20%;
    }

    .comp-hero-section .hero-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0) 100%);
      display: flex;
      align-items: center;
      padding: 0 80px;
    }

    .comp-hero-section .hero-text {
      color: #ffffff;
      max-width: 600px;
    }

    .comp-hero-section h1 {
      font-size: 48px;
      font-weight: 600;
      line-height: 1.2;
      margin: 0;
    }

    .comp-hero-section h1 sup {
      font-size: 20px;
      vertical-align: super;
    }

    .comp-hero-section .footnote {
      padding: 12px 40px;
      font-size: 10px;
      color: #686869;
      background-color: #ffffff;
    }

    .comp-hero-section .feedback-tab {
      position: absolute;
      top: 50%;
      left: 0;
      transform: translateY(-50%) rotate(-90deg);
      transform-origin: left bottom;
      background-color: var(--primary);
      color: #ffffff;
      padding: 8px 16px;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      cursor: pointer;
      border-radius: 4px 4px 0 0;
      z-index: 10;
      margin-left: -16px; /* Adjust based on padding to stick to edge */
    }

    @media (max-width: 768px) {
      .comp-hero-section .hero-container {
        height: 400px;
      }
      .comp-hero-section .hero-overlay {
        padding: 0 24px;
      }
      .comp-hero-section h1 {
        font-size: 32px;
      }
      .comp-hero-section .breadcrumbs,
      .comp-hero-section .footnote {
        padding-left: 24px;
        padding-right: 24px;
      }
    }
  </style>

  <div class="breadcrumbs">
    <a href="#">Home</a> &gt; About
  </div>

  <div class="hero-container">
    <img src="/images/hero-worker-wood.jpg" alt="Worker carrying wood in factory" class="hero-image">
    <div class="hero-overlay">
      <div class="hero-text">
        <h1>America's most loved brand<br>of windows and doors<sup>1</sup></h1>
      </div>
    </div>
    <div class="feedback-tab">Feedback</div>
  </div>

  <div class="footnote">
    <sup>1</sup> 2022 [Company] Brand Surveys of U.S. realtors, contractors, builders & homeowners
  </div>
</div>
```

### About Us Text Section
- **Category:** Content
- **Position:** mid page
- **Conversion Function:** education, brand-building
- **Tags:** text-block, about-us
- **Reusability:** high

```html
<div class="comp-about-text">
  <style>
    .comp-about-text {
      --font-family: 'futura-pt', system-ui, sans-serif;
      --text-color: #686869;
      --heading-color: #000000;
      
      font-family: var(--font-family);
      padding: 60px 40px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-about-text h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--heading-color);
      margin-top: 0;
      margin-bottom: 24px;
    }

    .comp-about-text p {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-color);
      margin: 0;
    }

    @media (max-width: 768px) {
      .comp-about-text {
        padding: 40px 24px;
      }
      .comp-about-text h2 {
        font-size: 28px;
      }
    }
  </style>

  <h2>About us</h2>
  <p>We see possibility everywhere, every day and in everything we do. The possibility for our employees to achieve their dreams, for our communities to be stronger and for everyone to have a healthier, happier place to live. Our portfolio of brands — [Company] Windows & Doors, Renewal by [Company] and Fenetres MQ — is crafted to serve customers across the new residential, home improvement and light commercial building sector, and our more than 12,000 employees are inspired every day to deliver exceptional experiences that turn possibility into reality.</p>
</div>
```

### Core Values Grid (Turning possibility into reality)
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, credibility
- **Tags:** image-grid, values, cta-buttons
- **Reusability:** medium

```html
<div class="comp-values-grid">
  <style>
    .comp-values-grid {
      --font-family: 'futura-pt', system-ui, sans-serif;
      --primary: #f26924;
      --text-dark: #000000;
      
      font-family: var(--font-family);
      padding: 40px 40px 80px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .comp-values-grid h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin-top: 0;
      margin-bottom: 40px;
    }

    .comp-values-grid .grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 40px;
    }

    .comp-values-grid .card {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }

    .comp-values-grid .card-image {
      width: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
      margin-bottom: 24px;
    }

    .comp-values-grid h3 {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-values-grid .btn-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 10px 24px;
      border: 2px solid var(--primary);
      border-radius: 65px;
      background-color: transparent;
      color: var(--text-dark);
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
    }

    .comp-values-grid .btn-pill:hover {
      background-color: var(--primary);
      color: #ffffff;
    }

    .comp-values-grid .btn-pill svg {
      width: 16px;
      height: 16px;
      margin-left: 8px;
      fill: currentColor;
    }

    @media (max-width: 768px) {
      .comp-values-grid {
        padding: 40px 24px;
      }
      .comp-values-grid .grid {
        grid-template-columns: 1fr;
      }
      .comp-values-grid h2 {
        font-size: 28px;
      }
    }
  </style>

  <h2>Turning possibility into reality</h2>
  
  <div class="grid">
    <div class="card">
      <img src="/images/value-quality.jpg" alt="Worker inspecting window frame" class="card-image">
      <h3>Quality</h3>
      <a href="#" class="btn-pill">
        We do what's right
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
      </a>
    </div>
    
    <div class="card">
      <img src="/images/value-innovation.jpg" alt="Worker bending material in factory" class="card-image">
      <h3>Innovation</h3>
      <a href="#" class="btn-pill">
        We imagine what's possible
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
      </a>
    </div>

    <div class="card">
      <img src="/images/value-culture.jpg" alt="Three smiling employees in factory" class="card-image">
      <h3>Company Culture</h3>
      <a href="#" class="btn-pill">
        We're stronger together
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
      </a>
    </div>

    <div class="card">
      <img src="/images/value-community.jpg" alt="Two women in hard hats smiling" class="card-image">
      <h3>Community</h3>
      <a href="#" class="btn-pill">
        We support our communities
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Awards & Recognition Carousel
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** social-proof, credibility
- **Tags:** awards, carousel, badges
- **Reusability:** medium

```html
<div class="comp-awards-section">
  <style>
    .comp-awards-section {
      --font-family: 'futura-pt', system-ui, sans-serif;
      --text-dark: #000000;
      --gray-light: #e5e5e5;
      
      font-family: var(--font-family);
      padding: 60px 40px;
      max-width: 1400px;
      margin: 0 auto;
      text-align: center;
    }

    .comp-awards-section h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin-top: 0;
      margin-bottom: 40px;
      text-align: left;
    }

    .comp-awards-section .carousel-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      position: relative;
    }

    .comp-awards-section .awards-track {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex: 1;
      overflow: hidden;
      gap: 24px;
    }

    .comp-awards-section .award-item {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      min-width: 150px;
    }

    .comp-awards-section .award-item img {
      max-width: 100%;
      height: auto;
      max-height: 200px;
      object-fit: contain;
    }

    .comp-awards-section .award-caption {
      margin-top: 16px;
      font-size: 12px;
      color: #686869;
      max-width: 200px;
    }

    .comp-awards-section .nav-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid var(--gray-light);
      background: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }

    .comp-awards-section .nav-btn svg {
      width: 24px;
      height: 24px;
      fill: #686869;
    }

    .comp-awards-section .dots {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-top: 32px;
    }

    .comp-awards-section .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: var(--gray-light);
      cursor: pointer;
    }

    .comp-awards-section .dot.active {
      background-color: var(--text-dark);
    }

    @media (max-width: 768px) {
      .comp-awards-section {
        padding: 40px 24px;
      }
      .comp-awards-section .awards-track {
        overflow-x: auto;
        scroll-snap-type: x mandatory;
      }
      .comp-awards-section .award-item {
        scroll-snap-align: center;
        min-width: 250px;
      }
      .comp-awards-section .nav-btn {
        display: none;
      }
    }
  </style>

  <h2>Awards & recognition</h2>
  
  <div class="carousel-container">
    <button class="nav-btn" aria-label="Previous">
      <svg viewBox="0 0 24 24"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/></svg>
    </button>
    
    <div class="awards-track">
      <div class="award-item">
        <img src="/images/award-newsweek-2023.png" alt="Newsweek 2023 Award">
      </div>
      <div class="award-item">
        <img src="/images/award-newsweek-workplaces.png" alt="Newsweek Greatest Workplaces 2023">
      </div>
      <div class="award-item">
        <img src="/images/award-forbes-engineers.png" alt="Forbes America's Best Employers for Engineers 2024">
        <div class="award-caption">Forbes America's Best Employer for Engineers- 2024</div>
      </div>
      <div class="award-item">
        <img src="/images/award-newsweek-trustworthy.png" alt="Newsweek Most Trustworthy Companies 2023">
      </div>
      <div class="award-item">
        <img src="/images/award-forbes-employers.png" alt="Forbes America's Best Employers">
      </div>
    </div>

    <button class="nav-btn" aria-label="Next">
      <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
    </button>
  </div>

  <div class="dots">
    <div class="dot active"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
  </div>
</div>
```

### Recent Company News
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, brand-building
- **Tags:** news-grid, articles, read-more
- **Reusability:** medium

```html
<div class="comp-news-section">
  <style>
    .comp-news-section {
      --font-family: 'futura-pt', system-ui, sans-serif;
      --text-dark: #000000;
      --text-gray: #686869;
      --border-color: #e5e5e5;
      
      font-family: var(--font-family);
      padding: 60px 40px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .comp-news-section h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin-top: 0;
      margin-bottom: 40px;
    }

    .comp-news-section .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 32px;
      position: relative;
    }

    .comp-news-section .card {
      display: flex;
      flex-direction: column;
    }

    .comp-news-section .card-image {
      width: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
      margin-bottom: 20px;
    }

    .comp-news-section .category {
      font-size: 12px;
      text-transform: uppercase;
      color: var(--text-gray);
      margin-bottom: 8px;
      letter-spacing: 0.5px;
    }

    .comp-news-section h3 {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 12px 0;
      line-height: 1.4;
    }

    .comp-news-section p {
      font-size: 14px;
      color: var(--text-gray);
      line-height: 1.6;
      margin: 0 0 24px 0;
      flex-grow: 1;
    }

    .comp-news-section .read-more {
      display: inline-flex;
      align-items: center;
      font-size: 14px;
      font-weight: 700;
      color: var(--text-dark);
      text-decoration: none;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 8px;
      width: 100%;
      transition: border-color 0.2s;
    }

    .comp-news-section .read-more:hover {
      border-color: var(--text-dark);
    }

    .comp-news-section .read-more svg {
      width: 16px;
      height: 16px;
      margin-left: auto;
      fill: currentColor;
    }

    .comp-news-section .nav-arrow {
      position: absolute;
      right: -20px;
      top: 30%;
      width: 40px;
      height: 40px;
      background: #ffffff;
      border: 1px solid var(--border-color);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      z-index: 2;
    }

    @media (max-width: 1024px) {
      .comp-news-section .grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .comp-news-section {
        padding: 40px 24px;
      }
      .comp-news-section .grid {
        grid-template-columns: 1fr;
      }
      .comp-news-section .nav-arrow {
        display: none;
      }
    }
  </style>

  <h2>Recent company news and announcements</h2>
  
  <div class="grid">
    <div class="card">
      <img src="/images/news-foundation.jpg" alt="Group of volunteers in blue shirts" class="card-image">
      <h3>[Company] Corporate Foundation Announces $1.2 Million in spring 2024 grants</h3>
      <p>[Company]'s philanthropic foundation donated over $1.2 million dollars in community grants this spring.</p>
      <a href="#" class="read-more">
        Read more
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
      </a>
    </div>

    <div class="card">
      <img src="/images/news-interns.jpg" alt="Large group of interns outside building" class="card-image">
      <h3>Fueling the Future: Meet [Company]'s 2024 interns</h3>
      <p>[Company] welcomes its 2024 intern class, investing in future leaders through hands-on experience, mentorship and meaningful work across the enterprise.</p>
      <a href="#" class="read-more">
        Read more
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
      </a>
    </div>

    <div class="card">
      <img src="/images/news-shawn-brown.jpg" alt="Headshot of Shawn Brown" class="card-image">
      <div class="category">COMPANY NEWS</div>
      <h3>[Company] Corporation Names Shawn Brown President of Bright Wood Company</h3>
      <p>[Company] announced the appointment of Shawn Brown as president of Bright Wood Company LLC ("Bright Wood").</p>
      <a href="#" class="read-more">
        Read more
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
      </a>
    </div>
    
    <button class="nav-arrow" aria-label="Next news">
      <svg viewBox="0 0 24 24" width="24" height="24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
    </button>
  </div>
</div>
```

### Our Story Section
- **Category:** Content
- **Position:** mid page
- **Conversion Function:** brand-building, credibility
- **Tags:** history, split-layout, text-image
- **Reusability:** medium

```html
<div class="comp-our-story">
  <style>
    .comp-our-story {
      --font-family: 'futura-pt', system-ui, sans-serif;
      --primary: #f26924;
      --text-dark: #000000;
      --text-gray: #686869;
      
      font-family: var(--font-family);
      padding: 80px 40px;
      max-width: 1400px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }

    .comp-our-story .content {
      max-width: 500px;
    }

    .comp-our-story h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin-top: 0;
      margin-bottom: 24px;
    }

    .comp-our-story p {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-gray);
      margin: 0 0 32px 0;
    }

    .comp-our-story .btn-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 10px 24px;
      border: 2px solid var(--primary);
      border-radius: 65px;
      background-color: transparent;
      color: var(--text-dark);
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
    }

    .comp-our-story .btn-pill:hover {
      background-color: var(--primary);
      color: #ffffff;
    }

    .comp-our-story .btn-pill svg {
      width: 16px;
      height: 16px;
      margin-left: 8px;
      fill: currentColor;
    }

    .comp-our-story .image-container img {
      width: 100%;
      height: auto;
      display: block;
    }

    @media (max-width: 900px) {
      .comp-our-story {
        grid-template-columns: 1fr;
        padding: 40px 24px;
        gap: 40px;
      }
      .comp-our-story .content {
        max-width: 100%;
      }
    }
  </style>

  <div class="content">
    <h2>Our story</h2>
    <p>Since 1903, our drive to make windows and doors that are different and better has been at the heart of our company. It has led us to innovate new products, set higher standards for our entire industry and, ultimately, be the #1 trusted and recommended window and door brand<sup>2</sup>.</p>
    <a href="#" class="btn-pill">
      Learn more about who we are
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    </a>
  </div>
  
  <div class="image-container">
    <img src="/images/history-workers.jpg" alt="Historical black and white photo of workers loading wood">
  </div>
</div>
```

### Corporate Responsibility Section
- **Category:** Content
- **Position:** mid page
- **Conversion Function:** brand-building, credibility
- **Tags:** split-layout, text-image, dual-cta
- **Reusability:** medium

```html
<div class="comp-corp-resp">
  <style>
    .comp-corp-resp {
      --font-family: 'futura-pt', system-ui, sans-serif;
      --primary: #f26924;
      --text-dark: #000000;
      --text-gray: #686869;
      
      font-family: var(--font-family);
      padding: 80px 40px;
      max-width: 1400px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }

    .comp-corp-resp .image-container img {
      width: 100%;
      height: auto;
      display: block;
    }

    .comp-corp-resp .content {
      max-width: 500px;
    }

    .comp-corp-resp h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin-top: 0;
      margin-bottom: 24px;
    }

    .comp-corp-resp p {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-gray);
      margin: 0 0 32px 0;
    }

    .comp-corp-resp .btn-group {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }

    .comp-corp-resp .btn-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 10px 24px;
      border: 2px solid var(--primary);
      border-radius: 65px;
      background-color: transparent;
      color: var(--text-dark);
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
    }

    .comp-corp-resp .btn-pill.secondary {
      border-color: var(--text-dark);
    }

    .comp-corp-resp .btn-pill:hover {
      background-color: var(--primary);
      border-color: var(--primary);
      color: #ffffff;
    }
    
    .comp-corp-resp .btn-pill.secondary:hover {
      background-color: var(--text-dark);
      color: #ffffff;
    }

    .comp-corp-resp .btn-pill svg {
      width: 16px;
      height: 16px;
      margin-left: 8px;
      fill: currentColor;
    }

    @media (max-width: 900px) {
      .comp-corp-resp {
        grid-template-columns: 1fr;
        padding: 40px 24px;
        gap: 40px;
      }
      /* Swap order on mobile so image is on top */
      .comp-corp-resp .image-container {
        order: -1;
      }
      .comp-corp-resp .content {
        max-width: 100%;
      }
    }
  </style>

  <div class="image-container">
    <img src="/images/corp-resp-workers.jpg" alt="Workers in hard hats with shirts saying The Strongest Foundations Are Built Together">
  </div>

  <div class="content">
    <h2>Corporate Responsibility</h2>
    <p>We understand that our corporate policies have an impact on our people, planet, and communities. That's why we're committed to ethical business practices that reflect our vision to make the world a better place by living up to the promise that everyone benefits from their association with [Company].</p>
    <div class="btn-group">
      <a href="#" class="btn-pill">
        Learn more
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
      </a>
      <a href="#" class="btn-pill secondary">
        Explore our terms and policies
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Join Our Team CTA
- **Category:** Call to Action
- **Position:** below fold
- **Conversion Function:** lead-gen, recruitment
- **Tags:** full-width-bg, cta-banner
- **Reusability:** high

```html
<div class="comp-join-team">
  <style>
    .comp-join-team {
      --font-family: 'futura-pt', system-ui, sans-serif;
      position: relative;
      font-family: var(--font-family);
      width: 100%;
      height: 400px;
      display: flex;
      align-items: center;
      overflow: hidden;
    }

    .comp-join-team .bg-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 1;
    }

    .comp-join-team .overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0) 100%);
      z-index: 2;
    }

    .comp-join-team .content {
      position: relative;
      z-index: 3;
      padding: 0 80px;
      color: #ffffff;
      max-width: 600px;
    }

    .comp-join-team h2 {
      font-size: 36px;
      font-weight: 700;
      margin: 0 0 16px 0;
    }

    .comp-join-team p {
      font-size: 16px;
      margin: 0 0 32px 0;
    }

    .comp-join-team .btn-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 28px;
      border-radius: 65px;
      background-color: #ffffff;
      color: #000000;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      transition: background-color 0.2s;
    }

    .comp-join-team .btn-pill:hover {
      background-color: #f26924;
      color: #ffffff;
    }

    .comp-join-team .btn-pill svg {
      width: 16px;
      height: 16px;
      margin-left: 8px;
      fill: currentColor;
    }

    @media (max-width: 768px) {
      .comp-join-team {
        height: 350px;
      }
      .comp-join-team .content {
        padding: 0 24px;
      }
      .comp-join-team h2 {
        font-size: 28px;
      }
    }
  </style>

  <img src="/images/join-team-bg.jpg" alt="Smiling woman looking off camera" class="bg-image">
  <div class="overlay"></div>
  
  <div class="content">
    <h2>Join our team</h2>
    <p>Ready to make a difference? We're excited to meet you.</p>
    <a href="#" class="btn-pill">
      Explore career opportunities
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    </a>
  </div>
</div>
```

### Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, credibility
- **Tags:** fat-footer, links-grid, social-icons, legal
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-color: #000000;
      --text-color: #ffffff;
      --text-muted: #c4bfb6;
      --font-family: 'futura-pt', system-ui, sans-serif;
      
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-family);
      padding: 60px 40px 40px;
    }

    .comp-footer .footer-grid {
      display: grid;
      grid-template-columns: 2fr repeat(5, 1fr);
      gap: 40px;
      max-width: 1400px;
      margin: 0 auto 60px;
    }

    .comp-footer .brand-col h3 {
      font-size: 14px;
      font-weight: 700;
      margin: 0 0 16px 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .comp-footer .brand-col p {
      font-size: 12px;
      color: var(--text-muted);
      line-height: 1.5;
      margin: 0 0 24px 0;
    }

    .comp-footer .social-icons {
      display: flex;
      gap: 12px;
    }

    .comp-footer .social-icon {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background-color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #000000;
      text-decoration: none;
    }

    .comp-footer .social-icon svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }

    .comp-footer .link-col h4 {
      font-size: 12px;
      font-weight: 700;
      margin: 0 0 16px 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .comp-footer .link-col ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .comp-footer .link-col li {
      margin-bottom: 12px;
    }

    .comp-footer .link-col a {
      color: var(--text-color);
      text-decoration: none;
      font-size: 12px;
      transition: color 0.2s;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .comp-footer .link-col a:hover {
      color: #f26924;
    }

    .comp-footer .link-col a svg {
      width: 12px;
      height: 12px;
      fill: currentColor;
    }

    .comp-footer .footer-bottom {
      max-width: 1400px;
      margin: 0 auto;
      border-top: 1px solid #333333;
      padding-top: 24px;
      font-size: 12px;
      color: var(--text-muted);
    }

    .comp-footer .footer-bottom p {
      margin: 0 0 12px 0;
    }

    .comp-footer .legal-links {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }

    .comp-footer .legal-links a {
      color: var(--text-muted);
      text-decoration: none;
    }
    
    .comp-footer .legal-links a:hover {
      text-decoration: underline;
    }

    .comp-footer .legal-links span {
      color: #333333;
    }

    @media (max-width: 1024px) {
      .comp-footer .footer-grid {
        grid-template-columns: repeat(3, 1fr);
      }
      .comp-footer .brand-col {
        grid-column: span 3;
      }
    }

    @media (max-width: 768px) {
      .comp-footer {
        padding: 40px 24px 24px;
      }
      .comp-footer .footer-grid {
        grid-template-columns: 1fr;
        gap: 32px;
      }
      .comp-footer .brand-col {
        grid-column: span 1;
      }
    }
  </style>

  <div class="footer-grid">
    <div class="brand-col">
      <h3>TRUST YOUR HOME TO [COMPANY]™</h3>
      <p>©2024 [COMPANY] CORPORATION. ALL RIGHTS RESERVED.</p>
      <div class="social-icons">
        <a href="#" class="social-icon" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 

---

## Page: Full-Page.Png

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** trust-building, credibility
- **Tags:** hero-image, brand-statement, breadcrumbs
- **Reusability:** low

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --primary: #f26924;
      --bg-white: #ffffff;
      --text-main: #000000;
      --text-light: #ffffff;
      --text-muted: #686869;
      --font-heading: 'futura-pt', system-ui, sans-serif;
      --font-body: 'open-sans', system-ui, sans-serif;
      font-family: var(--font-body);
      background-color: var(--bg-white);
    }
    .comp-hero-section .breadcrumbs {
      padding: 16px 40px;
      font-size: 12px;
      color: var(--text-main);
    }
    .comp-hero-section .breadcrumbs a {
      color: var(--text-main);
      text-decoration: none;
    }
    .comp-hero-section .breadcrumbs a:hover {
      text-decoration: underline;
    }
    .comp-hero-section .hero-container {
      position: relative;
      width: 100%;
      height: 600px;
      background-image: url('https://images.unsplash.com/photo-1504307651254-35680f356f12?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80');
      background-size: cover;
      background-position: center;
      display: flex;
      align-items: center;
      padding: 0 80px;
    }
    .comp-hero-section .hero-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0) 100%);
    }
    .comp-hero-section .hero-content {
      position: relative;
      z-index: 1;
      max-width: 600px;
    }
    .comp-hero-section .hero-title {
      font-family: var(--font-heading);
      font-size: 48px;
      font-weight: 600;
      line-height: 1.2;
      color: var(--text-light);
      margin: 0;
    }
    .comp-hero-section .footnote {
      padding: 16px 40px;
      font-size: 10px;
      color: var(--text-muted);
    }
    @media (max-width: 768px) {
      .comp-hero-section .hero-container {
        height: 400px;
        padding: 0 24px;
      }
      .comp-hero-section .hero-title {
        font-size: 36px;
      }
      .comp-hero-section .breadcrumbs,
      .comp-hero-section .footnote {
        padding: 16px 24px;
      }
    }
  </style>
  
  <div class="breadcrumbs">
    <a href="#">Home</a> &gt; <span>About</span>
  </div>
  
  <div class="hero-container">
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <h1 class="hero-title">America's most loved brand<br>of windows and doors¹</h1>
    </div>
  </div>
  
  <div class="footnote">
    ¹2022 Brand Surveys of U.S. realtors, contractors, builders & homeowners
  </div>
</div>
```

### About Us & Core Values
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** about-us, core-values, grid-layout, image-cards
- **Reusability:** high

```html
<div class="comp-about-values">
  <style>
    .comp-about-values {
      --primary: #f26924;
      --bg-white: #ffffff;
      --text-main: #000000;
      --text-muted: #686869;
      --font-heading: 'futura-pt', system-ui, sans-serif;
      --font-body: 'open-sans', system-ui, sans-serif;
      font-family: var(--font-body);
      background-color: var(--bg-white);
      padding: 64px 40px;
      max-width: 1440px;
      margin: 0 auto;
    }
    .comp-about-values .section-title {
      font-family: var(--font-heading);
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 24px;
    }
    .comp-about-values .about-text {
      font-size: 16px;
      line-height: 1.5;
      color: var(--text-muted);
      margin-bottom: 64px;
      max-width: 1200px;
    }
    .comp-about-values .values-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 40px;
    }
    .comp-about-values .value-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
    .comp-about-values .value-image {
      width: 100%;
      height: 300px;
      object-fit: cover;
      margin-bottom: 24px;
    }
    .comp-about-values .value-title {
      font-family: var(--font-heading);
      font-size: 24px;
      font-weight: 600;
      color: var(--text-main);
      margin-bottom: 16px;
    }
    .comp-about-values .btn-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 32px;
      border: 2px solid var(--primary);
      border-radius: 50px;
      background: transparent;
      color: var(--text-main);
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
      gap: 8px;
      transition: all 0.3s ease;
    }
    .comp-about-values .btn-outline:hover {
      background: var(--primary);
      color: var(--bg-white);
    }
    .comp-about-values .btn-outline svg {
      fill: var(--primary);
      width: 16px;
      height: 16px;
      transition: fill 0.3s ease;
    }
    .comp-about-values .btn-outline:hover svg {
      fill: var(--bg-white);
    }
    @media (max-width: 768px) {
      .comp-about-values {
        padding: 40px 24px;
      }
      .comp-about-values .values-grid {
        grid-template-columns: 1fr;
      }
      .comp-about-values .value-image {
        height: 250px;
      }
    }
  </style>

  <h2 class="section-title">About us</h2>
  <p class="about-text">
    We see possibility everywhere, every day and in everything we do. The possibility for our employees to achieve their dreams, for our communities to be stronger and for everyone to have a healthier, happier place to live. Our portfolio of brands — is crafted to serve customers across the new residential, home improvement and light commercial building sector, and our more than 12,000 employees are inspired every day to deliver exceptional experiences that turn possibility into reality.
  </p>

  <h2 class="section-title" style="margin-bottom: 40px;">Turning possibility into reality</h2>
  
  <div class="values-grid">
    <div class="value-card">
      <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Quality" class="value-image">
      <h3 class="value-title">Quality</h3>
      <a href="#" class="btn-outline">
        We do what's right
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
      </a>
    </div>
    
    <div class="value-card">
      <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Innovation" class="value-image">
      <h3 class="value-title">Innovation</h3>
      <a href="#" class="btn-outline">
        We imagine what's possible
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
      </a>
    </div>
    
    <div class="value-card">
      <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Company Culture" class="value-image">
      <h3 class="value-title">Company Culture</h3>
      <a href="#" class="btn-outline">
        We're stronger together
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
      </a>
    </div>
    
    <div class="value-card">
      <img src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Community" class="value-image">
      <h3 class="value-title">Community</h3>
      <a href="#" class="btn-outline">
        We support our communities
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Awards & Recognition Carousel
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof, credibility
- **Tags:** awards, badges, carousel
- **Reusability:** medium

```html
<div class="comp-awards-carousel">
  <style>
    .comp-awards-carousel {
      --primary: #f26924;
      --bg-white: #ffffff;
      --text-main: #000000;
      --text-muted: #686869;
      --border-color: #e5e7eb;
      --font-heading: 'futura-pt', system-ui, sans-serif;
      --font-body: 'open-sans', system-ui, sans-serif;
      font-family: var(--font-body);
      background-color: var(--bg-white);
      padding: 64px 40px;
      max-width: 1440px;
      margin: 0 auto;
      text-align: center;
    }
    .comp-awards-carousel .section-title {
      font-family: var(--font-heading);
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 48px;
      text-align: left;
    }
    .comp-awards-carousel .carousel-container {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 24px;
      position: relative;
      overflow: hidden;
      padding: 20px 0;
    }
    .comp-awards-carousel .award-item {
      flex: 0 0 auto;
      opacity: 0.5;
      transition: all 0.3s ease;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-awards-carousel .award-item.active {
      opacity: 1;
      transform: scale(1.1);
      z-index: 2;
    }
    .comp-awards-carousel .award-img {
      height: 120px;
      object-fit: contain;
    }
    .comp-awards-carousel .award-item.active .award-img {
      height: 200px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }
    .comp-awards-carousel .award-caption {
      margin-top: 16px;
      font-size: 14px;
      color: var(--text-main);
      max-width: 200px;
      display: none;
    }
    .comp-awards-carousel .award-item.active .award-caption {
      display: block;
    }
    .comp-awards-carousel .nav-btn {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: var(--bg-white);
      border: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 10;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    }
    .comp-awards-carousel .nav-btn.prev { left: 10%; }
    .comp-awards-carousel .nav-btn.next { right: 10%; }
    .comp-awards-carousel .nav-btn svg {
      width: 20px;
      height: 20px;
      fill: none;
      stroke: var(--text-main);
      stroke-width: 2;
    }
    .comp-awards-carousel .dots {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-top: 32px;
    }
    .comp-awards-carousel .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: #d1d5db;
      cursor: pointer;
    }
    .comp-awards-carousel .dot.active {
      background-color: var(--text-main);
    }
    @media (max-width: 768px) {
      .comp-awards-carousel { padding: 40px 24px; }
      .comp-awards-carousel .award-item { display: none; }
      .comp-awards-carousel .award-item.active { display: flex; transform: scale(1); }
      .comp-awards-carousel .nav-btn.prev { left: 0; }
      .comp-awards-carousel .nav-btn.next { right: 0; }
    }
  </style>

  <h2 class="section-title">Awards & recognition</h2>
  
  <div class="carousel-container">
    <button class="nav-btn prev" aria-label="Previous">
      <svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    
    <div class="award-item">
      <img src="https://via.placeholder.com/150x100/e5e7eb/686869?text=Newsweek+Award" alt="Newsweek Award" class="award-img">
    </div>
    <div class="award-item">
      <img src="https://via.placeholder.com/150x100/e5e7eb/686869?text=Greatest+Workplaces" alt="Greatest Workplaces" class="award-img">
    </div>
    
    <div class="award-item active">
      <img src="https://via.placeholder.com/250x250/000000/ffffff?text=Forbes+Best+Employers" alt="Forbes Best Employers" class="award-img" style="border: 4px solid #000;">
      <div class="award-caption">Forbes America's Best Employers for Engineers - 2026</div>
    </div>
    
    <div class="award-item">
      <img src="https://via.placeholder.com/150x200/e5e7eb/686869?text=Most+Trustworthy" alt="Most Trustworthy" class="award-img">
    </div>
    <div class="award-item">
      <img src="https://via.placeholder.com/150x100/e5e7eb/686869?text=Forbes+2025" alt="Forbes 2025" class="award-img">
    </div>

    <button class="nav-btn next" aria-label="Next">
      <svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
  </div>
  
  <div class="dots">
    <div class="dot active"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
  </div>
</div>
```

### News & Announcements Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, direct-response
- **Tags:** news, blog-cards, grid
- **Reusability:** high

```html
<div class="comp-news-grid">
  <style>
    .comp-news-grid {
      --primary: #f26924;
      --bg-white: #ffffff;
      --text-main: #000000;
      --text-muted: #686869;
      --font-heading: 'futura-pt', system-ui, sans-serif;
      --font-body: 'open-sans', system-ui, sans-serif;
      font-family: var(--font-body);
      background-color: var(--bg-white);
      padding: 64px 40px;
      max-width: 1440px;
      margin: 0 auto;
    }
    .comp-news-grid .section-title {
      font-family: var(--font-heading);
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 40px;
    }
    .comp-news-grid .grid-container {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 32px;
    }
    .comp-news-grid .news-card {
      display: flex;
      flex-direction: column;
    }
    .comp-news-grid .news-image {
      width: 100%;
      height: 240px;
      object-fit: cover;
      margin-bottom: 24px;
    }
    .comp-news-grid .news-category {
      font-size: 12px;
      text-transform: uppercase;
      color: var(--text-muted);
      margin-bottom: 8px;
      letter-spacing: 0.05em;
    }
    .comp-news-grid .news-title {
      font-family: var(--font-heading);
      font-size: 20px;
      font-weight: 600;
      color: var(--text-main);
      margin-bottom: 16px;
      line-height: 1.3;
    }
    .comp-news-grid .news-excerpt {
      font-size: 14px;
      color: var(--text-muted);
      line-height: 1.6;
      margin-bottom: 24px;
      flex-grow: 1;
    }
    .comp-news-grid .read-more {
      display: inline-flex;
      align-items: center;
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 16px;
      color: var(--text-main);
      text-decoration: none;
      gap: 8px;
      padding-bottom: 8px;
      border-bottom: 1px solid #e5e7eb;
      width: 100%;
    }
    .comp-news-grid .read-more svg {
      width: 16px;
      height: 16px;
      transition: transform 0.3s ease;
    }
    .comp-news-grid .read-more:hover svg {
      transform: translateX(4px);
    }
    @media (max-width: 1024px) {
      .comp-news-grid .grid-container { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 768px) {
      .comp-news-grid { padding: 40px 24px; }
      .comp-news-grid .grid-container { grid-template-columns: 1fr; }
    }
  </style>

  <h2 class="section-title">Recent company news and announcements</h2>
  
  <div class="grid-container">
    <div class="news-card">
      <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Team volunteering" class="news-image">
      <h3 class="news-title">Corporate Foundation Announces $1.2 Million in spring 2026 grants</h3>
      <p class="news-excerpt">Our philanthropic foundation donated over $1.2 million dollars in community grants this spring.</p>
      <a href="#" class="read-more">Read more <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
    </div>
    
    <div class="news-card">
      <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Interns group photo" class="news-image">
      <h3 class="news-title">Fueling the Future: Meet Our 2026 interns</h3>
      <p class="news-excerpt">We welcome its 2026 intern class, investing in future leaders through hands-on experience, mentorship and meaningful work across the enterprise.</p>
      <a href="#" class="read-more">Read more <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
    </div>
    
    <div class="news-card">
      <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Executive headshot" class="news-image">
      <div class="news-category">COMPANY NEWS</div>
      <h3 class="news-title">Corporation Names Shawn Brown President of Bright Wood Company</h3>
      <p class="news-excerpt">We announced the appointment of Shawn Brown as president of Bright Wood Company LLC ("Bright Wood").</p>
      <a href="#" class="read-more">Read more <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
    </div>
  </div>
</div>
```

### Our Story Section
- **Category:** Before/After Gallery (adapted for history)
- **Position:** mid page
- **Conversion Function:** trust-building, credibility
- **Tags:** history, split-layout, images
- **Reusability:** medium

```html
<div class="comp-our-story">
  <style>
    .comp-our-story {
      --primary: #f26924;
      --bg-white: #ffffff;
      --text-main: #000000;
      --text-muted: #686869;
      --font-heading: 'futura-pt', system-ui, sans-serif;
      --font-body: 'open-sans', system-ui, sans-serif;
      font-family: var(--font-body);
      background-color: var(--bg-white);
      padding: 80px 40px;
      max-width: 1440px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 64px;
      align-items: center;
    }
    .comp-our-story .content-col {
      max-width: 500px;
    }
    .comp-our-story .section-title {
      font-family: var(--font-heading);
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 24px;
    }
    .comp-our-story .story-text {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-muted);
      margin-bottom: 32px;
    }
    .comp-our-story .btn-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 32px;
      border: 2px solid var(--primary);
      border-radius: 50px;
      background: transparent;
      color: var(--text-main);
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
      gap: 8px;
      transition: all 0.3s ease;
    }
    .comp-our-story .btn-outline:hover {
      background: var(--primary);
      color: var(--bg-white);
    }
    .comp-our-story .btn-outline svg {
      fill: none;
      stroke: var(--text-main);
      width: 16px;
      height: 16px;
      transition: stroke 0.3s ease;
    }
    .comp-our-story .btn-outline:hover svg {
      stroke: var(--bg-white);
    }
    .comp-our-story .images-col {
      display: flex;
      gap: 16px;
    }
    .comp-our-story .history-img {
      width: 50%;
      height: auto;
      object-fit: cover;
      filter: grayscale(100%);
    }
    @media (max-width: 992px) {
      .comp-our-story {
        grid-template-columns: 1fr;
        gap: 40px;
        padding: 40px 24px;
      }
      .comp-our-story .content-col {
        max-width: 100%;
      }
    }
  </style>

  <div class="content-col">
    <h2 class="section-title">Our story</h2>
    <p class="story-text">
      Since 1903, our drive to make windows and doors that are different and better has been at the heart of our company. It has led us to innovate new products, set higher standards for our entire industry and, ultimately, be the #1 trusted and recommended window and door brand².
    </p>
    <a href="#" class="btn-outline">
      Learn more about who we are
      <svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>
  </div>
  
  <div class="images-col">
    <img src="https://images.unsplash.com/photo-1505816014357-96b5ff457e9a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Historical factory worker" class="history-img">
    <img src="https://images.unsplash.com/photo-1581092335397-9583eb92d232?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Historical factory interior" class="history-img">
  </div>
</div>
```

### Site Header (Utility + Main Nav)
- **Category:** Sticky Mobile Bar / Navigation
- **Position:** top (visually mid-page in screenshot)
- **Conversion Function:** navigation, direct-response
- **Tags:** sticky-header, utility-bar, main-nav, quote-button
- **Reusability:** high

```html
<div class="comp-site-header">
  <style>
    .comp-site-header {
      --primary: #f26924;
      --bg-black: #000000;
      --bg-white: #ffffff;
      --text-light: #ffffff;
      --text-main: #000000;
      --font-heading: 'futura-pt', system-ui, sans-serif;
      --font-body: 'open-sans', system-ui, sans-serif;
      font-family: var(--font-body);
      width: 100%;
      border-bottom: 1px solid #e5e7eb;
    }
    .comp-site-header .utility-bar {
      background-color: var(--bg-black);
      color: var(--text-light);
      padding: 8px 40px;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      font-size: 12px;
      gap: 16px;
    }
    .comp-site-header .utility-link {
      color: var(--text-light);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .comp-site-header .utility-link:hover {
      text-decoration: underline;
    }
    .comp-site-header .divider {
      color: #686869;
    }
    .comp-site-header .main-nav {
      background-color: var(--bg-white);
      padding: 16px 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .comp-site-header .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-heading);
      font-weight: 700;
      font-size: 20px;
      color: var(--text-main);
      text-decoration: none;
    }
    .comp-site-header .logo-icon {
      width: 32px;
      height: 32px;
      background: linear-gradient(135deg, var(--primary) 50%, var(--bg-black) 50%);
    }
    .comp-site-header .nav-links {
      display: flex;
      gap: 32px;
      align-items: center;
    }
    .comp-site-header .nav-item {
      color: var(--text-main);
      text-decoration: none;
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 14px;
    }
    .comp-site-header .nav-item:hover {
      color: var(--primary);
    }
    .comp-site-header .actions {
      display: flex;
      align-items: center;
      gap: 24px;
    }
    .comp-site-header .btn-quote {
      padding: 10px 24px;
      border: 2px solid var(--primary);
      border-radius: 50px;
      color: var(--text-main);
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 14px;
      text-decoration: none;
      transition: all 0.3s ease;
    }
    .comp-site-header .btn-quote:hover {
      background-color: var(--primary);
      color: var(--bg-white);
    }
    .comp-site-header .search-icon {
      width: 20px;
      height: 20px;
      cursor: pointer;
    }
    @media (max-width: 1024px) {
      .comp-site-header .nav-links { display: none; }
      .comp-site-header .utility-bar { justify-content: center; flex-wrap: wrap; }
    }
    @media (max-width: 768px) {
      .comp-site-header .utility-bar, .comp-site-header .main-nav { padding: 12px 24px; }
      .comp-site-header .btn-quote { display: none; }
    }
  </style>

  <div class="utility-bar">
    <a href="#" class="utility-link">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
      Where to Buy
    </a>
    <span class="divider">|</span>
    <a href="#" class="utility-link">Find A Contractor</a>
    <span class="divider">|</span>
    <a href="#" class="utility-link">Installed Product Service</a>
    <span class="divider">|</span>
    <a href="#" class="utility-link">Become A Certified Contractor</a>
    <span class="divider">|</span>
    <a href="#" class="utility-link">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
      My Favorites (0)
    </a>
    <span class="divider">|</span>
    <a href="tel:18004264261" class="utility-link" style="font-weight: bold;">1-800-426-4261</a>
  </div>

  <div class="main-nav">
    <a href="#" class="logo">
      <div class="logo-icon"></div>
      COMPANY NAME
    </a>
    
    <div class="nav-links">
      <a href="#" class="nav-item">Windows & Doors</a>
      <a href="#" class="nav-item">Inspiration</a>
      <a href="#" class="nav-item">Parts & Product Support</a>
      <a href="#" class="nav-item">Technical Documents</a>
      <a href="#" class="nav-item">For Professionals</a>
    </div>
    
    <div class="actions">
      <a href="#" class="btn-quote">Request A Quote</a>
      <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
    </div>
  </div>
</div>
```

### Corporate Responsibility
- **Category:** Service Grid (Split Layout)
- **Position:** lower page
- **Conversion Function:** trust-building, education
- **Tags:** corporate-responsibility, split-layout, dual-cta
- **Reusability:** medium

```html
<div class="comp-corporate-responsibility">
  <style>
    .comp-corporate-responsibility {
      --primary: #f26924;
      --bg-white: #ffffff;
      --text-main: #000000;
      --text-muted: #686869;
      --font-heading: 'futura-pt', system-ui, sans-serif;
      --font-body: 'open-sans', system-ui, sans-serif;
      font-family: var(--font-body);
      background-color: var(--bg-white);
      padding: 80px 40px;
      max-width: 1440px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 64px;
      align-items: center;
    }
    .comp-corporate-responsibility .image-col img {
      width: 100%;
      height: auto;
      object-fit: cover;
    }
    .comp-corporate-responsibility .content-col {
      max-width: 600px;
    }
    .comp-corporate-responsibility .section-title {
      font-family: var(--font-heading);
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 24px;
    }
    .comp-corporate-responsibility .desc-text {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-muted);
      margin-bottom: 32px;
    }
    .comp-corporate-responsibility .btn-group {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }
    .comp-corporate-responsibility .btn-outline-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 32px;
      border: 2px solid var(--primary);
      border-radius: 50px;
      background: transparent;
      color: var(--text-main);
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
      gap: 8px;
      transition: all 0.3s ease;
    }
    .comp-corporate-responsibility .btn-outline-primary:hover {
      background: var(--primary);
      color: var(--bg-white);
    }
    .comp-corporate-responsibility .btn-outline-primary svg { stroke: var(--text-main); width: 16px; height: 16px; }
    .comp-corporate-responsibility .btn-outline-primary:hover svg { stroke: var(--bg-white); }
    
    .comp-corporate-responsibility .btn-outline-dark {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 32px;
      border: 2px solid var(--text-main);
      border-radius: 50px;
      background: transparent;
      color: var(--text-main);
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
      gap: 8px;
      transition: all 0.3s ease;
    }
    .comp-corporate-responsibility .btn-outline-dark:hover {
      background: var(--text-main);
      color: var(--bg-white);
    }
    .comp-corporate-responsibility .btn-outline-dark svg { stroke: var(--text-main); width: 16px; height: 16px; }
    .comp-corporate-responsibility .btn-outline-dark:hover svg { stroke: var(--bg-white); }

    @media (max-width: 992px) {
      .comp-corporate-responsibility {
        grid-template-columns: 1fr;
        gap: 40px;
        padding: 40px 24px;
      }
    }
  </style>

  <div class="image-col">
    <img src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Workers in orange shirts">
  </div>
  
  <div class="content-col">
    <h2 class="section-title">Corporate Responsibility</h2>
    <p class="desc-text">
      We understand that our corporate policies have an impact on our people, planet, and communities. That's why we're committed to ethical business practices that reflect our vision to make the world a better place by living up to the promise that everyone benefits from their association with our company.
    </p>
    <div class="btn-group">
      <a href="#" class="btn-outline-primary">
        Learn more
        <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
      <a href="#" class="btn-outline-dark">
        Explore our terms and policies
        <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Join Our Team Banner
- **Category:** Direct Response
- **Position:** lower page
- **Conversion Function:** lead-gen (recruiting)
- **Tags:** banner, careers, cta
- **Reusability:** high

```html
<div class="comp-join-team">
  <style>
    .comp-join-team {
      --primary: #f26924;
      --bg-white: #ffffff;
      --text-main: #000000;
      --text-light: #ffffff;
      --font-heading: 'futura-pt', system-ui, sans-serif;
      --font-body: 'open-sans', system-ui, sans-serif;
      font-family: var(--font-body);
      position: relative;
      width: 100%;
      height: 400px;
      background-image: url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80');
      background-size: cover;
      background-position: center;
      display: flex;
      align-items: center;
    }
    .comp-join-team .overlay {
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0) 100%);
    }
    .comp-join-team .content {
      position: relative;
      z-index: 1;
      padding: 0 80px;
      max-width: 600px;
    }
    .comp-join-team .title {
      font-family: var(--font-heading);
      font-size: 36px;
      font-weight: 700;
      color: var(--text-light);
      margin-bottom: 16px;
    }
    .comp-join-team .desc {
      font-size: 18px;
      color: var(--text-light);
      margin-bottom: 32px;
    }
    .comp-join-team .btn-solid {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 32px;
      border-radius: 50px;
      background: var(--bg-white);
      color: var(--text-main);
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
      gap: 8px;
      transition: background 0.3s ease;
    }
    .comp-join-team .btn-solid:hover {
      background: #f0f0f0;
    }
    .comp-join-team .btn-solid svg {
      stroke: var(--primary);
      width: 16px;
      height: 16px;
    }
    .comp-join-team .feedback-tab {
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%) rotate(-90deg);
      transform-origin: left bottom;
      background-color: var(--primary);
      color: var(--text-light);
      padding: 8px 16px;
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 14px;


---

## Page: Hero.Png

### Footnote Disclaimer
- **Category:** Legal Disclaimer
- **Position:** mid page
- **Conversion Function:** credibility
- **Tags:** footnote, legal, small-print, survey-source
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-footnote-disclaimer">
  <style>
    .comp-footnote-disclaimer {
      /* Colors */
      --color-text-muted: #686869;
      --color-bg: #ffffff;
      
      /* Typography */
      --font-sans: "futura-pt", system-ui, -apple-system, sans-serif;
      --font-size-base: 12px;
      --line-height-base: 15.6px;
      --font-size-sup: 10.5px;
      --font-weight-regular: 400;
      
      /* Spacing */
      --spacing-container-padding-y: 24px;
      --spacing-container-padding-x: 20px;
      
      background-color: var(--color-bg);
      padding: var(--spacing-container-padding-y) var(--spacing-container-padding-x);
      display: flex;
      justify-content: flex-start;
      width: 100%;
      box-sizing: border-box;
    }

    .comp-footnote-disclaimer .inner-container {
      max-width: 1280px; /* Desktop breakpoint */
      margin: 0 auto;
      width: 100%;
      padding: 0 20px;
      box-sizing: border-box;
    }

    .comp-footnote-disclaimer p {
      font-family: var(--font-sans);
      font-size: var(--font-size-base);
      font-weight: var(--font-weight-regular);
      color: var(--color-text-muted);
      line-height: var(--line-height-base);
      margin: 0;
      letter-spacing: normal;
    }

    .comp-footnote-disclaimer sup {
      font-size: var(--font-size-sup);
      line-height: 0;
      vertical-align: super;
      position: relative;
      top: -0.2em;
    }

    @media (max-width: 768px) {
      .comp-footnote-disclaimer {
        padding: 16px 15px;
      }
      .comp-footnote-disclaimer .inner-container {
        padding: 0;
      }
    }
  </style>
  
  <div class="inner-container">
    <p><sup>1</sup>2022 [Company Name] Brand Surveys of U.S. realtors, contractors, builders & homeowners</p>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text-muted: #686869`, `--color-bg: #ffffff`
- Typography: `font-family: "futura-pt"`, `font-size: 12px`, `line-height: 15.6px`, `font-size (sup): 10.5px`
- Spacing: `padding: 24px 20px` (inferred container spacing for typical layout)

---

## Page: Home

### [Breadcrumb Navigation]
- **Category:** Navigation
- **Position:** Above fold
- **Conversion Function:** Navigation
- **Tags:** breadcrumb, internal-links
- **Reusability:** High

```html
<div class="comp-breadcrumb">
  <style>
    .comp-breadcrumb {
      --text-color: #000000;
      --font-body: 'Open Sans', system-ui, -apple-system, sans-serif;
      font-family: var(--font-body);
      padding: 16px 5%;
      background-color: #ffffff;
      font-size: 12px;
    }
    .comp-breadcrumb a {
      color: var(--text-color);
      text-decoration: underline;
    }
    .comp-breadcrumb span {
      margin: 0 4px;
      color: var(--text-color);
    }
    .comp-breadcrumb .current {
      color: var(--text-color);
      text-decoration: none;
    }
  </style>
  <nav aria-label="Breadcrumb">
    <a href="#">Home</a>
    <span>&gt;</span>
    <span class="current">About</span>
  </nav>
</div>
```

### [Brand Hero Section]
- **Category:** Hero
- **Position:** Above fold
- **Conversion Function:** Trust-building
- **Tags:** hero-image, brand-statement, large-typography
- **Reusability:** Medium

```html
<div class="comp-brand-hero">
  <style>
    .comp-brand-hero {
      --text-light: #ffffff;
      --text-muted: #686869;
      --font-heading: 'Futura PT', 'Futura', system-ui, sans-serif;
      --font-body: 'Open Sans', system-ui, sans-serif;
      font-family: var(--font-body);
      width: 100%;
    }
    .comp-brand-hero .hero-image-container {
      position: relative;
      width: 100%;
      height: 600px;
      background-image: url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80');
      background-size: cover;
      background-position: center;
      display: flex;
      align-items: center;
      padding: 0 5%;
    }
    .comp-brand-hero .hero-image-container::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 50%, transparent 100%);
    }
    .comp-brand-hero .hero-content {
      position: relative;
      z-index: 1;
      max-width: 600px;
    }
    .comp-brand-hero h1 {
      font-family: var(--font-heading);
      font-size: 48px;
      font-weight: 600;
      line-height: 1.2;
      color: var(--text-light);
      margin: 0;
    }
    .comp-brand-hero .legal-text {
      padding: 16px 5%;
      font-size: 10px;
      color: var(--text-muted);
      background-color: #ffffff;
    }
    @media (max-width: 768px) {
      .comp-brand-hero .hero-image-container {
        height: 400px;
        align-items: flex-end;
        padding-bottom: 40px;
      }
      .comp-brand-hero .hero-image-container::before {
        background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%);
      }
      .comp-brand-hero h1 {
        font-size: 36px;
      }
    }
  </style>
  <div class="hero-image-container">
    <div class="hero-content">
      <h1>America's most loved brand of windows and doors¹</h1>
    </div>
  </div>
  <div class="legal-text">
    ¹2022 Brand Surveys of U.S. realtors, contractors, builders & homeowners
  </div>
</div>
```

### [About Us Introduction]
- **Category:** Text Block
- **Position:** Mid page
- **Conversion Function:** Education
- **Tags:** company-info, mission-statement
- **Reusability:** High

```html
<div class="comp-about-intro">
  <style>
    .comp-about-intro {
      --text-main: #000000;
      --text-muted: #686869;
      --font-heading: 'Futura PT', 'Futura', system-ui, sans-serif;
      --font-body: 'Open Sans', system-ui, sans-serif;
      font-family: var(--font-body);
      padding: 66px 5%;
      background-color: #ffffff;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-about-intro h2 {
      font-family: var(--font-heading);
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin-top: 0;
      margin-bottom: 24px;
    }
    .comp-about-intro p {
      font-size: 16px;
      line-height: 1.5;
      color: var(--text-muted);
      margin: 0;
    }
    @media (max-width: 768px) {
      .comp-about-intro {
        padding: 40px 5%;
      }
      .comp-about-intro h2 {
        font-size: 28px;
      }
    }
  </style>
  <h2>About us</h2>
  <p>We see possibility everywhere, every day and in everything we do. The possibility for our employees to achieve their dreams, for our communities to be stronger and for everyone to have a healthier, happier place to live. Our portfolio of brands — crafted to serve customers across the new residential, home improvement and light commercial building sector, and our more than 12,000 employees are inspired every day to deliver exceptional experiences that turn possibility into reality.</p>
</div>
```

### [Core Values Grid]
- **Category:** Service Grid
- **Position:** Mid page
- **Conversion Function:** Trust-building
- **Tags:** image-grid, core-values, pill-buttons
- **Reusability:** Medium

```html
<div class="comp-core-values">
  <style>
    .comp-core-values {
      --primary: #f26924;
      --text-main: #000000;
      --bg-light: #ffffff;
      --font-heading: 'Futura PT', 'Futura', system-ui, sans-serif;
      --font-body: 'Open Sans', system-ui, sans-serif;
      font-family: var(--font-body);
      padding: 0 5% 66px;
      background-color: var(--bg-light);
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-core-values .section-title {
      font-family: var(--font-heading);
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 40px;
    }
    .comp-core-values .grid-container {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 48px 32px;
    }
    .comp-core-values .grid-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
    .comp-core-values .image-wrapper {
      width: 100%;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      margin-bottom: 24px;
    }
    .comp-core-values .image-wrapper img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-core-values h3 {
      font-family: var(--font-heading);
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 16px 0;
      color: var(--text-main);
    }
    .comp-core-values .btn-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 10px 24px;
      border-radius: 65px;
      border: 2px solid var(--primary);
      background-color: transparent;
      color: var(--text-main);
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
      gap: 8px;
      transition: all 0.2s ease;
    }
    .comp-core-values .btn-pill:hover {
      background-color: var(--text-main);
      color: var(--bg-light);
      border-color: var(--text-main);
    }
    .comp-core-values .btn-pill svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    @media (max-width: 768px) {
      .comp-core-values .grid-container {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      .comp-core-values .section-title {
        font-size: 28px;
      }
    }
  </style>
  <h2 class="section-title">Turning possibility into reality</h2>
  <div class="grid-container">
    <div class="grid-item">
      <div class="image-wrapper">
        <img src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=800&q=80" alt="Worker installing window">
      </div>
      <h3>Quality</h3>
      <a href="#" class="btn-pill">
        We do what's right
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>
    <div class="grid-item">
      <div class="image-wrapper">
        <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80" alt="Worker inspecting material">
      </div>
      <h3>Innovation</h3>
      <a href="#" class="btn-pill">
        We imagine what's possible
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>
    <div class="grid-item">
      <div class="image-wrapper">
        <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80" alt="Diverse team of employees">
      </div>
      <h3>Company Culture</h3>
      <a href="#" class="btn-pill">
        We're stronger together
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>
    <div class="grid-item">
      <div class="image-wrapper">
        <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80" alt="Employee volunteering">
      </div>
      <h3>Community</h3>
      <a href="#" class="btn-pill">
        We support our communities
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>
  </div>
</div>
```

### [Awards Carousel]
- **Category:** Review Carousel
- **Position:** Mid page
- **Conversion Function:** Social-proof
- **Tags:** awards, badges, carousel
- **Reusability:** Medium

```html
<div class="comp-awards-carousel">
  <style>
    .comp-awards-carousel {
      --text-main: #000000;
      --bg-light: #ffffff;
      --border-color: #c4bfb6;
      --font-heading: 'Futura PT', 'Futura', system-ui, sans-serif;
      font-family: var(--font-heading);
      padding: 66px 5%;
      background-color: var(--bg-light);
      text-align: center;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-awards-carousel h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 40px;
      text-align: left;
    }
    .comp-awards-carousel .carousel-container {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 24px;
      position: relative;
    }
    .comp-awards-carousel .nav-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid var(--border-color);
      background: var(--bg-light);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--text-main);
      flex-shrink: 0;
    }
    .comp-awards-carousel .nav-btn svg {
      width: 20px;
      height: 20px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
    }
    .comp-awards-carousel .badges-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 24px;
      overflow: hidden;
    }
    .comp-awards-carousel .badge {
      opacity: 0.5;
      transform: scale(0.8);
      transition: all 0.3s ease;
    }
    .comp-awards-carousel .badge.active {
      opacity: 1;
      transform: scale(1);
    }
    .comp-awards-carousel .badge img {
      max-height: 200px;
      width: auto;
    }
    .comp-awards-carousel .badge-caption {
      margin-top: 16px;
      font-size: 14px;
      font-family: 'Open Sans', sans-serif;
      color: var(--text-main);
    }
    .comp-awards-carousel .dots {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-top: 32px;
    }
    .comp-awards-carousel .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: #e5e7eb;
      cursor: pointer;
    }
    .comp-awards-carousel .dot.active {
      background-color: var(--text-main);
    }
    @media (max-width: 768px) {
      .comp-awards-carousel h2 {
        font-size: 28px;
      }
      .comp-awards-carousel .badge:not(.active) {
        display: none;
      }
    }
  </style>
  <h2>Awards & recognition</h2>
  <div class="carousel-container">
    <button class="nav-btn" aria-label="Previous">
      <svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <div class="badges-wrapper">
      <div class="badge">
        <div style="width: 150px; height: 100px; background: #f3f4f6; border: 1px solid #d1d5db; display: flex; align-items: center; justify-content: center; font-size: 12px; color: #9ca3af;">Award 1</div>
      </div>
      <div class="badge active">
        <div style="width: 250px; height: 250px; background: #000; color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; border: 4px solid #10b981;">
          <span style="font-size: 24px; font-weight: bold; margin-bottom: 8px;">Forbes</span>
          <span style="font-size: 12px; text-align: center; padding: 0 20px;">AMERICA'S BEST EMPLOYERS FOR ENGINEERS</span>
          <span style="color: #10b981; font-weight: bold; margin-top: 16px; font-size: 20px;">2026</span>
        </div>
        <div class="badge-caption">Forbes America's Best Employer for Engineers- 2026</div>
      </div>
      <div class="badge">
        <div style="width: 150px; height: 200px; background: #f3f4f6; border: 1px solid #d1d5db; display: flex; align-items: center; justify-content: center; font-size: 12px; color: #9ca3af;">Award 3</div>
      </div>
    </div>
    <button class="nav-btn" aria-label="Next">
      <svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
  </div>
  <div class="dots">
    <div class="dot active"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
  </div>
</div>
```

### [News & Announcements Grid]
- **Category:** Service Grid
- **Position:** Mid page
- **Conversion Function:** Education
- **Tags:** news-cards, blog-feed
- **Reusability:** High

```html
<div class="comp-news-grid">
  <style>
    .comp-news-grid {
      --text-main: #000000;
      --text-muted: #686869;
      --bg-light: #ffffff;
      --font-heading: 'Futura PT', 'Futura', system-ui, sans-serif;
      --font-body: 'Open Sans', system-ui, sans-serif;
      font-family: var(--font-body);
      padding: 66px 5%;
      background-color: var(--bg-light);
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-news-grid h2 {
      font-family: var(--font-heading);
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 40px;
    }
    .comp-news-grid .grid-container {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 32px;
    }
    .comp-news-grid .card {
      display: flex;
      flex-direction: column;
    }
    .comp-news-grid .card-image {
      width: 100%;
      aspect-ratio: 3 / 2;
      object-fit: cover;
      margin-bottom: 20px;
    }
    .comp-news-grid .card-category {
      font-size: 12px;
      text-transform: uppercase;
      color: var(--text-muted);
      margin-bottom: 8px;
      letter-spacing: 0.05em;
    }
    .comp-news-grid .card-title {
      font-family: var(--font-heading);
      font-size: 20px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 12px 0;
      line-height: 1.3;
    }
    .comp-news-grid .card-excerpt {
      font-size: 14px;
      color: var(--text-muted);
      line-height: 1.5;
      margin: 0 0 24px 0;
      flex-grow: 1;
    }
    .comp-news-grid .read-more {
      display: inline-flex;
      align-items: center;
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 16px;
      color: var(--text-main);
      text-decoration: none;
      gap: 8px;
    }
    .comp-news-grid .read-more svg {
      width: 16px;
      height: 16px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
    }
    @media (max-width: 768px) {
      .comp-news-grid .grid-container {
        grid-template-columns: 1fr;
      }
      .comp-news-grid h2 {
        font-size: 28px;
      }
    }
  </style>
  <h2>Recent company news and announcements</h2>
  <div class="grid-container">
    <div class="card">
      <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80" alt="Team volunteering" class="card-image">
      <h3 class="card-title">Corporate Foundation Announces $1.2 Million in spring 2026 grants</h3>
      <p class="card-excerpt">Our philanthropic foundation donated over $1.2 million dollars in community grants this spring.</p>
      <a href="#" class="read-more">Read more <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
    </div>
    <div class="card">
      <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80" alt="Interns group photo" class="card-image">
      <h3 class="card-title">Fueling the Future: Meet Our 2026 interns</h3>
      <p class="card-excerpt">We welcome its 2026 intern class, investing in future leaders through hands-on experience, mentorship and meaningful work across the enterprise.</p>
      <a href="#" class="read-more">Read more <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
    </div>
    <div class="card">
      <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80" alt="Portrait of Shawn Brown" class="card-image">
      <div class="card-category">COMPANY NEWS</div>
      <h3 class="card-title">Corporation Names Shawn Brown President of Bright Wood Company</h3>
      <p class="card-excerpt">We announced the appointment of Shawn Brown as president of Bright Wood Company LLC ("Bright Wood").</p>
      <a href="#" class="read-more">Read more <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
    </div>
  </div>
</div>
```

### [Our Story Split Section]
- **Category:** Split Content
- **Position:** Mid page
- **Conversion Function:** Trust-building
- **Tags:** history, about-us, split-layout
- **Reusability:** High

```html
<div class="comp-story-split">
  <style>
    .comp-story-split {
      --primary: #f26924;
      --text-main: #000000;
      --text-muted: #686869;
      --bg-light: #ffffff;
      --font-heading: 'Futura PT', 'Futura', system-ui, sans-serif;
      --font-body: 'Open Sans', system-ui, sans-serif;
      font-family: var(--font-body);
      padding: 66px 5%;
      background-color: var(--bg-light);
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 64px;
    }
    .comp-story-split .content-col {
      flex: 1;
    }
    .comp-story-split .image-col {
      flex: 1;
    }
    .comp-story-split .image-col img {
      width: 100%;
      height: auto;
      display: block;
    }
    .comp-story-split h2 {
      font-family: var(--font-heading);
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }
    .comp-story-split p {
      font-size: 16px;
      color: var(--text-muted);
      line-height: 1.5;
      margin: 0 0 32px 0;
    }
    .comp-story-split .btn-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 10px 24px;
      border-radius: 65px;
      border: 2px solid var(--primary);
      background-color: transparent;
      color: var(--text-main);
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
      gap: 8px;
      transition: all 0.2s ease;
    }
    .comp-story-split .btn-pill:hover {
      background-color: var(--text-main);
      color: var(--bg-light);
      border-color: var(--text-main);
    }
    .comp-story-split .btn-pill svg {
      width: 16px;
      height: 16px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
    }
    @media (max-width: 768px) {
      .comp-story-split {
        flex-direction: column-reverse;
        gap: 32px;
        padding: 40px 5%;
      }
      .comp-story-split h2 {
        font-size: 28px;
      }
    }
  </style>
  <div class="content-col">
    <h2>Our story</h2>
    <p>Since 1903, our drive to make windows and doors that are different and better has been at the heart of our company. It has led us to innovate new products, set higher standards for our entire industry and, ultimately, be the #1 trusted and recommended window and door brand².</p>
    <a href="#" class="btn-pill">
      Learn more about who we are
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </a>
  </div>
  <div class="image-col">
    <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80&sat=-100" alt="Historical black and white photo of workers">
  </div>
</div>
```

### [Corporate Responsibility Split Section]
- **Category:** Split Content
- **Position:** Mid page
- **Conversion Function:** Trust-building
- **Tags:** responsibility, split-layout, dual-cta
- **Reusability:** High

```html
<div class="comp-responsibility-split">
  <style>
    .comp-responsibility-split {
      --primary: #f26924;
      --text-main: #000000;
      --text-muted: #686869;
      --bg-light: #ffffff;
      --font-heading: 'Futura PT', 'Futura', system-ui, sans-serif;
      --font-body: 'Open Sans', system-ui, sans-serif;
      font-family: var(--font-body);
      padding: 66px 5%;
      background-color: var(--bg-light);
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 64px;
    }
    .comp-responsibility-split .content-col {
      flex: 1;
    }
    .comp-responsibility-split .image-col {
      flex: 1;
    }
    .comp-responsibility-split .image-col img {
      width: 100%;
      height: auto;
      display: block;
    }
    .comp-responsibility-split h2 {
      font-family: var(--font-heading);
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }
    .comp-responsibility-split p {
      font-size: 16px;
      color: var(--text-muted);
      line-height: 1.5;
      margin: 0 0 32px 0;
    }
    .comp-responsibility-split .btn-group {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }
    .comp-responsibility-split .btn-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 10px 24px;
      border-radius: 65px;
      border: 2px solid var(--primary);
      background-color: transparent;
      color: var(--text-main);
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
      gap: 8px;
      transition: all 0.2s ease;
    }
    .comp-responsibility-split .btn-pill.btn-dark {
      border-color: var(--text-main);
    }
    .comp-responsibility-split .btn-pill:hover {
      background-color: var(--text-main);
      color: var(--bg-light);
      border-color: var(--text-main);
    }
    .comp-responsibility-split .btn-pill svg {
      width: 16px;
      height: 16px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
    }
    @media (max-width: 768px) {
      .comp-responsibility-split {
        flex-direction: column;
        gap: 32px;
        padding: 40px 5%;
      }
      .comp-responsibility-split h2 {
        font-size: 28px;
      }
    }
  </style>
  <div class="image-col">
    <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80" alt="Workers in matching t-shirts building a structure">
  </div>
  <div class="content-col">
    <h2>Corporate Responsibility</h2>
    <p>We understand that our corporate policies have an impact on our people, planet, and communities. That's why we're committed to ethical business practices that reflect our vision to make the world a better place by living up to the promise that everyone benefits from their association with us.</p>
    <div class="btn-group">
      <a href="#" class="btn-pill">
        Learn more
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
      <a href="#" class="btn-pill btn-dark">
        Explore our terms and policies
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>
  </div>
</div>
```

### [Join Our Team CTA Banner]
- **Category:** Hero
- **Position:** Lower page
- **Conversion Function:** Lead-gen (Careers)
- **Tags:** cta-banner, background-image, careers
- **Reusability:** High

```html
<div class="comp-cta-banner">
  <style>
    .comp-cta-banner {
      --primary: #f26924;
      --text-light: #ffffff;
      --text-main: #000000;
      --font-heading: 'Futura PT', 'Futura', system-ui, sans-serif;
      --font-body: 'Open Sans', system-ui, sans-serif;
      font-family: var(--font-body);
      position: relative;
      width: 100%;
      height: 400px;
      background-image: url('https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=1920&q=80');
      background-size: cover;
      background-position: center;
      display: flex;
      align-items: center;
      padding: 0 5%;
    }
    .comp-cta-banner::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, transparent 100%);
    }
    .comp-cta-banner .content {
      position: relative;
      z-index: 1;
      max-width: 600px;
      color: var(--text-light);
    }
    .comp-cta-banner h2 {
      font-family: var(--font-heading);
      font-size: 36px;
      font-weight: 700;
      margin: 0 0 16px 0;
    }
    .comp-cta-banner p {
      font-size: 18px;
      margin: 0 0 32px 0;
    }
    .comp-cta-banner .btn-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 10px 24px;
      border-radius: 65px;
      border: 2px solid var(--primary);
      background-color: var(--text-light);
      color: var(--text-main);
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
      gap: 8px;
      transition: all 0.2s ease;
    }
    .comp-cta-banner .btn-pill:hover {
      background-color: var(--primary);
      color: var(--text-light);
    }
    .comp-cta-banner .btn-pill svg {
      width: 16px;
      height: 16px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
    }
    @media (max-width: 768px) {
      .comp-cta-banner {
        height: 300px;
        align-items: flex-end;
        padding-bottom: 40px;
      }
      .comp-cta-banner::before {
        background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%);
      }
      .comp-cta-banner h2 {
        font-size: 28px;
      }
    }
  </style>
  <div class="content">
    <h2>Join our team</h2>
    <p>Ready to make a difference? We're excited to meet you.</p>
    <a href="#" class="btn-pill">
      Explore career opportunities
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </a>
  </div>
</div>
```

### [Global Footer Assembly]
- **Category:** Footer
- **Position:** Bottom page
- **Conversion Function:** Navigation & Trust
- **Tags:** footer, utility-bar, site-links, legal
- **Reusability:** High

```html
<div class="comp-global-footer">
  <style>
    .comp-global-footer {
      --primary: #f26924;
      --bg-dark: #000000;
      --bg-light: #ffffff;
      --text-light: #ffffff;
      --text-dark: #000000;
      --text-muted: #c4bfb6;
      --font-heading: 'Futura PT', 'Futura', system-ui, sans-serif;
      --font-body: 'Open Sans', system-ui, sans-serif;
      font-family: var(--font-body);
      width: 100%;
    }
    
    /* Utility Bar */
    .comp-global-footer .utility-bar {
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 12px 5%;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 24px;
      font-size: 12px;
    }
    .comp-global-footer .utility-link {
      color: var(--text-light);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .comp-global-footer .utility-link svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }
    .comp-global-footer .utility-phone {
      font-weight: bold;
    }

    /* Secondary Nav */
    .comp-global-footer .secondary-nav {
      background-color: var(--bg-light);
      padding: 16px 5%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #e5e5e5;
    }
    .comp-global-footer .logo-placeholder {
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-heading);
      font-weight: 700;
      font-size: 20px;
      color: var(--text-dark);
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .comp-global-footer .logo-mark {
      width: 30px;
      height: 30px;
      background: linear-gradient(135deg, var(--primary) 50%, #001722 50%);
    }
    .comp-global-footer .nav-links {
      display: flex;
      gap: 24px;
    }
    .comp-global-footer .nav-links a {
      color: var(--text-dark);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
    }
    .comp-global-footer .nav-actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .comp-global-footer .btn-outline {
      border: 2px solid var(--primary);
      border-radius: 65px;
      padding: 8px 20px;
      color: var(--text-dark);
      text-decoration: none;
      font-weight: 600;
      font-size: 14px;
    }
    .comp-global-footer .search-icon {
      width: 20px;
      height: 20px;
      cursor: pointer;
    }

    /* Main Footer */
    .comp-global-footer .main-footer {
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 66px 5% 32px;
    }
    .comp-global-footer .footer-grid {
      display: grid;
      grid-template-columns: 2fr repeat(5, 1fr);
      gap: 32px;
      margin-bottom: 48px;
    }
    .comp-global-footer .footer-brand h3 {
      font-family: var(--font-heading);
      font-size: 18px;
      font-weight: 700;
      margin: 0 0 16px 0;
      text-transform: uppercase;
    }
    .comp-global-footer .footer-brand p {
      font-size: 12px;
      color: var(--text-muted);
      margin-bottom: 24px;
    }
    .comp-global-footer .social-icons {
      display: flex;
      gap: 12px;
    }
    .comp-global-footer .social-icons svg {
      width: 20px;
      height: 20px;
      fill: var(--text-light);
    }
    .comp-global-footer .footer-col h4 {
      font-family: var(--font-heading);
      font-size: 14px;
      font-weight: 700;
      margin:

---

## Page: Mobile-Dark.Png

```html
<div class="comp-promo-banner">
  <style>
    .comp-promo-banner {
      --primary: #f26924;
      --text: #ffffff;
      background-color: var(--primary);
      color: var(--text);
      text-align: center;
      padding: 12px 16px;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 14px;
    }
    .comp-promo-banner a {
      color: var(--text);
      font-weight: bold;
      text-decoration: underline;
    }
  </style>
  <div>Ready to get started with your project? <a href="#">Request a quote</a> today!</div>
</div>
```

```html
<div class="comp-site-header">
  <style>
    .comp-site-header {
      --bg: #ffffff;
      --icon-color: #000000;
      background-color: var(--bg);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 20px;
      border-bottom: 1px solid #e5e5e5;
      position: sticky;
      top: 0;
      z-index: 1000;
    }
    .comp-site-header .icon-btn {
      background: none;
      border: none;
      padding: 4px;
      cursor: pointer;
      color: var(--icon-color);
      display: flex;
    }
    .comp-site-header .logo {
      display: flex;
      align-items: center;
      height: 24px;
    }
    .comp-site-header .logo svg {
      height: 100%;
      width: auto;
    }
  </style>
  <button class="icon-btn" aria-label="Menu">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
  </button>
  <div class="logo">
    <svg viewBox="0 0 100 30" fill="none" xmlns="http://www.w3.org/20

---

## Page: Mobile-Light.Png

### Global Header
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** mobile-responsive, sticky-bar, top-banner
- **Reusability:** high

```html
<div class="comp-global-header">
  <style>
    .comp-global-header {
      --primary: #f26924;
      --bg: #ffffff;
      --text: #000000;
      font-family: 'futura-pt', system-ui, -apple-system, sans-serif;
      width: 100%;
      position: relative;
      z-index: 100;
    }
    .comp-global-header .top-banner {
      background-color: var(--primary);
      color: #ffffff;
      text-align: center;
      padding: 10px 16px;
      font-size: 14px;
      line-height: 1.4;
    }
    .comp-global-header .top-banner a {
      color: #ffffff;
      text-decoration: underline;
      font-weight: 600;
    }
    .comp-global-header .main-nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 20px;
      background-color: var(--bg);
      border-bottom: 1px solid #e5e5e5;
    }
    .comp-global-header .nav-btn {
      background: none;
      border: none;
      padding: 4px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-global-header .nav-btn svg {
      width: 24px;
      height: 24px;
      fill: var(--text);
    }
    .comp-global-header .logo {
      display: flex;
      align-items: center;
      height: 24px;
    }
    .comp-global-header .logo svg {
      height: 100%;
      width: auto;
    }
  </style>
  
  <div class="top-banner">
    Ready to get started with your project?<br>
    <a href="#">Request a quote</a> today!
  </div>
  
  <div class="main-nav">
    <button class="nav-btn" aria-label="Menu">
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
      </svg>
    </button>
    
    <a href="#" class="logo" aria-label="Company Home">
      <!-- Placeholder for Company Logo -->
      <svg viewBox="0 0 200 40" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" fill="#f26924" />
        <polygon points="40,40 0,40 40,0" fill="#001722" />
        <text x="50" y="28" font-family="Arial" font-size="20" font-weight="bold" fill="#000000">COMPANY NAME</text>
      </svg>
    </a>
    
    <button class="nav-btn" aria-label="Search">
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
      </svg>
    </button>
  </div>
</div>
```

### Hero & Introduction
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** trust-building, credibility
- **Tags:** mobile-responsive, hero-image, typography-heavy
- **Reusability:** medium

```html
<div class="comp-hero-intro">
  <style>
    .comp-hero-intro {
      --text-main: #000000;
      --text-muted: #686869;
      font-family: 'futura-pt', system-ui, -apple-system, sans-serif;
      width: 100%;
      background-color: #ffffff;
    }
    .comp-hero-intro .hero-image {
      width: 100%;
      height: auto;
      display: block;
      object-fit: cover;
      aspect-ratio: 16/9;
    }
    .comp-hero-intro .content-wrapper {
      padding: 32px 20px 24px 20px;
    }
    .comp-hero-intro h1 {
      font-size: 36px;
      line-height: 1.15;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 24px 0;
      letter-spacing: -0.5px;
    }
    .comp-hero-intro .footnote {
      font-size: 12px;
      line-height: 1.4;
      color: var(--text-muted);
      margin: 0;
    }
  </style>
  
  <img class="hero-image" src="https://images.unsplash.com/photo-1581141849291-1125c7b692b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Worker in a manufacturing facility" />
  
  <div class="content-wrapper">
    <h1>America's most loved brand of windows and doors¹</h1>
    <p class="footnote">¹2022 Brand Surveys of U.S. realtors, contractors, builders & homeowners</p>
  </div>
</div>
```

### About Us Text Block
- **Category:** Content Block
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** text-block, mobile-responsive
- **Reusability:** high

```html
<div class="comp-about-text">
  <style>
    .comp-about-text {
      --text-main: #000000;
      --text-body: #686869;
      font-family: 'futura-pt', system-ui, -apple-system, sans-serif;
      padding: 16px 20px 48px 20px;
      background-color: #ffffff;
    }
    .comp-about-text h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 16px 0;
    }
    .comp-about-text p {
      font-size: 16px;
      line-height: 1.5;
      color: var(--text-body);
      margin: 0;
    }
  </style>
  
  <h2>About us</h2>
  <p>We see possibility everywhere, every day and in everything we do. The possibility for our employees to achieve their dreams, for our communities to be stronger and for everyone to have a healthier, happier place to live. Our portfolio of brands — crafted to serve customers across the new residential, home improvement and light commercial building sector, and our more than 12,000 employees are inspired every day to deliver exceptional experiences that turn possibility into reality.</p>
</div>
```

### Core Values Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** image-cards, cta-buttons, mobile-responsive
- **Reusability:** high

```html
<div class="comp-core-values">
  <style>
    .comp-core-values {
      --primary: #f26924;
      --text-main: #000000;
      font-family: 'futura-pt', system-ui, -apple-system, sans-serif;
      padding: 0 20px 48px 20px;
      background-color: #ffffff;
    }
    .comp-core-values h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }
    .comp-core-values .value-card {
      margin-bottom: 40px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
    .comp-core-values .value-card:last-child {
      margin-bottom: 0;
    }
    .comp-core-values .card-img {
      width: 100%;
      height: auto;
      aspect-ratio: 16/9;
      object-fit: cover;
      margin-bottom: 16px;
    }
    .comp-core-values h3 {
      font-size: 20px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 16px 0;
    }
    .comp-core-values .btn-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 2px solid var(--primary);
      border-radius: 65px;
      padding: 12px 24px;
      font-size: 16px;
      font-weight: 600;
      color: var(--text-main);
      text-decoration: none;
      background-color: transparent;
      transition: all 0.2s ease;
    }
    .comp-core-values .btn-outline svg {
      margin-left: 8px;
      width: 18px;
      height: 18px;
      fill: currentColor;
    }
  </style>
  
  <h2>Turning possibility into reality</h2>
  
  <div class="value-card">
    <img class="card-img" src="https://images.unsplash.com/photo-1504307651254-35680f356f58?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Worker installing a window" />
    <h3>Quality</h3>
    <a href="#" class="btn-outline">
      We do what's right
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    </a>
  </div>

  <div class="value-card">
    <img class="card-img" src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Worker bending material" />
    <h3>Innovation</h3>
    <a href="#" class="btn-outline">
      We imagine what's possible
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    </a>
  </div>

  <div class="value-card">
    <img class="card-img" src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Two female employees smiling" />
    <h3>Company Culture</h3>
    <a href="#" class="btn-outline">
      We're stronger together
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    </a>
  </div>

  <div class="value-card">
    <img class="card-img" src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Female engineer smiling on site" />
    <h3>Community</h3>
    <a href="#" class="btn-outline">
      We support our communities
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    </a>
  </div>
</div>
```

### Awards Carousel
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof, credibility
- **Tags:** carousel, trust-badge, mobile-responsive
- **Reusability:** medium

```html
<div class="comp-awards-carousel">
  <style>
    .comp-awards-carousel {
      --text-main: #000000;
      --border-color: #e5e5e5;
      font-family: 'futura-pt', system-ui, -apple-system, sans-serif;
      padding: 0 0 48px 0;
      background-color: #ffffff;
      text-align: center;
      overflow: hidden;
    }
    .comp-awards-carousel h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 20px 24px 20px;
      text-align: left;
    }
    .comp-awards-carousel .carousel-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      padding: 0 10px;
    }
    .comp-awards-carousel .nav-arrow {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid var(--border-color);
      background: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 2;
      flex-shrink: 0;
    }
    .comp-awards-carousel .nav-arrow svg {
      width: 20px;
      height: 20px;
      fill: var(--text-main);
    }
    .comp-awards-carousel .badge-wrapper {
      flex-grow: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 0 16px;
    }
    .comp-awards-carousel .badge-img {
      width: 100%;
      max-width: 250px;
      height: auto;
      margin-bottom: 16px;
    }
    .comp-awards-carousel .badge-caption {
      font-size: 14px;
      line-height: 1.4;
      color: var(--text-main);
      margin: 0;
    }
    .comp-awards-carousel .pagination {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-top: 24px;
    }
    .comp-awards-carousel .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: #e5e5e5;
    }
    .comp-awards-carousel .dot.active {
      background-color: #333333;
    }
  </style>
  
  <h2>Awards & recognition</h2>
  
  <div class="carousel-container">
    <button class="nav-arrow" aria-label="Previous">
      <svg viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
    </button>
    
    <div class="badge-wrapper">
      <!-- Placeholder for Forbes Badge -->
      <div style="background:#000; padding:20px; border:4px solid #000; width:100%; max-width:250px; margin-bottom:16px; aspect-ratio:1/1; display:flex; flex-direction:column; justify-content:center; align-items:center; color:#fff;">
        <div style="font-size:24px; font-weight:bold; font-family:serif;">Forbes</div>
        <div style="font-size:10px; letter-spacing:1px; margin-top:8px;">AMERICA'S</div>
        <div style="font-size:20px; font-weight:bold; text-align:center; line-height:1;">BEST EMPLOYERS<br>FOR ENGINEERS</div>
        <div style="font-size:8px; margin-top:8px;">POWERED BY STATISTA</div>
        <div style="background:#00a651; color:#fff; padding:2px 8px; font-weight:bold; margin-top:8px;">2026</div>
      </div>
      <p class="badge-caption">Forbes America's Best Employer for Engineers- 2026</p>
    </div>
    
    <button class="nav-arrow" aria-label="Next">
      <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
    </button>
  </div>
  
  <div class="pagination">
    <div class="dot active"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
  </div>
</div>
```

### News & Announcements
- **Category:** Blog/News Grid
- **Position:** mid page
- **Conversion Function:** education, credibility
- **Tags:** news-cards, horizontal-scroll, mobile-responsive
- **Reusability:** medium

```html
<div class="comp-news-section">
  <style>
    .comp-news-section {
      --text-main: #000000;
      --text-muted: #686869;
      font-family: 'futura-pt', system-ui, -apple-system, sans-serif;
      padding: 0 0 48px 20px; /* Right padding 0 to allow scroll bleed */
      background-color: #ffffff;
      position: relative;
    }
    .comp-news-section h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 20px 24px 0;
      line-height: 1.2;
    }
    .comp-news-section .scroll-container {
      display: flex;
      gap: 16px;
      overflow-x: auto;
      padding-right: 40px; /* Space for the arrow */
      scrollbar-width: none; /* Firefox */
    }
    .comp-news-section .scroll-container::-webkit-scrollbar {
      display: none; /* Chrome/Safari */
    }
    .comp-news-section .news-card {
      min-width: 160px;
      width: 45%;
      display: flex;
      flex-direction: column;
    }
    .comp-news-section .card-img {
      width: 100%;
      aspect-ratio: 3/2;
      object-fit: cover;
      margin-bottom: 12px;
    }
    .comp-news-section .category {
      font-size: 10px;
      text-transform: uppercase;
      color: var(--text-muted);
      letter-spacing: 0.5px;
      margin: 0 0 4px 0;
    }
    .comp-news-section h3 {
      font-size: 16px;
      font-weight: 700;
      line-height: 1.3;
      margin: 0 0 8px 0;
      color: var(--text-main);
    }
    .comp-news-section p {
      font-size: 14px;
      line-height: 1.4;
      color: var(--text-muted);
      margin: 0 0 16px 0;
      flex-grow: 1;
    }
    .comp-news-section .read-more {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-main);
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      margin-top: auto;
    }
    .comp-news-section .read-more svg {
      width: 16px;
      height: 16px;
      margin-left: 4px;
      fill: currentColor;
    }
    .comp-news-section .scroll-arrow {
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(255,255,255,0.9);
      border: none;
      height: 100%;
      width: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: -10px 0 20px rgba(255,255,255,0.8);
      z-index: 2;
    }
    .comp-news-section .scroll-arrow svg {
      width: 24px;
      height: 24px;
      fill: var(--text-main);
    }
  </style>
  
  <h2>Recent company news and announcements</h2>
  
  <div class="scroll-container">
    <div class="news-card">
      <img class="card-img" src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Group of people volunteering" />
      <div class="category">COMPANY NEWS</div>
      <h3>Company Corporate Foundation Announces $1.2 Million in spring 2026 grants</h3>
      <p>Company's philanthropic foundation donated over $1.2 million dollars in community grants this spring.</p>
      <a href="#" class="read-more">Read more <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></a>
    </div>
    
    <div class="news-card">
      <img class="card-img" src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Group of interns" />
      <div class="category">COMPANY NEWS</div>
      <h3>Fueling the Future: Meet Company's 2026 interns</h3>
      <p>Company welcomes its 2026 intern class, investing in future leaders through hands-on experience, mentorship and meaningful work across the enterprise.</p>
      <a href="#" class="read-more">Read more <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></a>
    </div>
    
    <div class="news-card">
      <img class="card-img" src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Portrait of an executive" />
      <div class="category">COMPANY NEWS</div>
      <h3>Company Corporation Names Shawn Brown President of Bright Wood Company</h3>
      <p>Company announced the appointment of Shawn Brown as president of Bright Wood Company LLC ("Bright Wood").</p>
      <a href="#" class="read-more">Read more <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></a>
    </div>
  </div>
  
  <button class="scroll-arrow" aria-label="Scroll right">
    <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
  </button>
</div>
```

### Our Story Block
- **Category:** Content Block
- **Position:** mid page
- **Conversion Function:** trust-building, education
- **Tags:** history, image-text, cta-button, mobile-responsive
- **Reusability:** high

```html
<div class="comp-our-story">
  <style>
    .comp-our-story {
      --primary: #f26924;
      --text-main: #000000;
      --text-body: #686869;
      font-family: 'futura-pt', system-ui, -apple-system, sans-serif;
      padding: 0 20px 48px 20px;
      background-color: #ffffff;
    }
    .comp-our-story .divider {
      height: 1px;
      background-color: #e5e5e5;
      margin-bottom: 48px;
    }
    .comp-our-story .story-img {
      width: 100%;
      height: auto;
      aspect-ratio: 4/3;
      object-fit: cover;
      margin-bottom: 24px;
      filter: grayscale(100%);
    }
    .comp-our-story h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 16px 0;
    }
    .comp-our-story p {
      font-size: 16px;
      line-height: 1.5;
      color: var(--text-body);
      margin: 0 0 24px 0;
    }
    .comp-our-story .btn-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 2px solid var(--primary);
      border-radius: 65px;
      padding: 12px 24px;
      font-size: 16px;
      font-weight: 600;
      color: var(--text-main);
      text-decoration: none;
      background-color: transparent;
      width: 100%;
      box-sizing: border-box;
    }
    .comp-our-story .btn-outline svg {
      margin-left: 8px;
      width: 18px;
      height: 18px;
      fill: currentColor;
    }
  </style>
  
  <div class="divider"></div>
  
  <img class="story-img" src="https://images.unsplash.com/photo-1503694978374-8a2fa686963a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Historical black and white photo of workers" />
  
  <h2>Our story</h2>
  <p>Since 1903, our drive to make windows and doors that are different and better has been at the heart of our company. It has led us to innovate new products, set higher standards for our entire industry and, ultimately, be the #1 trusted and recommended window and door brand².</p>
  
  <a href="#" class="btn-outline">
    Learn more about who we are
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
  </a>
</div>
```

### Corporate Responsibility Block
- **Category:** Content Block
- **Position:** mid page
- **Conversion Function:** trust-building, education
- **Tags:** image-text, multiple-ctas, mobile-responsive
- **Reusability:** high

```html
<div class="comp-corp-responsibility">
  <style>
    .comp-corp-responsibility {
      --primary: #f26924;
      --text-main: #000000;
      --text-body: #686869;
      font-family: 'futura-pt', system-ui, -apple-system, sans-serif;
      padding: 0 20px 48px 20px;
      background-color: #ffffff;
    }
    .comp-corp-responsibility .resp-img {
      width: 100%;
      height: auto;
      aspect-ratio: 16/9;
      object-fit: cover;
      margin-bottom: 24px;
    }
    .comp-corp-responsibility h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 16px 0;
    }
    .comp-corp-responsibility p {
      font-size: 16px;
      line-height: 1.5;
      color: var(--text-body);
      margin: 0 0 24px 0;
    }
    .comp-corp-responsibility .btn-group {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .comp-corp-responsibility .btn-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 2px solid var(--primary);
      border-radius: 65px;
      padding: 12px 24px;
      font-size: 16px;
      font-weight: 600;
      color: var(--text-main);
      text-decoration: none;
      background-color: transparent;
      width: 100%;
      box-sizing: border-box;
    }
    .comp-corp-responsibility .btn-outline.black-border {
      border-color: #000000;
    }
    .comp-corp-responsibility .btn-outline svg {
      margin-left: 8px;
      width: 18px;
      height: 18px;
      fill: currentColor;
    }
  </style>
  
  <img class="resp-img" src="https://images.unsplash.com/photo-1504307651254-35680f356f58?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Workers in blue hard hats" />
  
  <h2>Corporate Responsibility</h2>
  <p>We understand that our corporate policies have an impact on our people, planet, and communities. That's why we're committed to ethical business practices that reflect our vision to make the world a better place by living up to the promise that everyone benefits from their association with Company.</p>
  
  <div class="btn-group">
    <a href="#" class="btn-outline">
      Learn more
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    </a>
    <a href="#" class="btn-outline black-border">
      Explore our terms and policies
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    </a>
  </div>
</div>
```

### Join Our Team CTA
- **Category:** CTA
- **Position:** below fold
- **Conversion Function:** lead-gen, direct-response
- **Tags:** careers, cta-button, mobile-responsive
- **Reusability:** high

```html
<div class="comp-join-team">
  <style>
    .comp-join-team {
      --primary: #f26924;
      --text-main: #000000;
      font-family: 'futura-pt', system-ui, -apple-system, sans-serif;
      padding: 48px 20px;
      background-color: #ffffff;
    }
    .comp-join-team h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 12px 0;
    }
    .comp-join-team p {
      font-size: 16px;
      line-height: 1.5;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }
    .comp-join-team .btn-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 2px solid var(--primary);
      border-radius: 65px;
      padding: 12px 24px;
      font-size: 16px;
      font-weight: 600;
      color: var(--text-main);
      text-decoration: none;
      background-color: transparent;
      width: 100%;
      box-sizing: border-box;
    }
    .comp-join-team .btn-outline svg {
      margin-left: 8px;
      width: 14px;
      height: 14px;
      fill: currentColor;
    }
  </style>
  
  <h2>Join our team</h2>
  <p>Ready to make a difference? We're excited to meet you.</p>
  
  <a href="#" class="btn-outline">
    Explore career opportunities
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M5 19L19 5M19 5v10M19 5H9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
  </a>
</div>
```

### Global Footer
- **Category:** Footer
- **Position:** bottom
- **Conversion Function:** navigation, credibility
- **Tags:** dark-theme, accordion-menu, legal-links, social-icons, mobile-responsive
- **Reusability:** high

```html
<div class="comp-global-footer">
  <style>
    .comp-global-footer {
      --bg-dark: #000000;
      --text-light: #ffffff;
      --border-color: #333333;
      font-family: 'futura-pt', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 40px 20px;
    }
    .comp-global-footer .cookie-link {
      color: var(--text-light);
      text-decoration: underline;
      font-size: 14px;
      margin-bottom: 16px;
      display: inline-block;
    }
    .comp-global-footer .trust-heading {
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 1px;
      margin: 0 0 32px 0;
      text-transform: uppercase;
    }
    .comp-global-footer .accordion-list {
      list-style: none;
      padding: 0;
      margin: 0 0 32px 0;
      border-top: 1px solid var(--border-color);
    }
    .comp-global-footer .accordion-item {
      border-bottom: 1px solid var(--border-color);
    }
    .comp-global-footer .accordion-btn {
      width: 100%;
      background: none;
      border: none;
      color: var(--text-light);
      padding: 16px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      cursor: pointer;
    }
    .comp-global-footer .accordion-btn svg {
      width: 16px;
      height: 16px;
      fill: var(--text-light);
    }
    .comp-global-footer .legal-text {
      font-size: 12px;
      line-height: 1.5;
      color: #c4bfb6;
      margin: 0 0 16px 0;
    }
    .comp-global-footer .legal-links {
      font-size: 12px;
      line-height: 1.5;
      color: #c4bfb6;
      margin: 0 0 32px 0;
    }
    .comp-global-footer .legal-links a {
      color: #c4bfb6;
      text-decoration: underline;
    }
    .comp-global-footer .social-icons {
      display: flex;
      gap: 16px;
      margin-bottom: 24px;
    }
    .comp-global-footer .social-icons a {
      color: var(--text-light);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-global-footer .social-icons svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .comp-global-footer .copyright {
      font-size: 10px;
      color: #c4bfb6;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin: 0;
    }
  </style>
  
  <a href="#" class="cookie-link">Cookie Preferences</a>
  
  <h3 class="trust-heading">TRUST YOUR HOME TO COMPANY™</h3>
  
  <ul class="accordion-list">
    <li class="accordion-item">
      <button class="accordion-btn">
        ABOUT COMPANY
        <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
      </button>
    </li>
    <li class="accordion-item">
      <button class="accordion-btn">
        RENEWAL BY COMPANY
        <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
      </button>
    </li>
    <li class="accordion-item">
      <button class="accordion-btn">
        EXPLORE PRODUCTS
        <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
      </button>
    </li>
    <li class="accordion-item">
      <button class="accordion-btn">
        GET STARTED
        <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
      </button>
    </li>
    <li class="accordion-item">
      <button class="accordion-btn">
        FIND HELP
        <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
      </button>
    </li>
  </ul>
  
  <p class="legal-text">Company collects certain categories of personal information. See links for more information.</p>
  
  <p class="legal-links">
    <a href="#">Terms</a> | <a href="#">Privacy Policy</a> | <a href="#">Privacy Notice for CA Residents</a> | <a href="#">EEO Policy</a> | <a href="#">Opt Out of Sale or Sharing of Personal Information</a> | <a href="#">Canada's Supply Chains Act (S-211)</a>
  </p>
  
  <div class="social-icons">
    <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99h-2.54V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99C18.34 21.12 22 16.99 22 12c0-5.52-4.48-10-10-10z"/></svg></a>
    <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25zM12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg></a>
    <a href="#" aria-label="Pinterest"><svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.25 2.66 7.9 6.44 9.34-.09-.78-.18-2.07.04-2.93.19-.79 1.28-5.42 1.28-5.42s-.32-.65-.32-1.6c0-1.5.87-2.62 1.95-2.62.92 0 1.36.69 1.36 1.52 0 .92-.59 2.3-.89 3.58-.25 1.07.54 1.94 1.59 1.94 1.91 0 3.38-2.01 3.38-4.91 0-2.57-1.85-4.37-4.49-4.37-3.05 0-4.84 2.29-4.84 4.65 0 .92.35 1.91.79 2.45.09.1.1.2.07.31-.09.38-.3 1.22-.34 1.39-.05.21-.18.25-.4.15-1.48-.69-2.4-2.88-2.4-4.64 0-3.77 2.74-7.24 7.91-7.24 4.15 0 7.38 2.96 7.38 6.9 0 4.13-2.6 7.46-6.22 7.46-1.21 0-2.35-.63-2.74-1.37l-.75 2.85c-.27 1.04-1.01 2.33-1.5 3.12 1.23.38 2.53.58 3.88.58 5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg></a>
    <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24"><path d="M21.58 7.19c-.23-.86-.91-1.54-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.86.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42c.86-.23 1.54-.91 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81zM10 15V9l5.2 3-5.2 3z"/></svg></a>
    <a href="#" aria-label="Houzz"><svg viewBox="0 0 24 24"><path d="M1.2 12V2.4L9.6 0v9.6L1.2 12zm8.4 9.6V12l8.4-2.4v9.6l-8.4 2.4zm8.4-9.6V2.4L26.4 0v9.6L18 12z" transform="scale(0.8) translate(3, 3)"/></svg></a>
    <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.6

---

## Page: Nav.Png

### Primary Navigation Bar
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** desktop-nav, sticky-header, primary-cta
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-primary-nav">
  <style>
    .comp-primary-nav {
      --primary: #f26924;
      --secondary: #001722;
      --bg-main: #ffffff;
      --text-main: #000000;
      --bg-icon: #f8f6f4;
      --font-main: 'futura-pt', system-ui, -apple-system, sans-serif;
      --radius-pill: 65px;
      
      background-color: var(--bg-main);
      font-family: var(--font-main);
      border-bottom: 1px solid #eaeaea;
      width: 100%;
      box-sizing: border-box;
    }
    
    .comp-primary-nav * {
      box-sizing: border-box;
    }

    .comp-primary-nav .nav-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 40px;
      max-width: 1600px;
      margin: 0 auto;
    }

    .comp-primary-nav .nav-logo {
      display: flex;
      align-items: center;
      text-decoration: none;
    }

    .comp-primary-nav .nav-links {
      display: flex;
      gap: 32px;
      align-items: center;
    }

    .comp-primary-nav .nav-link {
      text-decoration: none;
      color: var(--text-main);
      font-size: 15px;
      font-weight: 600;
      letter-spacing: 0.2px;
      transition: color 0.2s ease;
    }

    .comp-primary-nav .nav-link:hover {
      color: var(--primary);
    }

    .comp-primary-nav .nav-actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .comp-primary-nav .btn-quote {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 10px 28px;
      border: 2px solid var(--primary);
      border-radius: var(--radius-pill);
      color: var(--text-main);
      text-decoration: none;
      font-size: 15px;
      font-weight: 600;
      background-color: transparent;
      transition: all 0.2s ease;
    }

    .comp-primary-nav .btn-quote:hover {
      background-color: var(--primary);
      color: #ffffff;
    }

    .comp-primary-nav .btn-search {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background-color: var(--bg-icon);
      border: none;
      cursor: pointer;
      color: var(--text-main);
      transition: background-color 0.2s ease;
    }

    .comp-primary-nav .btn-search:hover {
      background-color: #e8e6e4;
    }

    .comp-primary-nav .btn-search svg {
      width: 20px;
      height: 20px;
      stroke-width: 2.5;
    }

    @media (max-width: 1024px) {
      .comp-primary-nav .nav-links {
        display: none;
      }
      .comp-primary-nav .nav-inner {
        padding: 16px 20px;
      }
    }
  </style>
  
  <div class="nav-inner">
    <a href="#" class="nav-logo" aria-label="Home">
      <svg width="220" height="36" viewBox="0 0 220 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 36 L18 0 L18 36 Z" fill="var(--secondary)"/>
        <path d="M18 0 L36 36 L54 0 Z" fill="var(--primary)"/>
        <text x="64" y="20" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="22" fill="var(--secondary)" letter-spacing="1.5">[COMPANY NAME]</text>
        <text x="66" y="32" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="9" fill="var(--secondary)" letter-spacing="3">[SERVICE TYPE]</text>
      </svg>
    </a>
    
    <nav class="nav-links">
      <a href="#" class="nav-link">Windows & Doors</a>
      <a href="#" class="nav-link">Inspiration</a>
      <a href="#" class="nav-link">Parts & Product Support</a>
      <a href="#" class="nav-link">Technical Documents</a>
      <a href="#" class="nav-link">For Professionals</a>
    </nav>
    
    <div class="nav-actions">
      <a href="#" class="btn-quote">Request A Quote</a>
      <button class="btn-search" aria-label="Search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
      </button>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--primary: #f26924`, `--secondary: #001722`, `--bg-icon: #f8f6f4`, `--text-main: #000000`
- Typography: `font-family: 'futura-pt'`, `font-size: 15px`, `font-weight: 600`
- Radius: `--radius-pill: 65px`

---

## Page: Tablet-Dark.Png

### Top Promo Bar
- **Category:** Promo Bar
- **Position:** above fold
- **Conversion Function:** direct-response
- **Tags:** sticky-bar, promotional, dark-theme
- **Reusability:** high

```html
<div class="comp-top-promo-bar">
  <style>
    .comp-top-promo-bar {
      --bg-color: #f26924; /* Primary Orange */
      --text-color: #ffffff;
      --font-family: 'futura-pt', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      color: var(--text-color);
      text-align: center;
      padding: 12px 20px;
      font-family: var(--font-family);
      font-size: 14px;
      font-weight: 400;
      line-height: 1.4;
    }
    .comp-top-promo-bar a {
      color: var(--text-color);
      text-decoration: underline;
      font-weight: 600;
    }
    .comp-top-promo-bar a:hover {
      text-decoration: none;
    }
  </style>
  <div>
    Ready to get started with your project?<br>
    <a href="#">Request a quote</a> today!
  </div>
</div>
```

### Main Navigation Header
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** mobile-responsive, sticky-header, logo
- **Reusability:** high

```html
<div class="comp-main-header">
  <style>
    .comp-main-header {
      --bg-color: #ffffff;
      --icon-color: #000000;
      --border-color: #e5e5e5;
      background-color: var(--bg-color);
      border-bottom: 1px solid var(--border-color);
      padding: 16px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      z-index: 100;
    }
    .comp-main-header .menu-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .comp-main-header .menu-btn span {
      display: block;
      width: 24px;
      height: 2px;
      background-color: var(--icon-color);
    }
    .comp-main-header .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      color: #000;
    }
    .comp-main-header .logo svg {
      height: 24px;
      width: auto;
    }
    .comp-main-header .logo-text {
      font-family: 'futura-pt', system-ui, sans-serif;
      font-weight: 700;
      font-size: 18px;
      letter-spacing: 1px;
      text-transform: uppercase;
      line-height: 1;
      display: flex;
      flex-direction: column;
    }
    .comp-main-header .logo-text span:last-child {
      font-size: 10px;
      font-weight: 400;
      letter-spacing: 2px;
    }
    .comp-main-header .search-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px;
    }
    .comp-main-header .search-btn svg {
      width: 24px;
      height: 24px;
      fill: var(--icon-color);
    }
  </style>
  
  <button class="menu-btn" aria-label="Menu">
    <span></span>
    <span></span>
    <span></span>
  </button>

  <a href="#" class="logo" aria-label="Home">
    <!-- Placeholder for Logo Graphic -->
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 40L20 0L40 40H0Z" fill="#f26924"/>
      <path d="M10 40L20 20L30 40H10Z" fill="#001722"/>
    </svg>
    <div class="logo-text">
      <span>[Company Name]</span>
      <span>Windows & Doors</span>
    </div>
  </a>

  <button class="search-btn" aria-label="Search">
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
    </svg>
  </button>
</div>
```

### Hero Banner
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** trust-building
- **Tags:** hero-image, large-typography
- **Reusability:** medium

```html
<div class="comp-hero-banner">
  <style>
    .comp-hero-banner {
      --text-color: #ffffff;
      --font-family: 'futura-pt', system-ui, sans-serif;
      position: relative;
      width: 100%;
      display: flex;
      flex-direction: column;
    }
    .comp-hero-banner .image-container {
      position: relative;
      width: 100%;
      height: 400px; /* Approximate height from screenshot */
      background-color: #333;
      overflow: hidden;
    }
    .comp-hero-banner img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }
    .comp-hero-banner .overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.3); /* Dark overlay for text readability */
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      text-align: center;
    }
    .comp-hero-banner h1 {
      color: var(--text-color);
      font-family: var(--font-family);
      font-size: 48px;
      font-weight: 700;
      line-height: 1.2;
      margin: 0;
      max-width: 800px;
    }
    .comp-hero-banner h1 sup {
      font-size: 24px;
      vertical-align: super;
    }
    .comp-hero-banner .footnote {
      padding: 16px 24px;
      font-family: var(--font-family);
      font-size: 12px;
      color: #686869;
      background-color: #ffffff;
    }
    @media (max-width: 768px) {
      .comp-hero-banner .image-container {
        height: 300px;
      }
      .comp-hero-banner h1 {
        font-size: 36px;
      }
    }
  </style>
  
  <div class="image-container">
    <img src="/images/hero-worker-window.jpg" alt="Worker installing a window" />
    <div class="overlay">
      <h1>America's most loved brand<br>of windows and doors<sup>1</sup></h1>
    </div>
  </div>
  <div class="footnote">
    <sup>1</sup>2022 [Company Name] Brand Surveys of U.S. realtors, contractors, builders & homeowners
  </div>
</div>
```

### About Us Text Section
- **Category:** Text Block
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** company-info, typography
- **Reusability:** high

```html
<div class="comp-about-text">
  <style>
    .comp-about-text {
      --bg-color: #ffffff;
      --heading-color: #000000;
      --text-color: #686869;
      --font-family: 'futura-pt', system-ui, sans-serif;
      background-color: var(--bg-color);
      padding: 48px 24px;
      max-width: 1200px;
      margin: 0 auto;
      font-family: var(--font-family);
    }
    .comp-about-text h2 {
      color: var(--heading-color);
      font-size: 36px;
      font-weight: 700;
      margin-top: 0;
      margin-bottom: 24px;
      line-height: 1.2;
    }
    .comp-about-text p {
      color: var(--text-color);
      font-size: 16px;
      line-height: 1.6;
      margin: 0;
    }
  </style>
  
  <h2>About us</h2>
  <p>We see possibility everywhere, every day and in everything we do. The possibility for our employees to achieve their dreams, for our communities to be stronger and for everyone to have a healthier, happier place to live. Our portfolio of brands — [Company Name] Windows & Doors, Renewal by [Company Name] and Fenetres MQ — is crafted to serve customers across the new residential, home improvement and light commercial building sector, and our more than 12,000 employees are inspired every day to deliver exceptional experiences that turn possibility into reality.</p>
</div>
```

### Core Values Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** image-grid, core-values, sticky-feedback
- **Reusability:** medium

```html
<div class="comp-values-grid">
  <style>
    .comp-values-grid {
      --bg-color: #ffffff;
      --primary: #f26924;
      --text-main: #000000;
      --font-family: 'futura-pt', system-ui, sans-serif;
      background-color: var(--bg-color);
      padding: 48px 24px;
      max-width: 1200px;
      margin: 0 auto;
      font-family: var(--font-family);
      position: relative;
    }
    .comp-values-grid h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin-top: 0;
      margin-bottom: 40px;
    }
    .comp-values-grid .grid-container {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 40px 24px;
    }
    .comp-values-grid .grid-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
    .comp-values-grid .image-wrapper {
      width: 100%;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      margin-bottom: 20px;
      background-color: #f0f0f0;
    }
    .comp-values-grid .image-wrapper img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-values-grid h3 {
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 16px 0;
      color: var(--text-main);
    }
    .comp-values-grid .btn-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 24px;
      border: 2px solid var(--primary);
      border-radius: 50px;
      color: var(--text-main);
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: all 0.3s ease;
      width: 100%;
      max-width: 300px;
    }
    .comp-values-grid .btn-outline:hover {
      background-color: var(--primary);
      color: #ffffff;
    }
    .comp-values-grid .btn-outline svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    
    /* Sticky Feedback Tab */
    .comp-values-grid .feedback-tab {
      position: fixed;
      left: 0;
      top: 50%;
      transform: translateY(-50%) rotate(-90deg);
      transform-origin: left bottom;
      background-color: var(--primary);
      color: #ffffff;
      padding: 8px 16px;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      border-radius: 8px 8px 0 0;
      z-index: 1000;
      box-shadow: 0 -2px 10px rgba(0,0,0,0.1);
    }

    @media (max-width: 768px) {
      .comp-values-grid .grid-container {
        grid-template-columns: 1fr;
      }
    }
  </style>
  
  <a href="#" class="feedback-tab">Feedback</a>

  <h2>Turning possibility into reality</h2>
  
  <div class="grid-container">
    <!-- Item 1 -->
    <div class="grid-item">
      <div class="image-wrapper">
        <img src="/images/quality-worker.jpg" alt="Worker inspecting window quality" />
      </div>
      <h3>Quality</h3>
      <a href="#" class="btn-outline">
        We do what's right
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>
    <!-- Item 2 -->
    <div class="grid-item">
      <div class="image-wrapper">
        <img src="/images/innovation-worker.jpg" alt="Worker handling materials" />
      </div>
      <h3>Innovation</h3>
      <a href="#" class="btn-outline">
        We imagine what's possible
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>
    <!-- Item 3 -->
    <div class="grid-item">
      <div class="image-wrapper">
        <img src="/images/culture-team.jpg" alt="Diverse team of employees" />
      </div>
      <h3>Company Culture</h3>
      <a href="#" class="btn-outline">
        We're stronger together
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>
    <!-- Item 4 -->
    <div class="grid-item">
      <div class="image-wrapper">
        <img src="/images/community-volunteer.jpg" alt="Employee volunteering in community" />
      </div>
      <h3>Community</h3>
      <a href="#" class="btn-outline">
        We support our communities
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Awards & Recognition Carousel
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** credibility
- **Tags:** awards, carousel, social-proof
- **Reusability:** medium

```html
<div class="comp-awards-carousel">
  <style>
    .comp-awards-carousel {
      --bg-color: #ffffff;
      --text-main: #000000;
      --font-family: 'futura-pt', system-ui, sans-serif;
      background-color: var(--bg-color);
      padding: 48px 24px;
      max-width: 1200px;
      margin: 0 auto;
      font-family: var(--font-family);
      text-align: center;
      overflow: hidden;
    }
    .comp-awards-carousel h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin-top: 0;
      margin-bottom: 40px;
      text-align: left;
    }
    .comp-awards-carousel .carousel-container {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 24px;
      position: relative;
      margin-bottom: 32px;
    }
    .comp-awards-carousel .award-item {
      flex: 0 0 auto;
      opacity: 0.5;
      transform: scale(0.9);
      transition: all 0.3s ease;
    }
    .comp-awards-carousel .award-item.active {
      opacity: 1;
      transform: scale(1);
      z-index: 2;
    }
    .comp-awards-carousel .award-item img {
      max-width: 100%;
      height: auto;
      display: block;
    }
    .comp-awards-carousel .award-caption {
      margin-top: 16px;
      font-size: 14px;
      color: #333;
      max-width: 250px;
      margin-left: auto;
      margin-right: auto;
    }
    .comp-awards-carousel .nav-btn {
      background: #ffffff;
      border: 1px solid #c4bfb6;
      border-radius: 50%;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      z-index: 10;
      color: #000;
    }
    .comp-awards-carousel .nav-btn:hover {
      border-color: #000;
    }
    .comp-awards-carousel .nav-btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .comp-awards-carousel .nav-btn.prev { left: 0; }
    .comp-awards-carousel .nav-btn.next { right: 0; }
    
    .comp-awards-carousel .pagination {
      display: flex;
      justify-content: center;
      gap: 8px;
    }
    .comp-awards-carousel .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: #e5e5e5;
      cursor: pointer;
    }
    .comp-awards-carousel .dot.active {
      background-color: #000000;
    }

    @media (max-width: 768px) {
      .comp-awards-carousel .award-item:not(.active) {
        display: none;
      }
      .comp-awards-carousel .nav-btn {
        display: none; /* Hide arrows on mobile, assume swipe */
      }
    }
  </style>
  
  <h2>Awards & recognition</h2>
  
  <div class="carousel-container">
    <button class="nav-btn prev" aria-label="Previous">
      <svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
    </button>
    
    <!-- Left Item (Partial) -->
    <div class="award-item">
      <img src="/images/award-newsweek-workplaces.png" alt="Newsweek Greatest Workplaces 2023" style="width: 200px;" />
    </div>
    
    <!-- Center Item (Active) -->
    <div class="award-item active">
      <img src="/images/award-forbes-engineers.png" alt="Forbes America's Best Employers for Engineers 2024" style="width: 300px;" />
      <div class="award-caption">Forbes America's Best Employer for Engineers- 2024</div>
    </div>
    
    <!-- Right Item (Partial) -->
    <div class="award-item">
      <img src="/images/award-newsweek-trustworthy.png" alt="Newsweek Most Trustworthy Companies in America 2024" style="width: 200px;" />
    </div>

    <button class="nav-btn next" aria-label="Next">
      <svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
    </button>
  </div>
  
  <div class="pagination">
    <div class="dot active"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
  </div>
</div>
```

### Recent Company News Grid
- **Category:** Blog Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** news, grid-layout, cards
- **Reusability:** high

```html
<div class="comp-news-grid">
  <style>
    .comp-news-grid {
      --bg-color: #ffffff;
      --text-main: #000000;
      --text-muted: #686869;
      --font-family: 'futura-pt', system-ui, sans-serif;
      background-color: var(--bg-color);
      padding: 48px 24px;
      max-width: 1200px;
      margin: 0 auto;
      font-family: var(--font-family);
    }
    .comp-news-grid h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin-top: 0;
      margin-bottom: 40px;
    }
    .comp-news-grid .grid-container {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 32px;
    }
    .comp-news-grid .news-card {
      display: flex;
      flex-direction: column;
    }
    .comp-news-grid .image-wrapper {
      width: 100%;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      margin-bottom: 16px;
      background-color: #f0f0f0;
    }
    .comp-news-grid .image-wrapper img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-news-grid .category {
      font-size: 12px;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 8px;
    }
    .comp-news-grid h3 {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 12px 0;
      line-height: 1.3;
    }
    .comp-news-grid p {
      font-size: 14px;
      color: var(--text-muted);
      line-height: 1.5;
      margin: 0 0 24px 0;
      flex-grow: 1;
    }
    .comp-news-grid .read-more {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 16px;
      font-weight: 700;
      color: var(--text-main);
      text-decoration: none;
      padding-bottom: 8px;
      border-bottom: 1px solid #e5e5e5;
      align-self: flex-start;
      width: 100%;
    }
    .comp-news-grid .read-more svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
      transition: transform 0.2s ease;
    }
    .comp-news-grid .read-more:hover svg {
      transform: translateX(4px);
    }

    @media (max-width: 768px) {
      .comp-news-grid .grid-container {
        grid-template-columns: 1fr;
      }
    }
  </style>
  
  <h2>Recent company news and announcements</h2>
  
  <div class="grid-container">
    <!-- Card 1 -->
    <div class="news-card">
      <div class="image-wrapper">
        <img src="/images/news-foundation.jpg" alt="Group of volunteers building a house" />
      </div>
      <h3>[Company Name] Corporate Foundation Announces $1.2 Million in spring 2024 grants</h3>
      <p>[Company Name]'s philanthropic foundation donated over $1.2 million dollars in community grants this spring.</p>
      <a href="#" class="read-more">
        Read more
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>
    
    <!-- Card 2 -->
    <div class="news-card">
      <div class="image-wrapper">
        <img src="/images/news-interns.jpg" alt="Large group of interns outside company building" />
      </div>
      <h3>Fueling the Future: Meet [Company Name]'s 2024 interns</h3>
      <p>[Company Name] welcomes its 2024 intern class, investing in future leaders through hands-on experience, mentorship and meaningful work across the enterprise.</p>
      <a href="#" class="read-more">
        Read more
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>
    
    <!-- Card 3 -->
    <div class="news-card">
      <div class="image-wrapper">
        <img src="/images/news-shawn-brown.jpg" alt="Headshot of Shawn Brown" />
      </div>
      <div class="category">COMPANY NEWS</div>
      <h3>[Company Name] Corporation Names Shawn Brown President of Bright Wood Company</h3>
      <p>[Company Name] announced the appointment of Shawn Brown as president of Bright Wood Company LLC ("Bright Wood").</p>
      <a href="#" class="read-more">
        Read more
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Our Story Split Section
- **Category:** Split Content
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** history, split-layout, image-text
- **Reusability:** high

```html
<div class="comp-our-story">
  <style>
    .comp-our-story {
      --bg-color: #ffffff;
      --primary: #f26924;
      --text-main: #000000;
      --text-muted: #686869;
      --font-family: 'futura-pt', system-ui, sans-serif;
      background-color: var(--bg-color);
      padding: 48px 24px;
      max-width: 1200px;
      margin: 0 auto;
      font-family: var(--font-family);
      display: flex;
      align-items: center;
      gap: 48px;
    }
    .comp-our-story .content-col {
      flex: 1;
    }
    .comp-our-story .image-col {
      flex: 1;
    }
    .comp-our-story h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin-top: 0;
      margin-bottom: 24px;
    }
    .comp-our-story p {
      font-size: 16px;
      color: var(--text-muted);
      line-height: 1.6;
      margin-bottom: 32px;
    }
    .comp-our-story .btn-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 32px;
      border: 2px solid var(--primary);
      border-radius: 50px;
      color: var(--text-main);
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: all 0.3s ease;
    }
    .comp-our-story .btn-outline:hover {
      background-color: var(--primary);
      color: #ffffff;
    }
    .comp-our-story .btn-outline svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-our-story img {
      width: 100%;
      height: auto;
      display: block;
    }

    @media (max-width: 768px) {
      .comp-our-story {
        flex-direction: column;
      }
      .comp-our-story .image-col {
        order: -1; /* Image on top on mobile */
      }
    }
  </style>
  
  <div class="content-col">
    <h2>Our story</h2>
    <p>Since 1903, our drive to make windows and doors that are different and better has been at the heart of our company. It has led us to innovate new products, set higher standards for our entire industry and, ultimately, be the #1 trusted and recommended window and door brand<sup>2</sup>.</p>
    <a href="#" class="btn-outline">
      Learn more about who we are
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </a>
  </div>
  <div class="image-col">
    <img src="/images/history-black-and-white.jpg" alt="Historical black and white photo of workers in a factory" />
  </div>
</div>
```

### Corporate Responsibility Split Section
- **Category:** Split Content
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** corporate-responsibility, split-layout, image-text
- **Reusability:** high

```html
<div class="comp-corp-responsibility">
  <style>
    .comp-corp-responsibility {
      --bg-color: #ffffff;
      --primary: #f26924;
      --text-main: #000000;
      --text-muted: #686869;
      --font-family: 'futura-pt', system-ui, sans-serif;
      background-color: var(--bg-color);
      padding: 48px 24px;
      max-width: 1200px;
      margin: 0 auto;
      font-family: var(--font-family);
      display: flex;
      align-items: center;
      gap: 48px;
    }
    .comp-corp-responsibility .image-col {
      flex: 1;
    }
    .comp-corp-responsibility .content-col {
      flex: 1;
    }
    .comp-corp-responsibility h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin-top: 0;
      margin-bottom: 24px;
    }
    .comp-corp-responsibility p {
      font-size: 16px;
      color: var(--text-muted);
      line-height: 1.6;
      margin-bottom: 32px;
    }
    .comp-corp-responsibility .btn-group {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }
    .comp-corp-responsibility .btn-outline-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 32px;
      border: 2px solid var(--primary);
      border-radius: 50px;
      color: var(--text-main);
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: all 0.3s ease;
    }
    .comp-corp-responsibility .btn-outline-primary:hover {
      background-color: var(--primary);
      color: #ffffff;
    }
    .comp-corp-responsibility .btn-outline-dark {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 32px;
      border: 2px solid var(--text-main);
      border-radius: 50px;
      color: var(--text-main);
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: all 0.3s ease;
    }
    .comp-corp-responsibility .btn-outline-dark:hover {
      background-color: var(--text-main);
      color: #ffffff;
    }
    .comp-corp-responsibility svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-corp-responsibility img {
      width: 100%;
      height: auto;
      display: block;
    }

    @media (max-width: 768px) {
      .comp-corp-responsibility {
        flex-direction: column;
      }
    }
  </style>
  
  <div class="image-col">
    <img src="/images/responsibility-workers.jpg" alt="Workers wearing shirts that say 'The strongest foundations are built together'" />
  </div>
  <div class="content-col">
    <h2>Corporate Responsibility</h2>
    <p>We understand that our corporate policies have an impact on our people, planet, and communities. That's why we're committed to ethical business practices that reflect our vision to make the world a better place by living up to the promise that everyone benefits from their association with [Company Name].</p>
    <div class="btn-group">
      <a href="#" class="btn-outline-primary">
        Learn more
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
      <a href="#" class="btn-outline-dark">
        Explore our terms and policies
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Join Our Team CTA
- **Category:** Call to Action
- **Position:** below fold
- **Conversion Function:** lead-gen
- **Tags:** cta-banner, background-image, careers
- **Reusability:** high

```html
<div class="comp-join-team-cta">
  <style>
    .comp-join-team-cta {
      --text-color: #ffffff;
      --btn-bg: #ffffff;
      --btn-text: #000000;
      --font-family: 'futura-pt', system-ui, sans-serif;
      position: relative;
      width: 100%;
      height: 350px;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      padding: 0 5%;
      overflow: hidden;
      background-color: #333;
    }
    .comp-join-team-cta img.bg-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 1;
    }
    .comp-join-team-cta .overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 100%);
      z-index: 2;
    }
    .comp-join-team-cta .content {
      position: relative;
      z-index: 3;
      font-family: var(--font-family);
      color: var(--text-color);
      max-width: 600px;
    }
    .comp-join-team-cta h2 {
      font-size: 36px;
      font-weight: 700;
      margin: 0 0 16px 0;
    }
    .comp-join-team-cta p {
      font-size: 18px;
      margin: 0 0 32px 0;
    }
    .comp-join-team-cta .btn-solid {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 14px 32px;
      background-color: var(--btn-bg);
      color: var(--btn-text);
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.3s ease;
    }
    .comp-join-team-cta .btn-solid:hover {
      background-color: #f0f0f0;
    }
    .comp-join-team-cta .btn-solid svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    @media (max-width: 768px) {
      .comp-join-team-cta {
        justify-content: center;
        text-align: center;
        padding: 40px 24px;
        height: auto;
      }
      .comp-join-team-cta .overlay {
        background: rgba(0,0,0,0.6);
      }
    }
  </style>
  
  <img src="/images/careers-smiling-woman.jpg" alt="Smiling woman looking at camera" class="bg-image" />
  <div class="overlay"></div>
  <div class="content">
    <h2>Join our team</h2>
    <p>Ready to make a difference? We're excited to meet you.</p>
    <a href="#" class="btn-solid">
      Explore career opportunities
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </a>
  </div>
</div>
```

### Main Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation
- **Tags:** dark-theme, accordion-links, legal, social-icons
- **Reusability:** high

```html
<div class="comp-main-footer">
  <style>
    .comp-main-footer {
      --bg-color: #000000;
      --text-color: #ffffff;
      --border-color: #333333;
      --font-family: 'futura-pt', system-ui, sans-serif;
      background-color: var(--bg-color);
      color: var(--text-color);
      padding: 48px 24px;
      font-family: var(--font-family);
    }
    .comp-main-footer .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-main-footer .cookie-pref {
      font-size: 14px;
      text-decoration: underline;
      color: var(--text-color);
      margin-bottom: 16px;
      display: inline-block;
    }
    .comp-main-footer .trust-tagline {
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 1px;
      margin-bottom: 32px;
      text-transform: uppercase;
    }
    .comp-main-footer .accordion-menu {
      border-top: 1px solid var(--border-color);
      margin-bottom: 40px;
    }
    .comp-main-footer .accordion-item {
      border-bottom: 1px solid var(--border-color);
      padding: 16px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .comp-main-footer .accordion-item svg {
      width: 16px;
      height: 16px;
      fill: var(--text-color);
    }
    .comp-main-footer .partner-logo {
      margin-bottom: 32px;
    }
    .comp-main-footer .partner-logo img {
      height: 60px;
      width: auto;
    }
    .comp-main-footer .legal-text {
      font-size: 12px;
      color: #c4bfb6;
      line-height: 1.6;
      margin-bottom: 24px;
    }
    .comp-main-footer .legal-links {
      font-size: 12px;
      color: #c4bfb6;
      margin-bottom: 24px;
    }
    .comp-main-footer .legal-links a {
      color: #c4bfb6;
      text-decoration: underline;
      margin-right: 8px;
    }
    .comp-main-footer .bottom-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
    }
    .comp-main-footer .social-icons {
      display: flex;
      gap: 16px;
    }
    .comp-main-footer .social-icons a {
      color: var(--text-color);
    }
    .comp-main-footer .social-icons svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .comp-main-footer .copyright {
      font-size: 12px;
      color: #c4bfb6;
    }

    @media (max-width: 768px) {
      .comp-main-footer .bottom-row {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  </style>
  
  <div class="container">
    <a href="#" class="cookie-pref">Cookie Preferences</a>
    <div class="trust-tagline">TRUST YOUR HOME TO [COMPANY NAME]™</div>
    
    <div class="accordion-menu">
      <div class="accordion-item">
        ABOUT [COMPANY NAME]
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </div>
      <div class="accordion-item">
        RENEWAL BY [COMPANY NAME]
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </div>
      <div class="accordion-item">
        EXPLORE PRODUCTS
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </div>
      <div class="accordion-item">
        GET STARTED
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </div>
      <div class="accordion-item">
        FIND HELP
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </div>
    </div>
    
    <div class="partner-logo">
      <img src="/images/energy-star-partner.png" alt="Energy Star Partner of the Year Sustained Excellence" />
    </div>
    
    <div class="legal-text">
      [Company Name] collects certain categories of personal information. See links for more information.
    </div>
    
    <div class="legal-links">
      <a href="#">Terms</a> | 
      <a href="#">Privacy Policy</a> | 
      <a href="#">Privacy Notice for CA Residents</a> | 
      <a href="#">EEO Policy</a> | 
      <a href="#">Opt Out of Sale or Sharing of Personal Information</a> | 
      <a href="#">Canada's Supply Chains Act (S-211)</a>
    </div>
    
    <div class="bottom-row">
      <div class="social-icons">
        <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg></a>
        <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
        <a href="#" aria-label="Pinterest"><svg viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.5 2 12c0 4.3 2.7 8 6.5 9.5-.1-1-.2-2.5 0-3.6.2-1 1.5-6.5 1.5-6.5s-.4-.8-.4-1.9c0-1.8 1-3.1 2.3-3.1 1.1 0 1.6.8 1.6 1.8 0 1.1-.7 2.8-1.1 4.3-.3 1.3.6 2.3 1.9 2.3 2.3 0 4.1-2.4 4.1-5.9 0-3.1-2.2-5.3-5.4-5.3-3.7 0-5.8 2.8-5.8 5.6 0 1.1.4 2.3 1 2.9.1.1.1.2.1.3-.1.4-.3 1.2-.3 1.4-.1.2-.2.3-.4.2-1.5-.7-2.4-2.9-2.4-4.6 0-3.8 2.7-7.2 7.9-7.2 4.1 0 7.3 2.9 7.3 6.8 0 4.1-2.6 7.4-6.2 7.4-1.2 0-2.3-.6-2.7-1.4l-.7 2.8c-.3 1-1 2.3-1.5 3.1 1.2.4 2.5.6 3.8.6 5.5 0 10-4.5 10-10S17.5 2 12 2z"/></svg></a>
        <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33 2.78 2.78 0 001.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.33 29 29 0 00-.46-5.33zM9.75 15.02V8.48l6.5 3.27-6.5 3.27z"/></svg></a>
        <a href="#" aria-label="Houzz"><svg viewBox="0 0 24 24"><path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.8l7.5 3.8v7.6L12 20l-7.5-3.8V8.6L12 4.8zM12 16l-4-2v-4l4-2 4 2v4l-4 2z"/></svg></a>
        <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg></a>
      </div>
      <div class="copyright">
        ©2024 [COMPANY NAME] CORPORATION. ALL RIGHTS RESERVED.
      </div>
    </div>
  </div>
</div>
```

---

## Page: Tablet-Light.Png

### Top Promotional Banner
- **Category:** Promotional Banner
- **Position:** above fold
- **Conversion Function:** direct-response
- **Tags:** sticky-top, promo, cta
- **Reusability:** high

```html
<div class="comp-top-banner">
  <style>
    .comp-top-banner {
      --primary: #f26924;
      --text-light: #ffffff;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      
      background-color: var(--primary);
      color: var(--text-light);
      font-family: var(--font-sans);
      text-align: center;
      padding: 12px 20px;
      font-size: 14px;
      font-weight: 400;
    }
    .comp-top-banner a {
      color: var(--text-light);
      font-weight: 700;
      text-decoration: underline;
      margin-left: 4px;
    }
    .comp-top-banner a:hover {
      text-decoration: none;
    }
  </style>
  <div>
    Ready to get started with your project? <a href="#">Request a quote</a> today!
  </div>
</div>
```

### Main Navigation Header
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** mobile-responsive, logo, search
- **Reusability:** high

```html
<div class="comp-header">
  <style>
    .comp-header {
      --bg: #ffffff;
      --text: #000000;
      --primary: #f26924;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg);
      font-family: var(--font-sans);
      padding: 16px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid #e5e5e5;
    }
    .comp-header .left-group {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-header .icon-btn {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--text);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 4px;
    }
    .comp-header .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      color: var(--text);
      font-weight: 700;
      font-size: 20px;
      letter-spacing: 1px;
      text-transform: uppercase;
    }
    .comp-header .logo-mark {
      width: 0;
      height: 0;
      border-left: 12px solid transparent;
      border-right: 12px solid transparent;
      border-bottom: 20px solid var(--primary);
      position: relative;
    }
    .comp-header .logo-mark::after {
      content: '';
      position: absolute;
      top: 4px;
      left: -6px;
      width: 0;
      height: 0;
      border-left: 6px solid transparent;
      border-right: 6px solid transparent;
      border-bottom: 10px solid var(--text);
    }
    .comp-header .logo-text {
      display: flex;
      flex-direction: column;
      line-height: 1;
    }
    .comp-header .logo-sub {
      font-size: 10px;
      font-weight: 400;
      letter-spacing: 2px;
    }
  </style>
  
  <div class="left-group">
    <button class="icon-btn" aria-label="Menu">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
    </button>
    <a href="#" class="logo">
      <div class="logo-mark"></div>
      <div class="logo-text">
        <span>COMPANY</span>
        <span class="logo-sub">WINDOWS & DOORS</span>
      </div>
    </a>
  </div>
  
  <button class="icon-btn" aria-label="Search">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  </button>
</div>
```

### Hero Image Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** trust-building
- **Tags:** large-image, brand-statement
- **Reusability:** medium

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      position: relative;
      width: 100%;
      height: 400px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      font-family: var(--font-sans);
    }
    .comp-hero img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 1;
    }
    .comp-hero .overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.3);
      z-index: 2;
    }
    .comp-hero .content {
      position: relative;
      z-index: 3;
      text-align: center;
      padding: 0 24px;
      max-width: 800px;
    }
    .comp-hero h1 {
      color: #ffffff;
      font-size: 48px;
      font-weight: 700;
      line-height: 1.2;
      margin: 0;
      text-shadow: 0 2px 10px rgba(0,0,0,0.5);
    }
    .comp-hero sup {
      font-size: 24px;
      vertical-align: super;
    }
    @media (max-width: 768px) {
      .comp-hero h1 {
        font-size: 36px;
      }
      .comp-hero sup {
        font-size: 18px;
      }
    }
  </style>
  
  <img src="/images/hero-worker-window.jpg" alt="Worker installing a window" />
  <div class="overlay"></div>
  <div class="content">
    <h1>America's most loved brand<br>of windows and doors<sup>1</sup></h1>
  </div>
</div>
```

### About Us Text Section
- **Category:** Text Block
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** company-info, footnote
- **Reusability:** high

```html
<div class="comp-about">
  <style>
    .comp-about {
      --text-main: #000000;
      --text-muted: #686869;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      padding: 24px 24px 60px 24px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-about .footnote {
      font-size: 10px;
      color: var(--text-muted);
      margin-bottom: 40px;
    }
    .comp-about h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }
    .comp-about p {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-muted);
      margin: 0;
    }
  </style>
  
  <div class="footnote">
    ¹2022 Brand Surveys of U.S. realtors, contractors, builders & homeowners
  </div>
  
  <h2>About us</h2>
  <p>We see possibility everywhere, every day and in everything we do. The possibility for our employees to achieve their dreams, for our communities to be stronger and for everyone to have a healthier, happier place to live. Our portfolio of brands — crafted to serve customers across the new residential, home improvement and light commercial building sector, and our more than 12,000 employees are inspired every day to deliver exceptional experiences that turn possibility into reality.</p>
</div>
```

### Feature Grid (Turning Possibility)
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** image-cards, pill-buttons
- **Reusability:** high

```html
<div class="comp-feature-grid">
  <style>
    .comp-feature-grid {
      --primary: #f26924;
      --text-main: #000000;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      padding: 0 24px 60px 24px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-feature-grid h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 40px 0;
    }
    .comp-feature-grid .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 40px 24px;
    }
    .comp-feature-grid .card {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
    .comp-feature-grid .card img {
      width: 100%;
      aspect-ratio: 16/9;
      object-fit: cover;
      margin-bottom: 20px;
    }
    .comp-feature-grid .card h3 {
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 16px 0;
      color: var(--text-main);
    }
    .comp-feature-grid .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 24px;
      border-radius: 65px;
      border: 2px solid var(--primary);
      background: #ffffff;
      color: var(--text-main);
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
      gap: 8px;
      transition: all 0.2s ease;
    }
    .comp-feature-grid .btn:hover {
      background: var(--primary);
      color: #ffffff;
    }
    .comp-feature-grid .btn svg {
      width: 16px;
      height: 16px;
    }
    
    @media (min-width: 768px) {
      .comp-feature-grid .grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  </style>
  
  <h2>Turning possibility into reality</h2>
  
  <div class="grid">
    <div class="card">
      <img src="/images/feature-quality.jpg" alt="Worker inspecting window" />
      <h3>Quality</h3>
      <a href="#" class="btn">
        We do what's right
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
    
    <div class="card">
      <img src="/images/feature-innovation.jpg" alt="Worker handling materials" />
      <h3>Innovation</h3>
      <a href="#" class="btn">
        We imagine what's possible
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
    
    <div class="card">
      <img src="/images/feature-culture.jpg" alt="Three employees smiling" />
      <h3>Company Culture</h3>
      <a href="#" class="btn">
        We're stronger together
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
    
    <div class="card">
      <img src="/images/feature-community.jpg" alt="Employees volunteering" />
      <h3>Community</h3>
      <a href="#" class="btn">
        We support our communities
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Awards & Recognition Carousel
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** credibility
- **Tags:** badges, social-proof
- **Reusability:** medium

```html
<div class="comp-awards">
  <style>
    .comp-awards {
      --text-main: #000000;
      --text-muted: #686869;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      padding: 0 0 60px 0;
      overflow: hidden;
    }
    .comp-awards .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 24px;
    }
    .comp-awards h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 40px 0;
    }
    .comp-awards .carousel-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 24px;
      position: relative;
    }
    .comp-awards .nav-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid #ccc;
      background: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--text-main);
      flex-shrink: 0;
      z-index: 2;
    }
    .comp-awards .nav-btn:hover {
      background: #f5f5f5;
    }
    .comp-awards .awards-track {
      display: flex;
      align-items: center;
      gap: 40px;
      overflow: hidden;
    }
    .comp-awards .award-item {
      flex: 0 0 auto;
      text-align: center;
      opacity: 0.5;
      transform: scale(0.9);
      transition: all 0.3s ease;
    }
    .comp-awards .award-item.active {
      opacity: 1;
      transform: scale(1);
    }
    .comp-awards .award-item img {
      max-width: 250px;
      height: auto;
      margin-bottom: 16px;
    }
    .comp-awards .award-caption {
      font-size: 14px;
      color: var(--text-main);
      max-width: 250px;
      margin: 0 auto;
    }
    .comp-awards .dots {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-top: 32px;
    }
    .comp-awards .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #e0e0e0;
    }
    .comp-awards .dot.active {
      background: var(--text-main);
    }
  </style>
  
  <div class="container">
    <h2>Awards & recognition</h2>
    
    <div class="carousel-wrapper">
      <button class="nav-btn" aria-label="Previous">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      
      <div class="awards-track">
        <div class="award-item">
          <img src="/images/award-newsweek-workplaces.jpg" alt="Newsweek Greatest Workplaces" />
        </div>
        
        <div class="award-item active">
          <img src="/images/award-forbes-engineers.jpg" alt="Forbes Best Employers for Engineers" />
          <div class="award-caption">Forbes America's Best Employer for Engineers- 2026</div>
        </div>
        
        <div class="award-item">
          <img src="/images/award-newsweek-trustworthy.jpg" alt="Newsweek Most Trustworthy Companies" />
        </div>
      </div>
      
      <button class="nav-btn" aria-label="Next">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>
      </button>
    </div>
    
    <div class="dots">
      <div class="dot active"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
    </div>
  </div>
</div>
```

### Recent Company News
- **Category:** Blog Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** news, cards, read-more
- **Reusability:** high

```html
<div class="comp-news">
  <style>
    .comp-news {
      --text-main: #000000;
      --text-muted: #686869;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      padding: 0 24px 60px 24px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-news h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 40px 0;
    }
    .comp-news .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 40px 24px;
    }
    .comp-news .card {
      display: flex;
      flex-direction: column;
    }
    .comp-news .card img {
      width: 100%;
      aspect-ratio: 16/10;
      object-fit: cover;
      margin-bottom: 16px;
    }
    .comp-news .meta {
      font-size: 12px;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 8px;
    }
    .comp-news h3 {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 12px 0;
      line-height: 1.4;
    }
    .comp-news p {
      font-size: 14px;
      color: var(--text-muted);
      line-height: 1.6;
      margin: 0 0 24px 0;
      flex-grow: 1;
    }
    .comp-news .read-more {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      font-weight: 700;
      color: var(--text-main);
      text-decoration: none;
      border-bottom: 1px solid #e0e0e0;
      padding-bottom: 8px;
      width: 100%;
    }
    .comp-news .read-more:hover {
      border-bottom-color: var(--text-main);
    }
    
    @media (min-width: 768px) {
      .comp-news .grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }
  </style>
  
  <h2>Recent company news and announcements</h2>
  
  <div class="grid">
    <div class="card">
      <img src="/images/news-foundation.jpg" alt="Group of volunteers" />
      <div class="meta"></div>
      <h3>Corporate Foundation Announces $1.2 Million in spring 2026 grants</h3>
      <p>Our philanthropic foundation donated over $1.2 million dollars in community grants this spring.</p>
      <a href="#" class="read-more">
        Read more
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
    
    <div class="card">
      <img src="/images/news-interns.jpg" alt="Large group of interns outside building" />
      <div class="meta"></div>
      <h3>Fueling the Future: Meet 2026 interns</h3>
      <p>We welcome its 2026 intern class, investing in future leaders through hands-on experience, mentorship and meaningful work across the enterprise.</p>
      <a href="#" class="read-more">
        Read more
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
    
    <div class="card">
      <img src="/images/news-president.jpg" alt="Headshot of Shawn Brown" />
      <div class="meta">COMPANY NEWS</div>
      <h3>Corporation Names Shawn Brown President of Bright Wood Company</h3>
      <p>We announced the appointment of Shawn Brown as president of Bright Wood Company LLC ("Bright Wood").</p>
      <a href="#" class="read-more">
        Read more
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Split Content (Our Story)
- **Category:** Split Section
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** history, image-right
- **Reusability:** high

```html
<div class="comp-story">
  <style>
    .comp-story {
      --primary: #f26924;
      --text-main: #000000;
      --text-muted: #686869;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      padding: 0 24px 60px 24px;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 40px;
    }
    .comp-story .content {
      flex: 1;
    }
    .comp-story .image-wrapper {
      flex: 1;
    }
    .comp-story img {
      width: 100%;
      height: auto;
      object-fit: cover;
    }
    .comp-story h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }
    .comp-story p {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-muted);
      margin: 0 0 32px 0;
    }
    .comp-story .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 24px;
      border-radius: 65px;
      border: 2px solid var(--primary);
      background: #ffffff;
      color: var(--text-main);
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
      gap: 8px;
      transition: all 0.2s ease;
    }
    .comp-story .btn:hover {
      background: var(--primary);
      color: #ffffff;
    }
    
    @media (min-width: 768px) {
      .comp-story {
        flex-direction: row;
        align-items: center;
      }
    }
  </style>
  
  <div class="content">
    <h2>Our story</h2>
    <p>Since 1903, our drive to make windows and doors that are different and better has been at the heart of our company. It has led us to innovate new products, set higher standards for our entire industry and, ultimately, be the #1 trusted and recommended window and door brand².</p>
    <a href="#" class="btn">
      Learn more about who we are
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>
  </div>
  
  <div class="image-wrapper">
    <img src="/images/history-bw.jpg" alt="Historical black and white photo of workers" />
  </div>
</div>
```

### Split Content (Corporate Responsibility)
- **Category:** Split Section
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** values, image-left, dual-cta
- **Reusability:** high

```html
<div class="comp-responsibility">
  <style>
    .comp-responsibility {
      --primary: #f26924;
      --text-main: #000000;
      --text-muted: #686869;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      padding: 0 24px 80px 24px;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column-reverse;
      gap: 40px;
    }
    .comp-responsibility .content {
      flex: 1;
    }
    .comp-responsibility .image-wrapper {
      flex: 1;
    }
    .comp-responsibility img {
      width: 100%;
      height: auto;
      object-fit: cover;
    }
    .comp-responsibility h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }
    .comp-responsibility p {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-muted);
      margin: 0 0 32px 0;
    }
    .comp-responsibility .btn-group {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }
    .comp-responsibility .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 24px;
      border-radius: 65px;
      background: #ffffff;
      color: var(--text-main);
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
      gap: 8px;
      transition: all 0.2s ease;
      text-align: center;
    }
    .comp-responsibility .btn-primary {
      border: 2px solid var(--primary);
    }
    .comp-responsibility .btn-primary:hover {
      background: var(--primary);
      color: #ffffff;
    }
    .comp-responsibility .btn-secondary {
      border: 2px solid var(--text-main);
    }
    .comp-responsibility .btn-secondary:hover {
      background: var(--text-main);
      color: #ffffff;
    }
    
    @media (min-width: 768px) {
      .comp-responsibility {
        flex-direction: row;
        align-items: center;
      }
    }
  </style>
  
  <div class="image-wrapper">
    <img src="/images/responsibility-workers.jpg" alt="Workers in matching t-shirts building a frame" />
  </div>
  
  <div class="content">
    <h2>Corporate Responsibility</h2>
    <p>We understand that our corporate policies have an impact on our people, planet, and communities. That's why we're committed to ethical business practices that reflect our vision to make the world a better place by living up to the promise that everyone benefits from their association with us.</p>
    <div class="btn-group">
      <a href="#" class="btn btn-primary">
        Learn more
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
      <a href="#" class="btn btn-secondary">
        Explore our terms and policies
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Join Our Team CTA
- **Category:** Call to Action
- **Position:** below fold
- **Conversion Function:** lead-gen
- **Tags:** banner, background-image
- **Reusability:** medium

```html
<div class="comp-cta-banner">
  <style>
    .comp-cta-banner {
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      position: relative;
      width: 100%;
      padding: 80px 24px;
      display: flex;
      align-items: center;
      overflow: hidden;
      font-family: var(--font-sans);
    }
    .comp-cta-banner img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 1;
    }
    .comp-cta-banner .overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 100%);
      z-index: 2;
    }
    .comp-cta-banner .content {
      position: relative;
      z-index: 3;
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
    }
    .comp-cta-banner h2 {
      color: #ffffff;
      font-size: 36px;
      font-weight: 700;
      margin: 0 0 16px 0;
    }
    .comp-cta-banner p {
      color: #ffffff;
      font-size: 20px;
      margin: 0 0 32px 0;
    }
    .comp-cta-banner .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 24px;
      border-radius: 65px;
      background: #ffffff;
      color: #000000;
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
      gap: 8px;
      transition: all 0.2s ease;
    }
    .comp-cta-banner .btn:hover {
      background: #f0f0f0;
    }
  </style>
  
  <img src="/images/join-team-smiling.jpg" alt="Smiling female employee" />
  <div class="overlay"></div>
  <div class="content">
    <h2>Join our team</h2>
    <p>Ready to make a difference? We're excited to meet you.</p>
    <a href="#" class="btn">
      Explore career opportunities
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>
  </div>
</div>
```

### Footer
- **Category:** Footer
- **Position:** bottom
- **Conversion Function:** navigation
- **Tags:** dark-theme, links, legal, social
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg: #000000;
      --text-light: #ffffff;
      --text-muted: #c4bfb6;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg);
      color: var(--text-light);
      font-family: var(--font-sans);
      padding: 40px 24px;
    }
    .comp-footer .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-footer .cookie-link {
      color: var(--text-light);
      text-decoration: underline;
      font-size: 14px;
      margin-bottom: 16px;
      display: inline-block;
    }
    .comp-footer .trust-heading {
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 1px;
      margin: 0 0 32px 0;
      text-transform: uppercase;
    }
    .comp-footer .accordion {
      border-top: 1px solid #333;
    }
    .comp-footer .accordion-item {
      border-bottom: 1px solid #333;
      padding: 16px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
    }
    .comp-footer .badges {
      margin: 40px 0;
    }
    .comp-footer .badges img {
      height: 60px;
      width: auto;
    }
    .comp-footer .legal-text {
      font-size: 12px;
      color: var(--text-muted);
      line-height: 1.6;
      margin-bottom: 24px;
    }
    .comp-footer .legal-links {
      font-size: 12px;
      color: var(--text-light);
      margin-bottom: 24px;
      line-height: 1.8;
    }
    .comp-footer .legal-links a {
      color: var(--text-light);
      text-decoration: underline;
    }
    .comp-footer .social-icons {
      display: flex;
      gap: 16px;
      margin-bottom: 24px;
    }
    .comp-footer .social-icons a {
      color: var(--text-light);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-footer .copyright {
      font-size: 12px;
      color: var(--text-muted);
      text-transform: uppercase;
    }
  </style>
  
  <div class="container">
    <a href="#" class="cookie-link">Cookie Preferences</a>
    <h3 class="trust-heading">TRUST YOUR HOME TO US™</h3>
    
    <div class="accordion">
      <div class="accordion-item">
        ABOUT US
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
      </div>
      <div class="accordion-item">
        RENEWAL BY US
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
      </div>
      <div class="accordion-item">
        EXPLORE PRODUCTS
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
      </div>
      <div class="accordion-item">
        GET STARTED
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
      </div>
      <div class="accordion-item">
        FIND HELP
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
      </div>
    </div>
    
    <div class="badges">
      <img src="/images/energy-star-partner.png" alt="Energy Star Partner of the Year Sustained Excellence" style="background: white; padding: 4px; border-radius: 4px;" />
    </div>
    
    <div class="legal-text">
      We collect certain categories of personal information. See links for more information.
    </div>
    
    <div class="legal-links">
      <a href="#">Terms</a> | 
      <a href="#">Privacy Policy</a> | 
      <a href="#">Privacy Notice for CA Residents</a> | 
      <a href="#">EEO Policy</a> | 
      <a href="#">Opt Out of Sale or Sharing of Personal Information</a> | 
      <a href="#">Canada's Supply Chains Act (S-211)</a>
    </div>
    
    <div class="social-icons">
      <a href="#" aria-label="Facebook"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
      <a href="#" aria-label="Instagram"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
      <a href="#" aria-label="Pinterest"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.63 7.9 6.44 9.34-.09-.79-.17-2.01.04-2.88.19-.8 1.25-5.3 1.25-5.3s-.32-.64-.32-1.58c0-1.48.86-2.59 1.93-2.59.91 0 1.35.68 1.35 1.5 0 .91-.58 2.28-.88 3.55-.25 1.06.53 1.92 1.58 1.92 1.89 0 3.35-2 3.35-4.88 0-2.55-1.83-4.33-4.45-4.33-3.05 0-4.84 2.29-4.84 4.65 0 .91.35 1.89.79 2.42.09.1.1.2.07.31-.09.38-.3 1.22-.34 1.39-.05.22-.18.27-.41.16-1.53-.72-2.49-2.98-2.49-4.8 0-3.91 2.84-7.5 8.2-7.5 4.3 0 7.64 3.07 7.64 7.17 0 4.28-2.7 7.72-6.44 7.72-1.26 0-2.44-.65-2.84-1.42l-.77 2.94c-.28 1.07-1.04 2.4-1.55 3.21A9.97 9.97 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg></a>
      <a href="#" aria-label="YouTube"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 1.96C1 8.18 1 12 1 12

---

## Page: Wide-Dark.Png

### Global Header & Navigation
- **Category:** Header, Navigation
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** sticky-bar, top-bar, main-nav, breadcrumbs, search
- **Reusability:** high

```html
<div class="comp-global-header">
  <style>
    .comp-global-header {
      --primary: #f26924;
      --bg-dark: #000000;
      --bg-light: #ffffff;
      --text-light: #ffffff;
      --text-dark: #000000;
      --text-muted: #686869;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      width: 100%;
    }

    /* Top Bar */
    .comp-global-header .top-bar {
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 8px 24px;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      font-size: 12px;
      letter-spacing: 0.5px;
    }

    .comp-global-header .top-bar-links {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .comp-global-header .top-bar a {
      color: var(--text-light);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .comp-global-header .top-bar a:hover {
      text-decoration: underline;
    }

    .comp-global-header .top-bar .divider {
      color: #666;
    }

    /* Main Nav */
    .comp-global-header .main-nav {
      background-color: var(--bg-light);
      padding: 16px 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #eee;
    }

    .comp-global-header .logo-container {
      display: flex;
      align-items: center;
    }

    .comp-global-header .logo-placeholder {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-dark);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .comp-global-header .logo-icon {
      width: 32px;
      height: 32px;
      background-color: var(--primary);
      clip-path: polygon(0 100%, 50% 0, 100% 100%);
    }

    .comp-global-header .nav-links {
      display: flex;
      gap: 32px;
      align-items: center;
    }

    .comp-global-header .nav-links a {
      color: var(--text-dark);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      text-transform: capitalize;
    }

    .comp-global-header .nav-links a:hover {
      color: var(--primary);
    }

    .comp-global-header .nav-actions {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    .comp-global-header .btn-quote {
      border: 2px solid var(--primary);
      background: transparent;
      color: var(--text-dark);
      padding: 10px 24px;
      border-radius: 50px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.2s;
    }

    .comp-global-header .btn-quote:hover {
      background: var(--primary);
      color: var(--text-light);
    }

    .comp-global-header .search-icon {
      cursor: pointer;
    }

    /* Breadcrumbs */
    .comp-global-header .breadcrumbs {
      padding: 12px 40px;
      background-color: var(--bg-light);
      font-size: 12px;
      color: var(--text-muted);
    }

    .comp-global-header .breadcrumbs a {
      color: var(--text-muted);
      text-decoration: none;
    }

    .comp-global-header .breadcrumbs a:hover {
      text-decoration: underline;
    }

    .comp-global-header .breadcrumbs span {
      margin: 0 4px;
    }

    /* Feedback Tab */
    .comp-global-header .feedback-tab {
      position: fixed;
      left: 0;
      top: 50%;
      transform: translateY(-50%) rotate(-90deg);
      transform-origin: left top;
      background-color: var(--primary);
      color: var(--text-light);
      padding: 8px 16px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      z-index: 1000;
      border-radius: 0 0 4px 4px;
    }

    @media (max-width: 1024px) {
      .comp-global-header .nav-links {
        display: none;
      }
      .comp-global-header .top-bar {
        justify-content: center;
        flex-wrap: wrap;
        gap: 10px;
      }
      .comp-global-header .top-bar-links {
        flex-wrap: wrap;
        justify-content: center;
      }
    }
  </style>

  <div class="feedback-tab">Feedback</div>

  <div class="top-bar">
    <div class="top-bar-links">
      <a href="#">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
        Where to Buy
      </a>
      <span class="divider">|</span>
      <a href="#">Find A Contractor</a>
      <span class="divider">|</span>
      <a href="#">Installed Product Service</a>
      <span class="divider">|</span>
      <a href="#">Become A Certified Contractor</a>
      <span class="divider">|</span>
      <a href="#">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        My Favorites (0)
      </a>
      <span class="divider">|</span>
      <a href="tel:1-800-555-0199">1-800-555-0199</a>
    </div>
  </div>

  <div class="main-nav">
    <div class="logo-container">
      <div class="logo-placeholder">
        <div class="logo-icon"></div>
        <span>COMPANY NAME</span>
      </div>
    </div>
    
    <div class="nav-links">
      <a href="#">Windows & Doors</a>
      <a href="#">Inspiration</a>
      <a href="#">Parts & Product Support</a>
      <a href="#">Technical Documents</a>
      <a href="#">For Professionals</a>
    </div>

    <div class="nav-actions">
      <a href="#" class="btn-quote">Request A Quote</a>
      <div class="search-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      </div>
    </div>
  </div>

  <div class="breadcrumbs">
    <a href="#">Home</a> <span>&gt;</span> About
  </div>
</div>
```

### Hero Banner
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** brand-awareness
- **Tags:** large-image, text-overlay
- **Reusability:** medium

```html
<div class="comp-hero-banner">
  <style>
    .comp-hero-banner {
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      width: 100%;
      position: relative;
    }

    .comp-hero-banner .hero-image-wrapper {
      position: relative;
      width: 100%;
      height: 600px;
      overflow: hidden;
    }

    .comp-hero-banner .hero-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 20%;
    }

    .comp-hero-banner .hero-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0) 100%);
      display: flex;
      align-items: center;
      padding: 0 5%;
    }

    .comp-hero-banner .hero-text {
      color: #ffffff;
      max-width: 600px;
    }

    .comp-hero-banner h1 {
      font-size: 48px;
      font-weight: 700;
      line-height: 1.2;
      margin: 0;
      text-shadow: 0 2px 4px rgba(0,0,0,0.3);
    }

    .comp-hero-banner .footnote {
      padding: 12px 5%;
      font-size: 10px;
      color: #686869;
      background-color: #ffffff;
    }

    @media (max-width: 768px) {
      .comp-hero-banner .hero-image-wrapper {
        height: 400px;
      }
      .comp-hero-banner h1 {
        font-size: 32px;
      }
    }
  </style>

  <div class="hero-image-wrapper">
    <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="Worker in a manufacturing facility" class="hero-image">
    <div class="hero-overlay">
      <div class="hero-text">
        <h1>America's most loved brand of windows and doors¹</h1>
      </div>
    </div>
  </div>
  <div class="footnote">
    ¹2022 Company Brand Surveys of U.S. realtors, contractors, builders & homeowners
  </div>
</div>
```

### About Us Text Block
- **Category:** Text Block
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** intro-text, company-mission
- **Reusability:** high

```html
<div class="comp-about-text">
  <style>
    .comp-about-text {
      --text-dark: #000000;
      --text-muted: #686869;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      padding: 60px 5%;
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-about-text h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin-top: 0;
      margin-bottom: 24px;
    }

    .comp-about-text p {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-muted);
      margin: 0;
      max-width: 1000px;
    }

    @media (max-width: 768px) {
      .comp-about-text {
        padding: 40px 5%;
      }
      .comp-about-text h2 {
        font-size: 28px;
      }
    }
  </style>

  <h2>About us</h2>
  <p>We see possibility everywhere, every day and in everything we do. The possibility for our employees to achieve their dreams, for our communities to be stronger and for everyone to have a healthier, happier place to live. Our portfolio of brands — Company Windows & Doors, Renewal by Company and Fenetres MQ — is crafted to serve customers across the new residential, home improvement and light commercial building sector, and our more than 12,000 employees are inspired every day to deliver exceptional experiences that turn possibility into reality.</p>
</div>
```

### Feature Grid (Possibility into Reality)
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, navigation
- **Tags:** image-grid, core-values
- **Reusability:** high

```html
<div class="comp-feature-grid">
  <style>
    .comp-feature-grid {
      --primary: #f26924;
      --text-dark: #000000;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      padding: 0 5% 60px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-feature-grid .section-title {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin-bottom: 40px;
    }

    .comp-feature-grid .grid-container {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 40px;
    }

    .comp-feature-grid .grid-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }

    .comp-feature-grid .image-wrapper {
      width: 100%;
      aspect-ratio: 16/9;
      overflow: hidden;
      margin-bottom: 20px;
    }

    .comp-feature-grid .image-wrapper img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .comp-feature-grid h3 {
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 16px 0;
      color: var(--text-dark);
    }

    .comp-feature-grid .btn-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 24px;
      border: 2px solid var(--primary);
      border-radius: 50px;
      background: transparent;
      color: var(--text-dark);
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
    }

    .comp-feature-grid .btn-pill:hover {
      background: #f9f9f9;
    }

    .comp-feature-grid .btn-pill svg {
      width: 16px;
      height: 16px;
      fill: var(--primary);
    }

    @media (max-width: 768px) {
      .comp-feature-grid .grid-container {
        grid-template-columns: 1fr;
      }
      .comp-feature-grid .section-title {
        font-size: 28px;
      }
    }
  </style>

  <h2 class="section-title">Turning possibility into reality</h2>
  
  <div class="grid-container">
    <!-- Item 1 -->
    <div class="grid-item">
      <div class="image-wrapper">
        <img src="https://images.unsplash.com/photo-1504307651254-35680f356f58?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Worker installing a window">
      </div>
      <h3>Quality</h3>
      <a href="#" class="btn-pill">
        We do what's right
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>

    <!-- Item 2 -->
    <div class="grid-item">
      <div class="image-wrapper">
        <img src="https://images.unsplash.com/photo-1581092335397-9583eb92d232?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Worker inspecting materials">
      </div>
      <h3>Innovation</h3>
      <a href="#" class="btn-pill">
        We imagine what's possible
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>

    <!-- Item 3 -->
    <div class="grid-item">
      <div class="image-wrapper">
        <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Three female employees smiling">
      </div>
      <h3>Company Culture</h3>
      <a href="#" class="btn-pill">
        We're stronger together
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>

    <!-- Item 4 -->
    <div class="grid-item">
      <div class="image-wrapper">
        <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Employees volunteering">
      </div>
      <h3>Community</h3>
      <a href="#" class="btn-pill">
        We support our communities
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Awards Carousel
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** social-proof, credibility
- **Tags:** awards, badges, carousel
- **Reusability:** medium

```html
<div class="comp-awards-carousel">
  <style>
    .comp-awards-carousel {
      --text-dark: #000000;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      padding: 40px 5% 60px;
      max-width: 1200px;
      margin: 0 auto;
      text-align: center;
    }

    .comp-awards-carousel h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin-bottom: 40px;
      text-align: left;
    }

    .comp-awards-carousel .carousel-container {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 20px;
      position: relative;
    }

    .comp-awards-carousel .badges-wrapper {
      display: flex;
      gap: 30px;
      overflow: hidden;
      justify-content: center;
      align-items: center;
      flex-wrap: wrap;
    }

    .comp-awards-carousel .badge-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      max-width: 200px;
    }

    .comp-awards-carousel .badge-item img {
      width: 100%;
      height: auto;
      max-height: 180px;
      object-fit: contain;
    }

    .comp-awards-carousel .badge-caption {
      margin-top: 12px;
      font-size: 12px;
      color: #333;
      line-height: 1.4;
    }

    .comp-awards-carousel .nav-arrow {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid #ccc;
      background: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: #333;
    }

    .comp-awards-carousel .nav-arrow:hover {
      background: #f0f0f0;
    }

    .comp-awards-carousel .pagination {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-top: 30px;
    }

    .comp-awards-carousel .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #ccc;
      cursor: pointer;
    }

    .comp-awards-carousel .dot.active {
      background: #333;
    }

    @media (max-width: 768px) {
      .comp-awards-carousel h2 {
        font-size: 28px;
      }
      .comp-awards-carousel .badges-wrapper {
        gap: 15px;
      }
      .comp-awards-carousel .badge-item {
        max-width: 120px;
      }
      .comp-awards-carousel .nav-arrow {
        display: none; /* Hide arrows on mobile, assume swipe */
      }
    }
  </style>

  <h2>Awards & recognition</h2>
  
  <div class="carousel-container">
    <button class="nav-arrow">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
    </button>
    
    <div class="badges-wrapper">
      <!-- Placeholder badges styled to look like the original -->
      <div class="badge-item" style="opacity: 0.5;">
        <div style="width: 120px; height: 120px; background: #e0e0e0; display: flex; align-items: center; justify-content: center; font-size: 10px; text-align: center; padding: 10px;">Forbes 2023 Best Employers</div>
      </div>
      <div class="badge-item" style="opacity: 0.5;">
        <div style="width: 120px; height: 80px; background: #e0e0e0; display: flex; align-items: center; justify-content: center; font-size: 10px; text-align: center; padding: 10px;">Newsweek Most Trustworthy</div>
      </div>
      
      <div class="badge-item">
        <div style="width: 180px; height: 180px; background: #000; color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; border: 4px solid #005a3c; padding: 10px; text-align: center;">
          <div style="font-family: serif; font-size: 24px; font-weight: bold; margin-bottom: 5px;">Forbes</div>
          <div style="font-size: 10px; text-transform: uppercase;">America's</div>
          <div style="font-size: 16px; font-weight: bold; margin: 5px 0;">BEST EMPLOYERS<br>FOR ENGINEERS</div>
          <div style="font-size: 14px; color: #00a859; font-weight: bold;">2026</div>
        </div>
        <div class="badge-caption">Forbes America's Best Employer for Engineers- 2026</div>
      </div>

      <div class="badge-item" style="opacity: 0.5;">
        <div style="width: 120px; height: 150px; background: #e0e0e0; display: flex; align-items: center; justify-content: center; font-size: 10px; text-align: center; padding: 10px;">Newsweek 2025</div>
      </div>
      <div class="badge-item" style="opacity: 0.5;">
        <div style="width: 120px; height: 120px; background: #e0e0e0; display: flex; align-items: center; justify-content: center; font-size: 10px; text-align: center; padding: 10px;">Forbes 2025</div>
      </div>
    </div>

    <button class="nav-arrow">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
    </button>
  </div>

  <div class="pagination">
    <div class="dot active"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
  </div>
</div>
```

### News & Announcements
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, engagement
- **Tags:** news-cards, blog-preview
- **Reusability:** high

```html
<div class="comp-news-section">
  <style>
    .comp-news-section {
      --text-dark: #000000;
      --text-muted: #686869;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      padding: 40px 5% 80px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-news-section .section-title {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin-bottom: 40px;
    }

    .comp-news-section .news-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
      position: relative;
    }

    .comp-news-section .news-card {
      display: flex;
      flex-direction: column;
    }

    .comp-news-section .card-image {
      width: 100%;
      aspect-ratio: 16/10;
      object-fit: cover;
      margin-bottom: 20px;
    }

    .comp-news-section .card-tag {
      font-size: 10px;
      text-transform: uppercase;
      color: var(--text-muted);
      margin-bottom: 8px;
      letter-spacing: 0.5px;
    }

    .comp-news-section .card-title {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 12px 0;
      line-height: 1.3;
    }

    .comp-news-section .card-excerpt {
      font-size: 14px;
      color: var(--text-muted);
      line-height: 1.5;
      margin: 0 0 20px 0;
      flex-grow: 1;
    }

    .comp-news-section .read-more {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-dark);
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .comp-news-section .read-more:hover {
      text-decoration: underline;
    }

    .comp-news-section .nav-arrow-right {
      position: absolute;
      right: -20px;
      top: 30%;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: #fff;
      border: 1px solid #eee;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      cursor: pointer;
      z-index: 10;
    }

    @media (max-width: 900px) {
      .comp-news-section .news-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .comp-news-section .news-card:nth-child(3) {
        display: none; /* Hide 3rd on tablet for clean grid */
      }
    }

    @media (max-width: 600px) {
      .comp-news-section .news-grid {
        grid-template-columns: 1fr;
      }
      .comp-news-section .news-card:nth-child(3) {
        display: flex;
      }
      .comp-news-section .section-title {
        font-size: 28px;
      }
      .comp-news-section .nav-arrow-right {
        display: none;
      }
    }
  </style>

  <h2 class="section-title">Recent company news and announcements</h2>
  
  <div class="news-grid">
    <!-- Card 1 -->
    <div class="news-card">
      <img src="https://images.unsplash.com/photo-1581092162384-8987c1d64718?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Group of people holding a giant check" class="card-image">
      <h3 class="card-title">Company Corporate Foundation Announces $1.2 Million in spring 2026 grants</h3>
      <p class="card-excerpt">Company's philanthropic foundation donated over $1.2 million dollars in community grants this spring.</p>
      <a href="#" class="read-more">Read more <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
    </div>

    <!-- Card 2 -->
    <div class="news-card">
      <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Group of interns outside building" class="card-image">
      <h3 class="card-title">Fueling the Future: Meet Company's 2026 interns</h3>
      <p class="card-excerpt">Company welcomes its 2026 intern class, investing in future leaders through hands-on experience, mentorship and meaningful work across the enterprise.</p>
      <a href="#" class="read-more">Read more <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
    </div>

    <!-- Card 3 -->
    <div class="news-card">
      <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Headshot of Shawn Brown" class="card-image">
      <div class="card-tag">COMPANY NEWS</div>
      <h3 class="card-title">Company Corporation Names Shawn Brown President of Bright Wood Company</h3>
      <p class="card-excerpt">Company announced the appointment of Shawn Brown as president of Bright Wood Company LLC ("Bright Wood").</p>
      <a href="#" class="read-more">Read more <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
    </div>

    <div class="nav-arrow-right">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
    </div>
  </div>
</div>
```

### Split Content: Our Story
- **Category:** Split Content
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** history, about-us, text-and-image
- **Reusability:** high

```html
<div class="comp-our-story">
  <style>
    .comp-our-story {
      --primary: #f26924;
      --text-dark: #000000;
      --text-muted: #686869;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      padding: 60px 5%;
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }

    .comp-our-story .content-col {
      padding-right: 40px;
    }

    .comp-our-story h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin-top: 0;
      margin-bottom: 24px;
    }

    .comp-our-story p {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-muted);
      margin-bottom: 32px;
    }

    .comp-our-story .btn-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 12px 28px;
      border: 2px solid var(--primary);
      border-radius: 50px;
      background: transparent;
      color: var(--text-dark);
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
    }

    .comp-our-story .btn-pill:hover {
      background: #f9f9f9;
    }

    .comp-our-story .btn-pill svg {
      width: 16px;
      height: 16px;
      fill: var(--primary);
    }

    .comp-our-story .image-col img {
      width: 100%;
      height: auto;
      object-fit: cover;
      filter: grayscale(100%); /* Matches the vintage look in screenshot */
    }

    @media (max-width: 900px) {
      .comp-our-story {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      .comp-our-story .content-col {
        padding-right: 0;
      }
      .comp-our-story h2 {
        font-size: 28px;
      }
    }
  </style>

  <div class="content-col">
    <h2>Our story</h2>
    <p>Since 1903, our drive to make windows and doors that are different and better has been at the heart of our company. It has led us to innovate new products, set higher standards for our entire industry and, ultimately, be the #1 trusted and recommended window and door brand².</p>
    <a href="#" class="btn-pill">
      Learn more about who we are
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </a>
  </div>
  
  <div class="image-col">
    <img src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Vintage photo of workers in a factory">
  </div>
</div>
```

### Split Content: Corporate Responsibility
- **Category:** Split Content
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** csr, values, text-and-image
- **Reusability:** high

```html
<div class="comp-corp-responsibility">
  <style>
    .comp-corp-responsibility {
      --primary: #f26924;
      --text-dark: #000000;
      --text-muted: #686869;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      padding: 60px 5% 100px;
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }

    .comp-corp-responsibility .image-col img {
      width: 100%;
      height: auto;
      object-fit: cover;
    }

    .comp-corp-responsibility .content-col {
      padding-left: 20px;
    }

    .comp-corp-responsibility h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin-top: 0;
      margin-bottom: 24px;
    }

    .comp-corp-responsibility p {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-muted);
      margin-bottom: 32px;
    }

    .comp-corp-responsibility .button-group {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }

    .comp-corp-responsibility .btn-pill-primary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 12px 28px;
      border: 2px solid var(--primary);
      border-radius: 50px;
      background: transparent;
      color: var(--text-dark);
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
    }

    .comp-corp-responsibility .btn-pill-primary:hover {
      background: #f9f9f9;
    }

    .comp-corp-responsibility .btn-pill-primary svg {
      width: 16px;
      height: 16px;
      stroke: var(--primary);
    }

    .comp-corp-responsibility .btn-pill-secondary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 12px 28px;
      border: 2px solid var(--text-dark);
      border-radius: 50px;
      background: transparent;
      color: var(--text-dark);
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
    }

    .comp-corp-responsibility .btn-pill-secondary:hover {
      background: #f9f9f9;
    }

    .comp-corp-responsibility .btn-pill-secondary svg {
      width: 16px;
      height: 16px;
      stroke: var(--text-dark);
    }

    @media (max-width: 900px) {
      .comp-corp-responsibility {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      .comp-corp-responsibility .image-col {
        order: -1; /* Keep image on top for mobile */
      }
      .comp-corp-responsibility .content-col {
        padding-left: 0;
      }
      .comp-corp-responsibility h2 {
        font-size: 28px;
      }
    }
  </style>

  <div class="image-col">
    <img src="https://images.unsplash.com/photo-1504307651254-35680f356f58?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Workers wearing 'The Strongest Foundations Are Built Together' shirts">
  </div>

  <div class="content-col">
    <h2>Corporate Responsibility</h2>
    <p>We understand that our corporate policies have an impact on our people, planet, and communities. That's why we're committed to ethical business practices that reflect our vision to make the world a better place by living up to the promise that everyone benefits from their association with Company.</p>
    
    <div class="button-group">
      <a href="#" class="btn-pill-primary">
        Learn more
        <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
      <a href="#" class="btn-pill-secondary">
        Explore our terms and policies
        <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
  </div>
</div>
```

### CTA Banner: Join Our Team
- **Category:** Call to Action
- **Position:** below fold
- **Conversion Function:** lead-gen, recruitment
- **Tags:** full-width-banner, image-background
- **Reusability:** high

```html
<div class="comp-cta-banner">
  <style>
    .comp-cta-banner {
      --primary: #f26924;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      width: 100%;
      position: relative;
      height: 400px;
      display: flex;
      align-items: center;
      overflow: hidden;
    }

    .comp-cta-banner .bg-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 1;
    }

    .comp-cta-banner .overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0) 100%);
      z-index: 2;
    }

    .comp-cta-banner .content {
      position: relative;
      z-index: 3;
      padding: 0 5%;
      max-width: 1200px;
      width: 100%;
      margin: 0 auto;
      color: #ffffff;
    }

    .comp-cta-banner h2 {
      font-size: 36px;
      font-weight: 700;
      margin: 0 0 16px 0;
    }

    .comp-cta-banner p {
      font-size: 18px;
      margin: 0 0 32px 0;
    }

    .comp-cta-banner .btn-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 12px 28px;
      border: 2px solid #ffffff;
      border-radius: 50px;
      background: #ffffff;
      color: #000000;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
    }

    .comp-cta-banner .btn-pill:hover {
      background: #f0f0f0;
    }

    .comp-cta-banner .btn-pill svg {
      width: 16px;
      height: 16px;
      stroke: var(--primary);
    }

    @media (max-width: 768px) {
      .comp-cta-banner {
        height: 300px;
      }
      .comp-cta-banner h2 {
        font-size: 28px;
      }
      .comp-cta-banner p {
        font-size: 16px;
      }
    }
  </style>

  <img src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="Smiling female employee" class="bg-image">
  <div class="overlay"></div>
  
  <div class="content">
    <h2>Join our team</h2>
    <p>Ready to make a difference? We're excited to meet you.</p>
    <a href="#" class="btn-pill">
      Explore career opportunities
      <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>
  </div>
</div>
```

### Global Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, trust-building
- **Tags:** dark-theme, multi-column, legal-links, social-icons
- **Reusability:** high

```html
<div class="comp-global-footer">
  <style>
    .comp-global-footer {
      --bg-dark: #000000;
      --text-light: #ffffff;
      --text-muted: #c4bfb6;
      --font-sans: 'futura-pt', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 60px 5% 40px;
      font-size: 12px;
    }

    .comp-global-footer .footer-grid {
      display: grid;
      grid-template-columns: 2fr repeat(5, 1fr);
      gap: 40px;
      max-width: 1400px;
      margin: 0 auto;
      margin-bottom: 60px;
    }

    .comp-global-footer .brand-col h3 {
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      margin-bottom: 16px;
      letter-spacing: 0.5px;
    }

    .comp-global-footer .brand-col p {
      color: var(--text-muted);
      margin-bottom: 24px;
      line-height: 1.5;
    }

    .comp-global-footer .social-icons {
      display: flex;
      gap: 12px;
    }

    .comp-global-footer .social-icons a {
      color: var(--text-light);
      display: flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 1px solid var(--text-light);
      text-decoration: none;
    }

    .comp-global-footer .social-icons a:hover {
      background-color: rgba(255,255,255,0.1);
    }

    .comp-global-footer .link-col h4 {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      margin-bottom: 16px;
      letter-spacing: 0.5px;
    }

    .comp-global-footer .link-col ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .comp-global-footer .link-col a {
      color: var(--text-light);
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .comp-global-footer .link-col a:hover {
      text-decoration: underline;
    }

    .comp-global-footer .external-icon {
      width: 10px;
      height: 10px;
    }

    .comp-global-footer .legal-section {
      max-width: 1400px;
      margin: 0 auto;
      border-top: 1px solid #333;
      padding-top: 24px;
      color: var(--text-muted);
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .comp-global-footer .legal-links {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }

    .comp-global-footer .legal-links a {
      color: var(--text-muted);
      text-decoration: underline;
    }

    .comp-global-footer .cookie-pref {
      margin-top: 24px;
    }

    .comp-global-footer .cookie-pref a {
      color: var(--text-light);
      text-decoration: underline;
    }

    @media (max-width: 1024px) {
      .comp-global-footer .footer-grid {
        grid-template-columns: repeat(3, 1fr);
      }
      .comp-global-footer .brand-col {
        grid-column: span 3;
      }
    }

    @media (max-width: 600px) {
      .comp-global-footer .footer-grid {
        grid-template-columns: 1fr;
      }
      .comp-global-footer .brand-col {
        grid-column: span 1;
      }
    }
  </style>

  <div class="footer-grid">
    <div class="brand-col">
      <h3>TRUST YOUR HOME TO COMPANY™</h3>
      <p>©2026 COMPANY CORPORATION. ALL RIGHTS RESERVED.</p>
      <div class="social-icons">
        <a href="#" aria-label="Facebook"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
        <a href="#" aria-label="Twitter"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5

---

## Page: Wide-Light.Png

<!-- RECONSTRUCTION FAILED: HTTP 429: {
  "error": {
    "code": 429,
    "message": "Your prepayment credits are depleted. Please go to AI Studio at https://ai.studio/projects to manage your project and billing. Learn more at https://ai.google.dev/gemini-api/docs/billing#prepay. ",
    "status": "RESOURCE_EXHAUSTED"
  }
}
 -->