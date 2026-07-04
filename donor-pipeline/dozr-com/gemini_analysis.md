# Reconstructed assets for dozr-com (21 pages)

## Page: About

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** direct-response, branding
- **Tags:** hero-image, text-overlay, main-heading
- **Reusability:** low

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --text-light: #ffffff;
      --font-main: 'Roboto', system-ui, -apple-system, sans-serif;
      position: relative;
      width: 100%;
      height: 450px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      font-family: var(--font-main);
      background-color: #262522;
      background-image: url('/images/construction-site-aerial.jpg');
      background-size: cover;
      background-position: center;
    }
    .comp-hero::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: linear-gradient(0deg, rgba(0, 0, 0, 0.204), rgba(0, 0, 0, 0.416) 36.55%, rgba(0, 0, 0, 0.48) 50.44%, rgba(0, 0, 0, 0.32) 66.77%, rgba(0, 0, 0, 0));
      z-index: 1;
    }
    .comp-hero-content {
      position: relative;
      z-index: 2;
      padding: 0 20px;
    }
    .comp-hero h1 {
      color: var(--text-light);
      font-size: 44px;
      font-weight: 700;
      margin: 0 0 15px 0;
      letter-spacing: 0.5px;
    }
    .comp-hero p {
      color: var(--text-light);
      font-size: 22px;
      font-weight: 700;
      margin: 0;
    }
    @media (max-width: 768px) {
      .comp-hero {
        height: 350px;
      }
      .comp-hero h1 {
        font-size: 32px;
      }
      .comp-hero p {
        font-size: 18px;
      }
    }
  </style>
  <div class="comp-hero-content">
    <h1>EQUIPCO Equipment Rental</h1>
    <p>The easiest way to rent equipment</p>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--text-light: #ffffff`, Background gradient overlay
- Typography: `font-size: 44px`, `font-weight: 700`, `font-size: 22px`
- Spacing: `height: 450px`, `padding: 0 20px`

---

### Search Feature Section
- **Category:** Service Grid / Feature Highlight
- **Position:** mid page
- **Conversion Function:** lead-gen, navigation
- **Tags:** interactive-list, split-layout, call-to-action
- **Reusability:** medium

```html
<div class="comp-search-feature">
  <style>
    .comp-search-feature {
      --bg-light: #ffffff;
      --bg-circle: #f7f7f7;
      --text-main: #000000;
      --text-gray: #4f4e4a;
      --text-muted: #d9d9d9;
      --btn-bg: #383733;
      --btn-text: #ffffff;
      --font-main: 'Roboto', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-light);
      padding: 80px 20px;
      font-family: var(--font-main);
      display: flex;
      justify-content: center;
    }
    .comp-search-feature-inner {
      max-width: 1140px;
      width: 100%;
      display: flex;
      align-items: center;
      gap: 60px;
    }
    .comp-search-left {
      flex: 1;
      display: flex;
      justify-content: center;
    }
    .comp-search-circle {
      width: 350px;
      height: 350px;
      border-radius: 50%;
      background-color: var(--bg-circle);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 12px;
      position: relative;
    }
    .comp-search-item {
      color: var(--text-muted);
      font-size: 16px;
      font-weight: 700;
      text-transform: capitalize;
    }
    .comp-search-item.active {
      background-color: #ffffff;
      color: var(--text-main);
      padding: 12px 24px;
      border-radius: 50px;
      box-shadow: rgba(0, 0, 0, 0.08) 0px -4px 14px 0px, rgba(0, 0, 0, 0.1) 0px 3px 15px 0px;
      display: flex;
      align-items: center;
      gap: 10px;
      z-index: 2;
      transform: scale(1.05);
    }
    .comp-search-item.active svg {
      width: 16px;
      height: 16px;
      fill: var(--text-main);
    }
    .comp-search-item.active img {
      height: 24px;
      margin-left: 10px;
    }
    .comp-search-right {
      flex: 1;
    }
    .comp-search-right h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 20px 0;
      line-height: 1.2;
    }
    .comp-search-right p {
      font-size: 16px;
      color: var(--text-gray);
      line-height: 1.6;
      margin: 0 0 30px 0;
    }
    .comp-search-btn {
      background-color: var(--btn-bg);
      color: var(--btn-text);
      border: none;
      padding: 15px 30px;
      font-size: 16px;
      font-weight: 700;
      border-radius: 6px;
      cursor: pointer;
      transition: background-color 0.3s;
    }
    .comp-search-btn:hover {
      background-color: #262522;
    }
    @media (max-width: 900px) {
      .comp-search-feature-inner {
        flex-direction: column;
        text-align: center;
      }
      .comp-search-right h2 {
        font-size: 28px;
      }
    }
  </style>
  <div class="comp-search-feature-inner">
    <div class="comp-search-left">
      <div class="comp-search-circle">
        <div class="comp-search-item">Mini Excavators</div>
        <div class="comp-search-item">Dozers</div>
        <div class="comp-search-item">Scissor Lifts</div>
        <div class="comp-search-item active">
          <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
          Compact Track Loader
          <img src="/images/compact-track-loader-thumb.png" alt="Track Loader">
        </div>
        <div class="comp-search-item">Wheel Loaders</div>
        <div class="comp-search-item">Tractors</div>
        <div class="comp-search-item">Telehandlers</div>
      </div>
    </div>
    <div class="comp-search-right">
      <h2>Find the Construction Equipment You Need</h2>
      <p>As the largest online marketplace for heavy equipment rentals, EQUIPCO helps hundreds of thousands of contractors find the equipment they need from national and regional rental companies. Search for equipment, compare prices, and book online with just one credit account.</p>
      <button class="comp-search-btn">Start Searching</button>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-light: #ffffff`, `--bg-circle: #f7f7f7`, `--text-main: #000000`, `--text-gray: #4f4e4a`, `--btn-bg: #383733`
- Typography: `font-size: 36px`, `font-size: 16px`, `font-weight: 700`
- Shadows: `box-shadow: rgba(0, 0, 0, 0.08) 0px -4px 14px 0px`
- Radius: `border-radius: 50%`, `border-radius: 50px`, `border-radius: 6px`

---

### Map & Availability Section
- **Category:** Service Area Hub / Trust-Building
- **Position:** mid page
- **Conversion Function:** credibility, social-proof
- **Tags:** map-graphic, statistics, split-layout
- **Reusability:** medium

```html
<div class="comp-map-stats">
  <style>
    .comp-map-stats {
      --bg-color: #f7f7f7;
      --text-main: #383733;
      --text-accent: #383733;
      --font-main: 'Roboto', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 80px 20px;
      font-family: var(--font-main);
      display: flex;
      justify-content: center;
      overflow: hidden;
    }
    .comp-map-stats-inner {
      max-width: 1140px;
      width: 100%;
      display: flex;
      align-items: center;
      gap: 40px;
    }
    .comp-map-left {
      flex: 1.2;
      position: relative;
      display: flex;
      justify-content: center;
    }
    .comp-map-left img {
      width: 100%;
      max-width: 600px;
      height: auto;
      opacity: 0.9;
    }
    .comp-map-right {
      flex: 0.8;
    }
    .comp-map-right h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 30px 0;
      line-height: 1.2;
    }
    .comp-stats-block {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    .comp-stats-number {
      font-size: 64px;
      font-weight: 700;
      color: var(--text-accent);
      line-height: 1;
      display: flex;
      align-items: center;
    }
    .comp-stats-number span {
      font-size: 48px;
      margin-left: 5px;
    }
    .comp-stats-text {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-main);
      line-height: 1.4;
      max-width: 150px;
    }
    @media (max-width: 900px) {
      .comp-map-stats-inner {
        flex-direction: column;
        text-align: center;
      }
      .comp-stats-block {
        justify-content: center;
      }
      .comp-map-right h2 {
        font-size: 28px;
      }
    }
  </style>
  <div class="comp-map-stats-inner">
    <div class="comp-map-left">
      <img src="/images/north-america-map-pins.png" alt="Map of North America with supplier locations">
    </div>
    <div class="comp-map-right">
      <h2>See availability and rates from thousands of rental companies in one place.</h2>
      <div class="comp-stats-block">
        <div class="comp-stats-number">4K <span>+</span></div>
        <div class="comp-stats-text">Suppliers Across North America</div>
      </div>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #f7f7f7`, `--text-main: #383733`
- Typography: `font-size: 36px`, `font-size: 64px`, `font-weight: 700`
- Spacing: `padding: 80px 20px`, `gap: 40px`

---

### Navigation & Partner Logos
- **Category:** Trust Badge Bar / Navigation
- **Position:** mid page
- **Conversion Function:** credibility, navigation
- **Tags:** sticky-bar, partner-logos, contact-info
- **Reusability:** high

```html
<div class="comp-nav-logos">
  <style>
    .comp-nav-logos {
      --nav-bg: #262522;
      --nav-text: #ffffff;
      --logo-bg: #ffffff;
      --accent: #9a7d32;
      --font-main: 'Roboto', system-ui, -apple-system, sans-serif;
      font-family: var(--font-main);
      width: 100%;
    }
    .comp-nav-bar {
      background-color: var(--nav-bg);
      padding: 15px 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: var(--nav-text);
    }
    .comp-nav-brand {
      font-size: 24px;
      font-weight: 700;
      color: var(--accent);
      letter-spacing: 1px;
    }
    .comp-nav-links {
      display: flex;
      gap: 30px;
    }
    .comp-nav-link {
      font-size: 14px;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 5px;
      cursor: pointer;
    }
    .comp-nav-link svg {
      width: 12px;
      height: 12px;
      fill: currentColor;
    }
    .comp-nav-actions {
      display: flex;
      align-items: center;
      gap: 25px;
    }
    .comp-nav-action-item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      font-weight: 700;
    }
    .comp-nav-action-item svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-nav-cart {
      background: white;
      color: var(--nav-bg);
      padding: 5px 10px;
      border-radius: 4px;
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 12px;
      font-weight: 700;
    }
    .comp-nav-cart svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }
    .comp-nav-cart span {
      background: var(--nav-bg);
      color: white;
      border-radius: 50%;
      width: 16px;
      height: 16px;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 10px;
    }
    .comp-logos-bar {
      background-color: var(--logo-bg);
      padding: 30px 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      flex-wrap: wrap;
      gap: 50px;
      border-bottom: 1px solid #e8e8e8;
    }
    .comp-logos-bar img {
      height: 40px;
      object-fit: contain;
      filter: grayscale(100%) opacity(0.7);
      transition: all 0.3s;
    }
    .comp-logos-bar img:hover {
      filter: grayscale(0%) opacity(1);
    }
    @media (max-width: 990px) {
      .comp-nav-links { display: none; }
      .comp-nav-bar { padding: 15px 20px; }
    }
    @media (max-width: 600px) {
      .comp-nav-actions .comp-nav-action-item:not(:first-child) { display: none; }
      .comp-logos-bar { gap: 30px; padding: 20px; }
      .comp-logos-bar img { height: 30px; }
    }
  </style>
  <div class="comp-nav-bar">
    <div class="comp-nav-brand">EQUIPCO</div>
    <div class="comp-nav-links">
      <div class="comp-nav-link">Equipment Rentals <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></div>
      <div class="comp-nav-link">List Your Equipment <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></div>
    </div>
    <div class="comp-nav-actions">
      <div class="comp-nav-action-item">
        <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
        Sales: 1-800-555-0199
      </div>
      <div class="comp-nav-action-item">
        <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
        Set Your Location
      </div>
      <div class="comp-nav-cart">
        <svg viewBox="0 0 24 24"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
        <span>0</span>
      </div>
    </div>
  </div>
  <div class="comp-logos-bar">
    <img src="/images/logo-partner-1.png" alt="Partner Logo 1">
    <img src="/images/logo-partner-2.png" alt="Partner Logo 2">
    <img src="/images/logo-partner-3.png" alt="Partner Logo 3">
    <img src="/images/logo-partner-4.png" alt="Partner Logo 4">
    <img src="/images/logo-partner-5.png" alt="Partner Logo 5">
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--nav-bg: #262522`, `--nav-text: #ffffff`, `--accent: #9a7d32`
- Typography: `font-size: 14px`, `font-size: 12px`, `font-weight: 700`
- Spacing: `padding: 15px 40px`, `gap: 30px`

---

### Feature Single ("We Rent It All")
- **Category:** Feature Highlight
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** centered-text, circular-image, chat-widget
- **Reusability:** medium

```html
<div class="comp-feature-single">
  <style>
    .comp-feature-single {
      --bg-color: #f7f7f7;
      --text-main: #000000;
      --text-gray: #4f4e4a;
      --font-main: 'Roboto', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 80px 20px;
      font-family: var(--font-main);
      text-align: center;
      position: relative;
    }
    .comp-feature-single h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 15px 0;
    }
    .comp-feature-single p {
      font-size: 16px;
      color: var(--text-gray);
      max-width: 800px;
      margin: 0 auto 50px;
      line-height: 1.5;
    }
    .comp-feature-circle {
      width: 350px;
      height: 350px;
      border-radius: 50%;
      background-color: #ffffff;
      margin: 0 auto;
      display: flex;
      justify-content: center;
      align-items: center;
      box-shadow: rgba(0, 0, 0, 0.05) 0px 10px 30px;
      overflow: hidden;
    }
    .comp-feature-circle img {
      max-width: 80%;
      max-height: 80%;
      object-fit: contain;
    }
    .comp-chat-widget {
      position: absolute;
      right: 40px;
      bottom: 40px;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 10px;
      z-index: 10;
    }
    .comp-chat-tooltip {
      background: white;
      padding: 15px;
      border-radius: 8px;
      box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 12px;
      font-size: 14px;
      color: var(--text-main);
      max-width: 200px;
      text-align: left;
      position: relative;
    }
    .comp-chat-tooltip::after {
      content: '';
      position: absolute;
      bottom: -8px;
      right: 20px;
      border-width: 8px 8px 0;
      border-style: solid;
      border-color: white transparent transparent transparent;
    }
    .comp-chat-tooltip-close {
      position: absolute;
      top: 5px;
      right: 5px;
      font-size: 12px;
      color: #999;
      cursor: pointer;
    }
    .comp-chat-btn {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background-color: #346fd5;
      display: flex;
      justify-content: center;
      align-items: center;
      box-shadow: rgba(0, 0, 0, 0.2) 0px 4px 12px;
      cursor: pointer;
    }
    .comp-chat-btn svg {
      width: 30px;
      height: 30px;
      fill: white;
    }
    @media (max-width: 768px) {
      .comp-feature-single h2 { font-size: 28px; }
      .comp-feature-circle { width: 250px; height: 250px; }
      .comp-chat-widget { right: 20px; bottom: 20px; }
      .comp-chat-tooltip { display: none; } /* Hide tooltip on mobile for space */
    }
  </style>
  <h2>We Rent It All</h2>
  <p>With man lifts, earthmovers, compact loaders, compactors, and rollers, we have the equipment you need to get the job done.</p>
  <div class="comp-feature-circle">
    <img src="/images/compactor-roller.png" alt="Compactor Roller Equipment">
  </div>
  
  <div class="comp-chat-widget">
    <div class="comp-chat-tooltip">
      <span class="comp-chat-tooltip-close">✕</span>
      <strong>EQUIPCO</strong><br>
      Equipment questions? Help on rentals, let us know!
    </div>
    <div class="comp-chat-btn">
      <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z"/></svg>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #f7f7f7`, `--text-main: #000000`, Chat button `--secondary: #346fd5`
- Typography: `font-size: 36px`, `font-size: 16px`
- Radius: `border-radius: 50%`

---

### Equipment Category Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** dark-theme, grid-layout, icon-cards
- **Reusability:** high

```html
<div class="comp-category-grid">
  <style>
    .comp-category-grid {
      --bg-dark: #383733;
      --text-light: #ffffff;
      --font-main: 'Roboto', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-dark);
      padding: 80px 20px;
      font-family: var(--font-main);
      text-align: center;
    }
    .comp-category-grid h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-light);
      margin: 0 0 60px 0;
    }
    .comp-category-inner {
      max-width: 1140px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 40px;
    }
    .comp-category-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
    }
    .comp-category-icon {
      width: 150px;
      height: 150px;
      border-radius: 50%;
      background-color: #ffffff;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .comp-category-icon svg {
      width: 80px;
      height: 80px;
      fill: var(--bg-dark);
    }
    .comp-category-title {
      font-size: 20px;
      font-weight: 700;
      color: var(--text-light);
      line-height: 1.3;
      max-width: 200px;
    }
    @media (max-width: 768px) {
      .comp-category-inner {
        grid-template-columns: 1fr;
        gap: 50px;
      }
      .comp-category-grid h2 { font-size: 28px; margin-bottom: 40px; }
    }
  </style>
  <h2>Equipment for Any Project</h2>
  <div class="comp-category-inner">
    <div class="comp-category-card">
      <div class="comp-category-icon">
        <svg viewBox="0 0 24 24"><path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/></svg>
      </div>
      <div class="comp-category-title">Industrial & Commercial Construction</div>
    </div>
    <div class="comp-category-card">
      <div class="comp-category-icon">
        <svg viewBox="0 0 24 24"><path d="M18.1 4.8C18 4.3 17.6 4 17.1 4H6.9C6.4 4 6 4.3 5.9 4.8L4 10v10c0 .5.4 1 1 1h1c.6 0 1-.5 1-1v-1h10v1c0 .5.4 1 1 1h1c.5 0 1-.5 1-1V10l-1.9-5.2zM6.5 5h11l1.1 3H5.4l1.1-3zM18 17H6v-5h12v5z"/></svg>
      </div>
      <div class="comp-category-title">Heavy Civil Construction</div>
    </div>
    <div class="comp-category-card">
      <div class="comp-category-icon">
        <svg viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
      </div>
      <div class="comp-category-title">Residential Building Construction</div>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-dark: #383733`, `--text-light: #ffffff`
- Typography: `font-size: 36px`, `font-size: 20px`, `font-weight: 700`
- Spacing: `padding: 80px 20px`, `gap: 40px`

---

### Value Proposition Grid
- **Category:** Service Grid / Feature Highlight
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** light-theme, grid-layout, value-props
- **Reusability:** high

```html
<div class="comp-value-props">
  <style>
    .comp-value-props {
      --bg-light: #ffffff;
      --text-main: #000000;
      --text-gray: #4f4e4a;
      --font-main: 'Roboto', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-light);
      padding: 100px 20px;
      font-family: var(--font-main);
      text-align: center;
    }
    .comp-value-props h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 15px 0;
    }
    .comp-value-props > p {
      font-size: 16px;
      color: var(--text-gray);
      max-width: 600px;
      margin: 0 auto 60px;
      line-height: 1.5;
    }
    .comp-value-inner {
      max-width: 1140px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 40px;
      align-items: start;
    }
    .comp-value-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 25px;
    }
    .comp-value-img {
      height: 120px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .comp-value-img img {
      max-height: 100%;
      max-width: 100%;
      object-fit: contain;
    }
    .comp-value-title {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-main);
      line-height: 1.4;
      max-width: 250px;
    }
    @media (max-width: 768px) {
      .comp-value-inner {
        grid-template-columns: 1fr;
        gap: 60px;
      }
      .comp-value-props h2 { font-size: 28px; }
    }
  </style>
  <h2>Everything you need in one place.</h2>
  <p>No more wasting time calling multiple rental companies. Find what you need with just one contact and manage all you rentals and invoices on one site.</p>
  
  <div class="comp-value-inner">
    <div class="comp-value-card">
      <div class="comp-value-img">
        <img src="/images/icon-laptop-compare.png" alt="Compare pricing on laptop">
      </div>
      <div class="comp-value-title">Compare pricing and availability in one place</div>
    </div>
    <div class="comp-value-card">
      <div class="comp-value-img">
        <img src="/images/icon-rent-button.png" alt="Easy online orders button">
      </div>
      <div class="comp-value-title">Easy online orders</div>
    </div>
    <div class="comp-value-card">
      <div class="comp-value-img">
        <img src="/images/icon-user-account.png" alt="Single user account">
      </div>
      <div class="comp-value-title">Order from any supplier and pay under one EQUIPCO Account</div>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-light: #ffffff`, `--text-main: #000000`, `--text-gray: #4f4e4a`
- Typography: `font-size: 36px`, `font-size: 18px`, `font-weight: 700`
- Spacing: `padding: 100px 20px`, `gap: 40px`

---

### Service Split Sections (Management & Support)
- **Category:** Service Grid / Feature Highlight
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** split-layout, alternating-rows, light-gray-bg
- **Reusability:** high

```html
<div class="comp-service-splits">
  <style>
    .comp-service-splits {
      --bg-color: #f7f7f7;
      --text-main: #383733;
      --text-gray: #4f4e4a;
      --font-main: 'Roboto', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 100px 20px;
      font-family: var(--font-main);
      display: flex;
      flex-direction: column;
      gap: 100px;
    }
    .comp-split-row {
      max-width: 1140px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 60px;
      width: 100%;
    }
    .comp-split-row.reverse {
      flex-direction: row-reverse;
    }
    .comp-split-img {
      flex: 1;
      display: flex;
      justify-content: center;
    }
    .comp-split-img img {
      max-width: 100%;
      height: auto;
    }
    .comp-split-text {
      flex: 1;
    }
    .comp-split-text h2 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 20px 0;
      line-height: 1.2;
    }
    .comp-split-text p {
      font-size: 16px;
      color: var(--text-gray);
      line-height: 1.6;
      margin: 0;
    }
    @media (max-width: 900px) {
      .comp-split-row, .comp-split-row.reverse {
        flex-direction: column;
        text-align: center;
        gap: 40px;
      }
      .comp-service-splits { gap: 60px; padding: 60px 20px; }
      .comp-split-text h2 { font-size: 28px; }
    }
  </style>
  
  <div class="comp-split-row">
    <div class="comp-split-img">
      <img src="/images/illustration-trucks-equipment.png" alt="Trucks carrying construction equipment">
    </div>
    <div class="comp-split-text">
      <h2>We Manage Your Entire Rental</h2>
      <p>We take care of all the details including delivery, invoices, and rental insurance, regardless of your location. Remove the headaches and let us get you the equipment you need.</p>
    </div>
  </div>

  <div class="comp-split-row reverse">
    <div class="comp-split-img">
      <img src="/images/illustration-customer-service.png" alt="Customer service representative">
    </div>
    <div class="comp-split-text">
      <h2>Exceptional Customer Service</h2>
      <p>We've got your back. After you place your order online or over the phone, we do the rest. The EQUIPCO support team handles communications with all vendors associated with your rental. Questions? You can call or chat with us anytime.</p>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #f7f7f7`, `--text-main: #383733`, `--text-gray: #4f4e4a`
- Typography: `font-size: 36px`, `font-size: 16px`, `font-weight: 700`
- Spacing: `padding: 100px 20px`, `gap: 100px`

---

### News & Blog Grid
- **Category:** Blog / Content Grid
- **Position:** lower page
- **Conversion Function:** education, SEO
- **Tags:** card-grid, blog-posts, white-bg
- **Reusability:** high

```html
<div class="comp-blog-grid">
  <style>
    .comp-blog-grid {
      --bg-light: #ffffff;
      --text-main: #000000;
      --text-gray: #4f4e4a;
      --accent: #9a7d32;
      --font-main: 'Roboto', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-light);
      padding: 100px 20px;
      font-family: var(--font-main);
    }
    .comp-blog-header {
      text-align: center;
      margin-bottom: 60px;
    }
    .comp-blog-header h2 {
      font-size: 36px;
      font-

---

## Page: Blog

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** dark-theme, sticky-bar, mobile-responsive
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --bg-dark: #262522;
      --text-light: #ffffff;
      --text-muted: #94928f;
      --accent: #9a7d32;
      --font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      font-family: var(--font-family);
      background-color: var(--bg-dark);
      color: var(--text-light);
      position: sticky;
      top: 0;
      z-index: 100;
      width: 100%;
    }

    .comp-header-nav .header-container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 16px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .comp-header-nav .logo-area {
      display: flex;
      align-items: center;
      text-decoration: none;
      gap: 4px;
    }

    .comp-header-nav .logo-text-1 {
      color: var(--accent);
      font-size: 28px;
      font-weight: 900;
      letter-spacing: -1px;
    }

    .comp-header-nav .logo-text-2 {
      color: var(--text-light);
      font-size: 28px;
      font-weight: 900;
      letter-spacing: -1px;
    }

    .comp-header-nav .desktop-nav {
      display: flex;
      align-items: center;
      gap: 32px;
    }

    .comp-header-nav .nav-link {
      color: var(--text-light);
      text-decoration: none;
      font-size: 16px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }

    .comp-header-nav .nav-link svg {
      width: 12px;
      height: 12px;
      fill: currentColor;
    }

    .comp-header-nav .contact-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .comp-header-nav .phone-icon {
      width: 20px;
      height: 20px;
      fill: var(--accent);
    }

    .comp-header-nav .contact-text {
      display: flex;
      flex-direction: column;
    }

    .comp-header-nav .sales-text {
      font-size: 14px;
      font-weight: 700;
    }

    .comp-header-nav .support-text {
      font-size: 11px;
      color: var(--text-muted);
    }

    .comp-header-nav .actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .comp-header-nav .btn-outline {
      background: transparent;
      border: 1px solid var(--text-light);
      color: var(--text-light);
      padding: 10px 20px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      text-decoration: none;
      transition: background 0.2s;
    }

    .comp-header-nav .btn-outline:hover {
      background: rgba(255, 255, 255, 0.1);
    }

    .comp-header-nav .btn-outline svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    .comp-header-nav .cart-btn {
      background: var(--text-light);
      color: var(--bg-dark);
      border: none;
      padding: 10px 16px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }

    .comp-header-nav .cart-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    .comp-header-nav .mobile-nav-toggle {
      display: none;
      background: none;
      border: none;
      color: var(--text-light);
      cursor: pointer;
      padding: 8px;
    }

    .comp-header-nav .mobile-nav-toggle svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }

    .comp-header-nav .mobile-actions {
      display: none;
      align-items: center;
      gap: 16px;
    }

    .comp-header-nav .mobile-icon-btn {
      background: none;
      border: none;
      color: var(--text-light);
      cursor: pointer;
      padding: 8px;
    }

    .comp-header-nav .mobile-icon-btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    @media (max-width: 1024px) {
      .comp-header-nav .desktop-nav,
      .comp-header-nav .contact-info,
      .comp-header-nav .actions {
        display: none;
      }

      .comp-header-nav .mobile-nav-toggle {
        display: block;
      }

      .comp-header-nav .mobile-actions {
        display: flex;
      }
      
      .comp-header-nav .header-container {
        padding: 12px 16px;
      }
    }
  </style>

  <header class="header-container">
    <button class="mobile-nav-toggle" aria-label="Menu">
      <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
    </button>

    <a href="#" class="logo-area">
      <span class="logo-text-1">COMPANY</span>
      <span class="logo-text-2">HUB</span>
    </a>

    <nav class="desktop-nav">
      <div class="nav-link">
        Equipment Rentals
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </div>
      <div class="nav-link">
        List Your Equipment
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </div>
    </nav>

    <div class="contact-info">
      <svg class="phone-icon" viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
      <div class="contact-text">
        <span class="sales-text">Sales: 1-800-555-0199</span>
        <span class="support-text">Support: 1-800-555-0198</span>
      </div>
    </div>

    <div class="actions">
      <a href="#" class="btn-outline">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        Browse Rentals
      </a>
      <button class="cart-btn">
        <svg viewBox="0 0 24 24"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
        0
      </button>
    </div>

    <div class="mobile-actions">
      <button class="mobile-icon-btn" aria-label="Call">
        <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
      </button>
      <button class="mobile-icon-btn" aria-label="Search">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      </button>
    </div>
  </header>
</div>
```

### Featured & Trending Articles
- **Category:** Blog Section
- **Position:** above fold
- **Conversion Function:** education, engagement
- **Tags:** article-grid, featured-post
- **Reusability:** medium

```html
<div class="comp-featured-trending">
  <style>
    .comp-featured-trending {
      --text-main: #383733;
      --text-dark: #000000;
      --text-gray: #7d7c78;
      --bg-tag: #f7f7f7;
      --font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      font-family: var(--font-family);
      max-width: 1280px;
      margin: 0 auto;
      padding: 48px 24px;
      color: var(--text-main);
    }

    .comp-featured-trending .section-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 24px;
    }

    .comp-featured-trending .section-title {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0;
    }

    .comp-featured-trending .grid-container {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 48px;
    }

    /* Featured Article */
    .comp-featured-trending .featured-article {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .comp-featured-trending .featured-img-wrapper {
      width: 100%;
      aspect-ratio: 16/9;
      overflow: hidden;
      border-radius: 6px;
    }

    .comp-featured-trending .featured-img-wrapper img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .comp-featured-trending .article-title {
      font-size: 22px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0;
      line-height: 1.3;
      text-decoration: none;
    }

    .comp-featured-trending .article-title:hover {
      text-decoration: underline;
    }

    .comp-featured-trending .article-excerpt {
      font-size: 16px;
      line-height: 1.5;
      color: var(--text-main);
      margin: 0;
    }

    .comp-featured-trending .article-meta {
      font-size: 14px;
      color: var(--text-gray);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .comp-featured-trending .meta-dot {
      font-size: 10px;
    }

    .comp-featured-trending .tags-container {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
    }

    .comp-featured-trending .tag {
      background-color: var(--bg-tag);
      color: var(--text-main);
      font-size: 12px;
      font-weight: 600;
      padding: 6px 12px;
      border-radius: 50px;
      text-decoration: none;
    }

    /* Trending Articles */
    .comp-featured-trending .trending-list {
      display: flex;
      flex-direction: column;
      gap: 32px;
    }

    .comp-featured-trending .trending-item {
      display: grid;
      grid-template-columns: 160px 1fr;
      gap: 24px;
      align-items: start;
    }

    .comp-featured-trending .trending-img-wrapper {
      width: 100%;
      aspect-ratio: 16/10;
      border-radius: 6px;
      overflow: hidden;
    }

    .comp-featured-trending .trending-img-wrapper img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .comp-featured-trending .trending-content {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .comp-featured-trending .trending-title {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0;
      line-height: 1.3;
      text-decoration: none;
    }

    .comp-featured-trending .trending-title:hover {
      text-decoration: underline;
    }

    .comp-featured-trending .trending-excerpt {
      font-size: 14px;
      line-height: 1.5;
      color: var(--text-main);
      margin: 0;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    @media (max-width: 992px) {
      .comp-featured-trending .grid-container {
        grid-template-columns: 1fr;
        gap: 48px;
      }
      
      .comp-featured-trending .section-header {
        display: none; /* Hide desktop headers on mobile if they stack differently */
      }
      
      .comp-featured-trending .mobile-section-title {
        font-size: 24px;
        font-weight: 700;
        color: var(--text-dark);
        margin: 0 0 24px 0;
        display: block;
      }
    }

    @media (min-width: 993px) {
      .comp-featured-trending .mobile-section-title {
        display: none;
      }
    }

    @media (max-width: 600px) {
      .comp-featured-trending .trending-item {
        grid-template-columns: 1fr;
        gap: 16px;
      }
      .comp-featured-trending .trending-img-wrapper {
        aspect-ratio: 16/9;
      }
    }
  </style>

  <div class="grid-container">
    <!-- Featured Column -->
    <div>
      <h2 class="section-title mobile-section-title">Featured</h2>
      <div class="section-header">
        <h2 class="section-title">Featured</h2>
      </div>
      
      <article class="featured-article">
        <a href="#" class="featured-img-wrapper">
          <img src="https://images.unsplash.com/photo-1504307651254-35680f356f58?auto=format&fit=crop&q=80&w=800" alt="Man operating a skid steer">
        </a>
        <a href="#" class="article-title">The Comprehensive Guide on How To Operate A Skid Steer</a>
        <p class="article-excerpt">Master the art of operating a skid steer effortlessly with our comprehensive guide! Learn crucial daily maintenance checks, control techniques, safety features, and how to connect attachments. Our accompanying video walkthrough provides a visual step-by-step, enhancing your understanding and confidence in handling this versatile equipment.</p>
        <div class="article-meta">
          <span>8 minute read</span>
          <span class="meta-dot">&#8226;</span>
          <span>Dec 5, 2023</span>
        </div>
        <div class="tags-container">
          <a href="#" class="tag">On The Job</a>
          <a href="#" class="tag">Equipment Tips</a>
        </div>
      </article>
    </div>

    <!-- Trending Column -->
    <div>
      <h2 class="section-title mobile-section-title" style="margin-top: 48px;">Trending</h2>
      <div class="section-header">
        <h2 class="section-title">Trending</h2>
      </div>

      <div class="trending-list">
        <article class="trending-item">
          <a href="#" class="trending-img-wrapper">
            <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=400" alt="Bulldozer on construction site">
          </a>
          <div class="trending-content">
            <a href="#" class="trending-title">The Ultimate Dozer Size Chart and Specs Guide</a>
            <p class="trending-excerpt">Trying to determine what dozer size you need for your next job? Read our comprehensive dozer size chart comparison across different brands to find the perfect dozer rental.</p>
            <div class="article-meta">
              <span>7 minute read</span>
              <span class="meta-dot">&#8226;</span>
              <span>Jan 16, 2023</span>
            </div>
            <div class="tags-container">
              <a href="#" class="tag">Dozers</a>
              <a href="#" class="tag">Equipment</a>
              <a href="#" class="tag">Spec Guides</a>
            </div>
          </div>
        </article>

        <article class="trending-item">
          <a href="#" class="trending-img-wrapper">
            <img src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&q=80&w=400" alt="Wheel loader moving dirt">
          </a>
          <div class="trending-content">
            <a href="#" class="trending-title">Comparing Every Wheel Loader Brand: Who Makes The Best One?</a>
            <p class="trending-excerpt">An overview of the best wheel loader brands on the market and what you should consider when you make your renting decision.</p>
            <div class="article-meta">
              <span>11 minute read</span>
              <span class="meta-dot">&#8226;</span>
              <span>Nov 15, 2022</span>
            </div>
            <div class="tags-container">
              <a href="#" class="tag">Equipment Tips</a>
            </div>
          </div>
        </article>

        <article class="trending-item">
          <a href="#" class="trending-img-wrapper">
            <img src="https://images.unsplash.com/photo-1541888086925-0c13d4f47c54?auto=format&fit=crop&q=80&w=400" alt="Large construction site from above">
          </a>
          <div class="trending-content">
            <a href="#" class="trending-title">The 10 Largest Construction Companies in the United States</a>
            <p class="trending-excerpt">Construction affects all of us on the day to day but often the top construction companies remain unknown because it's never their names on the building. This is a list of the top US construction companies and their most notable projects.</p>
            <div class="article-meta">
              <span>8 minute read</span>
              <span class="meta-dot">&#8226;</span>
              <span>Sept 8, 2022</span>
            </div>
            <div class="tags-container">
              <a href="#" class="tag">On The Job</a>
              <a href="#" class="tag">Industry Insights</a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </div>
</div>
```

### Browse by Topic Grid
- **Category:** Article Grid
- **Position:** mid page
- **Conversion Function:** education, navigation
- **Tags:** filter-tags, card-grid
- **Reusability:** high

```html
<div class="comp-browse-topic">
  <style>
    .comp-browse-topic {
      --text-main: #383733;
      --text-dark: #000000;
      --text-gray: #7d7c78;
      --bg-tag: #f7f7f7;
      --bg-tag-active: #4f4e4a;
      --text-tag-active: #ffffff;
      --border-color: #e8e8e8;
      --font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      font-family: var(--font-family);
      max-width: 1280px;
      margin: 0 auto;
      padding: 48px 24px;
      color: var(--text-main);
      text-align: center;
    }

    .comp-browse-topic .section-title {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 32px 0;
    }

    .comp-browse-topic .filter-tags {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 12px;
      margin-bottom: 48px;
    }

    .comp-browse-topic .filter-tag {
      background-color: var(--bg-tag);
      color: var(--text-main);
      font-size: 14px;
      padding: 8px 16px;
      border-radius: 50px;
      text-decoration: none;
      border: 1px solid transparent;
      transition: all 0.2s;
    }

    .comp-browse-topic .filter-tag:hover {
      border-color: var(--border-color);
    }

    .comp-browse-topic .filter-tag.active {
      background-color: var(--bg-tag-active);
      color: var(--text-tag-active);
    }

    .comp-browse-topic .article-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 32px;
      text-align: left;
      margin-bottom: 48px;
    }

    .comp-browse-topic .article-card {
      display: flex;
      flex-direction: column;
      gap: 12px;
      text-decoration: none;
      color: inherit;
    }

    .comp-browse-topic .card-img-wrapper {
      width: 100%;
      aspect-ratio: 16/10;
      border-radius: 6px;
      overflow: hidden;
      background-color: var(--bg-tag);
    }

    .comp-browse-topic .card-img-wrapper img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .comp-browse-topic .article-card:hover .card-img-wrapper img {
      transform: scale(1.05);
    }

    .comp-browse-topic .card-title {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0;
      line-height: 1.4;
    }

    .comp-browse-topic .card-excerpt {
      font-size: 14px;
      line-height: 1.5;
      color: var(--text-main);
      margin: 0;
      display: -webkit-box;
      -webkit-line-clamp: 4;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .comp-browse-topic .card-meta {
      font-size: 12px;
      color: var(--text-gray);
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: auto;
    }

    .comp-browse-topic .meta-dot {
      font-size: 10px;
    }

    .comp-browse-topic .btn-see-more {
      display: inline-block;
      background: transparent;
      border: 1px solid var(--text-main);
      color: var(--text-main);
      padding: 12px 32px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      transition: all 0.2s;
    }

    .comp-browse-topic .btn-see-more:hover {
      background: var(--text-main);
      color: #ffffff;
    }

    @media (max-width: 1024px) {
      .comp-browse-topic .article-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 600px) {
      .comp-browse-topic .article-grid {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      
      .comp-browse-topic .article-card {
        flex-direction: row;
        align-items: center;
        gap: 16px;
      }
      
      .comp-browse-topic .card-img-wrapper {
        width: 120px;
        flex-shrink: 0;
        aspect-ratio: 16/10;
      }
      
      .comp-browse-topic .card-excerpt {
        display: none; /* Hide excerpt on mobile list view to match screenshot */
      }
      
      .comp-browse-topic .filter-tags {
        justify-content: flex-start;
        overflow-x: auto;
        padding-bottom: 8px;
        flex-wrap: nowrap;
        -webkit-overflow-scrolling: touch;
      }
      
      .comp-browse-topic .filter-tags::-webkit-scrollbar {
        display: none;
      }
    }
  </style>

  <h2 class="section-title">Browse by Topic</h2>
  
  <div class="filter-tags">
    <a href="#" class="filter-tag active">All</a>
    <a href="#" class="filter-tag">Backhoes</a>
    <a href="#" class="filter-tag">Boom Lifts</a>
    <a href="#" class="filter-tag">Compact Track Loaders</a>
    <a href="#" class="filter-tag">Construction Techniques and Basics</a>
    <a href="#" class="filter-tag">Dozers</a>
    <a href="#" class="filter-tag">Excavators</a>
    <a href="#" class="filter-tag">Forklifts</a>
    <a href="#" class="filter-tag">Equipment</a>
    <a href="#" class="filter-tag">Mini Excavators</a>
    <a href="#" class="filter-tag">Straight Boom Lifts</a>
    <a href="#" class="filter-tag">Telehandlers</a>
    <a href="#" class="filter-tag">Towable Boom Lifts</a>
    <a href="#" class="filter-tag">Tractors</a>
  </div>

  <div class="article-grid">
    <!-- Card 1 -->
    <a href="#" class="article-card">
      <div class="card-img-wrapper">
        <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=400" alt="Bulldozer">
      </div>
      <h3 class="card-title">How Much Does It Cost to Rent a Bulldozer? [2026 Prices]</h3>
      <p class="card-excerpt">The average bulldozer rental cost is $1,011/day, $2,828/week, or $7,571/month. Real pricing data from 1,089 rental quotes on DOZR. Compare by size class and city.</p>
      <div class="card-meta">
        <span class="meta-dot">&#8226;</span>
        <span>Mar 19, 2026</span>
      </div>
    </a>

    <!-- Card 2 -->
    <a href="#" class="article-card">
      <div class="card-img-wrapper">
        <img src="https://images.unsplash.com/photo-1572293007244-8b603ea47659?auto=format&fit=crop&q=80&w=400" alt="Backhoe">
      </div>
      <h3 class="card-title">How Much Does It Cost to Rent a Backhoe? [2026 Prices]</h3>
      <p class="card-excerpt">The average backhoe rental cost is $582/day, $1,434/week, or $3,103/month. Real pricing data from 723 rental quotes on DOZR. Compare backhoe vs excavator pricing.</p>
      <div class="card-meta">
        <span class="meta-dot">&#8226;</span>
        <span>Mar 19, 2026</span>
      </div>
    </a>

    <!-- Card 3 -->
    <a href="#" class="article-card">
      <div class="card-img-wrapper">
        <img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=400" alt="Telehandler">
      </div>
      <h3 class="card-title">How Much Does It Cost to Rent a Telehandler? [2026 Prices]</h3>
      <p class="card-excerpt">The average telehandler rental cost is $665/day, $1,644/week, or $3,592/month. Real pricing data from 2,380 rental quotes on DOZR. Compare by reach and capacity.</p>
      <div class="card-meta">
        <span class="meta-dot">&#8226;</span>
        <span>Mar 19, 2026</span>
      </div>
    </a>

    <!-- Card 4 -->
    <a href="#" class="article-card">
      <div class="card-img-wrapper">
        <img src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&q=80&w=400" alt="Forklift">
      </div>
      <h3 class="card-title">How Much Does It Cost to Rent a Forklift? [2026 Prices]</h3>
      <p class="card-excerpt">The average forklift rental cost is $391/day based on 2,847 rental quotes on DOZR. Compare electric, counterbalance, and rough terrain forklift rental prices.</p>
      <div class="card-meta">
        <span class="meta-dot">&#8226;</span>
        <span>Mar 19, 2026</span>
      </div>
    </a>

    <!-- Card 5 -->
    <a href="#" class="article-card">
      <div class="card-img-wrapper">
        <img src="https://images.unsplash.com/photo-1504307651254-35680f356f58?auto=format&fit=crop&q=80&w=400" alt="Scissor Lift">
      </div>
      <h3 class="card-title">How Much Does It Cost to Rent a Scissor Lift? [2026 Prices]</h3>
      <p class="card-excerpt">The average scissor lift rental cost is $223/day, $495/week, or $984/month. Real pricing data from 4,460 rental quotes on DOZR. Compare by height and terrain type.</p>
      <div class="card-meta">
        <span class="meta-dot">&#8226;</span>
        <span>Mar 19, 2026</span>
      </div>
    </a>

    <!-- Card 6 -->
    <a href="#" class="article-card">
      <div class="card-img-wrapper">
        <img src="https://images.unsplash.com/photo-1541888086925-0c13d4f47c54?auto=format&fit=crop&q=80&w=400" alt="Boom Lift">
      </div>
      <h3 class="card-title">How Much Does It Cost to Rent a Boom Lift? [2026 Prices]</h3>
      <p class="card-excerpt">The average boom lift rental cost is $580/day, $1,484/week, or $3,058/month. Real pricing data from 2,992 rental quotes on DOZR. Compare articulating vs telescopic.</p>
      <div class="card-meta">
        <span class="meta-dot">&#8226;</span>
        <span>Mar 19, 2026</span>
      </div>
    </a>

    <!-- Card 7 -->
    <a href="#" class="article-card">
      <div class="card-img-wrapper">
        <img src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&q=80&w=400" alt="Excavator">
      </div>
      <h3 class="card-title">How Much Does It Cost to Rent an Excavator? [2026 Prices]</h3>
      <p class="card-excerpt">The average excavator rental cost is $719/day, $2,021/week, or $5,108/month. Real pricing data from 1,193 rental quotes on DOZR. Compare by size, city, and duration.</p>
      <div class="card-meta">
        <span class="meta-dot">&#8226;</span>
        <span>Mar 19, 2026</span>
      </div>
    </a>

    <!-- Card 8 -->
    <a href="#" class="article-card">
      <div class="card-img-wrapper">
        <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=400" alt="Construction Plans">
      </div>
      <h3 class="card-title">Top 200 Construction Acronyms You Need To Know</h3>
      <p class="card-excerpt">The construction industry can be hard to navigate because of all the custom language and terminology. In this blog, we highlight some of the most popular construction terms and acronyms and what they could mean.</p>
      <div class="card-meta">
        <span>5 minute read</span>
        <span class="meta-dot">&#8226;</span>
        <span>May 21, 2024</span>
      </div>
    </a>
  </div>

  <a href="#" class="btn-see-more">SEE MORE</a>
</div>
```

### Search CTA Section
- **Category:** CTA Section
- **Position:** mid page
- **Conversion Function:** lead-gen, search
- **Tags:** search-bar, inline-form
- **Reusability:** high

```html
<div class="comp-search-cta">
  <style>
    .comp-search-cta {
      --bg-light: #f7f7f7;
      --text-dark: #000000;
      --text-main: #4f4e4a;
      --border-color: #e8e8e8;
      --font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      font-family: var(--font-family);
      background-color: var(--bg-light);
      padding: 80px 24px;
      text-align: center;
    }

    .comp-search-cta .content-wrapper {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-search-cta .title {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-search-cta .description {
      font-size: 18px;
      line-height: 1.5;
      color: var(--text-main);
      margin: 0 0 40px 0;
    }

    .comp-search-cta .search-form {
      display: flex;
      background: #ffffff;
      border-radius: 6px;
      box-shadow: rgba(0, 0, 0, 0.08) 0px 4px 14px 0px;
      overflow: hidden;
      border: 1px solid var(--border-color);
    }

    .comp-search-cta .input-group {
      flex: 1;
      display: flex;
      align-items: center;
      padding: 0 20px;
      position: relative;
    }

    .comp-search-cta .input-group:first-child::after {
      content: '';
      position: absolute;
      right: 0;
      top: 20%;
      height: 60%;
      width: 1px;
      background-color: var(--border-color);
    }

    .comp-search-cta .input-icon {
      width: 20px;
      height: 20px;
      fill: var(--text-main);
      margin-right: 12px;
      flex-shrink: 0;
    }

    .comp-search-cta .search-input {
      width: 100%;
      border: none;
      padding: 20px 0;
      font-size: 16px;
      color: var(--text-dark);
      outline: none;
      background: transparent;
    }

    .comp-search-cta .search-input::placeholder {
      color: #94928f;
    }

    @media (max-width: 768px) {
      .comp-search-cta {
        padding: 48px 24px;
        text-align: left;
      }
      
      .comp-search-cta .title {
        font-size: 28px;
      }
      
      .comp-search-cta .search-form {
        flex-direction: column;
      }
      
      .comp-search-cta .input-group:first-child::after {
        right: 20%;
        top: auto;
        bottom: 0;
        width: 60%;
        height: 1px;
        left: 20%;
      }
    }
  </style>

  <div class="content-wrapper">
    <h2 class="title">Rent equipment with ease.</h2>
    <p class="description">Rent the equipment you need from the brands you trust online with the COMPANY Marketplace. Explore available rentals near you from the suppliers you love and create a quote with the click of a button.</p>
    
    <div class="search-form">
      <div class="input-group">
        <svg class="input-icon" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
        <input type="text" class="search-input" placeholder="Set Location">
      </div>
      <div class="input-group">
        <svg class="input-icon" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        <input type="text" class="search-input" placeholder="Select Equipment">
      </div>
    </div>
  </div>
</div>
```

### Newsletter Signup
- **Category:** Newsletter Form
- **Position:** below fold
- **Conversion Function:** lead-gen, engagement
- **Tags:** split-layout, email-capture
- **Reusability:** high

```html
<div class="comp-newsletter-signup">
  <style>
    .comp-newsletter-signup {
      --bg-light: #f7f7f7;
      --primary: #346fd5;
      --primary-hover: #0000ee;
      --text-dark: #000000;
      --text-main: #4f4e4a;
      --border-color: #e8e8e8;
      --font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      font-family: var(--font-family);
      background-color: var(--bg-light);
      padding: 48px 24px 80px;
      display: flex;
      justify-content: center;
    }

    .comp-newsletter-signup .card-container {
      display: flex;
      background: #ffffff;
      border-radius: 6px;
      overflow: hidden;
      max-width: 900px;
      width: 100%;
      box-shadow: rgba(0, 0, 0, 0.05) 0px 10px 30px 0px;
    }

    .comp-newsletter-signup .image-col {
      flex: 0 0 40%;
      position: relative;
    }

    .comp-newsletter-signup .image-col img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      position: absolute;
      top: 0;
      left: 0;
    }

    .comp-newsletter-signup .content-col {
      flex: 1;
      padding: 48px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .comp-newsletter-signup .title {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-newsletter-signup .description {
      font-size: 16px;
      line-height: 1.5;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }

    .comp-newsletter-signup .form-group {
      display: flex;
      gap: 12px;
    }

    .comp-newsletter-signup .email-input {
      flex: 1;
      padding: 12px 16px;
      border: 1px solid var(--border-color);
      border-radius: 4px;
      font-size: 16px;
      outline: none;
      transition: border-color 0.2s;
    }

    .comp-newsletter-signup .email-input:focus {
      border-color: var(--primary);
    }

    .comp-newsletter-signup .submit-btn {
      background-color: var(--primary);
      color: #ffffff;
      border: none;
      padding: 12px 24px;
      border-radius: 4px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.2s;
    }

    .comp-newsletter-signup .submit-btn:hover {
      background-color: var(--primary-hover);
    }

    @media (max-width: 768px) {
      .comp-newsletter-signup .card-container {
        flex-direction: column;
      }
      
      .comp-newsletter-signup .image-col {
        flex: none;
        height: 200px;
      }
      
      .comp-newsletter-signup .image-col img {
        position: relative;
      }
      
      .comp-newsletter-signup .content-col {
        padding: 32px 24px;
      }
      
      .comp-newsletter-signup .form-group {
        flex-direction: column;
      }
      
      .comp-newsletter-signup .submit-btn {
        width: 100%;
      }
    }
  </style>

  <div class="card-container">
    <div class="image-col">
      <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=600" alt="Excavator buckets">
    </div>
    <div class="content-col">
      <h3 class="title">Stay Ahead, Stay Equipped</h3>
      <p class="description">From tailored equipment guides to the best rental rates on machines near you. Join 100,000+ contractors getting pro tips and insights from COMPANY.</p>
      <form class="form-group" onsubmit="event.preventDefault();">
        <input type="email" class="email-input" placeholder="Email Address" required>
        <button type="submit" class="submit-btn">Sign Up</button>
      </form>
    </div>
  </div>
</div>
```

### Footer
- **Category:** Footer
- **Position:** bottom page
- **Conversion Function:** navigation, credibility
- **Tags:** dark-theme, multi-column
- **Reusability:** high

```html
<div class="comp-site-footer">
  <style>
    .comp-site-footer {
      --bg-dark: #262522;
      --text-light: #ffffff;
      --text-muted: #94928f;
      --accent: #9a7d32;
      --font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      font-family: var(--font-family);
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 80px 24px 40px;
    }

    .comp-site-footer .footer-container {
      max-width: 1280px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr 1fr;
      gap: 48px;
    }

    .comp-site-footer .brand-col {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .comp-site-footer .logo-area {
      display: flex;
      align-items: center;
      text-decoration: none;
      gap: 4px;
    }

    .comp-site-footer .logo-text-1 {
      color: var(--accent);
      font-size: 36px;
      font-weight: 900;
      letter-spacing: -1px;
    }

    .comp-site-footer .contact-label {
      font-size: 12px;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 8px;
    }

    .comp-site-footer .contact-info {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .comp-site-footer .sales-text {
      font-size: 16px;
      font-weight: 700;
    }

    .comp-site-footer .support-text {
      font-size: 14px;
      color: var(--text-muted);
    }

    .comp-site-footer .link-col {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .comp-site-footer .col-title {
      font-size: 16px;
      font-weight: 700;
      margin: 0 0 8px 0;
    }

    .comp-site-footer .footer-link {
      color: var(--text-light);
      text-decoration: none;
      font-size: 14px;
      transition: color 0.2s;
    }

    .comp-site-footer .footer-link:hover {
      color: var(--accent);
    }

    .comp-site-footer .footer-bottom {
      max-width: 1280px;
      margin: 64px auto 0;
      padding-top: 24px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
    }

    .comp-site-footer .legal-links {
      display: flex;
      align-items: center;
      gap: 16px;
      font-size: 12px;
      color: var(--text-muted);
      flex-wrap: wrap;
    }

    .comp-site-footer .legal-links a {
      color: var(--text-muted);
      text-decoration: none;
    }

    .comp-site-footer .legal-links a:hover {
      color: var(--text-light);
    }

    .comp-site-footer .social-links {
      display: flex;
      gap: 16px;
    }

    .comp-

---

## Page: Button-Default-0.Png

### Action Button
- **Category:** Action Button
- **Position:** standalone
- **Conversion Function:** navigation, direct-response
- **Tags:** button, search, dark-theme, call-to-action
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-action-button">
  <style>
    .comp-action-button {
      /* Design Tokens */
      --color-bg: #262522;
      --color-text: #ffffff;
      --color-border: #ffffff;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      --font-size: 28px;
      --font-weight: 700;
      --radius: 6px;
      --spacing-gap: 16px;
      --padding-y: 16px;
      --padding-x: 28px;
    }

    .comp-action-button .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--spacing-gap);
      padding: var(--padding-y) var(--padding-x);
      background-color: var(--color-bg);
      color: var(--color-text);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      font-family: var(--font-sans);
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      text-decoration: none;
      cursor: pointer;
      line-height: 1.2;
      box-sizing: border-box;
      letter-spacing: 0.5px;
      transition: background-color 0.2s ease;
    }

    .comp-action-button .btn:hover {
      background-color: #383733;
    }

    .comp-action-button .icon {
      width: 28px;
      height: 28px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2.5;
      stroke-linecap: round;
      stroke-linejoin: round;
      flex-shrink: 0;
    }
  </style>
  <a href="#" class="btn">
    <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <circle cx="10.5" cy="10.5" r="7.5"></circle>
      <line x1="21" y1="21" x2="15.8" y2="15.8"></line>
    </svg>
    <span>Browse Rentals</span>
  </a>
</div>
```

---

## Page: Button-Default-1.Png

### Browse Rentals Button
- **Category:** Button
- **Position:** mid page
- **Conversion Function:** direct-response
- **Tags:** primary-action, search-trigger, dark-theme
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-browse-rentals-btn-wrapper">
  <style>
    .comp-browse-rentals-btn-wrapper {
      /* Design Tokens */
      --color-bg: #262522;
      --color-text: #ffffff;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      --font-size: 24px;
      --font-weight: 700;
      --radius-md: 6px;
      
      /* Container styling for presentation */
      display: inline-block;
      background-color: var(--color-bg);
      padding: 16px 24px;
      border-radius: var(--radius-md);
    }

    .comp-browse-rentals-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      padding: 0;
      margin: 0;
      cursor: pointer;
      text-decoration: none;
      transition: opacity 0.2s ease-in-out;
    }

    .comp-browse-rentals-btn:hover {
      opacity: 0.85;
    }

    .comp-browse-rentals-btn .icon {
      width: 28px;
      height: 28px;
      margin-right: 14px;
      color: var(--color-text);
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .comp-browse-rentals-btn .icon svg {
      width: 100%;
      height: 100%;
      stroke: currentColor;
      stroke-width: 2.5px;
      stroke-linecap: round;
      stroke-linejoin: round;
      fill: none;
    }

    .comp-browse-rentals-btn .text {
      color: var(--color-text);
      font-family: var(--font-sans);
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      line-height: 1.2;
      letter-spacing: 0.5px;
      white-space: nowrap;
    }
  </style>

  <button class="comp-browse-rentals-btn" type="button" aria-label="Browse Rentals">
    <span class="icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <circle cx="10.5" cy="10.5" r="7.5" />
        <path d="M21 21L16 16" />
      </svg>
    </span>
    <span class="text">Browse Rentals</span>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--color-bg: #262522`, `--color-text: #ffffff`
- Typography: `--font-sans: 'Roboto'`, `--font-size: 24px`, `--font-weight: 700`
- Spacing: `margin-right: 14px` (gap between icon and text)
- Border Radius: `--radius-md: 6px` (applied to wrapper for context)

---

## Page: Button-Default-2.Png

### Search Icon Trigger
- **Category:** Navigation
- **Position:** Header (implied)
- **Conversion Function:** navigation
- **Tags:** search, icon, button, header-utility, dark-theme
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-search-trigger">
  <style>
    .comp-search-trigger {
      /* Design Tokens */
      --bg-color: #262522; /* primitive.color.background.bg0 */
      --icon-color: #ffffff; /* primitive.color.text.text1 */
      
      /* Component Styles */
      background-color: var(--bg-color);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px; /* Padding added to demonstrate the background context from the screenshot */
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
    }

    .comp-search-trigger .search-btn {
      background: transparent;
      border: none;
      padding: 0;
      margin: 0;
      cursor: pointer;
      color: var(--icon-color);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.2s ease;
    }

    .comp-search-trigger .search-btn:hover {
      opacity: 0.8;
    }

    .comp-search-trigger .search-btn:focus-visible {
      outline: 2px solid var(--icon-color);
      outline-offset: 4px;
      border-radius: 2px;
    }

    .comp-search-trigger svg {
      width: 24px;
      height: 24px;
      stroke: currentColor;
      stroke-width: 2.5; /* Slightly thicker stroke to match the visual weight in the screenshot */
      fill: none;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  </style>
  
  <button class="search-btn" aria-label="Open search">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #262522`, `--icon-color: #ffffff`
- Typography: `font-family: 'Roboto'` (inherited context)
- Spacing: `padding: 12px` (contextual wrapper)

---

## Page: Card-Default-0.Png

### Equipment Category Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** grid-layout, category-cards, floating-widget, chat-prompt, responsive
- **Reusability:** high

```html
<div class="comp-category-grid">
  <style>
    .comp-category-grid {
      /* Design Tokens */
      --primary: #0000ee;
      --accent: #9a7d32;
      --bg-card: #f7f7f7;
      --bg-white: #ffffff;
      --text-main: #383733;
      --text-dark: #000000;
      --radius-md: 6px;
      --shadow-lg: rgba(0, 0, 0, 0.1) 0px 3px 15px 0px;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;

      font-family: var(--font-sans);
      padding: 20px;
      background-color: var(--bg-white);
      position: relative;
      /* Min height to ensure the fixed widget doesn't overlap content in preview */
      min-height: 600px; 
    }

    .comp-category-grid .grid-container {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 12px;
      max-width: 1440px;
      margin: 0 auto;
    }

    /* Responsive Grid */
    @media (max-width: 1200px) {
      .comp-category-grid .grid-container { grid-template-columns: repeat(4, 1fr); }
    }
    @media (max-width: 768px) {
      .comp-category-grid .grid-container { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 480px) {
      .comp-category-grid .grid-container { grid-template-columns: 1fr; }
    }

    .comp-category-grid .grid-item {
      display: flex;
      flex-direction: column;
      gap: 4px; /* Small gap between image box and text box */
      text-decoration: none;
      color: var(--text-main);
      transition: transform 0.2s ease;
    }

    .comp-category-grid .grid-item:hover {
      transform: translateY(-2px);
    }

    .comp-category-grid .image-box {
      background-color: var(--bg-card);
      border-radius: var(--radius-md);
      height: 180px;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
      position: relative;
      overflow: hidden;
    }

    .comp-category-grid .image-box img {
      max-width: 95%;
      max-height: 95%;
      object-fit: contain;
    }

    .comp-category-grid .text-box {
      background-color: var(--bg-card);
      border-radius: var(--radius-md);
      padding: 16px 10px;
      text-align: center;
      min-height: 72px;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .comp-category-grid .text-box span {
      font-size: 18px;
      font-weight: 700;
      line-height: 1.2;
    }

    /* "NEW" Ribbon Badge */
    .comp-category-grid .ribbon-wrapper {
      width: 75px;
      height: 75px;
      overflow: hidden;
      position: absolute;
      top: 0;
      left: 0;
      border-top-left-radius: var(--radius-md);
    }

    .comp-category-grid .ribbon {
      font-size: 13px;
      font-weight: 700;
      color: #fff;
      text-align: center;
      transform: rotate(-45deg);
      position: relative;
      padding: 5px 0;
      left: -32px;
      top: 12px;
      width: 110px;
      background-color: var(--accent);
      letter-spacing: 0.5px;
    }

    /* Floating Help Widget */
    .comp-category-grid .help-widget {
      position: fixed;
      bottom: 24px;
      right: 24px;
      display: flex;
      align-items: flex-end;
      gap: 16px;
      z-index: 50;
    }

    .comp-category-grid .help-bubble {
      background-color: var(--bg-white);
      border-radius: 8px;
      padding: 20px 24px;
      box-shadow: var(--shadow-lg);
      max-width: 280px;
      position: relative;
      border: 1px solid #f0f0f0;
    }

    .comp-category-grid .help-bubble p {
      margin: 0;
      font-size: 16px;
      line-height: 1.5;
      color: var(--text-dark);
    }

    .comp-category-grid .help-logo {
      position: absolute;
      top: -10px;
      right: 20px;
      background: var(--bg-white);
      padding: 0 8px;
      color: var(--accent);
      font-weight: 900;
      font-size: 14px;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    .comp-category-grid .help-button {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      background-color: #262522; /* Dark neutral from tokens */
      display: flex;
      justify-content: center;
      align-items: center;
      box-shadow: var(--shadow-lg);
      cursor: pointer;
      flex-shrink: 0;
      transition: transform 0.2s ease;
    }

    .comp-category-grid .help-button:hover {
      transform: scale(1.05);
    }

    .comp-category-grid .help-button svg {
      width: 28px;
      height: 28px;
      fill: var(--bg-white);
    }

    @media (max-width: 768px) {
      .comp-category-grid .help-bubble {
        display: none; /* Often hidden on mobile to save space */
      }
      .comp-category-grid .help-widget {
        bottom: 16px;
        right: 16px;
      }
    }
  </style>

  <div class="grid-container">
    <!-- Item 1 -->
    <a href="#" class="grid-item">
      <div class="image-box">
        <img src="/images/compact-track-loader.png" alt="Compact Track Loader" />
      </div>
      <div class="text-box">
        <span>Compact Track<br>Loader</span>
      </div>
    </a>

    <!-- Item 2 -->
    <a href="#" class="grid-item">
      <div class="image-box">
        <img src="/images/excavator.png" alt="Excavator" />
      </div>
      <div class="text-box">
        <span>Excavator</span>
      </div>
    </a>

    <!-- Item 3 -->
    <a href="#" class="grid-item">
      <div class="image-box">
        <img src="/images/articulating-boom-lift.png" alt="Articulating Boom Lift" />
      </div>
      <div class="text-box">
        <span>Articulating<br>Boom Lift</span>
      </div>
    </a>

    <!-- Item 4 -->
    <a href="#" class="grid-item">
      <div class="image-box">
        <img src="/images/scissor-lift.png" alt="Scissor Lift" />
      </div>
      <div class="text-box">
        <span>Scissor Lift</span>
      </div>
    </a>

    <!-- Item 5 -->
    <a href="#" class="grid-item">
      <div class="image-box">
        <img src="/images/forklift.png" alt="Forklift" />
      </div>
      <div class="text-box">
        <span>Forklift</span>
      </div>
    </a>

    <!-- Item 6 -->
    <a href="#" class="grid-item">
      <div class="image-box">
        <div class="ribbon-wrapper">
          <div class="ribbon">NEW</div>
        </div>
        <img src="/images/truck.png" alt="Truck" />
      </div>
      <div class="text-box">
        <span>Truck</span>
      </div>
    </a>

    <!-- Item 7 -->
    <a href="#" class="grid-item">
      <div class="image-box">
        <img src="/images/dozer.png" alt="Dozer" />
      </div>
      <div class="text-box">
        <span>Dozer</span>
      </div>
    </a>
  </div>

  <!-- Floating Help Widget -->
  <div class="help-widget">
    <div class="help-bubble">
      <div class="help-logo">SUPPORT</div>
      <p>Equipment questions? Help with rentals, let us know!</p>
    </div>
    <div class="help-button" aria-label="Open chat">
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.2L4 17.2V4h16v12z"/>
      </svg>
    </div>
  </div>
</div>
```

---

## Page: Card-Default-1.Png

### Equipment Category Card
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** service-card, category-link, visual-navigation
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-equipment-category-card">
  <style>
    .comp-equipment-category-card {
      /* Design Tokens */
      --color-text: #383733;
      --bg-image-area: #f8f8f8;
      --bg-text-area: #f4f5f6;
      --bg-gap: #ffffff;
      --card-radius: 12px;
      --font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      
      /* Component Styles */
      display: flex;
      flex-direction: column;
      width: 100%;
      max-width: 380px; /* Sized to match proportions and force text wrap */
      border-radius: var(--card-radius);
      overflow: hidden;
      font-family: var(--font-family);
      background-color: var(--bg-gap);
      gap: 4px; /* Creates the white separator line between sections */
      
      /* Subtle interaction */
      cursor: pointer;
      transition: transform 0.2s ease-in-out;
    }

    .comp-equipment-category-card:hover {
      transform: translateY(-4px);
    }

    .comp-equipment-category-card__image-wrapper {
      background-color: var(--bg-image-area);
      padding: 40px 20px 30px 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 240px;
    }

    .comp-equipment-category-card__image {
      width: 90%;
      max-width: 280px;
      height: auto;
      object-fit: contain;
      display: block;
    }

    .comp-equipment-category-card__content {
      background-color: var(--bg-text-area);
      padding: 35px 20px 40px 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      text-align: center;
    }

    .comp-equipment-category-card__title {
      color: var(--color-text);
      font-size: 34px;
      font-weight: 700;
      line-height: 1.25;
      margin: 0;
      max-width: 280px; /* Forces the specific wrap seen in the design */
      letter-spacing: -0.5px;
    }

    /* Responsive adjustments */
    @media (max-width: 480px) {
      .comp-equipment-category-card {
        max-width: 100%;
      }
      .comp-equipment-category-card__title {
        font-size: 28px;
      }
      .comp-equipment-category-card__image-wrapper {
        padding: 30px 15px 20px 15px;
        min-height: 200px;
      }
      .comp-equipment-category-card__content {
        padding: 25px 15px 30px 15px;
      }
    }
  </style>
  
  <div class="comp-equipment-category-card__image-wrapper">
    <!-- Placeholder image matching the visual characteristics of the original -->
    <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600&h=450" 
         alt="Compact Track Loader" 
         class="comp-equipment-category-card__image"
         style="mix-blend-mode: multiply; filter: contrast(1.1) brightness(1.05); clip-path: inset(10% 0 10% 0);">
  </div>
  
  <div class="comp-equipment-category-card__content">
    <h3 class="comp-equipment-category-card__title">Compact Track Loader</h3>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #383733` (from `--color-neutral-50`), custom background hexes `#f8f8f8` and `#f4f5f6` to match the exact visual split and contrast.
- Typography: `Roboto`, `34px` size, `700` weight, `1.25` line-height.
- Spacing: `4px` gap for the separator line, generous padding (`40px`, `35px`) to match the airy feel of the original card.
- Border Radius: `12px` (from `--radius-lg`).

---

## Page: Card-Default-2.Png

### Equipment Category Card
- **Category:** Service Grid, Navigation
- **Position:** mid page
- **Conversion Function:** navigation, direct-response
- **Tags:** service-card, category-link, image-card
- **Reusability:** high

**Reconstructed HTML:**

```html
<div class="comp-equipment-category-card">
  <style>
    .comp-equipment-category-card {
      /* Design Tokens */
      --bg-light: #f7f7f7;
      --text-dark: #383733;
      --font-main: 'Roboto', sans-serif;
      --border-radius: 12px;
      --card-gap: 4px;

      display: flex;
      flex-direction: column;
      gap: var(--card-gap);
      width: 100%;
      max-width: 380px; /* Constrain width for standalone viewing */
      font-family: var(--font-main);
      box-sizing: border-box;
      cursor: pointer;
      transition: transform 0.2s ease-in-out;
    }

    .comp-equipment-category-card:hover {
      transform: translateY(-4px);
    }

    .comp-equipment-category-card *,
    .comp-equipment-category-card *::before,
    .comp-equipment-category-card *::after {
      box-sizing: inherit;
    }

    .comp-equipment-category-card .card-image-container {
      background-color: var(--bg-light);
      border-radius: var(--border-radius) var(--border-radius) 0 0;
      padding: 40px 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      aspect-ratio: 1.15 / 1;
      overflow: hidden;
    }

    .comp-equipment-category-card .card-image-container img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
      transition: transform 0.3s ease;
    }
    
    .comp-equipment-category-card:hover .card-image-container img {
      transform: scale(1.05);
    }

    .comp-equipment-category-card .card-text-container {
      background-color: var(--bg-light);
      border-radius: 0 0 var(--border-radius) var(--border-radius);
      padding: 28px 20px;
      text-align: center;
    }

    .comp-equipment-category-card .card-title {
      margin: 0;
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      line-height: 1.1;
      letter-spacing: -0.5px;
    }

    @media (max-width: 768px) {
      .comp-equipment-category-card .card-title {
        font-size: 28px;
      }
      .comp-equipment-category-card .card-image-container {
        padding: 30px 15px;
      }
      .comp-equipment-category-card .card-text-container {
        padding: 20px 15px;
      }
    }
  </style>

  <div class="card-image-container">
    <!-- Placeholder representing the yellow and black excavator -->
    <img src="https://images.unsplash.com/photo-1578885136359-16c8bd4d3a8e?auto=format&fit=crop&q=80&w=600&h=500" alt="Heavy construction excavator equipment" />
  </div>
  <div class="card-text-container">
    <h3 class="card-title">Excavator</h3>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-light: #f7f7f7`, `--text-dark: #383733`
- Spacing: `gap: 4px`, `padding: 40px 20px`, `padding: 28px 20px`
- Typography: `font-family: 'Roboto'`, `font-size: 36px`, `font-weight: 700`
- Borders: `border-radius: 12px`

---

## Page: Card.Png

```html
<div class="comp-equipment-grid">
  <style>
    .comp-equipment-grid {
      --color-primary: #0000ee;
      --color-accent: #9a7d32;
      --color-bg-card: #f7f7f7;
      --color-bg-white: #ffffff;
      --color-text-main: #383733;
      --color-text-light: #ffffff;
      --font-main: 'Roboto', sans-serif;
      --radius-card: 6px;
      --shadow-popup: rgba(0, 0, 0, 0.1) 0px 3px 15px 0px;
      --shadow-fab: rgba(0, 0, 0, 0.15) 0px 4px 14px 0px;

      font-family: var(--font-main);
      padding: 40px 20px;
      background-color: var(--color-bg-white);
      position: relative;
      min-height: 600px; /* Ensure enough space for fixed chat widget in preview */
    }

    .comp-equipment-grid__container {
      max-width: 1440px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 12px;
    }

    .comp-equipment-grid__card {
      background-color: var(--color-bg-card);
      border-radius: var(--radius-card);
      text-decoration: none;
      display: flex;
      flex-direction: column;
      position: relative;
      overflow: hidden;
      transition: transform 0.2s ease-in-out;
    }

    .comp-equipment-grid__card:hover {
      transform: translateY(-2px);
    }

    .comp-equipment-grid__image-wrap {
      height: 170px;
      padding: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .comp-equipment-grid__image-wrap img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }

    .comp-equipment-grid__title {
      color: var(--color-text-main);
      font-size: 17px;
      font-weight: 700;
      text-align: center;
      padding: 0 10px 20px;
      margin: 0;
      line-height: 1.3;
    }

    .comp-equipment-grid__badge {
      position: absolute;
      top: 12px;
      right: -32px;
      background-color: var(--color-accent);
      color: var(--color-text-light);
      font-size: 11px;
      font-weight: 700;
      padding: 4px 35px;
      transform: rotate(45deg);
      text-transform: uppercase;
      letter-spacing: 1px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      z-index: 2;
    }

    /* Chat Widget Styles */
    .comp-equipment-grid__chat-wrapper {
      position: fixed;
      bottom: 30px;
      right: 0; /* Aligned to right edge as in screenshot */
      display: flex;
      align-items: flex-end;
      gap: 15px;
      z-index: 100;
      transform: translateX(30px); /* Push FAB partially off-screen to match screenshot */
    }

    .comp-equipment-grid__chat-popup {
      background-color: var(--color-bg-white);
      border-radius: 8px;
      box-shadow: var(--shadow-popup);
      padding: 15px 20px;
      width: 260px;
      position: relative;
      margin-bottom: 15px; /* Lift slightly above FAB center */
    }

    .comp-equipment-grid__chat-header {
      text-align: right;
      margin-bottom: 8px;
    }

    .comp-equipment-grid__chat-logo {
      color: var(--color-accent);
      font-weight: 900;
      font-size: 15px;
      letter-spacing: 0.5px;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .comp-equipment-grid__chat-logo svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    .comp-equipment-grid__chat-text {
      color: var(--color-text-main);
      font-size: 14px;
      line-height: 1.5;
      margin: 0;
    }

    .comp-equipment-grid__chat-fab {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      background-color: #262522; /* Dark neutral from tokens */
      box-shadow: var(--shadow-fab);
      flex-shrink: 0;
    }

    /* Responsive adjustments */
    @media (max-width: 1200px) {
      .comp-equipment-grid__container {
        grid-template-columns: repeat(4, 1fr);
      }
    }

    @media (max-width: 900px) {
      .comp-equipment-grid__container {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    @media (max-width: 600px) {
      .comp-equipment-grid__container {
        grid-template-columns: repeat(2, 1fr);
      }
      .comp-equipment-grid__chat-wrapper {
        transform: translateX(0);
        right: 20px;
        bottom: 20px;
      }
      .comp-equipment-grid__chat-popup {
        display: none; /* Hide popup on small screens to save space */
      }
    }
  </style>

  <div class="comp-equipment-grid__container">
    <!-- Card 1 -->
    <a href="#" class="comp-equipment-grid__card">
      <div class="comp-equipment-grid__image-wrap">
        <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=300&h=200" alt="Compact Track Loader" style="object-fit: contain; mix-blend-mode: multiply;" />
      </div>
      <h3 class="comp-equipment-grid__title">Compact Track<br>Loader</h3>
    </a>

    <!-- Card 2 -->
    <a href="#" class="comp-equipment-grid__card">
      <div class="comp-equipment-grid__image-wrap">
        <img src="https://images.unsplash.com/photo-1578319439584-104c94d37305?auto=format&fit=crop&q=80&w=300&h=200" alt="Excavator" style="object-fit: contain; mix-blend-mode: multiply;" />
      </div>
      <h3 class="comp-equipment-grid__title">Excavator</h3>
    </a>

    <!-- Card 3 -->
    <a href="#" class="comp-equipment-grid__card">
      <div class="comp-equipment-grid__image-wrap">
        <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=300&h=200" alt="Articulating Boom Lift" style="object-fit: contain; mix-blend-mode: multiply;" />
      </div>
      <h3 class="comp-equipment-grid__title">Articulating<br>Boom Lift</h3>
    </a>

    <!-- Card 4 -->
    <a href="#" class="comp-equipment-grid__card">
      <div class="comp-equipment-grid__image-wrap">
        <img src="https://images.unsplash.com/photo-1504307651254-35680f356f12?auto=format&fit=crop&q=80&w=300&h=200" alt="Scissor Lift" style="object-fit: contain; mix-blend-mode: multiply;" />
      </div>
      <h3 class="comp-equipment-grid__title">Scissor Lift</h3>
    </a>

    <!-- Card 5 -->
    <a href="#" class="comp-equipment-grid__card">
      <div class="comp-equipment-grid__image-wrap">
        <img src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&q=80&w=300&h=200" alt="Forklift" style="object-fit: contain; mix-blend-mode: multiply;" />
      </div>
      <h3 class="comp-equipment-grid__title">Forklift</h3>
    </a>

    <!-- Card 6 -->
    <a href="#" class="comp-equipment-grid__card">
      <div class="comp-equipment-grid__badge">NEW</div>
      <div class="comp-equipment-grid__image-wrap">
        <img src="https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&q=80&w=300&h=200" alt="Truck" style="object-fit: contain; mix-blend-mode: multiply;" />
      </div>
      <h3 class="comp-equipment-grid__title">Truck</h3>
    </a>

    <!-- Card 7 (Second Row) -->
    <a href="#" class="comp-equipment-grid__card">
      <div class="comp-equipment-grid__image-wrap">
        <img src="https://images.unsplash.com/photo-1580901368919-7738efb0f87e?auto=format&fit=crop&q=80&w=300&h=200" alt="Dozer" style="object-fit: contain; mix-blend-mode: multiply;" />
      </div>
      <h3 class="comp-equipment-grid__title">Dozer</h3>
    </a>
  </div>

  <!-- Floating Chat Widget -->
  <div class="comp-equipment-grid__chat-wrapper">
    <div class="comp-equipment-grid__chat-popup">
      <div class="comp-equipment-grid__chat-header">
        <span class="comp-equipment-grid__chat-logo">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 16.5c0 .38-.21.71-.53.88l-7.9 4.44c-.16.12-.36.18-.57.18-.21 0-.41-.06-.57-.18l-7.9-4.44A.991.991 0 0 1 3 16.5v-9c0-.38.21-.71.53-.88l7.9-4.44c.16-.12.36-.18.57-.18.21 0 .41.06.57.18l7.9 4.44c.32.17.53.5.53.88v9zM12 4.15L5.4 7.86l6.6 3.71 6.6-3.71L12 4.15zm-6.6 5.43v6.27l5.6 3.15v-6.27l-5.6-3.15zm13.2 0l-5.6 3.15v6.27l5.6-3.15v-6.27z"/>
          </svg>
          BRAND
        </span>
      </div>
      <p class="comp-equipment-grid__chat-text">
        Equipment questions? Help with rentals, let us know!
      </p>
    </div>
    <div class="comp-equipment-grid__chat-fab"></div>
  </div>
</div>
```

---

## Page: Desktop-Dark.Png

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** dark-theme, sticky-bar, tap-to-call
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --bg-color: #262522;
      --text-color: #ffffff;
      --text-muted: #afaeac;
      --border-color: #4f4e4a;
      --accent-color: #9a7d32;
      font-family: 'Roboto', sans-serif;
      background-color: var(--bg-color);
      color: var(--text-color);
      padding: 12px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--border-color);
    }
    .comp-header-nav .left-section {
      display: flex;
      align-items: center;
      gap: 32px;
    }
    .comp-header-nav .logo {
      font-size: 24px;
      font-weight: 700;
      letter-spacing: 1px;
      color: var(--accent-color);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .comp-header-nav .nav-links {
      display: flex;
      align-items: center;
      gap: 24px;
    }
    .comp-header-nav .nav-link {
      color: var(--text-color);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
    }
    .comp-header-nav .nav-link svg {
      width: 12px;
      height: 12px;
    }
    .comp-header-nav .right-section {
      display: flex;
      align-items: center;
      gap: 24px;
    }
    .comp-header-nav .contact-info {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
    }
    .comp-header-nav .contact-text {
      display: flex;
      flex-direction: column;
    }
    .comp-header-nav .contact-phone {
      font-weight: 700;
      font-size: 14px;
    }
    .comp-header-nav .contact-support {
      color: var(--text-muted);
      font-size: 11px;
    }
    .comp-header-nav .btn-outline {
      background: transparent;
      border: 1px solid var(--text-color);
      color: var(--text-color);
      padding: 8px 16px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .comp-header-nav .btn-cart {
      background: var(--text-color);
      color: #000000;
      border: none;
      padding: 8px 16px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    @media (max-width: 990px) {
      .comp-header-nav .nav-links,
      .comp-header-nav .contact-info,
      .comp-header-nav .btn-outline {
        display: none;
      }
    }
  </style>
  <div class="left-section">
    <a href="#" class="logo">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 22h20L12 2zm0 4l7.5 15h-15L12 6z"/></svg>
      EQUIPRENT
    </a>
    <div class="nav-links">
      <a class="nav-link">Equipment Rentals <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></a>
      <a class="nav-link">List Your Equipment <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></a>
    </div>
  </div>
  <div class="right-section">
    <div class="contact-info">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
      <div class="contact-text">
        <span class="contact-phone">Sales: 1-800-555-0199</span>
        <span class="contact-support">Support: 1-800-555-0198</span>
      </div>
    </div>
    <button class="btn-outline">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
      Browse Rentals
    </button>
    <button class="btn-cart">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 20a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm7 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-9.8-2h11.6L21 7H6.2L5 3H2v2h2l3.6 13.5A2 2 0 0 0 9 20z"/></svg>
      0
    </button>
  </div>
</div>
```

### Hero Search Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen, search
- **Tags:** hero-image, search-bar, direct-response
- **Reusability:** medium

```html
<div class="comp-hero-search">
  <style>
    .comp-hero-search {
      --bg-overlay: rgba(0, 0, 0, 0.5);
      --text-color: #ffffff;
      --accent-color: #9a7d32;
      --input-bg: #ffffff;
      --input-text: #383733;
      --input-border: #e8e8e8;
      font-family: 'Roboto', sans-serif;
      position: relative;
      padding: 120px 24px;
      text-align: center;
      background-image: linear-gradient(var(--bg-overlay), var(--bg-overlay)), url('/images/hero-construction-equipment.jpg');
      background-size: cover;
      background-position: center;
      background-color: #262522; /* Fallback */
    }
    .comp-hero-search .content {
      position: relative;
      z-index: 2;
      max-width: 900px;
      margin: 0 auto;
    }
    .comp-hero-search h1 {
      font-size: 44px;
      font-weight: 700;
      color: var(--text-color);
      margin: 0 0 16px 0;
      line-height: 1.2;
    }
    .comp-hero-search p {
      font-size: 18px;
      font-weight: 400;
      color: var(--text-color);
      margin: 0 0 40px 0;
    }
    .comp-hero-search .search-container {
      display: flex;
      gap: 8px;
      justify-content: center;
      align-items: center;
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-hero-search .input-group {
      display: flex;
      align-items: center;
      background: var(--input-bg);
      border-radius: 4px;
      padding: 12px 16px;
      flex: 1;
      color: var(--input-text);
      font-size: 14px;
      cursor: pointer;
      border: 1px solid transparent;
    }
    .comp-hero-search .input-group:hover {
      border-color: var(--accent-color);
    }
    .comp-hero-search .input-group svg {
      margin-right: 12px;
      color: #94928f;
    }
    .comp-hero-search .input-group .chevron {
      margin-left: auto;
      margin-right: 0;
    }
    .comp-hero-search .search-btn {
      background: var(--accent-color);
      color: var(--text-color);
      border: none;
      border-radius: 4px;
      padding: 14px 20px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
    }
    .comp-hero-search .search-btn:hover {
      background: #826929;
    }
    @media (max-width: 768px) {
      .comp-hero-search h1 {
        font-size: 32px;
      }
      .comp-hero-search .search-container {
        flex-direction: column;
      }
      .comp-hero-search .input-group {
        width: 100%;
        box-sizing: border-box;
      }
      .comp-hero-search .search-btn {
        width: 100%;
      }
    }
  </style>
  <div class="content">
    <h1>Rent the Equipment You Need, When You Need it</h1>
    <p>Search construction equipment rental companies and book heavy equipment online.</p>
    
    <div class="search-container">
      <div class="input-group">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        <span>Set your Location</span>
        <svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
      </div>
      <div class="input-group">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
        <span>Tue, Jun 30 – Wed, Jul 1</span>
        <svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
      </div>
      <button class="search-btn" aria-label="Search">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
      </button>
    </div>
  </div>
</div>
```

### Popular Rental Equipment Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** product-grid, visual-navigation
- **Reusability:** high

```html
<div class="comp-popular-equipment">
  <style>
    .comp-popular-equipment {
      --bg-color: #ffffff;
      --card-bg: #f7f7f7;
      --text-main: #000000;
      --text-muted: #4f4e4a;
      --accent: #9a7d32;
      font-family: 'Roboto', sans-serif;
      background-color: var(--bg-color);
      padding: 60px 24px;
      position: relative;
    }
    .comp-popular-equipment .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-popular-equipment h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 32px 0;
    }
    .comp-popular-equipment .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }
    .comp-popular-equipment .card {
      background: var(--card-bg);
      border-radius: 6px;
      padding: 24px 16px;
      text-align: center;
      text-decoration: none;
      color: var(--text-main);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s;
    }
    .comp-popular-equipment .card:hover {
      transform: translateY(-4px);
    }
    .comp-popular-equipment .card img {
      width: 100px;
      height: 80px;
      object-fit: contain;
      margin-bottom: 16px;
    }
    .comp-popular-equipment .card span {
      font-size: 14px;
      font-weight: 700;
      line-height: 1.4;
    }
    .comp-popular-equipment .see-all {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-muted);
      text-decoration: none;
      font-size: 14px;
      font-weight: 400;
    }
    .comp-popular-equipment .see-all svg {
      background: #e8e8e8;
      border-radius: 50%;
      padding: 4px;
    }
    
    /* Floating Elements */
    .comp-popular-equipment .floating-help {
      position: absolute;
      right: 24px;
      top: 60px;
      background: #ffffff;
      border-radius: 8px;
      padding: 16px;
      box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 12px;
      max-width: 250px;
      display: flex;
      align-items: flex-start;
      gap: 12px;
      z-index: 10;
    }
    .comp-popular-equipment .floating-help .badge {
      position: absolute;
      top: -10px;
      left: -10px;
      background: var(--accent);
      color: white;
      font-size: 10px;
      font-weight: 700;
      padding: 4px 8px;
      transform: rotate(-15deg);
    }
    .comp-popular-equipment .floating-help img {
      width: 60px;
      height: auto;
    }
    .comp-popular-equipment .floating-help p {
      font-size: 12px;
      color: var(--text-muted);
      margin: 0;
      line-height: 1.4;
    }
    .comp-popular-equipment .floating-help .close {
      position: absolute;
      top: 8px;
      right: 8px;
      cursor: pointer;
      color: #94928f;
    }
    .comp-popular-equipment .chat-btn {
      position: absolute;
      right: 24px;
      bottom: 24px;
      width: 50px;
      height: 50px;
      background: #346fd5;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      box-shadow: rgba(0, 0, 0, 0.2) 0px 4px 12px;
      cursor: pointer;
      z-index: 10;
    }
    @media (max-width: 1024px) {
      .comp-popular-equipment .floating-help {
        display: none;
      }
    }
  </style>
  <div class="container">
    <h2>Popular Rental Equipment</h2>
    <div class="grid">
      <a href="#" class="card">
        <img src="/images/equip-track-loader.png" alt="Compact Track Loader">
        <span>Compact Track<br>Loader</span>
      </a>
      <a href="#" class="card">
        <img src="/images/equip-excavator.png" alt="Excavator">
        <span>Excavator</span>
      </a>
      <a href="#" class="card">
        <img src="/images/equip-boom-lift.png" alt="Articulating Boom Lift">
        <span>Articulating<br>Boom Lift</span>
      </a>
      <a href="#" class="card">
        <img src="/images/equip-scissor-lift.png" alt="Scissor Lift">
        <span>Scissor Lift</span>
      </a>
      <a href="#" class="card">
        <img src="/images/equip-forklift.png" alt="Forklift">
        <span>Forklift</span>
      </a>
      <a href="#" class="card">
        <img src="/images/equip-dozer.png" alt="Dozer">
        <span>Dozer</span>
      </a>
    </div>
    <a href="#" class="see-all">
      See all 
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
    </a>
  </div>
  
  <div class="floating-help">
    <div class="badge">NEW</div>
    <img src="/images/equip-truck.png" alt="Truck">
    <p>Equipment questions? Help on rentals, let us know!</p>
    <svg class="close" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
  </div>
  
  <div class="chat-btn">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
  </div>
</div>
```

### Popular Rental Locations
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** local-seo, navigation
- **Tags:** location-grid, local-search
- **Reusability:** high

```html
<div class="comp-popular-locations">
  <style>
    .comp-popular-locations {
      --bg-color: #f7f7f7;
      --card-bg: #ffffff;
      --text-main: #000000;
      --text-muted: #4f4e4a;
      --accent: #9a7d32;
      font-family: 'Roboto', sans-serif;
      background-color: var(--bg-color);
      padding: 60px 24px;
    }
    .comp-popular-locations .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-popular-locations h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 8px 0;
    }
    .comp-popular-locations p.subtitle {
      font-size: 16px;
      color: var(--text-muted);
      margin: 0 0 32px 0;
    }
    .comp-popular-locations .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }
    .comp-popular-locations .card {
      background: var(--card-bg);
      border-radius: 6px;
      padding: 32px 16px;
      text-align: center;
      text-decoration: none;
      color: var(--text-main);
      font-weight: 700;
      font-size: 16px;
      box-shadow: rgba(0, 0, 0, 0.02) 0px 2px 8px;
      transition: box-shadow 0.2s;
    }
    .comp-popular-locations .card:hover {
      box-shadow: rgba(0, 0, 0, 0.08) 0px 4px 12px;
    }
    .comp-popular-locations .show-more {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-muted);
      text-decoration: none;
      font-size: 14px;
      margin-bottom: 48px;
    }
    .comp-popular-locations .show-more svg {
      background: #e8e8e8;
      border-radius: 50%;
      padding: 4px;
    }
    .comp-popular-locations .search-cta {
      text-align: center;
      border-top: 1px solid #e8e8e8;
      padding-top: 48px;
    }
    .comp-popular-locations .search-cta p {
      font-size: 14px;
      color: var(--text-muted);
      margin: 0 0 16px 0;
    }
    .comp-popular-locations .btn-search {
      background: var(--accent);
      color: #ffffff;
      border: none;
      padding: 12px 24px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
  </style>
  <div class="container">
    <h2>Popular Rental Locations</h2>
    <p class="subtitle">Rent equipment from over 15,000+ rental partners across North America.</p>
    
    <div class="grid">
      <a href="#" class="card">Dallas, TX</a>
      <a href="#" class="card">Miami, FL</a>
      <a href="#" class="card">Atlanta, GA</a>
      <a href="#" class="card">Toronto, ON</a>
      <a href="#" class="card">Los Angeles, CA</a>
      <a href="#" class="card">Houston, TX</a>
      <a href="#" class="card">Orlando, FL</a>
      <a href="#" class="card">Charlotte, NC</a>
    </div>
    
    <a href="#" class="show-more">
      Show more locations 
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
    </a>
    
    <div class="search-cta">
      <p>Don't see your city? Search for rental companies near you:</p>
      <button class="btn-search">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
        Search near you
      </button>
    </div>
  </div>
</div>
```

### Value Proposition Grid
- **Category:** Trust-Building
- **Position:** mid page
- **Conversion Function:** education, credibility
- **Tags:** value-props, feature-grid
- **Reusability:** high

```html
<div class="comp-value-props">
  <style>
    .comp-value-props {
      --bg-color: #ffffff;
      --card-bg: #f7f7f7;
      --text-main: #000000;
      --text-body: #4f4e4a;
      font-family: 'Roboto', sans-serif;
      background-color: var(--bg-color);
      padding: 60px 24px;
    }
    .comp-value-props .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-value-props h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 32px 0;
    }
    .comp-value-props .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 24px;
    }
    .comp-value-props .card {
      background: var(--card-bg);
      border-radius: 6px;
      padding: 32px 24px;
    }
    .comp-value-props .card h3 {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 12px 0;
    }
    .comp-value-props .card p {
      font-size: 14px;
      color: var(--text-body);
      line-height: 1.5;
      margin: 0;
    }
  </style>
  <div class="container">
    <h2>Why Contractors Choose EQUIPRENT</h2>
    <div class="grid">
      <div class="card">
        <h3>More Options</h3>
        <p>Explore equipment across North America from nationwide, regional, and local rental partners, giving you more options than ever before.</p>
      </div>
      <div class="card">
        <h3>Transparent Prices</h3>
        <p>Compare rates and availability from multiple rental companies with the touch of a button.</p>
      </div>
      <div class="card">
        <h3>Convenient & Easy</h3>
        <p>Book, track, and manage your orders anytime from any device with our online rental platform.</p>
      </div>
      <div class="card">
        <h3>We've Got Your Back</h3>
        <p>Need help with your order, or have an issue with your rental? Our knowledgeable support team is here to help you with every detail.</p>
      </div>
    </div>
  </div>
</div>
```

### How It Works Section
- **Category:** Education
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** steps, process-list
- **Reusability:** medium

```html
<div class="comp-how-it-works">
  <style>
    .comp-how-it-works {
      --bg-color: #f7f7f7;
      --text-main: #000000;
      --text-body: #4f4e4a;
      --accent: #9a7d32;
      font-family: 'Roboto', sans-serif;
      background-color: var(--bg-color);
      padding: 80px 24px;
    }
    .comp-how-it-works .container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 64px;
    }
    .comp-how-it-works .left-col h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }
    .comp-how-it-works .left-col p {
      font-size: 16px;
      color: var(--text-body);
      line-height: 1.6;
      margin: 0;
    }
    .comp-how-it-works .right-col {
      display: flex;
      flex-direction: column;
      gap: 32px;
    }
    .comp-how-it-works .step {
      display: flex;
      gap: 16px;
    }
    .comp-how-it-works .step-number {
      width: 32px;
      height: 32px;
      border: 1px solid var(--accent);
      color: var(--accent);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 14px;
      flex-shrink: 0;
    }
    .comp-how-it-works .step-content h3 {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 8px 0;
      padding-top: 6px;
    }
    .comp-how-it-works .step-content p {
      font-size: 14px;
      color: var(--text-body);
      line-height: 1.5;
      margin: 0;
    }
    .comp-how-it-works .links {
      margin-top: 48px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .comp-how-it-works .link-item {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-body);
      text-decoration: none;
      font-size: 14px;
    }
    .comp-how-it-works .link-item svg {
      background: #e8e8e8;
      border-radius: 50%;
      padding: 2px;
      color: var(--text-main);
    }
    @media (max-width: 768px) {
      .comp-how-it-works .container {
        grid-template-columns: 1fr;
        gap: 40px;
      }
    }
  </style>
  <div class="container">
    <div class="left-col">
      <h2>How Renting Online Works</h2>
      <p>Through our rental partners, you can find machines from construction equipment suppliers like Bobcat, John Deere, Cat, Genie, JLG, Lull, and more in just a few clicks.</p>
      
      <div class="links">
        <a href="#" class="link-item">
          See all brands available for rent
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
        </a>
        <a href="#" class="link-item">
          See EQUIPRENT's rental partners
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
        </a>
      </div>
    </div>
    
    <div class="right-col">
      <div class="step">
        <div class="step-number">1</div>
        <div class="step-content">
          <h3>Search Equipment</h3>
          <p>Find the heavy equipment and machinery you need to get the job done and sort equipment by their specs.</p>
        </div>
      </div>
      <div class="step">
        <div class="step-number">2</div>
        <div class="step-content">
          <h3>Compare Prices</h3>
          <p>Set your location to see prices, rental companies, and construction equipment suppliers available in the area.</p>
        </div>
      </div>
      <div class="step">
        <div class="step-number">3</div>
        <div class="step-content">
          <h3>Rent Equipment Online</h3>
          <p>Book your equipment rental through our secure checkout and we'll do the rest.</p>
        </div>
      </div>
    </div>
  </div>
</div>
```

### B2B Callout Section
- **Category:** Direct-Response
- **Position:** mid page
- **Conversion Function:** lead-gen
- **Tags:** b2b, text-center
- **Reusability:** medium

```html
<div class="comp-b2b-callout">
  <style>
    .comp-b2b-callout {
      --bg-color: #ffffff;
      --text-main: #000000;
      --text-body: #4f4e4a;
      font-family: 'Roboto', sans-serif;
      background-color: var(--bg-color);
      padding: 80px 24px;
      text-align: center;
    }
    .comp-b2b-callout .container {
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-b2b-callout h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 16px 0;
    }
    .comp-b2b-callout p {
      font-size: 16px;
      color: var(--text-body);
      line-height: 1.6;
      margin: 0 0 32px 0;
    }
    .comp-b2b-callout .btn-outline {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: transparent;
      border: 1px solid var(--text-main);
      color: var(--text-main);
      padding: 12px 24px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      transition: background 0.2s;
    }
    .comp-b2b-callout .btn-outline:hover {
      background: #f7f7f7;
    }
  </style>
  <div class="container">
    <h2>EQUIPRENT for Equipment Rental Companies</h2>
    <p>From ERP integration to eCommerce websites to easy order management, EQUIPRENT is bringing first-of-their-kind solutions to heavy equipment rental companies.</p>
    <a href="#" class="btn-outline">
      Read more
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>
  </div>
</div>
```

### Testimonial Carousel
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** testimonials, reviews
- **Reusability:** high

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-color: #f7f7f7;
      --card-bg: #ffffff;
      --text-main: #000000;
      --text-body: #4f4e4a;
      --accent: #9a7d32;
      font-family: 'Roboto', sans-serif;
      background-color: var(--bg-color);
      padding: 80px 24px;
      text-align: center;
    }
    .comp-testimonials .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-testimonials h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 48px 0;
    }
    .comp-testimonials .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      margin-bottom: 40px;
      text-align: left;
    }
    .comp-testimonials .card {
      background: var(--card-bg);
      border-radius: 6px;
      padding: 40px;
      box-shadow: rgba(0, 0, 0, 0.02) 0px 4px 12px;
    }
    .comp-testimonials .card h3 {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 16px 0;
    }
    .comp-testimonials .card p {
      font-size: 14px;
      color: var(--text-body);
      line-height: 1.6;
      margin: 0;
    }
    .comp-testimonials .controls {
      display: flex;
      justify-content: center;
      gap: 16px;
    }
    .comp-testimonials .control-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: var(--accent);
      color: #ffffff;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    @media (max-width: 768px) {
      .comp-testimonials .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
  <div class="container">
    <h2>What contractors are saying about EQUIPRENT</h2>
    
    <div class="grid">
      <div class="card">
        <h3>Silverfern Landscaping Group</h3>
        <p>"EQUIPRENT shopped the market for me, giving us a broad choice of equipment. This is what differentiates them from a rental house. They are there to help with everything ... fixing things, insurance, all the details. EQUIPRENT allowed me to scale up and down without overhead challenges."</p>
      </div>
      <div class="card">
        <h3>UFC Contracting Inc</h3>
        <p>"The way that the EQUIPRENT platform is set-up - it's risk-free. They take care of the whole process and have an established team behind them. The folks at EQUIPRENT are a bunch of friendly, professional people that genuinely want to help you and your business succeed."</p>
      </div>
    </div>
    
    <div class="controls">
      <button class="control-btn" aria-label="Previous">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
      </button>
      <button class="control-btn" aria-label="Next">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </button>
    </div>
  </div>
</div>
```

### FAQ Accordion
- **Category:** FAQ Accordion
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** accordion, faq
- **Reusability:** high

```html
<div class="comp-faq">
  <style>
    .comp-faq {
      --bg-color: #ffffff;
      --item-bg: #f7f7f7;
      --text-main: #000000;
      --border-color: #e8e8e8;
      font-family: 'Roboto', sans-serif;
      background-color: var(--bg-color);
      padding: 80px 24px;
    }
    .comp-faq .container {
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-faq h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 40px 0;
      text-align: center;
    }
    .comp-faq .accordion {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .comp-faq .accordion-item {
      background: var(--item-bg);
      padding: 20px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
      border-radius: 4px;
    }
    .comp-faq .accordion-item span {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-main);
    }
    .comp-faq .accordion-item svg {
      color: #94928f;
    }
  </style>
  <div class="container">
    <h2>Frequently asked questions</h2>
    
    <div class="accordion">
      <div class="accordion-item">
        <span>Who and what is EQUIPRENT?</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
      </div>
      <div class="accordion-item">
        <span>What makes renting on EQUIPRENT different?</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
      </div>
      <div class="accordion-item">
        <span>What equipment is available on EQUIPRENT?</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
      </div>
      <div class="accordion-item">
        <span>Does EQUIPRENT have any physical locations for me to visit?</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
      </div>
      <div class="accordion-item">
        <span>How many hours are included on my rental?</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
      </div>
      <div class="accordion-item">
        <span>How does EQUIPRENT handle rental extensions?</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="

---

## Page: Desktop-Light.Png

### [Header Navigation]
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** dark-theme, sticky-bar, tap-to-call, dropdown-menu
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --bg-color: #262522;
      --text-color: #ffffff;
      --text-muted: #afaeac;
      --border-color: #4f4e4a;
      --accent-color: #9a7d32;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-sans);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 32px;
      border-bottom: 1px solid var(--border-color);
      font-size: 14px;
    }

    .comp-header-nav .logo {
      font-size: 24px;
      font-weight: 700;
      letter-spacing: 1px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .comp-header-nav .logo-icon {
      width: 24px;
      height: 24px;
      background-color: var(--accent-color);
      border-radius: 4px;
    }

    .comp-header-nav .nav-links {
      display: flex;
      align-items: center;
      gap: 32px;
    }

    .comp-header-nav .nav-item {
      display: flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      font-weight: 600;
    }

    .comp-header-nav .nav-item svg {
      width: 12px;
      height: 12px;
      fill: currentColor;
    }

    .comp-header-nav .contact-info {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-left: auto;
      margin-right: 32px;
    }

    .comp-header-nav .contact-icon {
      width: 16px;
      height: 16px;
      fill: var(--text-muted);
    }

    .comp-header-nav .contact-text {
      display: flex;
      flex-direction: column;
    }

    .comp-header-nav .contact-phone {
      font-weight: 700;
    }

    .comp-header-nav .contact-sub {
      font-size: 11px;
      color: var(--text-muted);
    }

    .comp-header-nav .actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .comp-header-nav .btn-outline {
      border: 1px solid var(--border-color);
      background: transparent;
      color: var(--text-color);
      padding: 10px 20px;
      border-radius: 6px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }

    .comp-header-nav .btn-outline svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    .comp-header-nav .btn-cart {
      background: var(--text-color);
      color: var(--bg-color);
      border: none;
      padding: 10px 16px;
      border-radius: 6px;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }

    .comp-header-nav .btn-cart svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    @media (max-width: 1024px) {
      .comp-header-nav .nav-links,
      .comp-header-nav .contact-info {
        display: none;
      }
    }
  </style>

  <div class="logo">
    <div class="logo-icon"></div>
    [Company Name]
  </div>

  <div class="nav-links">
    <div class="nav-item">
      Equipment Rentals
      <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
    </div>
    <div class="nav-item">
      List Your Equipment
      <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
    </div>
  </div>

  <div class="contact-info">
    <svg class="contact-icon" viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
    <div class="contact-text">
      <span class="contact-phone">Sales: [Phone Number]</span>
      <span class="contact-sub">Support: [Phone Number]</span>
    </div>
  </div>

  <div class="actions">
    <button class="btn-outline">
      <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      Browse Rentals
    </button>
    <button class="btn-cart">
      <svg viewBox="0 0 24 24"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
      0
    </button>
  </div>
</div>
```

### [Hero Search Section]
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen, search
- **Tags:** background-image, search-bar
- **Reusability:** medium

```html
<div class="comp-hero-search">
  <style>
    .comp-hero-search {
      --bg-overlay: rgba(38, 37, 34, 0.6);
      --text-light: #ffffff;
      --accent-color: #9a7d32;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      position: relative;
      background-image: linear-gradient(var(--bg-overlay), var(--bg-overlay)), url('https://images.unsplash.com/photo-1541888081-148c37ce2b55?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80');
      background-size: cover;
      background-position: center;
      padding: 120px 24px;
      text-align: center;
      color: var(--text-light);
      font-family: var(--font-sans);
    }

    .comp-hero-search h1 {
      font-size: 44px;
      font-weight: 700;
      margin: 0 0 16px 0;
      line-height: 1.2;
    }

    .comp-hero-search p {
      font-size: 18px;
      font-weight: 400;
      margin: 0 0 40px 0;
    }

    .comp-hero-search .search-container {
      max-width: 800px;
      margin: 0 auto;
      display: flex;
      background: #ffffff;
      border-radius: 6px;
      padding: 8px;
      gap: 8px;
      box-shadow: rgba(0, 0, 0, 0.1) 0px 10px 30px;
    }

    .comp-hero-search .input-group {
      flex: 1;
      display: flex;
      align-items: center;
      background: #f7f7f7;
      border-radius: 4px;
      padding: 0 16px;
      gap: 12px;
      color: #383733;
    }

    .comp-hero-search .input-group svg {
      width: 20px;
      height: 20px;
      fill: #94928f;
    }

    .comp-hero-search .input-group input {
      border: none;
      background: transparent;
      padding: 16px 0;
      font-size: 16px;
      width: 100%;
      color: #383733;
      outline: none;
    }

    .comp-hero-search .input-group .dropdown-icon {
      width: 16px;
      height: 16px;
      fill: #383733;
      cursor: pointer;
    }

    .comp-hero-search .btn-search {
      background-color: var(--accent-color);
      border: none;
      border-radius: 4px;
      width: 56px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background-color 0.2s;
    }

    .comp-hero-search .btn-search:hover {
      background-color: #826929;
    }

    .comp-hero-search .btn-search svg {
      width: 24px;
      height: 24px;
      fill: #ffffff;
    }

    @media (max-width: 768px) {
      .comp-hero-search h1 {
        font-size: 32px;
      }
      .comp-hero-search .search-container {
        flex-direction: column;
        background: transparent;
        box-shadow: none;
        padding: 0;
      }
      .comp-hero-search .input-group {
        background: #ffffff;
      }
      .comp-hero-search .btn-search {
        width: 100%;
        padding: 16px;
      }
    }
  </style>

  <h1>Rent the Equipment You Need, When You Need it</h1>
  <p>Search construction equipment rental companies and book heavy equipment online.</p>

  <div class="search-container">
    <div class="input-group">
      <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
      <input type="text" placeholder="Set your Location" value="Set your Location" readonly>
      <svg class="dropdown-icon" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
    </div>
    <div class="input-group">
      <svg viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg>
      <input type="text" placeholder="Dates" value="Tue, Jun 30 – Wed, Jul 1" readonly>
      <svg class="dropdown-icon" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
    </div>
    <button class="btn-search">
      <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
    </button>
  </div>
</div>
```

### [Popular Rental Equipment Grid]
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** grid-layout, image-cards, floating-widget
- **Reusability:** high

```html
<div class="comp-popular-equipment">
  <style>
    .comp-popular-equipment {
      --bg-color: #ffffff;
      --card-bg: #f7f7f7;
      --text-dark: #383733;
      --text-muted: #7d7c78;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 64px 24px;
      font-family: var(--font-sans);
      max-width: 1200px;
      margin: 0 auto;
      position: relative;
    }

    .comp-popular-equipment h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 32px 0;
    }

    .comp-popular-equipment .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 24px;
      margin-bottom: 32px;
    }

    .comp-popular-equipment .card {
      background-color: var(--card-bg);
      border-radius: 6px;
      padding: 24px 16px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      min-height: 180px;
      cursor: pointer;
      transition: transform 0.2s;
      position: relative;
    }

    .comp-popular-equipment .card:hover {
      transform: translateY(-4px);
    }

    .comp-popular-equipment .card img {
      max-width: 120px;
      height: auto;
      margin-bottom: 16px;
      object-fit: contain;
    }

    .comp-popular-equipment .card span {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-dark);
      line-height: 1.4;
    }

    .comp-popular-equipment .badge-new {
      position: absolute;
      top: 0;
      left: 0;
      background-color: #9a7d32;
      color: #fff;
      font-size: 10px;
      font-weight: 700;
      padding: 4px 24px;
      transform: rotate(-45deg) translate(-20px, -15px);
      text-transform: uppercase;
    }
    
    .comp-popular-equipment .card-overflow {
        overflow: hidden;
    }

    .comp-popular-equipment .see-all {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: var(--text-dark);
      text-decoration: none;
      font-weight: 600;
      cursor: pointer;
    }

    .comp-popular-equipment .see-all svg {
      width: 20px;
      height: 20px;
      fill: var(--text-muted);
      background: #e8e8e8;
      border-radius: 50%;
      padding: 4px;
    }

    /* Floating Widget */
    .comp-popular-equipment .floating-widget {
      position: absolute;
      right: 24px;
      top: 64px;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 16px;
      z-index: 10;
    }

    .comp-popular-equipment .widget-bubble {
      background: #ffffff;
      border-radius: 8px;
      padding: 16px;
      box-shadow: rgba(0, 0, 0, 0.1) 0px 10px 30px;
      max-width: 250px;
      position: relative;
      border: 1px solid #e8e8e8;
    }

    .comp-popular-equipment .widget-bubble p {
      margin: 0;
      font-size: 14px;
      color: var(--text-dark);
      line-height: 1.5;
    }

    .comp-popular-equipment .widget-close {
      position: absolute;
      top: 8px;
      right: 8px;
      cursor: pointer;
      width: 16px;
      height: 16px;
      fill: var(--text-muted);
    }

    .comp-popular-equipment .widget-btn {
      width: 56px;
      height: 56px;
      background-color: #346fd5;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: rgba(0, 0, 0, 0.2) 0px 4px 12px;
      cursor: pointer;
    }

    .comp-popular-equipment .widget-btn svg {
      width: 28px;
      height: 28px;
      fill: #ffffff;
    }

    @media (max-width: 768px) {
      .comp-popular-equipment .floating-widget {
        display: none; /* Hide on mobile for cleaner view, or adjust position */
      }
    }
  </style>

  <h2>Popular Rental Equipment</h2>
  
  <div class="grid">
    <div class="card">
      <img src="https://images.unsplash.com/photo-1581092335397-9583eb92d232?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Compact Track Loader">
      <span>Compact Track Loader</span>
    </div>
    <div class="card">
      <img src="https://images.unsplash.com/photo-1572204292164-b35ba40e596b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Excavator">
      <span>Excavator</span>
    </div>
    <div class="card">
      <img src="https://images.unsplash.com/photo-1605647540924-852290f6b0d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Articulating Boom Lift">
      <span>Articulating Boom Lift</span>
    </div>
    <div class="card">
      <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Scissor Lift">
      <span>Scissor Lift</span>
    </div>
    <div class="card">
      <img src="https://images.unsplash.com/photo-1504307651254-35680f356f12?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Forklift">
      <span>Forklift</span>
    </div>
    <div class="card card-overflow">
      <div class="badge-new">NEW</div>
      <img src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Pickup Truck">
      <span>Pickup Truck</span>
    </div>
    <div class="card">
      <img src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Dozer">
      <span>Dozer</span>
    </div>
  </div>

  <a class="see-all">
    See all
    <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
  </a>

  <div class="floating-widget">
    <div class="widget-bubble">
      <svg class="widget-close" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
      <p>Equipment questions? Help on rentals, let us know!</p>
    </div>
    <div class="widget-btn">
      <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>
    </div>
  </div>
</div>
```

### [Popular Rental Locations]
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** local-seo, navigation
- **Tags:** location-grid, cta-button
- **Reusability:** high

```html
<div class="comp-popular-locations">
  <style>
    .comp-popular-locations {
      --bg-color: #f7f7f7;
      --card-bg: #ffffff;
      --text-dark: #383733;
      --text-muted: #7d7c78;
      --accent-color: #9a7d32;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 64px 24px;
      font-family: var(--font-sans);
    }

    .comp-popular-locations .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-popular-locations h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 8px 0;
    }

    .comp-popular-locations p.subtitle {
      font-size: 16px;
      color: var(--text-muted);
      margin: 0 0 32px 0;
    }

    .comp-popular-locations .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }

    .comp-popular-locations .card {
      background-color: var(--card-bg);
      border-radius: 6px;
      padding: 32px 16px;
      text-align: center;
      font-size: 16px;
      font-weight: 700;
      color: var(--text-dark);
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
      cursor: pointer;
      transition: box-shadow 0.2s;
    }

    .comp-popular-locations .card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .comp-popular-locations .show-more {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: var(--text-dark);
      text-decoration: none;
      font-weight: 600;
      cursor: pointer;
      margin-bottom: 48px;
    }

    .comp-popular-locations .show-more svg {
      width: 20px;
      height: 20px;
      fill: var(--text-muted);
      background: #e8e8e8;
      border-radius: 50%;
      padding: 4px;
    }

    .comp-popular-locations .cta-section {
      text-align: center;
      border-top: 1px solid #e8e8e8;
      padding-top: 48px;
    }

    .comp-popular-locations .cta-section p {
      font-size: 14px;
      color: var(--text-muted);
      margin: 0 0 16px 0;
    }

    .comp-popular-locations .btn-search {
      background-color: var(--accent-color);
      color: #ffffff;
      border: none;
      padding: 12px 24px;
      border-radius: 4px;
      font-size: 16px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      transition: background-color 0.2s;
    }

    .comp-popular-locations .btn-search:hover {
      background-color: #826929;
    }

    .comp-popular-locations .btn-search svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }
  </style>

  <div class="container">
    <h2>Popular Rental Locations</h2>
    <p class="subtitle">Rent equipment from over 15,000+ rental partners across North America.</p>
    
    <div class="grid">
      <div class="card">[City 1], [State 1]</div>
      <div class="card">[City 2], [State 2]</div>
      <div class="card">[City 3], [State 3]</div>
      <div class="card">[City 4], [State 4]</div>
      <div class="card">[City 5], [State 5]</div>
      <div class="card">[City 6], [State 6]</div>
      <div class="card">[City 7], [State 7]</div>
      <div class="card">[City 8], [State 8]</div>
    </div>

    <a class="show-more">
      Show more locations
      <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
    </a>

    <div class="cta-section">
      <p>Don't see your city? Search for rental companies near you:</p>
      <button class="btn-search">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        Search near you
      </button>
    </div>
  </div>
</div>
```

### [Why Contractors Choose Us]
- **Category:** Trust-First Homepage
- **Position:** mid page
- **Conversion Function:** trust-building, education
- **Tags:** value-props, grid-layout
- **Reusability:** high

```html
<div class="comp-why-choose">
  <style>
    .comp-why-choose {
      --bg-color: #ffffff;
      --card-bg: #f7f7f7;
      --text-dark: #383733;
      --text-body: #4f4e4a;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 64px 24px;
      font-family: var(--font-sans);
    }

    .comp-why-choose .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-why-choose h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 32px 0;
    }

    .comp-why-choose .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 24px;
    }

    .comp-why-choose .card {
      background-color: var(--card-bg);
      border-radius: 6px;
      padding: 32px 24px;
    }

    .comp-why-choose .card h3 {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
      text-align: center;
    }

    .comp-why-choose .card p {
      font-size: 14px;
      color: var(--text-body);
      line-height: 1.6;
      margin: 0;
    }
  </style>

  <div class="container">
    <h2>Why Contractors Choose [Company Name]</h2>
    
    <div class="grid">
      <div class="card">
        <h3>More Options</h3>
        <p>Explore equipment across North America from nationwide, regional, and local rental partners, giving you more options than ever before.</p>
      </div>
      <div class="card">
        <h3>Transparent Prices</h3>
        <p>Compare rates and availability from multiple rental companies with the touch of a button.</p>
      </div>
      <div class="card">
        <h3>Convenient & Easy</h3>
        <p>Book, track, and manage your orders anytime from any device with our online rental platform.</p>
      </div>
      <div class="card">
        <h3>We've Got Your Back</h3>
        <p>Need help with your order, or have an issue with your rental? Our knowledgeable support team is here to help you with every detail.</p>
      </div>
    </div>
  </div>
</div>
```

### [How Renting Online Works]
- **Category:** Education
- **Position:** mid page
- **Conversion Function:** education, process-steps
- **Tags:** numbered-list, light-bg
- **Reusability:** medium

```html
<div class="comp-how-it-works">
  <style>
    .comp-how-it-works {
      --bg-color: #f7f7f7;
      --text-dark: #383733;
      --text-body: #4f4e4a;
      --accent-color: #9a7d32;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 64px 24px;
      font-family: var(--font-sans);
    }

    .comp-how-it-works .container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 48px;
    }

    .comp-how-it-works .content {
      max-width: 500px;
    }

    .comp-how-it-works h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-how-it-works p.intro {
      font-size: 16px;
      color: var(--text-body);
      line-height: 1.6;
      margin: 0 0 32px 0;
    }

    .comp-how-it-works .step-list {
      display: flex;
      flex-direction: column;
      gap: 24px;
      margin-bottom: 40px;
    }

    .comp-how-it-works .step {
      display: flex;
      gap: 16px;
    }

    .comp-how-it-works .step-number {
      width: 24px;
      height: 24px;
      border: 1px solid var(--accent-color);
      color: var(--accent-color);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 700;
      flex-shrink: 0;
    }

    .comp-how-it-works .step-content h4 {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 8px 0;
    }

    .comp-how-it-works .step-content p {
      font-size: 14px;
      color: var(--text-body);
      line-height: 1.5;
      margin: 0;
    }

    .comp-how-it-works .links {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .comp-how-it-works .link-item {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: var(--text-dark);
      text-decoration: none;
      font-weight: 600;
      cursor: pointer;
    }

    .comp-how-it-works .link-item svg {
      width: 16px;
      height: 16px;
      fill: #ffffff;
      background: var(--text-dark);
      border-radius: 50%;
      padding: 2px;
    }

    @media (max-width: 768px) {
      .comp-how-it-works .container {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="container">
    <div class="content">
      <h2>How Renting Online Works</h2>
      <p class="intro">Through our rental partners, you can find machines from construction equipment suppliers like [Brand 1], [Brand 2], [Brand 3], [Brand 4], [Brand 5], and more in just a few clicks.</p>
      
      <div class="step-list">
        <div class="step">
          <div class="step-number">1</div>
          <div class="step-content">
            <h4>Search Equipment</h4>
            <p>Find the heavy equipment and machinery you need to get the job done and sort equipment by their specs.</p>
          </div>
        </div>
        <div class="step">
          <div class="step-number">2</div>
          <div class="step-content">
            <h4>Compare Prices</h4>
            <p>Set your location to see prices, rental companies, and construction equipment suppliers available in the area.</p>
          </div>
        </div>
        <div class="step">
          <div class="step-number">3</div>
          <div class="step-content">
            <h4>Rent Equipment Online</h4>
            <p>Book your equipment rental through our secure checkout and we'll do the rest.</p>
          </div>
        </div>
      </div>

      <div class="links">
        <a class="link-item">
          See all brands available for rent
          <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
        </a>
        <a class="link-item">
          See [Company Name]'s rental partners
          <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
        </a>
      </div>
    </div>
    <div class="image-placeholder">
      <!-- Image would go here based on typical layout, but screenshot shows empty space -->
    </div>
  </div>
</div>
```

### [B2B CTA Section]
- **Category:** Direct-Response
- **Position:** mid page
- **Conversion Function:** lead-gen
- **Tags:** centered-text, outline-button
- **Reusability:** high

```html
<div class="comp-b2b-cta">
  <style>
    .comp-b2b-cta {
      --bg-color: #ffffff;
      --text-dark: #383733;
      --text-body: #4f4e4a;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 80px 24px;
      font-family: var(--font-sans);
      text-align: center;
    }

    .comp-b2b-cta .container {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-b2b-cta h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-b2b-cta p {
      font-size: 16px;
      color: var(--text-body);
      line-height: 1.6;
      margin: 0 0 32px 0;
    }

    .comp-b2b-cta .btn-outline {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      border: 2px solid var(--text-dark);
      background: transparent;
      color: var(--text-dark);
      padding: 12px 32px;
      border-radius: 4px;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.2s;
    }

    .comp-b2b-cta .btn-outline:hover {
      background: var(--text-dark);
      color: #ffffff;
    }

    .comp-b2b-cta .btn-outline svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
  </style>

  <div class="container">
    <h2>[Company Name] for Equipment Rental Companies</h2>
    <p>From ERP integration to eCommerce websites to easy order management, [Company Name] is bringing first-of-their-kind solutions to heavy equipment rental companies.</p>
    <a href="#" class="btn-outline">
      Read more
      <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
    </a>
  </div>
</div>
```

### [Testimonials Carousel]
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** testimonial-cards, slider-controls
- **Reusability:** medium

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-color: #f7f7f7;
      --card-bg: #ffffff;
      --text-dark: #383733;
      --text-body: #4f4e4a;
      --accent-color: #9a7d32;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 80px 24px;
      font-family: var(--font-sans);
    }

    .comp-testimonials .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-testimonials h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 48px 0;
      text-align: center;
    }

    .comp-testimonials .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 32px;
      margin-bottom: 40px;
    }

    .comp-testimonials .card {
      background-color: var(--card-bg);
      border-radius: 6px;
      padding: 40px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.02);
    }

    .comp-testimonials .card h4 {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-testimonials .card p {
      font-size: 16px;
      color: var(--text-body);
      line-height: 1.6;
      margin: 0;
    }

    .comp-testimonials .controls {
      display: flex;
      justify-content: center;
      gap: 16px;
    }

    .comp-testimonials .control-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: var(--accent-color);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border: none;
    }

    .comp-testimonials .control-btn svg {
      width: 24px;
      height: 24px;
      fill: #ffffff;
    }

    @media (max-width: 768px) {
      .comp-testimonials .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="container">
    <h2>What contractors are saying about [Company Name]</h2>
    
    <div class="grid">
      <div class="card">
        <h4>[Client Company Group]</h4>
        <p>"[Company Name] shopped the market for me, giving us a broad choice of equipment. This is what differentiates them from a rental house. They are there to help with everything ... fixing things, insurance, all the details. [Company Name] allowed me to scale up and down without overhead challenges."</p>
      </div>
      <div class="card">
        <h4>[Client Contracting Inc]</h4>
        <p>"The way that the [Company Name] platform is set-up - it's risk-free. They take care of the whole process and have an established team behind them. The folks at [Company Name] are a bunch of friendly, professional people that genuinely want to help you and your business succeed."</p>
      </div>
    </div>

    <div class="controls">
      <button class="control-btn">
        <svg viewBox="0 0 24 24"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/></svg>
      </button>
      <button class="control-btn">
        <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
      </button>
    </div>
  </div>
</div>
```

### [FAQ Accordion]
- **Category:** FAQ Accordion
- **Position:** mid page
- **Conversion Function:** education, seo
- **Tags:** accordion-list, light-bg
- **Reusability:** high

```html
<div class="comp-faq">
  <style>
    .comp-faq {
      --bg-color: #ffffff;
      --list-bg: #f7f7f7;
      --text-dark: #383733;
      --border-color: #e8e8e8;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 80px 24px;
      font-family: var(--font-sans);
    }

    .comp-faq .container {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-faq h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 40px 0;
      text-align: center;
    }

    .comp-faq .accordion {
      background-color: var(--list-bg);
      border-radius: 6px;
      overflow: hidden;
    }

    .comp-faq .accordion-item {
      border-bottom: 1px solid var(--border-color);
    }

    .comp-faq .accordion-item:last-child {
      border-bottom: none;
    }

    .comp-faq .accordion-header {
      padding: 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;


---

## Page: Full-Page.Png

### Header Navigation
- **Category:** Header, Sticky Mobile Bar
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** dark-theme, tap-to-call, dropdown-menu
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --bg-color: #262522;
      --text-color: #ffffff;
      --accent-color: #9a7d32;
      --border-color: #4f4e4a;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-sans);
      padding: 16px 40px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }

    .comp-header-nav .logo {
      font-size: 28px;
      font-weight: 700;
      letter-spacing: 2px;
      color: var(--accent-color);
      text-decoration: none;
      display: flex;
      align-items: center;
    }

    .comp-header-nav .nav-links {
      display: flex;
      align-items: center;
      gap: 32px;
    }

    .comp-header-nav .nav-item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }

    .comp-header-nav .nav-item svg {
      width: 12px;
      height: 12px;
      stroke-width: 3;
    }

    .comp-header-nav .right-actions {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    .comp-header-nav .contact-info {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 12px;
    }

    .comp-header-nav .contact-info svg {
      width: 16px;
      height: 16px;
      color: var(--text-color);
    }

    .comp-header-nav .contact-text {
      display: flex;
      flex-direction: column;
    }

    .comp-header-nav .contact-text strong {
      font-size: 14px;
      font-weight: 700;
    }

    .comp-header-nav .contact-text span {
      color: #afaeac;
      font-size: 10px;
    }

    .comp-header-nav .btn-browse {
      display: flex;
      align-items: center;
      gap: 8px;
      background: transparent;
      border: 1px solid var(--text-color);
      color: var(--text-color);
      padding: 10px 20px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s;
    }

    .comp-header-nav .btn-browse:hover {
      background: rgba(255,255,255,0.1);
    }

    .comp-header-nav .btn-browse svg {
      width: 16px;
      height: 16px;
    }

    .comp-header-nav .btn-cart {
      display: flex;
      align-items: center;
      gap: 8px;
      background: var(--text-color);
      color: var(--bg-color);
      border: none;
      padding: 10px 16px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
    }

    .comp-header-nav .btn-cart svg {
      width: 18px;
      height: 18px;
    }

    @media (max-width: 1024px) {
      .comp-header-nav .nav-links,
      .comp-header-nav .contact-info {
        display: none;
      }
      .comp-header-nav {
        padding: 16px 20px;
      }
    }
  </style>

  <a href="#" class="logo">COMPANY</a>

  <div class="nav-links">
    <div class="nav-item">
      Equipment Rentals
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </div>
    <div class="nav-item">
      List Your Equipment
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </div>
  </div>

  <div class="right-actions">
    <div class="contact-info">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
      <div class="contact-text">
        <strong>Sales: 1-888-598-6510</strong>
        <span>Support: 1-877-638-1898</span>
      </div>
    </div>
    <button class="btn-browse">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      Browse Rentals
    </button>
    <button class="btn-cart">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
      0
    </button>
  </div>
</div>
```

### Hero Search Section
- **Category:** Hero, Search Bar
- **Position:** above fold
- **Conversion Function:** lead-gen, direct-response
- **Tags:** background-image, search-widget, date-picker
- **Reusability:** high

```html
<div class="comp-hero-search">
  <style>
    .comp-hero-search {
      --accent-color: #9a7d32;
      --text-light: #ffffff;
      --text-dark: #383733;
      --bg-white: #ffffff;
      --font-sans: 'Roboto', system-ui, sans-serif;
      
      position: relative;
      padding: 80px 20px 100px;
      text-align: center;
      font-family: var(--font-sans);
      background-color: #262522;
      background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1541888087525-071de60f8113?auto=format&fit=crop&w=1920&q=80');
      background-size: cover;
      background-position: center;
      color: var(--text-light);
    }

    .comp-hero-search h1 {
      font-size: 44px;
      font-weight: 700;
      margin: 0 0 16px 0;
      line-height: 1.2;
    }

    .comp-hero-search p {
      font-size: 18px;
      font-weight: 400;
      margin: 0 0 40px 0;
      color: #e8e8e8;
    }

    .comp-hero-search .search-container {
      max-width: 800px;
      margin: 0 auto;
      display: flex;
      background: var(--bg-white);
      border-radius: 6px;
      padding: 6px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    }

    .comp-hero-search .input-group {
      flex: 1;
      display: flex;
      align-items: center;
      padding: 12px 16px;
      background: var(--bg-white);
      color: var(--text-dark);
      border-radius: 4px;
    }

    .comp-hero-search .input-group svg {
      width: 20px;
      height: 20px;
      color: #94928f;
      margin-right: 12px;
      flex-shrink: 0;
    }

    .comp-hero-search .input-group input {
      border: none;
      outline: none;
      width: 100%;
      font-size: 16px;
      color: var(--text-dark);
      font-family: var(--font-sans);
    }

    .comp-hero-search .input-group input::placeholder {
      color: #94928f;
    }

    .comp-hero-search .dropdown-icon {
      width: 16px;
      height: 16px;
      margin-left: auto;
      margin-right: 0;
      cursor: pointer;
    }

    .comp-hero-search .divider {
      width: 1px;
      background: #e8e8e8;
      margin: 8px 0;
    }

    .comp-hero-search .btn-search {
      background: var(--accent-color);
      border: none;
      border-radius: 4px;
      padding: 0 24px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-light);
      transition: opacity 0.2s;
    }

    .comp-hero-search .btn-search:hover {
      opacity: 0.9;
    }

    .comp-hero-search .btn-search svg {
      width: 20px;
      height: 20px;
    }

    @media (max-width: 768px) {
      .comp-hero-search h1 {
        font-size: 32px;
      }
      .comp-hero-search .search-container {
        flex-direction: column;
        background: transparent;
        box-shadow: none;
        padding: 0;
        gap: 12px;
      }
      .comp-hero-search .input-group {
        border-radius: 6px;
      }
      .comp-hero-search .divider {
        display: none;
      }
      .comp-hero-search .btn-search {
        padding: 16px;
        border-radius: 6px;
      }
    }
  </style>

  <h1>Rent the Equipment You Need, When You Need it</h1>
  <p>Search construction equipment rental companies and book heavy equipment online.</p>

  <div class="search-container">
    <div class="input-group">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
      <input type="text" placeholder="Set your Location">
      <svg class="dropdown-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </div>
    <div class="divider"></div>
    <div class="input-group">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
      <input type="text" placeholder="Tue, Jun 30 – Wed, Jul 1">
      <svg class="dropdown-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </div>
    <button class="btn-search">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
    </button>
  </div>
</div>
```

### Popular Rental Equipment Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** product-grid, floating-widget
- **Reusability:** high

```html
<div class="comp-equipment-grid">
  <style>
    .comp-equipment-grid {
      --bg-section: #ffffff;
      --bg-card: #f7f7f7;
      --text-dark: #383733;
      --accent-color: #9a7d32;
      --font-sans: 'Roboto', system-ui, sans-serif;
      
      background-color: var(--bg-section);
      padding: 60px 40px;
      font-family: var(--font-sans);
      position: relative;
    }

    .comp-equipment-grid .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-equipment-grid h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 32px 0;
    }

    .comp-equipment-grid .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }

    .comp-equipment-grid .card {
      background: var(--bg-card);
      border-radius: 6px;
      padding: 24px 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      text-decoration: none;
      color: var(--text-dark);
      position: relative;
      overflow: hidden;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .comp-equipment-grid .card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }

    .comp-equipment-grid .card img {
      width: 100px;
      height: 80px;
      object-fit: contain;
      margin-bottom: 16px;
    }

    .comp-equipment-grid .card span {
      font-size: 14px;
      font-weight: 600;
      line-height: 1.4;
    }

    .comp-equipment-grid .badge-new {
      position: absolute;
      top: 0;
      left: 0;
      background: var(--accent-color);
      color: #ffffff;
      font-size: 10px;
      font-weight: 700;
      padding: 4px 24px;
      transform: rotate(-45deg) translate(-22px, -12px);
      text-transform: uppercase;
    }

    .comp-equipment-grid .see-all {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-dark);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
    }

    .comp-equipment-grid .see-all svg {
      width: 16px;
      height: 16px;
      background: #e8e8e8;
      border-radius: 50%;
      padding: 2px;
    }

    /* Chat Widget Styles */
    .comp-equipment-grid .chat-widget {
      position: absolute;
      bottom: -20px;
      right: 40px;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 12px;
      z-index: 10;
    }

    .comp-equipment-grid .chat-bubble {
      background: #ffffff;
      padding: 16px;
      border-radius: 8px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
      font-size: 12px;
      color: var(--text-dark);
      position: relative;
      max-width: 220px;
      line-height: 1.5;
    }

    .comp-equipment-grid .chat-close {
      position: absolute;
      top: 8px;
      right: 8px;
      cursor: pointer;
      color: #94928f;
      width: 12px;
      height: 12px;
    }

    .comp-equipment-grid .chat-btn {
      width: 56px;
      height: 56px;
      background: #346fd5; /* Using secondary blue for chat */
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      box-shadow: 0 4px 12px rgba(52, 111, 213, 0.3);
      cursor: pointer;
      border: none;
    }

    .comp-equipment-grid .chat-btn svg {
      width: 24px;
      height: 24px;
    }

    @media (max-width: 768px) {
      .comp-equipment-grid {
        padding: 40px 20px;
      }
      .comp-equipment-grid .grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .comp-equipment-grid .chat-widget {
        right: 20px;
        bottom: 20px;
        position: fixed;
      }
    }
  </style>

  <div class="container">
    <h2>Popular Rental Equipment</h2>
    
    <div class="grid">
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=200&q=80" alt="Compact Track Loader">
        <span>Compact Track<br>Loader</span>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1578507065211-1c4e99a5fd24?auto=format&fit=crop&w=200&q=80" alt="Excavator">
        <span>Excavator</span>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=200&q=80" alt="Articulating Boom Lift">
        <span>Articulating<br>Boom Lift</span>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=200&q=80" alt="Scissor Lift">
        <span>Scissor Lift</span>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=200&q=80" alt="Forklift">
        <span>Forklift</span>
      </a>
      <a href="#" class="card">
        <div class="badge-new">NEW</div>
        <img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=200&q=80" alt="Truck">
        <span>Truck</span>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=200&q=80" alt="Dozer">
        <span>Dozer</span>
      </a>
    </div>

    <a href="#" class="see-all">
      See all
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </a>

    <div class="chat-widget">
      <div class="chat-bubble">
        <svg class="chat-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        Equipment questions? Help on rentals, let us know!
      </div>
      <button class="chat-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
      </button>
    </div>
  </div>
</div>
```

### Popular Rental Locations
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** local-seo, navigation
- **Tags:** location-grid
- **Reusability:** high

```html
<div class="comp-locations">
  <style>
    .comp-locations {
      --bg-section: #f7f7f7;
      --bg-card: #ffffff;
      --text-dark: #383733;
      --text-muted: #4f4e4a;
      --accent-color: #9a7d32;
      --font-sans: 'Roboto', system-ui, sans-serif;
      
      background-color: var(--bg-section);
      padding: 60px 40px;
      font-family: var(--font-sans);
    }

    .comp-locations .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-locations h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 12px 0;
    }

    .comp-locations p.subtitle {
      font-size: 16px;
      color: var(--text-muted);
      margin: 0 0 32px 0;
    }

    .comp-locations .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-bottom: 24px;
    }

    .comp-locations .card {
      background: var(--bg-card);
      border-radius: 6px;
      padding: 32px 20px;
      text-align: center;
      text-decoration: none;
      color: var(--text-dark);
      font-weight: 700;
      font-size: 16px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.02);
      transition: box-shadow 0.2s;
    }

    .comp-locations .card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    }

    .comp-locations .show-more {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-muted);
      text-decoration: none;
      font-size: 14px;
      margin-bottom: 48px;
    }

    .comp-locations .show-more svg {
      width: 16px;
      height: 16px;
      background: #e8e8e8;
      border-radius: 50%;
      padding: 2px;
    }

    .comp-locations .search-cta {
      text-align: center;
      border-top: 1px solid #e8e8e8;
      padding-top: 40px;
    }

    .comp-locations .search-cta p {
      font-size: 14px;
      color: var(--text-muted);
      margin: 0 0 16px 0;
    }

    .comp-locations .btn-search {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: var(--accent-color);
      color: #ffffff;
      text-decoration: none;
      padding: 12px 24px;
      border-radius: 4px;
      font-weight: 600;
      font-size: 14px;
      transition: opacity 0.2s;
    }

    .comp-locations .btn-search:hover {
      opacity: 0.9;
    }

    .comp-locations .btn-search svg {
      width: 16px;
      height: 16px;
    }

    @media (max-width: 992px) {
      .comp-locations .grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 500px) {
      .comp-locations {
        padding: 40px 20px;
      }
      .comp-locations .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="container">
    <h2>Popular Rental Locations</h2>
    <p class="subtitle">Rent equipment from over 15,000+ rental partners across North America.</p>
    
    <div class="grid">
      <a href="#" class="card">Dallas, TX</a>
      <a href="#" class="card">Miami, FL</a>
      <a href="#" class="card">Atlanta, GA</a>
      <a href="#" class="card">Toronto, ON</a>
      <a href="#" class="card">Los Angeles, CA</a>
      <a href="#" class="card">Houston, TX</a>
      <a href="#" class="card">Orlando, FL</a>
      <a href="#" class="card">Charlotte, NC</a>
    </div>

    <a href="#" class="show-more">
      Show more locations
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </a>

    <div class="search-cta">
      <p>Don't see your city? Search for rental companies near you:</p>
      <a href="#" class="btn-search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        Search near you
      </a>
    </div>
  </div>
</div>
```

### Why Contractors Choose Us
- **Category:** Trust-First Homepage, Service Grid
- **Position:** mid page
- **Conversion Function:** trust-building, education
- **Tags:** feature-cards
- **Reusability:** high

```html
<div class="comp-features">
  <style>
    .comp-features {
      --bg-section: #ffffff;
      --bg-card: #f7f7f7;
      --text-dark: #383733;
      --text-muted: #4f4e4a;
      --font-sans: 'Roboto', system-ui, sans-serif;
      
      background-color: var(--bg-section);
      padding: 60px 40px;
      font-family: var(--font-sans);
    }

    .comp-features .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-features h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 32px 0;
    }

    .comp-features .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }

    .comp-features .card {
      background: var(--bg-card);
      border-radius: 6px;
      padding: 32px 24px;
    }

    .comp-features .card h3 {
      font-size: 16px;
      font-weight: 700;
      

---

## Page: Home

### Hero Search Section
- **Category:** Hero, Search Bar
- **Position:** above fold
- **Conversion Function:** lead-gen, direct-response
- **Tags:** mobile-responsive, background-image, search-form
- **Reusability:** high

```html
<div class="comp-hero-search">
  <style>
    .comp-hero-search {
      --primary: #0000ee;
      --accent: #9a7d32;
      --text-white: #ffffff;
      --text-dark: #262522;
      --bg-white: #ffffff;
      --font-sans: 'Roboto', sans-serif;
      
      position: relative;
      background-color: #1a1a1a;
      background-image: linear-gradient(0deg, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)), url('/images/hero-bg-placeholder.jpg');
      background-size: cover;
      background-position: center;
      padding: 120px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      font-family: var(--font-sans);
    }

    .comp-hero-search .hero-content {
      max-width: 800px;
      width: 100%;
      z-index: 2;
    }

    .comp-hero-search h1 {
      color: var(--text-white);
      font-size: 44px;
      font-weight: 700;
      margin: 0 0 16px 0;
      line-height: 1.2;
    }

    .comp-hero-search p {
      color: var(--text-white);
      font-size: 18px;
      font-weight: 400;
      margin: 0 0 40px 0;
    }

    .comp-hero-search .search-bar {
      display: flex;
      background: transparent;
      gap: 10px;
      width: 100%;
      max-width: 900px;
      margin: 0 auto;
    }

    .comp-hero-search .input-group {
      flex: 1;
      display: flex;
      align-items: center;
      background: var(--bg-white);
      border-radius: 6px;
      padding: 0 16px;
      height: 56px;
    }

    .comp-hero-search .input-group svg {
      width: 20px;
      height: 20px;
      fill: #7d7c78;
      margin-right: 12px;
    }

    .comp-hero-search .input-group input {
      border: none;
      outline: none;
      width: 100%;
      font-size: 16px;
      color: var(--text-dark);
      font-family: var(--font-sans);
      background: transparent;
    }

    .comp-hero-search .input-group input::placeholder {
      color: #7d7c78;
    }

    .comp-hero-search .btn-search {
      background: var(--accent);
      color: var(--text-white);
      border: none;
      border-radius: 6px;
      padding: 0 32px;
      font-size: 18px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 56px;
      transition: background 0.3s;
    }

    .comp-hero-search .btn-search svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
      margin-right: 8px;
    }

    .comp-hero-search .btn-search:hover {
      background: #826929;
    }

    @media (max-width: 768px) {
      .comp-hero-search {
        padding: 80px 20px;
      }
      .comp-hero-search h1 {
        font-size: 32px;
      }
      .comp-hero-search .search-bar {
        flex-direction: column;
      }
      .comp-hero-search .btn-search {
        width: 100%;
      }
    }
  </style>

  <div class="hero-content">
    <h1>Rent the Equipment You Need, When You Need it</h1>
    <p>Search construction equipment rental companies and book heavy equipment online.</p>
    
    <div class="search-bar">
      <div class="input-group">
        <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
        <input type="text" placeholder="Set your Location" />
        <svg viewBox="0 0 24 24" style="margin-right:0; margin-left:auto; width:16px; height:16px;"><path d="M7 10l5 5 5-5z"/></svg>
      </div>
      <div class="input-group">
        <svg viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg>
        <input type="text" placeholder="Tue, Jun 30 – Wed, Jul 1" />
        <svg viewBox="0 0 24 24" style="margin-right:0; margin-left:auto; width:16px; height:16px;"><path d="M7 10l5 5 5-5z"/></svg>
      </div>
      <button class="btn-search">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        Search
      </button>
    </div>
  </div>
</div>
```

### Popular Rental Equipment
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, direct-response
- **Tags:** grid-layout, product-categories, icons
- **Reusability:** high

```html
<div class="comp-equipment-grid">
  <style>
    .comp-equipment-grid {
      --bg-light: #ffffff;
      --text-dark: #262522;
      --text-gray: #4f4e4a;
      --accent: #9a7d32;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--bg-light);
      padding: 60px 20px;
      font-family: var(--font-sans);
    }

    .comp-equipment-grid .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-equipment-grid h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 30px 0;
    }

    .comp-equipment-grid .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 16px;
      margin-bottom: 30px;
    }

    .comp-equipment-grid .card {
      background: #f7f7f7;
      border-radius: 6px;
      padding: 20px 10px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      color: var(--text-dark);
      position: relative;
      overflow: hidden;
      transition: box-shadow 0.2s;
    }

    .comp-equipment-grid .card:hover {
      box-shadow: rgba(0, 0, 0, 0.08) 0px 4px 14px 0px;
    }

    .comp-equipment-grid .card img {
      width: 80px;
      height: 80px;
      object-fit: contain;
      margin-bottom: 12px;
    }

    .comp-equipment-grid .card span {
      font-size: 14px;
      font-weight: 600;
      line-height: 1.2;
    }

    .comp-equipment-grid .badge-new {
      position: absolute;
      top: 0;
      right: 0;
      width: 60px;
      height: 60px;
      overflow: hidden;
    }

    .comp-equipment-grid .badge-new::before {
      content: 'NEW';
      position: absolute;
      top: 12px;
      right: -18px;
      background: var(--accent);
      color: white;
      font-size: 10px;
      font-weight: 700;
      padding: 4px 24px;
      transform: rotate(45deg);
    }

    .comp-equipment-grid .see-all {
      display: inline-flex;
      align-items: center;
      color: var(--text-gray);
      font-size: 14px;
      text-decoration: none;
      font-weight: 400;
    }

    .comp-equipment-grid .see-all svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
      margin-left: 6px;
      background: #e8e8e8;
      border-radius: 50%;
      padding: 2px;
    }

    @media (min-width: 768px) {
      .comp-equipment-grid .grid {
        grid-template-columns: repeat(7, 1fr);
      }
    }
  </style>

  <div class="container">
    <h2>Popular Rental Equipment</h2>
    <div class="grid">
      <a href="#" class="card">
        <img src="/images/equip-compact-track-loader.png" alt="Compact Track Loader" />
        <span>Compact Track<br>Loader</span>
      </a>
      <a href="#" class="card">
        <img src="/images/equip-excavator.png" alt="Excavator" />
        <span>Excavator</span>
      </a>
      <a href="#" class="card">
        <img src="/images/equip-boom-lift.png" alt="Articulating Boom Lift" />
        <span>Articulating<br>Boom Lift</span>
      </a>
      <a href="#" class="card">
        <img src="/images/equip-scissor-lift.png" alt="Scissor Lift" />
        <span>Scissor Lift</span>
      </a>
      <a href="#" class="card">
        <img src="/images/equip-forklift.png" alt="Forklift" />
        <span>Forklift</span>
      </a>
      <a href="#" class="card">
        <div class="badge-new"></div>
        <img src="/images/equip-truck.png" alt="Truck" />
        <span>Truck</span>
      </a>
      <a href="#" class="card">
        <img src="/images/equip-dozer.png" alt="Dozer" />
        <span>Dozer</span>
      </a>
    </div>
    <a href="#" class="see-all">
      See all 
      <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
    </a>
  </div>
</div>
```

### Popular Rental Locations
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** local-seo, navigation
- **Tags:** image-grid, location-cards
- **Reusability:** high

```html
<div class="comp-locations-grid">
  <style>
    .comp-locations-grid {
      --bg-section: #f7f7f7;
      --bg-card: #ffffff;
      --text-dark: #262522;
      --text-gray: #4f4e4a;
      --accent: #9a7d32;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--bg-section);
      padding: 60px 20px;
      font-family: var(--font-sans);
    }

    .comp-locations-grid .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-locations-grid h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 8px 0;
    }

    .comp-locations-grid p.subtitle {
      font-size: 16px;
      color: var(--text-gray);
      margin: 0 0 30px 0;
    }

    .comp-locations-grid .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }

    .comp-locations-grid .card {
      background: var(--bg-card);
      border-radius: 6px;
      overflow: hidden;
      text-decoration: none;
      color: var(--text-dark);
      box-shadow: rgba(0, 0, 0, 0.05) 0px 2px 8px 0px;
      transition: box-shadow 0.2s;
    }

    .comp-locations-grid .card:hover {
      box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 12px 0px;
    }

    .comp-locations-grid .card img {
      width: 100%;
      height: 120px;
      object-fit: cover;
      display: block;
    }

    .comp-locations-grid .card .card-body {
      padding: 16px;
      text-align: center;
      font-weight: 700;
      font-size: 16px;
    }

    .comp-locations-grid .actions {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 40px;
    }

    .comp-locations-grid .show-more {
      display: inline-flex;
      align-items: center;
      color: var(--text-gray);
      font-size: 14px;
      text-decoration: none;
    }

    .comp-locations-grid .show-more svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
      margin-left: 6px;
      background: #e8e8e8;
      border-radius: 50%;
      padding: 2px;
    }

    .comp-locations-grid .cta-box {
      text-align: center;
      width: 100%;
      margin-top: 20px;
    }

    .comp-locations-grid .cta-box p {
      font-size: 14px;
      color: var(--text-gray);
      margin: 0 0 16px 0;
    }

    .comp-locations-grid .btn-search-near {
      background: var(--accent);
      color: #ffffff;
      border: none;
      border-radius: 6px;
      padding: 12px 32px;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
    }

    .comp-locations-grid .btn-search-near svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
      margin-right: 8px;
    }

    @media (min-width: 768px) {
      .comp-locations-grid .grid {
        grid-template-columns: repeat(4, 1fr);
      }
    }
  </style>

  <div class="container">
    <h2>Popular Rental Locations</h2>
    <p class="subtitle">Rent equipment from over 15,000+ rental partners across North America.</p>
    
    <div class="grid">
      <a href="#" class="card">
        <img src="/images/loc-dallas.jpg" alt="Dallas, TX" />
        <div class="card-body">Dallas, TX</div>
      </a>
      <a href="#" class="card">
        <img src="/images/loc-miami.jpg" alt="Miami, FL" />
        <div class="card-body">Miami, FL</div>
      </a>
      <a href="#" class="card">
        <img src="/images/loc-atlanta.jpg" alt="Atlanta, GA" />
        <div class="card-body">Atlanta, GA</div>
      </a>
      <a href="#" class="card">
        <img src="/images/loc-toronto.jpg" alt="Toronto, ON" />
        <div class="card-body">Toronto, ON</div>
      </a>
      <a href="#" class="card">
        <img src="/images/loc-la.jpg" alt="Los Angeles, CA" />
        <div class="card-body">Los Angeles, CA</div>
      </a>
      <a href="#" class="card">
        <img src="/images/loc-houston.jpg" alt="Houston, TX" />
        <div class="card-body">Houston, TX</div>
      </a>
      <a href="#" class="card">
        <img src="/images/loc-orlando.jpg" alt="Orlando, FL" />
        <div class="card-body">Orlando, FL</div>
      </a>
      <a href="#" class="card">
        <img src="/images/loc-charlotte.jpg" alt="Charlotte, NC" />
        <div class="card-body">Charlotte, NC</div>
      </a>
    </div>

    <div class="actions">
      <a href="#" class="show-more">
        Show more locations 
        <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
      </a>
      
      <div class="cta-box">
        <p>Don't see your city? Search for rental companies near you:</p>
        <a href="#" class="btn-search-near">
          <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
          Search near you
        </a>
      </div>
    </div>
  </div>
</div>
```

### Why Contractors Choose Us
- **Category:** Trust-Building
- **Position:** mid page
- **Conversion Function:** credibility, education
- **Tags:** feature-columns, icons
- **Reusability:** high

```html
<div class="comp-features-row">
  <style>
    .comp-features-row {
      --bg-white: #ffffff;
      --bg-card: #f7f7f7;
      --text-dark: #262522;
      --text-gray: #4f4e4a;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--bg-white);
      padding: 80px 20px;
      font-family: var(--font-sans);
    }

    .comp-features-row .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-features-row h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 40px 0;
      text-align: left;
    }

    .comp-features-row .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }

    .comp-features-row .feature-card {
      background: var(--bg-card);
      padding: 30px;
      border-radius: 6px;
    }

    .comp-features-row .feature-header {
      display: flex;
      align-items: center;
      margin-bottom: 16px;
    }

    .comp-features-row .feature-header svg {
      width: 24px;
      height: 24px;
      fill: var(--text-dark);
      margin-right: 12px;
    }

    .comp-features-row .feature-header h3 {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0;
    }

    .comp-features-row .feature-card p {
      font-size: 16px;
      color: var(--text-gray);
      line-height: 1.5;
      margin: 0;
    }

    @media (min-width: 768px) {
      .comp-features-row .grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }
  </style>

  <div class="container">
    <h2>Why Contractors Choose [Company Name]</h2>
    <div class="grid">
      <div class="feature-card">
        <div class="feature-header">
          <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
          <h3>More Options</h3>
        </div>
        <p>Explore equipment across North America from nationwide, regional, and local rental partners, giving you more options than ever before.</p>
      </div>
      
      <div class="feature-card">
        <div class="feature-header">
          <svg viewBox="0 0 24 24"><path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.41l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.41zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z"/></svg>
          <h3>Transparent Prices</h3>
        </div>
        <p>Compare rates and availability from multiple rental companies with the touch of a button.</p>
      </div>

      <div class="feature-card">
        <div class="feature-header">
          <svg viewBox="0 0 24 24"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg>
          <h3>Convenient & Easy</h3>
        </div>
        <p>Book, track, and manage your orders anytime from any device with our online rental platform.</p>
      </div>
    </div>
  </div>
</div>
```

### How Renting Online Works
- **Category:** Education, Process Steps
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** numbered-list, video-placeholder, split-layout
- **Reusability:** medium

```html
<div class="comp-how-it-works">
  <style>
    .comp-how-it-works {
      --bg-section: #f7f7f7;
      --text-dark: #262522;
      --text-gray: #4f4e4a;
      --accent: #9a7d32;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--bg-section);
      padding: 80px 20px;
      font-family: var(--font-sans);
    }

    .comp-how-it-works .container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 40px;
    }

    .comp-how-it-works .content-left {
      flex: 1;
    }

    .comp-how-it-works h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-how-it-works p.intro {
      font-size: 16px;
      color: var(--text-gray);
      line-height: 1.5;
      margin: 0 0 40px 0;
      max-width: 600px;
    }

    .comp-how-it-works .step-list {
      display: flex;
      flex-direction: column;
      gap: 30px;
      margin-bottom: 40px;
    }

    .comp-how-it-works .step-item {
      display: flex;
      align-items: flex-start;
      gap: 16px;
    }

    .comp-how-it-works .step-number {
      width: 32px;
      height: 32px;
      border: 2px solid var(--accent);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--accent);
      font-weight: 700;
      font-size: 16px;
      flex-shrink: 0;
    }

    .comp-how-it-works .step-text h4 {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 8px 0;
    }

    .comp-how-it-works .step-text p {
      font-size: 14px;
      color: var(--text-gray);
      margin: 0;
      line-height: 1.5;
    }

    .comp-how-it-works .links {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .comp-how-it-works .links a {
      color: var(--text-gray);
      text-decoration: none;
      font-size: 14px;
      display: inline-flex;
      align-items: center;
    }

    .comp-how-it-works .links a svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
      margin-left: 8px;
      background: #e8e8e8;
      border-radius: 50%;
      padding: 2px;
    }

    .comp-how-it-works .video-right {
      flex: 1;
      background: #000000;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 300px;
      border-radius: 6px;
      padding: 40px;
      text-align: center;
    }

    .comp-how-it-works .video-right p {
      color: #ffffff;
      font-size: 16px;
      line-height: 1.5;
      margin: 0;
    }

    @media (min-width: 992px) {
      .comp-how-it-works .container {
        flex-direction: row;
        align-items: center;
      }
    }
  </style>

  <div class="container">
    <div class="content-left">
      <h2>How Renting Online Works</h2>
      <p class="intro">Through our rental partners, you can find machines from construction equipment suppliers like Bobcat, John Deere, Cat, Genie, JLG, Lull, and more in just a few clicks.</p>
      
      <div class="step-list">
        <div class="step-item">
          <div class="step-number">1</div>
          <div class="step-text">
            <h4>Search Equipment</h4>
            <p>Find the heavy equipment and machinery you need to get the job done and sort equipment by their specs.</p>
          </div>
        </div>
        <div class="step-item">
          <div class="step-number">2</div>
          <div class="step-text">
            <h4>Compare Prices</h4>
            <p>Set your location to see prices, rental companies, and construction equipment suppliers available in the area.</p>
          </div>
        </div>
        <div class="step-item">
          <div class="step-number">3</div>
          <div class="step-text">
            <h4>Rent Equipment Online</h4>
            <p>Book your equipment rental through our secure checkout and we'll do the rest.</p>
          </div>
        </div>
      </div>

      <div class="links">
        <a href="#">See all brands available for rent <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg></a>
        <a href="#">See [Company Name]'s rental partners <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg></a>
      </div>
    </div>
    
    <div class="video-right">
      <p><strong>We couldn't verify the security of your connection.</strong><br><br><span style="font-size:12px; color:#afaeac;">Access to this content has been restricted. Contact your internet service provider for help.</span></p>
    </div>
  </div>
</div>
```

### B2B Call to Action
- **Category:** Direct-Response
- **Position:** mid page
- **Conversion Function:** lead-gen
- **Tags:** centered-text, outline-button
- **Reusability:** high

```html
<div class="comp-b2b-cta">
  <style>
    .comp-b2b-cta {
      --bg-white: #ffffff;
      --text-dark: #262522;
      --text-gray: #4f4e4a;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--bg-white);
      padding: 80px 20px;
      text-align: center;
      font-family: var(--font-sans);
    }

    .comp-b2b-cta .container {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-b2b-cta h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-b2b-cta p {
      font-size: 16px;
      color: var(--text-gray);
      line-height: 1.5;
      margin: 0 0 32px 0;
    }

    .comp-b2b-cta .btn-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 32px;
      border: 1px solid var(--text-dark);
      border-radius: 6px;
      color: var(--text-dark);
      font-size: 16px;
      font-weight: 700;
      text-decoration: none;
      transition: all 0.2s;
    }

    .comp-b2b-cta .btn-outline:hover {
      background: var(--text-dark);
      color: var(--bg-white);
    }

    .comp-b2b-cta .btn-outline svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
      margin-left: 8px;
    }
  </style>

  <div class="container">
    <h2>[Company Name] for Equipment Rental Companies</h2>
    <p>From ERP integration to eCommerce websites to easy order management, [Company Name] is bringing first-of-their-kind solutions to heavy equipment rental companies.</p>
    <a href="#" class="btn-outline">
      Read more
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    </a>
  </div>
</div>
```

### Testimonials
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** review-cards, horizontal-scroll
- **Reusability:** medium

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-section: #f7f7f7;
      --bg-card: #ffffff;
      --text-dark: #262522;
      --text-gray: #4f4e4a;
      --accent: #9a7d32;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--bg-section);
      padding: 80px 20px;
      font-family: var(--font-sans);
      text-align: center;
    }

    .comp-testimonials .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-testimonials h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 40px 0;
    }

    .comp-testimonials .carousel {
      display: flex;
      gap: 24px;
      overflow-x: auto;
      padding-bottom: 20px;
      scroll-snap-type: x mandatory;
      text-align: left;
    }

    .comp-testimonials .carousel::-webkit-scrollbar {
      display: none;
    }

    .comp-testimonials .card {
      background: var(--bg-card);
      padding: 40px;
      border-radius: 6px;
      min-width: 300px;
      flex: 1;
      scroll-snap-align: start;
      box-shadow: rgba(0, 0, 0, 0.05) 0px 2px 8px 0px;
    }

    .comp-testimonials .card h4 {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-testimonials .card p {
      font-size: 16px;
      color: var(--text-gray);
      line-height: 1.6;
      margin: 0;
    }

    .comp-testimonials .controls {
      display: flex;
      justify-content: center;
      gap: 16px;
      margin-top: 20px;
    }

    .comp-testimonials .control-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: var(--accent);
      color: #ffffff;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .comp-testimonials .control-btn svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }

    @media (min-width: 768px) {
      .comp-testimonials .carousel {
        justify-content: center;
      }
      .comp-testimonials .card {
        max-width: 45%;
      }
    }
  </style>

  <div class="container">
    <h2>What contractors are saying about [Company Name]</h2>
    
    <div class="carousel">
      <div class="card">
        <h4>Silverfern Landscaping Group</h4>
        <p>"[Company Name] shopped the market for me, giving us a broad choice of equipment. This is what differentiates them from a rental house. They are there to help with everything ... fixing things, insurance, all the details. [Company Name] allowed me to scale up and down without overhead challenges."</p>
      </div>
      <div class="card">
        <h4>UFC Contracting Inc</h4>
        <p>"The way that the [Company Name] platform is set-up - it's risk-free. They take care of the whole process and have an established team behind them. The folks at [Company Name] are a bunch of friendly, professional people that genuinely want to help you and your business succeed."</p>
      </div>
    </div>

    <div class="controls">
      <button class="control-btn" aria-label="Previous">
        <svg viewBox="0 0 24 24"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/></svg>
      </button>
      <button class="control-btn" aria-label="Next">
        <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
      </button>
    </div>
  </div>
</div>
```

### FAQ Section
- **Category:** FAQ Accordion
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** accordion, list
- **Reusability:** high

```html
<div class="comp-faq">
  <style>
    .comp-faq {
      --bg-white: #ffffff;
      --bg-item: #f7f7f7;
      --text-dark: #262522;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--bg-white);
      padding: 80px 20px;
      font-family: var(--font-sans);
    }

    .comp-faq .container {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-faq h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 40px 0;
      text-align: center;
    }

    .comp-faq .faq-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .comp-faq .faq-item {
      background: var(--bg-item);
      padding: 20px 24px;
      border-radius: 6px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
    }

    .comp-faq .faq-item span {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-dark);
    }

    .comp-faq .faq-item svg {
      width: 24px;
      height: 24px;
      fill: var(--text-dark);
    }
  </style>

  <div class="container">
    <h2>Frequently asked questions</h2>
    
    <div class="faq-list">
      <div class="faq-item">
        <span>Who and what is [Company Name]?</span>
        <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
      </div>
      <div class="faq-item">
        <span>What makes renting on [Company Name] different?</span>
        <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
      </div>
      <div class="faq-item">
        <span>What equipment is available on [Company Name]?</span>
        <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
      </div>
      <div class="faq-item">
        <span>Does [Company Name] have any physical locations for me to visit?</span>
        <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
      </div>
      <div class="faq-item">
        <span>How many hours are included on my rental?</span>
        <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
      </div>
      <div class="faq-item">
        <span>How does [Company Name] handle rental extensions?</span>
        <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
      </div>
      <div class="faq-item">
        <span>Does [Company Name] provide rental equipment insurance?</span>
        <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
      </div>
      <div class="faq-item">
        <span>Do I have to pay for delivery and pick up or can I haul the equipment myself?</span>
        <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
      </div>
      <div class="faq-item">
        <span>Does [Company Name] do weekend delivery and pick up?</span>
        <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
      </div>
    </div>
  </div>
</div>
```

### Blog / Articles Grid
- **Category:** Content Grid
- **Position:** below fold
- **Conversion Function:** education, seo
- **Tags:** article-cards, image-top
- **Reusability:** high

```html
<div class="comp-blog-grid">
  <style>
    .comp-blog-grid {
      --bg-section: #f7f7f7;
      --bg-card: #ffffff;
      --text-dark: #262522;
      --text-gray: #4f4e4a;
      --accent: #9a7d32;
      --font-sans: 'Roboto', sans-serif;
      
      background

---

## Page: Mobile-Dark.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --bg: #262522;
      --icon-color: #ffffff;
      --accent: #9a7d32;
      background-color: var(--bg);
      padding: 16px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: sticky;
      top: 0;
      z-index: 100;
      font-family: 'Roboto', sans-serif;
    }
    .comp-header .left, .comp-header .right {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-header svg {
      fill: var(--icon-color);
      width: 24px;
      height: 24px;
      cursor: pointer;
    }
    .comp-header .logo {
      color: var(--accent);
      font-weight: 900;
      font-size: 24px;
      letter-spacing: -1px;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      background: #383733;
      border-radius: 4px;
    }
  </style>
  <div class="left">
    <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
    <div class="logo">Z</div>
  </div>
  <div class="right">
    <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24

---

## Page: Mobile-Light.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --bg-color: #262522;
      --icon-color: #ffffff;
      --logo-accent: #9a7d32;
      background-color: var(--bg-color);
      padding: 16px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .comp-header__left {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-header__icon-btn {
      background: none;
      border: none;
      padding: 0;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--icon-color);
    }
    .comp-header__logo {
      display: flex;
      align-items: center;
    }
    .comp-header__logo svg {
      height: 24px;
      width: auto;
    }
    .comp-header__right {
      display: flex;
      align-items: center;
      gap: 20px;
    }
  </style>
  <div class="comp-header__left">
    <button class="comp-header__icon-btn" aria-label="Menu">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
    </button>
    <a href="#" class="comp-header__logo" aria-label="Home">
      <!-- Stylized Z Logo Placeholder -->
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 10H30L10 30H30" stroke="#9a7d32" stroke-width="6" stroke-linecap="square" stroke-linejoin="miter"/>
      </svg>
    </a>
  </div>
  <div class="comp-header__right">
    <a href="tel:#" class="comp-header__icon-btn" aria-label="Call Us">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
      </svg>
    </a>
    <button class="comp-header__icon-btn" aria-label="Search">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
    </button>
  </div>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen, direct-response
- **Tags:** mobile-responsive, search-form, background-image
- **Reusability:** high

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --bg-overlay: linear-gradient(0deg, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4));
      --text-light: #ffffff;
      --accent-color: #9a7d32;
      --input-bg: #ffffff;
      --input-text: #383733;
      --input-icon: #7d7c78;
      --radius-md: 6px;
      
      position: relative;
      padding: 60px 20px 40px;
      background-image: var(--bg-overlay), url('https://images.unsplash.com/photo-1541888086425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80');
      background-size: cover;
      background-position: center;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      color: var(--text-light);
    }
    .comp-hero__content {
      position: relative;
      z-index: 2;
    }
    .comp-hero__title {
      font-size: 36px;
      font-weight: 700;
      line-height: 1.1;
      margin: 0 0 16px 0;
    }
    .comp-hero__subtitle {
      font-size: 16px;
      font-weight: 400;
      line-height: 1.4;
      margin: 0 0 24px 0;
    }
    .comp-hero__form {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .comp-hero__input-group {
      background: var(--input-bg);
      border-radius: var(--radius-md);
      display: flex;
      align-items: center;
      padding: 12px 16px;
      color: var(--input-text);
    }
    .comp-hero__input-icon {
      color: var(--input-icon);
      margin-right: 12px;
      display: flex;
    }
    .comp-hero__input-text {
      flex-grow: 1;
      font-size: 16px;
    }
    .comp-hero__input-arrow {
      color: var(--input-icon);
      display: flex;
    }
    .comp-hero__submit {
      background-color: var(--accent-color);
      color: var(--text-light);
      border: none;
      border-radius: var(--radius-md);
      padding: 16px;
      font-size: 18px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      cursor: pointer;
      width: 100%;
      margin-top: 4px;
    }
  </style>
  <div class="comp-hero__content">
    <h1 class="comp-hero__title">Rent the Equipment You Need, When You Need it</h1>
    <p class="comp-hero__subtitle">Search construction equipment rental companies and book heavy equipment online.</p>
    
    <div class="comp-hero__form">
      <div class="comp-hero__input-group">
        <div class="comp-hero__input-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
        </div>
        <span class="comp-hero__input-text">Set your Location</span>
        <div class="comp-hero__input-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </div>
      </div>
      
      <div class="comp-hero__input-group">
        <div class="comp-hero__input-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
        </div>
        <span class="comp-hero__input-text">Tue, Jun 30 – Wed, Jul 1</span>
        <div class="comp-hero__input-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </div>
      </div>
      
      <button class="comp-hero__submit">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        Search
      </button>
    </div>
  </div>
</div>
```

### Popular Rental Equipment
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, direct-response
- **Tags:** grid-layout, image-cards, floating-widget
- **Reusability:** high

```html
<div class="comp-equipment-grid">
  <style>
    .comp-equipment-grid {
      --bg-color: #ffffff;
      --card-bg: #f7f7f7;
      --text-main: #000000;
      --text-muted: #4f4e4a;
      --radius-md: 6px;
      --icon-bg: #383733;
      
      background-color: var(--bg-color);
      padding: 40px 20px;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      position: relative;
    }
    .comp-equipment-grid__title {
      font-size: 22px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }
    .comp-equipment-grid__grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      margin-bottom: 24px;
    }
    .comp-equipment-grid__card {
      background-color: var(--card-bg);
      border-radius: var(--radius-md);
      padding: 12px;
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
      color: var(--text-main);
    }
    .comp-equipment-grid__card-img {
      width: 40px;
      height: 40px;
      object-fit: contain;
    }
    .comp-equipment-grid__card-text {
      font-size: 14px;
      font-weight: 700;
      line-height: 1.2;
    }
    .comp-equipment-grid__see-all {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-muted);
      font-size: 16px;
      text-decoration: none;
    }
    .comp-equipment-grid__see-all-icon {
      background-color: #d9d9d9;
      border-radius: 50%;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
    }
    
    /* Floating Chat Widget */
    .comp-equipment-grid__chat-widget {
      position: absolute;
      bottom: -20px; /* Overlaps next section slightly */
      right: 20px;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 12px;
      z-index: 50;
    }
    .comp-equipment-grid__chat-tooltip {
      background-color: #ffffff;
      border-radius: var(--radius-md);
      padding: 12px 32px 12px 16px;
      box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 12px;
      font-size: 14px;
      color: var(--text-main);
      position: relative;
      max-width: 220px;
      line-height: 1.4;
    }
    .comp-equipment-grid__chat-tooltip::after {
      content: '';
      position: absolute;
      bottom: -6px;
      right: 24px;
      width: 12px;
      height: 12px;
      background-color: #ffffff;
      transform: rotate(45deg);
      box-shadow: 4px 4px 4px rgba(0,0,0,0.05);
    }
    .comp-equipment-grid__chat-close {
      position: absolute;
      top: 8px;
      right: 8px;
      background: none;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      padding: 4px;
    }
    .comp-equipment-grid__chat-btn {
      background-color: var(--icon-bg);
      color: #ffffff;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      border: none;
      box-shadow: rgba(0, 0, 0, 0.15) 0px 4px 12px;
      cursor: pointer;
    }
  </style>
  
  <h2 class="comp-equipment-grid__title">Popular Rental Equipment</h2>
  
  <div class="comp-equipment-grid__grid">
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1579738148866-224443422079?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Compact Track Loader" class="comp-equipment-grid__card-img">
      <span class="comp-equipment-grid__card-text">Compact Track Loader</span>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1581092335397-9583eb92d232?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Excavator" class="comp-equipment-grid__card-img">
      <span class="comp-equipment-grid__card-text">Excavator</span>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1504307651254-35680f356f12?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Articulating Boom Lift" class="comp-equipment-grid__card-img">
      <span class="comp-equipment-grid__card-text">Articulating Boom Lift</span>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Scissor Lift" class="comp-equipment-grid__card-img">
      <span class="comp-equipment-grid__card-text">Scissor Lift</span>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Forklift" class="comp-equipment-grid__card-img">
      <span class="comp-equipment-grid__card-text">Forklift</span>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Skid Steer" class="comp-equipment-grid__card-img">
      <span class="comp-equipment-grid__card-text">Skid Steer</span>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Dozer" class="comp-equipment-grid__card-img">
      <span class="comp-equipment-grid__card-text">Dozer</span>
    </a>
  </div>
  
  <a href="#" class="comp-equipment-grid__see-all">
    See all
    <span class="comp-equipment-grid__see-all-icon">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </span>
  </a>

  <div class="comp-equipment-grid__chat-widget">
    <div class="comp-equipment-grid__chat-tooltip">
      <button class="comp-equipment-grid__chat-close" aria-label="Close">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
      Equipment questions? Help on rentals, let us know!
    </div>
    <button class="comp-equipment-grid__chat-btn" aria-label="Open Chat">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
    </button>
  </div>
</div>
```

### Popular Rental Locations
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** local-seo, navigation
- **Tags:** grid-layout, location-cards
- **Reusability:** medium

```html
<div class="comp-locations-grid">
  <style>
    .comp-locations-grid {
      --bg-color: #f7f7f7;
      --card-bg: #ffffff;
      --text-main: #000000;
      --text-muted: #4f4e4a;
      --accent-color: #9a7d32;
      --radius-md: 6px;
      --border-color: #e8e8e8;
      
      background-color: var(--bg-color);
      padding: 40px 20px;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
    }
    .comp-locations-grid__title {
      font-size: 22px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 12px 0;
    }
    .comp-locations-grid__subtitle {
      font-size: 16px;
      color: var(--text-muted);
      margin: 0 0 24px 0;
      line-height: 1.4;
    }
    .comp-locations-grid__grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      margin-bottom: 24px;
    }
    .comp-locations-grid__card {
      background-color: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-md);
      padding: 24px 12px;
      text-align: center;
      text-decoration: none;
      color: var(--text-main);
      font-weight: 700;
      font-size: 16px;
    }
    .comp-locations-grid__show-more {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-muted);
      font-size: 16px;
      text-decoration: none;
      margin-bottom: 32px;
    }
    .comp-locations-grid__show-more-icon {
      background-color: #d9d9d9;
      border-radius: 50%;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
    }
    .comp-locations-grid__search-prompt {
      font-size: 14px;
      color: var(--text-muted);
      margin: 0 0 16px 0;
      line-height: 1.4;
    }
    .comp-locations-grid__search-btn {
      background-color: var(--accent-color);
      color: #ffffff;
      border: none;
      border-radius: var(--radius-md);
      padding: 16px;
      font-size: 18px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      cursor: pointer;
      width: 100%;
    }
  </style>
  
  <h2 class="comp-locations-grid__title">Popular Rental Locations</h2>
  <p class="comp-locations-grid__subtitle">Rent equipment from over 15,000+ rental partners across North America.</p>
  
  <div class="comp-locations-grid__grid">
    <a href="#" class="comp-locations-grid__card">Dallas, TX</a>
    <a href="#" class="comp-locations-grid__card">Miami, FL</a>
    <a href="#" class="comp-locations-grid__card">Atlanta, GA</a>
    <a href="#" class="comp-locations-grid__card">Toronto, ON</a>
    <a href="#" class="comp-locations-grid__card">Los Angeles, CA</a>
    <a href="#" class="comp-locations-grid__card">Houston, TX</a>
    <a href="#" class="comp-locations-grid__card">Orlando, FL</a>
    <a href="#" class="comp-locations-grid__card">Charlotte, NC</a>
  </div>
  
  <a href="#" class="comp-locations-grid__show-more">
    Show more locations
    <span class="comp-locations-grid__show-more-icon">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </span>
  </a>

  <p class="comp-locations-grid__search-prompt">Don't see your city? Search for rental companies near you:</p>
  <button class="comp-locations-grid__search-btn">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
    Search near you
  </button>
</div>
```

### Why Contractors Choose Us
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** trust-building, education
- **Tags:** feature-list, stacked-cards
- **Reusability:** high

```html
<div class="comp-features-list">
  <style>
    .comp-features-list {
      --bg-color: #ffffff;
      --card-bg: #f7f7f7;
      --text-main: #000000;
      --text-body: #4f4e4a;
      --radius-md: 6px;
      
      background-color: var(--bg-color);
      padding: 40px 20px;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
    }
    .comp-features-list__title {
      font-size: 22px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }
    .comp-features-list__stack {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .comp-features-list__card {
      background-color: var(--card-bg);
      border-radius: var(--radius-md);
      padding: 24px;
    }
    .comp-features-list__card-title {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 12px 0;
    }
    .comp-features-list__card-text {
      font-size: 16px;
      color: var(--text-body);
      line-height: 1.5;
      margin: 0;
    }
  </style>
  
  <h2 class="comp-features-list__title">Why Contractors Choose DOZR</h2>
  
  <div class="comp-features-list__stack">
    <div class="comp-features-list__card">
      <h3 class="comp-features-list__card-title">More Options</h3>
      <p class="comp-features-list__card-text">Explore equipment across North America from nationwide, regional, and local rental partners, giving you more options than ever before.</p>
    </div>
    <div class="comp-features-list__card">
      <h3 class="comp-features-list__card-title">Transparent Prices</h3>
      <p class="comp-features-list__card-text">Compare rates and availability from multiple rental companies with the touch of a button.</p>
    </div>
    <div class="comp-features-list__card">
      <h3 class="comp-features-list__card-title">Convenient & Easy</h3>
      <p class="comp-features-list__card-text">Book, track, and manage your orders anytime from any device with our online rental platform.</p>
    </div>
    <div class="comp-features-list__card">
      <h3 class="comp-features-list__card-title">We've Got Your Back</h3>
      <p class="comp-features-list__card-text">Need help with your order, or have an issue with your rental? Our knowledgeable support team is here to help you with every detail.</p>
    </div>
  </div>
</div>
```

### How Renting Online Works
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** numbered-list, step-by-step
- **Reusability:** medium

```html
<div class="comp-how-it-works">
  <style>
    .comp-how-it-works {
      --bg-color: #f7f7f7;
      --text-main: #000000;
      --text-body: #4f4e4a;
      --accent-color: #9a7d32;
      
      background-color: var(--bg-color);
      padding: 40px 20px;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
    }
    /* Adding a subtle gradient top border to match screenshot transition */
    .comp-how-it-works::before {
      content: '';
      display: block;
      height: 60px;
      margin: -40px -20px 20px -20px;
      background: linear-gradient(to bottom, #e8e8e8, #f7f7f7);
    }
    .comp-how-it-works__title {
      font-size: 22px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 16px 0;
    }
    .comp-how-it-works__intro {
      font-size: 16px;
      color: var(--text-body);
      line-height: 1.5;
      margin: 0 0 32px 0;
    }
    .comp-how-it-works__list {
      display: flex;
      flex-direction: column;
      gap: 24px;
      margin-bottom: 32px;
    }
    .comp-how-it-works__item {
      display: flex;
      gap: 16px;
    }
    .comp-how-it-works__number {
      flex-shrink: 0;
      width: 32px;
      height: 32px;
      border: 2px solid var(--accent-color);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--accent-color);
      font-weight: 700;
      font-size: 16px;
    }
    .comp-how-it-works__content {
      padding-top: 4px;
    }
    .comp-how-it-works__item-title {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 8px 0;
    }
    .comp-how-it-works__item-text {
      font-size: 14px;
      color: var(--text-body);
      line-height: 1.5;
      margin: 0;
    }
    .comp-how-it-works__links {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .comp-how-it-works__link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-body);
      font-size: 16px;
      text-decoration: none;
    }
    .comp-how-it-works__link-icon {
      background-color: var(--text-body);
      border-radius: 50%;
      width: 16px;
      height: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
    }
  </style>
  
  <h2 class="comp-how-it-works__title">How Renting Online Works</h2>
  <p class="comp-how-it-works__intro">Through our rental partners, you can find machines from construction equipment suppliers like Bobcat, John Deere, Cat, Genie, JLG, Lull, and more in just a few clicks.</p>
  
  <div class="comp-how-it-works__list">
    <div class="comp-how-it-works__item">
      <div class="comp-how-it-works__number">1</div>
      <div class="comp-how-it-works__content">
        <h3 class="comp-how-it-works__item-title">Search Equipment</h3>
        <p class="comp-how-it-works__item-text">Find the heavy equipment and machinery you need to get the job done and sort equipment by their specs.</p>
      </div>
    </div>
    <div class="comp-how-it-works__item">
      <div class="comp-how-it-works__number">2</div>
      <div class="comp-how-it-works__content">
        <h3 class="comp-how-it-works__item-title">Compare Prices</h3>
        <p class="comp-how-it-works__item-text">Set your location to see prices, rental companies, and construction equipment suppliers available in the area.</p>
      </div>
    </div>
    <div class="comp-how-it-works__item">
      <div class="comp-how-it-works__number">3</div>
      <div class="comp-how-it-works__content">
        <h3 class="comp-how-it-works__item-title">Rent Equipment Online</h3>
        <p class="comp-how-it-works__item-text">Book your equipment rental through our secure checkout and we'll do the rest.</p>
      </div>
    </div>
  </div>
  
  <div class="comp-how-it-works__links">
    <a href="#" class="comp-how-it-works__link">
      See all brands available for rent
      <span class="comp-how-it-works__link-icon">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
      </span>
    </a>
    <a href="#" class="comp-how-it-works__link">
      See DOZR's rental partners
      <span class="comp-how-it-works__link-icon">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
      </span>
    </a>
  </div>
</div>
```

### B2B Promo Section
- **Category:** Direct-Response
- **Position:** mid page
- **Conversion Function:** lead-gen
- **Tags:** text-block, outline-button
- **Reusability:** medium

```html
<div class="comp-b2b-promo">
  <style>
    .comp-b2b-promo {
      --bg-color: #ffffff;
      --text-main: #000000;
      --text-body: #383733;
      --radius-md: 6px;
      
      background-color: var(--bg-color);
      padding: 60px 20px;
      text-align: center;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
    }
    .comp-b2b-promo__title {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 16px 0;
      line-height: 1.3;
    }
    .comp-b2b-promo__text {
      font-size: 16px;
      color: var(--text-body);
      line-height: 1.5;
      margin: 0 0 32px 0;
    }
    .comp-b2b-promo__btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background-color: transparent;
      color: var(--text-main);
      border: 2px solid var(--text-main);
      border-radius: var(--radius-md);
      padding: 12px 24px;
      font-size: 16px;
      font-weight: 700;
      text-decoration: none;
    }
  </style>
  
  <h2 class="comp-b2b-promo__title">DOZR for Equipment Rental Companies</h2>
  <p class="comp-b2b-promo__text">From ERP integration to eCommerce websites to easy order management, DOZR is bringing first-of-their-kind solutions to heavy equipment rental companies.</p>
  
  <a href="#" class="comp-b2b-promo__btn">
    Read more
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
  </a>
</div>
```

### Testimonial Section
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** testimonial-card, shadow
- **Reusability:** medium

```html
<div class="comp-testimonial">
  <style>
    .comp-testimonial {
      --bg-color: #f7f7f7;
      --card-bg: #ffffff;
      --text-main: #000000;
      --text-body: #383733;
      --radius-md: 6px;
      --shadow-lg: rgba(0, 0, 0, 0.08) 0px -4px 14px 0px, rgba(0, 0, 0, 0.1) 0px 3px 15px 0px;
      
      background-color: var(--bg-color);
      padding: 60px 20px;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      text-align: center;
    }
    .comp-testimonial__title {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 32px 0;
      line-height: 1.3;
    }
    .comp-testimonial__card-container {
      /* Simulating a carousel/slider view where next card is partially visible */
      display: flex;
      overflow-x: hidden;
      padding-bottom: 20px;
    }
    .comp-testimonial__card {
      background-color: var(--card-bg);
      border-radius: var(--radius-md);
      padding: 32px 24px;
      box-shadow: var(--shadow-lg);
      text-align: left;
      min-width: 90%;
      margin-right: 16px;
    }
    .comp-testimonial__author {
      font-size: 12px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 16px 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .comp-testimonial__quote {
      font-size: 16px;
      color: var(--text-body);
      line-height: 1.6;
      margin: 0;
    }
  </style>
  
  <h2 class="comp-testimonial__title">What contractors are saying about DOZR</h2>
  
  <div class="comp-testimonial__card-container">
    <div class="comp-testimonial__card">
      <p class="comp-testimonial__author">Silverfern Landscaping Group</p>
      <p class="comp-testimonial__quote">"DOZR shopped the market for me, giving us a broad choice of equipment. This is what differentiates them from a rental house. They are there to help with everything ... fixing things, insurance, all the details. DOZR allowed me to scale up and down without overhead challenges."</p>
    </div>
    <!-- Partial second card to match screenshot -->
    <div class="comp-testimonial__card" style="min-width: 20%; opacity: 0.5;">
    </div>
  </div>
</div>
```

### FAQ Section
- **Category:** FAQ Accordion
- **Position:** lower page
- **Conversion Function:** education, trust-building
- **Tags:** accordion, list
- **Reusability:** high

```html
<div class="comp-faq">
  <style>
    .comp-faq {
      --bg-color: #f7f7f7;
      --text-main: #383733;
      --border-color: #e8e8e8;
      
      background-color: var(--bg-color);
      padding: 40px 20px;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
    }
    .comp-faq__title {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 24px 0;
      text-align: center;
    }
    .comp-faq__list {
      display: flex;
      flex-direction: column;
    }
    .comp-faq__item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 0;
      border-bottom: 1px solid var(--border-color);
      cursor: pointer;
    }
    .comp-faq__item:last-child {
      border-bottom: none;
    }
    .comp-faq__question {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0;
      padding-right: 16px;
      line-height: 1.4;
    }
    .comp-faq__icon {
      color: var(--text-main);
      flex-shrink: 0;
    }
  </style>
  
  <h2 class="comp-faq__title">Frequently asked questions</h2>
  
  <div class="comp-faq__list">
    <div class="comp-faq__item">
      <h3 class="comp-faq__question">Who and what is DOZR?</h3>
      <svg class="comp-faq__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </div>
    <div class="comp-faq__item">
      <h3 class="comp-faq__question">What makes renting on DOZR different?</h3>
      <svg class="comp-faq__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </div>
    <div class="comp-faq__item">
      <h3 class="comp-faq__question">What equipment is available on DOZR?</h3>
      <svg class="comp-faq__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </div>
    <div class="comp-faq__item">
      <h3 class="comp-faq__question">Does DOZR have any physical locations for me to visit?</h3>
      <svg class="comp-faq__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </div>
    <div class="comp-faq__item">
      <h3 class="comp-faq__question">How many hours are included on my rental?</h3>
      <svg class="comp-faq__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </div>
    <div class="comp-faq__item">
      <h3 class="comp-faq__question">How does DOZR handle rental extensions?</h3>
      <svg class="comp-faq__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </div>
    <div class="comp-faq__item">
      <h3 class="comp-faq__question">Does DOZR provide rental equipment insurance?</h3>
      <svg class="comp-faq__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </div>
    <div class="comp-faq__item">
      <h3 class="comp-faq__question">Do I have to pay for delivery and pick up or can I haul the equipment myself?</h3>
      <svg class="comp-faq__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </div>
    <div class="comp-faq__item">
      <h3 class="comp-faq__question">Does DOZR do weekend delivery and pick up?</h3>
      <svg class="comp-faq__icon" width

---

## Page: Other

```html
<div class="comp-mobile-header">
  <style>
    .comp-mobile-header {
      --bg-dark: #383733;
      --text-light: #ffffff;
      --accent: #9a7d32;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .comp-mobile-header .header-left,
    .comp-mobile-header .header-right {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-mobile-header .icon-btn {
      background: none;
      border: none;
      color: var(--text-light);
      cursor: pointer;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-mobile-header .icon-btn svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
    .comp-mobile-header .logo {
      font-size: 24px;
      font-weight: 900;
      letter-spacing: 1px;
      color: var(--accent);
      text-decoration: none;
      display: flex;
      align-items: center;
    }
    /* Hide on larger screens if this is strictly a mobile header */
    @media (min-width: 1024px) {
      .comp-mobile-header {
        display: none; /* Assuming a different desktop header exists, though not fully visible in screenshot */
      }
    }
  </style>
  
  <div class="header-left">
    <button class="icon-btn" aria-label="Menu">
      <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
    </button>
    <a href="#" class="logo">
      <!-- Placeholder for DOZR logo -->
      <svg width="80" height="24" viewBox="0 0 100 30" fill="currentColor">
        <path d="M10,5 L30,5 L20,25 L0,25 Z M35,5 L55,5 L45,25 L25,25 Z M60,5 L80,5 L70,25 L50,25 Z" />
      </svg>
    </a>
  </div>
  <div class="header-right">
    <button class="icon-btn" aria-label="Call">
      <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
    </button>
    <button class="icon-btn" aria-label="Search">
      <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
    </button>
  </div>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen, search
- **Tags:** search-bar, background-image, primary-cta
- **Reusability:** low

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --accent: #9a7d32;
      --text-light: #ffffff;
      --text-dark: #262522;
      --bg-input: #ffffff;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      position: relative;
      background-image: url('https://images.unsplash.com/photo-1578593182112-661099cd4514?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'); /* Placeholder construction bg */
      background-size: cover;
      background-position: center;
      padding: 80px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      min-height: 500px;
    }
    .comp-hero::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0, 0, 0, 0.5); /* Overlay for text readability */
      z-index: 1;
    }
    .comp-hero .content {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 1000px;
    }
    .comp-hero h1 {
      color: var(--text-light);
      font-size: 44px;
      font-weight: 700;
      margin: 0 0 15px 0;
      line-height: 1.2;
    }
    .comp-hero p {
      color: var(--text-light);
      font-size: 18px;
      margin: 0 0 40px 0;
    }
    .comp-hero .search-box {
      display: flex;
      flex-direction: column;
      gap: 10px;
      width: 100%;
    }
    .comp-hero .input-group {
      display: flex;
      align-items: center;
      background: var(--bg-input);
      border-radius: 4px;
      padding: 0 15px;
      height: 56px;
      flex: 1;
    }
    .comp-hero .input-group svg {
      width: 20px;
      height: 20px;
      fill: #7d7c78;
      margin-right: 10px;
    }
    .comp-hero .input-group input {
      border: none;
      outline: none;
      font-size: 16px;
      color: var(--text-dark);
      width: 100%;
      background: transparent;
    }
    .comp-hero .input-group .dropdown-icon {
      margin-left: auto;
      margin-right: 0;
      width: 16px;
      height: 16px;
    }
    .comp-hero .search-btn {
      background-color: var(--accent);
      color: var(--text-light);
      border: none;
      border-radius: 4px;
      height: 56px;
      font-size: 18px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: background-color 0.3s;
    }
    .comp-hero .search-btn:hover {
      background-color: #856b2a;
    }
    .comp-hero .search-btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    @media (min-width: 768px) {
      .comp-hero .search-box {
        flex-direction: row;
      }
      .comp-hero .search-btn {
        padding: 0 40px;
        flex: 0 0 auto;
      }
    }
    @media (max-width: 767px) {
      .comp-hero h1 {
        font-size: 32px;
      }
      .comp-hero p {
        font-size: 16px;
      }
    }
  </style>

  <div class="content">
    <h1>Rent the Equipment You Need, When You Need it</h1>
    <p>Search construction equipment rental companies and book heavy equipment online.</p>
    
    <div class="search-box">
      <div class="input-group">
        <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
        <input type="text" placeholder="Set your Location" value="Set your Location" readonly>
        <svg class="dropdown-icon" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </div>
      <div class="input-group">
        <svg viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg>
        <input type="text" placeholder="Tue, Jun 30 - Wed, Jul 1" value="Tue, Jun 30 - Wed, Jul 1" readonly>
        <svg class="dropdown-icon" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </div>
      <button class="search-btn">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        Search
      </button>
    </div>
  </div>
</div>
```

### Popular Rental Equipment
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, category-selection
- **Tags:** grid, icons, categories
- **Reusability:** high

```html
<div class="comp-equipment-grid">
  <style>
    .comp-equipment-grid {
      --bg-white: #ffffff;
      --bg-card: #f7f7f7;
      --text-dark: #262522;
      --text-muted: #4f4e4a;
      --accent: #9a7d32;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-white);
      padding: 60px 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-equipment-grid h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 30px 0;
    }
    .comp-equipment-grid .grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 15px;
      margin-bottom: 30px;
    }
    .comp-equipment-grid .card {
      background-color: var(--bg-card);
      border-radius: 6px;
      padding: 20px 10px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      text-decoration: none;
      color: var(--text-dark);
      position: relative;
      overflow: hidden;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .comp-equipment-grid .card:hover {
      transform: translateY(-2px);
      box-shadow: rgba(0, 0, 0, 0.08) 0px 4px 14px 0px;
    }
    .comp-equipment-grid .card img {
      width: 80px;
      height: 80px;
      object-fit: contain;
      margin-bottom: 15px;
    }
    .comp-equipment-grid .card span {
      font-size: 14px;
      font-weight: 700;
      line-height: 1.2;
    }
    .comp-equipment-grid .badge-new {
      position: absolute;
      top: 10px;
      right: -25px;
      background-color: var(--accent);
      color: white;
      font-size: 10px;
      font-weight: 700;
      padding: 4px 25px;
      transform: rotate(45deg);
      letter-spacing: 1px;
    }
    .comp-equipment-grid .see-all {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-muted);
      font-size: 14px;
      text-decoration: none;
      font-weight: 400;
    }
    .comp-equipment-grid .see-all svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
      background: #e8e8e8;
      border-radius: 50%;
      padding: 2px;
    }

    @media (min-width: 768px) {
      .comp-equipment-grid .grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    @media (min-width: 1024px) {
      .comp-equipment-grid .grid {
        grid-template-columns: repeat(6, 1fr);
      }
    }
  </style>

  <h2>Popular Rental Equipment</h2>
  <div class="grid">
    <a href="#" class="card">
      <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Compact Track Loader">
      <span>Compact Track<br>Loader</span>
    </a>
    <a href="#" class="card">
      <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Excavator">
      <span>Excavator</span>
    </a>
    <a href="#" class="card">
      <img src="https://images.unsplash.com/photo-1504307651254-35680f356f12?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Articulating Boom Lift">
      <span>Articulating<br>Boom Lift</span>
    </a>
    <a href="#" class="card">
      <img src="https://images.unsplash.com/photo-1584992236310-6edddc08acff?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Scissor Lift">
      <span>Scissor Lift</span>
    </a>
    <a href="#" class="card">
      <img src="https://images.unsplash.com/photo-1587293852726-694764015346?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Forklift">
      <span>Forklift</span>
    </a>
    <a href="#" class="card">
      <div class="badge-new">NEW</div>
      <img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Truck">
      <span>Truck</span>
    </a>
    <a href="#" class="card">
      <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Dozer">
      <span>Dozer</span>
    </a>
  </div>
  <a href="#" class="see-all">
    See all
    <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
  </a>
</div>
```

### Popular Rental Locations
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** local-seo, navigation
- **Tags:** grid, locations, images
- **Reusability:** high

```html
<div class="comp-locations-grid">
  <style>
    .comp-locations-grid {
      --bg-section: #f7f7f7;
      --bg-card: #ffffff;
      --text-dark: #262522;
      --text-muted: #4f4e4a;
      --accent: #9a7d32;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-section);
      padding: 60px 20px;
    }
    .comp-locations-grid .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-locations-grid h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 10px 0;
    }
    .comp-locations-grid p.subtitle {
      color: var(--text-muted);
      font-size: 16px;
      margin: 0 0 30px 0;
    }
    .comp-locations-grid .grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 15px;
      margin-bottom: 30px;
    }
    .comp-locations-grid .card {
      background-color: var(--bg-card);
      border-radius: 6px;
      overflow: hidden;
      text-decoration: none;
      color: var(--text-dark);
      box-shadow: rgba(0, 0, 0, 0.05) 0px 2px 8px 0px;
      transition: transform 0.2s;
    }
    .comp-locations-grid .card:hover {
      transform: translateY(-2px);
    }
    .comp-locations-grid .card img {
      width: 100%;
      height: 120px;
      object-fit: cover;
      display: block;
    }
    .comp-locations-grid .card .card-body {
      padding: 15px;
      text-align: center;
      font-weight: 700;
      font-size: 16px;
    }
    .comp-locations-grid .show-more {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-muted);
      font-size: 14px;
      text-decoration: none;
      margin-bottom: 40px;
    }
    .comp-locations-grid .show-more svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
      background: #e8e8e8;
      border-radius: 50%;
      padding: 2px;
    }
    .comp-locations-grid .cta-box {
      text-align: center;
    }
    .comp-locations-grid .cta-box p {
      color: var(--text-muted);
      font-size: 14px;
      margin: 0 0 15px 0;
    }
    .comp-locations-grid .btn-search {
      background-color: var(--accent);
      color: white;
      border: none;
      border-radius: 4px;
      padding: 12px 30px;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
    }
    .comp-locations-grid .btn-search svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    @media (min-width: 768px) {
      .comp-locations-grid .grid {
        grid-template-columns: repeat(4, 1fr);
      }
      .comp-locations-grid .card img {
        height: 150px;
      }
    }
  </style>

  <div class="container">
    <h2>Popular Rental Locations</h2>
    <p class="subtitle">Rent equipment from over 15,000+ rental partners across North America.</p>
    
    <div class="grid">
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1531218150217-54595bc8bbf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Dallas, TX">
        <div class="card-body">Dallas, TX</div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1533750349088-cd871a92f312?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Miami, FL">
        <div class="card-body">Miami, FL</div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1575917649705-5b59aaa12e6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Atlanta, GA">
        <div class="card-body">Atlanta, GA</div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1517090504586-fde19ea6066f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Toronto, ON">
        <div class="card-body">Toronto, ON</div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1580659324420-c2288553a53e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Los Angeles, CA">
        <div class="card-body">Los Angeles, CA</div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1531218150217-54595bc8bbf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Houston, TX">
        <div class="card-body">Houston, TX</div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1533750349088-cd871a92f312?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Orlando, FL">
        <div class="card-body">Orlando, FL</div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1575917649705-5b59aaa12e6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Charlotte, NC">
        <div class="card-body">Charlotte, NC</div>
      </a>
    </div>
    
    <a href="#" class="show-more">
      Show more locations
      <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
    </a>

    <div class="cta-box">
      <p>Don't see your city? Search for rental companies near you:</p>
      <a href="#" class="btn-search">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        Search near you
      </a>
    </div>
  </div>
</div>
```

### Why Contractors Choose DOZR
- **Category:** Trust-First Homepage
- **Position:** mid page
- **Conversion Function:** trust-building, value-prop
- **Tags:** icons, grid, benefits
- **Reusability:** high

```html
<div class="comp-value-props">
  <style>
    .comp-value-props {
      --bg-white: #ffffff;
      --bg-card: #f7f7f7;
      --text-dark: #262522;
      --text-muted: #4f4e4a;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-white);
      padding: 60px 20px;
    }
    .comp-value-props .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-value-props h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 30px 0;
    }
    .comp-value-props .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }
    .comp-value-props .card {
      background-color: var(--bg-card);
      border-radius: 6px;
      padding: 30px 20px;
    }
    .comp-value-props .card-header {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 15px;
    }
    .comp-value-props .card-header svg {
      width: 24px;
      height: 24px;
      fill: var(--text-dark);
    }
    .comp-value-props .card h3 {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0;
    }
    .comp-value-props .card p {
      color: var(--text-muted);
      font-size: 14px;
      line-height: 1.5;
      margin: 0;
    }

    @media (min-width: 768px) {
      .comp-value-props .grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (min-width: 1024px) {
      .comp-value-props .grid {
        grid-template-columns: repeat(4, 1fr);
      }
    }
  </style>

  <div class="container">
    <h2>Why Contractors Choose DOZR</h2>
    <div class="grid">
      <div class="card">
        <div class="card-header">
          <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
          <h3>More Options</h3>
        </div>
        <p>Explore equipment across North America from nationwide, regional, and local rental partners, giving you more options than ever before.</p>
      </div>
      <div class="card">
        <div class="card-header">
          <svg viewBox="0 0 24 24"><path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.41l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.41zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z"/></svg>
          <h3>Transparent Prices</h3>
        </div>
        <p>Compare rates and availability from multiple rental companies with the touch of a button.</p>
      </div>
      <div class="card">
        <div class="card-header">
          <svg viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 9h-2V7h-2v5H6v-2h2V7c0-1.1.9-2 2-2h2v7zm4 0h-2V7h-2v5h-2v-2h2V7c0-1.1.9-2 2-2h2v7z"/></svg>
          <h3>Convenient & Easy</h3>
        </div>
        <p>Book, track, and manage your orders anytime from any device with our online rental platform.</p>
      </div>
      <div class="card">
        <div class="card-header">
          <svg viewBox="0 0 24 24"><path d="M12 3c-4.97 0-9 4.03-9 9v7c0 1.1.9 2 2 2h4v-8H5v-1c0-3.87 3.13-7 7-7s7 3.13 7 7v1h-4v8h4c1.1 0 2-.9 2-2v-7c0-4.97-4.03-9-9-9z"/></svg>
          <h3>We've Got Your Back</h3>
        </div>
        <p>Need help with your order, or have an issue with your rental? Our knowledgeable support team is here to help you with every detail.</p>
      </div>
    </div>
  </div>
</div>
```

### How Renting Online Works
- **Category:** Education
- **Position:** mid page
- **Conversion Function:** education, process-explanation
- **Tags:** steps, video-thumbnail, list
- **Reusability:** medium

```html
<div class="comp-how-it-works">
  <style>
    .comp-how-it-works {
      --bg-section: #f7f7f7;
      --text-dark: #262522;
      --text-muted: #4f4e4a;
      --accent: #9a7d32;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-section);
      padding: 60px 20px;
    }
    .comp-how-it-works .container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 40px;
    }
    .comp-how-it-works .content-left {
      flex: 1;
    }
    .comp-how-it-works h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 15px 0;
    }
    .comp-how-it-works p.intro {
      color: var(--text-muted);
      font-size: 16px;
      line-height: 1.5;
      margin: 0 0 30px 0;
    }
    .comp-how-it-works .step-list {
      display: flex;
      flex-direction: column;
      gap: 25px;
      margin-bottom: 30px;
    }
    .comp-how-it-works .step-item {
      display: flex;
      gap: 15px;
    }
    .comp-how-it-works .step-number {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 2px solid var(--accent);
      color: var(--accent);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 700;
      flex-shrink: 0;
      margin-top: 2px;
    }
    .comp-how-it-works .step-text h3 {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 5px 0;
    }
    .comp-how-it-works .step-text p {
      color: var(--text-muted);
      font-size: 14px;
      line-height: 1.5;
      margin: 0;
    }
    .comp-how-it-works .links {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .comp-how-it-works .links a {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-muted);
      font-size: 14px;
      text-decoration: none;
    }
    .comp-how-it-works .links a svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
      background: #e8e8e8;
      border-radius: 50%;
      padding: 2px;
    }
    .comp-how-it-works .content-right {
      flex: 1;
      position: relative;
    }
    .comp-how-it-works .video-thumb {
      width: 100%;
      border-radius: 6px;
      overflow: hidden;
      position: relative;
      background: #000;
    }
    .comp-how-it-works .video-thumb img {
      width: 100%;
      height: auto;
      display: block;
      opacity: 0.8;
    }
    .comp-how-it-works .play-btn {
      position: absolute;
      bottom: 20px;
      left: 20px;
      background: rgba(0,0,0,0.7);
      color: white;
      border: none;
      border-radius: 4px;
      padding: 5px 10px;
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 12px;
      cursor: pointer;
    }
    .comp-how-it-works .play-btn svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-how-it-works .stats-overlay {
      position: absolute;
      top: 20px;
      right: 20px;
      background: rgba(0,0,0,0.8);
      color: white;
      padding: 10px 15px;
      border-radius: 4px;
      text-align: center;
    }
    .comp-how-it-works .stats-overlay .num {
      font-size: 24px;
      font-weight: 700;
      display: block;
    }
    .comp-how-it-works .stats-overlay .label {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    @media (min-width: 992px) {
      .comp-how-it-works .container {
        flex-direction: row;
        align-items: center;
      }
    }
  </style>

  <div class="container">
    <div class="content-left">
      <h2>How Renting Online Works</h2>
      <p class="intro">Through our rental partners, you can find machines from construction equipment suppliers like Bobcat, John Deere, Cat, Genie, JLG, Lull, and more in just a few clicks.</p>
      
      <div class="step-list">
        <div class="step-item">
          <div class="step-number">1</div>
          <div class="step-text">
            <h3>Search Equipment</h3>
            <p>Find the heavy equipment and machinery you need to get the job done and sort equipment by their specs.</p>
          </div>
        </div>
        <div class="step-item">
          <div class="step-number">2</div>
          <div class="step-text">
            <h3>Compare Prices</h3>
            <p>Set your location to see prices, rental companies, and construction equipment suppliers available in the area.</p>
          </div>
        </div>
        <div class="step-item">
          <div class="step-number">3</div>
          <div class="step-text">
            <h3>Rent Equipment Online</h3>
            <p>Book your equipment rental through our secure checkout and we'll do the rest.</p>
          </div>
        </div>
      </div>

      <div class="links">
        <a href="#">
          See all brands available for rent
          <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
        </a>
        <a href="#">
          See DOZR's rental partners
          <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
        </a>
      </div>
    </div>
    
    <div class="content-right">
      <div class="video-thumb">
        <!-- Using a generic map/dots background to simulate the video thumbnail -->
        <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Video Thumbnail" style="filter: grayscale(1) contrast(1.2);">
        <div class="stats-overlay">
          <span class="num">4000+</span>
          <span class="label">rental locations</span>
          <span class="label" style="display:block; font-size:8px; margin-top:2px;">across North America</span>
        </div>
        <button class="play-btn">
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          01:16
        </button>
      </div>
    </div>
  </div>
</div>
```

### DOZR for Equipment Rental Companies
- **Category:** Direct-Response
- **Position:** mid page
- **Conversion Function:** b2b-lead-gen
- **Tags:** text-block, outline-button
- **Reusability:** medium

```html
<div class="comp-b2b-cta">
  <style>
    .comp-b2b-cta {
      --bg-white: #ffffff;
      --text-dark: #262522;
      --text-muted: #4f4e4a;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-white);
      padding: 80px 20px;
      text-align: center;
    }
    .comp-b2b-cta .container {
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-b2b-cta h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 20px 0;
    }
    .comp-b2b-cta p {
      color: var(--text-muted);
      font-size: 16px;
      line-height: 1.5;
      margin: 0 0 30px 0;
    }
    .comp-b2b-cta .btn-outline {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background: transparent;
      color: var(--text-dark);
      border: 2px solid var(--text-dark);
      border-radius: 4px;
      padding: 12px 30px;
      font-size: 16px;
      font-weight: 700;
      text-decoration: none;
      transition: all 0.2s;
    }
    .comp-b2b-cta .btn-outline:hover {
      background: var(--text-dark);
      color: var(--bg-white);
    }
    .comp-b2b-cta .btn-outline svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
  </style>

  <div class="container">
    <h2>DOZR for Equipment Rental Companies</h2>
    <p>From ERP integration to eCommerce websites to easy order management, DOZR is bringing first-of-their-kind solutions to heavy equipment rental companies.</p>
    <a href="#" class="btn-outline">
      Read more
      <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
    </a>
  </div>
</div>
```

### Testimonials
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** reviews, cards, horizontal-scroll
- **Reusability:** high

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-section: #f7f7f7;
      --bg-card: #ffffff;
      --text-dark: #262522;
      --text-muted: #4f4e4a;
      --accent: #9a7d32;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-section);
      padding: 80px 20px;
      overflow: hidden;
    }
    .comp-testimonials h2 {
      text-align: center;
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 40px 0;
    }
    .comp-testimonials .carousel {
      display: flex;
      gap: 20px;
      overflow-x: auto;
      padding-bottom: 20px;
      scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none; /* Firefox */
    }
    .comp-testimonials .carousel::-webkit-scrollbar {
      display: none; /* Chrome/Safari */
    }
    .comp-testimonials .card {
      background-color: var(--bg-card);
      border-radius: 6px;
      padding: 30px;
      min-width: 300px;
      max-width: 400px;
      flex: 0 0 auto;
      scroll-snap-align: start;
      box-shadow: rgba(0, 0, 0, 0.05) 0px 2px 8px 0px;
    }
    .comp-testimonials .author {
      font-size: 12px;

---

## Page: Services

```html
<div class="comp-supplier-hero">
  <style>
    .comp-supplier-hero {
      --text-main: #383733;
      --text-muted: #7d7c78;
      --link-color: #383733;
      --link-hover: #0000ee;
      --accent: #9a7d32;
      --btn-bg: #4f4e4a;
      --bg-circle: #f7f7f7;
      font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      color: var(--text-main);
      max-width: 1140px;
      margin: 0 auto;
      padding: 40px 20px 20px;
    }
    .comp-supplier-hero a { text-decoration: none; color: var(--link-color); }
    .comp-supplier-hero a:hover { text-decoration: underline; color: var(--link-hover); }
    
    .comp-supplier-hero .breadcrumbs { font-size: 14px; color: var(--text-muted); margin-bottom: 20px; }
    .comp-supplier-hero .breadcrumbs a { color: var(--text-muted); }
    .comp-supplier-hero .breadcrumbs a:hover { color: var(--link-hover); }
    
    .comp-supplier-hero h1 { font-size: 36px; font-weight: 700; margin: 0 0 15px 0; color: var(--text-main); }
    
    .comp-supplier-hero .badges { display: flex; gap: 20px; font-size: 14px; color: var(--text-muted); margin-bottom: 40px; align-items: center; }
    .comp-supplier-hero .badge { display: flex; align-items: center; gap: 6px; }
    .comp-supplier-hero .badge svg { width: 16px; height: 16px; fill: var(--accent); }
    .comp-supplier-hero .badge.regional svg { fill: var(--text-muted); }
    .comp-supplier-hero .badge .info-icon { width: 14px; height: 14px; fill: var(--text-muted); margin-left: 4px; cursor: help; }
    
    .comp-supplier-hero h2 { font-size: 28px; font-weight: 700; margin: 0 0 15px 0; color: var(--text-main); }
    .comp-supplier-hero > p { font-size: 16px; color: var(--text-muted); margin-bottom: 30px; max-width: 800px; line-height: 1.5; }
    
    .comp-supplier-hero .equipment-list { display: flex; flex-direction: column; gap: 30px; margin-bottom: 40px; }
    .comp-supplier-hero .equipment-item { display: flex; gap: 20px; align-items: flex-start; }
    .comp-supplier-hero .img-wrapper { width: 80px; height: 80px; background: var(--bg-circle); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; overflow: hidden; }
    .comp-supplier-hero .img-wrapper img { max-width: 70%; max-height: 70%; object-fit: contain; }
    .comp-supplier-hero .item-details h3 { font-size: 18px; font-weight: 700; margin: 0 0 8px 0; line-height: 1.3; color: var(--text-main); }
    .comp-supplier-hero .item-details a { font-size: 14px; text-decoration: underline; color: var(--text-main); }
    .comp-supplier-hero .item-details a:hover { color: var(--link-hover); }
    
    .comp-supplier-hero .btn-primary { display: inline-block; background: var(--btn-bg); color: #ffffff; padding: 15px 30px; font-size: 16px; font-weight: 700; border-radius: 4px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 50px; border: none; cursor: pointer; text-align: center; }
    .comp-supplier-hero .btn-primary:hover { text-decoration: none; opacity: 0.9; color: #ffffff; }
    
    .comp-supplier-hero .about-section h2 { font-size: 24px; margin-bottom: 15px; }
    .comp-supplier-hero .about-section p { font-size: 16px; color: var(--text-muted); line-height: 1.6; max-width: 800px; margin: 0; }

    @media (max-width: 768px) {
      .comp-supplier-hero h1 { font-size: 28px; }
      .comp-supplier-hero h2 { font-size: 22px; }
      .comp-supplier-hero .badges { flex-direction: column; align-items: flex-start; gap: 10px; margin-bottom: 30px; }
      .comp-supplier-hero .btn-primary { width: 100%; box-sizing: border-box; margin-bottom: 40px; }
      .comp-supplier-hero .equipment-item { gap: 15px; }
      .comp-supplier-hero .img-wrapper { width: 60px; height: 60px; }
      .comp-supplier-hero .item-details h3 { font-size: 16px; }
    }
  </style>

  <div class="breadcrumbs">
    <a href="#">Home</a> &gt; <a href="#">All Equipment</a> &gt; <span>Stephenson`s Rental Services</span>
  </div>

  <h1>Stephenson`s Rental Services</h1>

  <div class="badges">
    <div class="badge">
      <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
      DOZR Supplier Network Partner
      <svg class="info-icon" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
    </div>
    <div class="badge regional">
      <svg viewBox="0 0 24 24"><path d="

---

## Page: Tablet-Dark.Png

### [Header Navigation]
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** dark-theme, sticky-bar, mobile-responsive
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --bg-dark: #262522;
      --text-light: #ffffff;
      --border-color: #4f4e4a;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-dark);
      color: var(--text-light);
      font-family: var(--font-sans);
      padding: 16px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      z-index: 100;
    }

    .comp-header-nav__left {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .comp-header-nav__menu-btn {
      background: none;
      border: none;
      color: var(--text-light);
      cursor: pointer;
      padding: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .comp-header-nav__logo {
      font-size: 24px;
      font-weight: 700;
      letter-spacing: 1px;
      text-decoration: none;
      color: var(--text-light);
      display: flex;
      align-items: center;
    }

    .comp-header-nav__right {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .comp-header-nav__browse-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      background: transparent;
      border: 1px solid var(--text-light);
      color: var(--text-light);
      padding: 8px 16px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      transition: background-color 0.2s;
    }

    .comp-header-nav__browse-btn:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }

    .comp-header-nav__cart-btn {
      display: flex;
      align-items: center;
      gap: 6px;
      background: var(--text-light);
      color: var(--bg-dark);
      border: none;
      padding: 8px 12px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      text-decoration: none;
    }

    .comp-header-nav__icon {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    @media (max-width: 600px) {
      .comp-header-nav__browse-btn span {
        display: none;
      }
      .comp-header-nav__browse-btn {
        padding: 8px;
      }
    }
  </style>

  <div class="comp-header-nav__left">
    <button class="comp-header-nav__menu-btn" aria-label="Menu">
      <svg class="comp-header-nav__icon" viewBox="0 0 24 24">
        <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
      </svg>
    </button>
    <a href="#" class="comp-header-nav__logo">
      DOZR
    </a>
  </div>

  <div class="comp-header-nav__right">
    <a href="#" class="comp-header-nav__browse-btn">
      <svg class="comp-header-nav__icon" viewBox="0 0 24 24">
        <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
      </svg>
      <span>Browse Rentals</span>
    </a>
    <a href="#" class="comp-header-nav__cart-btn">
      <svg class="comp-header-nav__icon" viewBox="0 0 24 24">
        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
      </svg>
      <span>0</span>
    </a>
  </div>
</div>
```

### [Hero Search Section]
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen
- **Tags:** search-bar, background-image, direct-response
- **Reusability:** medium

```html
<div class="comp-hero-search">
  <style>
    .comp-hero-search {
      --accent: #9a7d32;
      --text-light: #ffffff;
      --text-dark: #383733;
      --bg-white: #ffffff;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      position: relative;
      padding: 80px 24px;
      font-family: var(--font-sans);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      min-height: 400px;
      background-color: #4f4e4a; /* Fallback */
    }

    .comp-hero-search__bg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 1;
      opacity: 0.6; /* Simulate dark overlay */
    }

    .comp-hero-search__overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(0deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%);
      z-index: 2;
    }

    .comp-hero-search__content {
      position: relative;
      z-index: 3;
      max-width: 800px;
      width: 100%;
    }

    .comp-hero-search__title {
      color: var(--text-light);
      font-size: 36px;
      font-weight: 700;
      margin: 0 0 16px 0;
      line-height: 1.2;
    }

    .comp-hero-search__subtitle {
      color: var(--text-light);
      font-size: 16px;
      font-weight: 400;
      margin: 0 0 40px 0;
    }

    .comp-hero-search__form {
      display: flex;
      gap: 8px;
      width: 100%;
      max-width: 900px;
      margin: 0 auto;
    }

    .comp-hero-search__input-group {
      flex: 1;
      display: flex;
      align-items: center;
      background: var(--bg-white);
      border-radius: 6px;
      padding: 0 16px;
      height: 56px;
      cursor: pointer;
    }

    .comp-hero-search__icon {
      width: 20px;
      height: 20px;
      fill: #7d7c78;
      margin-right: 12px;
      flex-shrink: 0;
    }

    .comp-hero-search__input-text {
      flex: 1;
      color: var(--text-dark);
      font-size: 16px;
      text-align: left;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .comp-hero-search__chevron {
      width: 24px;
      height: 24px;
      fill: #7d7c78;
      flex-shrink: 0;
    }

    .comp-hero-search__submit {
      background-color: var(--accent);
      border: none;
      border-radius: 6px;
      width: 56px;
      height: 56px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: background-color 0.2s;
    }

    .comp-hero-search__submit:hover {
      background-color: #856b2a;
    }

    .comp-hero-search__submit-icon {
      width: 24px;
      height: 24px;
      fill: var(--text-light);
    }

    @media (max-width: 768px) {
      .comp-hero-search__form {
        flex-direction: column;
      }
      .comp-hero-search__submit {
        width: 100%;
      }
      .comp-hero-search__title {
        font-size: 28px;
      }
    }
  </style>

  <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=2000" alt="Construction Equipment" class="comp-hero-search__bg" />
  <div class="comp-hero-search__overlay"></div>

  <div class="comp-hero-search__content">
    <h1 class="comp-hero-search__title">Rent the Equipment You Need, When You Need it</h1>
    <p class="comp-hero-search__subtitle">Search construction equipment rental companies and book heavy equipment online.</p>
    
    <div class="comp-hero-search__form">
      <div class="comp-hero-search__input-group">
        <svg class="comp-hero-search__icon" viewBox="0 0 24 24">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
        <span class="comp-hero-search__input-text">Set your Location</span>
        <svg class="comp-hero-search__chevron" viewBox="0 0 24 24">
          <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
        </svg>
      </div>
      
      <div class="comp-hero-search__input-group">
        <svg class="comp-hero-search__icon" viewBox="0 0 24 24">
          <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7v-5z"/>
        </svg>
        <span class="comp-hero-search__input-text">Tue, Jun 30 – Wed, Jul 1</span>
        <svg class="comp-hero-search__chevron" viewBox="0 0 24 24">
          <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
        </svg>
      </div>

      <button class="comp-hero-search__submit" aria-label="Search">
        <svg class="comp-hero-search__submit-icon" viewBox="0 0 24 24">
          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
        </svg>
      </button>
    </div>
  </div>
</div>
```

### [Popular Rental Equipment Grid]
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** product-grid, categories
- **Reusability:** high

```html
<div class="comp-equipment-grid">
  <style>
    .comp-equipment-grid {
      --bg-white: #ffffff;
      --bg-card: #f7f7f7;
      --text-dark: #383733;
      --text-muted: #7d7c78;
      --accent: #9a7d32;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-white);
      padding: 64px 24px;
      font-family: var(--font-sans);
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-equipment-grid__title {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 32px 0;
    }

    .comp-equipment-grid__grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 16px;
      margin-bottom: 32px;
    }

    .comp-equipment-grid__card {
      background-color: var(--bg-card);
      border-radius: 6px;
      padding: 24px 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      text-decoration: none;
      color: var(--text-dark);
      position: relative;
      transition: transform 0.2s;
    }

    .comp-equipment-grid__card:hover {
      transform: translateY(-4px);
    }

    .comp-equipment-grid__image {
      width: 120px;
      height: 100px;
      object-fit: contain;
      margin-bottom: 16px;
    }

    .comp-equipment-grid__name {
      font-size: 16px;
      font-weight: 700;
      line-height: 1.4;
      margin: 0;
    }

    .comp-equipment-grid__badge {
      position: absolute;
      top: 0;
      left: 0;
      background-color: var(--accent);
      color: #fff;
      font-size: 12px;
      font-weight: 700;
      padding: 4px 24px;
      transform: rotate(-45deg) translate(-20px, -15px);
      transform-origin: top left;
      text-transform: uppercase;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    }
    
    .comp-equipment-grid__badge-container {
      position: absolute;
      top: 0;
      left: 0;
      width: 80px;
      height: 80px;
      overflow: hidden;
      border-top-left-radius: 6px;
    }

    .comp-equipment-grid__see-all {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-dark);
      text-decoration: none;
      font-size: 16px;
      font-weight: 400;
    }

    .comp-equipment-grid__see-all-icon {
      width: 24px;
      height: 24px;
      background-color: #e8e8e8;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .comp-equipment-grid__see-all-icon svg {
      width: 16px;
      height: 16px;
      fill: var(--text-dark);
    }

    @media (min-width: 768px) {
      .comp-equipment-grid__grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }
  </style>

  <h2 class="comp-equipment-grid__title">Popular Rental Equipment</h2>
  
  <div class="comp-equipment-grid__grid">
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=300" alt="Compact Track Loader" class="comp-equipment-grid__image">
      <h3 class="comp-equipment-grid__name">Compact Track<br>Loader</h3>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1579625403986-e4231b26615b?auto=format&fit=crop&q=80&w=300" alt="Excavator" class="comp-equipment-grid__image">
      <h3 class="comp-equipment-grid__name">Excavator</h3>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=300" alt="Articulating Boom Lift" class="comp-equipment-grid__image">
      <h3 class="comp-equipment-grid__name">Articulating<br>Boom Lift</h3>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1504307651254-35680f356f58?auto=format&fit=crop&q=80&w=300" alt="Scissor Lift" class="comp-equipment-grid__image">
      <h3 class="comp-equipment-grid__name">Scissor Lift</h3>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1587293852726-694b5544a037?auto=format&fit=crop&q=80&w=300" alt="Forklift" class="comp-equipment-grid__image">
      <h3 class="comp-equipment-grid__name">Forklift</h3>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <div class="comp-equipment-grid__badge-container">
        <div class="comp-equipment-grid__badge">NEW</div>
      </div>
      <img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=300" alt="Trucks" class="comp-equipment-grid__image">
      <h3 class="comp-equipment-grid__name">Trucks</h3>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=300" alt="Dozer" class="comp-equipment-grid__image">
      <h3 class="comp-equipment-grid__name">Dozer</h3>
    </a>
  </div>

  <a href="#" class="comp-equipment-grid__see-all">
    See all
    <span class="comp-equipment-grid__see-all-icon">
      <svg viewBox="0 0 24 24">
        <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
      </svg>
    </span>
  </a>
</div>
```

### [Popular Rental Locations]
- **Category:** Location Hub
- **Position:** mid page
- **Conversion Function:** local-seo
- **Tags:** location-grid, light-background
- **Reusability:** high

```html
<div class="comp-locations-grid">
  <style>
    .comp-locations-grid {
      --bg-section: #f7f7f7;
      --bg-card: #ffffff;
      --text-dark: #383733;
      --text-muted: #4f4e4a;
      --accent: #9a7d32;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-section);
      padding: 64px 24px;
      font-family: var(--font-sans);
    }

    .comp-locations-grid__container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-locations-grid__title {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-locations-grid__desc {
      font-size: 18px;
      color: var(--text-muted);
      margin: 0 0 40px 0;
      max-width: 800px;
      line-height: 1.5;
    }

    .comp-locations-grid__grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 16px;
      margin-bottom: 32px;
    }

    .comp-locations-grid__card {
      background-color: var(--bg-card);
      border-radius: 6px;
      padding: 32px 24px;
      text-align: center;
      text-decoration: none;
      color: var(--text-dark);
      font-size: 16px;
      font-weight: 700;
      box-shadow: 0 2px 8px rgba(0,0,0,0.04);
      transition: box-shadow 0.2s;
    }

    .comp-locations-grid__card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    }

    .comp-locations-grid__footer {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 32px;
      margin-top: 32px;
    }

    .comp-locations-grid__show-more {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-dark);
      text-decoration: none;
      font-size: 16px;
      font-weight: 400;
    }

    .comp-locations-grid__show-more-icon {
      width: 24px;
      height: 24px;
      background-color: #e8e8e8;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .comp-locations-grid__show-more-icon svg {
      width: 16px;
      height: 16px;
      fill: var(--text-dark);
    }

    .comp-locations-grid__cta-wrap {
      text-align: center;
    }

    .comp-locations-grid__cta-text {
      font-size: 14px;
      color: var(--text-muted);
      margin: 0 0 16px 0;
    }

    .comp-locations-grid__btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      background-color: var(--accent);
      color: #ffffff;
      text-decoration: none;
      padding: 16px 32px;
      border-radius: 6px;
      font-size: 16px;
      font-weight: 600;
      transition: background-color 0.2s;
    }

    .comp-locations-grid__btn:hover {
      background-color: #856b2a;
    }

    .comp-locations-grid__btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    @media (min-width: 768px) {
      .comp-locations-grid__grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }
  </style>

  <div class="comp-locations-grid__container">
    <h2 class="comp-locations-grid__title">Popular Rental Locations</h2>
    <p class="comp-locations-grid__desc">Rent equipment from over 15,000+ rental partners across North America.</p>
    
    <div class="comp-locations-grid__grid">
      <a href="#" class="comp-locations-grid__card">Dallas, TX</a>
      <a href="#" class="comp-locations-grid__card">Miami, FL</a>
      <a href="#" class="comp-locations-grid__card">Atlanta, GA</a>
      <a href="#" class="comp-locations-grid__card">Toronto, ON</a>
      <a href="#" class="comp-locations-grid__card">Los Angeles, CA</a>
      <a href="#" class="comp-locations-grid__card">Houston, TX</a>
      <a href="#" class="comp-locations-grid__card">Orlando, FL</a>
      <a href="#" class="comp-locations-grid__card">Charlotte, NC</a>
    </div>

    <div class="comp-locations-grid__footer">
      <a href="#" class="comp-locations-grid__show-more">
        Show more locations
        <span class="comp-locations-grid__show-more-icon">
          <svg viewBox="0 0 24 24">
            <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
          </svg>
        </span>
      </a>

      <div class="comp-locations-grid__cta-wrap">
        <p class="comp-locations-grid__cta-text">Don't see your city? Search for rental companies near you:</p>
        <a href="#" class="comp-locations-grid__btn">
          <svg viewBox="0 0 24 24">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          Search near you
        </a>
      </div>
    </div>
  </div>
</div>
```

### [Why Choose Us Features]
- **Category:** Feature Grid
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** value-props, grid
- **Reusability:** high

```html
<div class="comp-features-grid">
  <style>
    .comp-features-grid {
      --bg-white: #ffffff;
      --bg-card: #f7f7f7;
      --text-dark: #383733;
      --text-muted: #4f4e4a;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-white);
      padding: 64px 24px;
      font-family: var(--font-sans);
    }

    .comp-features-grid__container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-features-grid__title {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 40px 0;
    }

    .comp-features-grid__grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }

    .comp-features-grid__card {
      background-color: var(--bg-card);
      border-radius: 6px;
      padding: 32px;
    }

    .comp-features-grid__card-title {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-features-grid__card-desc {
      font-size: 16px;
      color: var(--text-muted);
      line-height: 1.6;
      margin: 0;
    }

    @media (min-width: 768px) {
      .comp-features-grid__grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  </style>

  <div class="comp-features-grid__container">
    <h2 class="comp-features-grid__title">Why Contractors Choose DOZR</h2>
    
    <div class="comp-features-grid__grid">
      <div class="comp-features-grid__card">
        <h3 class="comp-features-grid__card-title">More Options</h3>
        <p class="comp-features-grid__card-desc">Explore equipment across North America from nationwide, regional, and local rental partners, giving you more options than ever before.</p>
      </div>
      <div class="comp-features-grid__card">
        <h3 class="comp-features-grid__card-title">Transparent Prices</h3>
        <p class="comp-features-grid__card-desc">Compare rates and availability from multiple rental companies with the touch of a button.</p>
      </div>
      <div class="comp-features-grid__card">
        <h3 class="comp-features-grid__card-title">Convenient & Easy</h3>
        <p class="comp-features-grid__card-desc">Book, track, and manage your orders anytime from any device with our online rental platform.</p>
      </div>
      <div class="comp-features-grid__card">
        <h3 class="comp-features-grid__card-title">We've Got Your Back</h3>
        <p class="comp-features-grid__card-desc">Need help with your order, or have an issue with your rental? Our knowledgeable support team is here to help you with every detail.</p>
      </div>
    </div>
  </div>
</div>
```

### [How It Works Steps]
- **Category:** Process Steps
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** numbered-list, process
- **Reusability:** medium

```html
<div class="comp-process-steps">
  <style>
    .comp-process-steps {
      --bg-white: #ffffff;
      --text-dark: #383733;
      --text-muted: #4f4e4a;
      --accent: #9a7d32;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-white);
      padding: 64px 24px;
      font-family: var(--font-sans);
      border-top: 1px solid #e8e8e8;
    }

    .comp-process-steps__container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-process-steps__title {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-process-steps__desc {
      font-size: 16px;
      color: var(--text-muted);
      margin: 0 0 48px 0;
      max-width: 800px;
      line-height: 1.6;
    }

    .comp-process-steps__list {
      display: flex;
      flex-direction: column;
      gap: 32px;
      margin-bottom: 48px;
    }

    .comp-process-steps__item {
      display: flex;
      gap: 24px;
      align-items: flex-start;
    }

    .comp-process-steps__number {
      width: 32px;
      height: 32px;
      border: 2px solid var(--accent);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--accent);
      font-weight: 700;
      font-size: 16px;
      flex-shrink: 0;
    }

    .comp-process-steps__content {
      flex: 1;
    }

    .comp-process-steps__item-title {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 8px 0;
    }

    .comp-process-steps__item-desc {
      font-size: 14px;
      color: var(--text-muted);
      line-height: 1.5;
      margin: 0;
    }

    .comp-process-steps__links {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .comp-process-steps__link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-dark);
      text-decoration: none;
      font-size: 14px;
      font-weight: 400;
    }

    .comp-process-steps__link-icon {
      width: 16px;
      height: 16px;
      background-color: var(--text-dark);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .comp-process-steps__link-icon svg {
      width: 10px;
      height: 10px;
      fill: #ffffff;
    }
  </style>

  <div class="comp-process-steps__container">
    <h2 class="comp-process-steps__title">How Renting Online Works</h2>
    <p class="comp-process-steps__desc">Through our rental partners, you can find machines from construction equipment suppliers like Bobcat, John Deere, Cat, Genie, JLG, Lull, and more in just a few clicks.</p>
    
    <div class="comp-process-steps__list">
      <div class="comp-process-steps__item">
        <div class="comp-process-steps__number">1</div>
        <div class="comp-process-steps__content">
          <h3 class="comp-process-steps__item-title">Search Equipment</h3>
          <p class="comp-process-steps__item-desc">Find the heavy equipment and machinery you need to get the job done and sort equipment by their specs.</p>
        </div>
      </div>
      <div class="comp-process-steps__item">
        <div class="comp-process-steps__number">2</div>
        <div class="comp-process-steps__content">
          <h3 class="comp-process-steps__item-title">Compare Prices</h3>
          <p class="comp-process-steps__item-desc">Set your location to see prices, rental companies, and construction equipment suppliers available in the area.</p>
        </div>
      </div>
      <div class="comp-process-steps__item">
        <div class="comp-process-steps__number">3</div>
        <div class="comp-process-steps__content">
          <h3 class="comp-process-steps__item-title">Rent Equipment Online</h3>
          <p class="comp-process-steps__item-desc">Book your equipment rental through our secure checkout and we'll do the rest.</p>
        </div>
      </div>
    </div>

    <div class="comp-process-steps__links">
      <a href="#" class="comp-process-steps__link">
        See all brands available for rent
        <span class="comp-process-steps__link-icon">
          <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
        </span>
      </a>
      <a href="#" class="comp-process-steps__link">
        See DOZR's rental partners
        <span class="comp-process-steps__link-icon">
          <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
        </span>
      </a>
    </div>
  </div>
</div>
```

### [B2B Call to Action]
- **Category:** Call to Action
- **Position:** mid page
- **Conversion Function:** lead-gen
- **Tags:** centered-text, outline-button
- **Reusability:** high

```html
<div class="comp-b2b-cta">
  <style>
    .comp-b2b-cta {
      --bg-white: #ffffff;
      --text-dark: #383733;
      --text-muted: #4f4e4a;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-white);
      padding: 64px 24px;
      font-family: var(--font-sans);
      text-align: center;
      border-top: 1px solid #e8e8e8;
    }

    .comp-b2b-cta__container {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-b2b-cta__title {
      font-size: 22px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-b2b-cta__desc {
      font-size: 16px;
      color: var(--text-muted);
      margin: 0 0 32px 0;
      line-height: 1.6;
    }

    .comp-b2b-cta__btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: transparent;
      border: 2px solid var(--text-dark);
      color: var(--text-dark);
      padding: 12px 24px;
      border-radius: 6px;
      font-size: 16px;
      font-weight: 700;
      text-decoration: none;
      transition: background-color 0.2s, color 0.2s;
    }

    .comp-b2b-cta__btn:hover {
      background-color: var(--text-dark);
      color: var(--bg-white);
    }

    .comp-b2b-cta__btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
  </style>

  <div class="comp-b2b-cta__container">
    <h2 class="comp-b2b-cta__title">DOZR for Equipment Rental Companies</h2>
    <p class="comp-b2b-cta__desc">From ERP integration to eCommerce websites to easy order management, DOZR is bringing first-of-their-kind solutions to heavy equipment rental companies.</p>
    <a href="#" class="comp-b2b-cta__btn">
      Read more
      <svg viewBox="0 0 24 24">
        <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </svg>
    </a>
  </div>
</div>
```

### [Testimonials Carousel]
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** reviews, cards, light-background
- **Reusability:** high

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-section: #f7f7f7;
      --bg-card: #ffffff;
      --text-dark: #383733;
      --text-muted: #4f4e4a;
      --font-sans: 'Roboto', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-section);
      padding: 64px 24px;
      font-family: var(--font-sans);
    }

    .comp-testimonials__container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-testimonials__title {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 40px 0;
      text-align: center;
    }

    .comp-testimonials__grid {
      display: flex;
      gap: 24px;
      overflow-x: auto;
      padding-bottom: 16px;
      scroll-snap-type: x mandatory;
    }

    .comp-testimonials__card {
      background-color: var(--bg-card);
      border-radius: 6px;
      padding: 40px 32px;
      min-width: 300px;
      flex: 1;
      scroll-snap-align: start;
      box-shadow: 0 2px 8px rgba(0,0,0,0.04);
    }

    .comp-testimonials__author {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-testimonials__quote {
      font-size: 16px;
      color: var(--text-muted);
      line-height: 1.6;
      margin: 0;
    }

    @media (min-width: 768px) {
      .comp-testimonials__grid {
        grid-template-columns: repeat(2, 1fr);
        display: grid;
        overflow-x: visible;
      }
      .comp-testimonials__card {
        min-width: auto;
      }
    }
  </style>

  <div class="comp-testimonials__container">
    <h2 class="comp-testimonials__title">What contractors are saying about DOZR</h2>
    
    <div class="comp-testimonials__grid">
      <div class="comp-testimonials__card">
        <h3 class="comp-testimonials__author">Silverfern Landscaping Group</h3>
        <p class="comp-testimonials__quote">"DOZR shopped the market for me, giving us a broad choice of equipment. This is what differentiates them from a rental house. They are there to help with everything ... fixing things, insurance, all the details. DOZR allowed me to scale up and down without overhead challenges."</p>
      </div>
      <div class="comp-testimonials__

---

## Page: Tablet-Light.Png

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** mobile-responsive, dark-theme, sticky-bar
- **Reusability:** high

```html
<div class="comp-header">
  <style>
    .comp-header {
      --color-bg: #262522;
      --color-text: #ffffff;
      --color-border: #4f4e4a;
      --font-sans: 'Roboto', sans-serif;
      --spacing-3: 12px;
      --spacing-4: 16px;
      
      background-color: var(--color-bg);
      color: var(--color-text);
      font-family: var(--font-sans);
      padding: var(--spacing-3) var(--spacing-4);
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      z-index: 100;
    }

    .comp-header__left {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .comp-header__menu-btn {
      background: none;
      border: none;
      color: var(--color-text);
      cursor: pointer;
      padding: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .comp-header__logo {
      font-size: 24px;
      font-weight: 700;
      letter-spacing: 1px;
      text-decoration: none;
      color: var(--color-text);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .comp-header__logo-icon {
      color: #9a7d32; /* Accent color for logo mark */
    }

    .comp-header__right {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .comp-header__browse-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      background: transparent;
      border: 1px solid var(--color-text);
      color: var(--color-text);
      padding: 8px 16px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      transition: background-color 0.2s;
    }

    .comp-header__browse-btn:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }

    .comp-header__cart-btn {
      background: #ffffff;
      border: none;
      color: #000000;
      padding: 8px 12px;
      border-radius: 4px;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      text-decoration: none;
    }

    .comp-header__cart-badge {
      background: #e8e8e8;
      color: #000000;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
    }

    @media (max-width: 600px) {
      .comp-header__browse-btn span {
        display: none;
      }
      .comp-header__browse-btn {
        padding: 8px;
      }
    }
  </style>

  <div class="comp-header__left">
    <button class="comp-header__menu-btn" aria-label="Menu">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
    </button>
    <a href="#" class="comp-header__logo">
      <svg class="comp-header__logo-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
      [Company Name]
    </a>
  </div>

  <div class="comp-header__right">
    <a href="#" class="comp-header__browse-btn">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <span>Browse Rentals</span>
    </a>
    <a href="#" class="comp-header__cart-btn">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
      </svg>
      <span class="comp-header__cart-badge">0</span>
    </a>
  </div>
</div>
```

### Hero Search Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen
- **Tags:** search-bar, background-image, direct-response
- **Reusability:** medium

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --color-accent: #9a7d32;
      --color-text-light: #ffffff;
      --color-bg-white: #ffffff;
      --color-text-dark: #383733;
      --font-sans: 'Roboto', sans-serif;
      
      position: relative;
      background-color: #262522;
      background-image: linear-gradient(0deg, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1504307651254-35680f356f12?auto=format&fit=crop&q=80&w=2000');
      background-size: cover;
      background-position: center;
      padding: 80px 20px;
      text-align: center;
      font-family: var(--font-sans);
      color: var(--color-text-light);
    }

    .comp-hero__content {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-hero__title {
      font-size: 44px;
      font-weight: 700;
      margin-bottom: 16px;
      line-height: 1.2;
    }

    .comp-hero__subtitle {
      font-size: 16px;
      font-weight: 400;
      margin-bottom: 40px;
      opacity: 0.9;
    }

    .comp-hero__search-bar {
      display: flex;
      background: var(--color-bg-white);
      border-radius: 6px;
      padding: 4px;
      gap: 4px;
      box-shadow: 0 4px 14px rgba(0,0,0,0.1);
    }

    .comp-hero__input-group {
      flex: 1;
      display: flex;
      align-items: center;
      background: var(--color-bg-white);
      padding: 12px 16px;
      border-radius: 4px;
      color: var(--color-text-dark);
      border: 1px solid #e8e8e8;
      cursor: pointer;
    }

    .comp-hero__input-icon {
      color: #7d7c78;
      margin-right: 12px;
    }

    .comp-hero__input-text {
      flex: 1;
      text-align: left;
      font-size: 16px;
      color: var(--color-text-dark);
      border: none;
      outline: none;
      background: transparent;
    }

    .comp-hero__input-arrow {
      color: #7d7c78;
    }

    .comp-hero__submit-btn {
      background-color: var(--color-accent);
      color: var(--color-text-light);
      border: none;
      border-radius: 4px;
      padding: 0 24px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s;
    }

    .comp-hero__submit-btn:hover {
      background-color: #826929;
    }

    @media (max-width: 768px) {
      .comp-hero__title {
        font-size: 32px;
      }
      .comp-hero__search-bar {
        flex-direction: column;
        background: transparent;
        box-shadow: none;
        padding: 0;
        gap: 8px;
      }
      .comp-hero__input-group {
        width: 100%;
        box-sizing: border-box;
      }
      .comp-hero__submit-btn {
        width: 100%;
        padding: 16px;
      }
    }
  </style>

  <div class="comp-hero__content">
    <h1 class="comp-hero__title">Rent the Equipment You Need, When You Need it</h1>
    <p class="comp-hero__subtitle">Search construction equipment rental companies and book heavy equipment online.</p>
    
    <div class="comp-hero__search-bar">
      <div class="comp-hero__input-group">
        <svg class="comp-hero__input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
        <input type="text" class="comp-hero__input-text" placeholder="Set your Location" readonly>
        <svg class="comp-hero__input-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>
      
      <div class="comp-hero__input-group">
        <svg class="comp-hero__input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        <input type="text" class="comp-hero__input-text" placeholder="Tue, Jun 30 – Wed, Jul 1" readonly>
        <svg class="comp-hero__input-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>
      
      <button class="comp-hero__submit-btn" aria-label="Search">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
      </button>
    </div>
  </div>
</div>
```

### Popular Rental Equipment Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** product-grid, visual-navigation
- **Reusability:** high

```html
<div class="comp-equipment-grid">
  <style>
    .comp-equipment-grid {
      --color-bg: #ffffff;
      --color-card-bg: #f7f7f7;
      --color-text-dark: #383733;
      --color-accent: #9a7d32;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--color-bg);
      padding: 60px 20px;
      font-family: var(--font-sans);
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-equipment-grid__title {
      font-size: 28px;
      font-weight: 700;
      color: var(--color-text-dark);
      margin-bottom: 32px;
    }

    .comp-equipment-grid__grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }

    .comp-equipment-grid__card {
      background-color: var(--color-card-bg);
      border-radius: 6px;
      padding: 24px 16px;
      text-align: center;
      text-decoration: none;
      color: var(--color-text-dark);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      position: relative;
      overflow: hidden;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .comp-equipment-grid__card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }

    .comp-equipment-grid__image {
      width: 120px;
      height: 100px;
      object-fit: contain;
      margin-bottom: 16px;
    }

    .comp-equipment-grid__name {
      font-size: 16px;
      font-weight: 700;
      line-height: 1.3;
    }

    .comp-equipment-grid__badge {
      position: absolute;
      top: 12px;
      left: -24px;
      background-color: var(--color-accent);
      color: #ffffff;
      font-size: 10px;
      font-weight: 700;
      padding: 4px 24px;
      transform: rotate(-45deg);
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .comp-equipment-grid__see-all {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--color-text-dark);
      text-decoration: none;
      font-size: 14px;
      font-weight: 400;
    }

    .comp-equipment-grid__see-all-icon {
      background-color: #e8e8e8;
      border-radius: 50%;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #7d7c78;
    }

    @media (max-width: 600px) {
      .comp-equipment-grid__grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  </style>

  <h2 class="comp-equipment-grid__title">Popular Rental Equipment</h2>
  
  <div class="comp-equipment-grid__grid">
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=200&h=150" alt="Compact Track Loader" class="comp-equipment-grid__image">
      <span class="comp-equipment-grid__name">Compact Track<br>Loader</span>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1578885136359-16c8bd4d3a8e?auto=format&fit=crop&q=80&w=200&h=150" alt="Excavator" class="comp-equipment-grid__image">
      <span class="comp-equipment-grid__name">Excavator</span>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&q=80&w=200&h=150" alt="Articulating Boom Lift" class="comp-equipment-grid__image">
      <span class="comp-equipment-grid__name">Articulating<br>Boom Lift</span>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1504307651254-35680f356f12?auto=format&fit=crop&q=80&w=200&h=150" alt="Scissor Lift" class="comp-equipment-grid__image">
      <span class="comp-equipment-grid__name">Scissor Lift</span>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&q=80&w=200&h=150" alt="Forklift" class="comp-equipment-grid__image">
      <span class="comp-equipment-grid__name">Forklift</span>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <div class="comp-equipment-grid__badge">New</div>
      <img src="https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=200&h=150" alt="Trucks" class="comp-equipment-grid__image">
      <span class="comp-equipment-grid__name">Trucks</span>
    </a>
    <a href="#" class="comp-equipment-grid__card">
      <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=200&h=150" alt="Dozer" class="comp-equipment-grid__image">
      <span class="comp-equipment-grid__name">Dozer</span>
    </a>
  </div>

  <a href="#" class="comp-equipment-grid__see-all">
    See all
    <span class="comp-equipment-grid__see-all-icon">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </span>
  </a>
</div>
```

### Popular Rental Locations
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** local-seo
- **Tags:** location-grid, text-cards
- **Reusability:** high

```html
<div class="comp-locations-grid">
  <style>
    .comp-locations-grid {
      --color-bg: #f7f7f7;
      --color-card-bg: #ffffff;
      --color-text-dark: #383733;
      --color-text-muted: #4f4e4a;
      --color-accent: #9a7d32;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--color-bg);
      padding: 60px 20px;
      font-family: var(--font-sans);
    }

    .comp-locations-grid__container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-locations-grid__title {
      font-size: 28px;
      font-weight: 700;
      color: var(--color-text-dark);
      margin-bottom: 12px;
    }

    .comp-locations-grid__subtitle {
      font-size: 16px;
      color: var(--color-text-muted);
      margin-bottom: 32px;
      max-width: 600px;
      line-height: 1.5;
    }

    .comp-locations-grid__grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }

    .comp-locations-grid__card {
      background-color: var(--color-card-bg);
      border: 1px solid #e8e8e8;
      border-radius: 6px;
      padding: 24px;
      text-align: center;
      text-decoration: none;
      color: var(--color-text-dark);
      font-weight: 700;
      font-size: 16px;
      transition: box-shadow 0.2s;
    }

    .comp-locations-grid__card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }

    .comp-locations-grid__show-more {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--color-text-dark);
      text-decoration: none;
      font-size: 14px;
      margin-bottom: 48px;
    }

    .comp-locations-grid__show-more-icon {
      background-color: #e8e8e8;
      border-radius: 50%;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #7d7c78;
    }

    .comp-locations-grid__cta-area {
      text-align: center;
      border-top: 1px solid #e8e8e8;
      padding-top: 48px;
    }

    .comp-locations-grid__cta-text {
      font-size: 14px;
      color: var(--color-text-muted);
      margin-bottom: 16px;
    }

    .comp-locations-grid__cta-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background-color: var(--color-accent);
      color: #ffffff;
      text-decoration: none;
      padding: 12px 24px;
      border-radius: 4px;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.2s;
    }

    .comp-locations-grid__cta-btn:hover {
      background-color: #826929;
    }

    @media (max-width: 600px) {
      .comp-locations-grid__grid {
        grid-template-columns: 1fr 1fr;
      }
    }
  </style>

  <div class="comp-locations-grid__container">
    <h2 class="comp-locations-grid__title">Popular Rental Locations</h2>
    <p class="comp-locations-grid__subtitle">Rent equipment from over 15,000+ rental partners across North America.</p>
    
    <div class="comp-locations-grid__grid">
      <a href="#" class="comp-locations-grid__card">Dallas, TX</a>
      <a href="#" class="comp-locations-grid__card">Miami, FL</a>
      <a href="#" class="comp-locations-grid__card">Atlanta, GA</a>
      <a href="#" class="comp-locations-grid__card">Toronto, ON</a>
      <a href="#" class="comp-locations-grid__card">Los Angeles, CA</a>
      <a href="#" class="comp-locations-grid__card">Houston, TX</a>
      <a href="#" class="comp-locations-grid__card">Orlando, FL</a>
      <a href="#" class="comp-locations-grid__card">Charlotte, NC</a>
    </div>

    <a href="#" class="comp-locations-grid__show-more">
      Show more locations
      <span class="comp-locations-grid__show-more-icon">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </span>
    </a>

    <div class="comp-locations-grid__cta-area">
      <p class="comp-locations-grid__cta-text">Don't see your city? Search for rental companies near you:</p>
      <a href="#" class="comp-locations-grid__cta-btn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        Search near you
      </a>
    </div>
  </div>
</div>
```

### Why Contractors Choose Us
- **Category:** Trust-First Homepage
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** value-props, grid-layout
- **Reusability:** high

```html
<div class="comp-value-props">
  <style>
    .comp-value-props {
      --color-bg: #ffffff;
      --color-card-bg: #f7f7f7;
      --color-text-dark: #383733;
      --color-text-muted: #4f4e4a;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--color-bg);
      padding: 60px 20px;
      font-family: var(--font-sans);
    }

    .comp-value-props__container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-value-props__title {
      font-size: 28px;
      font-weight: 700;
      color: var(--color-text-dark);
      margin-bottom: 32px;
    }

    .comp-value-props__grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
    }

    .comp-value-props__card {
      background-color: var(--color-card-bg);
      border-radius: 6px;
      padding: 32px;
    }

    .comp-value-props__card-title {
      font-size: 18px;
      font-weight: 700;
      color: var(--color-text-dark);
      margin-bottom: 12px;
    }

    .comp-value-props__card-text {
      font-size: 14px;
      color: var(--color-text-muted);
      line-height: 1.6;
    }

    @media (max-width: 768px) {
      .comp-value-props__grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="comp-value-props__container">
    <h2 class="comp-value-props__title">Why Contractors Choose [Company Name]</h2>
    
    <div class="comp-value-props__grid">
      <div class="comp-value-props__card">
        <h3 class="comp-value-props__card-title">More Options</h3>
        <p class="comp-value-props__card-text">Explore equipment across North America from nationwide, regional, and local rental partners, giving you more options than ever before.</p>
      </div>
      
      <div class="comp-value-props__card">
        <h3 class="comp-value-props__card-title">Transparent Prices</h3>
        <p class="comp-value-props__card-text">Compare rates and availability from multiple rental companies with the touch of a button.</p>
      </div>
      
      <div class="comp-value-props__card">
        <h3 class="comp-value-props__card-title">Convenient & Easy</h3>
        <p class="comp-value-props__card-text">Book, track, and manage your orders anytime from any device with our online rental platform.</p>
      </div>
      
      <div class="comp-value-props__card">
        <h3 class="comp-value-props__card-title">We've Got Your Back</h3>
        <p class="comp-value-props__card-text">Need help with your order, or have an issue with your rental? Our knowledgeable support team is here to help you with every detail.</p>
      </div>
    </div>
  </div>
</div>
```

### How Renting Online Works
- **Category:** Education
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** step-by-step, list-layout
- **Reusability:** medium

```html
<div class="comp-how-it-works">
  <style>
    .comp-how-it-works {
      --color-bg: #f7f7f7;
      --color-text-dark: #383733;
      --color-text-muted: #4f4e4a;
      --color-accent: #9a7d32;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--color-bg);
      padding: 60px 20px;
      font-family: var(--font-sans);
    }

    .comp-how-it-works__container {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-how-it-works__title {
      font-size: 28px;
      font-weight: 700;
      color: var(--color-text-dark);
      margin-bottom: 12px;
    }

    .comp-how-it-works__subtitle {
      font-size: 16px;
      color: var(--color-text-muted);
      margin-bottom: 40px;
      line-height: 1.5;
    }

    .comp-how-it-works__list {
      display: flex;
      flex-direction: column;
      gap: 32px;
      margin-bottom: 48px;
    }

    .comp-how-it-works__item {
      display: flex;
      gap: 20px;
      align-items: flex-start;
    }

    .comp-how-it-works__number {
      flex-shrink: 0;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 2px solid var(--color-accent);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      color: var(--color-text-dark);
      font-size: 16px;
    }

    .comp-how-it-works__content {
      flex: 1;
    }

    .comp-how-it-works__item-title {
      font-size: 18px;
      font-weight: 700;
      color: var(--color-text-dark);
      margin-bottom: 8px;
    }

    .comp-how-it-works__item-text {
      font-size: 14px;
      color: var(--color-text-muted);
      line-height: 1.5;
    }

    .comp-how-it-works__links {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .comp-how-it-works__link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--color-text-dark);
      text-decoration: none;
      font-size: 14px;
    }

    .comp-how-it-works__link-icon {
      color: var(--color-text-dark);
      background: #e8e8e8;
      border-radius: 50%;
      width: 16px;
      height: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  </style>

  <div class="comp-how-it-works__container">
    <h2 class="comp-how-it-works__title">How Renting Online Works</h2>
    <p class="comp-how-it-works__subtitle">Through our rental partners, you can find machines from construction equipment suppliers like Bobcat, John Deere, Cat, Genie, JLG, Lull, and more in just a few clicks.</p>
    
    <div class="comp-how-it-works__list">
      <div class="comp-how-it-works__item">
        <div class="comp-how-it-works__number">1</div>
        <div class="comp-how-it-works__content">
          <h3 class="comp-how-it-works__item-title">Search Equipment</h3>
          <p class="comp-how-it-works__item-text">Find the heavy equipment and machinery you need to get the job done and sort equipment by their specs.</p>
        </div>
      </div>
      
      <div class="comp-how-it-works__item">
        <div class="comp-how-it-works__number">2</div>
        <div class="comp-how-it-works__content">
          <h3 class="comp-how-it-works__item-title">Compare Prices</h3>
          <p class="comp-how-it-works__item-text">Set your location to see prices, rental companies, and construction equipment suppliers available in the area.</p>
        </div>
      </div>
      
      <div class="comp-how-it-works__item">
        <div class="comp-how-it-works__number">3</div>
        <div class="comp-how-it-works__content">
          <h3 class="comp-how-it-works__item-title">Rent Equipment Online</h3>
          <p class="comp-how-it-works__item-text">Book your equipment rental through our secure checkout and we'll do the rest.</p>
        </div>
      </div>
    </div>

    <div class="comp-how-it-works__links">
      <a href="#" class="comp-how-it-works__link">
        See all brands available for rent
        <span class="comp-how-it-works__link-icon">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </span>
      </a>
      <a href="#" class="comp-how-it-works__link">
        See [Company Name]'s rental partners
        <span class="comp-how-it-works__link-icon">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </span>
      </a>
    </div>
  </div>
</div>
```

### Rental Companies CTA
- **Category:** Direct-Response
- **Position:** mid page
- **Conversion Function:** lead-gen
- **Tags:** cta-banner, text-center
- **Reusability:** medium

```html
<div class="comp-rental-cta">
  <style>
    .comp-rental-cta {
      --color-bg: #ffffff;
      --color-text-dark: #383733;
      --color-text-muted: #4f4e4a;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--color-bg);
      padding: 60px 20px;
      font-family: var(--font-sans);
      text-align: center;
    }

    .comp-rental-cta__container {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-rental-cta__title {
      font-size: 22px;
      font-weight: 700;
      color: var(--color-text-dark);
      margin-bottom: 16px;
    }

    .comp-rental-cta__text {
      font-size: 16px;
      color: var(--color-text-muted);
      margin-bottom: 32px;
      line-height: 1.5;
    }

    .comp-rental-cta__btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: transparent;
      border: 2px solid var(--color-text-dark);
      color: var(--color-text-dark);
      padding: 10px 24px;
      border-radius: 4px;
      font-weight: 700;
      font-size: 16px;
      text-decoration: none;
      transition: background-color 0.2s, color 0.2s;
    }

    .comp-rental-cta__btn:hover {
      background-color: var(--color-text-dark);
      color: #ffffff;
    }
  </style>

  <div class="comp-rental-cta__container">
    <h2 class="comp-rental-cta__title">[Company Name] for Equipment Rental Companies</h2>
    <p class="comp-rental-cta__text">From ERP integration to eCommerce websites to easy order management, [Company Name] is bringing first-of-their-kind solutions to heavy equipment rental companies.</p>
    <a href="#" class="comp-rental-cta__btn">
      Read more
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
      </svg>
    </a>
  </div>
</div>
```

### Testimonials
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** testimonials, cards
- **Reusability:** high

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --color-bg: #f7f7f7;
      --color-card-bg: #ffffff;
      --color-text-dark: #383733;
      --color-text-muted: #4f4e4a;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--color-bg);
      padding: 60px 20px;
      font-family: var(--font-sans);
    }

    .comp-testimonials__container {
      max-width: 1200px;
      margin: 0 auto;
      text-align: center;
    }

    .comp-testimonials__title {
      font-size: 28px;
      font-weight: 700;
      color: var(--color-text-dark);
      margin-bottom: 40px;
    }

    .comp-testimonials__grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 24px;
      text-align: left;
    }

    .comp-testimonials__card {
      background-color: var(--color-card-bg);
      border-radius: 6px;
      padding: 32px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    }

    .comp-testimonials__author {
      font-size: 16px;
      font-weight: 700;
      color: var(--color-text-dark);
      margin-bottom: 16px;
    }

    .comp-testimonials__quote {
      font-size: 14px;
      color: var(--color-text-muted);
      line-height: 1.6;
    }
  </style>

  <div class="comp-testimonials__container">
    <h2 class="comp-testimonials__title">What contractors are saying about [Company Name]</h2>
    
    <div class="comp-testimonials__grid">
      <div class="comp-testimonials__card">
        <div class="comp-testimonials__author">Silverfern Landscaping Group</div>
        <p class="comp-testimonials__quote">"[Company Name] shopped the market for me, giving us a broad choice of equipment. This is what differentiates them from a rental house. They are there to help with everything ... fixing things, insurance, all the details. [Company Name] allowed me to scale up and down without overhead challenges."</p>
      </div>
      
      <div class="comp-testimonials__card">
        <div class="comp-testimonials__author">UFC Contracting Inc</div>
        <p class="comp-testimonials__quote">"The way that the [Company Name] platform is set up - it's risk-free. They take care of the whole process and have an established team behind them. The folks at [Company Name] are a bunch of friendly, professional people that genuinely want to help you and your business succeed."</p>
      </div>
    </div>
  </div>
</div>
```

### FAQ Accordion
- **Category:** FAQ Accordion
- **Position:** lower page
- **Conversion Function:** education
- **Tags:** accordion, collapsible
- **Reusability:** high

```html
<div class="comp-faq">
  <style>
    .comp-faq {
      --color-bg: #ffffff;
      --color-item-bg: #f7f7f7;
      --color-text-dark: #383733;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--color-bg);
      padding: 60px 20px;
      font-family: var(--font-sans);
    }

    .comp-faq__container {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-faq__title {
      font-size: 28px;
      font-weight: 700;
      color: var(--color-text-dark);
      margin-bottom: 40px;
      text-align: center;
    }

    .comp-faq__list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .comp-faq__item {
      background-color: var(--color-item-bg);
      border-radius: 4px;
      padding: 20px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
    }

    .comp-faq__question {
      font-size: 16px;
      font-weight: 700;
      color: var(--color-text-dark);
      margin: 0;
    }

    .comp-faq__icon {
      color: var(--color-text-dark);
    }
  </style>

  <div class="comp-faq__container">
    <h2 class="comp-faq__title">Frequently asked questions</h2>
    
    <div class="comp-faq__list">
      <div class="comp-faq__item">
        <h3 class="comp-faq__question">Who and what is [Company Name]?</h3>
        <svg class="comp-faq__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>
      <div class="comp-faq__item">
        <h3 class="comp-faq__question">What makes renting on [Company Name] different?</h3>
        <svg class="comp-faq__icon" width="20" height="20" viewBox="0 0

---

## Page: Wide-Dark.Png

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** dark-theme, sticky-bar, tap-to-call, cart-widget
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --bg-color: #262522;
      --text-color: #ffffff;
      --text-muted: #afaeac;
      --font-sans: 'Roboto', sans-serif;
      --spacing-md: 16px;
      --spacing-lg: 24px;
      
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-sans);
      padding: 12px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
    }

    .comp-header-nav .left-section,
    .comp-header-nav .right-section {
      display: flex;
      align-items: center;
      gap: var(--spacing-lg);
    }

    .comp-header-nav .logo {
      font-size: 24px;
      font-weight: 700;
      color: #cc9900; /* Approximate logo color */
      text-decoration: none;
      letter-spacing: 1px;
      margin-right: 16px;
    }

    .comp-header-nav .nav-link {
      color: var(--text-color);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 4px;
      font-weight: 600;
    }

    .comp-header-nav .nav-link svg {
      width: 12px;
      height: 12px;
      fill: currentColor;
    }

    .comp-header-nav .contact-info {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .comp-header-nav .contact-text {
      display: flex;
      flex-direction: column;
      font-size: 12px;
    }

    .comp-header-nav .contact-text strong {
      font-size: 14px;
    }

    .comp-header-nav .contact-text span {
      color: var(--text-muted);
    }

    .comp-header-nav .btn-outline {
      background: transparent;
      border: 1px solid var(--text-color);
      color: var(--text-color);
      padding: 8px 16px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .comp-header-nav .btn-cart {
      background: var(--text-color);
      color: #000000;
      border: none;
      padding: 8px 12px;
      border-radius: 4px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }

    .comp-header-nav .cart-badge {
      background: #e8e8e8;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
    }

    @media (max-width: 992px) {
      .comp-header-nav .nav-link,
      .comp-header-nav .contact-info {
        display: none;
      }
    }
  </style>

  <div class="left-section">
    <a href="#" class="logo">[COMPANY]</a>
    <a href="#" class="nav-link">
      Equipment Rentals
      <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
    </a>
    <a href="#" class="nav-link">
      List Your Equipment
      <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
    </a>
  </div>

  <div class="right-section">
    <div class="contact-info">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
      <div class="contact-text">
        <strong>Sales: 1-800-555-0199</strong>
        <span>Support: 1-800-555-0198</span>
      </div>
    </div>
    <a href="#" class="btn-outline">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      Browse Rentals
    </a>
    <button class="btn-cart">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
      <span class="cart-badge">0</span>
    </button>
  </div>
</div>
```

### Hero Search Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen, search
- **Tags:** background-image, search-bar, location-search
- **Reusability:** medium

```html
<div class="comp-hero-search">
  <style>
    .comp-hero-search {
      --font-sans: 'Roboto', sans-serif;
      --accent-color: #9a7d32;
      --text-light: #ffffff;
      
      position: relative;
      height: 400px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      font-family: var(--font-sans);
      padding: 0 20px;
      background-color: #383733; /* Fallback */
      background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1581094288338-2314dddb7ece?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80');
      background-size: cover;
      background-position: center;
    }

    .comp-hero-search h1 {
      color: var(--text-light);
      font-size: 44px;
      font-weight: 700;
      margin: 0 0 16px 0;
      text-shadow: 0 2px 4px rgba(0,0,0,0.5);
    }

    .comp-hero-search p {
      color: var(--text-light);
      font-size: 18px;
      margin: 0 0 32px 0;
      text-shadow: 0 1px 2px rgba(0,0,0,0.5);
    }

    .comp-hero-search .search-container {
      display: flex;
      background: #ffffff;
      border-radius: 6px;
      padding: 4px;
      width: 100%;
      max-width: 800px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .comp-hero-search .input-group {
      display: flex;
      align-items: center;
      flex: 1;
      padding: 8px 16px;
      background: #ffffff;
      border-radius: 4px;
    }

    .comp-hero-search .input-group:first-child {
      border-right: 1px solid #e8e8e8;
    }

    .comp-hero-search .input-group svg {
      width: 20px;
      height: 20px;
      fill: #6c6a65;
      margin-right: 12px;
    }

    .comp-hero-search input {
      border: none;
      outline: none;
      font-size: 16px;
      width: 100%;
      color: #383733;
      font-family: var(--font-sans);
    }

    .comp-hero-search input::placeholder {
      color: #94928f;
    }

    .comp-hero-search .btn-search {
      background-color: var(--accent-color);
      border: none;
      border-radius: 4px;
      width: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      margin-left: 4px;
    }

    .comp-hero-search .btn-search svg {
      width: 20px;
      height: 20px;
      fill: #ffffff;
    }

    @media (max-width: 768px) {
      .comp-hero-search h1 {
        font-size: 32px;
      }
      .comp-hero-search .search-container {
        flex-direction: column;
        background: transparent;
        box-shadow: none;
        gap: 8px;
      }
      .comp-hero-search .input-group {
        border-right: none;
        border-radius: 6px;
      }
      .comp-hero-search .btn-search {
        width: 100%;
        padding: 12px;
        margin-left: 0;
      }
    }
  </style>

  <h1>Rent the Equipment You Need, When You Need it</h1>
  <p>Search construction equipment rental companies and book heavy equipment online.</p>
  
  <div class="search-container">
    <div class="input-group">
      <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
      <input type="text" placeholder="Set your Location" value="Set your Location">
      <svg viewBox="0 0 24 24" style="margin-right:0; margin-left:auto; width:16px; height:16px;"><path d="M7 10l5 5 5-5z"/></svg>
    </div>
    <div class="input-group">
      <svg viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg>
      <input type="text" placeholder="Dates" value="Tue, Jun 30 - Wed, Jul 1">
      <svg viewBox="0 0 24 24" style="margin-right:0; margin-left:auto; width:16px; height:16px;"><path d="M7 10l5 5 5-5z"/></svg>
    </div>
    <button class="btn-search" aria-label="Search">
      <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
    </button>
  </div>
</div>
```

### Popular Rental Equipment Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** product-grid, categories
- **Reusability:** high

```html
<div class="comp-equipment-grid">
  <style>
    .comp-equipment-grid {
      --bg-color: #ffffff;
      --card-bg: #f7f7f7;
      --text-main: #000000;
      --text-muted: #6c6a65;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--bg-color);
      padding: 60px 20px;
      font-family: var(--font-sans);
    }

    .comp-equipment-grid .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-equipment-grid h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 32px;
    }

    .comp-equipment-grid .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }

    .comp-equipment-grid .card {
      background-color: var(--card-bg);
      border-radius: 6px;
      padding: 24px 16px;
      text-align: center;
      text-decoration: none;
      color: var(--text-main);
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      transition: transform 0.2s;
    }

    .comp-equipment-grid .card:hover {
      transform: translateY(-4px);
    }

    .comp-equipment-grid .card img {
      width: 100px;
      height: 80px;
      object-fit: contain;
      margin-bottom: 16px;
    }

    .comp-equipment-grid .card span {
      font-size: 14px;
      font-weight: 700;
      line-height: 1.2;
    }

    .comp-equipment-grid .badge-new {
      position: absolute;
      top: 0;
      left: 0;
      background-color: #9a7d32;
      color: #ffffff;
      font-size: 10px;
      font-weight: 700;
      padding: 4px 8px;
      border-top-left-radius: 6px;
      border-bottom-right-radius: 6px;
      text-transform: uppercase;
    }

    .comp-equipment-grid .see-all {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-muted);
      text-decoration: none;
      font-size: 14px;
    }

    .comp-equipment-grid .see-all svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
      background: #e8e8e8;
      border-radius: 50%;
      padding: 2px;
    }
  </style>

  <div class="container">
    <h2>Popular Rental Equipment</h2>
    <div class="grid">
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Compact Track Loader" style="filter: grayscale(100%) contrast(1.2);">
        <span>Compact Track<br>Loader</span>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Excavator" style="filter: sepia(100%) hue-rotate(10deg) saturate(300%);">
        <span>Excavator</span>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Articulating Boom Lift" style="filter: sepia(100%) hue-rotate(-50deg) saturate(300%);">
        <span>Articulating<br>Boom Lift</span>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Scissor Lift" style="filter: sepia(100%) hue-rotate(-50deg) saturate(300%);">
        <span>Scissor Lift</span>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Forklift" style="filter: grayscale(100%) contrast(1.2);">
        <span>Forklift</span>
      </a>
      <a href="#" class="card">
        <div class="badge-new">New</div>
        <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Truck" style="filter: grayscale(100%) contrast(1.2);">
        <span>Truck</span>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Dozer" style="filter: sepia(100%) hue-rotate(10deg) saturate(300%);">
        <span>Dozer</span>
      </a>
    </div>
    <a href="#" class="see-all">
      See all
      <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
    </a>
  </div>
</div>
```

### Popular Rental Locations
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** local-seo, navigation
- **Tags:** location-grid, image-cards
- **Reusability:** medium

```html
<div class="comp-locations-grid">
  <style>
    .comp-locations-grid {
      --bg-color: #f7f7f7;
      --card-bg: #ffffff;
      --text-main: #000000;
      --text-muted: #6c6a65;
      --accent-color: #9a7d32;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--bg-color);
      padding: 60px 20px;
      font-family: var(--font-sans);
    }

    .comp-locations-grid .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-locations-grid h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 8px 0;
    }

    .comp-locations-grid p.subtitle {
      font-size: 16px;
      color: var(--text-muted);
      margin: 0 0 32px 0;
    }

    .comp-locations-grid .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-bottom: 24px;
    }

    .comp-locations-grid .card {
      background-color: var(--card-bg);
      border-radius: 6px;
      overflow: hidden;
      text-decoration: none;
      color: var(--text-main);
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      transition: box-shadow 0.2s;
    }

    .comp-locations-grid .card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .comp-locations-grid .card img {
      width: 100%;
      height: 120px;
      object-fit: cover;
      display: block;
    }

    .comp-locations-grid .card .card-body {
      padding: 16px;
      text-align: center;
      font-weight: 700;
      font-size: 16px;
    }

    .comp-locations-grid .show-more {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-muted);
      text-decoration: none;
      font-size: 14px;
      margin-bottom: 48px;
    }

    .comp-locations-grid .show-more svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
      background: #e8e8e8;
      border-radius: 50%;
      padding: 2px;
    }

    .comp-locations-grid .cta-section {
      text-align: center;
      border-top: 1px solid #e8e8e8;
      padding-top: 48px;
    }

    .comp-locations-grid .cta-section p {
      font-size: 14px;
      color: var(--text-muted);
      margin-bottom: 16px;
    }

    .comp-locations-grid .btn-primary {
      background-color: var(--accent-color);
      color: #ffffff;
      border: none;
      padding: 12px 24px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .comp-locations-grid .btn-primary svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    @media (max-width: 992px) {
      .comp-locations-grid .grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 576px) {
      .comp-locations-grid .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="container">
    <h2>Popular Rental Locations</h2>
    <p class="subtitle">Rent equipment from over 15,000+ rental partners across North America.</p>
    
    <div class="grid">
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1531218150217-54595bc8bbf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Dallas, TX">
        <div class="card-body">Dallas, TX</div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Miami, FL">
        <div class="card-body">Miami, FL</div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1575917649705-5b59aaa12e6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Atlanta, GA">
        <div class="card-body">Atlanta, GA</div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1517090504586-fde19ea6066f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Toronto, ON">
        <div class="card-body">Toronto, ON</div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1580659324420-c2288ff0f494?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Los Angeles, CA">
        <div class="card-body">Los Angeles, CA</div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1531218150217-54595bc8bbf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Houston, TX">
        <div class="card-body">Houston, TX</div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1575917649705-5b59aaa12e6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Orlando, FL">
        <div class="card-body">Orlando, FL</div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Charlotte, NC">
        <div class="card-body">Charlotte, NC</div>
      </a>
    </div>
    
    <a href="#" class="show-more">
      Show more locations
      <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
    </a>

    <div class="cta-section">
      <p>Don't see your city? Search for rental companies near you:</p>
      <button class="btn-primary">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        Search near you
      </button>
    </div>
  </div>
</div>
```

### Features Grid
- **Category:** Trust-First Homepage
- **Position:** mid page
- **Conversion Function:** trust-building, education
- **Tags:** value-props, feature-cards
- **Reusability:** high

```html
<div class="comp-features-grid">
  <style>
    .comp-features-grid {
      --bg-color: #ffffff;
      --card-bg: #f7f7f7;
      --text-main: #000000;
      --text-body: #4f4e4a;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--bg-color);
      padding: 60px 20px;
      font-family: var(--font-sans);
    }

    .comp-features-grid .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-features-grid h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 32px;
    }

    .comp-features-grid .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
    }

    .comp-features-grid .card {
      background-color: var(--card-bg);
      border-radius: 6px;
      padding: 32px 24px;
      text-align: center;
    }

    .comp-features-grid .card h3 {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 16px 0;
    }

    .comp-features-grid .card p {
      font-size: 14px;
      color: var(--text-body);
      line-height: 1.5;
      margin: 0;
    }

    @media (max-width: 992px) {
      .comp-features-grid .grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 576px) {
      .comp-features-grid .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="container">
    <h2>Why Contractors Choose [Company]</h2>
    <div class="grid">
      <div class="card">
        <h3>More Options</h3>
        <p>Explore equipment across North America from nationwide, regional, and local rental partners, giving you more options than ever before.</p>
      </div>
      <div class="card">
        <h3>Transparent Prices</h3>
        <p>Compare rates and availability from multiple rental companies with the touch of a button.</p>
      </div>
      <div class="card">
        <h3>Convenient & Easy</h3>
        <p>Book, track, and manage your orders anytime from any device with our online rental platform.</p>
      </div>
      <div class="card">
        <h3>We've Got Your Back</h3>
        <p>Need help with your order, or have an issue with your rental? Our knowledgeable support team is here to help you with every detail.</p>
      </div>
    </div>
  </div>
</div>
```

### How It Works
- **Category:** Education
- **Position:** mid page
- **Conversion Function:** education, process-explanation
- **Tags:** step-by-step, list
- **Reusability:** medium

```html
<div class="comp-how-it-works">
  <style>
    .comp-how-it-works {
      --bg-color: #f7f7f7;
      --text-main: #000000;
      --text-body: #4f4e4a;
      --accent-color: #9a7d32;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--bg-color);
      padding: 80px 20px;
      font-family: var(--font-sans);
    }

    .comp-how-it-works .container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
    }

    .comp-how-it-works .left-col h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }

    .comp-how-it-works .left-col p {
      font-size: 16px;
      color: var(--text-body);
      line-height: 1.6;
      margin: 0;
    }

    .comp-how-it-works .step {
      display: flex;
      gap: 20px;
      margin-bottom: 32px;
    }

    .comp-how-it-works .step-number {
      flex-shrink: 0;
      width: 32px;
      height: 32px;
      border: 2px solid var(--accent-color);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--accent-color);
      font-weight: 700;
      font-size: 16px;
    }

    .comp-how-it-works .step-content h3 {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 8px 0;
      padding-top: 6px;
    }

    .comp-how-it-works .step-content p {
      font-size: 14px;
      color: var(--text-body);
      line-height: 1.5;
      margin: 0;
    }

    .comp-how-it-works .links {
      margin-top: 48px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .comp-how-it-works .link-item {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-body);
      text-decoration: none;
      font-size: 14px;
    }

    .comp-how-it-works .link-item svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
      background: #e8e8e8;
      border-radius: 50%;
      padding: 2px;
    }

    @media (max-width: 768px) {
      .comp-how-it-works .container {
        grid-template-columns: 1fr;
        gap: 40px;
      }
    }
  </style>

  <div class="container">
    <div class="left-col">
      <h2>How Renting Online Works</h2>
      <p>Through our rental partners, you can find machines from construction equipment suppliers like Bobcat, John Deere, Cat, Genie, JLG, Lull, and more in just a few clicks.</p>
      
      <div class="links">
        <a href="#" class="link-item">
          See all brands available for rent
          <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
        </a>
        <a href="#" class="link-item">
          See [Company]'s rental partners
          <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
        </a>
      </div>
    </div>
    
    <div class="right-col">
      <div class="step">
        <div class="step-number">1</div>
        <div class="step-content">
          <h3>Search Equipment</h3>
          <p>Find the heavy equipment and machinery you need to get the job done and sort equipment by their specs.</p>
        </div>
      </div>
      <div class="step">
        <div class="step-number">2</div>
        <div class="step-content">
          <h3>Compare Prices</h3>
          <p>Set your location to see prices, rental companies, and construction equipment suppliers available in the area.</p>
        </div>
      </div>
      <div class="step">
        <div class="step-number">3</div>
        <div class="step-content">
          <h3>Rent Equipment Online</h3>
          <p>Book your equipment rental through our secure checkout and we'll do the rest.</p>
        </div>
      </div>
    </div>
  </div>
</div>
```

### CTA: For Rental Companies
- **Category:** Direct-Response
- **Position:** mid page
- **Conversion Function:** lead-gen, partner-acquisition
- **Tags:** simple-cta, outline-button
- **Reusability:** high

```html
<div class="comp-cta-rental-companies">
  <style>
    .comp-cta-rental-companies {
      --bg-color: #ffffff;
      --text-main: #000000;
      --text-body: #4f4e4a;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--bg-color);
      padding: 80px 20px;
      text-align: center;
      font-family: var(--font-sans);
    }

    .comp-cta-rental-companies .container {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-cta-rental-companies h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 16px 0;
    }

    .comp-cta-rental-companies p {
      font-size: 16px;
      color: var(--text-body);
      line-height: 1.5;
      margin: 0 0 32px 0;
    }

    .comp-cta-rental-companies .btn-outline {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: transparent;
      border: 1px solid var(--text-main);
      color: var(--text-main);
      padding: 12px 24px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: background 0.2s, color 0.2s;
    }

    .comp-cta-rental-companies .btn-outline:hover {
      background: var(--text-main);
      color: #ffffff;
    }

    .comp-cta-rental-companies .btn-outline svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
  </style>

  <div class="container">
    <h2>[Company] for Equipment Rental Companies</h2>
    <p>From ERP integration to eCommerce websites to easy order management, [Company] is bringing first-of-their-kind solutions to heavy equipment rental companies.</p>
    <a href="#" class="btn-outline">
      Read more
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    </a>
  </div>
</div>
```

### Testimonials Carousel
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof, trust-building
- **Tags:** quotes, slider
- **Reusability:** medium

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-color: #f7f7f7;
      --card-bg: #ffffff;
      --text-main: #000000;
      --text-body: #4f4e4a;
      --accent-color: #9a7d32;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--bg-color);
      padding: 80px 20px;
      font-family: var(--font-sans);
      text-align: center;
    }

    .comp-testimonials .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-testimonials h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 48px 0;
    }

    .comp-testimonials .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      margin-bottom: 48px;
      text-align: left;
    }

    .comp-testimonials .card {
      background-color: var(--card-bg);
      border-radius: 6px;
      padding: 32px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    }

    .comp-testimonials .card h3 {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 16px 0;
    }

    .comp-testimonials .card p {
      font-size: 14px;
      color: var(--text-body);
      line-height: 1.6;
      margin: 0;
    }

    .comp-testimonials .controls {
      display: flex;
      justify-content: center;
      gap: 16px;
    }

    .comp-testimonials .btn-nav {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background-color: var(--accent-color);
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: #ffffff;
    }

    .comp-testimonials .btn-nav svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    @media (max-width: 992px) {
      .comp-testimonials .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="container">
    <h2>What contractors are saying about [Company]</h2>
    
    <div class="grid">
      <div class="card">
        <h3>Silverfern Landscaping Group</h3>
        <p>"[Company] shopped the market for me, giving us a broad choice of equipment. This is what differentiates them from a rental house. They are there to help with everything ... fixing things, insurance, all the details. [Company] allowed me to scale up and down without overhead challenges."</p>
      </div>
      <div class="card">
        <h3>UFC Contracting Inc</h3>
        <p>"The way that the [Company] platform is set-up - it's risk-free. They take care of the whole process and have an established team behind them. The folks at [Company] are a bunch of friendly, professional people that genuinely want to help you and your business succeed."</p>
      </div>
      <div class="card">
        <h3>Silverfern Landscaping Group</h3>
        <p>"In my mind the goals are limitless. I just want to grow my business bigger and bigger, and partnering with [Company] is the best thing for me to do that."</p>
      </div>
    </div>

    <div class="controls">
      <button class="btn-nav" aria-label="Previous">
        <svg viewBox="0 0 24 24"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/></svg>
      </button>
      <button class="btn-nav" aria-label="Next">
        <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
      </button>
    </div>
  </div>
</div>
```

### FAQ Accordion
- **Category:** FAQ Accordion
- **Position:** mid page
- **Conversion Function:** education, objection-handling
- **Tags:** accordion, questions
- **Reusability:** high

```html
<div class="comp-faq-accordion">
  <style>
    .comp-faq-accordion {
      --bg-color: #ffffff;
      --item-bg: #f7f7f7;
      --text-main: #000000;
      --text-body: #4f4e4a;
      --font-sans: 'Roboto', sans-serif;
      
      background-color: var(--bg-color);
      padding: 80px 20px;
      font-family: var(--font-sans);
    }

    .comp-faq-accordion .container {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-faq-accordion h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-main);
      text-align: center;
      margin: 0 0 48px 0;
    }

    .comp-faq-accordion .accordion-item {
      background-color: var(--item-bg);
      margin-bottom: 8px;
      border-radius: 4px;
    }

    .comp-faq-accordion .accordion-header {
      padding: 20px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
      font-size: 16px;
      font-weight: 600;
      color: var(--text-main);
    }

    .comp-faq-accordion .accordion-header svg {
      width: 24px;
      height: 24px;
      fill: var(--text-body);
    }
  </style>

  <div class="container">
    <h2>Frequently asked questions</h2>
    
    <div class="accordion-item">
      <div class="accordion-header">
        Who and what is [Company]?
        <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 

---

## Page: Wide-Light.Png

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** dark-theme, sticky-bar, tap-to-call
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --bg-color: #262522;
      --text-color: #ffffff;
      --text-muted: #afaeac;
      --font-sans: 'Roboto', sans-serif;
      --border-color: #4f4e4a;
      
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-sans);
      padding: 0 24px;
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 14px;
    }

    .comp-header-nav .left-section {
      display: flex;
      align-items: center;
      gap: 32px;
    }

    .comp-header-nav .logo {
      font-size: 24px;
      font-weight: 700;
      color: #9a7d32; /* Accent color for logo placeholder */
      text-decoration: none;
      letter-spacing: 1px;
    }

    .comp-header-nav .nav-links {
      display: flex;
      gap: 24px;
    }

    .comp-header-nav .nav-link {
      color: var(--text-color);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 4px;
      font-weight: 600;
    }

    .comp-header-nav .nav-link svg {
      width: 12px;
      height: 12px;
      fill: currentColor;
    }

    .comp-header-nav .right-section {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    .comp-header-nav .contact-info {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .comp-header-nav .contact-info svg {
      width: 16px;
      height: 16px;
      fill: var(--text-muted);
    }

    .comp-header-nav .contact-text {
      display: flex;
      flex-direction: column;
      line-height: 1.2;
    }

    .comp-header-nav .contact-text strong {
      font-weight: 700;
    }

    .comp-header-nav .contact-text span {
      font-size: 11px;
      color: var(--text-muted);
    }

    .comp-header-nav .actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .comp-header-nav .btn-browse {
      background: transparent;
      border: 1px solid var(--text-color);
      color: var(--text-color);
      padding: 8px 16px;
      border-radius: 4px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      text-decoration: none;
    }

    .comp-header-nav .btn-browse svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }

    .comp-header-nav .btn-cart {
      background: var(--text-color);
      color: var(--bg-color);
      border: none;
      padding: 8px 12px;
      border-radius: 4px;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      text-decoration: none;
    }

    .comp-header-nav .btn-cart svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    @media (max-width: 992px) {
      .comp-header-nav .nav-links,
      .comp-header-nav .contact-info,
      .comp-header-nav .btn-browse {
        display: none;
      }
    }
  </style>

  <div class="left-section">
    <a href="#" class="logo">COMPANY</a>
    <nav class="nav-links">
      <a href="#" class="nav-link">
        Equipment Rentals
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </a>
      <a href="#" class="nav-link">
        List Your Equipment
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </a>
    </nav>
  </div>

  <div class="right-section">
    <div class="contact-info">
      <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
      <div class="contact-text">
        <strong>Sales: 1-800-555-0199</strong>
        <span>Support: 1-800-555-0198</span>
      </div>
    </div>
    <div class="actions">
      <a href="#" class="btn-browse">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        Browse Rentals
      </a>
      <a href="#" class="btn-cart">
        <svg viewBox="0 0 24 24"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
        0
      </a>
    </div>
  </div>
</div>
```

### Hero Search Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen, search
- **Tags:** hero-image, search-bar
- **Reusability:** medium

```html
<div class="comp-hero-search">
  <style>
    .comp-hero-search {
      --font-sans: 'Roboto', sans-serif;
      --accent-color: #9a7d32;
      --text-dark: #383733;
      
      position: relative;
      height: 400px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-family: var(--font-sans);
      color: #ffffff;
      text-align: center;
      background-color: #262522;
      background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1541888086425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80');
      background-size: cover;
      background-position: center;
      padding: 0 20px;
    }

    .comp-hero-search h1 {
      font-size: 44px;
      font-weight: 700;
      margin: 0 0 16px 0;
      text-shadow: 0 2px 4px rgba(0,0,0,0.5);
    }

    .comp-hero-search p {
      font-size: 18px;
      margin: 0 0 40px 0;
      text-shadow: 0 1px 2px rgba(0,0,0,0.5);
    }

    .comp-hero-search .search-bar {
      display: flex;
      background: #ffffff;
      border-radius: 4px;
      padding: 4px;
      width: 100%;
      max-width: 800px;
      box-shadow: 0 4px 14px rgba(0,0,0,0.1);
    }

    .comp-hero-search .search-input-group {
      display: flex;
      align-items: center;
      flex: 1;
      padding: 12px 16px;
      color: var(--text-dark);
      cursor: pointer;
      position: relative;
    }

    .comp-hero-search .search-input-group:first-child::after {
      content: '';
      position: absolute;
      right: 0;
      top: 20%;
      height: 60%;
      width: 1px;
      background-color: #e8e8e8;
    }

    .comp-hero-search .input-icon {
      width: 20px;
      height: 20px;
      fill: #94928f;
      margin-right: 12px;
    }

    .comp-hero-search .input-text {
      flex: 1;
      font-size: 16px;
      text-align: left;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .comp-hero-search .dropdown-icon {
      width: 16px;
      height: 16px;
      fill: #94928f;
      margin-left: 12px;
    }

    .comp-hero-search .btn-search {
      background-color: var(--accent-color);
      border: none;
      border-radius: 4px;
      width: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background-color 0.2s;
    }

    .comp-hero-search .btn-search:hover {
      background-color: #856b2a;
    }

    .comp-hero-search .btn-search svg {
      width: 24px;
      height: 24px;
      fill: #ffffff;
    }

    @media (max-width: 768px) {
      .comp-hero-search h1 {
        font-size: 32px;
      }
      .comp-hero-search .search-bar {
        flex-direction: column;
        background: transparent;
        box-shadow: none;
        gap: 8px;
      }
      .comp-hero-search .search-input-group {
        background: #ffffff;
        border-radius: 4px;
      }
      .comp-hero-search .search-input-group:first-child::after {
        display: none;
      }
      .comp-hero-search .btn-search {
        width: 100%;
        padding: 16px;
      }
    }
  </style>

  <h1>Rent the Equipment You Need, When You Need it</h1>
  <p>Search construction equipment rental companies and book heavy equipment online.</p>
  
  <div class="search-bar">
    <div class="search-input-group">
      <svg class="input-icon" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
      <span class="input-text">Set your Location</span>
      <svg class="dropdown-icon" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
    </div>
    <div class="search-input-group">
      <svg class="input-icon" viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg>
      <span class="input-text">Tue, Jun 30 – Wed, Jul 1</span>
      <svg class="dropdown-icon" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
    </div>
    <button class="btn-search" aria-label="Search">
      <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
    </button>
  </div>
</div>
```

### Popular Rental Equipment
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** equipment-categories, grid
- **Reusability:** high

```html
<div class="comp-equipment-grid">
  <style>
    .comp-equipment-grid {
      --font-sans: 'Roboto', sans-serif;
      --text-dark: #383733;
      --bg-light: #f7f7f7;
      --accent-color: #9a7d32;
      
      font-family: var(--font-sans);
      padding: 64px 24px;
      max-width: 1200px;
      margin: 0 auto;
      background-color: #ffffff;
    }

    .comp-equipment-grid h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 32px 0;
    }

    .comp-equipment-grid .grid-container {
      display: flex;
      gap: 16px;
      overflow-x: auto;
      padding-bottom: 16px;
      scrollbar-width: none; /* Firefox */
    }
    .comp-equipment-grid .grid-container::-webkit-scrollbar {
      display: none; /* Chrome/Safari */
    }

    .comp-equipment-grid .grid-item {
      flex: 0 0 auto;
      width: 150px;
      background-color: var(--bg-light);
      border-radius: 8px;
      padding: 16px;
      text-align: center;
      text-decoration: none;
      color: var(--text-dark);
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      transition: transform 0.2s;
    }

    .comp-equipment-grid .grid-item:hover {
      transform: translateY(-4px);
    }

    .comp-equipment-grid .grid-item img {
      width: 100px;
      height: 80px;
      object-fit: contain;
      margin-bottom: 12px;
    }

    .comp-equipment-grid .grid-item span {
      font-size: 14px;
      font-weight: 600;
      line-height: 1.2;
    }

    .comp-equipment-grid .badge-new {
      position: absolute;
      top: 0;
      left: 0;
      background-color: var(--accent-color);
      color: #ffffff;
      font-size: 10px;
      font-weight: 700;
      padding: 4px 8px;
      border-bottom-right-radius: 8px;
      border-top-left-radius: 8px;
      text-transform: uppercase;
    }

    .comp-equipment-grid .see-all {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-top: 24px;
      color: var(--text-dark);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
    }

    .comp-equipment-grid .see-all svg {
      width: 16px;
      height: 16px;
      fill: #94928f;
      background: #e8e8e8;
      border-radius: 50%;
      padding: 2px;
    }
  </style>

  <h2>Popular Rental Equipment</h2>
  
  <div class="grid-container">
    <a href="#" class="grid-item">
      <img src="https://images.unsplash.com/photo-1581092335397-9583eb92d232?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Compact Track Loader">
      <span>Compact Track<br>Loader</span>
    </a>
    <a href="#" class="grid-item">
      <img src="https://images.unsplash.com/photo-1578507065211-1c4e99a5fd24?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Excavator">
      <span>Excavator</span>
    </a>
    <a href="#" class="grid-item">
      <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Articulating Boom Lift">
      <span>Articulating<br>Boom Lift</span>
    </a>
    <a href="#" class="grid-item">
      <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Scissor Lift">
      <span>Scissor Lift</span>
    </a>
    <a href="#" class="grid-item">
      <img src="https://images.unsplash.com/photo-1587293852726-694b602704c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Forklift">
      <span>Forklift</span>
    </a>
    <a href="#" class="grid-item">
      <div class="badge-new">NEW</div>
      <img src="https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Truck">
      <span>Truck</span>
    </a>
    <a href="#" class="grid-item">
      <img src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Dozer">
      <span>Dozer</span>
    </a>
  </div>

  <a href="#" class="see-all">
    See all
    <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
  </a>
</div>
```

### Popular Rental Locations
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** local-seo, navigation
- **Tags:** location-grid, light-bg
- **Reusability:** high

```html
<div class="comp-locations-grid">
  <style>
    .comp-locations-grid {
      --font-sans: 'Roboto', sans-serif;
      --text-dark: #383733;
      --text-muted: #7d7c78;
      --bg-light: #f7f7f7;
      --accent-color: #9a7d32;
      
      font-family: var(--font-sans);
      padding: 64px 24px;
      background-color: var(--bg-light);
    }

    .comp-locations-grid .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-locations-grid h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 8px 0;
    }

    .comp-locations-grid p.subtitle {
      font-size: 16px;
      color: var(--text-muted);
      margin: 0 0 32px 0;
    }

    .comp-locations-grid .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-bottom: 24px;
    }

    .comp-locations-grid .location-card {
      background: #ffffff;
      border-radius: 8px;
      overflow: hidden;
      text-decoration: none;
      color: var(--text-dark);
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
      transition: transform 0.2s;
    }

    .comp-locations-grid .location-card:hover {
      transform: translateY(-4px);
    }

    .comp-locations-grid .location-card img {
      width: 100%;
      height: 120px;
      object-fit: cover;
      display: block;
    }

    .comp-locations-grid .location-card .card-title {
      padding: 16px;
      font-size: 16px;
      font-weight: 700;
      text-align: center;
    }

    .comp-locations-grid .show-more {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-dark);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 48px;
    }

    .comp-locations-grid .show-more svg {
      width: 16px;
      height: 16px;
      fill: #94928f;
      background: #e8e8e8;
      border-radius: 50%;
      padding: 2px;
    }

    .comp-locations-grid .cta-section {
      text-align: center;
      padding-top: 32px;
      border-top: 1px solid #e8e8e8;
    }

    .comp-locations-grid .cta-section p {
      font-size: 14px;
      color: var(--text-muted);
      margin: 0 0 16px 0;
    }

    .comp-locations-grid .btn-search {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background-color: var(--accent-color);
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.2s;
    }

    .comp-locations-grid .btn-search:hover {
      background-color: #856b2a;
    }

    .comp-locations-grid .btn-search svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    @media (max-width: 992px) {
      .comp-locations-grid .grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 576px) {
      .comp-locations-grid .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="container">
    <h2>Popular Rental Locations</h2>
    <p class="subtitle">Rent equipment from over 15,000+ rental partners across North America.</p>
    
    <div class="grid">
      <a href="#" class="location-card">
        <img src="https://images.unsplash.com/photo-1531218150217-54595bc8bbf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Dallas, TX">
        <div class="card-title">Dallas, TX</div>
      </a>
      <a href="#" class="location-card">
        <img src="https://images.unsplash.com/photo-1514214246283-d427a95c5d2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Miami, FL">
        <div class="card-title">Miami, FL</div>
      </a>
      <a href="#" class="location-card">
        <img src="https://images.unsplash.com/photo-1575917649705-5b59aaa12e6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Atlanta, GA">
        <div class="card-title">Atlanta, GA</div>
      </a>
      <a href="#" class="location-card">
        <img src="https://images.unsplash.com/photo-1507992781348-310259076fe0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Toronto, ON">
        <div class="card-title">Toronto, ON</div>
      </a>
      <a href="#" class="location-card">
        <img src="https://images.unsplash.com/photo-1580659328774-b27cf407dda6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Los Angeles, CA">
        <div class="card-title">Los Angeles, CA</div>
      </a>
      <a href="#" class="location-card">
        <img src="https://images.unsplash.com/photo-1531218150217-54595bc8bbf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Houston, TX">
        <div class="card-title">Houston, TX</div>
      </a>
      <a href="#" class="location-card">
        <img src="https://images.unsplash.com/photo-1514214246283-d427a95c5d2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Orlando, FL">
        <div class="card-title">Orlando, FL</div>
      </a>
      <a href="#" class="location-card">
        <img src="https://images.unsplash.com/photo-1575917649705-5b59aaa12e6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Charlotte, NC">
        <div class="card-title">Charlotte, NC</div>
      </a>
    </div>

    <a href="#" class="show-more">
      Show more locations
      <svg viewBox="0 0 24 24"><path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6-1.41-1.41z"/></svg>
    </a>

    <div class="cta-section">
      <p>Don't see your city? Search for rental companies near you:</p>
      <a href="#" class="btn-search">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        Search near you
      </a>
    </div>
  </div>
</div>
```

### Why Contractors Choose Us
- **Category:** Trust-Building
- **Position:** mid page
- **Conversion Function:** education, credibility
- **Tags:** features-grid, white-bg
- **Reusability:** high

```html
<div class="comp-features">
  <style>
    .comp-features {
      --font-sans: 'Roboto', sans-serif;
      --text-dark: #383733;
      --text-muted: #4f4e4a;
      --bg-light: #f7f7f7;
      
      font-family: var(--font-sans);
      padding: 64px 24px;
      background-color: #ffffff;
    }

    .comp-features .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-features h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 32px 0;
    }

    .comp-features .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
    }

    .comp-features .feature-card {
      background-color: var(--bg-light);
      padding: 32px 24px;
      border-radius: 8px;
      text-align: center;
    }

    .comp-features .feature-card h3 {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-features .feature-card p {
      font-size: 14px;
      color: var(--text-muted);
      line-height: 1.5;
      margin: 0;
    }

    @media (max-width: 992px) {
      .comp-features .grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 576px) {
      .comp-features .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="container">
    <h2>Why Contractors Choose COMPANY</h2>
    
    <div class="grid">
      <div class="feature-card">
        <h3>More Options</h3>
        <p>Explore equipment across North America from nationwide, regional, and local rental partners, giving you more options than ever before.</p>
      </div>
      <div class="feature-card">
        <h3>Transparent Prices</h3>
        <p>Compare rates and availability from multiple rental companies with the touch of a button.</p>
      </div>
      <div class="feature-card">
        <h3>Convenient & Easy</h3>
        <p>Book, track, and manage your orders anytime from any device with our online rental platform.</p>
      </div>
      <div class="feature-card">
        <h3>We've Got Your Back</h3>
        <p>Need help with your order, or have an issue with your rental? Our knowledgeable support team is here to help you with every detail.</p>
      </div>
    </div>
  </div>
</div>
```

### How Renting Online Works
- **Category:** Education
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** steps, light-bg
- **Reusability:** medium

```html
<div class="comp-how-it-works">
  <style>
    .comp-how-it-works {
      --font-sans: 'Roboto', sans-serif;
      --text-dark: #383733;
      --text-muted: #4f4e4a;
      --bg-light: #f7f7f7;
      --accent-color: #9a7d32;
      
      font-family: var(--font-sans);
      padding: 64px 24px;
      background-color: var(--bg-light);
    }

    .comp-how-it-works .container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 48px;
    }

    .comp-how-it-works h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-how-it-works p.intro {
      font-size: 16px;
      color: var(--text-muted);
      line-height: 1.5;
      margin: 0 0 32px 0;
      max-width: 500px;
    }

    .comp-how-it-works .steps {
      display: flex;
      flex-direction: column;
      gap: 24px;
      margin-bottom: 32px;
    }

    .comp-how-it-works .step {
      display: flex;
      gap: 16px;
    }

    .comp-how-it-works .step-number {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 1px solid var(--accent-color);
      color: var(--accent-color);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 700;
      flex-shrink: 0;
    }

    .comp-how-it-works .step-content h3 {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 8px 0;
    }

    .comp-how-it-works .step-content p {
      font-size: 14px;
      color: var(--text-muted);
      line-height: 1.5;
      margin: 0;
    }

    .comp-how-it-works .links {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .comp-how-it-works .link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-dark);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
    }

    .comp-how-it-works .link svg {
      width: 16px;
      height: 16px;
      fill: #94928f;
      background: #e8e8e8;
      border-radius: 50%;
      padding: 2px;
    }

    @media (max-width: 768px) {
      .comp-how-it-works .container {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="container">
    <div class="content-left">
      <h2>How Renting Online Works</h2>
      <p class="intro">Through our rental partners, you can find machines from construction equipment suppliers like Bobcat, John Deere, Cat, Genie, JLG, Lull, and more in just a few clicks.</p>
      
      <div class="steps">
        <div class="step">
          <div class="step-number">1</div>
          <div class="step-content">
            <h3>Search Equipment</h3>
            <p>Find the heavy equipment and machinery you need to get the job done and sort equipment by their specs.</p>
          </div>
        </div>
        <div class="step">
          <div class="step-number">2</div>
          <div class="step-content">
            <h3>Compare Prices</h3>
            <p>Set your location to see prices, rental companies, and construction equipment suppliers available in the area.</p>
          </div>
        </div>
        <div class="step">
          <div class="step-number">3</div>
          <div class="step-content">
            <h3>Rent Equipment Online</h3>
            <p>Book your equipment rental through our secure checkout and we'll do the rest.</p>
          </div>
        </div>
      </div>

      <div class="links">
        <a href="#" class="link">
          See all brands available for rent
          <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
        </a>
        <a href="#" class="link">
          See COMPANY's rental partners
          <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
        </a>
      </div>
    </div>
    <div class="content-right">
      <!-- Empty space as per design -->
    </div>
  </div>
</div>
```

### Partner CTA Section
- **Category:** Direct-Response
- **Position:** mid page
- **Conversion Function:** lead-gen
- **Tags:** white-bg, centered-text
- **Reusability:** medium

```html
<div class="comp-partner-cta">
  <style>
    .comp-partner-cta {
      --font-sans: 'Roboto', sans-serif;
      --text-dark: #383733;
      --text-muted: #4f4e4a;
      
      font-family: var(--font-sans);
      padding: 80px 24px;
      background-color: #ffffff;
      text-align: center;
    }

    .comp-partner-cta .container {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-partner-cta h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-partner-cta p {
      font-size: 16px;
      color: var(--text-muted);
      line-height: 1.5;
      margin: 0 0 32px 0;
    }

    .comp-partner-cta .btn-outline {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: transparent;
      border: 1px solid var(--text-dark);
      color: var(--text-dark);
      padding: 12px 24px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.2s;
    }

    .comp-partner-cta .btn-outline:hover {
      background-color: #f7f7f7;
    }

    .comp-partner-cta .btn-outline svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }
  </style>

  <div class="container">
    <h2>COMPANY for Equipment Rental Companies</h2>
    <p>From ERP integration to eCommerce websites to easy order management, COMPANY is bringing first-of-their-kind solutions to heavy equipment rental companies.</p>
    <a href="#" class="btn-outline">
      Read more
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    </a>
  </div>
</div>
```

### Testimonials Carousel
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** reviews, light-bg
- **Reusability:** high

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --font-sans: 'Roboto', sans-serif;
      --text-dark: #383733;
      --text-muted: #4f4e4a;
      --bg-light: #f7f7f7;
      --accent-color: #9a7d32;
      
      font-family: var(--font-sans);
      padding: 64px 24px;
      background-color: var(--bg-light);
      text-align: center;
    }

    .comp-testimonials .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-testimonials h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 48px 0;
    }

    .comp-testimonials .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      margin-bottom: 32px;
      text-align: left;
    }

    .comp-testimonials .review-card {
      background: #ffffff;
      padding: 32px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    }

    .comp-testimonials .author {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-testimonials .quote {
      font-size: 14px;
      color: var(--text-muted);
      line-height: 1.6;
      margin: 0;
    }

    .comp-testimonials .nav-arrows {
      display: flex;
      justify-content: center;
      gap: 16px;
    }

    .comp-testimonials .arrow-btn {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background-color: var(--accent-color);
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: #ffffff;
    }

    .comp-testimonials .arrow-btn svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    @media (max-width: 992px) {
      .comp-testimonials .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="container">
    <h2>What contractors are saying about COMPANY</h2>
    
    <div class="grid">
      <div class="review-card">
        <div class="author">Silverfern Landscaping Group</div>
        <p class="quote">"COMPANY shopped the market for me, giving us a broad choice of equipment. This is what differentiates them from a rental house. They are there to help with everything ... fixing things, insurance, all the details. COMPANY allowed me to scale up and down without overhead challenges."</p>
      </div>
      <div class="review-card">
        <div class="author">UFC Contracting Inc</div>
        <p class="quote">"The way that the COMPANY platform is set-up - it's risk-free. They take care of the whole process and have an established team behind them. The folks at COMPANY are a bunch of friendly, professional people that genuinely want to help you and your business succeed."</p>
      </div>
      <div class="review-card">
        <div class="author">Silverfern Landscaping Group</div>
        <p class="quote">"In my mind the goals are limitless. I just want to grow my business bigger and bigger, and partnering with COMPANY is the best thing for me to do that."</p>
      </div>
    </div>

    <div class="nav-arrows">
      <button class="arrow-btn" aria-label="Previous">
        <svg viewBox="0 0 24 24"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/></svg>
      </button>
      <button class="arrow-btn" aria-label="Next">
        <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
      </button>
    </div>
  </div>
</div>
```

### FAQ Accordion
- **Category:** FAQ Accordion
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** white-bg, accordion
- **Reusability:** high

```html
<div class="comp-faq">
  <style>
    .comp-faq {
      --font-sans: 'Roboto', sans-serif;
      --text-dark: #383733;
      --bg-light: #f7f7f7;
      
      font-family: var(--font-sans);
      padding: 64px 24px;
      background-color: #ffffff;
    }

    .comp-faq .container {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-faq h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-dark);
      text-align: center;
      margin: 0 0 48px 0;
    }

    .comp-faq .accordion {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .comp-faq .accordion-item {
      background-color: var(--bg-light);
      border-radius: 4px;
    }

    .comp-faq .accordion-header {
      padding: 16px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
      font-size: 16px;
      font-weight: 600;
      color: var(--text-dark);
    }

    .comp-faq .accordion-header svg {
      width: 20px;
      height: 20px;
      fill: #94928f;
    }
  </style>

  <div class="container">
    <h2>Frequently asked questions</h2>
    
    <div class="accordion">
      <div class="accordion-item">
        <div class="accordion-header">
          Who and what is COMPANY?
          <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
        </div>
      </div>
      <div class="accordion-item">
        <div class="accordion-header">
          What makes renting on COMPANY different?
          <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
        </div>
      </div>
      <div class="accordion-item">
        <div class="accordion-header">
          What equipment is available on COMPANY?
          <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
        </div>
      </div>
      <div class="accordion-item">
        <div class="accordion-header">
          Does COMPANY have any physical locations for me to visit?
          <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
        </div>
      </div>
      <div class="accordion-item">
        <div class="accordion-header">
          How many hours are included on my rental?
          <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
        </div>
      </div>
      <div class="accordion-item">
        <div class="accordion-header">
          How does COMPANY handle rental extensions?
          <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
        </div>
      </div>
      <div class="accordion-item">
        <div class="accordion-header">
          Does