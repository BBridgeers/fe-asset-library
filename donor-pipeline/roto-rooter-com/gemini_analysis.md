# Reconstructed assets for roto-rooter-com (21 pages)

## Page: Button-Default-0.Png

### Default Button Component
- **Category:** Direct-Response
- **Position:** reusable (header, hero, service cards, footer)
- **Conversion Function:** lead-gen, direct-response
- **Tags:** button, cta, tap-to-call, primary-action, secondary-action
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-default">
  <style>
    .comp-button-default {
      /* Design Tokens */
      --color-primary: #da291c;
      --color-primary-hover: #bb0000;
      --color-secondary: #2a1768;
      --color-secondary-hover: #221253;
      --color-neutral-100: #212529;
      --color-neutral-200: #ffffff;
      --color-neutral-500: #dee2e6;
      --color-bg-subtle: #eceef6;
      
      --font-sans: 'acumin-pro', system-ui, -apple-system, sans-serif;
      --font-size-base: 18px;
      --font-size-large: 24px;
      --font-weight-bold: 700;
      --font-weight-normal: 400;
      
      --radius-sm: 3px;
      --radius-md: 6px;
      --radius-full: 50px;
      
      --shadow-sm: rgba(0, 0, 0, 0.1) 0px 2px 4px 0px;
      --shadow-hover: rgba(57, 57, 57, 0.2) 0px 3px 6px 0px;
      
      --spacing-x: 30px;
      --spacing-y: 15px;
      
      display: flex;
      flex-wrap: wrap;
      gap: 20px;
      padding: 40px;
      background-color: #ffffff;
      font-family: var(--font-sans);
    }

    /* Base Button Styles */
    .comp-button-default .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-sans);
      font-size: var(--font-size-base);
      font-weight: var(--font-weight-bold);
      line-height: 1.2;
      text-align: center;
      text-decoration: none;
      cursor: pointer;
      border: 2px solid transparent;
      border-radius: var(--radius-md);
      padding: var(--spacing-y) var(--spacing-x);
      transition: all 0.2s ease-in-out;
      box-shadow: var(--shadow-sm);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .comp-button-default .btn:focus-visible {
      outline: 3px solid rgba(42, 23, 104, 0.5);
      outline-offset: 2px;
    }

    .comp-button-default .btn:active {
      transform: translateY(1px);
      box-shadow: none;
    }

    /* Primary Button (Red) */
    .comp-button-default .btn-primary {
      background-color: var(--color-primary);
      color: var(--color-neutral-200);
      border-color: var(--color-primary);
    }

    .comp-button-default .btn-primary:hover {
      background-color: var(--color-primary-hover);
      border-color: var(--color-primary-hover);
      box-shadow: var(--shadow-hover);
    }

    /* Secondary Button (Purple) */
    .comp-button-default .btn-secondary {
      background-color: var(--color-secondary);
      color: var(--color-neutral-200);
      border-color: var(--color-secondary);
    }

    .comp-button-default .btn-secondary:hover {
      background-color: var(--color-secondary-hover);
      border-color: var(--color-secondary-hover);
      box-shadow: var(--shadow-hover);
    }

    /* Default/Subtle Button (Light Gray) */
    .comp-button-default .btn-subtle {
      background-color: var(--color-bg-subtle);
      color: var(--color-secondary);
      border-color: var(--color-neutral-500);
      box-shadow: none;
      font-weight: var(--font-weight-normal);
      text-transform: none;
    }

    .comp-button-default .btn-subtle:hover {
      background-color: var(--color-neutral-500);
      color: var(--color-secondary-hover);
    }

    /* Outline Button */
    .comp-button-default .btn-outline {
      background-color: transparent;
      color: var(--color-secondary);
      border-color: var(--color-secondary);
      box-shadow: none;
    }

    .comp-button-default .btn-outline:hover {
      background-color: var(--color-secondary);
      color: var(--color-neutral-200);
    }

    /* Large Button Modifier */
    .comp-button-default .btn-lg {
      font-size: var(--font-size-large);
      padding: 20px 40px;
      border-radius: var(--radius-md);
    }

    /* Icon Support */
    .comp-button-default .btn svg {
      margin-right: 10px;
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    @media (max-width: 768px) {
      .comp-button-default {
        flex-direction: column;
        padding: 20px;
      }
      .comp-button-default .btn {
        width: 100%;
        padding: 18px 20px;
      }
    }
  </style>

  <!-- Primary CTA -->
  <a href="tel:800-768-6911" class="btn btn-primary btn-lg">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
    </svg>
    Schedule Call 800-768-6911
  </a>

  <!-- Secondary CTA -->
  <button class="btn btn-secondary">
    Find Your Local Plumber
  </button>

  <!-- Outline CTA -->
  <button class="btn btn-outline">
    Explore This Service
  </button>

  <!-- Subtle/Default CTA -->
  <button class="btn btn-subtle">
    Cookies Settings
  </button>

</div>
```

**Design Tokens Used:**
- Colors: `--color-primary: #da291c`, `--color-secondary: #2a1768`, `--color-bg-subtle: #eceef6`
- Spacing: `padding: 15px 30px` (standard), `20px 40px` (large)
- Typography: `font-size: 18px` (standard), `24px` (large), `font-weight: 700`
- Border Radius: `border-radius: 6px`

---

## Page: Button-Default-1.Png

### Search Icon Button
- **Category:** Navigation / Utility
- **Position:** Header (implied)
- **Conversion Function:** Navigation
- **Tags:** search, icon-button, utility, tap-target
- **Reusability:** High

**Reconstructed HTML:**

```html
<div class="comp-search-button">
  <style>
    .comp-search-button {
      /* Design Tokens */
      --color-icon: #2a1768; /* Brand Secondary */
      --color-bg: #ffffff; /* Neutral 300 / bg0 */
      --shadow-btn: rgba(0, 0, 0, 0.1) 0px 2px 4px 0px; /* sh4 */
      --radius-btn: 12px; /* Approximated between md (6px) and xl (16px) for squircle look */
      --size-btn: 56px; /* Generous touch target size based on proportions */
      
      display: inline-block;
      padding: 10px; /* Padding to show the shadow against a background */
      background-color: #eceef6; /* bg1 - to contrast the white button for display purposes */
    }

    .comp-search-button .search-toggle {
      display: flex;
      align-items: center;
      justify-content: center;
      width: var(--size-btn);
      height: var(--size-btn);
      background-color: var(--color-bg);
      border: none;
      border-radius: var(--radius-btn);
      box-shadow: var(--shadow-btn);
      cursor: pointer;
      padding: 0;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      -webkit-appearance: none;
      appearance: none;
    }

    .comp-search-button .search-toggle:hover,
    .comp-search-button .search-toggle:focus {
      outline: none;
      transform: translateY(-1px);
      box-shadow: rgba(44, 33, 124, 0.08) 2px 4px 16px 0px; /* sh5 variant */
    }

    .comp-search-button .search-toggle:active {
      transform: translateY(1px);
      box-shadow: rgba(0, 0, 0, 0.05) 0px 1px 2px 0px;
    }

    .comp-search-button .icon-magnifying-glass {
      width: 28px;
      height: 28px;
      stroke: var(--color-icon);
      stroke-width: 3.5; /* Thick stroke matching the screenshot */
      stroke-linecap: round;
      stroke-linejoin: round;
      fill: none;
    }
  </style>

  <button class="search-toggle" aria-label="Open Search">
    <svg class="icon-magnifying-glass" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <circle cx="10.5" cy="10.5" r="6.5"></circle>
      <line x1="15.5" y1="15.5" x2="21" y2="21"></line>
    </svg>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--color-icon: #2a1768` (Brand Secondary), `--color-bg: #ffffff` (Neutral 300)
- Shadows: `--shadow-btn: rgba(0, 0, 0, 0.1) 0px 2px 4px 0px` (sh4)
- Border Radius: Custom squircle radius adapted from standard tokens.

---

## Page: Button-Default-2.Png

### Location CTA Banner
- **Category:** Call to Action
- **Position:** mid page
- **Conversion Function:** navigation, lead-gen
- **Tags:** location-search, cta-button, icon-text, local-seo
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-location-cta-banner">
  <style>
    .comp-location-cta-banner {
      /* Design Tokens */
      --color-primary: #da291c;
      --color-secondary: #2a1768;
      --color-bg: #ffffff;
      --font-sans-condensed: 'acumin-pro-condensed', 'Arial Narrow', sans-serif;
      --font-size-text: 34px;
      --spacing-gap: 16px;
      
      display: inline-flex;
      align-items: center;
      justify-content: flex-start;
      background-color: var(--color-bg);
      padding: 12px 0;
      cursor: pointer;
      text-decoration: none;
      transition: opacity 0.2s ease;
    }

    .comp-location-cta-banner:hover {
      opacity: 0.9;
    }

    .comp-location-cta-banner__icon {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: var(--spacing-gap);
    }

    .comp-location-cta-banner__icon svg {
      width: 36px;
      height: 44px;
      fill: var(--color-primary);
    }

    .comp-location-cta-banner__text {
      color: var(--color-secondary);
      font-family: var(--font-sans-condensed);
      font-size: var(--font-size-text);
      font-weight: 700;
      text-transform: uppercase;
      line-height: 1;
      letter-spacing: 0.5px;
      margin: 0;
      padding-top: 4px; /* Optical alignment with the icon */
    }

    @media (max-width: 768px) {
      .comp-location-cta-banner {
        --font-size-text: 24px;
        --spacing-gap: 12px;
      }
      .comp-location-cta-banner__icon svg {
        width: 28px;
        height: 34px;
      }
    }
  </style>

  <a href="#" class="comp-location-cta-banner" aria-label="Find your local plumber">
    <div class="comp-location-cta-banner__icon" aria-hidden="true">
      <svg viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
        <!-- Custom path matching the specific map pin style in the screenshot -->
        <path d="M192 0C86 0 0 86 0 192c0 149.4 174.1 306.7 182.9 314.5 5 4.5 13.1 4.5 18.2 0 8.8-7.8 182.9-165.1 182.9-314.5C384 86 298 0 192 0zm0 272c-44.2 0-80-35.8-80-80s35.8-80 80-80 80 35.8 80 80-35.8 80-80 80z"/>
      </svg>
    </div>
    <span class="comp-location-cta-banner__text">FIND YOUR LOCAL PLUMBER</span>
  </a>
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary: #da291c`, `--color-secondary: #2a1768`, `--color-bg: #ffffff`
- Spacing: `16px` gap, `12px` padding
- Typography: `34px` font-size, `700` font-weight, `acumin-pro-condensed` font-family

---

## Page: Button-Default-Md-0.Png

### Schedule Button
- **Category:** Button
- **Position:** header/navigation
- **Conversion Function:** direct-response, lead-gen
- **Tags:** primary-cta, icon-button, tap-to-call
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-schedule-button">
  <style>
    .comp-schedule-button {
      /* Design Tokens */
      --primary: #da291c;
      --text-color: #ffffff;
      --font-sans: 'acumin-pro', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      /* Using a subtle inset shadow to match the slight 3D/beveled edge seen in the original button */
      --shadow-btn: rgba(255, 255, 255, 0.25) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.15) 0px 2px 4px 0px;
      --radius: 8px;
    }

    .comp-schedule-button .btn-schedule {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      background-color: var(--primary);
      color: var(--text-color);
      font-family: var(--font-sans);
      font-size: 24px;
      font-weight: 700;
      text-transform: uppercase;
      text-decoration: none;
      padding: 12px 28px;
      border-radius: var(--radius);
      box-shadow: var(--shadow-btn);
      border: none;
      cursor: pointer;
      transition: background-color 0.2s ease, transform 0.1s ease;
      line-height: 1;
      letter-spacing: 0.5px;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .comp-schedule-button .btn-schedule:hover {
      background-color: #c42419; /* Slightly darker shade for hover state */
    }

    .comp-schedule-button .btn-schedule:active {
      transform: translateY(1px);
      box-shadow: rgba(0, 0, 0, 0.15) 0px 1px 2px 0px;
    }

    .comp-schedule-button .icon-calendar {
      width: 28px;
      height: 28px;
      flex-shrink: 0;
      display: block;
    }
  </style>
  
  <a href="#" class="btn-schedule" aria-label="Schedule Service">
    <svg class="icon-calendar" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Calendar Body Outline -->
      <rect x="3" y="6" width="18" height="15" rx="2" stroke="currentColor" stroke-width="2.5"/>
      <!-- Calendar Top Solid Bar -->
      <path d="M3 8C3 6.89543 3.89543 6 5 6H19C20.1046 6 21 6.89543 21 8V10H3V8Z" fill="currentColor"/>
      <!-- Calendar Binders -->
      <rect x="6" y="3" width="2.5" height="4" rx="1" fill="currentColor"/>
      <rect x="15.5" y="3" width="2.5" height="4" rx="1" fill="currentColor"/>
      <!-- Checkmark -->
      <path d="M8 15L11 18L16 12" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <span>SCHEDULE</span>
  </a>
</div>
```

---

## Page: Button-Default-Md-1.Png

### Call to Action Button
- **Category:** Direct-Response
- **Position:** Any
- **Conversion Function:** lead-gen, direct-response
- **Tags:** tap-to-call, button, primary-cta, dark-theme
- **Reusability:** high

```html
<div class="comp-call-button-md">
  <style>
    .comp-call-button-md {
      --btn-bg: #2a1768;
      --btn-text: #ffffff;
      --btn-border: #1a0e40;
      --btn-radius: 6px;
      --btn-font: 'acumin-pro-condensed', 'Arial Narrow', system-ui, -apple-system, sans-serif;
      display: inline-block;
    }
    
    .comp-call-button-md .call-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--btn-bg);
      color: var(--btn-text);
      text-decoration: none;
      padding: 12px 24px;
      border-radius: var(--btn-radius);
      font-family: var(--btn-font);
      font-weight: 700;
      font-size: 28px;
      font-stretch: condensed;
      line-height: 1;
      letter-spacing: 0.5px;
      border: 1px solid var(--btn-border);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15), 0 2px 4px rgba(0, 0, 0, 0.15);
      transition: background-color 0.2s ease, transform 0.1s ease, box-shadow 0.2s ease;
      cursor: pointer;
    }
    
    .comp-call-button-md .call-btn:hover {
      background-color: #221253;
    }
    
    .comp-call-button-md .call-btn:active {
      transform: translateY(1px);
      box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
    }
    
    .comp-call-button-md .icon {
      margin-right: 10px;
      display: flex;
      align-items: center;
    }
    
    .comp-call-button-md .icon svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
    
    @media (max-width: 768px) {
      .comp-call-button-md .call-btn {
        font-size: 24px;
        padding: 10px 20px;
      }
      .comp-call-button-md .icon svg {
        width: 20px;
        height: 20px;
      }
    }
  </style>
  
  <a href="tel:800-555-0199" class="call-btn">
    <span class="icon">
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
      </svg>
    </span>
    CALL 800-555-0199
  </a>
</div>
```

---

## Page: Button-Outline-0.Png

### Download Button Outline
- **Category:** Call to Action
- **Position:** mid page
- **Conversion Function:** direct-response
- **Tags:** button, outline, download, cta, action
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-download-button-outline">
  <style>
    .comp-download-button-outline {
      /* Design Tokens */
      --color-primary: #da291c;
      --color-secondary: #2a1768;
      --color-bg-1: #eceef6;
      --font-condensed: 'acumin-pro-condensed', 'Arial Narrow', Impact, sans-serif;
      
      /* Component Variables */
      --btn-bg: var(--color-bg-1);
      --btn-text: var(--color-secondary);
      --btn-border: var(--color-secondary);
      --btn-radius: 12px;
      --btn-padding: 10px 24px;
      --btn-font-size: 24px;
      --btn-font-weight: 700;
      --btn-border-width: 2px;
      
      display: inline-block;
    }

    .comp-download-button-outline .btn-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--btn-bg);
      color: var(--btn-text);
      border: var(--btn-border-width) solid var(--btn-border);
      border-radius: var(--btn-radius);
      padding: var(--btn-padding);
      font-family: var(--font-condensed);
      font-size: var(--btn-font-size);
      font-weight: var(--btn-font-weight);
      text-transform: uppercase;
      text-decoration: none;
      cursor: pointer;
      letter-spacing: 0.5px;
      line-height: 1;
      transition: background-color 0.2s ease, color 0.2s ease;
      box-sizing: border-box;
    }

    .comp-download-button-outline .btn-outline:hover,
    .comp-download-button-outline .btn-outline:focus {
      background-color: var(--btn-text);
      color: #ffffff;
      outline: none;
    }

    .comp-download-button-outline .btn-outline:active {
      transform: translateY(1px);
    }
  </style>
  
  <button class="btn-outline" type="button">
    Download
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--color-secondary: #2a1768` (Text & Border), `--color-bg-1: #eceef6` (Background)
- Spacing: `padding: 10px 24px`
- Typography: `--font-condensed: 'acumin-pro-condensed'`, `font-size: 24px`, `font-weight: 700`, `text-transform: uppercase`
- Borders: `border-radius: 12px`, `border-width: 2px`

---

## Page: Button.Png

### Download Button
- **Category:** UI Element
- **Position:** inline
- **Conversion Function:** direct-response
- **Tags:** button, download, micro-copy, action
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-download-button">
  <style>
    .comp-download-button {
      /* Design Tokens */
      --color-bg: #eceef6;
      --color-border: #2a1768;
      --color-text: #2a1768;
      --color-text-artifact: #da291c; /* Replicating the slight reddish subpixel rendering seen in the screenshot */
      --font-family: 'acumin-pro-condensed', system-ui, -apple-system, sans-serif;
      --radius: 4px;
      
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .comp-download-button .btn-download {
      appearance: none;
      background-color: var(--color-bg);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      color: var(--color-text);
      font-family: var(--font-family);
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      padding: 3px 8px;
      cursor: pointer;
      letter-spacing: 0.2px;
      line-height: 1.2;
      /* Subtle text-shadow to match the exact visual artifacting in the provided image */
      text-shadow: 0.3px 0px 0px var(--color-text-artifact), -0.3px 0px 0px var(--color-text-artifact);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
      transition: background-color 0.2s ease, box-shadow 0.2s ease;
    }

    .comp-download-button .btn-download:hover {
      background-color: #dee2e6;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    
    .comp-download-button .btn-download:active {
      background-color: #d4d1e1;
      box-shadow: none;
    }
  </style>
  
  <button class="btn-download" type="button">DOWNLOAD</button>
</div>
```

**Design Tokens Used:**
- Colors: `--color-bg: #eceef6`, `--color-border: #2a1768`, `--color-text: #2a1768`, `--color-text-artifact: #da291c`
- Spacing: `padding: 3px 8px`
- Typography: `font-size: 11px`, `font-weight: 700`, `font-family: acumin-pro-condensed`
- Borders: `border-radius: 4px`, `border: 1px solid`

---

## Page: Desktop-Dark.Png

```html
<div class="comp-app-banner">
  <style>
    .comp-app-banner {
      --bg: #eceef6;
      --text: #212529;
      --border: #dee2e6;
      --primary: #2a1768;
      background-color: var(--bg);
      color: var(--text);
      font-family: system-ui, -apple-system, sans-serif;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 20px;
      font-size: 14px;
      border-bottom: 1px solid var(--border);
    }
    .comp-app-banner .left {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    .comp-app-banner .close-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text);
    }
    .comp-app-banner .logo-icon {
      width: 24px;
      height: 24px;
      background-color: var(--primary);
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 10px;
    }
    .comp-app-banner .text {
      font-weight: 700;
    }
    .comp-app-banner .download-btn {
      border: 1px solid var(--primary);
      background: transparent;
      color: var(--primary);
      padding: 5px 15px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      border-radius: 3px;
      text-transform: uppercase;
    }
    @media (max-width: 768px) {
      .comp-app-banner {
        padding: 10px;
      }
      .comp-app-banner .text {
        font-size: 12px;
      }
    }
  </style>
  <div class="left">
    <button class="close-btn" aria-label="Close">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 

---

## Page: Desktop-Light.Png

### App Download Banner
- **Category:** Promotional Banner
- **Position:** above fold
- **Conversion Function:** direct-response
- **Tags:** app-promo, sticky-top, mobile-responsive
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-app-banner">
  <style>
    .comp-app-banner {
      --bg-color: #eceef6;
      --text-color: #212529;
      --border-color: #dee2e6;
      --btn-border: #2a1768;
      --btn-text: #2a1768;
      
      background-color: var(--bg-color);
      border-bottom: 1px solid var(--border-color);
      padding: 8px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: 'Acumin Pro', system-ui, -apple-system, sans-serif;
      font-size: 14px;
      color: var(--text-color);
    }
    .comp-app-banner .left-content {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    .comp-app-banner .close-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-color);
    }
    .comp-app-banner .logo-icon {
      width: 24px;
      height: 24px;
      background-color: #2a1768;
      color: white;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 10px;
    }
    .comp-app-banner .text {
      font-weight: 500;
    }
    .comp-app-banner .download-btn {
      background: transparent;
      border: 1px solid var(--btn-border);
      color: var(--btn-text);
      padding: 6px 16px;
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      cursor: pointer;
      border-radius: 2px;
      transition: all 0.2s ease;
    }
    .comp-app-banner .download-btn:hover {
      background: var(--btn-border);
      color: white;
    }
    @media (max-width: 768px) {
      .comp-app-banner .text {
        font-size: 12px;
      }
      .comp-app-banner .download-btn {
        padding: 4px 10px;
        font-size: 10px;
      }
    }
  </style>
  <div class="left-content">
    <button class="close-btn" aria-label="Close">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </button>
    <div class="logo-icon">RR</div>
    <span class="text">Get the [Company] App</span>
  </div>
  <button class="download-btn">DOWNLOAD</button>
</div>
```

### Main Header
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** navigation, search, logo, desktop-nav
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-main-header">
  <style>
    .comp-main-header {
      --primary: #da291c;
      --secondary: #2a1768;
      --text-main: #212529;
      --text-light: #767676;
      --border-color: #dee2e6;
      
      background-color: #ffffff;
      font-family: 'Acumin Pro', system-ui, -apple-system, sans-serif;
      border-bottom: 1px solid var(--border-color);
    }
    .comp-main-header .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 20px;
    }
    .comp-main-header .top-bar {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      padding: 10px 0;
      gap: 20px;
      font-size: 12px;
    }
    .comp-main-header .top-links {
      display: flex;
      gap: 15px;
    }
    .comp-main-header .top-links a {
      color: var(--text-main);
      text-decoration: none;
    }
    .comp-main-header .top-links a:hover {
      color: var(--primary);
    }
    .comp-main-header .search-box {
      display: flex;
      align-items: center;
      border: 1px solid var(--border-color);
      border-radius: 2px;
      padding: 4px 8px;
      width: 200px;
    }
    .comp-main-header .search-box input {
      border: none;
      outline: none;
      width: 100%;
      font-size: 12px;
      color: var(--text-main);
    }
    .comp-main-header .search-box input::placeholder {
      color: var(--text-light);
    }
    .comp-main-header .search-box svg {
      color: var(--text-main);
      cursor: pointer;
    }
    .comp-main-header .main-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px 0;
    }
    .comp-main-header .logo {
      display: flex;
      align-items: center;
    }
    .comp-main-header .logo svg {
      height: 40px;
      width: auto;
    }
    .comp-main-header .main-nav {
      display: flex;
      gap: 25px;
    }
    .comp-main-header .main-nav a {
      color: var(--secondary);
      text-decoration: none;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .comp-main-header .main-nav a:hover {
      color: var(--primary);
    }
    .comp-main-header .nav-arrow {
      width: 8px;
      height: 8px;
      fill: currentColor;
    }
    @media (max-width: 1024px) {
      .comp-main-header .main-nav {
        display: none; /* Hide on smaller screens, assume hamburger menu elsewhere */
      }
      .comp-main-header .top-bar {
        display: none;
      }
    }
  </style>
  <div class="container">
    <div class="top-bar">
      <div class="top-links">
        <a href="#">Careers</a>
        <a href="#">Contact Us</a>
        <a href="#">Resources</a>
      </div>
      <div class="search-box">
        <input type="text" placeholder="How can we help you today?">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      </div>
    </div>
    <div class="main-bar">
      <div class="logo">
        <!-- Placeholder for Logo -->
        <svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
          <path d="M10,30 Q30,10 50,30 T90,30" fill="none" stroke="#2a1768" stroke-width="8"/>
          <text x="100" y="35" font-family="Arial" font-weight="bold" font-size="24" fill="#da291c" font-style="italic">COMPANY</text>
          <text x="100" y="50" font-family="Arial" font-size="10" fill="#2a1768">PLUMBING & WATER CLEANUP</text>
        </svg>
      </div>
      <nav class="main-nav">
        <a href="#">LOCATIONS</a>
        <a href="#">PLUMBING <svg class="nav-arrow" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
        <a href="#">DRAINS <svg class="nav-arrow" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
        <a href="#">COMMERCIAL <svg class="nav-arrow" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
        <a href="#">WATER QUALITY <svg class="nav-arrow" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
        <a href="#">WATER DAMAGE <svg class="nav-arrow" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
        <a href="#">COUPONS</a>
      </nav>
    </div>
  </div>
</div>
```

### Action Bar
- **Category:** Action Bar
- **Position:** above fold
- **Conversion Function:** lead-gen
- **Tags:** location, cta, phone, sticky-bar
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-action-bar">
  <style>
    .comp-action-bar {
      --primary: #da291c;
      --secondary: #2a1768;
      --text-main: #212529;
      --border-color: #dee2e6;
      
      background-color: #ffffff;
      border-bottom: 1px solid var(--border-color);
      font-family: 'Acumin Pro', system-ui, -apple-system, sans-serif;
    }
    .comp-action-bar .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .comp-action-bar .location {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--secondary);
      font-weight: 700;
      font-size: 14px;
      text-transform: uppercase;
    }
    .comp-action-bar .location svg {
      color: var(--primary);
    }
    .comp-action-bar .actions {
      display: flex;
      gap: 10px;
    }
    .comp-action-bar .btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      font-weight: 700;
      font-size: 14px;
      color: #ffffff;
      cursor: pointer;
      text-transform: uppercase;
      transition: opacity 0.2s;
    }
    .comp-action-bar .btn:hover {
      opacity: 0.9;
    }
    .comp-action-bar .btn-schedule {
      background-color: var(--primary);
    }
    .comp-action-bar .btn-call {
      background-color: var(--secondary);
    }
    @media (max-width: 768px) {
      .comp-action-bar .container {
        flex-direction: column;
        gap: 15px;
      }
      .comp-action-bar .actions {
        width: 100%;
        justify-content: stretch;
      }
      .comp-action-bar .btn {
        flex: 1;
        justify-content: center;
      }
    }
  </style>
  <div class="container">
    <div class="location">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
      FIND YOUR LOCAL PLUMBER
    </div>
    <div class="actions">
      <button class="btn btn-schedule">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
        SCHEDULE
      </button>
      <button class="btn btn-call">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
        CALL 800-768-6911
      </button>
    </div>
  </div>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen
- **Tags:** zip-search, phone-number, hero-image
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --primary: #da291c;
      --secondary: #2a1768;
      --bg-color: #eceef6;
      --text-main: #212529;
      
      background-color: var(--bg-color);
      font-family: 'Acumin Pro', system-ui, -apple-system, sans-serif;
      overflow: hidden;
    }
    .comp-hero .container {
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      padding: 40px 20px;
      min-height: 500px;
    }
    .comp-hero .image-col {
      flex: 1;
      position: relative;
      display: flex;
      justify-content: center;
      align-items: flex-end;
    }
    .comp-hero .image-col img {
      max-width: 100%;
      height: auto;
      display: block;
    }
    .comp-hero .text-col {
      flex: 1;
      padding-left: 40px;
    }
    .comp-hero h1 {
      color: var(--secondary);
      font-size: 32px;
      font-weight: 500;
      line-height: 1.2;
      margin: 0 0 20px 0;
      text-transform: uppercase;
    }
    .comp-hero .subhead {
      color: var(--primary);
      font-size: 34px;
      font-weight: 700;
      margin: 0 0 10px 0;
    }
    .comp-hero .phone {
      color: var(--secondary);
      font-size: 62px;
      font-weight: 700;
      margin: 0 0 30px 0;
      line-height: 1;
    }
    .comp-hero .form-label {
      color: var(--text-main);
      font-size: 22px;
      font-weight: 700;
      margin: 0 0 10px 0;
      display: block;
    }
    .comp-hero .search-form {
      display: flex;
      max-width: 400px;
      box-shadow: 0 4px 16px rgba(33, 33, 33, 0.15);
    }
    .comp-hero .search-form input {
      flex: 1;
      padding: 15px 20px;
      border: 1px solid #dee2e6;
      border-right: none;
      font-size: 16px;
      outline: none;
    }
    .comp-hero .search-form button {
      background-color: var(--secondary);
      color: white;
      border: none;
      padding: 0 20px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    @media (max-width: 992px) {
      .comp-hero .container {
        flex-direction: column-reverse;
        text-align: center;
        padding-top: 60px;
      }
      .comp-hero .text-col {
        padding-left: 0;
        margin-bottom: 40px;
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .comp-hero h1 { font-size: 28px; }
      .comp-hero .phone { font-size: 48px; }
    }
  </style>
  <div class="container">
    <div class="image-col">
      <!-- Placeholder for Van and Plumber Image -->
      <div style="width: 500px; height: 400px; background: #d4d1e1; border-radius: 10px 10px 0 0; display: flex; align-items: center; justify-content: center; color: #2a1768; font-weight: bold;">[Van & Plumber Image]</div>
    </div>
    <div class="text-col">
      <h1>THE PLUMBING EXPERTS YOU'VE TRUSTED FOR OVER 90 YEARS</h1>
      <div class="subhead">Call Us Now!</div>
      <div class="phone">800-768-6911</div>
      <label class="form-label">Find Your Local Plumber</label>
      <div class="search-form">
        <input type="text" placeholder="Enter ZIP, City or Postal Code">
        <button aria-label="Search">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </button>
      </div>
    </div>
  </div>
</div>
```

### Emergency Banner
- **Category:** Emergency Callout
- **Position:** mid page
- **Conversion Function:** urgency
- **Tags:** cta, banner
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-emergency-banner">
  <style>
    .comp-emergency-banner {
      --primary: #da291c;
      background-color: var(--primary);
      color: #ffffff;
      text-align: center;
      padding: 15px 20px;
      font-family: 'Acumin Pro', system-ui, -apple-system, sans-serif;
      font-size: 18px;
      font-weight: 700;
      text-transform: uppercase;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: background-color 0.2s;
    }
    .comp-emergency-banner:hover {
      background-color: #bb0000;
    }
    @media (max-width: 768px) {
      .comp-emergency-banner {
        font-size: 14px;
        padding: 12px 15px;
      }
    }
  </style>
  FAST, FRIENDLY AND PROFESSIONAL SERVICE. SCHEDULE NOW!
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
</div>
```

### Services Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** service-cards, angled-bg
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="comp-services-grid">
  <style>
    .comp-services-grid {
      --secondary: #2a1768;
      --text-main: #212529;
      --text-light: #767676;
      
      position: relative;
      background-color: #f8f8f8;
      padding: 80px 20px 100px;
      font-family: 'Acumin Pro', system-ui, -apple-system, sans-serif;
    }
    .comp-services-grid .bg-shape {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 85%;
      background-color: var(--secondary);
      clip-path: polygon(0 0, 100% 0, 100% 65%, 0 100%);
      z-index: 0;
    }
    .comp-services-grid .container {
      position: relative;
      z-index: 1;
      max-width: 1280px;
      margin: 0 auto;
    }
    .comp-services-grid h2 {
      color: #ffffff;
      font-size: 40px;
      font-weight: 700;
      margin: 0 0 60px 0;
      text-transform: uppercase;
    }
    .comp-services-grid .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 30px;
    }
    .comp-services-grid .card {
      background: #ffffff;
      padding: 60px 20px 30px;
      text-align: center;
      position: relative;
      box-shadow: 0 8px 16px rgba(33, 33, 33, 0.15);
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-services-grid .icon-wrapper {
      position: absolute;
      top: -40px;
      left: 50%;
      transform: translateX(-50%);
      width: 80px;
      height: 80px;
      background: #ffffff;
      border-radius: 50%;
      border: 2px solid var(--secondary);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-services-grid .card h3 {
      color: var(--text-main);
      font-size: 22px;
      font-weight: 700;
      margin: 0 0 15px 0;
    }
    .comp-services-grid .card p {
      color: var(--text-light);
      font-size: 14px;
      line-height: 1.5;
      margin: 0 0 25px 0;
      flex-grow: 1;
    }
    .comp-services-grid .card a {
      color: var(--secondary);
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .comp-services-grid .card a:hover {
      text-decoration: underline;
    }
    @media (max-width: 1024px) {
      .comp-services-grid .grid { grid-template-columns: repeat(2, 1fr); gap: 60px 30px; }
      .comp-services-grid .bg-shape { height: 90%; clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%); }
    }
    @media (max-width: 600px) {
      .comp-services-grid .grid { grid-template-columns: 1fr; }
      .comp-services-grid h2 { font-size: 32px; text-align: center; }
    }
  </style>
  <div class="bg-shape"></div>
  <div class="container">
    <h2>OUR SERVICES</h2>
    <div class="grid">
      <div class="card">
        <div class="icon-wrapper">
          <!-- Icon Placeholder -->
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2a1768" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
        </div>
        <h3>Water Damage</h3>
        <p>Our teams are equipped with state-of-the-art water extraction and cleanup equipment.</p>
        <a href="#">EXPLORE THIS SERVICE <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg></a>
      </div>
      <div class="card">
        <div class="icon-wrapper">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2a1768" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
        </div>
        <h3>Water Heaters</h3>
        <p>Trust [Company] for repair and replacement of gas, electric and tankless water heaters.</p>
        <a href="#">EXPLORE THIS SERVICE <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg></a>
      </div>
      <div class="card">
        <div class="icon-wrapper">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2a1768" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        </div>
        <h3>Emergency Plumber</h3>
        <p>Our plumbers are ready to go for emergencies</p>
        <a href="#">EMERGENCY PLUMBER <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg></a>
      </div>
      <div class="card">
        <div class="icon-wrapper">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2a1768" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
        </div>
        <h3>Drain Cleaning</h3>
        <p>Powerful drain cleaning to clear clogs and restore flow</p>
        <a href="#">DRAIN CLEANING <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg></a>
      </div>
    </div>
  </div>
</div>
```

### Why Choose Us
- **Category:** Trust-Building
- **Position:** mid page
- **Conversion Function:** credibility
- **Tags:** guarantees, text-content
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="comp-why-choose-us">
  <style>
    .comp-why-choose-us {
      --secondary: #2a1768;
      --text-main: #212529;
      
      background-color: #ffffff;
      padding: 80px 20px;
      font-family: 'Acumin Pro', system-ui, -apple-system, sans-serif;
    }
    .comp-why-choose-us .container {
      max-width: 1280px;
      margin: 0 auto;
    }
    .comp-why-choose-us h2 {
      color: var(--secondary);
      font-size: 40px;
      font-weight: 700;
      margin: 0 0 10px 0;
      text-transform: uppercase;
      max-width: 600px;
      line-height: 1.1;
    }
    .comp-why-choose-us .subhead {
      color: var(--text-main);
      font-size: 16px;
      font-weight: 700;
      margin: 0 0 40px 0;
      text-transform: uppercase;
    }
    .comp-why-choose-us .list {
      display: flex;
      flex-direction: column;
      gap: 30px;
      max-width: 800px;
    }
    .comp-why-choose-us .item h3 {
      color: var(--secondary);
      font-size: 18px;
      font-weight: 700;
      margin: 0 0 10px 0;
      text-transform: uppercase;
      display: inline-block;
      border-bottom: 2px solid var(--secondary);
      padding-bottom: 2px;
    }
    .comp-why-choose-us .item p {
      color: var(--text-main);
      font-size: 16px;
      line-height: 1.5;
      margin: 0;
    }
    .comp-why-choose-us .item a {
      color: var(--secondary);
      text-decoration: none;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    @media (max-width: 768px) {
      .comp-why-choose-us h2 { font-size: 32px; }
    }
  </style>
  <div class="container">
    <h2>LEAVE PLUMBING TO THE PROS</h2>
    <div class="subhead">BECAUSE WITH [COMPANY], YOU GET MORE THAN A GUARANTEE.</div>
    
    <div class="list">
      <div class="item">
        <h3>REPUTATION</h3>
        <p>Highly-trained professionals since 1935. A job done right by the original experts.</p>
      </div>
      <div class="item">
        <h3>TRANSPARENCY</h3>
        <p>Free onsite estimates. No hidden or extra charges for plumbing or drain service on holidays, nights, and weekends.</p>
      </div>
      <div class="item">
        <h3>EFFICIENCY</h3>
        <p>Same-day and emergency service 365 days a year.</p>
      </div>
      <div class="item">
        <h3>QUALITY</h3>
        <p>Full-service plumbing, drain cleaning, and water cleanup – using state-of-the-art diagnostics and equipment.</p>
      </div>
      <div class="item">
        <h3><a href="#">FINANCING <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg></a></h3>
        <p>Get it fixed today and take time to pay. Special financing options available.</p>
      </div>
    </div>
  </div>
</div>
```

### FAQ & Videos Section
- **Category:** Education
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** faq, video-thumbnails
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="comp-faq-videos">
  <style>
    .comp-faq-videos {
      --primary: #da291c;
      --secondary: #2a1768;
      --bg-color: #eceef6;
      --text-main: #212529;
      
      background-color: var(--bg-color);
      padding: 80px 20px;
      font-family: 'Acumin Pro', system-ui, -apple-system, sans-serif;
    }
    .comp-faq-videos .container {
      max-width: 1280px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 60px;
    }
    .comp-faq-videos .left-col h2 {
      color: var(--secondary);
      font-size: 40px;
      font-weight: 700;
      margin: 0 0 20px 0;
      line-height: 1.1;
      text-transform: uppercase;
    }
    .comp-faq-videos .left-col p {
      color: var(--text-main);
      font-size: 18px;
      line-height: 1.5;
      margin: 0 0 30px 0;
    }
    .comp-faq-videos .btn-dark {
      background-color: var(--secondary);
      color: #ffffff;
      border: none;
      padding: 15px 30px;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      border-radius: 4px;
      cursor: pointer;
      display: inline-block;
      text-decoration: none;
    }
    .comp-faq-videos .right-col h3 {
      color: var(--secondary);
      font-size: 22px;
      font-weight: 700;
      margin: 0 0 30px 0;
      text-transform: uppercase;
    }
    .comp-faq-videos .video-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      margin-bottom: 40px;
    }
    .comp-faq-videos .video-card {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }
    .comp-faq-videos .video-thumb {
      background-color: rgba(255,255,255,0.5);
      aspect-ratio: 16/9;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 4px;
      cursor: pointer;
    }
    .comp-faq-videos .video-thumb svg {
      color: #ffffff;
      width: 40px;
      height: 40px;
      opacity: 0.8;
    }
    .comp-faq-videos .video-title {
      color: var(--secondary);
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      line-height: 1.4;
    }
    .comp-faq-videos .btn-red {
      background-color: var(--primary);
      color: #ffffff;
      border: none;
      padding: 15px 30px;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      border-radius: 4px;
      cursor: pointer;
      display: block;
      margin: 0 auto;
    }
    @media (max-width: 992px) {
      .comp-faq-videos .container {
        grid-template-columns: 1fr;
      }
      .comp-faq-videos .video-grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
  <div class="container">
    <div class="left-col">
      <h2>YOU HAVE QUESTIONS,<br>WE HAVE ANSWERS.</h2>
      <p>Read our most frequently asked questions for your plumbing needs, or watch our latest videos</p>
      <a href="#" class="btn-dark">READ OUR FAQS</a>
    </div>
    <div class="right-col">
      <h3>WATCH. LEARN. FIX. DOWNLOAD OUR MOBILE APP!</h3>
      <div class="video-grid">
        <div class="video-card">
          <div class="video-thumb">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </div>
          <div class="video-title">TIPS ON MAINTAINING A SUMP PUMP</div>
        </div>
        <div class="video-card">
          <div class="video-thumb">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </div>
          <div class="video-title">[COMPANY] | WE DO BOTH SEQUEL</div>
        </div>
        <div class="video-card">
          <div class="video-thumb">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </div>
          <div class="video-title">WHAT TO EXPECT WHEN YOU SCHEDULE [COMPANY] SERVICE</div>
        </div>
      </div>
      <button class="btn-red">EXPLORE VIDEOS</button>
    </div>
  </div>
</div>
```

### Reviews Section
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** google-reviews, cards
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-reviews">
  <style>
    .comp-reviews {
      --secondary: #2a1768;
      --text-main: #212529;
      --text-light: #767676;
      
      background-color: #ffffff;
      padding: 80px 20px;
      font-family: 'Acumin Pro', system-ui, -apple-system, sans-serif;
      position: relative;
      overflow: hidden;
    }
    /* Abstract background shapes */
    .comp-reviews::before, .comp-reviews::after {
      content: '';
      position: absolute;
      background-color: #f8f8f8;
      border-radius: 50%;
      z-index: 0;
    }
    .comp-reviews::before {
      width: 800px;
      height: 800px;
      top: -400px;
      left: -200px;
    }
    .comp-reviews::after {
      width: 600px;
      height: 600px;
      bottom: -300px;
      right: -100px;
    }
    .comp-reviews .container {
      max-width: 1280px;
      margin: 0 auto;
      position: relative;
      z-index: 1;
    }
    .comp-reviews .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
      margin-bottom: 30px;
    }
    .comp-reviews .card {
      background: #ffffff;
      padding: 30px;
      box-shadow: 0 8px 16px rgba(33, 33, 33, 0.1);
      border-radius: 4px;
    }
    .comp-reviews .card-header {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 15px;
    }
    .comp-reviews .google-icon {
      width

---

## Page: Full-Page.Png

### Top App Promo Banner
- **Category:** Promotional Banner
- **Position:** above fold
- **Conversion Function:** direct-response
- **Tags:** app-promo, top-bar, mobile-app
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="comp-app-promo">
  <style>
    .comp-app-promo {
      --bg: #eceef6;
      --text: #212529;
      --btn-border: #2a1768;
      --btn-text: #2a1768;
      background-color: var(--bg);
      padding: 8px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 14px;
      border-bottom: 1px solid #dee2e6;
    }
    .comp-app-promo .left-content {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    .comp-app-promo .close-btn {
      background: none;
      border: none;
      cursor: pointer;
      font-size: 16px;
      color: var(--text);
      padding: 0;
      display: flex;
      align-items: center;
    }
    .comp-app-promo .app-icon {
      width: 24px;
      height: 24px;
      background-color: #2a1768;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 10px;
    }
    .comp-app-promo .promo-text {
      color: var(--text);
      font-weight: 500;
    }
    .comp-app-promo .download-btn {
      background: transparent;
      border: 1px solid var(--btn-border);
      color: var(--btn-text);
      padding: 4px 12px;
      border-radius: 3px;
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      cursor: pointer;
      text-decoration: none;
    }
    @media (max-width: 768px) {
      .comp-app-promo .promo-text {
        font-size: 12px;
      }
    }
  </style>
  <div class="left-content">
    <button class="close-btn" aria-label="Close">✕</button>
    <div class="app-icon">RR</div>
    <span class="promo-text">Get the [Company Name] App</span>
  </div>
  <a href="#" class="download-btn">DOWNLOAD</a>
</div>
```

**Design Tokens Used:**
- Colors: `--bg: #eceef6`, `--text: #212529`, `--btn-border: #2a1768`
- Typography: `font-family: system-ui`, `font-size: 14px`, `font-weight: 700`

---

### Main Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** main-nav, search-bar, logo
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-main-header">
  <style>
    .comp-main-header {
      --bg: #ffffff;
      --text-dark: #212529;
      --text-blue: #2a1768;
      --border: #dee2e6;
      background-color: var(--bg);
      font-family: system-ui, -apple-system, sans-serif;
      border-bottom: 1px solid var(--border);
    }
    .comp-main-header .header-container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .comp-main-header .logo {
      display: flex;
      align-items: center;
    }
    .comp-main-header .logo svg {
      height: 50px;
      width: auto;
    }
    .comp-main-header .nav-section {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 15px;
    }
    .comp-main-header .top-links {
      display: flex;
      align-items: center;
      gap: 20px;
      font-size: 12px;
    }
    .comp-main-header .top-links a {
      color: var(--text-dark);
      text-decoration: none;
    }
    .comp-main-header .search-box {
      display: flex;
      align-items: center;
      border: 1px solid var(--border);
      border-radius: 3px;
      padding: 4px 8px;
      width: 250px;
    }
    .comp-main-header .search-box input {
      border: none;
      outline: none;
      width: 100%;
      font-size: 12px;
      color: var(--text-dark);
    }
    .comp-main-header .search-box svg {
      width: 14px;
      height: 14px;
      fill: var(--text-dark);
    }
    .comp-main-header .main-nav {
      display: flex;
      gap: 25px;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
    }
    .comp-main-header .main-nav a {
      color: var(--text-blue);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .comp-main-header .main-nav a:hover {
      color: #da291c;
    }
    @media (max-width: 1024px) {
      .comp-main-header .nav-section {
        display: none; /* Hide on smaller screens for this reconstruction, assume hamburger menu */
      }
    }
  </style>
  <div class="header-container">
    <div class="logo">
      <!-- Placeholder for complex logo -->
      <svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="60" fill="#ffffff"/>
        <text x="10" y="35" font-family="Arial" font-size="24" font-weight="bold" fill="#2a1768">[COMPANY LOGO]</text>
      </svg>
    </div>
    <div class="nav-section">
      <div class="top-links">
        <a href="#">Careers</a>
        <a href="#">Contact Us</a>
        <a href="#">Resources</a>
        <div class="search-box">
          <input type="text" placeholder="How can we help you today?">
          <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        </div>
      </div>
      <div class="main-nav">
        <a href="#">LOCATIONS</a>
        <a href="#">PLUMBING ▾</a>
        <a href="#">DRAINS ▾</a>
        <a href="#">COMMERCIAL ▾</a>
        <a href="#">WATER QUALITY ▾</a>
        <a href="#">WATER DAMAGE ▾</a>
        <a href="#">COUPONS</a>
      </div>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg: #ffffff`, `--text-dark: #212529`, `--text-blue: #2a1768`, `--border: #dee2e6`
- Typography: `font-size: 14px`, `font-weight: 700`

---

### Action Subheader
- **Category:** Action Bar
- **Position:** above fold
- **Conversion Function:** direct-response, location-context
- **Tags:** sticky-bar, tap-to-call, location-pin
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-action-subheader">
  <style>
    .comp-action-subheader {
      --bg: #f8f8f8;
      --text-blue: #2a1768;
      --primary-red: #da291c;
      --border: #dee2e6;
      background-color: var(--bg);
      border-bottom: 1px solid var(--border);
      font-family: system-ui, -apple-system, sans-serif;
    }
    .comp-action-subheader .action-container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 10px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .comp-action-subheader .location-info {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--text-blue);
      font-weight: 700;
      font-size: 14px;
      text-transform: uppercase;
    }
    .comp-action-subheader .location-info svg {
      width: 16px;
      height: 16px;
      fill: var(--primary-red);
    }
    .comp-action-subheader .action-buttons {
      display: flex;
      gap: 10px;
    }
    .comp-action-subheader .btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      border-radius: 3px;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      text-decoration: none;
      color: #ffffff;
      border: none;
      cursor: pointer;
    }
    .comp-action-subheader .btn-schedule {
      background-color: var(--primary-red);
    }
    .comp-action-subheader .btn-call {
      background-color: var(--text-blue);
    }
    .comp-action-subheader .btn svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    @media (max-width: 768px) {
      .comp-action-subheader .action-container {
        flex-direction: column;
        gap: 10px;
      }
      .comp-action-subheader .action-buttons {
        width: 100%;
      }
      .comp-action-subheader .btn {
        flex: 1;
        justify-content: center;
      }
    }
  </style>
  <div class="action-container">
    <div class="location-info">
      <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
      FIND YOUR LOCAL PLUMBER
    </div>
    <div class="action-buttons">
      <a href="#" class="btn btn-schedule">
        <svg viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z"/></svg>
        SCHEDULE
      </a>
      <a href="tel:8007686911" class="btn btn-call">
        <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
        CALL 800-768-6911
      </a>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg: #f8f8f8`, `--text-blue: #2a1768`, `--primary-red: #da291c`
- Typography: `font-size: 14px`, `font-weight: 700`

---

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen, urgency
- **Tags:** hero-image, zip-search, emergency-cta, cookie-banner
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --bg-light: #eceef6;
      --text-blue: #2a1768;
      --text-red: #da291c;
      --text-dark: #212529;
      background: linear-gradient(to right, #ffffff 0%, var(--bg-light) 100%);
      font-family: system-ui, -apple-system, sans-serif;
      position: relative;
      overflow: hidden;
    }
    .comp-hero-section .hero-container {
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      padding: 60px 20px 40px;
      min-height: 500px;
    }
    .comp-hero-section .hero-image {
      flex: 1;
      position: relative;
      display: flex;
      justify-content: center;
      align-items: flex-end;
    }
    .comp-hero-section .hero-image img {
      max-width: 100%;
      height: auto;
      display: block;
    }
    .comp-hero-section .hero-content {
      flex: 1;
      padding-left: 40px;
    }
    .comp-hero-section h1 {
      color: var(--text-blue);
      font-size: 32px;
      font-weight: 700;
      line-height: 1.2;
      margin: 0 0 20px 0;
      text-transform: uppercase;
    }
    .comp-hero-section .call-now {
      color: var(--text-red);
      font-size: 34px;
      font-weight: 700;
      margin: 0 0 10px 0;
    }
    .comp-hero-section .phone-number {
      color: var(--text-blue);
      font-size: 62px;
      font-weight: 700;
      margin: 0 0 30px 0;
      line-height: 1;
    }
    .comp-hero-section .form-label {
      color: var(--text-dark);
      font-size: 22px;
      font-weight: 700;
      margin: 0 0 10px 0;
      display: block;
    }
    .comp-hero-section .zip-form {
      display: flex;
      max-width: 400px;
    }
    .comp-hero-section .zip-form input {
      flex: 1;
      padding: 15px;
      border: 1px solid #2a1768;
      border-right: none;
      font-size: 16px;
      border-radius: 3px 0 0 3px;
      outline: none;
    }
    .comp-hero-section .zip-form button {
      background-color: var(--text-blue);
      color: white;
      border: none;
      padding: 0 20px;
      border-radius: 0 3px 3px 0;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-hero-section .zip-form button svg {
      width: 24px;
      height: 24px;
      fill: white;
    }
    .comp-hero-section .red-banner {
      background-color: var(--text-red);
      color: white;
      text-align: center;
      padding: 15px 20px;
      font-size: 18px;
      font-weight: 700;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }
    
    /* Cookie Banner Styles */
    .comp-hero-section .cookie-banner {
      position: absolute;
      bottom: 80px;
      left: 20px;
      background: white;
      border: 1px solid #dee2e6;
      padding: 15px;
      border-radius: 3px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.1);
      max-width: 300px;
      z-index: 10;
    }
    .comp-hero-section .cookie-banner p {
      font-size: 12px;
      color: var(--text-dark);
      margin: 0 0 10px 0;
      line-height: 1.4;
    }
    .comp-hero-section .cookie-banner button {
      background: none;
      border: 1px solid var(--text-dark);
      padding: 4px 8px;
      font-size: 10px;
      cursor: pointer;
    }
    .comp-hero-section .cookie-banner .close {
      position: absolute;
      top: 10px;
      right: 10px;
      border: none;
      font-size: 14px;
    }

    @media (max-width: 900px) {
      .comp-hero-section .hero-container {
        flex-direction: column;
        text-align: center;
        padding-top: 40px;
      }
      .comp-hero-section .hero-content {
        padding-left: 0;
        margin-top: 40px;
      }
      .comp-hero-section .zip-form {
        margin: 0 auto;
      }
      .comp-hero-section .phone-number {
        font-size: 48px;
      }
    }
  </style>
  
  <div class="hero-container">
    <div class="hero-image">
      <!-- Placeholder for Van and Plumber image -->
      <div style="width: 500px; height: 400px; background: #e0e0e0; display: flex; align-items: center; justify-content: center; color: #666; border-radius: 8px;">
        [Image: Branded Van & Uniformed Plumber]
      </div>
    </div>
    <div class="hero-content">
      <h1>THE PLUMBING EXPERTS YOU'VE TRUSTED FOR OVER 90 YEARS</h1>
      <div class="call-now">Call Us Now!</div>
      <div class="phone-number">800-768-6911</div>
      <label class="form-label">Find Your Local Plumber</label>
      <div class="zip-form">
        <input type="text" placeholder="Enter ZIP, City or Postal Code">
        <button aria-label="Search">
          <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
        </button>
      </div>
    </div>
  </div>
  
  <div class="cookie-banner">
    <button class="close">✕</button>
    <p>We use cookies to enhance your experience.</p>
    <button>Cookies Settings</button>
  </div>

  <div class="red-banner">
    FAST, FRIENDLY AND PROFESSIONAL SERVICE. SCHEDULE NOW! 
    <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-light: #eceef6`, `--text-blue: #2a1768`, `--text-red: #da291c`
- Typography: `font-size: 62px`, `font-weight: 700`

---

### Services Grid Section
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** service-cards, icons, angled-background
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-services-grid">
  <style>
    .comp-services-grid {
      --bg-dark: #2a1768;
      --text-dark: #212529;
      --text-blue: #2a1768;
      background-color: var(--bg-dark);
      padding: 80px 20px 120px;
      font-family: system-ui, -apple-system, sans-serif;
      /* Angled bottom edge */
      clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%);
      position: relative;
    }
    .comp-services-grid .container {
      max-width: 1280px;
      margin: 0 auto;
    }
    .comp-services-grid h2 {
      color: white;
      font-size: 55px;
      font-weight: 500;
      margin: 0 0 60px 0;
      text-transform: uppercase;
    }
    .comp-services-grid .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 30px;
    }
    .comp-services-grid .card {
      background: white;
      border-radius: 3px;
      padding: 60px 20px 30px;
      text-align: center;
      position: relative;
      box-shadow: 0 4px 16px rgba(0,0,0,0.1);
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-services-grid .icon-wrapper {
      width: 80px;
      height: 80px;
      background: white;
      border-radius: 50%;
      border: 2px solid var(--bg-dark);
      position: absolute;
      top: -40px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-services-grid .card h3 {
      color: var(--text-dark);
      font-size: 22px;
      font-weight: 700;
      margin: 0 0 15px 0;
    }
    .comp-services-grid .card p {
      color: var(--text-dark);
      font-size: 14px;
      line-height: 1.5;
      margin: 0 0 20px 0;
      flex-grow: 1;
    }
    .comp-services-grid .card a {
      color: var(--text-blue);
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .comp-services-grid .card a svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    @media (max-width: 1024px) {
      .comp-services-grid .grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 60px 30px;
      }
    }
    @media (max-width: 600px) {
      .comp-services-grid .grid {
        grid-template-columns: 1fr;
      }
      .comp-services-grid h2 {
        font-size: 40px;
      }
    }
  </style>
  <div class="container">
    <h2>OUR SERVICES</h2>
    <div class="grid">
      <!-- Card 1 -->
      <div class="card">
        <div class="icon-wrapper">
          <!-- Placeholder Icon -->
          <svg width="40" height="40" viewBox="0 0 24 24" fill="#2a1768"><path d="M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8z"/></svg>
        </div>
        <h3>Water Damage</h3>
        <p>Our teams are equipped with state-of-the-art water extraction and cleanup equipment.</p>
        <a href="#">EXPLORE THIS SERVICE <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg></a>
      </div>
      <!-- Card 2 -->
      <div class="card">
        <div class="icon-wrapper">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="#2a1768"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm4 6H8v-1c0-1.33 2.67-2 4-2s4 .67 4 2v1z"/></svg>
        </div>
        <h3>Water Heaters</h3>
        <p>Trust [Company Name] for repair and replacement of gas, electric and tankless water heaters.</p>
        <a href="#">EXPLORE THIS SERVICE <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg></a>
      </div>
      <!-- Card 3 -->
      <div class="card">
        <div class="icon-wrapper">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="#2a1768"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/></svg>
        </div>
        <h3>Emergency Plumber</h3>
        <p>Our plumbers are ready to go for emergencies</p>
        <a href="#">EMERGENCY PLUMBER <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg></a>
      </div>
      <!-- Card 4 -->
      <div class="card">
        <div class="icon-wrapper">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="#2a1768"><path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm5 15h-2v-6H9v6H7v-7.81l5-4.5 5 4.5V18z"/></svg>
        </div>
        <h3>Drain Cleaning</h3>
        <p>Powerful drain cleaning to clear clogs and restore flow</p>
        <a href="#">DRAIN CLEANING <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg></a>
      </div>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-dark: #2a1768`, `--text-dark: #212529`, `--text-blue: #2a1768`
- Typography: `font-size: 55px`, `font-weight: 500`

---

### Value Proposition Section
- **Category:** Value Proposition
- **Position:** mid page
- **Conversion Function:** trust-building, credibility
- **Tags:** guarantees, list, text-heavy
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="comp-value-prop">
  <style>
    .comp-value-prop {
      --bg: #ffffff;
      --text-blue: #2a1768;
      --text-dark: #212529;
      --primary-red: #da291c;
      background-color: var(--bg);
      padding: 80px 20px;
      font-family: system-ui, -apple-system, sans-serif;
      /* Negative margin to pull it up under the angled section above */
      margin-top: -50px;
      position: relative;
      z-index: 1;
    }
    .comp-value-prop .container {
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
      gap: 60px;
    }
    .comp-value-prop .left-col {
      flex: 1;
    }
    .comp-value-prop .right-col {
      flex: 1;
    }
    .comp-value-prop h2 {
      color: var(--text-blue);
      font-size: 53px;
      font-weight: 500;
      line-height: 1.1;
      margin: 0 0 20px 0;
      text-transform: uppercase;
    }
    .comp-value-prop .subhead {
      color: var(--text-dark);
      font-size: 17px;
      font-weight: 700;
      text-transform: uppercase;
      margin: 0;
    }
    .comp-value-prop .list-item {
      margin-bottom: 30px;
    }
    .comp-value-prop .list-item h3 {
      color: var(--text-blue);
      font-size: 17px;
      font-weight: 700;
      text-transform: uppercase;
      margin: 0 0 10px 0;
      display: inline-block;
      border-bottom: 2px solid var(--primary-red);
      padding-bottom: 2px;
    }
    .comp-value-prop .list-item p {
      color: var(--text-dark);
      font-size: 16px;
      line-height: 1.5;
      margin: 0;
    }
    .comp-value-prop .list-item a {
      color: var(--text-blue);
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .comp-value-prop .list-item a svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }
    @media (max-width: 900px) {
      .comp-value-prop .container {
        flex-direction: column;
        gap: 40px;
      }
      .comp-value-prop h2 {
        font-size: 40px;
      }
    }
  </style>
  <div class="container">
    <div class="left-col">
      <h2>LEAVE PLUMBING TO THE PROS</h2>
      <p class="subhead">BECAUSE WITH [COMPANY NAME], YOU GET MORE THAN A GUARANTEE.</p>
    </div>
    <div class="right-col">
      <div class="list-item">
        <h3>REPUTATION</h3>
        <p>Highly-trained professionals since 1935. A job done right by the original experts.</p>
      </div>
      <div class="list-item">
        <h3>TRANSPARENCY</h3>
        <p>Free onsite estimates. No hidden or extra charges for plumbing or drain service on holidays, nights, and weekends.</p>
      </div>
      <div class="list-item">
        <h3>EFFICIENCY</h3>
        <p>Same-day and emergency service 365 days a year.</p>
      </div>
      <div class="list-item">
        <h3>QUALITY</h3>
        <p>Full-service plumbing, drain cleaning, and water cleanup – using state-of-the-art diagnostics and equipment.</p>
      </div>
      <div class="list-item">
        <h3><a href="#">FINANCING <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg></a></h3>
        <p>Get it fixed today and take time to pay. Special financing options available.</p>
      </div>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg: #ffffff`, `--text-blue: #2a1768`, `--primary-red: #da291c`
- Typography: `font-size: 53px`, `font-weight: 500`

---

### FAQ Teaser Section
- **Category:** FAQ Callout
- **Position:** mid page
- **Conversion Function:** education, direct-response
- **Tags:** faq, text-block, button
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="comp-faq-teaser">
  <style>
    .comp-faq-teaser {
      --bg: #f8f8f8;
      --text-blue: #2a1768;
      --text-dark: #212529;
      background-color: var(--bg);
      padding: 80px 20px;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .comp-faq-teaser .container {
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
    }
    .comp-faq-teaser .content {
      max-width: 600px;
    }
    .comp-faq-teaser h2 {
      color: var(--text-blue);
      font-size: 53px;
      font-weight: 500;
      line-height: 1.1;
      margin: 0 0 20px 0;
      text-transform: uppercase;
    }
    .comp-faq-teaser p {
      color: var(--text-dark);
      font-size: 24px;
      line-height: 1.4;
      margin: 0 0 30px 0;
    }
    .comp-faq-teaser .btn {
      display: inline-block;
      background-color: var(--text-blue);
      color: white;
      padding: 15px 30px;
      border-radius: 3px;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      text-decoration: none;
    }
    @media (max-width: 768px) {
      .comp-faq-teaser h2 {
        font-size: 40px;
      }
      .comp-faq-teaser p {
        font-size: 18px;
      }
    }
  </style>
  <div class="container">
    <div class="content">
      <h2>YOU HAVE QUESTIONS,<br>WE HAVE ANSWERS.</h2>
      <p>Read our most frequently asked questions for your plumbing needs, or watch our latest videos</p>
      <a href="#" class="btn">READ OUR FAQS</a>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg: #f8f8f8`, `--text-blue: #2a1768`, `--text-dark: #212529`
- Typography: `font-size: 53px`, `font-weight: 500`

---

### Video Gallery Section
- **Category:** Video Section
- **Position:** mid page
- **Conversion Function:** education, engagement
- **Tags:** video-grid, media
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="comp-video-gallery">
  <style>
    .comp-video-gallery {
      --bg: #f8f8f8; /* Matches the section above in the screenshot, looks continuous */
      --text-blue: #2a1768;
      --primary-red: #da291c;
      background-color: var(--bg);
      padding: 40px 20px 80px;
      font-family: system-ui, -apple-system, sans-serif;
      text-align: center;
    }
    .comp-video-gallery .container {
      max-width: 1280px;
      margin: 0 auto;
    }
    .comp-video-gallery h2 {
      color: var(--text-blue);
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 40px 0;
      text-transform: uppercase;
      text-align: left;
    }
    .comp-video-gallery .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
      margin-bottom: 40px;
    }
    .comp-video-gallery .video-card {
      text-align: left;
    }
    .comp-video-gallery .video-placeholder {
      background-color: #eceef6;
      aspect-ratio: 16 / 9;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 15px;
      border-radius: 3px;
      cursor: pointer;
    }
    .comp-video-gallery .video-placeholder svg {
      width: 40px;
      height: 40px;
      fill: white;
      opacity: 0.8;
    }
    .comp-video-gallery .video-title {
      color: var(--text-blue);
      font-size: 16px;
      font-weight: 700;
      text-transform: uppercase;
      margin: 0;
    }
    .comp-video-gallery .btn {
      display: inline-block;
      background-color: var(--primary-red);
      color: white;
      padding: 15px 30px;
      border-radius: 3px;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      text-decoration: none;
    }
    @media (max-width: 900px) {
      .comp-video-gallery .grid {
        grid-template-columns: 1fr;
      }
      .comp-video-gallery h2 {
        text-align: center;
      }
    }
  </style>
  <div class="container">
    <h2>WATCH. LEARN. FIX. DOWNLOAD OUR MOBILE APP!</h2>
    <div class="grid">
      <div class="video-card">
        <div class="video-placeholder">
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </div>
        <p class="video-title">TIPS ON MAINTAINING A SUMP PUMP</p>
      </div>
      <div class="video-card">
        <div class="video-placeholder">
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </div>
        <p class="video-title">[COMPANY NAME] | WE DO BOTH SEQU

---

## Page: Hero.Png

### Global Header
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, direct-response, utility
- **Tags:** sticky-header, tap-to-call, search-bar, utility-nav, app-promo
- **Reusability:** high

```html
<div class="comp-global-header">
  <style>
    .comp-global-header {
      --primary: #da291c;
      --secondary: #2a1768;
      --bg-light: #eceef6;
      --text-dark: #212529;
      --text-light: #ffffff;
      --border-color: #dee2e6;
      --font-main: 'acumin-pro', system-ui, -apple-system, sans-serif;
      --font-condensed: 'acumin-pro-condensed', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-main);
      color: var(--text-dark);
      width: 100%;
      background-color: #ffffff;
    }

    /* --- App Banner --- */
    .comp-global-header .app-banner {
      background-color: var(--bg-light);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px 24px;
      position: relative;
      border-bottom: 1px solid rgba(0,0,0,0.05);
    }
    .comp-global-header .app-banner-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      max-width: 1400px;
    }
    .comp-global-header .app-banner-left {
      display: flex;
      align-items: center;
      gap: 24px;
    }
    .comp-global-header .btn-close {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--text-dark);
      display: flex;
      align-items: center;
      padding: 4px;
    }
    .comp-global-header .app-info {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .comp-global-header .app-icon {
      background-color: var(--secondary);
      color: var(--text-light);
      width: 44px;
      height: 44px;
      border-radius: 8px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-size: 9px;
      font-weight: 900;
      line-height: 1.1;
      letter-spacing: 0.5px;
    }
    .comp-global-header .app-text {
      font-weight: 700;
      color: var(--secondary);
      font-size: 16px;
    }
    .comp-global-header .btn-download {
      border: 1px solid var(--secondary);
      color: var(--secondary);
      background: transparent;
      padding: 8px 20px;
      border-radius: 4px;
      font-weight: 700;
      font-size: 14px;
      text-decoration: none;
      text-transform: uppercase;
      transition: all 0.2s ease;
    }
    .comp-global-header .btn-download:hover {
      background-color: var(--secondary);
      color: var(--text-light);
    }

    /* --- Main Header --- */
    .comp-global-header .main-header {
      padding: 24px 24px 20px;
      border-bottom: 1px solid var(--border-color);
    }
    .comp-global-header .header-container {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
    .comp-global-header .logo-container {
      flex-shrink: 0;
      margin-right: 40px;
    }
    .comp-global-header .logo-img {
      display: block;
      width: 260px;
      height: auto;
      object-fit: contain;
    }
    .comp-global-header .header-right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      flex-grow: 1;
    }
    .comp-global-header .utility-row {
      display: flex;
      align-items: center;
      gap: 24px;
      margin-bottom: 28px;
    }
    .comp-global-header .utility-nav {
      display: flex;
      gap: 20px;
    }
    .comp-global-header .utility-nav a {
      color: var(--secondary);
      text-decoration: none;
      font-size: 14px;
      font-weight: 400;
    }
    .comp-global-header .utility-nav a:hover {
      text-decoration: underline;
    }
    .comp-global-header .search-box {
      display: flex;
      align-items: center;
      border: 1px solid var(--border-color);
      border-radius: 6px;
      padding: 6px 16px;
      width: 300px;
      background-color: #ffffff;
    }
    .comp-global-header .search-box input {
      border: none;
      outline: none;
      flex-grow: 1;
      font-size: 15px;
      padding: 4px 0;
      color: var(--text-dark);
      font-family: var(--font-main);
    }
    .comp-global-header .search-box input::placeholder {
      color: #767676;
    }
    .comp-global-header .search-box button {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--secondary);
      display: flex;
      align-items: center;
      padding: 0;
    }
    .comp-global-header .main-nav {
      display: flex;
      gap: 32px;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .comp-global-header .main-nav a {
      color: var(--secondary);
      text-decoration: none;
      font-weight: 700;
      font-size: 16px;
      text-transform: uppercase;
      font-family: var(--font-condensed);
      letter-spacing: 0.5px;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .comp-global-header .main-nav a:hover {
      color: var(--primary);
    }
    .comp-global-header .nav-arrow {
      font-size: 12px;
    }

    /* --- Action Bar --- */
    .comp-global-header .action-bar {
      background: #ffffff;
      border-bottom: 1px solid var(--border-color);
    }
    .comp-global-header .action-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 16px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .comp-global-header .location-info {
      display: flex;
      align-items: center;
      gap: 12px;
      color: var(--secondary);
      font-weight: 700;
      font-size: 18px;
      text-transform: uppercase;
      font-family: var(--font-condensed);
      letter-spacing: 0.5px;
    }
    .comp-global-header .location-info svg {
      color: var(--primary);
    }
    .comp-global-header .action-buttons {
      display: flex;
      gap: 16px;
    }
    .comp-global-header .btn {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 24px;
      border-radius: 6px;
      font-weight: 700;
      font-size: 16px;
      text-decoration: none;
      text-transform: uppercase;
      color: var(--text-light);
      font-family: var(--font-condensed);
      letter-spacing: 0.5px;
      transition: opacity 0.2s ease;
    }
    .comp-global-header .btn:hover {
      opacity: 0.9;
    }
    .comp-global-header .btn-schedule {
      background-color: var(--primary);
    }
    .comp-global-header .btn-call {
      background-color: var(--secondary);
    }

    /* --- Responsive --- */
    @media (max-width: 1024px) {
      .comp-global-header .header-container {
        flex-direction: column;
        align-items: center;
        gap: 24px;
      }
      .comp-global-header .logo-container {
        margin-right: 0;
      }
      .comp-global-header .header-right {
        align-items: center;
        width: 100%;
      }
      .comp-global-header .utility-row {
        flex-direction: column;
        gap: 16px;
        margin-bottom: 20px;
      }
      .comp-global-header .main-nav {
        flex-wrap: wrap;
        justify-content: center;
        gap: 20px;
      }
      .comp-global-header .action-container {
        flex-direction: column;
        gap: 20px;
        text-align: center;
      }
    }
    @media (max-width: 768px) {
      .comp-global-header .app-banner-inner {
        flex-direction: column;
        gap: 16px;
      }
      .comp-global-header .btn-close {
        position: absolute;
        top: 16px;
        left: 16px;
      }
      .comp-global-header .app-banner-left {
        flex-direction: column;
        text-align: center;
        gap: 12px;
      }
      .comp-global-header .search-box {
        width: 100%;
        max-width: 400px;
      }
      .comp-global-header .action-buttons {
        flex-direction: column;
        width: 100%;
        max-width: 400px;
      }
      .comp-global-header .btn {
        justify-content: center;
        width: 100%;
      }
    }
  </style>

  <!-- App Banner -->
  <div class="app-banner">
    <div class="app-banner-inner">
      <div class="app-banner-left">
        <button class="btn-close" aria-label="Close app banner">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        <div class="app-info">
          <div class="app-icon">
            <span>[APP]</span>
            <span>ICON</span>
          </div>
          <span class="app-text">Get the [Company Name] App</span>
        </div>
      </div>
      <a href="#" class="btn-download">DOWNLOAD</a>
    </div>
  </div>

  <!-- Main Header -->
  <header class="main-header">
    <div class="header-container">
      <div class="logo-container">
        <a href="/">
          <img src="/images/logo-placeholder.png" alt="[Company Name] Plumbing & Water Cleanup" class="logo-img" width="260" height="80">
        </a>
      </div>
      <div class="header-right">
        <div class="utility-row">
          <nav class="utility-nav">
            <a href="#">Careers</a>
            <a href="#">Contact Us</a>
            <a href="#">Resources</a>
          </nav>
          <div class="search-box">
            <input type="text" placeholder="How can we help you today?" aria-label="Search">
            <button type="submit" aria-label="Submit Search">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
          </div>
        </div>
        <nav class="main-nav">
          <a href="#">LOCATIONS</a>
          <a href="#">PLUMBING <span class="nav-arrow">&#9662;</span></a>
          <a href="#">DRAINS <span class="nav-arrow">&#9662;</span></a>
          <a href="#">COMMERCIAL <span class="nav-arrow">&#9662;</span></a>
          <a href="#">WATER QUALITY <span class="nav-arrow">&#9662;</span></a>
          <a href="#">WATER DAMAGE <span class="nav-arrow">&#9662;</span></a>
          <a href="#">COUPONS</a>
        </nav>
      </div>
    </div>
  </header>

  <!-- Action Bar -->
  <div class="action-bar">
    <div class="action-container">
      <div class="location-info">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
        <span>FIND YOUR LOCAL PLUMBER</span>
      </div>
      <div class="action-buttons">
        <a href="#" class="btn btn-schedule">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
            <path d="M9 16l2 2 4-4"></path>
          </svg>
          SCHEDULE
        </a>
        <a href="tel:[Phone]" class="btn btn-call">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
          </svg>
          CALL [Phone]
        </a>
      </div>
    </div>
  </div>
</div>
```

---

## Page: Home

### Privacy Preference Center Modal
- **Category:** Consent Modal
- **Position:** overlay
- **Conversion Function:** compliance, trust-building
- **Tags:** modal, cookie-consent, privacy, overlay, responsive
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-privacy-modal-overlay">
  <style>
    .comp-privacy-modal-overlay {
      --primary: #2a1768;
      --text-dark: #212529;
      --text-light: #767676;
      --bg-white: #ffffff;
      --bg-sidebar: #f8f9fa;
      --border-light: #dee2e6;
      --font-sans: 'acumin-pro', system-ui, -apple-system, sans-serif;
      --font-serif: 'Times New Roman', serif;

      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.6);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 9999;
      font-family: var(--font-sans);
      color: var(--text-dark);
    }

    .comp-privacy-modal {
      background-color: var(--bg-white);
      width: 90%;
      max-width: 850px;
      height: 80vh;
      max-height: 600px;
      display: flex;
      flex-direction: column;
      box-shadow: 0 10px 30px rgba(0,0,0,0.2);
      border-radius: 4px;
      overflow: hidden;
    }

    /* Header */
    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 15px 20px;
      border-bottom: 1px solid var(--border-light);
      background-color: var(--bg-white);
    }

    .header-logo {
      width: 120px;
      display: flex;
      align-items: center;
    }

    .header-logo svg {
      height: 30px;
      width: auto;
    }

    .header-title {
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 0.5px;
      color: var(--text-dark);
      margin: 0;
      text-align: center;
      flex-grow: 1;
    }

    .header-close {
      background: var(--bg-white);
      border: 1px solid var(--border-light);
      font-size: 16px;
      font-weight: bold;
      cursor: pointer;
      padding: 6px 12px;
      color: var(--text-dark);
      border-radius: 2px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s;
    }
    
    .header-close:hover {
      background-color: #f0f0f0;
    }

    /* Body */
    .modal-body {
      display: flex;
      flex-direction: row;
      flex-grow: 1;
      overflow: hidden;
    }

    /* Sidebar */
    .modal-sidebar {
      width: 30%;
      background-color: var(--bg-sidebar);
      border-right: 1px solid var(--border-light);
      overflow-y: auto;
    }

    .sidebar-nav {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .sidebar-nav li {
      border-bottom: 1px solid var(--border-light);
    }

    .sidebar-nav button {
      width: 100%;
      text-align: left;
      padding: 18px 20px;
      background: none;
      border: none;
      font-size: 13px;
      font-family: var(--font-sans);
      color: var(--text-dark);
      cursor: pointer;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      transition: background-color 0.2s;
    }

    .sidebar-nav li.active {
      background-color: var(--bg-white);
      border-left: 4px solid var(--primary);
    }

    .sidebar-nav li.active button {
      font-weight: 700;
      color: var(--primary);
      padding-left: 16px; /* Adjust for border */
    }

    .sidebar-nav li:not(.active):hover button {
      background-color: #e9ecef;
    }

    /* Content Area */
    .modal-content {
      width: 70%;
      padding: 40px;
      overflow-y: auto;
      background-color: var(--bg-white);
    }

    .content-title {
      font-family: var(--font-serif);
      font-size: 26px;
      font-weight: 400;
      margin-top: 0;
      margin-bottom: 20px;
      color: var(--text-dark);
    }

    .content-text {
      font-size: 14px;
      line-height: 1.6;
      color: var(--text-dark);
      margin-bottom: 20px;
    }

    .content-link {
      color: var(--primary);
      text-decoration: none;
      font-size: 13px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      display: inline-block;
      margin-top: 10px;
    }
    
    .content-link:hover {
      text-decoration: underline;
    }

    /* Footer */
    .modal-footer {
      padding: 20px 30px;
      border-top: 1px solid var(--border-light);
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: var(--bg-white);
    }

    .btn-confirm {
      background-color: var(--primary);
      color: var(--bg-white);
      border: none;
      padding: 14px 28px;
      font-size: 13px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      cursor: pointer;
      border-radius: 2px;
      transition: background-color 0.2s;
    }

    .btn-confirm:hover {
      background-color: #1a0e40;
    }

    .powered-by {
      display: flex;
      align-items: center;
      font-size: 11px;
      color: var(--text-light);
    }

    .powered-by svg {
      height: 18px;
      margin-left: 6px;
      fill: currentColor;
    }

    @media (max-width: 768px) {
      .comp-privacy-modal {
        width: 95%;
        height: 90vh;
      }
      
      .header-title {
        font-size: 14px;
      }
      
      .header-logo {
        width: 80px;
      }

      .modal-body {
        flex-direction: column;
      }

      .modal-sidebar {
        width: 100%;
        border-right: none;
        border-bottom: 1px solid var(--border-light);
        max-height: 180px;
      }

      .sidebar-nav li.active {
        border-left: none;
        border-bottom: 3px solid var(--primary);
      }
      
      .sidebar-nav li.active button {
        padding-left: 20px;
      }

      .modal-content {
        width: 100%;
        padding: 20px;
      }

      .modal-footer {
        flex-direction: column;
        gap: 20px;
        align-items: center;
        padding: 20px;
      }
      
      .btn-confirm {
        width: 100%;
      }
    }
  </style>

  <div class="comp-privacy-modal">
    <!-- Header -->
    <div class="modal-header">
      <div class="header-logo">
        <!-- Placeholder for Company Logo -->
        <svg viewBox="0 0 200 50" xmlns="http://www.w3.org/2000/svg">
          <text x="10" y="35" font-family="sans-serif" font-size="24" font-weight="bold" fill="#2a1768">[COMPANY]</text>
        </svg>
      </div>
      <h2 class="header-title">PRIVACY PREFERENCE CENTER</h2>
      <button class="header-close" aria-label="Close modal">X</button>
    </div>

    <!-- Body -->
    <div class="modal-body">
      <!-- Sidebar -->
      <div class="modal-sidebar">
        <ul class="sidebar-nav">
          <li class="active"><button>YOUR PRIVACY</button></li>
          <li><button>STRICTLY NECESSARY COOKIES</button></li>
          <li><button>TARGETING COOKIES</button></li>
        </ul>
      </div>

      <!-- Content Area -->
      <div class="modal-content">
        <h3 class="content-title">YOUR PRIVACY</h3>
        <p class="content-text">
          When you visit any website, it may store or retrieve information on your browser, mostly in the form of cookies. This information might be about you, your preferences, or your device, and is mostly used to make the site work as you expect. The information does not usually identify you directly, but it can give you a more personalized web experience. Because we respect your right to privacy, you can choose not to allow some types of cookies. Click on the different category headings to learn more and change our default settings. Blocking some types of cookies may impact your experience of the site and the services we are able to offer.
        </p>
        <a href="#" class="content-link">MORE INFORMATION</a>
      </div>
    </div>

    <!-- Footer -->
    <div class="modal-footer">
      <button class="btn-confirm">CONFIRM MY CHOICES</button>
      <div class="powered-by">
        Powered by 
        <!-- Placeholder for OneTrust Logo -->
        <svg viewBox="0 0 100 24" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" fill="none" stroke="#767676" stroke-width="2"/>
          <path d="M12 6v12M6 12h12" stroke="#767676" stroke-width="2"/>
          <text x="28" y="17" font-family="sans-serif" font-size="14" font-weight="bold" fill="#767676">OneTrust</text>
        </svg>
      </div>
    </div>
  </div>
</div>
```

---

## Page: Input-Default-0.Png

### [Search Input Bar]
- **Category:** Search Bar
- **Position:** mid page
- **Conversion Function:** navigation, direct-response
- **Tags:** search-input, icon-button, rounded-corners, utility
- **Reusability:** high

```html
<div class="comp-search-input-bar">
  <style>
    .comp-search-input-bar {
      /* Design Tokens */
      --primary-icon-color: #2a1768;
      --text-color: #393939;
      --placeholder-color: #495057;
      --border-color: #dee2e6;
      --bg-color: #ffffff;
      --separator-color: #f8f9fa;
      --font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      
      display: flex;
      align-items: stretch;
      width: 100%;
      max-width: 800px;
      background-color: var(--bg-color);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
      overflow: hidden;
      box-sizing: border-box;
    }

    .comp-search-input-bar input {
      flex-grow: 1;
      border: none;
      padding: 18px 24px;
      font-family: var(--font-family);
      font-size: 22px;
      color: var(--text-color);
      background: transparent;
      outline: none;
      min-width: 0; /* Ensures input doesn't break flex layout on small screens */
    }

    .comp-search-input-bar input::placeholder {
      color: var(--placeholder-color);
      opacity: 1;
    }

    .comp-search-input-bar .search-submit {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 24px;
      background: transparent;
      border: none;
      border-left: 1px solid var(--separator-color);
      cursor: pointer;
      transition: background-color 0.2s ease;
    }
    
    .comp-search-input-bar .search-submit:hover {
      background-color: #f8f9fa;
    }

    .comp-search-input-bar .search-submit svg {
      width: 28px;
      height: 28px;
      fill: none;
      stroke: var(--primary-icon-color);
      stroke-width: 2.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    /* Responsive Adjustments */
    @media (max-width: 768px) {
      .comp-search-input-bar {
        border-radius: 8px;
      }
      .comp-search-input-bar input {
        font-size: 18px;
        padding: 14px 16px;
      }
      .comp-search-input-bar .search-submit {
        padding: 0 16px;
      }
      .comp-search-input-bar .search-submit svg {
        width: 24px;
        height: 24px;
      }
    }
  </style>
  
  <input type="text" placeholder="How can we help you today?" aria-label="Search query" />
  <button class="search-submit" aria-label="Submit search">
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  </button>
</div>
```

---

## Page: Input-Default-1.Png

### Location Search Input
- **Category:** Service Area Hub
- **Position:** above fold
- **Conversion Function:** lead-gen, direct-response
- **Tags:** location-search, input-group, local-seo, tap-to-search
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-location-search">
  <style>
    .comp-location-search {
      /* Design Tokens */
      --color-primary: #da291c;
      --color-secondary: #2a1768;
      --color-secondary-hover: #221253;
      --color-white: #ffffff;
      --color-text-main: #212529;
      --color-text-placeholder: #6c757d;
      --font-sans: 'acumin-pro', system-ui, -apple-system, sans-serif;
      --radius-sm: 3px;
      --input-height: 65px; /* Matches the robust, touch-friendly height */
      
      display: block;
      width: 100%;
      max-width: 700px; /* Flexible max width for hero or content areas */
      font-family: var(--font-sans);
    }

    .comp-location-search .search-form {
      display: flex;
      width: 100%;
      height: var(--input-height);
      box-shadow: rgba(0, 0, 0, 0.1) 0px 2px 4px 0px; /* Subtle shadow from tokens */
      border-radius: var(--radius-sm);
    }

    .comp-location-search .search-input {
      flex-grow: 1;
      height: 100%;
      padding: 0 24px;
      font-size: 22px; /* Large, readable text */
      color: var(--color-text-main);
      background-color: var(--color-white);
      border: 2px solid var(--color-secondary);
      border-right: none; /* Flush connection with the button */
      border-radius: var(--radius-sm) 0 0 var(--radius-sm);
      outline: none;
      font-family: inherit;
      transition: box-shadow 0.2s ease;
      -webkit-appearance: none;
    }

    .comp-location-search .search-input::placeholder {
      color: var(--color-text-placeholder);
      opacity: 1;
    }

    .comp-location-search .search-input:focus {
      box-shadow: inset 0 0 0 1px var(--color-secondary);
    }

    .comp-location-search .search-button {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 80px; /* Wide enough for an easy tap target */
      height: 100%;
      background-color: var(--color-secondary);
      color: var(--color-white);
      border: 2px solid var(--color-secondary);
      border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
      cursor: pointer;
      transition: background-color 0.2s ease, border-color 0.2s ease;
      padding: 0;
    }

    .comp-location-search .search-button:hover,
    .comp-location-search .search-button:focus {
      background-color: var(--color-secondary-hover);
      border-color: var(--color-secondary-hover);
      outline: none;
    }

    .comp-location-search .search-button svg {
      width: 32px;
      height: 32px;
      stroke-width: 3px;
    }

    /* Mobile Adjustments */
    @media (max-width: 768px) {
      .comp-location-search {
        --input-height: 55px;
      }
      .comp-location-search .search-input {
        font-size: 18px;
        padding: 0 16px;
      }
      .comp-location-search .search-button {
        width: 60px;
      }
      .comp-location-search .search-button svg {
        width: 24px;
        height: 24px;
      }
    }
  </style>

  <form class="search-form" action="#" method="GET" role="search">
    <input 
      type="text" 
      class="search-input" 
      placeholder="Enter ZIP, City or Postal Code" 
      aria-label="Enter ZIP, City or Postal Code"
      required
    >
    <button type="submit" class="search-button" aria-label="Search for local plumber">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="9 18 15 12 9 6"></polyline>
      </svg>
    </button>
  </form>
</div>
```

**Design Tokens Used:**
- Colors: `--secondary: #2a1768`, `--white: #ffffff`, `--text-placeholder: #6c757d`
- Spacing: `padding: 0 24px`
- Typography: `font-size: 22px`, `font-family: acumin-pro`
- Borders: `border: 2px solid #2a1768`, `border-radius: 3px`

---

## Page: Mobile-Dark.Png

### App Download Banner
- **Category:** Top Banner
- **Position:** above fold
- **Conversion Function:** direct-response
- **Tags:** mobile-responsive, app-promo, sticky-top
- **Reusability:** high

```html
<div class="comp-app-banner">
  <style>
    .comp-app-banner {
      --bg: #eceef6;
      --text-dark: #212529;
      --secondary: #2a1768;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      padding: 10px 15px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid #dee2e6;
    }
    .comp-app-banner .left-content {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .comp-app-banner .close-btn {
      background: none;
      border: none;
      font-size: 18px;
      color: var(--text-dark);
      cursor: pointer;
      padding: 0;
      line-height: 1;
    }
    .comp-app-banner .app-icon {
      width: 36px;
      height: 36px;
      background-color: var(--secondary);
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 10px;
      font-weight: bold;
      text-align: center;
      line-height: 1.1;
    }
    .comp-app-banner .app-text {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-dark);
      max-width: 120px;
      line-height: 1.2;
    }
    .comp-app-banner .download-btn {
      background: transparent;
      border: 1px solid var(--secondary);
      color: var(--secondary);
      padding: 6px 12px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      cursor: pointer;
    }
  </style>
  <div class="left-content">
    <button class="close-btn" aria-label="Close">✕</button>
    <div class="app-icon">[Logo]</div>
    <div class="app-text">Get the [Company Name] App</div>
  </div>
  <button class="download-btn">DOWNLOAD</button>
</div>
```

### Main Header
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** mobile-responsive, logo, hamburger-menu
- **Reusability:** high

```html
<div class="comp-header">
  <style>
    .comp-header {
      --bg: #ffffff;
      --secondary: #2a1768;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      padding: 15px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid #dee2e6;
    }
    .comp-header .logo {
      display: flex;
      align-items: center;
    }
    .comp-header .logo img {
      height: 40px;
      width: auto;
    }
    .comp-header .actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-header .icon-btn {
      background: none;
      border: none;
      padding: 0;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-header .icon-btn svg {
      width: 24px;
      height: 24px;
      fill: var(--secondary);
    }
  </style>
  <div class="logo">
    <!-- Placeholder for actual logo -->
    <svg width="150" height="40" viewBox="0 0 150 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="150" height="40" fill="#2a1768"/>
      <text x="75" y="25" fill="white" font-size="16" font-weight="bold" text-anchor="middle">[Company Logo]</text>
    </svg>
  </div>
  <div class="actions">
    <button class="icon-btn" aria-label="Search">
      <svg viewBox="0 0 24 24">
        <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
      </svg>
    </button>
    <button class="icon-btn" aria-label="Menu">
      <svg viewBox="0 0 24 24">
        <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
      </svg>
    </button>
  </div>
</div>
```

### Action Bar (Location & Contact)
- **Category:** Sticky Mobile Bar
- **Position:** above fold
- **Conversion Function:** lead-gen
- **Tags:** tap-to-call, online-booking, location-aware
- **Reusability:** high

```html
<div class="comp-action-bar">
  <style>
    .comp-action-bar {
      --primary: #da291c;
      --secondary: #2a1768;
      --bg: #ffffff;
      --text-dark: #2a1768;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      padding: 10px 15px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 2px solid #eceef6;
      gap: 10px;
    }
    .comp-action-bar .location {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      font-weight: 700;
      color: var(--text-dark);
      text-transform: uppercase;
      flex-grow: 1;
    }
    .comp-action-bar .location svg {
      width: 16px;
      height: 16px;
      fill: var(--primary);
    }
    .comp-action-bar .btn-group {
      display: flex;
      gap: 8px;
    }
    .comp-action-bar .btn {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 12px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 700;
      color: #ffffff;
      text-transform: uppercase;
      border: none;
      cursor: pointer;
    }
    .comp-action-bar .btn svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }
    .comp-action-bar .btn-schedule {
      background-color: var(--primary);
    }
    .comp-action-bar .btn-call {
      background-color: var(--secondary);
    }
  </style>
  <div class="location">
    <svg viewBox="0 0 24 24">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
    </svg>
    LOCATION
  </div>
  <div class="btn-group">
    <button class="btn btn-schedule">
      <svg viewBox="0 0 24 24">
        <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/>
      </svg>
      SCHEDULE
    </button>
    <button class="btn btn-call">
      <svg viewBox="0 0 24 24">
        <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
      </svg>
      CALL
    </button>
  </div>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen
- **Tags:** hero-image, click-to-call, zip-search
- **Reusability:** medium

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --primary: #da291c;
      --secondary: #2a1768;
      --bg-light: #eceef6;
      font-family: system-ui, -apple-system, sans-serif;
      position: relative;
      background: linear-gradient(to right, #e6e9f0 0%, #eef1f5 100%);
      padding: 30px 20px 60px 20px;
      overflow: hidden;
    }
    .comp-hero::before {
      content: '';
      position: absolute;
      top: 0;
      left: -20%;
      width: 70%;
      height: 100%;
      background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="300"><rect width="200" height="300" fill="%23d0d5e0"/><text x="100" y="150" fill="%23fff" font-size="20" text-anchor="middle">Plumber Image</text></svg>');
      background-size: cover;
      background-position: center;
      z-index: 0;
      opacity: 0.8;
    }
    .comp-hero .content-wrapper {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
    }
    .comp-hero .headline {
      font-size: 28px;
      font-weight: 700;
      color: var(--secondary);
      line-height: 1.1;
      text-transform: uppercase;
      text-align: right;
      max-width: 70%;
      margin-bottom: 20px;
    }
    .comp-hero .cta-card {
      background-color: #ffffff;
      padding: 25px 20px;
      border-radius: 4px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.12);
      width: 100%;
      max-width: 400px;
      margin-top: 20px;
    }
    .comp-hero .cta-title {
      color: var(--primary);
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 5px 0;
    }
    .comp-hero .cta-phone {
      color: var(--secondary);
      font-size: 36px;
      font-weight: 700;
      margin: 0 0 20px 0;
      line-height: 1;
    }
    .comp-hero .cta-subtitle {
      color: var(--text-dark);
      font-size: 16px;
      font-weight: 700;
      margin: 0 0 10px 0;
    }
    .comp-hero .search-form {
      display: flex;
      width: 100%;
    }
    .comp-hero .search-input {
      flex-grow: 1;
      padding: 12px 15px;
      border: 1px solid #2a1768;
      border-right: none;
      border-radius: 4px 0 0 4px;
      font-size: 16px;
      color: #393939;
    }
    .comp-hero .search-input::placeholder {
      color: #767676;
    }
    .comp-hero .search-btn {
      background-color: var(--secondary);
      border: 1px solid var(--secondary);
      color: #ffffff;
      padding: 0 20px;
      border-radius: 0 4px 4px 0;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-hero .search-btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
  </style>
  <div class="content-wrapper">
    <h1 class="headline">THE PLUMBING EXPERTS YOU'VE TRUSTED FOR OVER 90 YEARS</h1>
    <div class="cta-card">
      <h2 class="cta-title">Call Us Now!</h2>
      <p class="cta-phone">[Phone]</p>
      <h3 class="cta-subtitle">Find Your Local Plumber</h3>
      <form class="search-form" onsubmit="event.preventDefault();">
        <input type="text" class="search-input" placeholder="Enter ZIP, City or Postal Code" aria-label="Location Search">
        <button type="submit" class="search-btn" aria-label="Search">
          <svg viewBox="0 0 24 24">
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
          </svg>
        </button>
      </form>
    </div>
  </div>
</div>
```

### Cookie Consent Banner
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** compliance
- **Tags:** cookie-banner
- **Reusability:** high

```html
<div class="comp-cookie-banner">
  <style>
    .comp-cookie-banner {
      --bg: #f8f8f8;
      --text: #393939;
      --link: #2a1768;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      padding: 12px 20px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      font-size: 10px;
      color: var(--text);
      border-bottom: 1px solid #dee2e6;
    }
    .comp-cookie-banner .content {
      padding-right: 20px;
    }
    .comp-cookie-banner a {
      color: var(--link);
      text-decoration: underline;
      display: block;
      margin-top: 4px;
    }
    .comp-cookie-banner .close-btn {
      background: none;
      border: none;
      font-size: 16px;
      color: var(--text);
      cursor: pointer;
      padding: 0;
      line-height: 1;
    }
  </style>
  <div class="content">
    We use cookies to enhance your experience.
    <a href="#">Cookies Settings</a>
  </div>
  <button class="close-btn" aria-label="Close">✕</button>
</div>
```

### Services Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** service-card, dark-theme
- **Reusability:** high

```html
<div class="comp-services">
  <style>
    .comp-services {
      --secondary: #2a1768;
      --text-dark: #212529;
      --bg-light: #eceef6;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--secondary);
      padding: 60px 20px 80px 20px;
      clip-path: polygon(0 3%, 100% 0, 100% 97%, 0 100%);
      margin-top: -20px; /* Overlap previous section slightly */
    }
    .comp-services .section-title {
      color: #ffffff;
      font-size: 34px;
      font-weight: 700;
      text-transform: uppercase;
      margin: 0 0 30px 0;
    }
    .comp-services .service-card {
      background-color: #ffffff;
      border-radius: 4px;
      padding: 25px 20px;
      margin-bottom: 20px;
      display: flex;
      flex-direction: column;
      box-shadow: 0 4px 16px rgba(0,0,0,0.1);
      position: relative;
    }
    .comp-services .card-content {
      display: flex;
      gap: 20px;
      align-items: flex-start;
    }
    .comp-services .icon-placeholder {
      width: 70px;
      height: 70px;
      border: 3px solid var(--secondary);
      border-radius: 50%;
      flex-shrink: 0;
    }
    .comp-services .text-content {
      flex-grow: 1;
    }
    .comp-services .card-title {
      color: var(--text-dark);
      font-size: 20px;
      font-weight: 700;
      margin: 0 0 10px 0;
    }
    .comp-services .card-desc {
      color: #393939;
      font-size: 14px;
      line-height: 1.5;
      margin: 0 0 20px 0;
    }
    .comp-services .card-link {
      display: flex;
      align-items: center;
      color: var(--secondary);
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      text-transform: uppercase;
      align-self: flex-end;
      margin-top: auto;
    }
    .comp-services .card-link svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
      margin-left: 5px;
    }
  </style>
  <h2 class="section-title">OUR SERVICES</h2>
  
  <div class="service-card">
    <div class="card-content">
      <div class="icon-placeholder"></div>
      <div class="text-content">
        <h3 class="card-title">Water Damage</h3>
        <p class="card-desc">Our teams are equipped with state-of-the-art water extraction and cleanup equipment.</p>
      </div>
    </div>
    <a href="#" class="card-link">EXPLORE THIS SERVICE <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg></a>
  </div>

  <div class="service-card">
    <div class="card-content">
      <div class="icon-placeholder"></div>
      <div class="text-content">
        <h3 class="card-title">Water Heaters</h3>
        <p class="card-desc">Trust [Company Name] for repair and replacement of gas, electric and tankless water heaters.</p>
      </div>
    </div>
    <a href="#" class="card-link">EXPLORE THIS SERVICE <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg></a>
  </div>

  <div class="service-card">
    <div class="card-content">
      <div class="icon-placeholder"></div>
      <div class="text-content">
        <h3 class="card-title">Emergency Plumber</h3>
        <p class="card-desc">Our plumbers are ready to go for emergencies</p>
      </div>
    </div>
    <a href="#" class="card-link">EMERGENCY PLUMBER <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg></a>
  </div>

  <div class="service-card">
    <div class="card-content">
      <div class="icon-placeholder"></div>
      <div class="text-content">
        <h3 class="card-title">Drain Cleaning</h3>
        <p class="card-desc">Powerful drain cleaning to clear clogs and restore flow</p>
      </div>
    </div>
    <a href="#" class="card-link">DRAIN CLEANING <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg></a>
  </div>
</div>
```

### Value Proposition
- **Category:** Trust-First Homepage
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** value-prop, list
- **Reusability:** medium

```html
<div class="comp-value-prop">
  <style>
    .comp-value-prop {
      --primary: #da291c;
      --secondary: #2a1768;
      --text-dark: #212529;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: #ffffff;
      padding: 40px 20px;
    }
    .comp-value-prop .main-heading {
      color: var(--secondary);
      font-size: 32px;
      font-weight: 700;
      line-height: 1.1;
      text-transform: uppercase;
      margin: 0 0 15px 0;
    }
    .comp-value-prop .sub-heading {
      color: var(--text-dark);
      font-size: 16px;
      font-weight: 700;
      text-transform: uppercase;
      margin: 0 0 40px 0;
      line-height: 1.4;
    }
    .comp-value-prop .feature-item {
      margin-bottom: 30px;
    }
    .comp-value-prop .feature-title {
      color: var(--secondary);
      font-size: 18px;
      font-weight: 700;
      text-transform: uppercase;
      margin: 0 0 10px 0;
      display: inline-block;
      border-bottom: 3px solid var(--primary);
      padding-bottom: 2px;
    }
    .comp-value-prop .feature-desc {
      color: var(--text-dark);
      font-size: 15px;
      line-height: 1.5;
      margin: 0;
    }
    .comp-value-prop .feature-link {
      display: inline-flex;
      align-items: center;
      color: var(--text-dark);
      font-size: 15px;
      line-height: 1.5;
      margin: 0;
      text-decoration: none;
    }
    .comp-value-prop .feature-link svg {
      width: 16px;
      height: 16px;
      fill: var(--secondary);
      margin-left: 5px;
    }
  </style>
  
  <h2 class="main-heading">LEAVE PLUMBING TO THE PROS</h2>
  <p class="sub-heading">BECAUSE WITH [Company Name], YOU GET MORE THAN A GUARANTEE.</p>

  <div class="feature-item">
    <h3 class="feature-title">REPUTATION</h3>
    <p class="feature-desc">Highly-trained professionals since 1935. A job done right by the original experts.</p>
  </div>

  <div class="feature-item">
    <h3 class="feature-title">TRANSPARENCY</h3>
    <p class="feature-desc">Free onsite estimates. No hidden or extra charges for plumbing or drain service on holidays, nights, and weekends.</p>
  </div>

  <div class="feature-item">
    <h3 class="feature-title">EFFICIENCY</h3>
    <p class="feature-desc">Same-day and emergency service 365 days a year.</p>
  </div>

  <div class="feature-item">
    <h3 class="feature-title">QUALITY</h3>
    <p class="feature-desc">Full-service plumbing, drain cleaning, and water cleanup – using state-of-the-art diagnostics and equipment.</p>
  </div>

  <div class="feature-item">
    <h3 class="feature-title">FINANCING</h3>
    <br>
    <a href="#" class="feature-link">
      Get it fixed today and take time to pay. Special financing options available.
      <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
    </a>
  </div>
</div>
```

### FAQ Callout
- **Category:** FAQ Accordion
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** faq, cta
- **Reusability:** high

```html
<div class="comp-faq">
  <style>
    .comp-faq {
      --secondary: #2a1768;
      --bg: #eceef6;
      --text-dark: #212529;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      padding: 50px 20px;
      text-align: left;
    }
    .comp-faq .heading {
      color: var(--secondary);
      font-size: 36px;
      font-weight: 700;
      line-height: 1.1;
      text-transform: uppercase;
      margin: 0 0 20px 0;
    }
    .comp-faq .desc {
      color: var(--text-dark);
      font-size: 18px;
      line-height: 1.5;
      margin: 0 0 30px 0;
    }
    .comp-faq .btn {
      display: inline-block;
      background-color: var(--secondary);
      color: #ffffff;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      text-decoration: none;
      padding: 15px 30px;
      border-radius: 4px;
      text-align: center;
    }
  </style>
  <h2 class="heading">YOU HAVE QUESTIONS, WE HAVE ANSWERS.</h2>
  <p class="desc">Read our most frequently asked questions for your plumbing needs, or watch our latest videos</p>
  <a href="#" class="btn">READ OUR FAQS</a>
</div>
```

### Video Section
- **Category:** Education
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** video-embed
- **Reusability:** medium

```html
<div class="comp-video-section">
  <style>
    .comp-video-section {
      --primary: #da291c;
      --secondary: #2a1768;
      --bg: #f8f8f8;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      padding: 50px 20px;
      text-align: center;
    }
    .comp-video-section .heading {
      color: var(--secondary);
      font-size: 20px;
      font-weight: 700;
      text-transform: uppercase;
      margin: 0 0 30px 0;
      text-align: left;
      line-height: 1.3;
    }
    .comp-video-section .video-container {
      position: relative;
      width: 100%;
      padding-bottom: 56.25%; /* 16:9 Aspect Ratio */
      background-color: #e0e0e0;
      margin-bottom: 20px;
      border-radius: 4px;
      overflow: hidden;
    }
    .comp-video-section .play-icon {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 40px;
      height: 40px;
      background-color: rgba(255,255,255,0.8);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-video-section .play-icon svg {
      width: 20px;
      height: 20px;
      fill: var(--primary);
      margin-left: 4px;
    }
    .comp-video-section .video-title {
      color: var(--secondary);
      font-size: 16px;
      font-weight: 700;
      text-transform: uppercase;
      margin: 0 0 30px 0;
      text-align: left;
    }
    .comp-video-section .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      text-decoration: none;
      padding: 15px 30px;
      border-radius: 4px;
    }
  </style>
  <h2 class="heading">WATCH. LEARN. FIX.<br>DOWNLOAD OUR MOBILE APP!</h2>
  
  <div class="video-container">
    <div class="play-icon">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </div>
  </div>
  
  <h3 class="video-title">TIPS ON MAINTAINING A SUMP PUMP</h3>
  
  <a href="#" class="btn">EXPLORE VIDEOS</a>
</div>
```

### Testimonials
- **Category:** Review Carousel
- **Position:** below fold
- **Conversion Function:** social-proof
- **Tags:** reviews, google-rating
- **Reusability:** high

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --secondary: #2a1768;
      --bg: #f8f8f8;
      --text-dark: #212529;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      padding: 20px 20px 50px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-testimonials .review-card {
      background-color: #ffffff;
      padding: 30px 20px;
      border-radius: 4px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.08);
      width: 100%;
      margin-bottom: 30px;
    }
    .comp-testimonials .rating-header {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 15px;
    }
    .comp-testimonials .google-icon {
      width: 24px;
      height: 24px;
    }
    .comp-testimonials .stars {
      display: flex;
      gap: 4px;
    }
    .comp-testimonials .stars svg {
      width: 20px;
      height: 20px;
      fill: #fbbc05; /* Google Yellow */
    }
    .comp-testimonials .review-text {
      color: var(--text-dark);
      font-size: 15px;
      line-height: 1.5;
      margin: 0;
    }
    .comp-testimonials .more-link {
      color: var(--secondary);
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      text-decoration: none;
      display: flex;
      align-items: center;
    }
    .comp-testimonials .more-link svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
      margin-left: 5px;
    }
  </style>
  
  <div class="review-card">
    <div class="rating-header">
      <svg class="google-icon" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      </svg>
      <div class="stars">
        <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      </div>
    </div>
    <p class="review-text">The technician was polite and took care of a simple water heater problem and Took the time to explain things to me. I am very pleased</p>
  </div>

  <a href="#" class="more-link">MORE FROM OUR CUSTOMERS <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg></a>
</div>
```

### Careers Callout
- **Category:** Call to Action
- **Position:** below fold
- **Conversion Function:** recruitment
- **Tags:** careers, dark-theme
- **Reusability:** medium

```html
<div class="comp-careers">
  <style>
    .comp-careers {
      --primary: #da291c;
      --secondary: #2a1768;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--secondary);
      padding: 60px 20px;
      text-align: center;
    }
    .comp-careers .heading {
      color: #ffffff;
      font-size: 24px;
      font-weight: 400;
      text-transform: uppercase;
      margin: 0 0 10px 0;
      letter-spacing: 1px;
    }
    .comp-careers .subheading {
      color: #ffffff;
      font-size: 28px;
      font-weight: 700;
      margin: 0 0 30px 0;
    }
    .comp-careers .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      text-decoration: none;
      padding: 15px 30px;
      border-radius: 4px;
    }
  </style>
  <h2 class="heading">THE BUCK$ START HERE.</h2>
  <h3 class="subheading">Plumbers Wanted!</h3>
  <a href="#" class="btn">CAREER OPPORTUNITIES</a>
</div>
```

### Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation
- **Tags:** footer, links, social-icons
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg: #eceef6;
      --secondary: #2a1768;
      --text-dark: #212529;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      padding: 40px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
    .comp-footer .slogan {
      color: var(--secondary);
      font-size: 22px;
      font-weight: 700;
      margin-bottom: 30px;
      display: flex;
      align-items: center;
      gap: 10px;
      transform: rotate(-3deg);
    }
    .comp-footer .slogan-icon {
      color: #da291c;
      font-size: 28px;
    }
    .comp-footer .logo {
      margin-bottom: 40px;
    }
    .comp-footer .links-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      width: 100%;
      max-width: 400px;
      margin-bottom: 40px;
    }
    .comp-footer .link-item {
      color: var(--text-dark);
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      text-decoration: none;
    }
    .comp-footer .app-promo {
      margin-bottom: 30px;
    }
    .comp-footer .app-promo p {
      color: var(--text-dark);
      font-size: 14px;
      font-weight: 700;
      margin: 0 0 10px 0;
    }
    .comp-footer .app-store-btn {
      display: inline-block;
      background-color: #000000;
      color: #ffffff;
      padding: 8px 15px;
      border-radius: 6px;
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 8px;
      width: fit-content;
      margin: 0 auto;
    }
    .comp-footer .app-store-btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .comp-footer .app-store-text {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }
    .comp-footer .app-store-small {
      font-size: 8px;
      line-height: 1;
    }
    .comp-footer .app-store-large {
      font-size: 14px;
      font-weight: 600;
      line-height: 1;
    }
    .comp-footer .social-icons {
      display: flex;
      gap: 10px;
      margin-bottom: 30px;
      flex-wrap: wrap;
      justify-content: center;
    }
    .comp-footer .social-btn {
      width: 36px;
      height: 36px;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      text-decoration: none;
    }
    .comp-footer .social-btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .comp-footer .copyright {
      color: #767676;
      font-size: 10px;
      line-height: 1.5;
      margin-bottom: 20px;
      max-width: 90%;
    }
    .comp-footer .legal-links {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }
    .comp-footer .legal-link {
      color: var(--text-dark);
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      text-decoration: none;
    }
  </style>
  
  <div class="slogan">
    <span class="slogan-icon">🎵</span>
    And Away Go Troubles<br>Down the Drain
    <span class="slogan-icon">🎵</span>
  </div>

  <div class="logo">
    <svg width="180" height="50" viewBox="0 0 180 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="180" height="50" fill="#2a1768" rx="25"/>
      <text x="9

---

## Page: Mobile-Light.Png

### App Download Banner
- **Category:** Promotional Banner
- **Position:** Above fold (Top)
- **Conversion Function:** Direct-response (App Download)
- **Tags:** mobile-responsive, app-promo, sticky-top
- **Reusability:** High

```html
<div class="comp-app-banner">
  <style>
    .comp-app-banner {
      --bg-color: #eceef6;
      --text-color: #212529;
      --border-color: #2a1768;
      --font-family: system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 10px 15px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: var(--font-family);
      border-bottom: 1px solid #dee2e6;
    }
    .comp-app-banner .close-btn {
      background: none;
      border: none;
      font-size: 18px;
      color: var(--text-color);
      cursor: pointer;
      padding: 0 10px 0 0;
    }
    .comp-app-banner .app-info {
      display: flex;
      align-items: center;
      flex: 1;
      gap: 10px;
    }
    .comp-app-banner .app-icon {
      width: 30px;
      height: 30px;
      background-color: #2a1768;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 10px;
      text-align: center;
      line-height: 1;
    }
    .comp-app-banner .app-text {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-color);
      line-height: 1.2;
    }
    .comp-app-banner .download-btn {
      background: transparent;
      border: 1px solid var(--border-color);
      color: var(--border-color);
      padding: 6px 12px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      cursor: pointer;
      text-decoration: none;
    }
  </style>
  
  <button class="close-btn" aria-label="Close">✕</button>
  <div class="app-info">
    <div class="app-icon">APP</div>
    <div class="app-text">Get the Company<br>App</div>
  </div>
  <a href="#" class="download-btn">DOWNLOAD</a>
</div>
```

### Header Navigation
- **Category:** Header
- **Position:** Above fold
- **Conversion Function:** Navigation
- **Tags:** mobile-responsive, logo, hamburger-menu, search
- **Reusability:** High

```html
<div class="comp-header">
  <style>
    .comp-header {
      --bg-color: #ffffff;
      --icon-color: #2a1768;
      
      background-color: var(--bg-color);
      padding: 15px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid #dee2e6;
    }
    .comp-header .logo {
      height: 40px;
      display: flex;
      align-items: center;
    }
    .comp-header .logo img {
      height: 100%;
      width: auto;
      object-fit: contain;
    }
    .comp-header .actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-header .icon-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-header .icon-btn svg {
      width: 24px;
      height: 24px;
      fill: var(--icon-color);
    }
  </style>
  
  <div class="logo">
    <!-- Placeholder for Logo -->
    <svg width="150" height="40" viewBox="0 0 150 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="150" height="40" fill="#2a1768"/>
      <text x="75" y="25" fill="white" font-size="16" font-family="sans-serif" font-weight="bold" text-anchor="middle">COMPANY LOGO</text>
    </svg>
  </div>
  <div class="actions">
    <button class="icon-btn" aria-label="Search">
      <svg viewBox="0 0 24 24">
        <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
      </svg>
    </button>
    <button class="icon-btn" aria-label="Menu">
      <svg viewBox="0 0 24 24">
        <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
      </svg>
    </button>
  </div>
</div>
```

### Action Bar (Location & Contact)
- **Category:** Sticky Mobile Bar / Action Bar
- **Position:** Above fold
- **Conversion Function:** Lead-gen, tap-to-call, scheduling
- **Tags:** mobile-responsive, tap-to-call, location-aware, cta-bar
- **Reusability:** High

```html
<div class="comp-action-bar">
  <style>
    .comp-action-bar {
      --bg-color: #f8f8f8;
      --text-color: #2a1768;
      --btn-primary: #da291c;
      --btn-secondary: #2a1768;
      --font-family: system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      display: flex;
      align-items: stretch;
      font-family: var(--font-family);
      border-bottom: 1px solid #dee2e6;
    }
    .comp-action-bar .location {
      flex: 1;
      display: flex;
      align-items: center;
      padding: 10px 15px;
      gap: 8px;
      color: var(--text-color);
      font-weight: 700;
      font-size: 12px;
      text-decoration: none;
    }
    .comp-action-bar .location svg {
      width: 16px;
      height: 16px;
      fill: var(--btn-primary);
    }
    .comp-action-bar .action-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 10px 15px;
      color: white;
      font-weight: 700;
      font-size: 12px;
      text-decoration: none;
      border: none;
      cursor: pointer;
    }
    .comp-action-bar .action-btn svg {
      width: 16px;
      height: 16px;
      fill: white;
    }
    .comp-action-bar .btn-schedule {
      background-color: var(--btn-primary);
    }
    .comp-action-bar .btn-call {
      background-color: var(--btn-secondary);
    }
  </style>
  
  <a href="#" class="location">
    <svg viewBox="0 0 24 24">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
    </svg>
    LOCATION
  </a>
  <a href="#" class="action-btn btn-schedule">
    <svg viewBox="0 0 24 24">
      <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
    </svg>
    SCHEDULE
  </a>
  <a href="tel:8007686911" class="action-btn btn-call">
    <svg viewBox="0 0 24 24">
      <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
    </svg>
    CALL
  </a>
</div>
```

### Hero Section with Lead Form
- **Category:** Hero
- **Position:** Above fold
- **Conversion Function:** Lead-gen, urgency, trust-building
- **Tags:** hero-image, zip-search, click-to-call, trust-headline
- **Reusability:** High

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --primary: #da291c;
      --secondary: #2a1768;
      --text-dark: #212529;
      --font-family: system-ui, -apple-system, sans-serif;
      
      position: relative;
      font-family: var(--font-family);
      background-color: #e6e6e6; /* Fallback */
      background-image: url('https://images.unsplash.com/photo-1581141849291-1125c7b692b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80');
      background-size: cover;
      background-position: top center;
      padding: 30px 20px 40px 20px;
      min-height: 450px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .comp-hero::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: linear-gradient(to right, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.2) 100%);
      z-index: 1;
    }
    .comp-hero .hero-content {
      position: relative;
      z-index: 2;
      width: 60%;
      margin-left: auto;
      text-align: left;
    }
    .comp-hero h1 {
      color: var(--secondary);
      font-size: 24px;
      font-weight: 700;
      line-height: 1.2;
      margin: 0 0 20px 0;
      text-transform: uppercase;
    }
    .comp-hero .lead-card {
      position: relative;
      z-index: 2;
      background: white;
      padding: 25px;
      border-radius: 4px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
      margin-top: 120px;
    }
    .comp-hero .lead-card h2 {
      color: var(--primary);
      font-size: 22px;
      font-weight: 700;
      margin: 0 0 5px 0;
    }
    .comp-hero .lead-card .phone {
      color: var(--secondary);
      font-size: 32px;
      font-weight: 700;
      margin: 0 0 15px 0;
      display: block;
      text-decoration: none;
    }
    .comp-hero .lead-card p {
      color: var(--text-dark);
      font-size: 16px;
      font-weight: 700;
      margin: 0 0 10px 0;
    }
    .comp-hero .search-form {
      display: flex;
      width: 100%;
    }
    .comp-hero .search-form input {
      flex: 1;
      padding: 15px;
      border: 1px solid #ccc;
      border-right: none;
      font-size: 16px;
      border-radius: 4px 0 0 4px;
      outline: none;
    }
    .comp-hero .search-form button {
      background-color: var(--secondary);
      color: white;
      border: none;
      padding: 0 20px;
      border-radius: 0 4px 4px 0;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-hero .search-form button svg {
      width: 24px;
      height: 24px;
      fill: white;
    }
  </style>
  
  <div class="hero-content">
    <h1>THE PLUMBING EXPERTS YOU'VE TRUSTED FOR OVER 90 YEARS</h1>
  </div>
  
  <div class="lead-card">
    <h2>Call Us Now!</h2>
    <a href="tel:8007686911" class="phone">800-768-6911</a>
    <p>Find Your Local Plumber</p>
    <form class="search-form">
      <input type="text" placeholder="Enter ZIP, City or Postal Code" required>
      <button type="submit" aria-label="Search">
        <svg viewBox="0 0 24 24">
          <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
        </svg>
      </button>
    </form>
  </div>
</div>
```

### Cookie Consent Banner
- **Category:** Utility
- **Position:** Mid page (inline in screenshot)
- **Conversion Function:** Compliance
- **Tags:** cookie-banner, compliance
- **Reusability:** High

```html
<div class="comp-cookie-banner">
  <style>
    .comp-cookie-banner {
      --bg-color: #f8f8f8;
      --text-color: #767676;
      --link-color: #2a1768;
      --font-family: system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 15px 20px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      font-family: var(--font-family);
      border-bottom: 1px solid #dee2e6;
    }
    .comp-cookie-banner .text-content {
      font-size: 10px;
      color: var(--text-color);
      line-height: 1.4;
      padding-right: 20px;
    }
    .comp-cookie-banner a {
      color: var(--text-color);
      text-decoration: underline;
    }
    .comp-cookie-banner .close-btn {
      background: none;
      border: none;
      font-size: 16px;
      color: var(--text-color);
      cursor: pointer;
      padding: 0;
      line-height: 1;
    }
  </style>
  
  <div class="text-content">
    We use cookies to enhance your experience.<br>
    <a href="#">Cookies Settings</a>
  </div>
  <button class="close-btn" aria-label="Close">✕</button>
</div>
```

### Services Grid
- **Category:** Service Grid
- **Position:** Mid page
- **Conversion Function:** Navigation, Education
- **Tags:** service-cards, dark-theme-container, icon-grid
- **Reusability:** High

```html
<div class="comp-services">
  <style>
    .comp-services {
      --bg-dark: #2a1768;
      --bg-light: #eceef6;
      --text-dark: #212529;
      --text-light: #ffffff;
      --font-family: system-ui, -apple-system, sans-serif;
      
      position: relative;
      background-color: var(--bg-dark);
      padding: 60px 20px 40px 20px;
      font-family: var(--font-family);
    }
    /* Angled top left */
    .comp-services::before {
      content: '';
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 60px;
      background-color: #ffffff;
      clip-path: polygon(0 0, 100% 0, 0 100%);
    }
    /* Angled bottom left */
    .comp-services::after {
      content: '';
      position: absolute;
      bottom: 0; left: 0;
      width: 100%; height: 60px;
      background-color: #ffffff;
      clip-path: polygon(0 100%, 100% 100%, 0 0);
    }
    
    .comp-services h2 {
      color: var(--text-light);
      font-size: 34px;
      font-weight: 700;
      margin: 0 0 30px 0;
      position: relative;
      z-index: 2;
    }
    
    .comp-services .service-card {
      background: white;
      padding: 25px;
      margin-bottom: 20px;
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
    }
    .comp-services .card-header {
      display: flex;
      align-items: flex-start;
      gap: 20px;
      margin-bottom: 20px;
    }
    .comp-services .icon-circle {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      border: 3px solid var(--bg-dark);
      flex-shrink: 0;
    }
    .comp-services .card-text {
      flex: 1;
    }
    .comp-services h3 {
      color: var(--text-dark);
      font-size: 20px;
      font-weight: 700;
      margin: 0 0 10px 0;
    }
    .comp-services p {
      color: var(--text-dark);
      font-size: 14px;
      line-height: 1.5;
      margin: 0;
    }
    .comp-services .explore-link {
      color: var(--bg-dark);
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      text-transform: uppercase;
      margin-top: 10px;
    }
    .comp-services .explore-link svg {
      width: 20px;
      height: 20px;
      fill: var(--bg-dark);
      margin-left: 5px;
    }
  </style>
  
  <h2>OUR SERVICES</h2>
  
  <div class="service-card">
    <div class="card-header">
      <div class="icon-circle"></div>
      <div class="card-text">
        <h3>Water Damage</h3>
        <p>Our teams are equipped with state-of-the-art water extraction and cleanup equipment.</p>
      </div>
    </div>
    <a href="#" class="explore-link">EXPLORE THIS SERVICE <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></a>
  </div>

  <div class="service-card">
    <div class="card-header">
      <div class="icon-circle"></div>
      <div class="card-text">
        <h3>Water Heaters</h3>
        <p>Trust Company for repair and replacement of gas, electric and tankless water heaters.</p>
      </div>
    </div>
    <a href="#" class="explore-link">EXPLORE THIS SERVICE <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></a>
  </div>

  <div class="service-card">
    <div class="card-header">
      <div class="icon-circle"></div>
      <div class="card-text">
        <h3>Emergency Plumber</h3>
        <p>Our plumbers are ready to go for emergencies</p>
      </div>
    </div>
    <a href="#" class="explore-link">EMERGENCY PLUMBER <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></a>
  </div>

  <div class="service-card">
    <div class="card-header">
      <div class="icon-circle"></div>
      <div class="card-text">
        <h3>Drain Cleaning</h3>
        <p>Powerful drain cleaning to clear clogs and restore flow</p>
      </div>
    </div>
    <a href="#" class="explore-link">DRAIN CLEANING <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></a>
  </div>
</div>
```

### Value Proposition Section
- **Category:** Trust-Building
- **Position:** Mid page
- **Conversion Function:** Credibility, Education
- **Tags:** value-prop, text-heavy, guarantees
- **Reusability:** Medium

```html
<div class="comp-value-prop">
  <style>
    .comp-value-prop {
      --primary: #da291c;
      --secondary: #2a1768;
      --text-dark: #212529;
      --font-family: system-ui, -apple-system, sans-serif;
      
      background-color: #ffffff;
      padding: 40px 20px;
      font-family: var(--font-family);
    }
    .comp-value-prop h2 {
      color: var(--secondary);
      font-size: 32px;
      font-weight: 700;
      line-height: 1.1;
      margin: 0 0 15px 0;
      text-transform: uppercase;
    }
    .comp-value-prop .subtitle {
      color: var(--text-dark);
      font-size: 16px;
      font-weight: 700;
      margin: 0 0 40px 0;
      text-transform: uppercase;
    }
    .comp-value-prop .value-item {
      margin-bottom: 30px;
    }
    .comp-value-prop h3 {
      color: var(--secondary);
      font-size: 18px;
      font-weight: 700;
      margin: 0 0 10px 0;
      text-transform: uppercase;
      display: inline-block;
      border-bottom: 3px solid var(--secondary);
      padding-bottom: 2px;
    }
    .comp-value-prop p {
      color: var(--text-dark);
      font-size: 16px;
      line-height: 1.5;
      margin: 0;
    }
    .comp-value-prop .link-arrow {
      display: inline-flex;
      align-items: center;
      color: var(--secondary);
      text-decoration: none;
      font-weight: 700;
    }
    .comp-value-prop .link-arrow svg {
      width: 20px;
      height: 20px;
      fill: var(--secondary);
      margin-left: 5px;
    }
  </style>
  
  <h2>LEAVE PLUMBING TO THE PROS</h2>
  <p class="subtitle">BECAUSE WITH COMPANY, YOU GET MORE THAN A GUARANTEE.</p>
  
  <div class="value-item">
    <h3>REPUTATION</h3>
    <p>Highly-trained professionals since 1935. A job done right by the original experts.</p>
  </div>
  
  <div class="value-item">
    <h3>TRANSPARENCY</h3>
    <p>Free onsite estimates. No hidden or extra charges for plumbing or drain service on holidays, nights, and weekends.</p>
  </div>
  
  <div class="value-item">
    <h3>EFFICIENCY</h3>
    <p>Same-day and emergency service 365 days a year.</p>
  </div>
  
  <div class="value-item">
    <h3>QUALITY</h3>
    <p>Full-service plumbing, drain cleaning, and water cleanup – using state-of-the-art diagnostics and equipment.</p>
  </div>
  
  <div class="value-item">
    <a href="#" class="link-arrow">
      <h3>FINANCING</h3>
      <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
    </a>
    <p>Get it fixed today and take time to pay. Special financing options available.</p>
  </div>
</div>
```

### FAQ Callout Section
- **Category:** FAQ Callout
- **Position:** Mid page
- **Conversion Function:** Education, Navigation
- **Tags:** faq, call-to-action
- **Reusability:** High

```html
<div class="comp-faq-callout">
  <style>
    .comp-faq-callout {
      --bg-color: #eceef6;
      --secondary: #2a1768;
      --text-dark: #212529;
      --font-family: system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 50px 20px;
      font-family: var(--font-family);
      text-align: left;
    }
    .comp-faq-callout h2 {
      color: var(--secondary);
      font-size: 36px;
      font-weight: 700;
      line-height: 1.1;
      margin: 0 0 20px 0;
      text-transform: uppercase;
    }
    .comp-faq-callout p {
      color: var(--text-dark);
      font-size: 18px;
      line-height: 1.5;
      margin: 0 0 30px 0;
    }
    .comp-faq-callout .btn {
      display: inline-block;
      background-color: var(--secondary);
      color: white;
      padding: 15px 30px;
      font-size: 16px;
      font-weight: 700;
      text-decoration: none;
      border-radius: 4px;
      text-transform: uppercase;
    }
  </style>
  
  <h2>YOU HAVE QUESTIONS, WE HAVE ANSWERS.</h2>
  <p>Read our most frequently asked questions for your plumbing needs, or watch our latest videos</p>
  <a href="#" class="btn">READ OUR FAQS</a>
</div>
```

### Video Promo Section
- **Category:** Media / Education
- **Position:** Mid page
- **Conversion Function:** Engagement, Trust-building
- **Tags:** video-placeholder, tips
- **Reusability:** Medium

```html
<div class="comp-video-promo">
  <style>
    .comp-video-promo {
      --bg-color: #f8f8f8;
      --primary: #da291c;
      --secondary: #2a1768;
      --font-family: system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 50px 20px;
      font-family: var(--font-family);
      text-align: center;
    }
    .comp-video-promo h2 {
      color: var(--secondary);
      font-size: 20px;
      font-weight: 700;
      line-height: 1.3;
      margin: 0 0 30px 0;
      text-transform: uppercase;
      text-align: left;
    }
    .comp-video-promo .video-container {
      position: relative;
      width: 100%;
      padding-bottom: 56.25%; /* 16:9 aspect ratio */
      background-color: #e0e0e0;
      margin-bottom: 20px;
      border-radius: 4px;
      overflow: hidden;
    }
    .comp-video-promo .play-icon {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 60px;
      height: 60px;
      background-color: rgba(255,255,255,0.8);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-video-promo .play-icon svg {
      width: 30px;
      height: 30px;
      fill: var(--secondary);
      margin-left: 5px;
    }
    .comp-video-promo h3 {
      color: var(--secondary);
      font-size: 16px;
      font-weight: 700;
      margin: 0 0 30px 0;
      text-transform: uppercase;
    }
    .comp-video-promo .btn {
      display: inline-block;
      background-color: var(--primary);
      color: white;
      padding: 15px 30px;
      font-size: 16px;
      font-weight: 700;
      text-decoration: none;
      border-radius: 4px;
      text-transform: uppercase;
    }
  </style>
  
  <h2>WATCH. LEARN. FIX.<br>DOWNLOAD OUR MOBILE APP!</h2>
  
  <div class="video-container">
    <div class="play-icon">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </div>
  </div>
  
  <h3>TIPS ON MAINTAINING A SUMP PUMP</h3>
  
  <a href="#" class="btn">EXPLORE VIDEOS</a>
</div>
```

### Reviews Section
- **Category:** Social Proof
- **Position:** Mid page
- **Conversion Function:** Trust-building
- **Tags:** reviews, google-stars, testimonials
- **Reusability:** High

```html
<div class="comp-reviews">
  <style>
    .comp-reviews {
      --bg-color: #f8f8f8;
      --secondary: #2a1768;
      --text-dark: #212529;
      --star-color: #fbbc04;
      --font-family: system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 40px 20px 60px 20px;
      font-family: var(--font-family);
      text-align: center;
    }
    .comp-reviews .review-card {
      background: white;
      padding: 30px;
      border-radius: 4px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
      margin-bottom: 30px;
      text-align: left;
    }
    .comp-reviews .stars {
      display: flex;
      align-items: center;
      gap: 5px;
      margin-bottom: 15px;
    }
    .comp-reviews .google-icon {
      width: 24px;
      height: 24px;
      margin-right: 10px;
    }
    .comp-reviews .star-icon {
      width: 24px;
      height: 24px;
      fill: var(--star-color);
    }
    .comp-reviews p {
      color: var(--text-dark);
      font-size: 16px;
      line-height: 1.5;
      margin: 0;
    }
    .comp-reviews .more-link {
      color: var(--secondary);
      font-size: 16px;
      font-weight: 700;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      text-transform: uppercase;
    }
    .comp-reviews .more-link svg {
      width: 20px;
      height: 20px;
      fill: var(--secondary);
      margin-left: 5px;
    }
  </style>
  
  <div class="review-card">
    <div class="stars">
      <!-- Google G Logo simplified -->
      <svg class="google-icon" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      </svg>
      <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
    </div>
    <p>The technician was polite and took care of a simple water heater problem and Took the time to explain things to me. I am very pleased</p>
  </div>
  
  <a href="#" class="more-link">MORE FROM OUR CUSTOMERS <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg></a>
</div>
```

### Careers Callout
- **Category:** CTA Banner
- **Position:** Lower page
- **Conversion Function:** Recruitment
- **Tags:** careers, dark-theme, cta
- **Reusability:** High

```html
<div class="comp-careers">
  <style>
    .comp-careers {
      --bg-color: #2a1768;
      --primary: #da291c;
      --text-light: #ffffff;
      --font-family: system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 60px 20px;
      font-family: var(--font-family);
      text-align: center;
    }
    .comp-careers h2 {
      color: var(--text-light);
      font-size: 28px;
      font-weight: 400;
      margin: 0 0 10px 0;
      text-transform: uppercase;
    }
    .comp-careers h3 {
      color: var(--text-light);
      font-size: 28px;
      font-weight: 700;
      margin: 0 0 30px 0;
    }
    .comp-careers .btn {
      display: inline-block;
      background-color: var(--primary);
      color: white;
      padding: 15px 30px;
      font-size: 16px;
      font-weight: 700;
      text-decoration: none;
      border-radius: 4px;
      text-transform: uppercase;
    }
  </style>
  
  <h2>THE BUCK$ START<br>HERE.</h2>
  <h3>Plumbers Wanted!</h3>
  <a href="#" class="btn">CAREER OPPORTUNITIES</a>
</div>
```

### Footer
- **Category:** Footer
- **Position:** Bottom
- **Conversion Function:** Navigation, Legal, Trust
- **Tags:** footer, links-grid, social-icons, app-download
- **Reusability:** High

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-color: #eceef6;
      --secondary: #2a1768;
      --primary: #da291c;
      --text-dark: #212529;
      --font-family: system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 50px 20px 30px 20px;
      font-family: var(--font-family);
      text-align: center;
    }
    .comp-footer .jingle {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin-bottom: 40px;
    }
    .comp-footer .jingle-text {
      color: var(--secondary);
      font-size: 24px;
      font-weight: 700;
      font-family: 'Times New Roman', serif; /* Matching the stylized look */
      line-height: 1.1;
    }
    .comp-footer .music-note {
      color: var(--primary);
      font-size: 32px;
      font-weight: bold;
    }
    .comp-footer .logo {
      margin-bottom: 40px;
    }
    .comp-footer .links-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-bottom: 40px;
      text-align: center;
    }
    .comp-footer .links-grid a {
      color: var(--text-dark);
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      text-transform: uppercase;
    }
    .comp-footer .app-download {
      margin-bottom: 30px;
    }
    .comp-footer .app-download p {
      color: var(--text-dark);
      font-size: 16px;
      font-weight: 700;
      margin: 0 0 10px 0;
    }
    .comp-footer .app-store-btn {
      display: inline-block;
      background-color: black;
      color: white;
      padding: 10px 20px;
      border-radius: 8px;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 10px;
    }
    .comp-footer .social-icons {
      display: flex;
      justify-content: center;
      gap: 10px;
      margin-bottom: 40px;
    }
    .comp-footer .social-icon {
      width: 40px;
      height: 40px;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-footer .social-icon svg {
      width: 20px;
      height: 20px;
      fill: white;
    }
    .comp-footer .legal-text {
      color: var(--text-dark);
      font-size: 10px;
      line-height: 1.5;
      margin-bottom: 20px;
    }
    .comp-footer .legal-links {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }
    .comp-footer .legal-links a {
      color: var(--text-dark);
      font-size: 12px;
      font-weight: 700;
      text-decoration: none;
      text-transform: uppercase;
    }
  </style>
  
  <div class="jingle">
    <span class="music-note">♪</span>
    <div class="jingle-text">And Away Go Troubles<br>Down the Drain</div>
    <span class="music-note">♪</span>
  </div>
  
  <div class="logo">
    <svg width="150" height="40" viewBox="0 0 150 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="150" height="40" fill="#2a1768" rx="20"/>
      <text x="75" y="25" fill="white" font-size="16" font-family="sans-serif" font-weight="bold" text-anchor="middle">COMPANY LOGO</text>
    </svg>
  </div>
  
  <div class="links-grid">
    <a href="#">SCHEDULE SERVICE</a>
    <a href="#">COMPANY STORE</a>
    <a href="#">CONTACT US</a>
    <a href="#">CANADIAN SITE</a>
    <a href="#">PRODUCTS</a>
    <a href="#">SITEMAP</a>
    <a href="#">ABOUT US</a>
    <a href="#">CAREERS</a>
  </div>
  
  <div class="app-download">
    <p>Download our app</p>
    <a href="#" class="app-store-btn">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.0

---

## Page: Nav.Png

```html
### Mobile App Promo Overlay
- **Category:** App Promo / Mobile Overlay
- **Position:** full page overlay
- **Conversion Function:** direct-response, app-download
- **Tags:** mobile-responsive, app-store-links, cookie-consent
- **Reusability:** low

```html
<div class="comp-mobile-app-promo">
  <style>
    .comp-mobile-app-promo {
      --primary: #da291c;
      --secondary: #2a1768;
      --bg-light: #eceef6;
      --bg-white: #ffffff;
      --text-dark: #212529;
      --border-color: #dee2e6;
      --font-sans: system-ui, -apple-system, sans-serif;

      font-family: var(--font-sans);
      background-color: var(--bg-light);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      position: relative;
      width: 100%;
      max-width: 480px; /* Constrain for desktop viewing of mobile comp */
      margin: 0 auto;
      box-shadow: 0 0 20px rgba(0,0,0,0.1);
    }

    /* Top Banner */
    .comp-mobile-app-promo .top-banner {
      display: flex;
      align-items: center;
      padding: 12px 16px;
      background-color: var(--bg-light);
      gap: 16px;
    }

    .comp-mobile-app-promo .close-btn {
      background: none;
      border: none;
      font-size: 16px;
      cursor: pointer;
      color: var(--text-dark);
      padding: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .comp-mobile-app-promo .app-icon {
      width: 44px;
      height: 44px;
      background-color: var(--secondary);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 900;
      font-size: 10px;
      font-style: italic;
      text-align: center;
      line-height: 1.1;
      padding: 4px;
      box-sizing: border-box;
      letter-spacing: -0.5px;
    }

    .comp-mobile-app-promo .banner-text {
      font-weight: 700;
      color: var(--secondary);
      font-size: 16px;
    }

    /* White Section */
    .comp-mobile-app-promo .white-section {
      background-color: var(--bg-white);
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 32px 20px 0;
    }

    .comp-mobile-app-promo .main-logo {
      width: 100%;
      max-width: 260px;
      height: auto;
      margin-bottom: 24px;
    }

    .comp-mobile-app-promo .divider {
      width: 100%;
      height: 1px;
      background-color: var(--border-color);
      margin: 0;
    }

    .comp-mobile-app-promo .find-plumber-link {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 24px 0;
      text-decoration: none;
      color: var(--secondary);
      font-weight: 700;
      font-size: 16px;
      width: 100%;
      justify-content: center;
      letter-spacing: 0.5px;
    }

    .comp-mobile-app-promo .location-icon {
      color: var(--primary);
    }

    /* Grey Section */
    .comp-mobile-app-promo .grey-section {
      background-color: var(--bg-light);
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 48px 20px 24px;
      flex-grow: 1;
    }

    .comp-mobile-app-promo .grey-section .main-logo {
      max-width: 220px;
      margin-bottom: 40px;
    }

    .comp-mobile-app-promo .download-heading {
      color: var(--secondary);
      font-weight: 700;
      font-size: 18px;
      margin-bottom: 20px;
    }

    .comp-mobile-app-promo .app-buttons {
      display: flex;
      gap: 12px;
      margin-bottom: 48px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .comp-mobile-app-promo .app-btn {
      display: block;
    }

    .comp-mobile-app-promo .footer-links {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      margin-top: auto;
      width: 100%;
    }

    .comp-mobile-app-promo .copyright {
      font-size: 12px;
      color: var(--text-dark);
      text-align: center;
      opacity: 0.8;
    }

    .comp-mobile-app-promo .do-not-sell {
      font-weight: 700;
      color: var(--secondary);
      font-size: 14px;
      text-decoration: none;
      text-align: center;
      letter-spacing: 0.5px;
    }

    /* Cookie Popup */
    .comp-mobile-app-promo .cookie-popup {
      position: absolute;
      bottom: 90px;
      left: 50%;
      transform: translateX(-50%);
      background-color: var(--bg-white);
      padding: 16px;
      border-radius: 4px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.1);
      width: calc(100% - 32px);
      max-width: 340px;
      border: 1px solid var(--border-color);
      z-index: 100;
    }

    .comp-mobile-app-promo .cookie-popup-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 12px;
    }

    .comp-mobile-app-promo .cookie-text {
      font-size: 12px;
      color: var(--text-dark);
      margin: 0;
      padding-right: 16px;
      line-height: 1.4;
    }

    .comp-mobile-app-promo .cookie-close {
      background: none;
      border: none;
      font-size: 16px;
      cursor: pointer;
      color: var(--text-dark);
      padding: 0;
      line-height: 1;
      opacity: 0.6;
    }

    .comp-mobile-app-promo .cookie-settings-btn {
      background: none;
      border: 1px solid var(--secondary);
      color: var(--secondary);
      padding: 4px 8px;
      font-size: 11px;
      cursor: pointer;
      border-radius: 2px;
      font-family: inherit;
    }

  </style>

  <div class="top-banner">
    <button class="close-btn" aria-label="Close">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 1L13 13M1 13L13 1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
    <div class="app-icon">
      [COMP]<br>APP
    </div>
    <div class="banner-text">Get the [Company] App</div>
  </div>

  <div class="white-section">
    <svg class="main-logo" viewBox="0 0 250 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M70 50 C70 75, 50 90, 30 90 C10 90, 0 75, 0 50 C0 30, 15 15, 35 15" stroke="#2a1768" stroke-width="4" fill="none"/>
      <path d="M0 50 C10 60, 20 40, 30 50 C40 60, 50 40, 60 50 C65 55, 70 50, 70 50 L70 90 C50 100, 10 100, 0 90 Z" fill="#2a1768"/>
      <text x="80" y="35" font-family="sans-serif" font-size="28" font-weight="900" font-style="italic" fill="#da291c" letter-spacing="-1">[COMPANY]-</text>
      <text x="80" y="60" font-family="sans-serif" font-size="28" font-weight="900" font-style="italic" fill="#2a1768" letter-spacing="-1">[COMPANY]</text>
      <text x="80" y="75" font-family="sans-serif" font-size="10" font-weight="900" fill="#2a1768">PLUMBING &amp;</text>
      <text x="80" y="88" font-family="sans-serif" font-size="10" font-weight="900" fill="#2a1768">WATER CLEANUP</text>
    </svg>
    
    <div class="divider"></div>
    
    <a href="#" class="find-plumber-link">
      <svg class="location-icon" width="14" height="18" viewBox="0 0 14 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 0C3.13 0 0 3.13 0 7C0 12.25 7 18 7 18C7 18 14 12.25 14 7C14 3.13 10.87 0 7 0ZM7 9.5C5.62 9.5 4.5 8.38 4.5 7C4.5 5.62 5.62 4.5 7 4.5C8.38 4.5 9.5 5.62 9.5 7C9.5 8.38 8.38 9.5 7 9.5Z"/>
      </svg>
      FIND YOUR LOCAL PLUMBER
    </a>
    
    <div class="divider"></div>
  </div>

  <div class="grey-section">
    <svg class="main-logo" viewBox="0 0 250 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M70 50 C70 75, 50 90, 30 90 C10 90, 0 75, 0 50 C0 30, 15 15, 35 15" stroke="#2a1768" stroke-width="4" fill="none"/>
      <path d="M0 50 C10 60, 20 40, 30 50 C40 60, 50 40, 60 50 C65 55, 70 50, 70 50 L70 90 C50 100, 10 100, 0 90 Z" fill="#2a1768"/>
      <text x="80" y="35" font-family="sans-serif" font-size="28" font-weight="900" font-style="italic" fill="#da291c" letter-spacing="-1">[COMPANY]-</text>
      <text x="80" y="60" font-family="sans-serif" font-size="28" font-weight="900" font-style="italic" fill="#2a1768" letter-spacing="-1">[COMPANY]</text>
      <text x="80" y="75" font-family="sans-serif" font-size="10" font-weight="900" fill="#2a1768">PLUMBING &amp;</text>
      <text x="80" y="88" font-family="sans-serif" font-size="10" font-weight="900" fill="#2a1768">WATER CLEANUP</text>
    </svg>

    <div class="download-heading">Download our app</div>
    
    <div class="app-buttons">
      <a href="#" class="app-btn">
        <svg width="130" height="42" viewBox="0 0 130 42" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="130" height="42" rx="6" fill="black"/>
          <path d="M25 22 C25 18, 28 16, 28 16 C26 14, 23 14, 22 14 C19 14, 17 16, 15 16 C13 16, 11 14, 9 14 C6 14, 3 16, 1 20 C-2 27, 4 37, 8 37 C10 37, 11 36, 13 36 C16 36, 17 37, 19 37 C23 37, 25 33, 27 30 C25 29, 25 25, 25 22 Z" fill="white"/>
          <path d="M19 13 C20 11, 21 9, 20 7 C18 7, 16 8, 15 10 C14 12, 13 14, 14 16 C16 16, 18 15, 19 13 Z" fill="white"/>
          <text x="40" y="16" font-family="sans-serif" font-size="9" fill="white">Download on the</text>
          <text x="40" y="32" font-family="sans-serif" font-size="16" font-weight="bold" fill="white">App Store</text>
        </svg>
      </a>
      <a href="#" class="app-btn">
        <svg width="130" height="42" viewBox="0 0 130 42" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="130" height="42" rx="6" fill="black"/>
          <path d="M10 8 L28 21 L10 34 Z" fill="url(#play-grad)"/>
          <defs>
            <linearGradient id="play-grad" x1="10" y1="8" x2="28" y2="34" gradientUnits="userSpaceOnUse">
              <stop stop-color="#34A853"/>
              <stop offset="0.5" stop-color="#FBBC05"/>
              <stop offset="1" stop-color="#EA4335"/>
            </linearGradient>
          </defs>
          <text x="38" y="16" font-family="sans-serif" font-size="9" fill="white">GET IT ON</text>
          <text x="38" y="32" font-family="sans-serif" font-size="15" font-weight="bold" fill="white">Google Play</text>
        </svg>
      </a>
    </div>

    <div class="footer-links">
      <div class="copyright">...er. All rights reserved. A...</div>
      <a href="#" class="do-not-sell">DO NOT SELL MY PERSONAL INFORMATION</a>
    </div>
  </div>

  <div class="cookie-popup">
    <div class="cookie-popup-header">
      <p class="cookie-text">We use cookies to enhance your experience.</p>
      <button class="cookie-close" aria-label="Close cookie popup">
        <svg width="12" height="12" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 1L13 13M1 13L13 1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
    <button class="cookie-settings-btn">Cookies Settings</button>
  </div>

</div>
```

---

## Page: Tablet-Dark.Png

```html
<div class="comp-app-banner">
  <style>
    .comp-app-banner {
      --bg: #eceef6;
      --text: #212529;
      --border: #2a1768;
      background-color: var(--bg);
      padding: 12px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 14px;
      font-weight: 700;
      color: var(--text);
    }
    .comp-app-banner .left-group {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    .comp-app-banner .close-btn {
      cursor: pointer;
      font-size: 18px;
      font-weight: 400;
      color: #767676;
      line-height: 1;
    }
    .comp-app-banner .app-icon {
      width: 32px;
      height: 32px;
      background-color: var(--border);
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      font-size: 10px;
      font-weight: 900;
      text-align: center;
      line-height: 1.1;
    }
    .comp-app-banner .download-btn {
      border: 1px solid var(--border);
      color: var(--border);
      padding: 6px 16px;
      border-radius: 3px;
      text-decoration: none;
      text-transform: uppercase;
      font-size: 12px;
      letter-spacing: 0.5px;
    }
    @media (max-width: 480px) {
      .comp-app-banner { padding: 10px; }
      .comp-app-banner .text { display: none; }
    }
  </style>
  <div class="left-group">
    <div class="close-btn">✕</div>
    <div class="app-icon">APP<br>ICON</div>
    <div class="text">Get the Company App</div>
  </div>
  <a href="#" class="download-btn">DOWNLOAD</a>
</div>
```

```html
<div class="comp-header">
  <style>
    .comp-header {
      --bg: #ffffff;
      --border: #dee2e6;
      --text: #212529;
      background-color: var(--bg);
      padding: 15px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--border);
      font-family: system-ui, -apple-system, sans-serif;
    }
    .comp-header .logo img {
      height: 45px;
      display: block;
    }
    .comp-header .actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-header .search-bar {
      display: flex;
      align-items: center;
      border: 1px solid var(--border);
      border-radius: 3px;
      padding: 8px 12px;
      width: 280px;
      background: #ffffff;
    }
    .comp-header .search-bar input {
      border: none;
      outline: none;
      width: 100%;
      font-size: 14px;
      color: var(--text);
      background: transparent;
    }
    .comp-header .search-bar input::placeholder {
      color: #767676;
    }
    .comp-header .search-bar svg {
      width: 16px;
      height: 16px;
      fill: var(--text);
      flex-shrink: 0;
      margin-left: 8px;
    }
    .comp-header .menu-toggle {
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-header .menu-toggle svg {
      width: 24px;
      height: 24px;
      fill: var(--text);
    }
    @media (max-width: 767px) {
      .comp-header .search-bar { display: none; }
    }
  </style>
  <div class="logo">
    <img src="/images/logo-placeholder.png" alt="Company Logo" />
  </div>
  <div class="actions">
    <div class="search-bar">
      <input type="text" placeholder="How can we help you today?" />
      <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
    </div>
    <div class="menu-toggle">
      <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
    </div>
  </div>
</div>
```

```html
<div class="comp-action-bar">
  <style>
    .comp-action-bar {
      --bg: #f8f8f8;
      --text: #2a1768;
      --primary: #da291c;
      --border: #dee2e6;
      background-color: var(--bg);
      padding: 15px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--border);
      font-family: system-ui, -apple-system, sans-serif;
    }
    .comp-action-bar .location {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--text);
      font-weight: 700;
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .comp-action-bar .location svg {
      width: 18px;
      height: 18px;
      fill: var(--primary);
    }
    .comp-action-bar .buttons {
      display: flex;
      gap: 12px;
    }
    .comp-action-bar .btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      border-radius: 3px;
      color: #ffffff;
      font-weight: 700;
      font-size: 12px;
      text-transform: uppercase;
      text-decoration: none;
      letter-spacing: 0.5px;
    }
    .comp-action-bar .btn-schedule {
      background-color: var(--primary);
    }
    .comp-action-bar .btn-call {
      background-color: var(--text);
    }
    .comp-action-bar .btn svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }
    @media (max-width: 600px) {
      .comp-action-bar { flex-direction: column; gap: 15px; align-items: stretch; }
      .comp-action-bar .buttons { justify-content: stretch; }
      .comp-action-bar .btn { flex: 1; justify-content: center; }
    }
  </style>
  <div class="location">
    <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
    FIND YOUR LOCAL PLUMBER
  </div>
  <div class="buttons">
    <a href="#" class="btn btn-schedule">
      <svg viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/></svg>
      SCHEDULE
    </a>
    <a href="tel:8007686911" class="btn btn-call">
      <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
      CALL
    </a>
  </div>
</div>
```

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --bg: #eceef6;
      --primary: #2a1768;
      --accent: #da291c;
      --text: #212529;
      background-color: var(--bg);
      display: flex;
      align-items: stretch;
      font-family: system-ui, -apple-system, sans-serif;
      position: relative;
      overflow: hidden;
    }
    .comp-hero .image-col {
      flex: 1;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      padding-top: 40px;
    }
    .comp-hero .image-col img {
      max-width: 100%;
      height: auto;
      display: block;
      object-fit: contain;
      object-position: bottom;
    }
    .comp-hero .content-col {
      flex: 1;
      padding: 60px 40px 60px 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .comp-hero h1 {
      color: var(--primary);
      font-size: 32px;
      font-weight: 500;
      line-height: 1.2;
      margin: 0 0 40px 0;
      text-transform: uppercase;
      max-width: 400px;
    }
    .comp-hero .call-box {
      background: #ffffff;
      padding: 35px;
      border-radius: 3px;
      box-shadow: 0 8px 16px rgba(33,33,33,0.15);
      max-width: 400px;
    }
    .comp-hero .call-box h2 {
      color: var(--accent);
      font-size: 28px;
      margin: 0 0 5px 0;
      font-weight: 700;
    }
    .comp-hero .call-box .phone {
      color: var(--primary);
      font-size: 42px;
      font-weight: 700;
      margin: 0 0 25px 0;
      line-height: 1;
      display: block;
      text-decoration: none;
    }
    .comp-hero .call-box h3 {
      color: var(--text);
      font-size: 20px;
      margin: 0 0 15px 0;
      font-weight: 700;
    }
    .comp-hero .zip-form {
      display: flex;
    }
    .comp-hero .zip-form input {
      flex: 1;
      padding: 14px 15px;
      border: 1px solid #dee2e6;
      border-radius: 3px 0 0 3px;
      font-size: 16px;
      outline: none;
      color: var(--text);
    }
    .comp-hero .zip-form button {
      background: var(--primary);
      border: none;
      padding: 0 25px;
      border-radius: 0 3px 3px 0;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-hero .zip-form button svg {
      width: 20px;
      height: 20px;
      fill: #ffffff;
    }
    @media (max-width: 768px) {
      .comp-hero { flex-direction: column; }
      .comp-hero .content-col { padding: 40px 20px; align-items: center; text-align: center; }
      .comp-hero h1 { text-align: center; }
      .comp-hero .image-col { padding-top: 0; order: 2; }
    }
  </style>
  <div class="image-col">
    <img src="/images/hero-plumber.png" alt="Professional Plumber" />
  </div>
  <div class="content-col">
    <h1>THE PLUMBING EXPERTS YOU'VE TRUSTED FOR OVER 90 YEARS</h1>
    <div class="call-box">
      <h2>Call Us Now!</h2>
      <a href="tel:8007686911" class="phone">800-768-6911</a>
      <h3>Find Your Local Plumber</h3>
      <div class="zip-form">
        <input type="text" placeholder="Enter ZIP, City or Postal Code" />
        <button type="button" aria-label="Search">
          <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
        </button>
      </div>
    </div>
  </div>
</div>
```

```html
<div class="comp-emergency-banner">
  <style>
    .comp-emergency-banner {
      --bg: #da291c;
      --text: #ffffff;
      background-color: var(--bg);
      color: var(--text);
      text-align: center;
      padding: 16px 20px;
      font-family: system-ui, -apple-system, sans-serif;
      font-weight: 700;
      font-size: 18px;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      cursor: pointer;
      letter-spacing: 0.5px;
    }
    .comp-emergency-banner svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .comp-emergency-banner:hover {
      opacity: 0.95;
    }
  </style>
  FAST, FRIENDLY AND PROFESSIONAL SERVICE. SCHEDULE NOW!
  <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
</div>
```

```html
<div class="comp-services-grid">
  <style>
    .comp-services-grid {
      --bg-light: #eceef6;
      --bg-dark: #2a1768;
      --text-dark: #212529;
      --text-muted: #393939;
      position: relative;
      background: linear-gradient(165deg, var(--bg-dark) 0%, var(--bg-dark) 45%, var(--bg-light) 45.1%, var(--bg-light) 100%);
      padding: 80px 40px;
      font-family: system-ui, -apple-system, sans-serif;
      z-index: 1;
    }
    .comp-services-grid .container {
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-services-grid h2 {
      color: #ffffff;
      font-size: 40px;
      font-weight: 700;
      margin: 0 0 50px 0;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .comp-services-grid .grid {
      display: flex;
      flex-direction: column;
      gap: 25px;
    }
    .comp-services-grid .card {
      background: #ffffff;
      padding: 35px;
      border-radius: 3px;
      display: flex;
      gap: 35px;
      align-items: center;
      box-shadow: 0 4px 16px rgba(33,33,33,0.08);
    }
    .comp-services-grid .card-icon {
      width: 90px;
      height: 90px;
      border: 3px solid var(--bg-dark);
      border-radius: 50%;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-services-grid .card-content {
      flex: 1;
    }
    .comp-services-grid .card h3 {
      color: var(--text-dark);
      font-size: 22px;
      font-weight: 700;
      margin: 0 0 12px 0;
    }
    .comp-services-grid .card p {
      color: var(--text-muted);
      font-size: 16px;
      line-height: 1.5;
      margin: 0 0 20px 0;
    }
    .comp-services-grid .card a {
      color: var(--bg-dark);
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      letter-spacing: 0.5px;
    }
    .comp-services-grid .card a svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }
    @media (max-width: 768px) {
      .comp-services-grid { padding: 60px 20px; background: linear-gradient(170deg, var(--bg-dark) 0%, var(--bg-dark) 35%, var(--bg-light) 35.1%, var(--bg

---

## Page: Tablet-Light.Png

### Top App Banner
- **Category:** Top Bar
- **Position:** above fold
- **Conversion Function:** direct-response
- **Tags:** app-promo, sticky-top, mobile-responsive
- **Reusability:** high

```html
<div class="comp-top-app-banner">
  <style>
    .comp-top-app-banner {
      --bg-color: #eceef6;
      --text-color: #212529;
      --border-color: #2a1768;
      --font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 10px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: var(--font-family);
      border-bottom: 1px solid #dee2e6;
    }
    .comp-top-app-banner .left-group {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    .comp-top-app-banner .close-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-top-app-banner .app-icon {
      width: 30px;
      height: 30px;
      background-color: var(--border-color);
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 10px;
      text-align: center;
      line-height: 1;
    }
    .comp-top-app-banner .banner-text {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-color);
    }
    .comp-top-app-banner .download-btn {
      background: transparent;
      border: 1px solid var(--border-color);
      color: var(--border-color);
      padding: 8px 16px;
      font-size: 12px;
      font-weight: 700;
      border-radius: 3px;
      cursor: pointer;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
  </style>
  
  <div class="left-group">
    <button class="close-btn" aria-label="Close">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#212529" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </button>
    <div class="app-icon">[Logo]</div>
    <span class="banner-text">Get the [Company] App</span>
  </div>
  <button class="download-btn">Download</button>
</div>
```

### Header
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** logo, search, hamburger-menu, mobile-responsive
- **Reusability:** high

```html
<div class="comp-header">
  <style>
    .comp-header {
      --bg-color: #ffffff;
      --text-color: #212529;
      --border-color: #dee2e6;
      --font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 15px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: var(--font-family);
      border-bottom: 1px solid var(--border-color);
    }
    .comp-header .logo {
      height: 40px;
      display: flex;
      align-items: center;
    }
    .comp-header .logo img {
      height: 100%;
      width: auto;
    }
    .comp-header .search-container {
      flex: 1;
      max-width: 400px;
      margin: 0 20px;
      position: relative;
    }
    .comp-header .search-input {
      width: 100%;
      padding: 10px 40px 10px 15px;
      border: 1px solid var(--border-color);
      border-radius: 3px;
      font-size: 14px;
      color: var(--text-color);
      box-sizing: border-box;
    }
    .comp-header .search-icon {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
    }
    .comp-header .menu-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .comp-header .menu-btn span {
      display: block;
      width: 24px;
      height: 2px;
      background-color: var(--text-color);
    }
  </style>
  
  <div class="logo">
    <img src="/api/placeholder/150/40" alt="Company Logo" />
  </div>
  
  <div class="search-container">
    <input type="text" class="search-input" placeholder="How can we help you today?" />
    <button class="search-icon" aria-label="Search">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#212529" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
    </button>
  </div>
  
  <button class="menu-btn" aria-label="Menu">
    <span></span>
    <span></span>
    <span></span>
  </button>
</div>
```

### Sub-Header Action Bar
- **Category:** Action Bar
- **Position:** above fold
- **Conversion Function:** lead-gen
- **Tags:** location, tap-to-call, schedule-service, mobile-responsive
- **Reusability:** high

```html
<div class="comp-subheader-action">
  <style>
    .comp-subheader-action {
      --bg-color: #ffffff;
      --primary-color: #da291c;
      --secondary-color: #2a1768;
      --text-color: #2a1768;
      --font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 15px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: var(--font-family);
      border-bottom: 1px solid #dee2e6;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }
    .comp-subheader-action .location-group {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--text-color);
      font-weight: 700;
      font-size: 14px;
      text-transform: uppercase;
      cursor: pointer;
    }
    .comp-subheader-action .action-buttons {
      display: flex;
      gap: 10px;
    }
    .comp-subheader-action .btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      border: none;
      border-radius: 3px;
      color: #ffffff;
      font-weight: 700;
      font-size: 14px;
      cursor: pointer;
      text-transform: uppercase;
    }
    .comp-subheader-action .btn-schedule {
      background-color: var(--primary-color);
    }
    .comp-subheader-action .btn-call {
      background-color: var(--secondary-color);
    }
    
    @media (max-width: 768px) {
      .comp-subheader-action {
        flex-direction: column;
        gap: 15px;
        align-items: stretch;
      }
      .comp-subheader-action .action-buttons {
        display: grid;
        grid-template-columns: 1fr 1fr;
      }
      .comp-subheader-action .btn {
        justify-content: center;
      }
    }
  </style>
  
  <div class="location-group">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#da291c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3"></circle>
    </svg>
    <span>Find Your Local Plumber</span>
  </div>
  
  <div class="action-buttons">
    <button class="btn btn-schedule">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
      </svg>
      Schedule
    </button>
    <button class="btn btn-call">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
      </svg>
      Call
    </button>
  </div>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen
- **Tags:** hero-image, local-search, direct-response
- **Reusability:** medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --bg-color: #eceef6;
      --text-primary: #2a1768;
      --text-accent: #da291c;
      --font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 40px 20px 0;
      display: flex;
      flex-direction: row;
      align-items: flex-end;
      font-family: var(--font-family);
      position: relative;
      overflow: hidden;
    }
    .comp-hero-section .hero-image {
      flex: 1;
      max-width: 45%;
      display: flex;
      align-items: flex-end;
    }
    .comp-hero-section .hero-image img {
      width: 100%;
      height: auto;
      display: block;
    }
    .comp-hero-section .hero-content {
      flex: 1;
      padding-bottom: 40px;
      padding-left: 20px;
    }
    .comp-hero-section .headline {
      color: var(--text-primary);
      font-size: 32px;
      font-weight: 700;
      line-height: 1.2;
      margin: 0 0 30px 0;
      text-transform: uppercase;
      max-width: 400px;
    }
    .comp-hero-section .action-card {
      background: #ffffff;
      padding: 30px;
      border-radius: 3px;
      box-shadow: 0 4px 16px rgba(42, 23, 104, 0.08);
      max-width: 400px;
    }
    .comp-hero-section .card-title {
      color: var(--text-accent);
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 5px 0;
    }
    .comp-hero-section .phone-number {
      color: var(--text-primary);
      font-size: 40px;
      font-weight: 700;
      margin: 0 0 20px 0;
      line-height: 1;
    }
    .comp-hero-section .search-label {
      color: #212529;
      font-size: 18px;
      font-weight: 700;
      margin: 0 0 10px 0;
      display: block;
    }
    .comp-hero-section .search-form {
      display: flex;
    }
    .comp-hero-section .zip-input {
      flex: 1;
      padding: 15px;
      border: 1px solid #dee2e6;
      border-right: none;
      border-radius: 3px 0 0 3px;
      font-size: 16px;
    }
    .comp-hero-section .submit-btn {
      background-color: var(--text-primary);
      color: #ffffff;
      border: none;
      padding: 0 20px;
      border-radius: 0 3px 3px 0;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    @media (max-width: 768px) {
      .comp-hero-section {
        flex-direction: column;
        align-items: center;
        padding-top: 30px;
      }
      .comp-hero-section .hero-image {
        max-width: 80%;
        order: 2;
      }
      .comp-hero-section .hero-content {
        order: 1;
        padding-left: 0;
        padding-bottom: 20px;
        width: 100%;
      }
      .comp-hero-section .headline {
        font-size: 28px;
        text-align: center;
        margin: 0 auto 20px auto;
      }
      .comp-hero-section .action-card {
        margin: 0 auto;
        width: 100%;
      }
    }
  </style>
  
  <div class="hero-image">
    <img src="/api/placeholder/400/500" alt="Professional Plumber" />
  </div>
  
  <div class="hero-content">
    <h1 class="headline">THE PLUMBING EXPERTS YOU'VE TRUSTED FOR OVER 90 YEARS</h1>
    
    <div class="action-card">
      <h2 class="card-title">Call Us Now!</h2>
      <div class="phone-number">800-768-6911</div>
      
      <label class="search-label">Find Your Local Plumber</label>
      <div class="search-form">
        <input type="text" class="zip-input" placeholder="Enter ZIP, City or Postal Code" />
        <button class="submit-btn" aria-label="Search">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
    </div>
  </div>
</div>
```

### Emergency Banner
- **Category:** Emergency Callout
- **Position:** mid page
- **Conversion Function:** urgency
- **Tags:** cta-banner, full-width
- **Reusability:** high

```html
<div class="comp-emergency-banner">
  <style>
    .comp-emergency-banner {
      --bg-color: #da291c;
      --text-color: #ffffff;
      --font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 15px 20px;
      text-align: center;
      font-family: var(--font-family);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }
    .comp-emergency-banner .banner-text {
      color: var(--text-color);
      font-size: 16px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .comp-emergency-banner svg {
      stroke: var(--text-color);
    }
  </style>
  
  <span class="banner-text">FAST, FRIENDLY AND PROFESSIONAL SERVICE. SCHEDULE NOW!</span>
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
</div>
```

### Services Section
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** service-list, angled-background
- **Reusability:** medium

```html
<div class="comp-services-section">
  <style>
    .comp-services-section {
      --bg-light: #eceef6;
      --bg-dark: #2a1768;
      --text-dark: #212529;
      --text-primary: #2a1768;
      --font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-light);
      position: relative;
      padding: 60px 20px;
      font-family: var(--font-family);
      overflow: hidden;
    }
    .comp-services-section::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 100%;
      height: 300px;
      background-color: var(--bg-dark);
      clip-path: polygon(0 0, 100% 0, 100% 100%, 0 30%);
      z-index: 0;
    }
    .comp-services-section .container {
      position: relative;
      z-index: 1;
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-services-section .section-title {
      color: #ffffff;
      font-size: 40px;
      font-weight: 700;
      margin: 0 0 40px 0;
      text-transform: uppercase;
    }
    .comp-services-section .service-card {
      background: #ffffff;
      padding: 30px;
      margin-bottom: 20px;
      border-radius: 3px;
      display: flex;
      align-items: flex-start;
      gap: 30px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.05);
    }
    .comp-services-section .icon-placeholder {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      border: 3px solid var(--bg-dark);
      flex-shrink: 0;
    }
    .comp-services-section .card-content {
      flex: 1;
    }
    .comp-services-section .card-title {
      color: var(--text-dark);
      font-size: 22px;
      font-weight: 700;
      margin: 0 0 10px 0;
    }
    .comp-services-section .card-desc {
      color: #393939;
      font-size: 16px;
      line-height: 1.5;
      margin: 0 0 20px 0;
    }
    .comp-services-section .card-link {
      color: var(--text-primary);
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    
    @media (max-width: 768px) {
      .comp-services-section::before {
        height: 200px;
        clip-path: polygon(0 0, 100% 0, 100% 100%, 0 50%);
      }
      .comp-services-section .service-card {
        flex-direction: column;
        align-items: center;
        text-align: center;
        padding: 20px;
      }
      .comp-services-section .card-link {
        justify-content: center;
      }
    }
  </style>
  
  <div class="container">
    <h2 class="section-title">OUR SERVICES</h2>
    
    <div class="service-card">
      <div class="icon-placeholder"></div>
      <div class="card-content">
        <h3 class="card-title">Water Damage</h3>
        <p class="card-desc">Our teams are equipped with state-of-the-art water extraction and cleanup equipment.</p>
        <a href="#" class="card-link">EXPLORE THIS SERVICE <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></a>
      </div>
    </div>
    
    <div class="service-card">
      <div class="icon-placeholder"></div>
      <div class="card-content">
        <h3 class="card-title">Water Heaters</h3>
        <p class="card-desc">Trust [Company] for repair and replacement of gas, electric and tankless water heaters.</p>
        <a href="#" class="card-link">EXPLORE THIS SERVICE <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></a>
      </div>
    </div>
    
    <div class="service-card">
      <div class="icon-placeholder"></div>
      <div class="card-content">
        <h3 class="card-title">Emergency Plumber</h3>
        <p class="card-desc">Our plumbers are ready to go for emergencies</p>
        <a href="#" class="card-link">EMERGENCY PLUMBER <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></a>
      </div>
    </div>
    
    <div class="service-card">
      <div class="icon-placeholder"></div>
      <div class="card-content">
        <h3 class="card-title">Drain Cleaning</h3>
        <p class="card-desc">Powerful drain cleaning to clear clogs and restore flow</p>
        <a href="#" class="card-link">DRAIN CLEANING <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></a>
      </div>
    </div>
  </div>
</div>
```

### Value Proposition Section
- **Category:** Value Proposition
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** features, text-heavy
- **Reusability:** medium

```html
<div class="comp-value-prop">
  <style>
    .comp-value-prop {
      --bg-color: #ffffff;
      --text-primary: #2a1768;
      --text-body: #212529;
      --font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 60px 20px;
      font-family: var(--font-family);
    }
    .comp-value-prop .container {
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-value-prop .section-title {
      color: var(--text-primary);
      font-size: 40px;
      font-weight: 700;
      margin: 0 0 10px 0;
      text-transform: uppercase;
    }
    .comp-value-prop .section-subtitle {
      color: var(--text-body);
      font-size: 16px;
      font-weight: 700;
      margin: 0 0 40px 0;
      text-transform: uppercase;
    }
    .comp-value-prop .feature-item {
      margin-bottom: 30px;
    }
    .comp-value-prop .feature-title {
      color: var(--text-primary);
      font-size: 18px;
      font-weight: 700;
      margin: 0 0 10px 0;
      text-transform: uppercase;
      display: inline-block;
      border-bottom: 2px solid var(--text-primary);
      padding-bottom: 2px;
    }
    .comp-value-prop .feature-desc {
      color: var(--text-body);
      font-size: 16px;
      line-height: 1.5;
      margin: 0;
    }
    .comp-value-prop .feature-link {
      color: var(--text-primary);
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
  </style>
  
  <div class="container">
    <h2 class="section-title">LEAVE PLUMBING TO THE PROS</h2>
    <p class="section-subtitle">BECAUSE WITH [COMPANY], YOU GET MORE THAN A GUARANTEE.</p>
    
    <div class="feature-item">
      <h3 class="feature-title">REPUTATION</h3>
      <p class="feature-desc">Highly-trained professionals since 1935. A job done right by the original experts.</p>
    </div>
    
    <div class="feature-item">
      <h3 class="feature-title">TRANSPARENCY</h3>
      <p class="feature-desc">Free onsite estimates. No hidden or extra charges for plumbing or drain service on holidays, nights, and weekends.</p>
    </div>
    
    <div class="feature-item">
      <h3 class="feature-title">EFFICIENCY</h3>
      <p class="feature-desc">Same-day and emergency service 365 days a year.</p>
    </div>
    
    <div class="feature-item">
      <h3 class="feature-title">QUALITY</h3>
      <p class="feature-desc">Full-service plumbing, drain cleaning, and water cleanup - using state-of-the-art diagnostics and equipment.</p>
    </div>
    
    <div class="feature-item">
      <a href="#" class="feature-link">
        <h3 class="feature-title">FINANCING</h3>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
      </a>
      <p class="feature-desc">Get it fixed today and take time to pay. Special financing options available.</p>
    </div>
  </div>
</div>
```

### FAQ Section
- **Category:** FAQ Callout
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** direct-response, centered-content
- **Reusability:** high

```html
<div class="comp-faq-section">
  <style>
    .comp-faq-section {
      --bg-color: #eceef6;
      --text-primary: #2a1768;
      --text-body: #212529;
      --font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 60px 20px;
      font-family: var(--font-family);
      text-align: center;
    }
    .comp-faq-section .container {
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-faq-section .section-title {
      color: var(--text-primary);
      font-size: 40px;
      font-weight: 700;
      margin: 0 0 20px 0;
      text-transform: uppercase;
      line-height: 1.1;
    }
    .comp-faq-section .section-desc {
      color: var(--text-body);
      font-size: 20px;
      line-height: 1.5;
      margin: 0 auto 30px auto;
      max-width: 600px;
    }
    .comp-faq-section .btn {
      background-color: var(--text-primary);
      color: #ffffff;
      border: none;
      padding: 15px 30px;
      font-size: 16px;
      font-weight: 700;
      border-radius: 3px;
      cursor: pointer;
      text-transform: uppercase;
      display: inline-block;
      text-decoration: none;
    }
  </style>
  
  <div class="container">
    <h2 class="section-title">YOU HAVE QUESTIONS,<br>WE HAVE ANSWERS.</h2>
    <p class="section-desc">Read our most frequently asked questions for your plumbing needs, or watch our latest videos</p>
    <a href="#" class="btn">READ OUR FAQS</a>
  </div>
</div>
```

### Video Section
- **Category:** Media Gallery
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** video-thumbnails
- **Reusability:** medium

```html
<div class="comp-video-section">
  <style>
    .comp-video-section {
      --bg-color: #ffffff;
      --text-primary: #2a1768;
      --btn-color: #da291c;
      --font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 60px 20px;
      font-family: var(--font-family);
      text-align: center;
    }
    .comp-video-section .container {
      max-width: 1000px;
      margin: 0 auto;
    }
    .comp-video-section .section-title {
      color: var(--text-primary);
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 40px 0;
      text-transform: uppercase;
    }
    .comp-video-section .video-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
      margin-bottom: 40px;
    }
    .comp-video-section .video-card {
      text-align: left;
    }
    .comp-video-section .video-thumbnail {
      background-color: #f8f9fa;
      aspect-ratio: 16/9;
      border-radius: 3px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 15px;
      position: relative;
      border: 1px solid #dee2e6;
    }
    .comp-video-section .play-icon {
      width: 40px;
      height: 40px;
      background-color: rgba(255,255,255,0.8);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-video-section .video-title {
      color: var(--text-primary);
      font-size: 16px;
      font-weight: 700;
      text-transform: uppercase;
      margin: 0;
    }
    .comp-video-section .btn {
      background-color: var(--btn-color);
      color: #ffffff;
      border: none;
      padding: 15px 30px;
      font-size: 16px;
      font-weight: 700;
      border-radius: 3px;
      cursor: pointer;
      text-transform: uppercase;
      display: inline-block;
      text-decoration: none;
    }
    
    @media (max-width: 768px) {
      .comp-video-section .video-grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
  
  <div class="container">
    <h2 class="section-title">WATCH. LEARN. FIX. DOWNLOAD OUR MOBILE APP!</h2>
    
    <div class="video-grid">
      <div class="video-card">
        <div class="video-thumbnail">
          <div class="play-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#2a1768" stroke="none">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
          </div>
        </div>
        <h3 class="video-title">TIPS ON MAINTAINING A SUMP PUMP</h3>
      </div>
      
      <div class="video-card">
        <div class="video-thumbnail">
          <div class="play-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#2a1768" stroke="none">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
          </div>
        </div>
        <h3 class="video-title">[COMPANY] | WE DO BOTH SEQUEL</h3>
      </div>
    </div>
    
    <a href="#" class="btn">EXPLORE VIDEOS</a>
  </div>
</div>
```

### Testimonials Section
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** google-reviews, cards
- **Reusability:** high

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-color: #f8f8f8;
      --text-primary: #2a1768;
      --text-body: #393939;
      --font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 60px 20px;
      font-family: var(--font-family);
      text-align: center;
    }
    .comp-testimonials .container {
      max-width: 1000px;
      margin: 0 auto;
    }
    .comp-testimonials .reviews-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
      margin-bottom: 40px;
      text-align: left;
    }
    .comp-testimonials .review-card {
      background: #ffffff;
      padding: 30px;
      border-radius: 3px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.05);
    }
    .comp-testimonials .card-header {
      display: flex;
      align-items: center;
      gap: 15px;
      margin-bottom: 15px;
    }
    .comp-testimonials .google-icon {
      width: 24px;
      height: 24px;
    }
    .comp-testimonials .stars {
      display: flex;
      gap: 5px;
      color: #fbbc05;
    }
    .comp-testimonials .review-text {
      color: var(--text-body);
      font-size: 16px;
      line-height: 1.5;
      margin: 0;
    }
    .comp-testimonials .more-link {
      color: var(--text-primary);
      font-size: 16px;
      font-weight: 700;
      text-decoration: none;
      text-transform: uppercase;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    
    @media (max-width: 768px) {
      .comp-testimonials .reviews-grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
  
  <div class="container">
    <div class="reviews-grid">
      <div class="review-card">
        <div class="card-header">
          <svg class="google-icon" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          <div class="stars">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
          </div>
        </div>
        <p class="review-text">The technician was polite and took care of a simple water heater problem and Took the time to explain things to me. I am very pleased</p>
      </div>
      
      <div class="review-card">
        <div class="card-header">
          <svg class="google-icon" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          <div class="stars">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
          </div>
        </div>
        <p class="review-text">Louis was very professional and got our plumbing working...</p>
      </div>
    </div>
    
    <a href="#" class="more-link">MORE FROM OUR CUSTOMERS <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></a>
  </div>
</div>
```

### Careers Banner
- **Category:** CTA Banner
- **Position:** below fold
- **Conversion Function:** recruitment
- **Tags:** full-width, centered
- **Reusability:** high

```html
<div class="comp-careers-banner">
  <style>
    .comp-careers-banner {
      --bg-color: #2a1768;
      --text-color: #ffffff;
      --btn-color: #da291c;
      --font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 60px 20px;
      text-align: center;
      font-family: var(--font-family);
    }
    .comp-careers-banner .headline {
      color: var(--text-color);
      font-size: 32px;
      font-weight: 400;
      margin: 0 0 10px 0;
      text-transform: uppercase;
    }
    .comp-careers-banner .subheadline {
      color: var(--text-color);
      font-size: 40px;
      font-weight: 700;
      margin: 0 0 30px 0;
    }
    .comp-careers-banner .btn {
      background-color: var(--btn-color);
      color: #ffffff;
      border: none;
      padding: 15px 30px;
      font-size: 16px;
      font-weight: 700;
      border-radius: 3px;
      cursor: pointer;
      text-transform: uppercase;
      display: inline-block;
      text-decoration: none;
    }
  </style>
  
  <h2 class="headline">THE BUCK$ START HERE.</h2>
  <h3 class="subheadline">Plumbers Wanted!</h3>
  <a href="#" class="btn">CAREER OPPORTUNITIES</a>
</div>
```

### Footer Logo Area
- **Category:** Brand Element
- **Position:** below fold
- **Conversion Function:** credibility
- **Tags:** logo, slogan
- **Reusability:** low

```html
<div class="comp-footer-logo-area">
  <style>
    .comp-footer-logo-area {
      background-color: #ffffff;
      padding: 60px 20px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .comp-footer-logo-area img {
      max-width: 300px;
      height: auto;
    }
  </style>
  
  <img src="/api/placeholder/300/100" alt="And Away Go Troubles Down the Drain" />
</div>
```

### Footer Links & Info
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation
- **Tags:** links, social, legal
- **Reusability:** high

```html
<div class="comp-footer-main">
  <style>
    .comp-footer-main {
      --bg-color: #eceef6;
      --text-color: #212529;
      --font

---

## Page: Wide-Dark.Png

```html
<div class="comp-app-promo">
  <style>
    .comp-app-promo {
      --bg: #eceef6;
      --text: #212529;
      --border: #dee2e6;
      background-color: var(--bg);
      color: var(--text);
      font-family: system-ui, -apple-system, sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 10px 20px;
      font-size: 14px;
      border-bottom: 1px solid var(--border);
      position: relative;
    }
    .comp-app-promo .close-btn {
      position: absolute;
      left: 20px;
      background: none;
      border: none;
      cursor: pointer;
      font-size: 16px;
      color: var(--text);
    }
    .comp-app-promo .content {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    .comp-app-promo .app-icon {
      width: 24px;
      height: 24px;
      background-color: #2a1768;
      border-radius: 4px;
      display: flex;
      justify-content: center;
      align-items: center;
      color: white;
      font-weight: bold;
      font-size: 10px;
    }
    .comp-app-promo .download-btn {
      background: transparent;
      border: 1px solid #2a1768;
      color: #2a1768;
      padding: 5px 15px;
      border-radius: 3px;
      text-transform: uppercase;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      text-decoration: none;
    }
  </style>
  <button class="close-btn">✕</button>
  <div class="content">
    <div class="app-icon">APP</div>
    <span>Get the [Company Name] App</span>
    <a href="#" class="download-btn">Download</a>
  </div>
</div>
```

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #da291c;
      --secondary: #2a1768;
      --text-main: #212529;
      --text-light: #767676;
      background-color: #

---

## Page: Wide-Light.Png

### [Top App Promo Banner]
- **Category:** Top Banner
- **Position:** above fold
- **Conversion Function:** direct-response
- **Tags:** app-promo, sticky-top, mobile-app
- **Reusability:** high

```html
<div class="comp-top-banner">
  <style>
    .comp-top-banner {
      --bg: #eceef6;
      --text: #212529;
      --border: #c8c8c8;
      --btn-border: #2a1768;
      --btn-text: #2a1768;
      font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      border-bottom: 1px solid var(--border);
      padding: 10px 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 14px;
      position: relative;
      width: 100%;
      box-sizing: border-box;
    }
    .comp-top-banner .close-btn {
      position: absolute;
      left: 20px;
      background: none;
      border: none;
      cursor: pointer;
      font-size: 16px;
      color: var(--text);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 5px;
    }
    .comp-top-banner .content {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    .comp-top-banner .icon {
      width: 28px;
      height: 28px;
      background-color: #000000;
      border-radius: 6px;
      display: flex;
      justify-content: center;
      align-items: center;
      color: #ffffff;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
    }
    .comp-top-banner .text {
      color: var(--text);
      font-weight: 500;
    }
    .comp-top-banner .download-btn {
      border: 1px solid var(--btn-border);
      background: transparent;
      color: var(--btn-text);
      padding: 6px 16px;
      border-radius: 3px;
      text-transform: uppercase;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.2s ease;
    }
    .comp-top-banner .download-btn:hover {
      background-color: var(--btn-border);
      color: #ffffff;
    }
    @media (max-width: 768px) {
      .comp-top-banner .text { display: none; }
    }
  </style>
  <button class="close-btn" aria-label="Close banner">
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
  </button>
  <div class="content">
    <div class="icon">APP</div>
    <span class="text">Get the [Company Name] App</span>
    <a href="#" class="download-btn">Download</a>
  </div>
</div>
```

### [Main Header & Navigation]
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, lead-gen
- **Tags:** logo, nav-menu, search, location, click-to-call, schedule-btn
- **Reusability:** high

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary: #da291c;
      --secondary: #2a1768;
      --text-main: #212529;
      --text-light: #767676;
      --bg-white: #ffffff;
      --border-light: #dee2e6;
      font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-white);
      width: 100%;
      box-sizing: border-box;
    }
    .comp-header * { box-sizing: border-box; }
    .comp-header .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 40px;
    }
    
    /* Top Bar */
    .comp-header .top-bar {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      padding: 10px 0;
      gap: 20px;
      font-size: 12px;
    }
    .comp-header .top-links {
      display: flex;
      gap: 20px;
    }
    .comp-header .top-links a {
      color: var(--text-main);
      text-decoration: none;
      font-weight: 400;
    }
    .comp-header .top-links a:hover { color: var(--primary); }
    .comp-header .search-box {
      display: flex;
      border: 1px solid var(--border-light);
      border-radius: 3px;
      overflow: hidden;
      width: 250px;
    }
    .comp-header .search-box input {
      border: none;
      padding: 8px 12px;
      outline: none;
      font-size: 12px;
      flex: 1;
      color: var(--text-main);
    }
    .comp-header .search-box input::placeholder { color: var(--text-light); }
    .comp-header .search-box button {
      background: none;
      border: none;
      padding: 8px 12px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-header .search-box button svg { width: 14px; height: 14px; fill: var(--text-main); }

    /* Main Nav */
    .comp-header .main-nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 0;
    }
    .comp-header .logo-container {
      display: flex;
      flex-direction: column;
      text-decoration: none;
    }
    .comp-header .logo-main {
      font-size: 32px;
      font-weight: 900;
      color: var(--secondary);
      text-transform: uppercase;
      font-style: italic;
      line-height: 1;
      letter-spacing: -1px;
    }
    .comp-header .logo-main span { color: var(--primary); }
    .comp-header .logo-sub {
      font-size: 10px;
      color: var(--secondary);
      font-weight: 700;
      letter-spacing: 1.5px;
      margin-top: 4px;
    }
    .comp-header .nav-links {
      display: flex;
      gap: 30px;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
    }
    .comp-header .nav-links a {
      color: var(--secondary);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 6px;
      transition: color 0.2s;
    }
    .comp-header .nav-links a:hover { color: var(--primary); }
    .comp-header .nav-links svg { width: 10px; height: 10px; fill: currentColor; }

    /* Sub Bar */
    .comp-header .sub-bar-wrapper {
      border-top: 1px solid var(--border-light);
      border-bottom: 1px solid var(--border-light);
      background-color: var(--bg-white);
    }
    .comp-header .sub-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px 0;
    }
    .comp-header .location {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 14px;
      font-weight: 700;
      color: var(--secondary);
      text-transform: uppercase;
      cursor: pointer;
    }
    .comp-header .location svg { fill: var(--primary); width: 18px; height: 18px; }
    .comp-header .actions {
      display: flex;
      gap: 15px;
    }
    .comp-header .btn {
      padding: 12px 24px;
      border-radius: 3px;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      border: none;
      transition: opacity 0.2s;
    }
    .comp-header .btn:hover { opacity: 0.9; }
    .comp-header .btn-schedule {
      background-color: var(--primary);
      color: #ffffff;
    }
    .comp-header .btn-call {
      background-color: var(--secondary);
      color: #ffffff;
    }
    .comp-header .btn svg { width: 16px; height: 16px; fill: currentColor; }

    @media (max-width: 1024px) {
      .comp-header .nav-links { display: none; }
      .comp-header .top-bar { display: none; }
    }
    @media (max-width: 768px) {
      .comp-header .sub-bar { flex-direction: column; gap: 15px; align-items: flex-start; }
      .comp-header .actions { width: 100%; justify-content: space-between; }
      .comp-header .btn { padding: 12px 15px; font-size: 12px; }
    }
  </style>

  <div class="container">
    <div class="top-bar">
      <div class="top-links">
        <a href="#">Careers</a>
        <a href="#">Contact Us</a>
        <a href="#">Resources</a>
      </div>
      <div class="search-box">
        <input type="text" placeholder="How can we help you today?">
        <button aria-label="Search">
          <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        </button>
      </div>
    </div>

    <div class="main-nav">
      <a href="#" class="logo-container">
        <div class="logo-main">[COMPANY]<span>-ROOTER</span></div>
        <div class="logo-sub">PLUMBING & WATER CLEANUP</div>
      </a>
      <nav class="nav-links">
        <a href="#">Locations</a>
        <a href="#">Plumbing <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
        <a href="#">Drains <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
        <a href="#">Commercial <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
        <a href="#">Water Quality <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
        <a href="#">Water Damage <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
        <a href="#">Coupons</a>
      </nav>
    </div>
  </div>

  <div class="sub-bar-wrapper">
    <div class="container sub-bar">
      <div class="location">
        <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
        Find Your Local Plumber
      </div>
      <div class="actions">
        <a href="#" class="btn btn-schedule">
          <svg viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/></svg>
          Schedule
        </a>
        <a href="tel:8007686911" class="btn btn-call">
          <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
          Call 800-768-6911
        </a>
      </div>
    </div>
  </div>
</div>
```

### [Hero Section]
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen, trust-building
- **Tags:** hero-image, headline, phone-number, zip-search, local-seo
- **Reusability:** medium

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --bg: #eceef6;
      --primary: #da291c;
      --secondary: #2a1768;
      --text: #212529;
      background-color: var(--bg);
      padding: 60px 40px;
      display: flex;
      justify-content: center;
      align-items: center;
      font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      width: 100%;
      box-sizing: border-box;
      overflow: hidden;
    }
    .comp-hero * { box-sizing: border-box; }
    .comp-hero .container {
      max-width: 1200px;
      width: 100%;
      display: flex;
      gap: 60px;
      align-items: center;
    }
    .comp-hero .image-col {
      flex: 1;
      display: flex;
      justify-content: flex-end;
      position: relative;
    }
    .comp-hero .image-col img {
      max-width: 120%;
      height: auto;
      margin-left: -20%; /* Pull image left to match layout */
      display: block;
    }
    .comp-hero .text-col {
      flex: 1;
      padding-right: 40px;
    }
    .comp-hero h1 {
      font-size: 32px;
      color: var(--secondary);
      text-transform: uppercase;
      margin-bottom: 20px;
      line-height: 1.2;
      font-weight: 700;
      letter-spacing: 0.5px;
    }
    .comp-hero .call-now {
      font-size: 24px;
      color: var(--primary);
      font-weight: 700;
      margin-bottom: 5px;
      text-transform: uppercase;
    }
    .comp-hero .phone {
      font-size: 55px;
      color: var(--secondary);
      font-weight: 700;
      margin-bottom: 35px;
      line-height: 1;
      display: block;
      text-decoration: none;
    }
    .comp-hero .form-label {
      font-size: 18px;
      color: var(--text);
      font-weight: 700;
      margin-bottom: 12px;
      display: block;
    }
    .comp-hero .zip-form {
      display: flex;
      max-width: 450px;
      box-shadow: rgba(0, 0, 0, 0.1) 0px 2px 4px 0px;
      border-radius: 3px;
      overflow: hidden;
    }
    .comp-hero .zip-form input {
      flex: 1;
      padding: 16px 20px;
      border: 1px solid var(--secondary);
      border-right: none;
      font-size: 16px;
      outline: none;
      color: var(--text);
    }
    .comp-hero .zip-form input::placeholder { color: #767676; }
    .comp-hero .zip-form button {
      background-color: var(--secondary);
      color: #ffffff;
      border: none;
      padding: 0 25px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s;
    }
    .comp-hero .zip-form button:hover { background-color: #1a0e40; }
    .comp-hero .zip-form button svg {
      fill: #ffffff;
      width: 24px;
      height: 24px;
    }

    @media (max-width: 992px) {
      .comp-hero .container { flex-direction: column; text-align: center; gap: 40px; }
      .comp-hero .image-col { justify-content: center; order: 2; }
      .comp-hero .image-col img { max-width: 100%; margin-left: 0; }
      .comp-hero .text-col { order: 1; padding-right: 0; display: flex; flex-direction: column; align-items: center; }
      .comp-hero h1 { font-size: 28px; }
      .comp-hero .phone { font-size: 45px; }
    }
    @media (max-width: 480px) {
      .comp-hero .phone { font-size: 36px; }
      .comp-hero .zip-form { flex-direction: column; width: 100%; }
      .comp-hero .zip-form input { border-right: 1px solid var(--secondary); border-bottom: none; }
      .comp-hero .zip-form button { padding: 15px; }
    }
  </style>
  <div class="container">
    <div class="image-col">
      <!-- Placeholder for the van and plumber image -->
      <img src="https://placehold.co/800x600/eceef6/2a1768?text=Service+Van+%26+Technician" alt="Professional Plumber with Branded Service Van">
    </div>
    <div class="text-col">
      <h1>The Plumbing Experts You've Trusted For Over 90 Years</h1>
      <div class="call-now">Call Us Now!</div>
      <a href="tel:8007686911" class="phone">800-768-6911</a>
      
      <label class="form-label">Find Your Local Plumber</label>
      <form class="zip-form" action="#" method="GET">
        <input type="text" placeholder="Enter ZIP, City or Postal Code" required>
        <button type="submit" aria-label="Search Location">
          <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
        </button>
      </form>
    </div>
  </div>
</div>
```

### [Emergency Banner]
- **Category:** Emergency Callout
- **Position:** mid page
- **Conversion Function:** urgency
- **Tags:** banner, alert, cta
- **Reusability:** high

```html
<div class="comp-emergency-banner">
  <style>
    .comp-emergency-banner {
      --primary: #da291c;
      --text-white: #ffffff;
      background-color: var(--primary);
      padding: 15px 20px;
      text-align: center;
      font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      width: 100%;
      box-sizing: border-box;
    }
    .comp-emergency-banner a {
      color: var(--text-white);
      text-decoration: none;
      font-size: 16px;
      font-weight: 700;
      text-transform: uppercase;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      letter-spacing: 0.5px;
    }
    .comp-emergency-banner a:hover { text-decoration: underline; }
    .comp-emergency-banner svg {
      fill: var(--text-white);
      width: 18px;
      height: 18px;
    }
  </style>
  <a href="#">
    Fast, friendly and professional service. Schedule now!
    <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
  </a>
</div>
```

### [Services Grid]
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** service-cards, icons, grid-layout
- **Reusability:** medium

```html
<div class="comp-services">
  <style>
    .comp-services {
      --secondary: #2a1768;
      --bg-white: #ffffff;
      --text-main: #212529;
      --text-light: #767676;
      --shadow: rgba(0, 0, 0, 0.1) 0px 6px 12px 0px;
      font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      position: relative;
      width: 100%;
      box-sizing: border-box;
      padding-bottom: 80px;
    }
    .comp-services * { box-sizing: border-box; }
    
    /* Diagonal Background Split */
    .comp-services .bg-split {
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 65%;
      background-color: var(--secondary);
      clip-path: polygon(0 0, 100% 0, 100% 100%, 0 85%);
      z-index: 0;
    }
    
    .comp-services .container {
      position: relative;
      z-index: 1;
      max-width: 1400px;
      margin: 0 auto;
      padding: 60px 40px 0;
    }
    
    .comp-services h2 {
      color: var(--bg-white);
      font-size: 34px;
      font-weight: 700;
      text-transform: uppercase;
      margin-bottom: 60px;
      text-align: left;
      padding-left: 20px;
    }
    
    .comp-services .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 30px;
    }
    
    .comp-services .card {
      background-color: var(--bg-white);
      border-radius: 3px;
      padding: 40px 30px 30px;
      text-align: center;
      box-shadow: var(--shadow);
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      height: 100%;
    }
    
    .comp-services .icon-wrapper {
      width: 90px;
      height: 90px;
      background-color: var(--bg-white);
      border-radius: 50%;
      border: 3px solid var(--secondary);
      display: flex;
      justify-content: center;
      align-items: center;
      position: absolute;
      top: -45px;
      left: 50%;
      transform: translateX(-50%);
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }
    .comp-services .icon-wrapper img { width: 50px; height: 50px; }
    
    .comp-services .card-title {
      font-size: 22px;
      font-weight: 700;
      color: var(--text-main);
      margin: 30px 0 15px;
    }
    
    .comp-services .card-desc {
      font-size: 14px;
      color: var(--text-light);
      line-height: 1.5;
      margin-bottom: 30px;
      flex-grow: 1;
    }
    
    .comp-services .card-link {
      color: var(--secondary);
      text-decoration: none;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      gap: 5px;
      transition: color 0.2s;
    }
    .comp-services .card-link:hover { color: #da291c; }
    .comp-services .card-link svg { fill: currentColor; width: 16px; height: 16px; }

    @media (max-width: 1024px) {
      .comp-services .grid { grid-template-columns: repeat(2, 1fr); gap: 60px 30px; }
      .comp-services .bg-split { height: 75%; clip-path: polygon(0 0, 100% 0, 100% 100%, 0 90%); }
    }
    @media (max-width: 600px) {
      .comp-services .grid { grid-template-columns: 1fr; gap: 60px 20px; }
      .comp-services .bg-split { height: 85%; clip-path: polygon(0 0, 100% 0, 100% 100%, 0 95%); }
      .comp-services h2 { text-align: center; padding-left: 0; }
    }
  </style>
  
  <div class="bg-split"></div>
  
  <div class="container">
    <h2>Our Services</h2>
    <div class="grid">
      <!-- Card 1 -->
      <div class="card">
        <div class="icon-wrapper">
          <img src="https://placehold.co/100x100/transparent/2a1768?text=Drop" alt="Water Damage Icon">
        </div>
        <h3 class="card-title">Water Damage</h3>
        <p class="card-desc">Our teams are equipped with state-of-the-art water extraction and cleanup equipment.</p>
        <a href="#" class="card-link">Explore This Service <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg></a>
      </div>
      
      <!-- Card 2 -->
      <div class="card">
        <div class="icon-wrapper">
          <img src="https://placehold.co/100x100/transparent/2a1768?text=Heater" alt="Water Heaters Icon">
        </div>
        <h3 class="card-title">Water Heaters</h3>
        <p class="card-desc">Trust [Company Name] for repair and replacement of gas, electric and tankless water heaters.</p>
        <a href="#" class="card-link">Explore This Service <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg></a>
      </div>
      
      <!-- Card 3 -->
      <div class="card">
        <div class="icon-wrapper">
          <img src="https://placehold.co/100x100/transparent/2a1768?text=Alert" alt="Emergency Plumber Icon">
        </div>
        <h3 class="card-title">Emergency Plumber</h3>
        <p class="card-desc">Our plumbers are ready to go for emergencies</p>
        <a href="#" class="card-link">Emergency Plumber <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg></a>
      </div>
      
      <!-- Card 4 -->
      <div class="card">
        <div class="icon-wrapper">
          <img src="https://placehold.co/100x100/transparent/2a1768?text=Pipe" alt="Drain Cleaning Icon">
        </div>
        <h3 class="card-title">Drain Cleaning</h3>
        <p class="card-desc">Powerful drain cleaning to clear clogs and restore flow</p>
        <a href="#" class="card-link">Drain Cleaning <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg></a>
      </div>
    </div>
  </div>
</div>
```

### [Value Proposition]
- **Category:** Trust-Building
- **Position:** mid page
- **Conversion Function:** credibility
- **Tags:** list, benefits, guarantees
- **Reusability:** medium

```html
<div class="comp-value-prop">
  <style>
    .comp-value-prop {
      --secondary: #2a1768;
      --primary: #da291c;
      --text-main: #212529;
      --bg-white: #ffffff;
      font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-white);
      padding: 80px 40px;
      width: 100%;
      box-sizing: border-box;
    }
    .comp-value-prop * { box-sizing: border-box; }
    .comp-value-prop .container {
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-value-prop h2 {
      font-size: 40px;
      color: var(--secondary);
      font-weight: 700;
      text-transform: uppercase;
      margin-bottom: 10px;
      line-height: 1.1;
    }
    .comp-value-prop .subtitle {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-main);
      text-transform: uppercase;
      margin-bottom: 40px;
      letter-spacing: 0.5px;
    }
    .comp-value-prop .list {
      display: flex;
      flex-direction: column;
      gap: 25px;
    }
    .comp-value-prop .item-title {
      font-size: 18px;
      font-weight: 700;
      color: var(--secondary);
      text-transform: uppercase;
      border-bottom: 2px solid var(--primary);
      display: inline-block;
      padding-bottom: 2px;
      margin-bottom: 8px;
    }
    .comp-value-prop .item-desc {
      font-size: 16px;
      color: var(--text-main);
      line-height: 1.5;
      margin: 0;
    }
    .comp-value-prop .item-link {
      color: var(--secondary);
      text-decoration: none;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .comp-value-prop .item-link svg { fill: currentColor; width: 16px; height: 16px; }
    
    @media (max-width: 768px) {
      .comp-value-prop h2 { font-size: 32px; }
    }
  </style>
  <div class="container">
    <h2>Leave Plumbing To The Pros</h2>
    <div class="subtitle">Because with [Company Name], you get more than a guarantee.</div>
    
    <div class="list">
      <div class="item">
        <div class="item-title">Reputation</div>
        <p class="item-desc">Highly-trained professionals since 1935. A job done right by the original experts.</p>
      </div>
      <div class="item">
        <div class="item-title">Transparency</div>
        <p class="item-desc">Free onsite estimates. No hidden or extra charges for plumbing or drain service on holidays, nights, and weekends.</p>
      </div>
      <div class="item">
        <div class="item-title">Efficiency</div>
        <p class="item-desc">Same-day and emergency service 365 days a year.</p>
      </div>
      <div class="item">
        <div class="item-title">Quality</div>
        <p class="item-desc">Full-service plumbing, drain cleaning, and water cleanup – using state-of-the-art diagnostics and equipment.</p>
      </div>
      <div class="item">
        <a href="#" class="item-title item-link">Financing <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg></a>
        <p class="item-desc">Get it fixed today and take time to pay. Special financing options available.</p>
      </div>
    </div>
  </div>
</div>
```

### [FAQ Callout]
- **Category:** FAQ Accordion
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** faq, cta-button
- **Reusability:** high

```html
<div class="comp-faq-callout">
  <style>
    .comp-faq-callout {
      --bg: #eceef6;
      --secondary: #2a1768;
      --text-main: #212529;
      background-color: var(--bg);
      padding: 80px 40px;
      font-family: 'acumin-pro', system-ui, -apple-system, sans-serif;
      width: 100%;
      box-sizing: border-box;
    }
    .comp-faq-callout * { box-sizing: border-box; }
    .comp-faq-callout .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-faq-callout .content {
      max-width: 600px;
    }
    .comp-faq-callout h2 {
      font-size: 40px;
      color: var(--secondary);
      font-weight: 700;
      text-transform: uppercase;
      margin-bottom: 20px;
      line-height: 1.1;
    }
    .comp-faq-callout p {
      font-size: 18px;
      color: var(--text-main);
      line-height: 1.5;
      margin-bottom: 30px;
    }
    .comp-faq-callout .btn {
      background-color: var(--secondary);
      color: #ffffff;
      padding: 15px 30px;
      border-radius: 3px;
      text-decoration: none;
