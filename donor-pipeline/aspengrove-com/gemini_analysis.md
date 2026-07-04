# Reconstructed assets for aspengrove-com (11 pages)

## Page: Desktop-Dark.Png

### Error Message Page
- **Category:** System Error Page
- **Position:** full page
- **Conversion Function:** none (error state)
- **Tags:** error, system-message, plain-text, minimal
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-error-page">
  <style>
    .comp-error-page {
      /* Design Tokens */
      --color-bg: #ffffff;
      --color-text: #000000;
      --font-body: 'Times New Roman', Times, serif;
      --font-size-base: 16px;
      
      /* Component Styles */
      background-color: var(--color-bg);
      color: var(--color-text);
      font-family: var(--font-body);
      min-height: 100vh;
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: flex-start;
      padding-top: 18px; /* Matches the slight offset from the top edge */
      box-sizing: border-box;
    }

    .comp-error-page .error-text {
      font-size: var(--font-size-base);
      font-weight: bold;
      text-align: center;
      margin: 0;
      padding: 0 20px;
      line-height: 1.5;
    }

    @media (max-width: 768px) {
      .comp-error-page {
        padding-top: 15px;
      }
      .comp-error-page .error-text {
        font-size: 14px;
      }
    }
  </style>
  
  <p class="error-text">Error. Page cannot be displayed. Please contact your service provider for more details.</p>
</div>
```

**Design Tokens Used:**
- Colors: `--color-bg: #ffffff`, `--color-text: #000000`
- Spacing: `padding-top: 18px`
- Typography: `font-family: 'Times New Roman'`, `font-size: 16px`, `font-weight: bold`

---

## Page: Desktop-Light.Png

### Error Message
- **Category:** Error Page
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** error, simple, text-only, full-page
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-error-page">
  <style>
    .comp-error-page {
      --bg-color: #ffffff;
      --text-color: #000000;
      --font-family: 'Times New Roman', serif;
      
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-family);
      text-align: center;
      padding-top: 24px;
      min-height: 100vh;
      box-sizing: border-box;
      width: 100%;
    }
    
    .comp-error-page .error-text {
      font-size: 16px;
      font-weight: bold;
      margin: 0;
      line-height: normal;
    }
  </style>
  
  <p class="error-text">Error. Page cannot be displayed. Please contact your service provider for more details.</p>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #ffffff`, `--text-color: #000000`
- Spacing: `padding-top: 24px`
- Typography: `font-family: 'Times New Roman', serif`, `font-size: 16px`, `font-weight: bold`

---

## Page: Full-Page.Png

### Domain Parking Page
- **Category:** Landing Page
- **Position:** full page
- **Conversion Function:** navigation, direct-response
- **Tags:** dark-theme, link-list, parking-page, full-screen
- **Reusability:** low

```html
<div class="comp-domain-parking">
  <style>
    .comp-domain-parking {
      /* Design Tokens */
      --primary-bg: #10162c;
      --text-white: #ffffff;
      --text-grey: #888888;
      --card-border: #888888;
      --side-card-bg: #2a324d;
      --font-main: 'Arial', system-ui, -apple-system, sans-serif;
      
      background-color: var(--primary-bg);
      min-height: 100vh;
      font-family: var(--font-main);
      color: var(--text-white);
      display: flex;
      flex-direction: column;
      overflow-x: hidden;
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    .comp-domain-parking * {
      box-sizing: inherit;
    }
    
    /* Header Section */
    .comp-domain-parking .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      padding: 40px 60px;
      width: 100%;
    }
    
    .comp-domain-parking .logo {
      font-size: 28px;
      font-weight: bold;
      letter-spacing: 0.5px;
      color: var(--text-white);
      margin: 0;
    }
    
    .comp-domain-parking .header-right {
      text-align: right;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 8px;
    }
    
    .comp-domain-parking .partner-logo-box {
      background-color: #ffffff;
      padding: 8px 16px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    
    .comp-domain-parking .partner-logo-box svg {
      height: 24px;
      width: auto;
      display: block;
    }
    
    .comp-domain-parking .header-disclaimer {
      color: var(--text-grey);
      font-size: 12px;
      line-height: 1.5;
    }
    
    .comp-domain-parking .header-disclaimer a {
      color: var(--text-grey);
      text-decoration: underline;
    }
    
    .comp-domain-parking .header-disclaimer a:hover {
      color: var(--text-white);
    }
    
    /* Main Content Area */
    .comp-domain-parking .main-content {
      flex: 1;
      display: flex;
      justify-content: center;
      padding: 20px 0 80px;
      position: relative;
      width: 100%;
    }
    
    .comp-domain-parking .layout-container {
      display: flex;
      gap: 40px;
      width: 100%;
      max-width: 1600px;
      justify-content: center;
      position: relative;
    }
    
    /* Decorative Side Columns */
    .comp-domain-parking .side-column {
      width: 350px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    
    .comp-domain-parking .side-column-spacer {
      height: 25px; /* Aligns side cards with center cards below label */
    }
    
    .comp-domain-parking .side-column.left {
      align-items: flex-end;
      margin-left: -100px;
    }
    
    .comp-domain-parking .side-column.right {
      align-items: flex-start;
      margin-right: -100px;
    }
    
    .comp-domain-parking .side-card {
      background-color: var(--side-card-bg);
      height: 85px;
      width: 100%;
      border-radius: 42px;
    }
    
    .comp-domain-parking .side-column.left .side-card {
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
    }
    
    .comp-domain-parking .side-column.right .side-card {
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
    }
    
    /* Center Interactive Column */
    .comp-domain-parking .center-column {
      width: 650px;
      display: flex;
      flex-direction: column;
      z-index: 10;
      flex-shrink: 0;
    }
    
    .comp-domain-parking .section-label {
      color: var(--text-grey);
      font-size: 13px;
      margin-bottom: 12px;
      padding-left: 5px;
    }
    
    .comp-domain-parking .link-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    
    .comp-domain-parking .link-item {
      border: 2px solid var(--card-border);
      border-radius: 8px;
      padding: 24px 30px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
      text-decoration: none;
      transition: background-color 0.2s ease;
    }
    
    .comp-domain-parking .link-item:hover {
      background-color: rgba(255, 255, 255, 0.05);
    }
    
    .comp-domain-parking .link-title {
      color: var(--text-white);
      font-size: 22px;
      font-weight: bold;
      margin: 0;
    }
    
    .comp-domain-parking .link-icon {
      width: 24px;
      height: 24px;
      color: var(--text-white);
    }
    
    /* Responsive Adjustments */
    @media (max-width: 1200px) {
      .comp-domain-parking .side-column {
        width: 200px;
      }
      .comp-domain-parking .center-column {
        width: 550px;
      }
    }
    
    @media (max-width: 900px) {
      .comp-domain-parking .side-column {
        display: none;
      }
      .comp-domain-parking .center-column {
        width: 90%;
        max-width: 650px;
      }
      .comp-domain-parking .header {
        padding: 30px 20px;
        flex-direction: column;
        align-items: center;
        gap: 24px;
      }
      .comp-domain-parking .header-right {
        align-items: center;
        text-align: center;
      }
    }
    
    @media (max-width: 480px) {
      .comp-domain-parking .link-item {
        padding: 20px;
      }
      .comp-domain-parking .link-title {
        font-size: 18px;
      }
    }
  </style>
  
  <header class="header">
    <h1 class="logo">[domain.com]</h1>
    <div class="header-right">
      <div class="partner-logo-box">
        <svg viewBox="0 0 165 30" xmlns="http://www.w3.org/2000/svg">
          <text x="0" y="22" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#346e4a">network</text>
          <text x="85" y="22" font-family="Arial, sans-serif" font-size="22" fill="#888888">solutions&#174;</text>
        </svg>
      </div>
      <div class="header-disclaimer">
        This Page Is Under Construction ? Coming Soon!<br>
        <a href="#">Why am I seeing this 'Under Construction' page?</a>
      </div>
    </div>
  </header>
  
  <main class="main-content">
    <div class="layout-container">
      
      <!-- Left Decorative Column -->
      <div class="side-column left" aria-hidden="true">
        <div class="side-column-spacer"></div>
        <div class="side-card"></div>
        <div class="side-card"></div>
        <div class="side-card"></div>
        <div class="side-card"></div>
        <div class="side-card"></div>
      </div>
      
      <!-- Center Interactive Column -->
      <div class="center-column">
        <div class="section-label">Related Searches:</div>
        <div class="link-list">
          <a href="#" class="link-item">
            <h2 class="link-title">Couples Counselling Tips</h2>
            <svg class="link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </a>
          <a href="#" class="link-item">
            <h2 class="link-title">Child Counseling</h2>
            <svg class="link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </a>
          <a href="#" class="link-item">
            <h2 class="link-title">Family Counseling Centers</h2>
            <svg class="link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </a>
          <a href="#" class="link-item">
            <h2 class="link-title">Luxury Vacation Rentals Aspen</h2>
            <svg class="link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </a>
          <a href="#" class="link-item">
            <h2 class="link-title">Vacation Condo Rentals</h2>
            <svg class="link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </a>
        </div>
      </div>
      
      <!-- Right Decorative Column -->
      <div class="side-column right" aria-hidden="true">
        <div class="side-column-spacer"></div>
        <div class="side-card"></div>
        <div class="side-card"></div>
        <div class="side-card"></div>
        <div class="side-card"></div>
        <div class="side-card"></div>
      </div>
      
    </div>
  </main>
</div>
```

---

## Page: Home

### Header
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, credibility
- **Tags:** dark-theme, parked-domain, logo, mobile-responsive
- **Reusability:** high

```html
<div class="comp-parked-header">
  <style>
    .comp-parked-header {
      --bg: #10162c;
      --text-main: #ffffff;
      --text-muted: #888888;
      --font-sans: 'Arial', sans-serif;

      background-color: var(--bg);
      padding: 40px 50px;
      font-family: var(--font-sans);
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      box-sizing: border-box;
      width: 100%;
    }
    .comp-parked-header .domain-name {
      color: var(--text-main);
      font-size: 28px;
      font-weight: bold;
      margin: 0;
      letter-spacing: 0.5px;
    }
    .comp-parked-header .header-right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      text-align: right;
    }
    .comp-parked-header .provider-logo-container {
      background-color: #ffffff;
      padding: 10px 20px;
      margin-bottom: 12px;
      display: inline-block;
    }
    .comp-parked-header .provider-logo-container img {
      height: 24px;
      display: block;
    }
    .comp-parked-header .header-links {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .comp-parked-header .header-link {
      color: var(--text-muted);
      font-size: 11px;
      text-decoration: none;
    }
    .comp-parked-header .header-link:hover {
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      .comp-parked-header {
        flex-direction: column;
        align-items: center;
        padding: 30px 20px;
        gap: 25px;
      }
      .comp-parked-header .header-right {
        align-items: center;
        text-align: center;
      }
    }
  </style>
  <h1 class="domain-name">[your domain name]</h1>
  <div class="header-right">
    <div class="provider-logo-container">
      <img src="/images/provider-logo.png" alt="[Domain Provider Logo]" />
    </div>
    <div class="header-links">
      <a href="#" class="header-link">This Page Is Under Construction ? Coming Soon!</a>
      <a href="#" class="header-link">Why am I seeing this 'Under Construction' page?</a>
    </div>
  </div>
</div>
```

### Related Searches Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, direct-response
- **Tags:** dark-theme, link-list, responsive-grid, parked-domain
- **Reusability:** medium

```html
<div class="comp-parked-links">
  <style>
    .comp-parked-links {
      --bg: #10162c;
      --text-main: #ffffff;
      --text-muted: #888888;
      --border-color: #ffffff;
      --dummy-bg: rgba(255, 255, 255, 0.12);
      --radius: 8px;
      --font-sans: 'Arial', sans-serif;

      background-color: var(--bg);
      padding: 20px 0 80px 0;
      font-family: var(--font-sans);
      overflow: hidden;
      box-sizing: border-box;
      width: 100%;
    }
    .comp-parked-links .header-row {
      display: grid;
      grid-template-columns: 1fr minmax(300px, 600px) 1fr;
      gap: 20px;
      margin-bottom: 12px;
    }
    .comp-parked-links .related-label {
      grid-column: 2;
      color: var(--text-muted);
      font-size: 12px;
      text-align: left;
    }
    .comp-parked-links .layout-grid {
      display: grid;
      grid-template-columns: 1fr minmax(300px, 600px) 1fr;
      gap: 20px;
      align-items: start;
    }
    .comp-parked-links .col-center {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .comp-parked-links .col-side {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .comp-parked-links .link-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 24px;
      border: 1px solid var(--border-color);
      border-radius: var(--radius);
      text-decoration: none;
      color: var(--text-main);
      font-size: 18px;
      font-weight: bold;
      background-color: var(--bg);
      transition: background-color 0.2s ease;
    }
    .comp-parked-links .link-card:hover {
      background-color: rgba(255, 255, 255, 0.05);
    }
    .comp-parked-links .link-card svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-parked-links .dummy-card {
      height: 66px;
      background-color: var(--dummy-bg);
    }
    .comp-parked-links .col-side.left .dummy-card {
      border-radius: 0 30px 30px 0;
      margin-left: -20px;
    }
    .comp-parked-links .col-side.right .dummy-card {
      border-radius: 30px 0 0 30px;
      margin-right: -20px;
    }

    @media (max-width: 1024px) {
      .comp-parked-links .layout-grid, 
      .comp-parked-links .header-row {
        grid-template-columns: 1fr;
        padding: 0 20px;
      }
      .comp-parked-links .related-label {
        grid-column: 1;
      }
      .comp-parked-links .col-side {
        display: none;
      }
    }
    @media (max-width: 768px) {
      .comp-parked-links .link-card {
        font-size: 16px;
        padding: 16px 20px;
      }
      .comp-parked-links .dummy-card {
        height: 58px;
      }
    }
  </style>
  <div class="header-row">
    <div class="related-label">Related Searches:</div>
  </div>
  <div class="layout-grid">
    <div class="col-side left">
      <div class="dummy-card"></div>
      <div class="dummy-card"></div>
      <div class="dummy-card"></div>
      <div class="dummy-card"></div>
      <div class="dummy-card"></div>
    </div>
    <div class="col-center">
      <a href="#" class="link-card">
        <span>Vacation Rentals by Cabin</span>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/></svg>
      </a>
      <a href="#" class="link-card">
        <span>Real Estate Ads</span>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/></svg>
      </a>
      <a href="#" class="link-card">
        <span>Vacation Condo Rentals</span>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/></svg>
      </a>
      <a href="#" class="link-card">
        <span>Real Estate Listings</span>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/></svg>
      </a>
      <a href="#" class="link-card">
        <span>Online Property Listing</span>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/></svg>
      </a>
    </div>
    <div class="col-side right">
      <div class="dummy-card"></div>
      <div class="dummy-card"></div>
      <div class="dummy-card"></div>
      <div class="dummy-card"></div>
      <div class="dummy-card"></div>
    </div>
  </div>
</div>
```

### Legal Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, legal
- **Tags:** dark-theme, legal-links, mobile-responsive
- **Reusability:** high

```html
<div class="comp-parked-footer">
  <style>
    .comp-parked-footer {
      --bg: #10162c;
      --text-muted: #888888;
      --font-sans: 'Arial', sans-serif;

      background-color: var(--bg);
      padding: 40px 20px 80px 20px;
      font-family: var(--font-sans);
      text-align: center;
      box-sizing: border-box;
      width: 100%;
    }
    .comp-parked-footer .footer-links {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 10px 15px;
    }
    .comp-parked-footer .footer-link {
      color: var(--text-muted);
      font-size: 11px;
      text-decoration: none;
    }
    .comp-parked-footer .footer-link:hover {
      text-decoration: underline;
    }
    .comp-parked-footer .separator {
      color: var(--text-muted);
      font-size: 11px;
    }

    @media (max-width: 768px) {
      .comp-parked-footer .footer-links {
        flex-direction: column;
        gap: 15px;
      }
      .comp-parked-footer .separator {
        display: none;
      }
    }
  </style>
  <div class="footer-links">
    <a href="#" class="footer-link">Trademark Free Notice</a>
    <span class="separator">|</span>
    <a href="#" class="footer-link">Review our Privacy Policy</a>
    <span class="separator">|</span>
    <a href="#" class="footer-link">Service Agreement</a>
    <span class="separator">|</span>
    <a href="#" class="footer-link">Legal Notice</a>
    <span class="

---

## Page: Mobile-Dark.Png

### Error Message
- **Category:** Error Page
- **Position:** full page
- **Conversion Function:** feedback
- **Tags:** error, text-only, centered, mobile-responsive
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-error-page">
  <style>
    .comp-error-page {
      /* Design Tokens */
      --color-bg: #ffffff;
      --color-text: #000000;
      --font-serif: 'Times New Roman', Times, serif;
      
      /* Component Styles */
      background-color: var(--color-bg);
      color: var(--color-text);
      font-family: var(--font-serif);
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: flex-start;
      padding: 24px 16px;
      box-sizing: border-box;
      width: 100%;
    }

    .comp-error-page .error-message {
      text-align: center;
      font-size: 20px;
      font-weight: 700;
      line-height: 1.3;
      margin: 0;
      max-width: 340px; /* Forces the specific text wrapping seen in the mobile screenshot */
    }
  </style>
  
  <div class="error-message">
    Error. Page cannot be displayed. Please contact your service provider for more details.
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--color-bg: #ffffff`, `--color-text: #000000`
- Typography: `font-family: 'Times New Roman'`, `font-size: 20px`, `font-weight: 700`
- Spacing: `padding: 24px 16px`

---

## Page: Mobile-Light.Png

### Error Message
- **Category:** System Page
- **Position:** full page
- **Conversion Function:** none
- **Tags:** error-page, system-message, mobile-responsive
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-error-page">
  <style>
    .comp-error-page {
      /* Design Tokens */
      --bg-color: #ffffff;
      --text-color: #000000;
      --font-family: 'Times New Roman', Times, serif;
      
      /* Container Styles */
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-family);
      min-height: 100vh;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding-top: 15px;
      box-sizing: border-box;
      text-align: center;
    }

    .comp-error-page .error-text {
      font-size: 19px;
      font-weight: 700;
      line-height: 1.25;
      margin: 0;
      padding: 0 15px;
      max-width: 375px; /* Constrain to mobile width to match text wrapping */
    }

    @media (min-width: 768px) {
      .comp-error-page .error-text {
        max-width: 100%;
      }
    }
  </style>
  
  <p class="error-text">
    Error. Page cannot be displayed. Please<br>
    contact your service provider for more<br>
    details.
  </p>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #ffffff`, `--text-color: #000000`
- Spacing: `padding-top: 15px`, `padding: 0 15px`
- Typography: `font-family: 'Times New Roman'`, `font-size: 19px`, `font-weight: 700`, `line-height: 1.25`

---

## Page: Other

### Header
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, credibility
- **Tags:** parked-domain, logo, responsive
- **Reusability:** low

```html
<div class="comp-parked-header">
  <style>
    .comp-parked-header {
      --bg-color: #10162c;
      --text-color: #ffffff;
      --text-muted: #888888;
      --brand-green: #346e4a;
      --font-family: system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 30px 40px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      font-family: var(--font-family);
    }
    
    .comp-parked-header__domain {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-color);
      margin: 0;
      letter-spacing: -0.5px;
    }
    
    .comp-parked-header__banner {
      text-align: right;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
    }
    
    .comp-parked-header__logo-container {
      background-color: #ffffff;
      padding: 8px 20px;
      margin-bottom: 12px;
      display: inline-block;
    }
    
    .comp-parked-header__text {
      color: var(--text-muted);
      font-size: 13px;
      margin: 0 0 4px 0;
    }
    
    .comp-parked-header__link {
      color: var(--text-muted);
      font-size: 13px;
      text-decoration: underline;
    }
    
    .comp-parked-header__link:hover {
      color: #ffffff;
    }

    @media (max-width: 768px) {
      .comp-parked-header {
        flex-direction: column;
        align-items: center;
        padding: 30px 20px;
        text-align: center;
      }
      
      .comp-parked-header__banner {
        align-items: center;
        margin-top: 25px;
      }
    }
  </style>
  
  <div class="comp-parked-header__domain">
    [domainname].com
  </div>
  
  <div class="comp-parked-header__banner">
    <div class="comp-parked-header__logo-container">
      <svg width="140" height="30" viewBox="0 0 140 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="5" y="22" fill="#346e4a" font-family="system-ui, sans-serif" font-size="18" font-weight="600" letter-spacing="-0.5">network</text>
        <text x="75" y="22" fill="#888888" font-family="system-ui, sans-serif" font-size="18" font-weight="400" letter-spacing="-0.5">solutions</text>
        <circle cx="135" cy="10" r="3" fill="#888888" />
      </svg>
    </div>
    <p class="comp-parked-header__text">This Page Is Under Construction ? Coming Soon!</p>
    <a href="#" class="comp-parked-header__link">Why am I seeing this 'Under Construction' page?</a>
  </div>
</div>
```

### Related Searches Grid
- **Category:** Link List
- **Position:** mid page
- **Conversion Function:** navigation, direct-response
- **Tags:** link-grid, responsive, parked-domain-style
- **Reusability:** medium

```html
<div class="comp-related-searches">
  <style>
    .comp-related-searches {
      --bg-color: #10162c;
      --card-bg: #10162c;
      --card-border: #ffffff;
      --card-bg-faded: rgba(255, 255, 255, 0.15);
      --text-color: #ffffff;
      --text-muted: #888888;
      --font-family: system-ui, -apple-system, sans-serif;
      --radius: 8px;
      
      background-color: var(--bg-color);
      padding: 20px 40px 60px;
      font-family: var(--font-family);
      display: flex;
      flex-direction: column;
      align-items: center;
      overflow: hidden;
    }
    
    .comp-related-searches__container {
      width: 100%;
      max-width: 1200px;
      position: relative;
    }

    .comp-related-searches__label {
      color: var(--text-muted);
      font-size: 13px;
      margin-bottom: 15px;
      text-align: left;
      width: 100%;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
    }

    .comp-related-searches__grid {
      display: grid;
      grid-template-columns: 1fr minmax(300px, 600px) 1fr;
      gap: 30px;
      align-items: start;
    }

    .comp-related-searches__col {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .comp-related-searches__card {
      background-color: var(--card-bg);
      border: 2px solid var(--card-border);
      border-radius: var(--radius);
      padding: 22px 25px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      text-decoration: none;
      color: var(--text-color);
      font-size: 18px;
      font-weight: 600;
      transition: background-color 0.2s ease;
      min-height: 76px;
      box-sizing: border-box;
    }

    .comp-related-searches__card:hover {
      background-color: rgba(255, 255, 255, 0.05);
    }

    .comp-related-searches__card--faded {
      border-color: transparent;
      background-color: var(--card-bg-faded);
      pointer-events: none;
    }

    .comp-related-searches__icon {
      width: 24px;
      height: 24px;
      fill: none;
      stroke: currentColor;
      stroke-width: 3;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    @media (max-width: 1024px) {
      .comp-related-searches__grid {
        grid-template-columns: 1fr;
      }
      .comp-related-searches__col--side {
        display: none;
      }
      .comp-related-searches__label {
        max-width: 100%;
      }
      .comp-related-searches {
        padding: 20px 20px 40px;
      }
    }
  </style>
  
  <div class="comp-related-searches__container">
    <div class="comp-related-searches__label">Related Searches:</div>
    
    <div class="comp-related-searches__grid">
      <!-- Left decorative column -->
      <div class="comp-related-searches__col comp-related-searches__col--side">
        <div class="comp-related-searches__card comp-related-searches__card--faded"></div>
        <div class="comp-related-searches__card comp-related-searches__card--faded"></div>
        <div class="comp-related-searches__card comp-related-searches__card--faded"></div>
        <div class="comp-related-searches__card comp-related-searches__card--faded"></div>
        <div class="comp-related-searches__card comp-related-searches__card--faded"></div>
      </div>

      <!-- Main active column -->
      <div class="comp-related-searches__col">
        <a href="#" class="comp-related-searches__card">
          <span>[Service] Rentals by [Type]</span>
          <svg class="comp-related-searches__icon" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </a>
        <a href="#" class="comp-related-searches__card">
          <span>[Industry] Ads</span>
          <svg class="comp-related-searches__icon" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </a>
        <a href="#" class="comp-related-searches__card">
          <span>[Service] Condo Rentals</span>
          <svg class="comp-related-searches__icon" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </a>
        <a href="#" class="comp-related-searches__card">
          <span>[Industry] Listings</span>
          <svg class="comp-related-searches__icon" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </a>
        <a href="#" class="comp-related-searches__card">
          <span>Online [Asset] Listing</span>
          <svg class="comp-related-searches__icon" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </a>
      </div>

      <!-- Right decorative column -->
      <div class="comp-related-searches__col comp-related-searches__col--side">
        <div class="comp-related-searches__card comp-related-searches__card--faded"></div>
        <div class="comp-related-searches__card comp-related-searches__card--faded"></div>
        <div class="comp-related-searches__card comp-related-searches__card--faded"></div>
        <div class="comp-related-searches__card comp-related-searches__card--faded"></div>
        <div class="comp-related-searches__card comp-related-searches__card--faded"></div>
      </div>
    </div>
  </div>
</div>
```

### Footer Links
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, legal
- **Tags:** simple-footer, legal-links
- **Reusability:** high

```html
<div class="comp-parked-footer">
  <style>
    .comp-parked-footer {
      --bg-color: #10162c;
      --text-muted: #6b7280; /* Slightly darker gray for footer */
      --font-family: system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 40px 20px;
      text-align: center;
      font-family: var(--font-family);
    }
    
    .comp-parked-footer__links {
      display: flex;
      justify-content: center;
      align-items: center;
      flex-wrap: wrap;
      margin-bottom: 20px;
    }
    
    .comp-parked-footer__link {
      color: var(--text-muted);
      text-decoration: none;
      font-size: 13px;
      padding: 0 12px;
      border-right: 1px solid var(--text-muted);
      line-height: 1;
    }
    
    .comp-parked-footer__link:last-child {
      border-right: none;
    }
    
    .comp-parked-footer__link:hover {
      text-decoration: underline;
      color: #9ca3af;
    }

    .comp-parked-footer__privacy {
      color: var(--text-muted);
      font-size: 13px;
      text-decoration: none;
      display: block;
      margin-top: 15px;
    }
    
    .comp-parked-footer__privacy:hover {
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      .comp-parked-footer__links {
        flex-direction: column;
        gap: 15px;
      }
      
      .comp-parked-footer__link {
        border-right: none;
        padding: 0;
      }
    }
  </style>
  
  <div class="comp-parked-footer__links">
    <a href="#" class="comp-parked-footer__link">Trademark Free Notice</a>
    <a href="#" class="comp-parked-footer__link">Review our Privacy Policy</a>
    <a href="#" class="comp-parked-footer__link">Service Agreement</a>
    <a href="#" class="comp-parked-footer__link">Legal Notice</a>
  </div>
  
  <a href="#" class="comp-parked-footer__privacy">Privacy Policy</a>
</div>
```

---

## Page: Tablet-Dark.Png

### Error Message Page
- **Category:** Error Page
- **Position:** full page
- **Conversion Function:** navigation
- **Tags:** error, static, simple, full-page
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-error-page">
  <style>
    .comp-error-page {
      /* Design Tokens */
      --color-bg: #ffffff;
      --color-text: #000000;
      --font-body: 'Times New Roman', Times, serif;
      
      /* Component Styles */
      background-color: var(--color-bg);
      color: var(--color-text);
      font-family: var(--font-body);
      min-height: 100vh;
      width: 100%;
      padding: 8px; /* Approximating standard browser default margin */
      box-sizing: border-box;
      display: block;
    }

    .comp-error-page .error-message {
      font-size: 16px;
      font-weight: bold;
      margin: 0;
      line-height: normal;
    }
  </style>
  
  <p class="error-message">Error. Page cannot be displayed. Please contact your service provider for more details.</p>
</div>
```

**Design Tokens Used:**
- Colors: `--color-bg: #ffffff`, `--color-text: #000000`
- Spacing: `padding: 8px`
- Typography: `font-family: 'Times New Roman'`, `font-size: 16px`, `font-weight: bold`

---

## Page: Tablet-Light.Png

### Error Message
- **Category:** Error Page
- **Position:** above fold
- **Conversion Function:** system-status
- **Tags:** error-page, system-message, plain-text
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-error-message">
  <style>
    .comp-error-message {
      /* Design Tokens */
      --color-bg: #ffffff;
      --color-text: #000000;
      --font-body: 'Times New Roman', Times, serif;
      --font-size-base: 16px;
      
      /* Component Styles */
      background-color: var(--color-bg);
      color: var(--color-text);
      font-family: var(--font-body);
      min-height: 100vh;
      width: 100%;
      box-sizing: border-box;
      padding: 16px 20px; /* Matches the slight offset in the screenshot */
    }

    .comp-error-message .error-text {
      margin: 0;
      font-size: var(--font-size-base);
      font-weight: 700; /* Bold text as seen in screenshot */
      line-height: 1.2;
    }
  </style>
  
  <p class="error-text">Error. Page cannot be displayed. Please contact your service provider for more details.</p>
</div>
```

**Design Tokens Used:**
- Colors: `--color-bg: #ffffff`, `--color-text: #000000`
- Typography: `--font-body: 'Times New Roman'`, `--font-size-base: 16px`, `font-weight: 700`
- Spacing: `padding: 16px 20px`

---

## Page: Wide-Dark.Png

### Server Error Message
- **Category:** Error Page
- **Position:** full page
- **Conversion Function:** informational
- **Tags:** error, server-error, blank-page
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-server-error-page">
  <style>
    .comp-server-error-page {
      --bg-color: #ffffff;
      --text-color: #000000;
      --font-family: 'Times New Roman', Times, serif;
      
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-family);
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: flex-start;
      padding-top: 15px; /* Matches the slight offset from the top edge */
      margin: 0;
      box-sizing: border-box;
    }

    .comp-server-error-page .error-text {
      font-size: 16px;
      font-weight: bold;
      text-align: center;
      margin: 0;
      padding: 0 20px;
    }
  </style>
  
  <p class="error-text">Error. Page cannot be displayed. Please contact your service provider for more details.</p>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #ffffff`, `--text-color: #000000`
- Spacing: `padding-top: 15px`
- Typography: `font-family: 'Times New Roman'`, `font-weight: bold`, `font-size: 16px`

---

## Page: Wide-Light.Png

### Error Page Message
- **Category:** Error Page
- **Position:** above fold
- **Conversion Function:** error-handling
- **Tags:** error, fallback, text-only, minimal
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-error-page">
  <style>
    .comp-error-page {
      --bg-color: #ffffff;
      --text-color: #000000;
      --font-family: 'Times New Roman', Times, serif;
      
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-family);
      min-height: 100vh;
      display: flex;
      justify-content: center;
      padding-top: 12px; /* Matches the slight offset from the top edge */
      box-sizing: border-box;
    }
    
    .comp-error-page .error-text {
      font-size: 16px;
      font-weight: 700; /* Bold text as seen in the screenshot */
      text-align: center;
      margin: 0;
      padding: 0 20px; /* Prevent touching edges on very small screens */
    }
  </style>
  
  <p class="error-text">
    Error. Page cannot be displayed. Please contact your service provider for more details.
  </p>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #ffffff`, `--text-color: #000000`
- Spacing: `padding-top: 12px`
- Typography: `font-family: 'Times New Roman'`, `font-size: 16px`, `font-weight: 700`