# Reconstructed assets for gaf-com (10 pages)

## Page: Desktop-Dark.Png

### Error Message Block
- **Category:** Error Page
- **Position:** full page
- **Conversion Function:** system status
- **Tags:** error, access-denied, plain-text, system-message
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-error-message">
  <style>
    .comp-error-message {
      /* Design Tokens */
      --color-neutral-50: #000000;
      --color-text: #000000;
      --bg-color: #ffffff;
      --font-serif: 'Times New Roman', Times, serif;
      --font-size-32: 32px;
      --font-size-16: 16px;
      --spacing-8: 8px;

      /* Component Base Styles */
      font-family: var(--font-serif);
      color: var(--color-text);
      background-color: var(--bg-color);
      padding: var(--spacing-8);
      min-height: 100vh;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .comp-error-message h1 {
      font-size: var(--font-size-32);
      font-weight: 700;
      margin-top: 0;
      margin-bottom: 16px;
      line-height: normal;
    }

    .comp-error-message p {
      font-size: var(--font-size-16);
      font-weight: 400;
      margin-top: 0;
      margin-bottom: 16px;
      line-height: normal;
    }
  </style>
  
  <h1>Access Denied</h1>
  <p>You don't have permission to access "http://www.[Company Domain].com/" on this server.</p>
  <p>Reference #[Reference ID]</p>
  <p>https://[Error Tracking Domain]/[Reference ID]</p>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #000000`, `--bg-color: #ffffff`
- Spacing: `padding: 8px`, `margin-bottom: 16px`
- Typography: `--font-size-32: 32px`, `--font-size-16: 16px`, `font-weight: 700`, `font-weight: 400`, `font-family: 'Times New Roman'`

---

## Page: Desktop-Light.Png

### Access Denied Error Page
- **Category:** Error Page
- **Position:** full page
- **Conversion Function:** none (system error)
- **Tags:** error-page, unstyled, system-message, text-only
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-access-denied-error">
  <style>
    .comp-access-denied-error {
      /* Design Tokens */
      --color-text: #000000;
      --bg-color: #ffffff;
      --font-family: 'Times New Roman', serif;
      --font-size-h1: 32px;
      --font-size-body: 16px;
      --font-weight-bold: 700;
      --font-weight-regular: 400;
      
      /* Base Styles */
      font-family: var(--font-family);
      color: var(--color-text);
      background-color: var(--bg-color);
      padding: 8px; /* Standard unstyled browser body margin approximation */
      min-height: 100vh;
      box-sizing: border-box;
    }

    .comp-access-denied-error h1 {
      font-size: var(--font-size-h1);
      font-weight: var(--font-weight-bold);
      margin-top: 0.67em;
      margin-bottom: 0.67em;
      line-height: normal;
    }

    .comp-access-denied-error p {
      font-size: var(--font-size-body);
      font-weight: var(--font-weight-regular);
      margin-top: 1em;
      margin-bottom: 1em;
      line-height: normal;
    }
  </style>

  <h1>Access Denied</h1>
  
  <p>You don't have permission to access "http://www.example.com/" on this server.</p>
  
  <p>Reference #18.111bd017.1782120656.f48b1be</p>
  
  <p>https://errors.cdn-provider.net/18.111bd017.1782120656.f48b1be</p>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #000000`, `--bg-color: #ffffff`
- Spacing: Standard browser default em-based margins for `h1` and `p`, `8px` padding on container.
- Typography: `--font-family: 'Times New Roman', serif`, `--font-size-h1: 32px`, `--font-size-body: 16px`

---

## Page: Full-Page.Png

### Access Denied Error Page
- **Category:** Error Page
- **Position:** full page
- **Conversion Function:** none (technical error)
- **Tags:** error-page, waf-block, access-denied, plain-text
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-access-denied-page">
  <style>
    .comp-access-denied-page {
      --color-text: #000000;
      --color-bg: #ffffff;
      --font-sans: 'Times New Roman', Times, serif;
      --font-size-32: 32px;
      --font-size-16: 16px;
      
      font-family: var(--font-sans);
      color: var(--color-text);
      background-color: var(--color-bg);
      padding: 8px; /* Standard browser default body margin approximation */
      min-height: 100vh;
      box-sizing: border-box;
    }

    .comp-access-denied-page h1 {
      font-size: var(--font-size-32);
      font-weight: 700;
      line-height: normal;
      margin-top: 0.67em;
      margin-bottom: 0.67em;
    }

    .comp-access-denied-page p {
      font-size: var(--font-size-16);
      font-weight: 400;
      line-height: normal;
      margin-top: 1em;
      margin-bottom: 1em;
    }
  </style>
  
  <h1>Access Denied</h1>
  
  <p>You don't have permission to access "http://www.[Company Domain].com/" on this server.</p>
  
  <p>Reference #18.241bd017.1782120649.755aefe</p>
  
  <p>https://errors.edgesuite.net/18.241bd017.1782120649.755aefe</p>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #000000`, `--color-bg: #ffffff`
- Spacing: Standard browser default margins (`1em`, `0.67em`, `8px` padding wrapper)
- Typography: `--font-sans: 'Times New Roman'`, `--font-size-32: 32px`, `--font-size-16: 16px`, `font-weight: 700` (h1), `font-weight: 400` (p)

---

## Page: Home

### Access Denied Error Page
- **Category:** Error Page
- **Position:** full page
- **Conversion Function:** none
- **Tags:** error-page, waf-block, plain-text, system-message
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-access-denied-error">
  <style>
    .comp-access-denied-error {
      /* Design Tokens */
      --color-text: #000000;
      --bg-color: #ffffff;
      --font-family: 'Times New Roman', Times, serif;
      --font-size-32: 32px;
      --font-size-16: 16px;
      --spacing-8: 8px;

      /* Component Base Styles */
      font-family: var(--font-family);
      color: var(--color-text);
      background-color: var(--bg-color);
      padding: var(--spacing-8);
      box-sizing: border-box;
      min-height: 100vh;
      width: 100%;
      margin: 0;
    }

    .comp-access-denied-error h1 {
      font-size: var(--font-size-32);
      font-weight: 700;
      line-height: normal;
      margin-top: 0;
      margin-bottom: 16px;
    }

    .comp-access-denied-error p {
      font-size: var(--font-size-16);
      font-weight: 400;
      line-height: normal;
      margin-top: 0;
      margin-bottom: 16px;
    }

    /* Mobile adjustments (though plain text is inherently responsive) */
    @media (max-width: 768px) {
      .comp-access-denied-error {
        padding: var(--spacing-8);
      }
    }
  </style>

  <h1>Access Denied</h1>
  <p>You don't have permission to access "http://www.[Company Domain].com/" on this server.</p>
  <p>Reference #18.241bd017.1782110667.73feb64</p>
  <p>https://errors.edgesuite.net/18.241bd017.1782110667.73feb64</p>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #000000`, `--bg-color: #ffffff`
- Spacing: `--spacing-8: 8px`, `margin-bottom: 16px`
- Typography: `--font-size-32: 32px`, `--font-size-16: 16px`, `--font-family: 'Times New Roman', Times, serif`

---

## Page: Mobile-Dark.Png

### Access Denied Error Page
- **Category:** Error Page
- **Position:** full page
- **Conversion Function:** none (error state)
- **Tags:** error, access-denied, system-message, plain-text
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-access-denied">
  <style>
    .comp-access-denied {
      --color-text: #000000;
      --font-family: 'Times New Roman', Times, serif;
      --font-size-h1: 32px;
      --font-size-body: 16px;
      
      font-family: var(--font-family);
      color: var(--color-text);
      background-color: #ffffff;
      padding: 8px; /* Minimal padding to mimic raw browser render */
      box-sizing: border-box;
      width: 100%;
      min-height: 100vh;
    }

    .comp-access-denied h1 {
      font-size: var(--font-size-h1);
      font-weight: 700;
      margin-top: 8px;
      margin-bottom: 24px;
      line-height: normal;
    }

    .comp-access-denied p {
      font-size: var(--font-size-body);
      font-weight: 400;
      margin-top: 0;
      margin-bottom: 16px;
      line-height: normal;
    }
  </style>
  
  <h1>Access Denied</h1>
  <p>You don't have permission to access<br>"http://www.[Company Name].com/" on this server.</p>
  <p>Reference #[Reference Number]</p>
  <p>https://errors.[CDN Provider].net/[Reference Number]</p>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #000000`
- Spacing: `margin-bottom: 24px` (H1), `margin-bottom: 16px` (Paragraphs)
- Typography: `font-family: 'Times New Roman'`, `font-size: 32px` (H1), `font-size: 16px` (Body), `font-weight: 700` (H1), `font-weight: 400` (Body)

---

## Page: Mobile-Light.Png

### Access Denied Error Page
- **Category:** Error Page
- **Position:** full page
- **Conversion Function:** none
- **Tags:** error, access-denied, system-message, plain-text
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-access-denied-error">
  <style>
    .comp-access-denied-error {
      /* Design Tokens */
      --color-text: #000000;
      --font-family: 'Times New Roman', serif;
      --font-size-h1: 32px;
      --font-size-body: 16px;
      
      /* Component Styles */
      font-family: var(--font-family);
      color: var(--color-text);
      background-color: #ffffff;
      padding: 8px;
      box-sizing: border-box;
      width: 100%;
      min-height: 100vh;
    }

    .comp-access-denied-error h1 {
      font-size: var(--font-size-h1);
      font-weight: 700;
      margin: 0 0 24px 0;
      line-height: normal;
    }

    .comp-access-denied-error p {
      font-size: var(--font-size-body);
      font-weight: 400;
      margin: 0 0 24px 0;
      line-height: 1.2;
    }
  </style>
  
  <h1>Access Denied</h1>
  
  <p>
    You don't have permission to access<br>
    "http://www.[Company Name].com/" on this server.
  </p>
  
  <p>Reference #18.111bd017.1782120652.f48b118</p>
  
  <p>https://errors.edgesuite.net/18.111bd017.1782120652.f48b118</p>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #000000`
- Typography: `font-family: 'Times New Roman', serif`, `font-size: 32px` (h1), `font-size: 16px` (body)
- Spacing: `margin-bottom: 24px` for block elements

---

## Page: Tablet-Dark.Png

### Access Denied Error Page
- **Category:** Error Page
- **Position:** full page
- **Conversion Function:** system-message
- **Tags:** error, access-denied, plain-text, server-response
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-access-denied-error">
  <style>
    /* ALL CSS for this component goes here — scoped under .comp-access-denied-error */
    .comp-access-denied-error {
      --color-text: #000000;
      --bg-color: #ffffff;
      --font-family: 'Times New Roman', Times, serif;
      --font-size-h1: 32px;
      --font-size-body: 16px;

      background-color: var(--bg-color);
      color: var(--color-text);
      font-family: var(--font-family);
      padding: 8px; /* Approximate default browser margin/padding for unstyled pages */
      min-height: 100vh;
      box-sizing: border-box;
      display: block;
    }

    .comp-access-denied-error h1 {
      font-size: var(--font-size-h1);
      font-weight: 700;
      margin: 0.67em 0;
      line-height: normal;
    }

    .comp-access-denied-error p {
      font-size: var(--font-size-body);
      font-weight: 400;
      margin: 1em 0;
      line-height: normal;
    }

    @media (max-width: 768px) {
      .comp-access-denied-error {
        padding: 8px;
      }
    }
  </style>
  
  <h1>Access Denied</h1>
  <p>You don't have permission to access "http://www.[CompanyDomain].com/" on this server.</p>
  <p>Reference #[Reference Number]</p>
  <p>https://errors.edgesuite.net/[Reference Number]</p>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #000000`, `--bg-color: #ffffff`
- Spacing: `padding: 8px`, `margin: 0.67em 0` (h1), `margin: 1em 0` (p)
- Typography: `font-family: 'Times New Roman'`, `font-size: 32px` (h1), `font-size: 16px` (body), `font-weight: 700` (h1), `font-weight: 400` (body)

---

## Page: Tablet-Light.Png

### Error Page
- **Category:** Error Page
- **Position:** full page
- **Conversion Function:** none
- **Tags:** error, access-denied, generic, system-message
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-error-page">
  <style>
    .comp-error-page {
      /* Design Tokens */
      --color-text: #000000;
      --bg-color: #ffffff;
      --font-family: 'Times New Roman', Times, serif;
      --font-size-h1: 32px;
      --font-size-body: 16px;

      /* Component Styles */
      background-color: var(--bg-color);
      color: var(--color-text);
      font-family: var(--font-family);
      padding: 8px; /* Mimics default browser body margin */
      min-height: 100vh;
      box-sizing: border-box;
    }

    .comp-error-page h1 {
      font-size: var(--font-size-h1);
      font-weight: 700;
      margin-top: 0; /* Tight to the top as seen in screenshot */
      margin-bottom: 16px;
      line-height: normal;
    }

    .comp-error-page p {
      font-size: var(--font-size-body);
      margin-top: 0;
      margin-bottom: 16px;
      line-height: normal;
    }
  </style>
  
  <h1>Access Denied</h1>
  <p>You don't have permission to access "http://www.[Company Name].com/" on this server.</p>
  <p>Reference #18.111bd017.1782120654.f48b14d</p>
  <p>https://errors.edgesuite.net/18.111bd017.1782120654.f48b14d</p>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #000000`, `--bg-color: #ffffff`
- Typography: `--font-family: 'Times New Roman'`, `--font-size-h1: 32px`, `--font-size-body: 16px`
- Spacing: `padding: 8px`, `margin-bottom: 16px`

---

## Page: Wide-Dark.Png

### Error Message
- **Category:** System Error Page
- **Position:** Full Page
- **Conversion Function:** System Feedback
- **Tags:** error, access-denied, system-message, plain-text
- **Reusability:** Low

**Reconstructed HTML:**
```html
<div class="comp-error-page">
  <style>
    .comp-error-page {
      --color-text: #000000;
      --color-bg: #ffffff;
      --font-family: 'Times New Roman', serif;
      --font-size-h1: 32px;
      --font-size-body: 16px;
      
      font-family: var(--font-family);
      color: var(--color-text);
      background-color: var(--color-bg);
      padding: 8px; /* Standard browser default body margin */
      min-height: 100vh;
      box-sizing: border-box;
    }

    .comp-error-page h1 {
      font-size: var(--font-size-h1);
      font-weight: 700;
      margin: 0 0 18px 0;
      line-height: normal;
    }

    .comp-error-page p {
      font-size: var(--font-size-body);
      font-weight: 400;
      margin: 0 0 14px 0;
      line-height: normal;
    }
  </style>
  
  <h1>Access Denied</h1>
  <p>You don't have permission to access "http://www.[Company Name].com/" on this server.</p>
  <p>Reference #[Reference Number]</p>
  <p>https://errors.edgesuite.net/[Reference Number]</p>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #000000`, `--color-bg: #ffffff`
- Spacing: `padding: 8px`, `margin-bottom: 18px` (h1), `margin-bottom: 14px` (p)
- Typography: `font-family: 'Times New Roman', serif`, `font-size: 32px` (h1), `font-size: 16px` (body), `font-weight: 700` (h1), `font-weight: 400` (body)

---

## Page: Wide-Light.Png

### Error Page
- **Category:** System Message
- **Position:** full page
- **Conversion Function:** navigation
- **Tags:** error, access-denied, system-message, plain-text
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="comp-error-page">
  <style>
    .comp-error-page {
      --color-text: #000000;
      --font-family: 'Times New Roman', serif;
      --font-size-32: 32px;
      --font-size-16: 16px;
      --spacing-8: 8px;

      font-family: var(--font-family);
      color: var(--color-text);
      background-color: #ffffff;
      padding: var(--spacing-8);
      min-height: 100vh;
      box-sizing: border-box;
    }
    
    .comp-error-page h1 {
      font-size: var(--font-size-32);
      font-weight: 700;
      margin-top: 10px;
      margin-bottom: 20px;
      line-height: normal;
    }
    
    .comp-error-page p {
      font-size: var(--font-size-16);
      font-weight: 400;
      margin-top: 0;
      margin-bottom: 16px;
      line-height: normal;
    }
  </style>
  
  <h1>Access Denied</h1>
  <p>You don't have permission to access "http://www.[company].com/" on this server.</p>
  <p>Reference #18.111bd017.1782120658.f48b1fa</p>
  <p>https://errors.edgesuite.net/18.111bd017.1782120658.f48b1fa</p>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #000000`
- Spacing: `--spacing-8: 8px`
- Typography: `--font-size-32: 32px`, `--font-size-16: 16px`, `--font-family: 'Times New Roman'`