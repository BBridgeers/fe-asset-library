# Reconstructed assets for garagedoornation-com (15 pages)

## Page: Button-Default-0.Png

### Reveal Button
- **Category:** Direct Response
- **Position:** mid page
- **Conversion Function:** direct-response, interaction
- **Tags:** button, text-button, reveal-action, micro-interaction
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-reveal-button">
  <style>
    .comp-reveal-button {
      /* Design Tokens */
      --color-primary: #0051c3;
      --color-hover: rgb(220, 112, 24);
      --color-focus: rgb(238, 115, 10);
      --color-focus-outline: rgb(16, 16, 16);
      
      --font-family: 'Arial', sans-serif;
      --font-size: 13px;
      --font-weight: 400;
      
      --transition-duration: 0.15s;
      --transition-easing: cubic-bezier(0, 0, 0.2, 1);
      
      display: inline-block;
    }

    .comp-reveal-button .reveal-btn {
      background: rgba(0, 0, 0, 0);
      color: var(--color-primary);
      padding: 0px;
      border: 0px none var(--color-primary);
      border-radius: 0px;
      
      font-family: var(--font-family);
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      
      cursor: pointer;
      text-decoration: none;
      
      /* Transitions based on design language */
      transition: color var(--transition-duration) var(--transition-easing),
                  border-color var(--transition-duration) var(--transition-easing),
                  outline var(--transition-duration) var(--transition-easing);
    }

    .comp-reveal-button .reveal-btn:hover {
      color: var(--color-hover);
      border-color: var(--color-hover);
      outline: none;
    }

    .comp-reveal-button .reveal-btn:focus {
      color: var(--color-focus);
      border-color: var(--color-focus);
      outline: 1px auto var(--color-focus-outline);
      outline-offset: 2px;
    }
  </style>
  
  <button class="reveal-btn" type="button">Click to reveal</button>
</div>
```

**Design Tokens Used:**
- Colors: `--primary: #0051c3`, hover state `rgb(220, 112, 24)`, focus state `rgb(238, 115, 10)`
- Spacing: `padding: 0px`
- Typography: `font-family: 'Arial', sans-serif`, `font-size: 13px`, `font-weight: 400`
- Animation: `transition: 0.15s cubic-bezier(0, 0, 0.2, 1)`

---

## Page: Button-Solid-0.Png

### Button Solid
- **Category:** Button
- **Position:** any
- **Conversion Function:** direct-response
- **Tags:** button, solid, primary-action, interactive
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-solid">
  <style>
    .comp-button-solid {
      /* Design Tokens */
      --color-primary: #0051c3;
      --color-accent: #0045a6;
      --color-white: #ffffff;
      --radius-sm: 4px;
      --font-size-13: 13px;
      
      /* Interaction State Colors */
      --hover-bg: rgb(50, 94, 154);
      --hover-text: rgb(205, 221, 243);
      --hover-ring: rgb(205, 221, 243);
      --focus-bg: rgb(0, 54, 129);
      --focus-text: #ffffff;
      --focus-ring: rgb(16, 16, 16);
      
      /* Container styles for isolated presentation */
      display: inline-block;
      padding: 16px;
    }

    .comp-button-solid .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--color-white);
      color: var(--color-primary);
      padding: 8px 16px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--color-accent);
      font-size: var(--font-size-13);
      font-weight: 400;
      font-family: 'Arial', sans-serif;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.15s cubic-bezier(0, 0, 0.2, 1);
      line-height: normal;
      box-sizing: border-box;
      -webkit-appearance: none;
      appearance: none;
    }

    .comp-button-solid .btn:hover {
      background-color: var(--hover-bg);
      color: var(--hover-text);
      box-shadow: 0 0 0 3px var(--hover-ring);
      border-color: var(--hover-bg);
    }

    .comp-button-solid .btn:focus {
      background-color: var(--focus-bg);
      color: var(--focus-text);
      outline: 1px auto var(--focus-ring);
      outline-offset: 2px;
    }
    
    .comp-button-solid .btn:active {
      transform: translateY(1px);
    }
  </style>
  
  <button class="btn" type="button">Yes</button>
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary: #0051c3`, `--color-accent: #0045a6`, `--color-white: #ffffff`
- Spacing: `padding: 8px 16px`
- Typography: `font-size: 13px`, `font-weight: 400`, `font-family: 'Arial', sans-serif`
- Border Radius: `--radius-sm: 4px`

---

## Page: Button-Solid-1.Png

### Button Outline (No)
- **Category:** Direct-Response
- **Position:** mid page
- **Conversion Function:** direct-response, navigation
- **Tags:** button, outline-button, interactive, micro-copy
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-outline-no">
  <style>
    .comp-button-outline-no {
      /* Design Tokens */
      --color-primary: #0051c3;
      --color-accent: #0045a6;
      --color-neutral-200: #ffffff;
      
      --font-family: 'Arial', sans-serif;
      --font-size: 13px;
      --font-weight: 400;
      
      --padding-y: 8px;
      --padding-x: 16px;
      --border-radius: 4px;
      
      /* Interaction Colors */
      --hover-bg: rgb(50, 94, 154);
      --hover-text: rgb(205, 221, 243);
      --focus-bg: rgb(0, 54, 129);
      --focus-text: rgb(255, 255, 255);
      --focus-outline: rgb(16, 16, 16);
      
      display: inline-block;
    }

    .comp-button-outline-no .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--color-neutral-200);
      color: var(--color-primary);
      border: 1px solid var(--color-accent);
      border-radius: var(--border-radius);
      padding: var(--padding-y) var(--padding-x);
      font-family: var(--font-family);
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      cursor: pointer;
      text-decoration: none;
      transition: background-color 0.2s, border-color 0.2s, color 0.2s;
      line-height: normal;
    }

    .comp-button-outline-no .btn:hover {
      background-color: var(--hover-bg);
      color: var(--hover-text);
      border-color: var(--hover-bg);
    }

    .comp-button-outline-no .btn:focus {
      background-color: var(--focus-bg);
      color: var(--focus-text);
      border-color: var(--focus-bg);
      outline: 1px auto var(--focus-outline);
      outline-offset: 2px;
    }
  </style>
  
  <button class="btn" type="button">No</button>
</div>
```

**Design Tokens Used:**
- Colors: `--primary: #0051c3`, `--accent: #0045a6`, `--bg: #ffffff`
- Spacing: `padding: 8px 16px`
- Typography: `font-size: 13px`, `font-weight: 400`, `font-family: Arial`
- Border: `border-radius: 4px`, `border: 1px solid #0045a6`

---

## Page: Button.Png

### Button Component
- **Category:** Direct-Response
- **Position:** mid page
- **Conversion Function:** direct-response
- **Tags:** button, interactive, primary-action
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-yes">
  <style>
    .comp-button-yes {
      /* Design Tokens */
      --color-primary: #0051c3;
      --color-accent: #0045a6;
      --color-white: #ffffff;
      
      /* Interaction State Colors */
      --color-hover-bg: rgb(50, 94, 154);
      --color-hover-text: rgb(205, 221, 243);
      --color-focus-bg: rgb(0, 54, 129);
      --color-focus-text: #ffffff;
      --color-focus-outline: rgb(16, 16, 16);
      
      /* Typography & Spacing */
      --font-size-13: 13px;
      --radius-sm: 4px;
      --spacing-y: 8px;
      --spacing-x: 16px;
      
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .comp-button-yes .btn-primary {
      background-color: var(--color-white);
      color: var(--color-primary);
      padding: var(--spacing-y) var(--spacing-x);
      border-radius: var(--radius-sm);
      border: 1px solid var(--color-accent);
      font-size: var(--font-size-13);
      font-weight: 400;
      font-family: 'Arial', system-ui, -apple-system, sans-serif;
      cursor: pointer;
      transition: background-color 0.2s, border-color 0.2s, color 0.2s;
      outline: none;
      line-height: normal;
      text-align: center;
      text-decoration: none;
      box-sizing: border-box;
    }

    .comp-button-yes .btn-primary:hover {
      color: var(--color-hover-text);
      background-color: var(--color-hover-bg);
    }

    .comp-button-yes .btn-primary:focus {
      color: var(--color-focus-text);
      background-color: var(--color-focus-bg);
      outline: 1px auto var(--color-focus-outline);
    }
  </style>
  
  <button class="btn-primary" type="button">Yes</button>
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary: #0051c3`, `--color-accent: #0045a6`, `--color-white: #ffffff`
- Spacing: `padding: 8px 16px`
- Typography: `font-size: 13px`, `font-weight: 400`, `font-family: 'Arial'`
- Borders: `border-radius: 4px`, `border: 1px solid #0045a6`

---

## Page: Desktop-Dark.Png

### Cloudflare Error Page
- **Category:** Error Page
- **Position:** full page
- **Conversion Function:** education, navigation
- **Tags:** error-1001, dns-error, cloudflare-template, standalone-page
- **Reusability:** low

```html
<div class="comp-cloudflare-error-page">
  <style>
    .comp-cloudflare-error-page {
      --primary: #0051c3;
      --primary-hover-bg: rgb(50, 94, 154);
      --primary-hover-text: rgb(205, 221, 243);
      --accent: #0045a6;
      --text-main: #404040;
      --text-muted: #999999;
      --link-hover: rgb(233, 138, 42);
      --border-light: #ebebeb;
      
      font-family: 'Arial', sans-serif;
      color: var(--text-main);
      max-width: 960px;
      margin: 0 auto;
      padding: 60px 20px;
      box-sizing: border-box;
      line-height: 1.5;
    }

    .comp-cloudflare-error-page * {
      box-sizing: border-box;
    }

    .comp-cloudflare-error-page .error-header {
      margin-bottom: 60px;
    }

    .comp-cloudflare-error-page .error-title-row {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 15px;
      margin-bottom: 5px;
    }

    .comp-cloudflare-error-page .error-title-row h1 {
      font-size: 60px;
      font-weight: 300;
      margin: 0;
      line-height: 1.1;
      color: var(--text-main);
    }

    .comp-cloudflare-error-page .error-meta {
      font-family: 'monaco', monospace;
      font-size: 13px;
      color: var(--text-main);
    }

    .comp-cloudflare-error-page .error-header .subtitle {
      font-size: 30px;
      font-weight: 300;
      color: var(--text-muted);
      margin: 0;
    }

    .comp-cloudflare-error-page .error-content {
      max-width: 650px;
    }

    .comp-cloudflare-error-page .error-content h2 {
      font-size: 30px;
      font-weight: 300;
      margin: 0 0 20px 0;
      color: var(--text-main);
    }

    .comp-cloudflare-error-page .error-content p {
      font-size: 15px;
      margin: 0 0 15px 0;
    }

    .comp-cloudflare-error-page .error-content ul {
      margin: 0 0 20px 0;
      padding-left: 20px;
    }

    .comp-cloudflare-error-page .error-content li {
      font-size: 15px;
      margin-bottom: 10px;
    }

    .comp-cloudflare-error-page .error-content a {
      color: var(--primary);
      text-decoration: none;
      transition: color 0.15s;
    }

    .comp-cloudflare-error-page .error-content a:hover {
      color: var(--link-hover);
    }

    .comp-cloudflare-error-page .long-link {
      word-break: break-word;
    }

    .comp-cloudflare-error-page .error-feedback {
      margin-top: 80px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
    }

    .comp-cloudflare-error-page .error-feedback span {
      font-size: 15px;
      color: var(--text-main);
    }

    .comp-cloudflare-error-page .error-feedback button {
      background-color: #ffffff;
      color: var(--primary);
      border: 1px solid var(--accent);
      border-radius: 4px;
      padding: 8px 16px;
      font-size: 13px;
      cursor: pointer;
      transition: background-color 0.2s, color 0.2s;
    }

    .comp-cloudflare-error-page .error-feedback button:hover {
      background-color: var(--primary-hover-bg);
      color: var(--primary-hover-text);
    }

    .comp-cloudflare-error-page .error-footer {
      margin-top: 60px;
      padding-top: 20px;
      border-top: 1px solid var(--border-light);
      text-align: center;
      font-size: 13px;
      color: var(--text-main);
    }

    .comp-cloudflare-error-page .error-footer a {
      color: var(--primary);
      text-decoration: none;
      transition: color 0.15s;
    }

    .comp-cloudflare-error-page .error-footer a:hover {
      color: var(--link-hover);
    }

    .comp-cloudflare-error-page .btn-reveal {
      background: transparent;
      border: none;
      color: var(--primary);
      font-size: 13px;
      padding: 0;
      cursor: pointer;
      font-family: inherit;
      transition: color 0.15s;
    }

    .comp-cloudflare-error-page .btn-reveal:hover {
      color: rgb(220, 112, 24);
    }

    @media (max-width: 768px) {
      .comp-cloudflare-error-page {
        padding: 40px 15px;
      }
      .comp-cloudflare-error-page .error-title-row h1 {
        font-size: 40px;
      }
      .comp-cloudflare-error-page .error-header .subtitle,
      .comp-cloudflare-error-page .error-content h2 {
        font-size: 24px;
      }
    }
    
    @media (max-width: 639px) {
      .comp-cloudflare-error-page .error-title-row h1 {
        font-size: 30px;
      }
      .comp-cloudflare-error-page .error-feedback {
        flex-direction: column;
        gap: 12px;
      }
    }
  </style>

  <div class="error-header">
    <div class="error-title-row">
      <h1>Error 1001</h1>
      <span class="error-meta">Ray ID: a0fa576ea83bde9a &bull; 2026-06-22 09:49:10 UTC</span>
    </div>
    <div class="subtitle">DNS resolution error</div>
  </div>

  <div class="error-content">
    <h2>What happened?</h2>
    <p>You've requested a page on a website (www.example-website.com) that is on the <a href="#">Cloudflare</a> network. Cloudflare is currently unable to resolve your requested domain (www.example-website.com). There are two potential causes of this:</p>
    
    <ul>
      <li><strong>Most likely:</strong> if the owner just signed up for Cloudflare it can take a few minutes for the website's information to be distributed to our global network.</li>
      <li><strong>Less likely:</strong> something is wrong with this site's configuration. Usually this happens when accounts have been signed up with a partner organization (e.g., a hosting provider) and the provider's DNS fails.</li>
    </ul>
    
    <p>Please see <a href="#" class="long-link">https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1001/</a> for more details.</p>
  </div>

  <div class="error-feedback">
    <span>Was this page helpful?</span>
    <button>Yes</button>
    <button>No</button>
  </div>

  <div class="error-footer">
    Cloudflare Ray ID: <strong>a0fa576ea83bde9a</strong> &bull; Your IP: <button class="btn-reveal">Click to reveal</button> &bull; Performance &amp; security by <a href="#">Cloudflare</a>
  </div>
</div>
```

---

## Page: Desktop-Light.Png

```html
### Cloudflare Error Page
- **Category:** Error Page
- **Position:** full page
- **Conversion Function:** education, navigation
- **Tags:** error-page, cloudflare, responsive, status-1001
- **Reusability:** high

```html
<div class="comp-cloudflare-error-page">
  <style>
    .comp-cloudflare-error-page {
      /* Colors */
      --color-text-main: #404040;
      --color-text-muted: #999999;
      --color-link: #2f7bbf;
      --color-link-hover: #e98a2a;
      --color-btn-text: #0051c3;
      --color-btn-border: #0045a6;
      --color-btn-hover-bg: #325e9a;
      --color-btn-hover-text: #cdddf3;
      --color-btn-focus-bg: #003681;
      --color-btn-focus-text: #ffffff;
      --color-footer-btn-hover: #dc7018;
      --color-footer-btn-focus: #ee730a;
      --color-border: #ebebeb;
      
      /* Typography */
      --font-sans: 'Arial', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, sans-serif;
      --font-mono: 'monaco', Consolas, 'Liberation Mono', Courier, monospace;

      font-family: var(--font-sans);
      color: var(--color-text-main);
      background-color: #ffffff;
      padding: 60px 20px;
      display: flex;
      justify-content: center;
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .comp-cloudflare-error-container {
      width: 100%;
      max-width: 960px;
    }

    /* Header Section */
    .comp-cloudflare-error-header {
      margin-bottom: 50px;
    }

    .comp-cloudflare-error-title-row {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 20px;
      margin-bottom: 8px;
    }

    .comp-cloudflare-error-page h1 {
      font-size: 60px;
      font-weight: 300;
      line-height: 1;
      margin: 0;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error-meta {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error-subtitle {
      font-size: 30px;
      font-weight: 300;
      color: var(--color-text-muted);
      margin: 0;
    }

    /* Content Section */
    .comp-cloudflare-error-content {
      max-width: 650px;
    }

    .comp-cloudflare-error-page h2 {
      font-size: 30px;
      font-weight: 300;
      margin: 0 0 20px 0;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error-page p {
      font-size: 15px;
      margin: 0 0 15px 0;
      color: var(--color-text-main);
      overflow-wrap: break-word;
    }

    .comp-cloudflare-error-page a {
      color: var(--color-link);
      text-decoration: none;
      transition: color 0.15s cubic-bezier(0, 0, 0.2, 1);
    }

    .comp-cloudflare-error-page a:hover {
      color: var(--color-link-hover);
    }

    .comp-cloudflare-error-page ul {
      margin: 15px 0 20px 0;
      padding-left: 40px;
    }

    .comp-cloudflare-error-page li {
      font-size: 15px;
      margin-bottom: 12px;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error-page strong {
      font-weight: 600;
    }

    /* Feedback Section */
    .comp-cloudflare-error-feedback {
      margin-top: 80px;
      padding-bottom: 40px;
      border-bottom: 1px solid var(--color-border);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
      flex-wrap: wrap;
    }

    .comp-cloudflare-error-feedback span {
      font-size: 15px;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error-btn {
      background: #ffffff;
      color: var(--color-btn-text);
      border: 1px solid var(--color-btn-border);
      border-radius: 4px;
      padding: 8px 16px;
      font-size: 13px;
      cursor: pointer;
      transition: background-color 0.2s, border-color 0.2s, color 0.2s;
      font-family: var(--font-sans);
    }

    .comp-cloudflare-error-btn:hover {
      background-color: var(--color-btn-hover-bg);
      color: var(--color-btn-hover-text);
      border-color: var(--color-btn-hover-bg);
    }

    .comp-cloudflare-error-btn:focus {
      background-color: var(--color-btn-focus-bg);
      color: var(--color-btn-focus-text);
      border-color: var(--color-btn-focus-bg);
      outline: 1px auto #101010;
    }

    /* Footer Section */
    .comp-cloudflare-error-footer {
      margin-top: 20px;
      text-align: center;
      font-size: 13px;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error-footer-btn {
      background: none;
      border: none;
      color: var(--color-link);
      padding: 0;
      font-size: 13px;
      cursor: pointer;
      text-decoration: none;
      font-family: var(--font-sans);
      transition: color 0.15s cubic-bezier(0, 0, 0.2, 1);
    }
    
    .comp-cloudflare-error-footer-btn:hover {
      color: var(--color-footer-btn-hover);
    }

    .comp-cloudflare-error-footer-btn:focus {
      color: var(--color-footer-btn-focus);
      outline: 1px auto #101010;
    }

    .comp-cloudflare-error-footer strong {
      font-weight: 600;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .comp-cloudflare-error-page {
        padding: 40px 15px;
      }
      .comp-cloudflare-error-page h1 {
        font-size: 40px;
      }
      .comp-cloudflare-error-subtitle {
        font-size: 24px;
      }
      .comp-cloudflare-error-page h2 {
        font-size: 24px;
      }
      .comp-cloudflare-error-title-row {
        flex-direction: column;
        gap: 8px;
      }
      .comp-cloudflare-error-footer {
        line-height: 1.8;
      }
    }
  </style>

  <div class="comp-cloudflare-error-container">
    
    <div class="comp-cloudflare-error-header">
      <div class="comp-cloudflare-error-title-row">
        <h1>Error 1001</h1>
        <span class="comp-cloudflare-error-meta">Ray ID: a0fa57698cea5e76 &bull; 2026-06-22 09:49:10 UTC</span>
      </div>
      <h2 class="comp-cloudflare-error-subtitle">DNS resolution error</h2>
    </div>

    <div class="comp-cloudflare-error-content">
      <h2>What happened?</h2>
      <p>You've requested a page on a website (www.example.com) that is on the <a href="#">Cloudflare</a> network. Cloudflare is currently unable to resolve your requested domain (www.example.com). There are two potential causes of this:</p>
      
      <ul>
        <li><strong>Most likely:</strong> if the owner just signed up for Cloudflare it can take a few minutes for the website's information to be distributed to our global network.</li>
        <li><strong>Less likely:</strong> something is wrong with this site's configuration. Usually this happens when accounts have been signed up with a partner organization (e.g., a hosting provider) and the provider's DNS fails.</li>
      </ul>
      
      <p>Please see <a href="#">https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1001/</a> for more details.</p>
    </div>

    <div class="comp-cloudflare-error-feedback">
      <span>Was this page helpful?</span>
      <button class="comp-cloudflare-error-btn">Yes</button>
      <button class="comp-cloudflare-error-btn">No</button>
    </div>

    <div class="comp-cloudflare-error-footer">
      Cloudflare Ray ID: <strong>a0fa57698cea5e76</strong> &bull; Your IP: <button class="comp-cloudflare-error-footer-btn">Click to reveal</button> &bull; Performance &amp; security by <a href="#">Cloudflare</a>
    </div>

  </div>
</div>
```

---

## Page: Full-Page.Png

```html
### Error Page
- **Category:** System Page
- **Position:** full page
- **Conversion Function:** education, navigation
- **Tags:** error-page, system-message, responsive
- **Reusability:** high

```html
<div class="comp-error-page">
  <style>
    .comp-error-page {
      /* Colors */
      --color-primary: #0051c3;
      --color-accent: #0045a6;
      --color-text-main: #404040;
      --color-text-muted: #999999;
      --color-text-link-content: #2f7bbf;
      --color-text-link-footer: #0051c3;
      --color-bg: #ffffff;
      --color-divider: #ebebeb;
      
      /* Typography */
      --font-heading: 'Arial', sans-serif;
      --font-body: 'Arial', sans-serif;
      --font-mono: 'monaco', monospace;

      background-color: var(--color-bg);
      color: var(--color-text-main);
      font-family: var(--font-body);
      padding: 60px 20px;
      display: flex;
      justify-content: center;
      min-height: 100vh;
      box-sizing: border-box;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .comp-error-page * {
      box-sizing: border-box;
    }

    .comp-error-page__container {
      max-width: 960px;
      width: 100%;
    }

    .comp-error-page__header {
      margin-bottom: 80px;
    }

    .comp-error-page__title-row {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 20px;
    }

    .comp-error-page__h1 {
      font-family: var(--font-heading);
      font-size: 60px;
      font-weight: 300;
      line-height: 75px;
      color: var(--color-text-main);
      margin: 0;
    }

    .comp-error-page__meta {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--color-text-main);
      letter-spacing: 0.5px;
    }

    .comp-error-page__subtitle {
      font-family: var(--font-heading);
      font-size: 30px;
      font-weight: 300;
      line-height: 39px;
      color: var(--color-text-muted);
      margin: 5px 0 0 0;
    }

    .comp-error-page__content {
      max-width: 720px;
    }

    .comp-error-page__h2 {
      font-family: var(--font-heading);
      font-size: 30px;
      font-weight: 300;
      line-height: 39px;
      color: var(--color-text-main);
      margin: 0 0 25px 0;
    }

    .comp-error-page__p {
      font-size: 15px;
      line-height: 1.6;
      margin: 0 0 20px 0;
    }

    .comp-error-page__ul {
      margin: 0 0 25px 20px;
      padding: 0;
    }

    .comp-error-page__li {
      font-size: 15px;
      line-height: 1.6;
      margin-bottom: 15px;
    }

    .comp-error-page__link {
      color: var(--color-text-link-content);
      text-decoration: none;
      transition: color 0.15s cubic-bezier(0, 0, 0.2, 1), outline 0.15s cubic-bezier(0, 0, 0.2, 1);
    }

    .comp-error-page__link:hover {
      color: #e98a2a;
      outline: 3px solid #e98a2a;
    }

    .comp-error-page__feedback {
      margin-top: 100px;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
    }

    .comp-error-page__feedback-text {
      font-size: 15px;
    }

    .comp-error-page__button {
      background-color: var(--color-bg);
      color: var(--color-primary);
      border: 1px solid var(--color-accent);
      border-radius: 4px;
      padding: 8px 16px;
      font-size: 13px;
      font-family: inherit;
      cursor: pointer;
      transition: background-color 0.2s, color 0.2s, outline 0.2s;
    }

    .comp-error-page__button:hover {
      background-color: #325e9a;
      color: #cdddf3;
      outline: 3px solid #cdddf3;
    }

    .comp-error-page__button:focus {
      background-color: #003681;
      color: #ffffff;
      outline: 1px auto #101010;
    }

    .comp-error-page__divider {
      border: 0;
      border-top: 1px solid var(--color-divider);
      margin: 50px 0 30px 0;
    }

    .comp-error-page__footer {
      text-align: center;
      font-size: 13px;
      color: var(--color-text-main);
    }

    .comp-error-page__footer-link {
      color: var(--color-text-link-footer);
      text-decoration: none;
      background: none;
      border: none;
      padding: 0;
      font: inherit;
      cursor: pointer;
      transition: color 0.15s cubic-bezier(0, 0, 0.2, 1), outline 0.15s cubic-bezier(0, 0, 0.2, 1);
    }
    
    .comp-error-page__footer-link:hover {
       color: #dc7018;
       outline: 3px solid #dc7018;
    }

    .comp-error-page__footer-link:focus {
       color: #ee730a;
       outline: 1px auto #101010;
    }

    @media (max-width: 768px) {
      .comp-error-page {
        padding: 40px 15px;
      }
      .comp-error-page__h1 {
        font-size: 30px;
        line-height: 39px;
      }
      .comp-error-page__title-row {
        flex-direction: column;
        gap: 8px;
      }
      .comp-error-page__subtitle {
        font-size: 24px;
        line-height: 32px;
        margin-top: 15px;
      }
      .comp-error-page__h2 {
        font-size: 24px;
        line-height: 32px;
      }
      .comp-error-page__header {
        margin-bottom: 50px;
      }
      .comp-error-page__feedback {
        margin-top: 60px;
        flex-direction: column;
        gap: 20px;
      }
    }
  </style>

  <div class="comp-error-page__container">
    <header class="comp-error-page__header">
      <div class="comp-error-page__title-row">
        <h1 class="comp-error-page__h1">Error 1001</h1>
        <span class="comp-error-page__meta">Ray ID: a0fa573f4c9a422b • 2026-06-22 09:49:03 UTC</span>
      </div>
      <div class="comp-error-page__subtitle">DNS resolution error</div>
    </header>

    <main class="comp-error-page__content">
      <h2 class="comp-error-page__h2">What happened?</h2>
      <p class="comp-error-page__p">
        You've requested a page on a website (www.example-website.com) that is on the <a href="#" class="comp-error-page__link">Cloudflare</a> network. Cloudflare is currently unable to resolve your requested domain (www.example-website.com). There are two potential causes of this:
      </p>
      <ul class="comp-error-page__ul">
        <li class="comp-error-page__li">
          <strong>Most likely:</strong> if the owner just signed up for Cloudflare it can take a few minutes for the website's information to be distributed to our global network.
        </li>
        <li class="comp-error-page__li">
          <strong>Less likely:</strong> something is wrong with this site's configuration. Usually this happens when accounts have been signed up with a partner organization (e.g., a hosting provider) and the provider's DNS fails.
        </li>
      </ul>
      <p class="comp-error-page__p">
        Please see <a href="#" class="comp-error-page__link">https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1001/</a> for more details.
      </p>
    </main>

    <div class="comp-error-page__feedback">
      <span class="comp-error-page__feedback-text">Was this page helpful?</span>
      <div>
        <button class="comp-error-page__button">Yes</button>
        <button class="comp-error-page__button">No</button>
      </div>
    </div>

    <hr class="comp-error-page__divider" />

    <footer class="comp-error-page__footer">
      Cloudflare Ray ID: <strong>a0fa573f4c9a422b</strong> • Your IP: <button class="comp-error-page__footer-link">Click to reveal</button> • Performance & security by <a href="#" class="comp-error-page__footer-link">Cloudflare</a>
    </footer>
  </div>
</div>
```

---

## Page: Hero.Png

### Error Details Content
- **Category:** Error Page Content
- **Position:** mid page
- **Conversion Function:** education, troubleshooting
- **Tags:** error-page, text-content, troubleshooting-steps, cloudflare-error
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-error-details">
  <style>
    .comp-error-details {
      /* Design Tokens */
      --color-text-main: #404040;
      --color-brand-orange: #f68b1f;
      --color-link-blue: #2f7bbf;
      --color-link-hover: #e98a2a; /* rgb(233, 138, 42) from hover states */
      
      --font-family-base: 'Arial', system-ui, -apple-system, sans-serif;
      
      --font-size-h2: 30px;
      --font-size-body: 15px;
      
      --font-weight-light: 300;
      --font-weight-regular: 400;
      --font-weight-bold: 600;
      
      --line-height-h2: 39px;
      --line-height-body: 1.5;
      
      --spacing-base: 16px;

      /* Component Styles */
      font-family: var(--font-family-base);
      color: var(--color-text-main);
      max-width: 800px;
      padding: 20px;
      box-sizing: border-box;
      background-color: #ffffff;
    }

    .comp-error-details h2 {
      font-size: var(--font-size-h2);
      font-weight: var(--font-weight-light);
      line-height: var(--line-height-h2);
      margin-top: 0;
      margin-bottom: var(--spacing-base);
      color: var(--color-text-main);
    }

    .comp-error-details p {
      font-size: var(--font-size-body);
      font-weight: var(--font-weight-regular);
      line-height: var(--line-height-body);
      margin-top: 0;
      margin-bottom: var(--spacing-base);
    }

    .comp-error-details .text-highlight {
      color: var(--color-brand-orange);
    }

    .comp-error-details ul {
      margin-top: 0;
      margin-bottom: var(--spacing-base);
      padding-left: 40px;
    }

    .comp-error-details li {
      font-size: var(--font-size-body);
      font-weight: var(--font-weight-regular);
      line-height: var(--line-height-body);
      margin-bottom: var(--spacing-base);
    }

    .comp-error-details li:last-child {
      margin-bottom: 0;
    }

    .comp-error-details strong {
      font-weight: var(--font-weight-bold);
    }

    .comp-error-details a {
      color: var(--color-link-blue);
      text-decoration: none;
      word-break: break-all;
      transition: color 0.15s cubic-bezier(0, 0, 0.2, 1);
    }

    .comp-error-details a:hover,
    .comp-error-details a:focus {
      color: var(--color-link-hover);
      outline: none;
    }

    @media (max-width: 768px) {
      .comp-error-details {
        padding: 15px;
      }
      .comp-error-details ul {
        padding-left: 20px;
      }
    }
  </style>

  <h2>What happened?</h2>
  
  <p>You've requested a page on a website (www.example.com) that is on the <span class="text-highlight">Cloudflare</span> network. Cloudflare is currently unable to resolve your requested domain (www.example.com). There are two potential causes of this:</p>
  
  <ul>
    <li><strong>Most likely:</strong> if the owner just signed up for Cloudflare it can take a few minutes for the website's information to be distributed to our global network.</li>
    <li><strong>Less likely:</strong> something is wrong with this site's configuration. Usually this happens when accounts have been signed up with a partner organization (e.g., a hosting provider) and the provider's DNS fails.</li>
  </ul>
  
  <p>Please see <a href="#">https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1001/</a> for more details.</p>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text-main: #404040`, `--color-brand-orange: #f68b1f`, `--color-link-blue: #2f7bbf`
- Typography: `--font-size-h2: 30px`, `--font-weight-light: 300`, `--font-size-body: 15px`
- Spacing: Standardized `16px` margins for paragraph and list spacing to match visual rhythm.

---

## Page: Home

### Cloudflare Error Page
- **Category:** Error Page
- **Position:** full page
- **Conversion Function:** education, navigation
- **Tags:** error-1001, cloudflare, responsive, static
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-cloudflare-error">
  <style>
    .comp-cloudflare-error {
      --color-primary: #0051c3;
      --color-text-main: #404040;
      --color-text-muted: #999999;
      --color-link: #2f7bbf;
      --color-link-hover: #e98a2a;
      --color-btn-border: #0045a6;
      --color-btn-bg: #ffffff;
      --color-btn-hover-bg: #325e9a;
      --color-btn-hover-text: #cdddf3;
      --color-divider: #ebebeb;
      --font-sans: 'Arial', system-ui, -apple-system, sans-serif;
      --font-mono: 'monaco', ui-monospace, monospace;

      font-family: var(--font-sans);
      color: var(--color-text-main);
      background-color: #ffffff;
      line-height: 1.5;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      padding: 60px 20px;
      box-sizing: border-box;
    }

    .comp-cloudflare-error *, .comp-cloudflare-error *::before, .comp-cloudflare-error *::after {
      box-sizing: inherit;
    }

    .comp-cloudflare-error .container {
      max-width: 960px;
      width: 100%;
    }

    /* Header */
    .comp-cloudflare-error .header {
      margin-bottom: 60px;
    }

    .comp-cloudflare-error .header-top {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 15px;
      margin-bottom: 5px;
    }

    .comp-cloudflare-error h1 {
      font-size: 60px;
      font-weight: 300;
      line-height: 1.2;
      margin: 0;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error .meta {
      font-size: 13px;
      color: var(--color-text-muted);
      font-family: var(--font-mono);
    }

    .comp-cloudflare-error .subtitle {
      font-size: 30px;
      font-weight: 300;
      color: var(--color-text-muted);
      margin: 0;
    }

    /* Content */
    .comp-cloudflare-error .content {
      max-width: 700px;
    }

    .comp-cloudflare-error h2 {
      font-size: 30px;
      font-weight: 300;
      margin: 0 0 20px 0;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error p {
      font-size: 15px;
      margin: 0 0 15px 0;
    }

    .comp-cloudflare-error a {
      color: var(--color-link);
      text-decoration: none;
      transition: color 0.15s;
    }

    .comp-cloudflare-error a:hover {
      color: var(--color-link-hover);
    }

    .comp-cloudflare-error ul {
      margin: 0 0 20px 0;
      padding-left: 40px;
    }

    .comp-cloudflare-error li {
      font-size: 15px;
      margin-bottom: 10px;
    }

    /* Feedback */
    .comp-cloudflare-error .feedback {
      margin-top: 50px;
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .comp-cloudflare-error .feedback span {
      font-size: 15px;
    }

    .comp-cloudflare-error .btn-solid {
      background: var(--color-btn-bg);
      color: var(--color-primary);
      border: 1px solid var(--color-btn-border);
      border-radius: 4px;
      padding: 8px 16px;
      font-size: 13px;
      cursor: pointer;
      transition: background-color 0.2s, color 0.2s;
    }

    .comp-cloudflare-error .btn-solid:hover {
      background-color: var(--color-btn-hover-bg);
      color: var(--color-btn-hover-text);
    }

    /* Footer */
    .comp-cloudflare-error .footer {
      margin-top: 80px;
      padding-top: 20px;
      border-top: 1px solid var(--color-divider);
      font-size: 13px;
      color: var(--color-text-main);
      text-align: center;
    }

    .comp-cloudflare-error .footer p {
      font-size: 13px;
      margin: 0;
    }

    .comp-cloudflare-error .btn-text {
      background: none;
      border: none;
      color: var(--color-primary);
      font-size: 13px;
      padding: 0;
      cursor: pointer;
      text-decoration: none;
      transition: color 0.15s;
    }

    .comp-cloudflare-error .btn-text:hover {
      color: #dc7018;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .comp-cloudflare-error {
        padding: 40px 20px;
      }
      .comp-cloudflare-error h1 {
        font-size: 30px;
      }
      .comp-cloudflare-error .subtitle {
        font-size: 20px;
      }
      .comp-cloudflare-error h2 {
        font-size: 24px;
      }
      .comp-cloudflare-error .header-top {
        flex-direction: column;
        gap: 5px;
      }
      .comp-cloudflare-error .footer {
        text-align: left;
      }
    }
  </style>

  <div class="container">
    <header class="header">
      <div class="header-top">
        <h1>Error 1001</h1>
        <span class="meta">Ray ID: a0f94a8cebe20fab &bull; 2026-06-22 06:45:37 UTC</span>
      </div>
      <p class="subtitle">DNS resolution error</p>
    </header>

    <main class="content">
      <h2>What happened?</h2>
      <p>You've requested a page on a website (www.[Company Name].com) that is on the <a href="#">Cloudflare</a> network. Cloudflare is currently unable to resolve your requested domain (www.[Company Name].com). There are two potential causes of this:</p>
      
      <ul>
        <li><strong>Most likely:</strong> if the owner just signed up for Cloudflare it can take a few minutes for the website's information to be distributed to our global network.</li>
        <li><strong>Less likely:</strong> something is wrong with this site's configuration. Usually this happens when accounts have been signed up with a partner organization (e.g., a hosting provider) and the provider's DNS fails.</li>
      </ul>
      
      <p>Please see <a href="#">https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1001/</a> for more details.</p>
    </main>

    <section class="feedback">
      <span>Was this page helpful?</span>
      <button class="btn-solid">Yes</button>
      <button class="btn-solid">No</button>
    </section>

    <footer class="footer">
      <p>Cloudflare Ray ID: <strong>a0f94a8cebe20fab</strong> &bull; Your IP: <button class="btn-text">Click to reveal</button> &bull; Performance & security by <a href="#">Cloudflare</a></p>
    </footer>
  </div>
</div>
```

---

## Page: Mobile-Dark.Png

### Cloudflare Error Header
- **Category:** Error Header
- **Position:** above fold
- **Conversion Function:** education
- **Tags:** error-page, cloudflare, header, typography-heavy
- **Reusability:** high

```html
<div class="comp-cf-error-header">
  <style>
    .comp-cf-error-header {
      --primary: #0051c3;
      --text-main: #404040;
      --text-muted: #999999;
      --bg: #ffffff;
      --font-sans: 'Arial', sans-serif;
      --font-mono: 'monaco', monospace;
      font-family: var(--font-sans);
      background-color: var(--bg);
      padding: 40px 20px 20px 20px;
      max-width: 960px;
      margin: 0 auto;
      box-sizing: border-box;
    }
    .comp-cf-error-header h1 {
      font-size: 30px;
      font-weight: 300;
      line-height: 1.2;
      color: var(--text-main);
      margin: 0 0 15px 0;
    }
    .comp-cf-error-header .meta {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--text-main);
      margin-bottom: 15px;
      letter-spacing: 0.5px;
    }
    .comp-cf-error-header h2 {
      font-size: 20px;
      font-weight: 300;
      line-height: 1.2;
      color: var(--text-muted);
      margin: 0;
    }
    @media (min-width: 768px) {
      .comp-cf-error-header {
        padding: 60px 40px 20px 40px;
      }
      .comp-cf-error-header h1 {
        font-size: 60px;
        line-height: 75px;
      }
      .comp-cf-error-header h2 {
        font-size: 30px;
        line-height: 39px;
      }
    }
  </style>
  <h1>Error 1001</h1>
  <div class="meta">Ray ID: a0fa57583c8343e2 &bull; 2026-06-22 09:49:07 UTC</div>
  <h2>DNS resolution error</h2>
</div>
```

### Cloudflare Error Content
- **Category:** Error Content
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** error-page, troubleshooting, content-block, text-heavy
- **Reusability:** high

```html
<div class="comp-cf-error-body">
  <style>
    .comp-cf-error-body {
      --text-main: #404040;
      --link-color: #2f7bbf;
      --link-hover: #e98a2a;
      --bg: #ffffff;
      --font-sans: 'Arial', sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg);
      color: var(--text-main);
      padding: 20px;
      max-width: 960px;
      margin: 0 auto;
      box-sizing: border-box;
    }
    .comp-cf-error-body h2 {
      font-size: 24px;
      font-weight: 300;
      line-height: 1.3;
      margin: 20px 0 20px 0;
      color: var(--text-main);
    }
    .comp-cf-error-body p {
      font-size: 15px;
      line-height: 1.6;
      margin: 0 0 20px 0;
    }
    .comp-cf-error-body ul {
      margin: 0 0 20px 0;
      padding-left: 20px;
    }
    .comp-cf-error-body li {
      font-size: 15px;
      line-height: 1.6;
      margin-bottom: 15px;
    }
    .comp-cf-error-body strong {
      font-weight: 600;
    }
    .comp-cf-error-body a {
      color: var(--link-color);
      text-decoration: none;
      word-break: break-word;
      transition: color 0.15s, border-color 0.15s;
    }
    .comp-cf-error-body a:hover {
      color: var(--link-hover);
      text-decoration: underline;
    }
    @media (min-width: 768px) {
      .comp-cf-error-body {
        padding: 20px 40px;
      }
      .comp-cf-error-body h2 {
        font-size: 30px;
        line-height: 39px;
        margin-top: 40px;
      }
    }
  </style>
  <h2>What happened?</h2>
  <p>You've requested a page on a website (www.[Company Name].com) that is on the <a href="#">Cloudflare</a> network. Cloudflare is currently unable to resolve your requested domain (www.[Company Name].com). There are two potential causes of this:</p>
  <ul>
    <li><strong>Most likely:</strong> if the owner just signed up for Cloudflare it can take a few minutes for the website's information to be distributed to our global network.</li>
    <li><strong>Less likely:</strong> something is wrong with this site's configuration. Usually this happens when accounts have been signed up with a partner organization (e.g., a hosting provider) and the provider's DNS fails.</li>
  </ul>
  <p>Please see <a href="#">https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1001/</a> for more details.</p>
</div>
```

### Cloudflare Feedback Widget
- **Category:** Feedback Widget
- **Position:** mid page
- **Conversion Function:** direct-response
- **Tags:** feedback, buttons, interactive, user-engagement
- **Reusability:** high

```html
<div class="comp-cf-error-feedback">
  <style>
    .comp-cf-error-feedback {
      --text-main: #404040;
      --btn-text: #0051c3;
      --btn-border: #0045a6;
      --btn-bg: #ffffff;
      --btn-hover-bg: #325e9a;
      --btn-hover-text: #cdddf3;
      --bg: #ffffff;
      --font-sans: 'Arial', sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg);
      padding: 20px;
      max-width: 960px;
      margin: 0 auto;
      box-sizing: border-box;
    }
    .comp-cf-error-feedback span {
      font-size: 15px;
      color: var(--text-main);
      display: inline-block;
      vertical-align: middle;
      margin-right: 15px;
      margin-bottom: 10px;
    }
    .comp-cf-error-feedback button {
      background-color: var(--btn-bg);
      color: var(--btn-text);
      border: 1px solid var(--btn-border);
      border-radius: 4px;
      padding: 8px 16px;
      font-size: 13px;
      font-family: var(--font-sans);
      cursor: pointer;
      transition: all 0.15s cubic-bezier(0, 0, 0.2, 1);
      display: inline-block;
      vertical-align: middle;
      margin-right: 10px;
      margin-bottom: 10px;
    }
    .comp-cf-error-feedback button:hover {
      background-color: var(--btn-hover-bg);
      color: var(--btn-hover-text);
      border-color: var(--btn-hover-text);
    }
    @media (min-width: 768px) {
      .comp-cf-error-feedback {
        padding: 20px 40px;
        margin-top: 20px;
      }
      .comp-cf-error-feedback span,
      .comp-cf-error-feedback button {
        margin-bottom: 0;
      }
    }
  </style>
  <span>Was this page helpful?</span>
  <button type="button">Yes</button>
  <button type="button">No</button>
</div>
```

### Cloudflare Error Footer
- **Category:** Error Footer
- **Position:** below fold
- **Conversion Function:** credibility
- **Tags:** footer, meta-info, cloudflare, diagnostic
- **Reusability:** high

```html
<div class="comp-cf-error-footer">
  <style>
    .comp-cf-error-footer {
      --text-main: #404040;
      --link-color: #2f7bbf;
      --link-alt: #0051c3;
      --link-alt-hover: #dc7018;
      --border-color: #ebebeb;
      --bg: #ffffff;
      --font-sans: 'Arial', sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg);
      padding: 20px;
      max-width: 960px;
      margin: 20px auto 0 auto;
      font-size: 13px;
      color: var(--text-main);
      line-height: 1.6;
      box-sizing: border-box;
    }
    .comp-cf-error-footer-inner {
      border-top: 1px solid var(--border-color);
      padding-top: 20px;
    }
    .comp-cf-error-footer p {
      margin: 0 0 4px 0;
    }
    .comp-cf-error-footer p:last-child {
      margin-bottom: 0;
    }
    .comp-cf-error-footer strong {
      font-weight: 600;
    }
    .comp-cf-error-footer a {
      color: var(--link-color);
      text-decoration: none;
      transition: color 0.15s;
    }
    .comp-cf-error-footer a.reveal-link {
      color: var(--link-alt);
      background: transparent;
      border: none;
      padding: 0;
      font-size: 13px;
      cursor: pointer;
    }
    .comp-cf-error-footer a:hover {
      text-decoration: underline;
    }
    .comp-cf-error-footer a.reveal-link:hover {
      color: var(--link-alt-hover);
    }
    @media (min-width: 768px) {
      .comp-cf-error-footer {
        padding: 20px 40px 40px 40px;
        margin-top: 40px;
      }
    }
  </style>
  <div class="comp-cf-error-footer-inner">
    <p>Cloudflare Ray ID: <strong>a0fa57583c8343e2</strong></p>
    <p>Your IP: <a href="#" class="reveal-link">Click to reveal</a></p>
    <p>Performance & security by <a href="#">Cloudflare</a></p>
  </div>
</div>
```

---

## Page: Mobile-Light.Png

### System Error Page
- **Category:** System Error Page
- **Position:** full page
- **Conversion Function:** education, navigation
- **Tags:** error-page, system-message, responsive, cloudflare-template
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-cloudflare-error">
  <style>
    .comp-cloudflare-error {
      /* Colors */
      --primary: #0051c3;
      --text-main: #404040;
      --text-muted: #999999;
      --link-color: #2f7bbf;
      --link-hover: #e98a2a;
      --btn-border: #0045a6;
      --btn-hover-bg: #325e9a;
      --btn-hover-text: #cdddf3;
      --border-light: #ebebeb;
      
      /* Typography */
      --font-sans: 'Arial', sans-serif;
      --font-mono: 'monaco', monospace;
      
      font-family: var(--font-sans);
      color: var(--text-main);
      background-color: #ffffff;
      padding: 40px 20px;
      max-width: 800px;
      margin: 0 auto;
      box-sizing: border-box;
      -webkit-font-smoothing: antialiased;
    }

    .comp-cloudflare-error * {
      box-sizing: inherit;
    }

    .comp-cloudflare-error h1 {
      font-size: 30px;
      font-weight: 300;
      line-height: 1.25;
      margin: 0 0 8px 0;
      color: var(--text-main);
    }

    @media (min-width: 768px) {
      .comp-cloudflare-error h1 {
        font-size: 60px;
        line-height: 75px;
      }
    }

    .comp-cloudflare-error .error-meta {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--text-main);
      margin: 0 0 8px 0;
      letter-spacing: 0.5px;
    }

    .comp-cloudflare-error h2.subheading {
      font-size: 30px;
      font-weight: 300;
      line-height: 39px;
      color: var(--text-muted);
      margin: 0 0 60px 0;
    }

    .comp-cloudflare-error h2.section-title {
      font-size: 30px;
      font-weight: 300;
      line-height: 39px;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }

    .comp-cloudflare-error p {
      font-size: 15px;
      line-height: 1.6;
      margin: 0 0 20px 0;
      word-break: break-word;
    }

    .comp-cloudflare-error a {
      color: var(--link-color);
      text-decoration: none;
      transition: color 0.15s cubic-bezier(0, 0, 0.2, 1);
    }

    .comp-cloudflare-error a:hover {
      color: var(--link-hover);
    }

    .comp-cloudflare-error ul {
      margin: 0 0 20px 0;
      padding-left: 40px;
    }

    .comp-cloudflare-error li {
      font-size: 15px;
      line-height: 1.6;
      margin-bottom: 15px;
    }

    .comp-cloudflare-error strong {
      font-weight: 600;
    }

    .comp-cloudflare-error .error-feedback {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-top: 60px;
      margin-bottom: 40px;
    }

    .comp-cloudflare-error .feedback-label {
      font-size: 15px;
    }

    .comp-cloudflare-error .btn-outline {
      background-color: #ffffff;
      color: var(--primary);
      border: 1px solid var(--btn-border);
      border-radius: 4px;
      padding: 8px 16px;
      font-size: 13px;
      font-family: var(--font-sans);
      cursor: pointer;
      transition: background-color 0.2s, border-color 0.2s, color 0.2s;
    }

    .comp-cloudflare-error .btn-outline:hover {
      background-color: var(--btn-hover-bg);
      color: var(--btn-hover-text);
      border-color: var(--btn-hover-text);
    }

    .comp-cloudflare-error .error-footer {
      border-top: 1px solid var(--border-light);
      padding-top: 20px;
      font-size: 13px;
      line-height: 1.6;
      color: var(--text-main);
    }

    .comp-cloudflare-error .footer-line {
      margin-bottom: 4px;
    }

    .comp-cloudflare-error .btn-text {
      background: none;
      border: none;
      color: var(--primary);
      padding: 0;
      font-size: 13px;
      font-family: var(--font-sans);
      cursor: pointer;
      transition: color 0.15s cubic-bezier(0, 0, 0.2, 1);
    }

    .comp-cloudflare-error .btn-text:hover {
      color: #dc7018;
    }
  </style>

  <div class="error-header">
    <h1>Error 1001</h1>
    <div class="error-meta">
      Ray ID: [Generic-Ray-ID-12345] &bull; [YYYY-MM-DD HH:MM:SS] UTC
    </div>
    <h2 class="subheading">DNS resolution error</h2>
  </div>

  <div class="error-content">
    <h2 class="section-title">What happened?</h2>
    <p>
      You've requested a page on a website ([www.example.com]) that is on the Cloudflare network. Cloudflare is currently unable to resolve your requested domain ([www.example.com]). There are two potential causes of this:
    </p>
    <ul>
      <li>
        <strong>Most likely:</strong> if the owner just signed up for Cloudflare it can take a few minutes for the website's information to be distributed to our global network.
      </li>
      <li>
        <strong>Less likely:</strong> something is wrong with this site's configuration. Usually this happens when accounts have been signed up with a partner organization (e.g., a hosting provider) and the provider's DNS fails.
      </li>
    </ul>
    <p>
      Please see <a href="#">https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1001/</a> for more details.
    </p>
  </div>

  <div class="error-feedback">
    <span class="feedback-label">Was this page helpful?</span>
    <button class="btn-outline">Yes</button>
    <button class="btn-outline">No</button>
  </div>

  <div class="error-footer">
    <div class="footer-line">Cloudflare Ray ID: <strong>[Generic-Ray-ID-12345]</strong></div>
    <div class="footer-line">Your IP: <button class="btn-text">Click to reveal</button></div>
    <div class="footer-line">Performance &amp; security by <a href="#">Cloudflare</a></div>
  </div>
</div>
```

---

## Page: Tablet-Dark.Png

### Error Header
- **Category:** Error Header
- **Position:** above fold
- **Conversion Function:** navigation, information
- **Tags:** error-page, status-code, ray-id, mobile-responsive
- **Reusability:** high

```html
<div class="comp-cf-header">
  <style>
    .comp-cf-header {
      --text-main: #404040;
      --text-muted: #999999;
      --font-sans: "Arial", sans-serif;
      --font-mono: "monaco", monospace;
      font-family: var(--font-sans);
      color: var(--text-main);
      max-width: 960px;
      margin: 0 auto;
      padding: 40px 20px 20px;
    }
    .comp-cf-header__top {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 16px;
      margin-bottom: 8px;
    }
    .comp-cf-header__title {
      font-size: 60px;
      font-weight: 300;
      line-height: 1.2;
      margin: 0;
      color: var(--text-main);
    }
    .comp-cf-header__ray-id {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--text-main);
    }
    .comp-cf-header__meta {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--text-main);
      margin-bottom: 8px;
    }
    .comp-cf-header__subtitle {
      font-size: 30px;
      font-weight: 300;
      color: var(--text-muted);
      margin: 0;
    }
    @media (max-width: 768px) {
      .comp-cf-header__title {
        font-size: 40px;
      }
      .comp-cf-header__subtitle {
        font-size: 24px;
      }
    }
  </style>
  <div class="comp-cf-header__top">
    <h1 class="comp-cf-header__title">Error 1001</h1>
    <span class="comp-cf-header__ray-id">Ray ID: a0fa576389394271 &bull;</span>
  </div>
  <div class="comp-cf-header__meta">
    2026-06-22 09:49:09 UTC
  </div>
  <h2 class="comp-cf-header__subtitle">DNS resolution error</h2>
</div>
```

### Error Details Content
- **Category:** Error Details
- **Position:** mid page
- **Conversion Function:** education, troubleshooting
- **Tags:** explanation, troubleshooting-steps, links, text-block
- **Reusability:** medium

```html
<div class="comp-cf-content">
  <style>
    .comp-cf-content {
      --text-main: #404040;
      --link-color: #2f7bbf;
      --link-hover: #e98a2a;
      --font-sans: "Arial", sans-serif;
      font-family: var(--font-sans);
      color: var(--text-main);
      max-width: 960px;
      margin: 0 auto;
      padding: 20px;
      font-size: 15px;
      line-height: 1.5;
    }
    .comp-cf-content__inner {
      max-width: 500px;
    }
    .comp-cf-content h2 {
      font-size: 30px;
      font-weight: 300;
      margin-top: 0;
      margin-bottom: 20px;
    }
    .comp-cf-content p {
      margin-bottom: 16px;
    }
    .comp-cf-content a {
      color: var(--link-color);
      text-decoration: none;
      transition: color 0.15s;
    }
    .comp-cf-content a:hover {
      color: var(--link-hover);
      text-decoration: underline;
    }
    .comp-cf-content ul {
      margin-top: 0;
      margin-bottom: 20px;
      padding-left: 40px;
    }
    .comp-cf-content li {
      margin-bottom: 12px;
    }
    .comp-cf-content strong {
      font-weight: 600;
    }
    .comp-cf-content__link-block {
      word-break: break-all;
    }
  </style>
  <div class="comp-cf-content__inner">
    <h2>What happened?</h2>
    <p>
      You've requested a page on a website ([Website Domain]) that is on the
      <a href="#">Cloudflare</a> network. Cloudflare is currently unable to resolve your requested domain
      ([Website Domain]). There are two potential causes of this:
    </p>
    <ul>
      <li>
        <strong>Most likely:</strong> if the owner just signed up for Cloudflare it can take a few minutes
        for the website's information to be distributed to our global network.
      </li>
      <li>
        <strong>Less likely:</strong> something is wrong with this site's configuration. Usually this
        happens when accounts have been signed up with a partner organization (e.g., a hosting provider) and the
        provider's DNS fails.
      </li>
    </ul>
    <p class="comp-cf-content__link-block">
      Please see<br>
      <a href="#">https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1001/</a> for more details.
    </p>
  </div>
</div>
```

### Feedback Widget
- **Category:** Feedback Widget
- **Position:** mid page
- **Conversion Function:** user-feedback
- **Tags:** helpful-prompt, buttons, interactive, centered
- **Reusability:** high

```html
<div class="comp-cf-feedback">
  <style>
    .comp-cf-feedback {
      --text-main: #404040;
      --btn-text: #0051c3;
      --btn-border: #0045a6;
      --btn-bg: #ffffff;
      --btn-hover-bg: #325e9a;
      --btn-hover-text: #cdddf3;
      --font-sans: "Arial", sans-serif;
      font-family: var(--font-sans);
      color: var(--text-main);
      max-width: 960px;
      margin: 40px auto;
      padding: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      font-size: 15px;
    }
    .comp-cf-feedback__btn {
      background-color: var(--btn-bg);
      color: var(--btn-text);
      border: 1px solid var(--btn-border);
      border-radius: 4px;
      padding: 8px 16px;
      font-size: 13px;
      cursor: pointer;
      transition: background-color 0.2s, color 0.2s, border-color 0.2s;
    }
    .comp-cf-feedback__btn:hover {
      background-color: var(--btn-hover-bg);
      color: var(--btn-hover-text);
      border-color: var(--btn-hover-bg);
    }
    .comp-cf-feedback__btn:focus {
      background-color: #003681;
      color: #ffffff;
      outline: 1px solid #101010;
    }
  </style>
  <span>Was this page helpful?</span>
  <button class="comp-cf-feedback__btn">Yes</button>
  <button class="comp-cf-feedback__btn">No</button>
</div>
```

### Error Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** credibility, utility
- **Tags:** ray-id, ip-reveal, cloudflare-link, border-top, centered
- **Reusability:** high

```html
<div class="comp-cf-footer">
  <style>
    .comp-cf-footer {
      --text-main: #404040;
      --link-color: #0051c3;
      --link-hover: #dc7018;
      --border-color: #ebebeb;
      --font-sans: "Arial", sans-serif;
      font-family: var(--font-sans);
      color: var(--text-main);
      max-width: 960px;
      margin: 0 auto;
      padding: 20px;
      border-top: 1px solid var(--border-color);
      font-size: 13px;
      text-align: center;
    }
    .comp-cf-footer a,
    .comp-cf-footer button {
      color: var(--link-color);
      text-decoration: none;
      background: none;
      border: none;
      padding: 0;
      font-size: inherit;
      font-family: inherit;
      cursor: pointer;
      transition: color 0.15s;
    }
    .comp-cf-footer a:hover,
    .comp-cf-footer button:hover {
      color: var(--link-hover);
      text-decoration: underline;
    }
    .comp-cf-footer strong {
      font-weight: 600;
    }
  </style>
  Cloudflare Ray ID: <strong>a0fa576389394271</strong> &bull;
  Your IP: <button>Click to reveal</button> &bull;
  Performance &amp; security by <a href="#">Cloudflare</a>
</div>
```

---

## Page: Tablet-Light.Png

### Error Page
- **Category:** Error Page
- **Position:** full page
- **Conversion Function:** navigation, education
- **Tags:** error-1001, cloudflare, responsive, standalone
- **Reusability:** high

```html
<div class="comp-cloudflare-error-page">
  <style>
    .comp-cloudflare-error-page {
      --color-primary: #0051c3;
      --color-accent: #0045a6;
      --color-text-main: #404040;
      --color-text-light: #999999;
      --color-link: #2f7bbf;
      --color-border: #ebebeb;
      --color-bg: #ffffff;
      
      --font-main: 'Arial', sans-serif;
      --font-mono: 'monaco', monospace;

      font-family: var(--font-main);
      color: var(--color-text-main);
      background-color: var(--color-bg);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .comp-cloudflare-error-page .cf-container {
      max-width: 960px;
      margin: 0 auto;
      padding: 60px 20px;
      width: 100%;
      box-sizing: border-box;
    }

    .comp-cloudflare-error-page .cf-header {
      margin-bottom: 60px;
    }

    .comp-cloudflare-error-page .cf-title-row {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 16px;
      margin-bottom: 8px;
    }

    .comp-cloudflare-error-page .cf-h1 {
      font-size: 60px;
      font-weight: 300;
      line-height: 75px;
      margin: 0;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error-page .cf-ray-id-top {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error-page .cf-date-time {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--color-text-main);
      margin-bottom: 4px;
    }

    .comp-cloudflare-error-page .cf-subtitle {
      font-size: 30px;
      font-weight: 300;
      line-height: 39px;
      color: var(--color-text-light);
      margin: 0;
    }

    .comp-cloudflare-error-page .cf-main {
      max-width: 650px;
    }

    .comp-cloudflare-error-page .cf-h2 {
      font-size: 30px;
      font-weight: 300;
      line-height: 39px;
      color: var(--color-text-main);
      margin: 0 0 20px 0;
    }

    .comp-cloudflare-error-page .cf-p {
      font-size: 15px;
      line-height: 1.5;
      color: var(--color-text-main);
      margin: 0 0 16px 0;
    }

    .comp-cloudflare-error-page .cf-p-break {
      word-break: break-all;
    }

    .comp-cloudflare-error-page .cf-link {
      color: var(--color-link);
      text-decoration: none;
      transition: color 0.15s cubic-bezier(0, 0, 0.2, 1);
    }

    .comp-cloudflare-error-page .cf-link:hover {
      color: rgb(233, 138, 42);
    }

    .comp-cloudflare-error-page .cf-list {
      margin: 0 0 16px 0;
      padding-left: 40px;
    }

    .comp-cloudflare-error-page .cf-list-item {
      font-size: 15px;
      line-height: 1.5;
      color: var(--color-text-main);
      margin-bottom: 12px;
    }

    .comp-cloudflare-error-page .cf-strong {
      font-weight: 600;
    }

    .comp-cloudflare-error-page .cf-feedback {
      margin-top: 100px;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 16px;
    }

    .comp-cloudflare-error-page .cf-feedback-text {
      font-size: 15px;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error-page .cf-btn {
      background-color: var(--color-bg);
      color: var(--color-primary);
      border: 1px solid var(--color-accent);
      border-radius: 4px;
      padding: 8px 16px;
      font-size: 13px;
      font-family: inherit;
      cursor: pointer;
      transition: background-color 0.2s, border-color 0.2s, color 0.2s;
    }

    .comp-cloudflare-error-page .cf-btn:hover {
      background-color: rgb(50, 94, 154);
      color: rgb(205, 221, 243);
      border-color: rgb(50, 94, 154);
    }

    .comp-cloudflare-error-page .cf-btn:focus {
      background-color: rgb(0, 54, 129);
      color: rgb(255, 255, 255);
      outline: 1px solid rgb(16, 16, 16);
    }

    .comp-cloudflare-error-page .cf-footer {
      margin-top: 60px;
      padding-top: 20px;
      border-top: 1px solid var(--color-border);
      text-align: center;
      font-size: 13px;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error-page .cf-btn-text {
      background: none;
      border: none;
      padding: 0;
      color: var(--color-link);
      font-size: 13px;
      font-family: inherit;
      cursor: pointer;
      transition: color 0.15s cubic-bezier(0, 0, 0.2, 1);
    }

    .comp-cloudflare-error-page .cf-btn-text:hover {
      color: rgb(220, 112, 24);
    }

    .comp-cloudflare-error-page .cf-btn-text:focus {
      color: rgb(238, 115, 10);
      outline: 1px solid rgb(16, 16, 16);
    }

    @media (max-width: 768px) {
      .comp-cloudflare-error-page .cf-h1 {
        font-size: 30px;
        line-height: 39px;
      }
      .comp-cloudflare-error-page .cf-title-row {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }
      .comp-cloudflare-error-page .cf-subtitle {
        font-size: 24px;
        line-height: 32px;
      }
      .comp-cloudflare-error-page .cf-feedback {
        margin-top: 60px;
        flex-direction: column;
        gap: 12px;
      }
      .comp-cloudflare-error-page .cf-footer {
        margin-top: 40px;
        line-height: 1.8;
      }
    }
  </style>
  <div class="cf-container">
    <header class="cf-header">
      <div class="cf-title-row">
        <h1 class="cf-h1">Error 1001</h1>
        <span class="cf-ray-id-top">Ray ID: a0fa575e0cf51a68 &bull;</span>
      </div>
      <div class="cf-date-time">2026-06-22 09:49:08 UTC</div>
      <div class="cf-subtitle">DNS resolution error</div>
    </header>

    <main class="cf-main">
      <h2 class="cf-h2">What happened?</h2>
      <p class="cf-p">You've requested a page on a website (www.example-website.com) that is on the <a href="#" class="cf-link">Cloudflare</a> network. Cloudflare is currently unable to resolve your requested domain (www.example-website.com). There are two potential causes of this:</p>
      
      <ul class="cf-list">
        <li class="cf-list-item"><strong class="cf-strong">Most likely:</strong> if the owner just signed up for Cloudflare it can take a few minutes for the website's information to be distributed to our global network.</li>
        <li class="cf-list-item"><strong class="cf-strong">Less likely:</strong> something is wrong with this site's configuration. Usually this happens when accounts have been signed up with a partner organization (e.g., a hosting provider) and the provider's DNS fails.</li>
      </ul>
      
      <p class="cf-p cf-p-break">Please see <a href="#" class="cf-link">https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1001/</a> for more details.</p>
    </main>

    <div class="cf-feedback">
      <span class="cf-feedback-text">Was this page helpful?</span>
      <button class="cf-btn">Yes</button>
      <button class="cf-btn">No</button>
    </div>

    <footer class="cf-footer">
      Cloudflare Ray ID: <strong class="cf-strong">a0fa575e0cf51a68</strong> &bull; Your IP: <button class="cf-btn-text">Click to reveal</button> &bull; Performance &amp; security by <a href="#" class="cf-link">Cloudflare</a>
    </footer>
  </div>
</div>
```

---

## Page: Wide-Dark.Png

### Cloudflare Error Page
- **Category:** Error Page
- **Position:** full page
- **Conversion Function:** information, navigation
- **Tags:** error-1001, cloudflare, dns-error, responsive, standalone
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-cloudflare-error">
  <style>
    .comp-cloudflare-error {
      --color-text-main: #404040;
      --color-text-muted: #999999;
      --color-link: #2f7bbf;
      --color-link-hover: #e98a2a;
      --color-primary: #0051c3;
      --color-button-border: #0045a6;
      --color-button-hover-text: #cdddf3;
      --color-button-hover-bg: #325e9a;
      --color-reveal-hover: #dc7018;
      --color-border: #ebebeb;
      --color-bg: #ffffff;
      
      --font-sans: 'Arial', system-ui, -apple-system, sans-serif;
      --font-mono: 'monaco', ui-monospace, SFMono-Regular, monospace;
      
      font-family: var(--font-sans);
      color: var(--color-text-main);
      background-color: var(--color-bg);
      padding: 60px 20px;
      display: flex;
      justify-content: center;
      line-height: 1.5;
      min-height: 100vh;
      box-sizing: border-box;
    }

    .comp-cloudflare-error *, .comp-cloudflare-error *::before, .comp-cloudflare-error *::after {
      box-sizing: inherit;
    }

    .comp-cloudflare-error__container {
      max-width: 960px;
      width: 100%;
      margin: 0 auto;
    }

    .comp-cloudflare-error__content-wrapper {
      max-width: 650px;
    }

    .comp-cloudflare-error__header {
      margin-bottom: 40px;
    }

    .comp-cloudflare-error__title-row {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 16px;
      margin-bottom: 8px;
    }

    .comp-cloudflare-error__h1 {
      font-size: 60px;
      font-weight: 300;
      line-height: 1.25;
      margin: 0;
      color: var(--color-text-main);
      letter-spacing: normal;
    }

    .comp-cloudflare-error__meta {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error__subtitle {
      font-size: 30px;
      font-weight: 300;
      line-height: 1.3;
      margin: 0;
      color: var(--color-text-muted);
    }

    .comp-cloudflare-error__content {
      margin-bottom: 60px;
    }

    .comp-cloudflare-error__h2 {
      font-size: 30px;
      font-weight: 300;
      line-height: 1.3;
      margin: 0 0 20px 0;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error__p {
      font-size: 15px;
      margin: 0 0 16px 0;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error__ul {
      font-size: 15px;
      margin: 0 0 16px 0;
      padding-left: 24px;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error__li {
      margin-bottom: 12px;
    }

    .comp-cloudflare-error__link {
      color: var(--color-link);
      text-decoration: none;
      transition: color 0.15s cubic-bezier(0, 0, 0.2, 1), border-color 0.15s cubic-bezier(0, 0, 0.2, 1);
    }

    .comp-cloudflare-error__link:hover {
      color: var(--color-link-hover);
      text-decoration: underline;
    }

    .comp-cloudflare-error__feedback {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      margin-top: 80px;
      margin-bottom: 40px;
      font-size: 15px;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error__button {
      background-color: var(--color-bg);
      color: var(--color-primary);
      border: 1px solid var(--color-button-border);
      border-radius: 4px;
      padding: 8px 16px;
      font-size: 13px;
      font-family: var(--font-sans);
      cursor: pointer;
      transition: background-color 0.2s, border-color 0.2s, color 0.2s;
    }

    .comp-cloudflare-error__button:hover {
      color: var(--color-button-hover-text);
      background-color: var(--color-button-hover-bg);
      border-color: var(--color-button-hover-text);
    }

    .comp-cloudflare-error__footer {
      border-top: 1px solid var(--color-border);
      padding-top: 24px;
      text-align: center;
      font-size: 13px;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error__footer-btn {
      color: var(--color-primary);
      text-decoration: none;
      background: none;
      border: none;
      padding: 0;
      font: inherit;
      cursor: pointer;
      transition: color 0.15s cubic-bezier(0, 0, 0.2, 1);
    }
    
    .comp-cloudflare-error__footer-btn:hover {
      color: var(--color-reveal-hover);
      text-decoration: underline;
    }

    .comp-cloudflare-error__footer-link {
      color: var(--color-primary);
      text-decoration: none;
      transition: color 0.15s cubic-bezier(0, 0, 0.2, 1);
    }

    .comp-cloudflare-error__footer-link:hover {
      color: var(--color-reveal-hover);
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      .comp-cloudflare-error {
        padding: 40px 16px;
      }
      .comp-cloudflare-error__h1 {
        font-size: 30px;
        line-height: 1.3;
      }
      .comp-cloudflare-error__subtitle {
        font-size: 20px;
      }
      .comp-cloudflare-error__h2 {
        font-size: 24px;
      }
      .comp-cloudflare-error__title-row {
        flex-direction: column;
        gap: 8px;
      }
      .comp-cloudflare-error__feedback {
        flex-direction: column;
        gap: 12px;
      }
      .comp-cloudflare-error__footer {
        line-height: 1.8;
      }
    }
  </style>

  <div class="comp-cloudflare-error__container">
    <div class="comp-cloudflare-error__content-wrapper">
      <div class="comp-cloudflare-error__header">
        <div class="comp-cloudflare-error__title-row">
          <h1 class="comp-cloudflare-error__h1">Error 1001</h1>
          <span class="comp-cloudflare-error__meta">Ray ID: a0fa57796fdeacc5 &bull; 2026-06-22 09:49:12 UTC</span>
        </div>
        <h2 class="comp-cloudflare-error__subtitle">DNS resolution error</h2>
      </div>

      <div class="comp-cloudflare-error__content">
        <h2 class="comp-cloudflare-error__h2">What happened?</h2>
        <p class="comp-cloudflare-error__p">
          You've requested a page on a website (www.[company-domain].com) that is on the <a href="#" class="comp-cloudflare-error__link">Cloudflare</a> network. Cloudflare is currently unable to resolve your requested domain (www.[company-domain].com). There are two potential causes of this:
        </p>
        <ul class="comp-cloudflare-error__ul">
          <li class="comp-cloudflare-error__li"><strong>Most likely:</strong> if the owner just signed up for Cloudflare it can take a few minutes for the website's information to be distributed to our global network.</li>
          <li class="comp-cloudflare-error__li"><strong>Less likely:</strong> something is wrong with this site's configuration. Usually this happens when accounts have been signed up with a partner organization (e.g., a hosting provider) and the provider's DNS fails.</li>
        </ul>
        <p class="comp-cloudflare-error__p">
          Please see <a href="#" class="comp-cloudflare-error__link">https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1001/</a> for more details.
        </p>
      </div>
    </div>

    <div class="comp-cloudflare-error__feedback">
      <span>Was this page helpful?</span>
      <button class="comp-cloudflare-error__button">Yes</button>
      <button class="comp-cloudflare-error__button">No</button>
    </div>

    <div class="comp-cloudflare-error__footer">
      Cloudflare Ray ID: <strong>a0fa57796fdeacc5</strong> &bull; Your IP: <button class="comp-cloudflare-error__footer-btn">Click to reveal</button> &bull; Performance &amp; security by <a href="#" class="comp-cloudflare-error__footer-link">Cloudflare</a>
    </div>
  </div>
</div>
```

---

## Page: Wide-Light.Png

### Cloudflare Error Page
- **Category:** Error Page
- **Position:** full page
- **Conversion Function:** education, navigation
- **Tags:** error-1001, cloudflare, responsive, feedback-widget
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-cloudflare-error">
  <style>
    .comp-cloudflare-error {
      /* Colors */
      --color-primary: #0051c3;
      --color-accent: #0045a6;
      --color-text-main: #404040;
      --color-text-muted: #999999;
      --color-link: #2f7bbf;
      --color-border: #ebebeb;
      
      /* Typography */
      --font-sans: 'Arial', system-ui, -apple-system, sans-serif;
      --font-mono: 'monaco', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      
      font-family: var(--font-sans);
      color: var(--color-text-main);
      background-color: #ffffff;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      padding: 60px 20px;
      box-sizing: border-box;
    }

    .comp-cloudflare-error * {
      box-sizing: border-box;
    }

    .comp-cloudflare-error .error-container {
      max-width: 960px;
      width: 100%;
    }

    .comp-cloudflare-error .error-header {
      margin-bottom: 50px;
    }

    .comp-cloudflare-error .title-row {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 15px;
      margin-bottom: 5px;
    }

    .comp-cloudflare-error h1 {
      font-size: 60px;
      font-weight: 300;
      line-height: 75px;
      color: var(--color-text-main);
      margin: 0;
    }

    .comp-cloudflare-error .meta-info {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--color-text-muted);
    }

    .comp-cloudflare-error .subtitle {
      font-size: 30px;
      font-weight: 300;
      line-height: 39px;
      color: var(--color-text-muted);
      margin: 0;
    }

    .comp-cloudflare-error .error-content {
      margin-bottom: 80px;
      max-width: 650px; /* Constrains text width for readability */
    }

    .comp-cloudflare-error h2 {
      font-size: 30px;
      font-weight: 300;
      line-height: 39px;
      color: var(--color-text-main);
      margin: 0 0 20px 0;
    }

    .comp-cloudflare-error p {
      font-size: 15px;
      font-weight: 400;
      line-height: 1.5;
      margin: 0 0 15px 0;
    }

    .comp-cloudflare-error a {
      color: var(--color-link);
      text-decoration: none;
      transition: color 0.15s, border-color 0.15s;
    }

    .comp-cloudflare-error a:hover {
      color: #e98a2a;
    }

    .comp-cloudflare-error ul {
      font-size: 15px;
      line-height: 1.5;
      padding-left: 40px;
      margin: 0 0 20px 0;
    }

    .comp-cloudflare-error li {
      margin-bottom: 10px;
    }

    .comp-cloudflare-error strong {
      font-weight: 600;
    }

    .comp-cloudflare-error .support-link {
      word-break: break-all;
    }

    .comp-cloudflare-error .error-footer {
      margin-top: 60px;
    }

    .comp-cloudflare-error .feedback-section {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
      margin-bottom: 30px;
      font-size: 13px;
    }

    .comp-cloudflare-error .btn-outline {
      background-color: #ffffff;
      color: var(--color-primary);
      border: 1px solid var(--color-accent);
      border-radius: 4px;
      padding: 8px 16px;
      font-size: 13px;
      font-family: var(--font-sans);
      cursor: pointer;
      transition: background-color 0.2s, border-color 0.2s, color 0.2s;
    }

    .comp-cloudflare-error .btn-outline:hover {
      background-color: #325e9a;
      color: #cdddf3;
      border-color: #cdddf3;
    }

    .comp-cloudflare-error .btn-outline:focus {
      background-color: #003681;
      color: #ffffff;
      outline: 1px solid #101010;
    }

    .comp-cloudflare-error .divider {
      border: none;
      border-top: 1px solid var(--color-border);
      margin: 0 0 25px 0;
      width: 100%;
    }

    .comp-cloudflare-error .footer-meta {
      text-align: center;
      font-size: 13px;
      color: var(--color-text-main);
    }

    .comp-cloudflare-error .btn-link {
      background: none;
      border: none;
      color: var(--color-primary);
      font-size: 13px;
      font-family: var(--font-sans);
      padding: 0;
      cursor: pointer;
      text-decoration: none;
      transition: color 0.15s;
    }

    .comp-cloudflare-error .btn-link:hover {
      color: #dc7018;
    }

    @media (max-width: 768px) {
      .comp-cloudflare-error {
        padding: 40px 15px;
      }
      .comp-cloudflare-error h1 {
        font-size: 30px;
        line-height: 39px;
      }
      .comp-cloudflare-error .title-row {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }
      .comp-cloudflare-error .subtitle {
        font-size: 22px;
        line-height: 30px;
      }
      .comp-cloudflare-error h2 {
        font-size: 24px;
        line-height: 32px;
      }
      .comp-cloudflare-error .error-content {
        max-width: 100%;
      }
      .comp-cloudflare-error .meta-info {
        font-size: 11px;
      }
    }
  </style>

  <div class="error-container">
    <header class="error-header">
      <div class="title-row">
        <h1>Error 1001</h1>
        <span class="meta-info">Ray ID: a0fa57742c0057d4 • 2026-06-22 09:49:11 UTC</span>
      </div>
      <p class="subtitle">DNS resolution error</p>
    </header>

    <section class="error-content">
      <h2>What happened?</h2>
      <p>You've requested a page on a website (www.example.com) that is on the <a href="#">Cloudflare</a> network. Cloudflare is currently unable to resolve your requested domain (www.example.com). There are two potential causes of this:</p>
      <ul>
        <li><strong>Most likely:</strong> if the owner just signed up for Cloudflare it can take a few minutes for the website's information to be distributed to our global network.</li>
        <li><strong>Less likely:</strong> something is wrong with this site's configuration. Usually this happens when accounts have been signed up with a partner organization (e.g., a hosting provider) and the provider's DNS fails.</li>
      </ul>
      <p class="support-link">Please see <a href="#">https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1001/</a> for more details.</p>
    </section>

    <footer class="error-footer">
      <div class="feedback-section">
        <span>Was this page helpful?</span>
        <button class="btn-outline">Yes</button>
        <button class="btn-outline">No</button>
      </div>
      <hr class="divider" />
      <div class="footer-meta">
        Cloudflare Ray ID: <strong>a0fa57742c0057d4</strong> • Your IP: <button class="btn-link">Click to reveal</button> • Performance & security by <a href="#">Cloudflare</a>
      </div>
    </footer>
  </div>
</div>
```