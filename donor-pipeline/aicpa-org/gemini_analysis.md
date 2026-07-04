# Reconstructed assets for aicpa-org (17 pages)

## Page: Button-Default-0.Png

### Nav Dropdown Trigger
- **Category:** Navigation
- **Position:** Header / Nav bar
- **Conversion Function:** Navigation
- **Tags:** dropdown-trigger, navigation, menu-item, header-link
- **Reusability:** High

**Reconstructed HTML:**
```html
<div class="comp-nav-dropdown-trigger">
  <style>
    .comp-nav-dropdown-trigger {
      /* Extracted from interaction states in design language */
      --nav-text-color: rgb(40, 41, 55); 
      --nav-icon-color: rgb(114, 36, 108); 
      --nav-font-family: 'Times New Roman', Times, serif;
      --nav-font-size: 24px; /* Scaled to match visual proportion of the crop */
      --nav-gap: 6px;
      
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .comp-nav-dropdown-trigger .nav-button {
      display: inline-flex;
      align-items: center;
      gap: var(--nav-gap);
      background: transparent;
      border: none;
      padding: 0;
      margin: 0;
      font-family: var(--nav-font-family);
      font-size: var(--nav-font-size);
      color: var(--nav-text-color);
      cursor: pointer;
      text-decoration: none;
      line-height: 1;
      transition: all 0.2s ease;
    }

    .comp-nav-dropdown-trigger .nav-button:hover {
      text-decoration: underline;
    }

    .comp-nav-dropdown-trigger .nav-icon {
      color: var(--nav-icon-color);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 2px; /* Optical baseline adjustment */
    }

    .comp-nav-dropdown-trigger .nav-icon svg {
      width: 14px;
      height: 9px;
      display: block;
    }
  </style>

  <button class="nav-button" aria-haspopup="true" aria-expanded="false">
    <span class="nav-text">Membership</span>
    <span class="nav-icon" aria-hidden="true">
      <svg viewBox="0 0 14 9" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 2L7 7L12 2" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </span>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--nav-text-color: rgb(40, 41, 55)`, `--nav-icon-color: rgb(114, 36, 108)`
- Spacing: `gap: 6px`
- Typography: `font-family: 'Times New Roman', Times, serif`, `font-size: 24px`

---

## Page: Button-Default-1.Png

### Dropdown Trigger
- **Category:** Navigation
- **Position:** header / navigation bar
- **Conversion Function:** navigation
- **Tags:** dropdown-toggle, nav-link, interactive
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-dropdown-trigger">
  <style>
    .comp-dropdown-trigger {
      /* Colors extracted from visual evidence and design language summary */
      --text-color: #123c6d; 
      --icon-color: #72246c; 
      --font-family: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-family);
      font-size: 26px; /* Scaled to match visual weight of the crop */
      color: var(--text-color);
      cursor: pointer;
      line-height: 1;
      padding: 4px 8px;
      background: transparent;
      border: none;
      transition: opacity 0.2s ease;
    }

    .comp-dropdown-trigger:hover,
    .comp-dropdown-trigger:focus {
      opacity: 0.8;
      outline: none;
    }

    .comp-dropdown-trigger .text {
      font-weight: 400;
      letter-spacing: -0.2px;
    }

    .comp-dropdown-trigger .icon {
      color: var(--icon-color);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 2px; /* Optical alignment with baseline */
    }

    .comp-dropdown-trigger svg {
      width: 16px;
      height: 16px;
    }
  </style>
  
  <button class="comp-dropdown-trigger" aria-haspopup="true" aria-expanded="false">
    <span class="text">Candidates</span>
    <span class="icon" aria-hidden="true">
      <svg viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 2L9 9L16 2" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </span>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--text-color: #123c6d`, `--icon-color: #72246c`
- Spacing: `gap: 8px`, `padding: 4px 8px`
- Typography: `font-size: 26px`, `font-weight: 400`

---

## Page: Button-Default-2.Png

### Nav Dropdown Trigger
- **Category:** Navigation
- **Position:** Header / Above fold
- **Conversion Function:** Navigation
- **Tags:** dropdown-trigger, nav-link, icon-right, desktop-nav
- **Reusability:** High

**Reconstructed HTML:**
```html
<div class="comp-nav-dropdown-trigger">
  <style>
    .comp-nav-dropdown-trigger {
      /* Design Tokens extracted from interaction states and visual inspection */
      --text-color: rgb(40, 41, 55);
      --icon-color: rgb(114, 36, 108);
      --font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      --font-size: 18px; /* Slightly larger than base 16px for nav prominence */
      --gap: 6px;
      
      display: inline-block;
    }

    .comp-nav-dropdown-trigger .trigger-button {
      display: inline-flex;
      align-items: center;
      gap: var(--gap);
      background: transparent;
      border: none;
      padding: 0;
      margin: 0;
      cursor: pointer;
      font-family: var(--font-family);
      font-size: var(--font-size);
      color: var(--text-color);
      text-decoration: none;
      transition: all 0.2s ease;
    }

    .comp-nav-dropdown-trigger .trigger-button:hover {
      text-decoration: underline;
    }

    .comp-nav-dropdown-trigger .label {
      font-weight: 400;
      line-height: normal;
      letter-spacing: normal;
    }

    .comp-nav-dropdown-trigger .chevron-icon {
      width: 14px;
      height: 14px;
      flex-shrink: 0;
      /* Slight nudge down to perfectly optically align with text baseline/cap-height */
      margin-top: 2px; 
    }

    .comp-nav-dropdown-trigger .chevron-icon path {
      stroke: var(--icon-color);
      stroke-width: 2.5;
      stroke-linecap: round;
      stroke-linejoin: round;
      fill: none;
    }
  </style>

  <button class="trigger-button" aria-haspopup="true" aria-expanded="false">
    <span class="label">Resources</span>
    <svg class="chevron-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M5 9l7 6 7-6" />
    </svg>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--text-color: rgb(40, 41, 55)`, `--icon-color: rgb(114, 36, 108)`
- Spacing: `gap: 6px`
- Typography: `font-family: 'Roboto', sans-serif`, `font-size: 18px`, `font-weight: 400`

---

## Page: Button-Default-Medium-0.Png

### Button - Log In
- **Category:** Button
- **Position:** Isolated Component
- **Conversion Function:** navigation, direct-response
- **Tags:** button, login, primary-action, interactive
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-login">
  <style>
    .comp-button-login {
      --btn-bg-default: rgb(114, 36, 108);
      --btn-bg-hover: rgb(137, 34, 101);
      --btn-bg-focus: rgb(152, 32, 96);
      --btn-text-color: #ffffff;
      --btn-font-family: 'Roboto', system-ui, -apple-system, sans-serif;
      --btn-border-radius: 4px;
      --btn-height: 40px;
      --btn-min-width: 140px;
      
      display: inline-block;
    }

    .comp-button-login .login-btn {
      background-color: var(--btn-bg-default);
      color: var(--btn-text-color);
      font-family: var(--btn-font-family);
      font-size: 16px;
      font-weight: 400;
      border: 1px solid var(--btn-bg-default);
      border-radius: var(--btn-border-radius);
      min-width: var(--btn-min-width);
      height: var(--btn-height);
      padding: 0 24px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      transition: all 0.2s ease;
      box-sizing: border-box;
    }

    .comp-button-login .login-btn:hover {
      background-color: var(--btn-bg-hover);
      border-color: var(--btn-bg-hover);
    }

    .comp-button-login .login-btn:focus {
      background-color: var(--btn-bg-focus);
      border-color: var(--btn-bg-focus);
      outline: 2px solid var(--btn-bg-focus);
      outline-offset: 2px;
    }
  </style>
  
  <button class="login-btn" type="button">
    Log in
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--btn-bg-default: rgb(114, 36, 108)`, `--btn-bg-hover: rgb(137, 34, 101)`, `--btn-text-color: #ffffff`
- Spacing: `height: 40px`, `min-width: 140px`, `padding: 0 24px`
- Typography: `font-size: 16px`, `font-family: 'Roboto', sans-serif`
- Borders: `border-radius: 4px`

---

## Page: Button-Default-Medium-1.Png

### Register Button
- **Category:** Direct-Response
- **Position:** mid page
- **Conversion Function:** lead-gen
- **Tags:** button, cta, outline-button, register, interactive
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-register-button">
  <style>
    .comp-register-button {
      /* Extracted from interaction states in design language summary */
      --color-brand-purple: rgb(114, 36, 108);
      --color-white: rgb(255, 255, 255);
      
      /* Hover States */
      --color-hover-text: rgb(195, 162, 193);
      --color-hover-bg: rgb(197, 127, 163);
      --color-hover-border: rgba(114, 36, 108, 0.424);
      
      /* Focus States */
      --color-focus-text: rgb(244, 239, 244);
      --color-focus-bg: rgb(162, 49, 107);
      --color-focus-border: rgba(114, 36, 108, 0.075);
      
      /* Typography */
      --font-family-sans: 'Roboto', system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      
      display: inline-block;
    }

    .comp-register-button .btn-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      min-width: 140px; /* Matched to button--default--medium metadata */
      height: 40px;     /* Matched to button--default--medium metadata */
      padding: 0 24px;
      
      font-family: var(--font-family-sans);
      font-size: 16px;
      font-weight: 400;
      line-height: normal;
      letter-spacing: normal;
      
      color: var(--color-brand-purple);
      background-color: var(--color-white);
      border: 1px solid var(--color-brand-purple);
      border-radius: 4px;
      
      cursor: pointer;
      transition: all 0.2s ease-in-out;
      text-decoration: none;
      -webkit-appearance: none;
      appearance: none;
    }

    .comp-register-button .btn-outline:hover {
      color: var(--color-hover-text);
      background-color: var(--color-hover-bg);
      border-color: var(--color-hover-border);
    }

    .comp-register-button .btn-outline:focus {
      color: var(--color-focus-text);
      background-color: var(--color-focus-bg);
      border-color: var(--color-focus-border);
      outline: none;
    }
    
    .comp-register-button .btn-outline:active {
      transform: translateY(1px);
    }
  </style>
  
  <button type="button" class="btn-outline">
    Register
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--color-brand-purple: rgb(114, 36, 108)`, `--color-white: rgb(255, 255, 255)`
- Interaction Colors: `--color-hover-bg: rgb(197, 127, 163)`, `--color-focus-bg: rgb(162, 49, 107)`
- Spacing: `height: 40px`, `min-width: 140px`, `padding: 0 24px`
- Typography: `font-size: 16px`, `font-weight: 400`, `font-family: Roboto, sans-serif`

---

## Page: Button-Default-Medium-2.Png

### Login Button
- **Category:** Navigation
- **Position:** Header
- **Conversion Function:** navigation
- **Tags:** button, login, primary-action, interactive
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-login">
  <style>
    .comp-button-login {
      /* Exact colors extracted from interaction states */
      --btn-bg: rgb(114, 36, 108);
      --btn-bg-hover: rgb(137, 34, 101);
      --btn-bg-focus: rgb(152, 32, 96);
      --btn-text: #ffffff;
      
      /* Typography */
      --btn-font: 'Roboto', system-ui, -apple-system, sans-serif;
      
      /* Dimensions based on component screenshot metadata (170x40) */
      --btn-height: 40px;
      --btn-min-width: 170px;
      
      display: inline-block;
    }

    .comp-button-login .btn-login {
      background-color: var(--btn-bg);
      color: var(--btn-text);
      font-family: var(--btn-font);
      font-size: 18px;
      font-weight: 400;
      height: var(--btn-height);
      min-width: var(--btn-min-width);
      padding: 0 24px;
      border: none;
      
      /* The screenshot shows a distinct sharp/concave top-left corner 
         with rounded corners elsewhere. Approximating this shape: */
      border-radius: 0 4px 4px 4px;
      
      cursor: pointer;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      box-sizing: border-box;
      letter-spacing: 0.5px;
    }

    .comp-button-login .btn-login:hover {
      background-color: var(--btn-bg-hover);
    }

    .comp-button-login .btn-login:focus {
      background-color: var(--btn-bg-focus);
      outline: 2px solid var(--btn-bg-focus);
      outline-offset: 2px;
    }
    
    /* Ensure text remains crisp */
    .comp-button-login .btn-login span {
      position: relative;
      top: -1px; /* Optical alignment adjustment */
    }
  </style>
  
  <button class="btn-login" type="button">
    <span>Log in</span>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--btn-bg: rgb(114, 36, 108)`, `--btn-bg-hover: rgb(137, 34, 101)`, `--btn-text: #ffffff`
- Spacing: `height: 40px`, `min-width: 170px`
- Typography: `font-family: 'Roboto'`, `font-size: 18px`, `font-weight: 400`

---

## Page: Desktop-Dark.Png

### Header Navigation
- **Category:** Navigation
- **Position:** Top
- **Conversion Function:** navigation, direct-response
- **Tags:** sticky-bar, search-bar, auth-buttons, multi-level-nav
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #72246c;
      --primary-hover: #892265;
      --text-dark: #333333;
      --text-light: #ffffff;
      --bg-main: #ffffff;
      --bg-sub: #f8f8f8;
      --border-color: #e0e0e0;
      font-family: system-ui, -apple-system, sans-serif;
      width: 100%;
    }

    /* Utility Bar */
    .comp-header-nav .utility-bar {
      background-color: var(--primary);
      color: var(--text-light);
      display: flex;
      justify-content: flex-end;
      padding: 8px 24px;
      font-size: 12px;
      gap: 24px;
    }
    .comp-header-nav .utility-item {
      display: flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
    }
    .comp-header-nav .utility-item svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }

    /* Main Header */
    .comp-header-nav .main-header {
      background-color: var(--bg-main);
      padding: 16px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--border-color);
    }
    .comp-header-nav .logo-area {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 24px;
      font-weight: bold;
      color: var(--primary);
      text-decoration: none;
    }
    .comp-header-nav .logo-icon {
      width: 32px;
      height: 32px;
      background-color: var(--primary);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
    }
    
    .comp-header-nav .search-container {
      flex: 1;
      max-width: 500px;
      margin: 0 48px;
      position: relative;
    }
    .comp-header-nav .search-input {
      width: 100%;
      padding: 10px 16px 10px 40px;
      border: 1px solid var(--border-color);
      border-radius: 20px;
      font-size: 14px;
      outline: none;
    }
    .comp-header-nav .search-input:focus {
      border-color: #85b7d9;
      box-shadow: inset 0 0 0 1px rgba(34,36,38,.15);
    }
    .comp-header-nav .search-icon {
      position: absolute;
      left: 14px;
      top: 50%;
      transform: translateY(-50%);
      width: 16px;
      height: 16px;
      fill: #666;
    }

    .comp-header-nav .auth-buttons {
      display: flex;
      gap: 12px;
    }
    .comp-header-nav .btn {
      padding: 10px 24px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.2s;
    }
    .comp-header-nav .btn-login {
      background-color: var(--primary);
      color: white;
      border: 1px solid var(--primary);
    }
    .comp-header-nav .btn-login:hover {
      background-color: var(--primary-hover);
      border-color: var(--primary-hover);
    }
    .comp-header-nav .btn-register {
      background-color: transparent;
      color: var(--primary);
      border: 1px solid var(--primary);
    }
    .comp-header-nav .btn-register:hover {
      background-color: #c57fa3;
      color: #c3a2c1;
      border-color: rgba(114, 36, 108, 0.424);
    }

    /* Navigation Menu */
    .comp-header-nav .nav-menu {
      background-color: var(--bg-sub);
      padding: 0 24px;
      display: flex;
      justify-content: center;
      border-bottom: 1px solid var(--border-color);
    }
    .comp-header-nav .nav-list {
      display: flex;
      list-style: none;
      gap: 24px;
    }
    .comp-header-nav .nav-item {
      padding: 16px 0;
      font-size: 14px;
      color: var(--text-dark);
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .comp-header-nav .nav-item:hover {
      color: var(--primary);
    }
    .comp-header-nav .nav-item svg {
      width: 10px;
      height: 10px;
      fill: currentColor;
    }

    @media (max-width: 1024px) {
      .comp-header-nav .search-container {
        display: none;
      }
      .comp-header-nav .nav-menu {
        display: none;
      }
    }
  </style>

  <div class="utility-bar">
    <div class="utility-item">
      <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
      Currency: US dollars ($)
      <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
    </div>
    <div class="utility-item">
      <svg viewBox="0 0 24 24"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
      Cart
    </div>
    <div class="utility-item">
      <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/></svg>
      Help
    </div>
  </div>

  <div class="main-header">
    <a href="#" class="logo-area">
      <div class="logo-icon">A</div>
      <span>Organization Name</span>
    </a>
    
    <div class="search-container">
      <svg class="search-icon" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      <input type="text" class="search-input" placeholder="Search Organization.com">
    </div>

    <div class="auth-buttons">
      <a href="#" class="btn btn-login">Log in</a>
      <a href="#" class="btn btn-register">Register</a>
    </div>
  </div>

  <div class="nav-menu">
    <ul class="nav-list">
      <li class="nav-item">Membership <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></li>
      <li class="nav-item">Candidates <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></li>
      <li class="nav-item">Resources <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></li>
      <li class="nav-item">Learning <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></li>
      <li class="nav-item">Credentials <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></li>
      <li class="nav-item">Careers <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></li>
      <li class="nav-item">News <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></li>
      <li class="nav-item">Engage365 <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></li>
      <li class="nav-item">Local sites <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></li>
      <li class="nav-item">About <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></li>
    </ul>
  </div>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** Above fold
- **Conversion Function:** urgency, lead-gen
- **Tags:** gradient-bg, cta-button, floating-widget
- **Reusability:** medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --primary: #72246c;
      --bg-gradient: linear-gradient(135deg, #d97b29 0%, #a65d1c 100%);
      --text-light: #ffffff;
      font-family: system-ui, -apple-system, sans-serif;
      position: relative;
      background: var(--bg-gradient);
      color: var(--text-light);
      overflow: hidden;
    }

    .comp-hero-section .hero-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 80px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      z-index: 1;
    }

    .comp-hero-section .hero-content {
      max-width: 500px;
    }

    .comp-hero-section .welcome-text {
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 16px;
      display: block;
    }

    .comp-hero-section .hero-title {
      font-size: 42px;
      line-height: 1.2;
      font-weight: 400;
      margin-bottom: 16px;
    }

    .comp-hero-section .hero-subtitle {
      font-size: 28px;
      font-weight: 400;
      margin-bottom: 24px;
    }

    .comp-hero-section .hero-desc {
      font-size: 16px;
      line-height: 1.5;
      margin-bottom: 32px;
    }

    .comp-hero-section .btn-primary {
      display: inline-block;
      background-color: #ffffff;
      color: var(--primary);
      padding: 12px 32px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: bold;
      font-size: 16px;
      transition: background-color 0.2s;
    }
    .comp-hero-section .btn-primary:hover {
      background-color: #f0f0f0;
    }

    .comp-hero-section .hero-image-container {
      position: absolute;
      right: -10%;
      top: 50%;
      transform: translateY(-50%);
      width: 60%;
      max-width: 800px;
      z-index: 0;
      opacity: 0.9;
    }
    .comp-hero-section .hero-image-container img {
      width: 100%;
      height: auto;
      object-fit: contain;
    }

    /* Floating Chat Widget */
    .comp-hero-section .chat-widget {
      position: absolute;
      right: 40px;
      bottom: 40px;
      background: white;
      color: #333;
      padding: 24px;
      border-radius: 8px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.2);
      width: 300px;
      text-align: center;
      z-index: 10;
    }
    .comp-hero-section .chat-close {
      position: absolute;
      top: 12px;
      right: 12px;
      cursor: pointer;
      color: #999;
    }
    .comp-hero-section .chat-title {
      font-size: 18px;
      font-weight: bold;
      margin-bottom: 8px;
    }
    .comp-hero-section .chat-desc {
      font-size: 14px;
      color: #666;
      margin-bottom: 16px;
      line-height: 1.4;
    }
    .comp-hero-section .btn-chat {
      background-color: var(--primary);
      color: white;
      border: none;
      padding: 10px 24px;
      border-radius: 4px;
      cursor: pointer;
      font-weight: bold;
      width: 100%;
    }
    .comp-hero-section .chat-bubble-icon {
      position: absolute;
      right: -20px;
      bottom: -20px;
      background: var(--primary);
      color: white;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      cursor: pointer;
    }

    /* Floating Left Icons */
    .comp-hero-section .floating-tools {
      position: absolute;
      left: 20px;
      bottom: 40px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      z-index: 10;
    }
    .comp-hero-section .tool-icon {
      width: 40px;
      height: 40px;
      background: rgba(114, 36, 108, 0.8);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border: 2px solid rgba(255,255,255,0.3);
    }
    .comp-hero-section .tool-icon svg {
      width: 20px;
      height: 20px;
      fill: white;
    }

    /* Bottom Login Banner */
    .comp-hero-section .login-banner {
      background-color: #f4f4f4;
      color: #333;
      padding: 16px 24px;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 24px;
      position: relative;
      z-index: 2;
    }
    .comp-hero-section .login-banner-text {
      font-size: 16px;
    }
    .comp-hero-section .login-banner-actions {
      display: flex;
      gap: 12px;
    }
    .comp-hero-section .btn-banner {
      padding: 8px 24px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 500;
      text-decoration: none;
      border: 1px solid var(--primary);
    }
    .comp-hero-section .btn-banner-login {
      background-color: var(--primary);
      color: white;
    }
    .comp-hero-section .btn-banner-register {
      background-color: white;
      color: var(--primary);
    }

    @media (max-width: 768px) {
      .comp-hero-section .hero-container {
        flex-direction: column;
        padding: 40px 24px;
      }
      .comp-hero-section .hero-image-container {
        position: relative;
        right: auto;
        top: auto;
        transform: none;
        width: 100%;
        margin-top: 40px;
      }
      .comp-hero-section .chat-widget {
        display: none; /* Hide on mobile for simplicity, or adjust position */
      }
      .comp-hero-section .login-banner {
        flex-direction: column;
        text-align: center;
        gap: 16px;
      }
    }
  </style>

  <div class="hero-container">
    <div class="hero-content">
      <span class="welcome-text">Welcome to Organization Name</span>
      <h1 class="hero-title">Is Your June 30 CPE Deadline Approaching?</h1>
      <h2 class="hero-subtitle">Save 20% Before Time Runs Out</h2>
      <p class="hero-desc">Earn the credits you need with flexible online learning from Organization Name.<br><strong>Save 20%</strong> on eligible CPE products with code <strong>JUNE26</strong>.</p>
      <a href="#" class="btn-primary">Secure Your CPE</a>
    </div>
    
    <div class="hero-image-container">
      <img src="/images/coffee-clock-hero.png" alt="Coffee cup with clock face showing time running out">
    </div>

    <div class="chat-widget">
      <div class="chat-close">✕</div>
      <div class="chat-title">Let us assist you</div>
      <div class="chat-desc">Browse our quick answers, or chat with an Advisor</div>
      <button class="btn-chat">Start chat</button>
      <div class="chat-bubble-icon">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>
      </div>
    </div>

    <div class="floating-tools">
      <div class="tool-icon">
        <svg viewBox="0 0 24 24"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/></svg>
      </div>
      <div class="tool-icon">
        <svg viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
      </div>
    </div>
  </div>

  <div class="login-banner">
    <div class="login-banner-text">There's more to see when you sign in to Organization.com</div>
    <div class="login-banner-actions">
      <a href="#" class="btn-banner btn-banner-login">Log in</a>
      <a href="#" class="btn-banner btn-banner-register">Register</a>
    </div>
  </div>
</div>
```

### Service Grid (How we help)
- **Category:** Service Area Hub
- **Position:** Mid page
- **Conversion Function:** education, navigation
- **Tags:** grid-layout, service-cards, icon-cards
- **Reusability:** high

```html
<div class="comp-service-grid">
  <style>
    .comp-service-grid {
      --text-dark: #333333;
      --text-light: #666666;
      --bg-card: #ffffff;
      --border-color: #eaeaea;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 80px 24px;
      background-color: #ffffff;
      text-align: center;
    }

    .comp-service-grid .section-header {
      max-width: 800px;
      margin: 0 auto 48px;
    }
    .comp-service-grid .section-title {
      font-size: 32px;
      font-weight: 300;
      color: var(--text-dark);
      margin-bottom: 16px;
    }
    .comp-service-grid .section-desc {
      font-size: 16px;
      color: var(--text-light);
      line-height: 1.5;
    }

    .comp-service-grid .grid-container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
    }

    .comp-service-grid .service-card {
      background-color: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 24px;
      display: flex;
      align-items: flex-start;
      gap: 24px;
      text-align: left;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
      transition: transform 0.2s, box-shadow 0.2s;
      cursor: pointer;
    }
    .comp-service-grid .service-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .comp-service-grid .card-image {
      width: 100px;
      height: 100px;
      object-fit: cover;
      border-radius: 4px;
      flex-shrink: 0;
    }

    .comp-service-grid .card-content {
      flex: 1;
    }
    .comp-service-grid .card-title {
      font-size: 18px;
      font-weight: bold;
      color: var(--text-dark);
      margin-bottom: 8px;
    }
    .comp-service-grid .card-desc {
      font-size: 14px;
      color: var(--text-light);
      line-height: 1.4;
    }

    @media (max-width: 768px) {
      .comp-service-grid .grid-container {
        grid-template-columns: 1fr;
      }
      .comp-service-grid .service-card {
        flex-direction: column;
        align-items: center;
        text-align: center;
      }
      .comp-service-grid .card-image {
        width: 100%;
        height: 160px;
        max-width: 200px;
      }
    }
  </style>

  <div class="section-header">
    <h2 class="section-title">How we help you and the profession evolve</h2>
    <p class="section-desc">We empower accounting and finance professionals to adapt, grow, and lead through our lineup of conferences, courses and guides.</p>
  </div>

  <div class="grid-container">
    <div class="service-card">
      <img src="/images/service-audit.jpg" alt="Audit files" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Audit & Assurance</h3>
        <p class="card-desc">Maintain trust in audit and attestation practices</p>
      </div>
    </div>
    <div class="service-card">
      <img src="/images/service-tax.jpg" alt="Calculator and tax forms" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Tax</h3>
        <p class="card-desc">Access guidance and insights on tax developments</p>
      </div>
    </div>
    <div class="service-card">
      <img src="/images/service-management.jpg" alt="Professionals in a meeting" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Management Accounting & Finance</h3>
        <p class="card-desc">Enhance corporate finance strategy</p>
      </div>
    </div>
    <div class="service-card">
      <img src="/images/service-leadership.jpg" alt="Business leader" class="card-image">
      <div class="card-content">
        <h3 class="card-title">People, Leadership, & Advancement</h3>
        <p class="card-desc">Build leadership, management and coaching skills</p>
      </div>
    </div>
    <div class="service-card">
      <img src="/images/service-tech.jpg" alt="Abstract technology graphic" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Technology</h3>
        <p class="card-desc">Get AI, data analysis, and cybersecurity learning</p>
      </div>
    </div>
    <div class="service-card">
      <img src="/images/service-practice.jpg" alt="Network graphic" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Firm Practice Management</h3>
        <p class="card-desc">Manage talent, grow services and adapt today</p>
      </div>
    </div>
  </div>
</div>
```

### Feature Highlight (Advocacy)
- **Category:** Feature Highlight
- **Position:** Mid page
- **Conversion Function:** education, trust-building
- **Tags:** dark-theme, overlapping-card, abstract-bg
- **Reusability:** medium

```html
<div class="comp-feature-advocacy">
  <style>
    .comp-feature-advocacy {
      --primary: #72246c;
      --bg-dark: #1a1b26;
      --text-dark: #333333;
      --text-light: #666666;
      font-family: system-ui, -apple-system, sans-serif;
      position: relative;
      background-color: var(--bg-dark);
      /* Fallback background if image fails */
      background-image: linear-gradient(to right, #1a1b26, #3a1c4a);
      padding: 100px 24px;
      overflow: hidden;
      display: flex;
      align-items: center;
      min-height: 500px;
    }

    /* Abstract background graphic simulation */
    .comp-feature-advocacy::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      background: url('/images/abstract-glow-rings.jpg') no-repeat center right;
      background-size: cover;
      opacity: 0.8;
      z-index: 0;
    }

    .comp-feature-advocacy .content-container {
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
      position: relative;
      z-index: 1;
    }

    .comp-feature-advocacy .info-card {
      background-color: #ffffff;
      padding: 48px;
      max-width: 450px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    }

    .comp-feature-advocacy .card-title {
      font-size: 32px;
      font-weight: 300;
      color: var(--text-dark);
      margin-bottom: 24px;
    }

    .comp-feature-advocacy .card-desc {
      font-size: 16px;
      color: var(--text-light);
      line-height: 1.6;
      margin-bottom: 32px;
    }

    .comp-feature-advocacy .btn-primary {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      font-size: 16px;
      transition: background-color 0.2s;
    }
    .comp-feature-advocacy .btn-primary:hover {
      background-color: #892265;
    }

    @media (max-width: 768px) {
      .comp-feature-advocacy {
        padding: 60px 24px;
      }
      .comp-feature-advocacy .info-card {
        padding: 32px;
        max-width: 100%;
      }
    }
  </style>

  <div class="content-container">
    <div class="info-card">
      <h2 class="card-title">Advocacy</h2>
      <p class="card-desc">Advocacy is a core element of our purpose and value proposition. It is a strong mechanism for promoting trust and confidence in the profession as well as our credentials around the world.</p>
      <a href="#" class="btn-primary">Learn more</a>
    </div>
  </div>
</div>
```

### Audience Support Grid
- **Category:** Service Grid
- **Position:** Mid page
- **Conversion Function:** navigation, lead-gen
- **Tags:** card-grid, image-cards, audience-segmentation
- **Reusability:** high

```html
<div class="comp-audience-support">
  <style>
    .comp-audience-support {
      --primary: #72246c;
      --bg-section: #f4f4f4;
      --bg-card: #ffffff;
      --text-dark: #333333;
      --text-light: #666666;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-section);
      padding: 80px 24px;
      text-align: center;
    }

    .comp-audience-support .section-title {
      font-size: 32px;
      font-weight: 300;
      color: var(--text-dark);
      margin-bottom: 48px;
    }

    .comp-audience-support .grid-container {
      max-width: 1200px;
      margin: 0 auto 48px;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
    }

    .comp-audience-support .support-card {
      background-color: var(--bg-card);
      display: flex;
      flex-direction: column;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
      height: 100%;
    }

    .comp-audience-support .card-image {
      width: 100%;
      height: 160px;
      object-fit: cover;
    }

    .comp-audience-support .card-content {
      padding: 32px 24px;
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .comp-audience-support .card-title {
      font-size: 20px;
      font-weight: 400;
      color: var(--text-dark);
      margin-bottom: 16px;
    }

    .comp-audience-support .card-desc {
      font-size: 14px;
      color: var(--text-light);
      line-height: 1.6;
      flex: 1;
    }

    .comp-audience-support .btn-outline {
      display: inline-block;
      background-color: transparent;
      color: var(--primary);
      border: 1px solid var(--primary);
      padding: 12px 32px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      font-size: 16px;
      transition: all 0.2s;
    }
    .comp-audience-support .btn-outline:hover {
      background-color: #fcf5fb;
    }

    @media (max-width: 1024px) {
      .comp-audience-support .grid-container {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 600px) {
      .comp-audience-support .grid-container {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <h2 class="section-title">Personalized support to fit your specific needs</h2>

  <div class="grid-container">
    <div class="support-card">
      <img src="/images/audience-students.jpg" alt="Students studying together" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Students</h3>
        <p class="card-desc">Advance your accounting and finance career with our organization. Gain the tools, insights, and support to thrive in the finance profession.</p>
      </div>
    </div>
    <div class="support-card">
      <img src="/images/audience-public-accounting.jpg" alt="Professionals in an office" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Public Accounting</h3>
        <p class="card-desc">From guidance to leadership, we equip public accounting professionals with the resources, learning, and insights to thrive in a rapidly evolving profession.</p>
      </div>
    </div>
    <div class="support-card">
      <img src="/images/audience-management.jpg" alt="Team reviewing documents" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Management Accounting</h3>
        <p class="card-desc">Unlock exclusive benefits, professional qualifications, and globally recognized credentials designed to keep finance professionals ahead in a competitive landscape.</p>
      </div>
    </div>
    <div class="support-card">
      <img src="/images/audience-business.jpg" alt="Modern office environment" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Business Solutions</h3>
        <p class="card-desc">Discover in-demand training and upskilling opportunities designed for firms, organizations, and corporations.</p>
      </div>
    </div>
  </div>

  <a href="#" class="btn-outline">Set up your free account</a>
</div>
```

### Reconnection Promo
- **Category:** Direct Response
- **Position:** Mid page
- **Conversion Function:** lead-gen, retention
- **Tags:** split-layout, geometric-bg, cta-card
- **Reusability:** medium

```html
<div class="comp-reconnection-promo">
  <style>
    .comp-reconnection-promo {
      --primary: #72246c;
      --text-dark: #333333;
      --text-light: #666666;
      font-family: system-ui, -apple-system, sans-serif;
      position: relative;
      display: flex;
      min-height: 500px;
    }

    /* Split Backgrounds */
    .comp-reconnection-promo .bg-left {
      flex: 1;
      background: linear-gradient(135deg, #2b7bb9 0%, #1a5f97 100%);
      position: relative;
    }
    .comp-reconnection-promo .bg-right {
      flex: 1;
      background: url('/images/geometric-pattern-bg.jpg') center/cover no-repeat;
      background-color: #e0e0e0; /* fallback */
    }

    .comp-reconnection-promo .content-wrapper {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      padding: 0 24px;
    }

    .comp-reconnection-promo .container {
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
      display: flex;
    }

    .comp-reconnection-promo .promo-card {
      background-color: #ffffff;
      padding: 48px;
      max-width: 450px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.15);
      z-index: 10;
    }

    .comp-reconnection-promo .card-title {
      font-size: 32px;
      font-weight: 300;
      color: var(--text-dark);
      margin-bottom: 24px;
      line-height: 1.2;
    }

    .comp-reconnection-promo .card-desc {
      font-size: 16px;
      color: var(--text-light);
      line-height: 1.6;
      margin-bottom: 32px;
    }

    .comp-reconnection-promo .btn-primary {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      font-size: 16px;
      transition: background-color 0.2s;
    }
    .comp-reconnection-promo .btn-primary:hover {
      background-color: #892265;
    }

    @media (max-width: 768px) {
      .comp-reconnection-promo {
        flex-direction: column;
      }
      .comp-reconnection-promo .bg-left,
      .comp-reconnection-promo .bg-right {
        min-height: 300px;
      }
      .comp-reconnection-promo .content-wrapper {
        position: relative;
        padding: 40px 24px;
        background: linear-gradient(135deg, #2b7bb9 0%, #1a5f97 100%);
      }
      .comp-reconnection-promo .bg-left { display: none; }
      .comp-reconnection-promo .promo-card {
        max-width: 100%;
        padding: 32px;
      }
    }
  </style>

  <div class="bg-left"></div>
  <div class="bg-right"></div>
  
  <div class="content-wrapper">
    <div class="container">
      <div class="promo-card">
        <h2 class="card-title">Let's get you reconnected.<br>Rejoin today; support is available.</h2>
        <p class="card-desc">If you've missed the renewal deadline for 2026, your membership or subscription is now lapsed. We're here to help you reconnect to the community; personalized support options are also available if circumstances make rejoining difficult.</p>
        <a href="#" class="btn-primary">Contact us today</a>
      </div>
    </div>
  </div>
</div>
```

### Resources Grid
- **Category:** Resources Hub
- **Position:** Lower page
- **Conversion Function:** education, navigation
- **Tags:** text-cards, resource-links, 3-column-grid
- **Reusability:** high

```html
<div class="comp-resources-grid">
  <style>
    .comp-resources-grid {
      --primary: #72246c;
      --bg-section: #f4f4f4;
      --bg-card: #ffffff;
      --text-dark: #333333;
      --text-light: #666666;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-section);
      padding: 80px 24px;
      text-align: center;
    }

    .comp-resources-grid .section-header {
      margin-bottom: 48px;
    }
    .comp-resources-grid .section-title {
      font-size: 32px;
      font-weight: 300;
      color: var(--text-dark);
      margin-bottom: 16px;
    }
    .comp-resources-grid .section-subtitle {
      font-size: 18px;
      color: var(--text-light);
    }

    .comp-resources-grid .grid-container {
      max-width: 1200px;
      margin: 0 auto 48px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }

    .comp-resources-grid .resource-card {
      background-color: var(--bg-card);
      padding: 48px 32px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
      min-height: 250px;
    }

    .comp-resources-grid .card-title {
      font-size: 22px;
      font-weight: 400;
      color: var(--text-dark);
      margin-bottom: 24px;
      line-height: 1.3;
    }

    .comp-resources-grid .card-desc {
      font-size: 14px;
      color: var(--text-light);
      line-height: 1.6;
    }

    .comp-resources-grid .btn-outline {
      display: inline-block;
      background-color: transparent;
      color: var(--primary);
      border: 1px solid var(--primary);
      padding: 12px 32px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      font-size: 16px;
      transition: all 0.2s;
    }
    .comp-resources-grid .btn-outline:hover {
      background-color: #fcf5fb;
    }

    @media (max-width: 768px) {
      .comp-resources-grid .grid-container {
        grid-template-columns: 1fr;
      }
      .comp-resources-grid .resource-card {
        padding: 32px 24px;
        min-height: auto;
      }
    }
  </style>

  <div class="section-header">
    <h2 class="section-title">Critical accounting and finance resources</h2>
    <p class="section-subtitle">For individuals and organizations.</p>
  </div>

  <div class="grid-container">
    <div class="resource-card">
      <h3 class="card-title">Global Wellbeing<br>Support</h3>
      <p class="card-desc">Are you struggling or know someone who is? Help is here. If you're in immediate danger, call emergency services. For free, confidential support, explore 1,300+ vetted services on the world's largest helpline directory here.</p>
    </div>
    <div class="resource-card">
      <h3 class="card-title">Upcoming Events</h3>
      <p class="card-desc">Gain insights from leading experts on a wide range of critical topics at our conferences and events — in-person, live online, or both.</p>
    </div>
    <div class="resource-card">
      <h3 class="card-title">Specialized Learning</h3>
      <p class="card-desc">Enjoy professional development opportunities to hone your skills, maintain relevant licensure, and take your career to the next level.</p>
    </div>
  </div>

  <a href="#" class="btn-outline">Explore all learning options</a>
</div>
```

### Footer
- **Category:** Footer
- **Position:** Bottom
- **Conversion Function:** navigation, credibility
- **Tags:** dark-theme, legal-links, simple-footer
- **Reusability:** high

```html
<div class="comp-footer-simple">
  <style>
    .comp-footer-simple {
      --bg-footer: #282937;
      --text-main: #ffffff;
      --text-muted: #a0a0a0;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-footer);
      color: var(--text-main);
      padding: 40px 24px;
      font-size: 12px;
    }

    .comp-footer-simple .footer-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 40px;
    }

    .comp-footer-simple .copyright-text {
      flex: 1;
      line-height: 1.6;
      color: var(--text-muted);
      max-width: 600px;
    }

    .comp-footer

---

## Page: Desktop-Light.Png

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** sticky-bar, search-bar, login, register, multi-level-nav
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary-purple: #72246c;
      --primary-purple-hover: #892265;
      --text-dark: #282937;
      --bg-white: #ffffff;
      --bg-top-bar: #72246c;
      --border-light: #e0e0e0;
      font-family: system-ui, -apple-system, sans-serif;
      width: 100%;
      background-color: var(--bg-white);
    }
    
    .comp-header-nav * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    /* Top Utility Bar */
    .comp-header-nav .top-bar {
      background-color: var(--bg-top-bar);
      color: white;
      font-size: 12px;
      padding: 8px 20px;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 20px;
    }
    .comp-header-nav .top-bar a {
      color: white;
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .comp-header-nav .top-bar a:hover {
      text-decoration: underline;
    }

    /* Main Nav Bar */
    .comp-header-nav .main-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px 40px;
      border-bottom: 1px solid var(--border-light);
    }
    .comp-header-nav .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 24px;
      font-weight: bold;
      color: var(--text-dark);
      text-decoration: none;
    }
    .comp-header-nav .logo svg {
      height: 30px;
      width: auto;
    }
    
    .comp-header-nav .search-container {
      flex-grow: 1;
      max-width: 500px;
      margin: 0 40px;
      position: relative;
    }
    .comp-header-nav .search-input {
      width: 100%;
      padding: 10px 15px 10px 40px;
      border: 1px solid var(--text-dark);
      border-radius: 20px;
      font-size: 14px;
      color: var(--text-dark);
    }
    .comp-header-nav .search-input:focus {
      outline: none;
      border-color: #85b7d9;
      box-shadow: inset 0 0 0 1px rgba(34,36,38,.35);
    }
    .comp-header-nav .search-icon {
      position: absolute;
      left: 15px;
      top: 50%;
      transform: translateY(-50%);
      width: 16px;
      height: 16px;
      fill: var(--text-dark);
    }

    .comp-header-nav .auth-buttons {
      display: flex;
      gap: 15px;
    }
    .comp-header-nav .btn {
      padding: 10px 24px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 500;
      text-decoration: none;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .comp-header-nav .btn-login {
      background-color: var(--primary-purple);
      color: white;
      border: 1px solid var(--primary-purple);
    }
    .comp-header-nav .btn-login:hover {
      background-color: var(--primary-purple-hover);
      border-color: var(--primary-purple-hover);
    }
    .comp-header-nav .btn-register {
      background-color: white;
      color: var(--primary-purple);
      border: 1px solid var(--primary-purple);
    }
    .comp-header-nav .btn-register:hover {
      background-color: #c57fa3;
      color: white;
    }

    /* Sub Nav Bar */
    .comp-header-nav .sub-nav {
      display: flex;
      justify-content: center;
      padding: 15px 40px;
      border-bottom: 1px solid var(--border-light);
      gap: 30px;
    }
    .comp-header-nav .sub-nav a {
      color: var(--text-dark);
      text-decoration: none;
      font-size: 14px;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .comp-header-nav .sub-nav a:hover {
      color: var(--primary-purple);
    }
    .comp-header-nav .sub-nav a::after {
      content: '▼';
      font-size: 8px;
      color: #888;
    }

    @media (max-width: 1024px) {
      .comp-header-nav .search-container { display: none; }
      .comp-header-nav .sub-nav { display: none; }
    }
  </style>

  <div class="top-bar">
    <a href="#">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
      Currency: US dollars ($) ∨
    </a>
    <a href="#">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
      Cart
    </a>
    <a href="#">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
      Help
    </a>
  </div>

  <div class="main-bar">
    <a href="#" class="logo">
      <svg viewBox="0 0 100 100" fill="#72246c"><circle cx="50" cy="50" r="40"/></svg>
      [Organization Name]
    </a>
    
    <div class="search-container">
      <svg class="search-icon" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      <input type="text" class="search-input" placeholder="Search [Organization].com">
    </div>

    <div class="auth-buttons">
      <a href="#" class="btn btn-login">Log in</a>
      <a href="#" class="btn btn-register">Register</a>
    </div>
  </div>

  <div class="sub-nav">
    <a href="#">Membership</a>
    <a href="#">Candidates</a>
    <a href="#">Resources</a>
    <a href="#">Learning</a>
    <a href="#">Credentials</a>
    <a href="#">Careers</a>
    <a href="#">News</a>
    <a href="#">Engage365</a>
    <a href="#">Local sites</a>
    <a href="#">About</a>
  </div>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** urgency, lead-gen
- **Tags:** gradient-background, cta-button, floating-widget
- **Reusability:** medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --primary-purple: #72246c;
      --text-dark: #282937;
      --bg-white: #ffffff;
      font-family: system-ui, -apple-system, sans-serif;
      position: relative;
      background: linear-gradient(135deg, #d97725 0%, #a64b12 100%);
      color: white;
      padding: 80px 40px;
      overflow: hidden;
      min-height: 500px;
      display: flex;
      align-items: center;
    }

    .comp-hero-section * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    .comp-hero-section .container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      position: relative;
      z-index: 2;
    }

    .comp-hero-section .content {
      max-width: 600px;
    }

    .comp-hero-section .welcome-text {
      font-size: 14px;
      margin-bottom: 15px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .comp-hero-section h1 {
      font-size: 42px;
      font-weight: 300;
      line-height: 1.2;
      margin-bottom: 15px;
    }

    .comp-hero-section h2 {
      font-size: 28px;
      font-weight: 400;
      margin-bottom: 20px;
    }

    .comp-hero-section p {
      font-size: 16px;
      line-height: 1.5;
      margin-bottom: 30px;
    }

    .comp-hero-section .btn-primary {
      display: inline-block;
      background-color: var(--bg-white);
      color: var(--primary-purple);
      padding: 12px 30px;
      border-radius: 4px;
      font-weight: bold;
      text-decoration: none;
      font-size: 16px;
      transition: background-color 0.2s;
    }
    .comp-hero-section .btn-primary:hover {
      background-color: #f0f0f0;
    }

    .comp-hero-section .image-container {
      position: absolute;
      right: -100px;
      top: 50%;
      transform: translateY(-50%);
      width: 600px;
      height: 600px;
      z-index: 1;
    }
    .comp-hero-section .image-container img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    /* Floating Chat Widget */
    .comp-hero-section .chat-widget {
      position: absolute;
      right: 40px;
      bottom: 40px;
      background: white;
      border-radius: 8px;
      padding: 30px;
      width: 320px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.2);
      color: var(--text-dark);
      z-index: 10;
      text-align: center;
    }
    .comp-hero-section .chat-widget .close-btn {
      position: absolute;
      top: 10px;
      right: 10px;
      background: none;
      border: none;
      font-size: 20px;
      cursor: pointer;
      color: #888;
    }
    .comp-hero-section .chat-widget h3 {
      font-size: 20px;
      font-weight: 400;
      margin-bottom: 10px;
    }
    .comp-hero-section .chat-widget p {
      font-size: 14px;
      color: #666;
      margin-bottom: 20px;
      line-height: 1.4;
    }
    .comp-hero-section .chat-widget .btn-chat {
      display: inline-block;
      background-color: var(--primary-purple);
      color: white;
      padding: 10px 24px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
    }

    /* Side floating icons */
    .comp-hero-section .side-icons {
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      flex-direction: column;
      gap: 10px;
      z-index: 10;
    }
    .comp-hero-section .side-icon {
      background-color: var(--primary-purple);
      width: 40px;
      height: 40px;
      border-radius: 0 20px 20px 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      cursor: pointer;
    }

    @media (max-width: 1024px) {
      .comp-hero-section .image-container {
        opacity: 0.3;
        right: -200px;
      }
      .comp-hero-section .chat-widget {
        display: none;
      }
    }
    @media (max-width: 768px) {
      .comp-hero-section h1 { font-size: 32px; }
      .comp-hero-section h2 { font-size: 24px; }
    }
  </style>

  <div class="side-icons">
    <div class="side-icon">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
    </div>
    <div class="side-icon">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
    </div>
  </div>

  <div class="container">
    <div class="content">
      <div class="welcome-text">Welcome to [Organization Name]</div>
      <h1>Is Your June 30 CPE Deadline Approaching?</h1>
      <h2>Save 20% Before Time Runs Out</h2>
      <p>Earn the credits you need with flexible online learning from [Organization].<br>
      <strong>Save 20%</strong> on eligible CPE products with code <strong>JUNE26</strong>.</p>
      <a href="#" class="btn-primary">Secure Your CPE</a>
    </div>
  </div>

  <div class="image-container">
    <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=600&h=600" alt="Coffee cup viewed from above">
  </div>

  <div class="chat-widget">
    <button class="close-btn">×</button>
    <h3>Let us assist you</h3>
    <p>Browse our quick answers, or chat with an Advisor</p>
    <a href="#" class="btn-chat">Start chat</a>
  </div>
</div>
```

### Service Area Grid ("How we help you...")
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, navigation
- **Tags:** grid-layout, service-cards, icon-cards
- **Reusability:** high

```html
<div class="comp-service-grid">
  <style>
    .comp-service-grid {
      --text-dark: #282937;
      --text-light: #666666;
      --bg-white: #ffffff;
      --border-light: #eaeaea;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-white);
      padding: 80px 20px;
      text-align: center;
    }

    .comp-service-grid * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    .comp-service-grid .header {
      max-width: 800px;
      margin: 0 auto 50px;
    }

    .comp-service-grid h2 {
      font-size: 32px;
      font-weight: 300;
      color: var(--text-dark);
      margin-bottom: 15px;
    }

    .comp-service-grid p.subtitle {
      font-size: 16px;
      color: var(--text-light);
      line-height: 1.5;
    }

    .comp-service-grid .grid-container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }

    .comp-service-grid .card {
      background: var(--bg-white);
      border: 1px solid var(--border-light);
      border-radius: 4px;
      padding: 20px;
      display: flex;
      align-items: flex-start;
      gap: 20px;
      text-align: left;
      transition: box-shadow 0.2s;
      cursor: pointer;
    }

    .comp-service-grid .card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }

    .comp-service-grid .card-img {
      width: 80px;
      height: 80px;
      flex-shrink: 0;
      border-radius: 4px;
      overflow: hidden;
    }

    .comp-service-grid .card-img img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .comp-service-grid .card-content h3 {
      font-size: 16px;
      font-weight: 600;
      color: var(--text-dark);
      margin-bottom: 8px;
    }

    .comp-service-grid .card-content p {
      font-size: 13px;
      color: var(--text-light);
      line-height: 1.4;
    }

    @media (max-width: 1024px) {
      .comp-service-grid .grid-container {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 600px) {
      .comp-service-grid .grid-container {
        grid-template-columns: 1fr;
      }
      .comp-service-grid h2 {
        font-size: 28px;
      }
    }
  </style>

  <div class="header">
    <h2>How we help you and the profession evolve</h2>
    <p class="subtitle">We empower accounting and finance professionals to adapt, grow, and lead through our lineup of conferences, courses and guides.</p>
  </div>

  <div class="grid-container">
    <div class="card">
      <div class="card-img">
        <img src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=150&h=150" alt="Audit files">
      </div>
      <div class="card-content">
        <h3>Audit & Assurance</h3>
        <p>Maintain trust in audit and attestation practices</p>
      </div>
    </div>
    
    <div class="card">
      <div class="card-img">
        <img src="https://images.unsplash.com/photo-1554224154-26032ffc0d04?auto=format&fit=crop&q=80&w=150&h=150" alt="Calculator and tax forms">
      </div>
      <div class="card-content">
        <h3>Tax</h3>
        <p>Access guidance and insights on tax developments</p>
      </div>
    </div>

    <div class="card">
      <div class="card-img">
        <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=150&h=150" alt="Professionals meeting">
      </div>
      <div class="card-content">
        <h3>Management Accounting & Finance</h3>
        <p>Enhance corporate finance strategy</p>
      </div>
    </div>

    <div class="card">
      <div class="card-img">
        <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150" alt="Leadership meeting">
      </div>
      <div class="card-content">
        <h3>People, Leadership, & Advancement</h3>
        <p>Build leadership, management and coaching skills</p>
      </div>
    </div>

    <div class="card">
      <div class="card-img">
        <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=150&h=150" alt="Abstract technology">
      </div>
      <div class="card-content">
        <h3>Technology</h3>
        <p>Get AI, data analysis, and cybersecurity learning</p>
      </div>
    </div>

    <div class="card">
      <div class="card-img">
        <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=150&h=150" alt="Team hands together">
      </div>
      <div class="card-content">
        <h3>Firm Practice Management</h3>
        <p>Manage talent, grow services and adapt today</p>
      </div>
    </div>
  </div>
</div>
```

### Advocacy Section
- **Category:** Feature Callout
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** dark-background, overlay-card
- **Reusability:** medium

```html
<div class="comp-advocacy-section">
  <style>
    .comp-advocacy-section {
      --primary-purple: #72246c;
      --text-dark: #282937;
      --text-light: #555555;
      font-family: system-ui, -apple-system, sans-serif;
      position: relative;
      background-color: #1a1a2e;
      background-image: url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1920&h=600');
      background-size: cover;
      background-position: center;
      padding: 100px 40px;
      min-height: 500px;
      display: flex;
      align-items: center;
    }

    .comp-advocacy-section * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    .comp-advocacy-section .container {
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
    }

    .comp-advocacy-section .card {
      background: white;
      padding: 50px;
      max-width: 450px;
      border-radius: 4px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .comp-advocacy-section h2 {
      font-size: 32px;
      font-weight: 300;
      color: var(--text-dark);
      margin-bottom: 20px;
    }

    .comp-advocacy-section p {
      font-size: 16px;
      color: var(--text-light);
      line-height: 1.6;
      margin-bottom: 30px;
    }

    .comp-advocacy-section .btn {
      display: inline-block;
      background-color: var(--primary-purple);
      color: white;
      padding: 12px 24px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      transition: background-color 0.2s;
    }

    .comp-advocacy-section .btn:hover {
      background-color: #892265;
    }

    @media (max-width: 768px) {
      .comp-advocacy-section {
        padding: 60px 20px;
      }
      .comp-advocacy-section .card {
        padding: 30px;
      }
    }
  </style>

  <div class="container">
    <div class="card">
      <h2>Advocacy</h2>
      <p>Advocacy is a core element of our purpose and value proposition. It is a strong mechanism for promoting trust and confidence in the CPA as well as [Organization]'s CGMA and other credentials around the world.</p>
      <a href="#" class="btn">Learn more</a>
    </div>
  </div>
</div>
```

### Personalized Support Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, lead-gen
- **Tags:** card-grid, image-cards, light-background
- **Reusability:** high

```html
<div class="comp-support-grid">
  <style>
    .comp-support-grid {
      --primary-purple: #72246c;
      --text-dark: #282937;
      --text-light: #666666;
      --bg-light: #f4f4f4;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-light);
      padding: 80px 20px;
      text-align: center;
    }

    .comp-support-grid * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    .comp-support-grid h2 {
      font-size: 32px;
      font-weight: 300;
      color: var(--text-dark);
      margin-bottom: 50px;
    }

    .comp-support-grid .grid-container {
      max-width: 1200px;
      margin: 0 auto 40px;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }

    .comp-support-grid .card {
      background: white;
      border-radius: 4px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
      display: flex;
      flex-direction: column;
    }

    .comp-support-grid .card-img {
      height: 160px;
      width: 100%;
      position: relative;
    }
    
    /* Adding a purple overlay to match the design */
    .comp-support-grid .card-img::after {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(114, 36, 108, 0.4);
    }

    .comp-support-grid .card-img img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .comp-support-grid .card-content {
      padding: 30px 20px;
      flex-grow: 1;
      display: flex;
      flex-direction: column;
    }

    .comp-support-grid .card h3 {
      font-size: 20px;
      font-weight: 400;
      color: var(--text-dark);
      margin-bottom: 20px;
    }

    .comp-support-grid .card p {
      font-size: 14px;
      color: var(--text-light);
      line-height: 1.6;
    }

    .comp-support-grid .btn-outline {
      display: inline-block;
      background-color: transparent;
      color: var(--primary-purple);
      border: 1px solid var(--primary-purple);
      padding: 12px 30px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      transition: all 0.2s;
    }

    .comp-support-grid .btn-outline:hover {
      background-color: rgba(114, 36, 108, 0.05);
    }

    @media (max-width: 1024px) {
      .comp-support-grid .grid-container {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 600px) {
      .comp-support-grid .grid-container {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <h2>Personalized support to fit your specific needs</h2>

  <div class="grid-container">
    <div class="card">
      <div class="card-img">
        <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=400&h=200" alt="Students studying">
      </div>
      <div class="card-content">
        <h3>Students</h3>
        <p>Advance your accounting and finance career with [Organization]. Gain the tools, insights, and support to thrive in the finance profession.</p>
      </div>
    </div>

    <div class="card">
      <div class="card-img">
        <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=400&h=200" alt="Professionals in office">
      </div>
      <div class="card-content">
        <h3>Public Accounting</h3>
        <p>From guidance to leadership, [Organization] equip public accounting professionals with the resources, learning, and insights to thrive in a rapidly evolving profession.</p>
      </div>
    </div>

    <div class="card">
      <div class="card-img">
        <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=400&h=200" alt="Management meeting">
      </div>
      <div class="card-content">
        <h3>Management Accounting</h3>
        <p>Unlock exclusive benefits, professional qualifications, and the globally recognized CGMA qualification — designed to keep finance professionals ahead in a competitive landscape.</p>
      </div>
    </div>

    <div class="card">
      <div class="card-img">
        <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=400&h=200" alt="Business solutions team">
      </div>
      <div class="card-content">
        <h3>Business Solutions</h3>
        <p>Discover in-demand training and upskilling opportunities designed for firms, organizations, and corporations.</p>
      </div>
    </div>
  </div>

  <a href="#" class="btn-outline">Set up your free account</a>
</div>
```

### Reconnect Section
- **Category:** Feature Callout
- **Position:** mid page
- **Conversion Function:** lead-gen, retention
- **Tags:** split-background, overlay-card
- **Reusability:** low

```html
<div class="comp-reconnect-section">
  <style>
    .comp-reconnect-section {
      --primary-purple: #72246c;
      --text-dark: #282937;
      --text-light: #555555;
      font-family: system-ui, -apple-system, sans-serif;
      position: relative;
      display: flex;
      min-height: 500px;
    }

    .comp-reconnect-section * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    .comp-reconnect-section .bg-left {
      flex: 1;
      background: linear-gradient(135deg, #1e88e5 0%, #0288d1 100%);
    }

    .comp-reconnect-section .bg-right {
      flex: 1;
      background-image: url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1000&h=600'); /* Placeholder for geometric pattern */
      background-size: cover;
      background-position: center;
      position: relative;
    }
    
    /* Simulating the geometric pattern overlay */
    .comp-reconnect-section .bg-right::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(255,255,255,0.8);
      clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
    }

    .comp-reconnect-section .container {
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      padding: 0 40px;
    }

    .comp-reconnect-section .card {
      background: white;
      padding: 60px 50px;
      max-width: 450px;
      border-radius: 4px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
      z-index: 2;
    }

    .comp-reconnect-section h2 {
      font-size: 32px;
      font-weight: 300;
      color: var(--text-dark);
      margin-bottom: 20px;
      line-height: 1.2;
    }

    .comp-reconnect-section p {
      font-size: 16px;
      color: var(--text-light);
      line-height: 1.6;
      margin-bottom: 30px;
    }

    .comp-reconnect-section .btn {
      display: inline-block;
      background-color: var(--primary-purple);
      color: white;
      padding: 12px 24px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      transition: background-color 0.2s;
    }

    .comp-reconnect-section .btn:hover {
      background-color: #892265;
    }

    @media (max-width: 768px) {
      .comp-reconnect-section {
        flex-direction: column;
      }
      .comp-reconnect-section .bg-left, .comp-reconnect-section .bg-right {
        min-height: 300px;
      }
      .comp-reconnect-section .container {
        position: relative;
        padding: 40px 20px;
        justify-content: center;
      }
      .comp-reconnect-section .card {
        margin-top: -150px; /* Pull up over the background */
      }
    }
  </style>

  <div class="bg-left"></div>
  <div class="bg-right"></div>

  <div class="container">
    <div class="card">
      <h2>Let's get you reconnected. Rejoin today; support is available.</h2>
      <p>If you've missed the [Organization] renewal deadline for 2026, your membership or subscription is now lapsed. We're here to help you reconnect to the community; personalised support options are also available if circumstances make rejoining difficult.</p>
      <a href="#" class="btn">Contact us today</a>
    </div>
  </div>
</div>
```

### Critical Resources Grid
- **Category:** Service Grid
- **Position:** lower page
- **Conversion Function:** education, navigation
- **Tags:** simple-cards, light-background
- **Reusability:** high

```html
<div class="comp-resources-grid">
  <style>
    .comp-resources-grid {
      --primary-purple: #72246c;
      --text-dark: #282937;
      --text-light: #666666;
      --bg-light: #f4f4f4;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-light);
      padding: 80px 20px;
      text-align: center;
    }

    .comp-resources-grid * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    .comp-resources-grid .header {
      margin-bottom: 50px;
    }

    .comp-resources-grid h2 {
      font-size: 32px;
      font-weight: 300;
      color: var(--text-dark);
      margin-bottom: 15px;
    }

    .comp-resources-grid p.subtitle {
      font-size: 16px;
      color: var(--text-light);
    }

    .comp-resources-grid .grid-container {
      max-width: 1000px;
      margin: 0 auto 40px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
    }

    .comp-resources-grid .card {
      background: white;
      border-radius: 4px;
      padding: 40px 30px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .comp-resources-grid .card h3 {
      font-size: 20px;
      font-weight: 400;
      color: var(--text-dark);
      margin-bottom: 20px;
      min-height: 48px; /* Align titles */
    }

    .comp-resources-grid .card p {
      font-size: 14px;
      color: var(--text-light);
      line-height: 1.6;
    }

    .comp-resources-grid .btn-outline {
      display: inline-block;
      background-color: transparent;
      color: var(--primary-purple);
      border: 1px solid var(--primary-purple);
      padding: 12px 30px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      transition: all 0.2s;
    }

    .comp-resources-grid .btn-outline:hover {
      background-color: rgba(114, 36, 108, 0.05);
    }

    @media (max-width: 900px) {
      .comp-resources-grid .grid-container {
        grid-template-columns: 1fr;
        max-width: 400px;
      }
      .comp-resources-grid .card h3 {
        min-height: auto;
      }
    }
  </style>

  <div class="header">
    <h2>Critical accounting and finance resources</h2>
    <p class="subtitle">For individuals and organizations.</p>
  </div>

  <div class="grid-container">
    <div class="card">
      <h3>Global Wellbeing Support</h3>
      <p>Are you struggling or know someone who is? Help is here. If you're in immediate danger, call emergency services. For free, confidential support, explore 1,300+ vetted services on the world's largest helpline directory here.</p>
    </div>

    <div class="card">
      <h3>Upcoming Events</h3>
      <p>Gain insights from leading experts on a wide range of critical topics at our conferences and events — in-person, live online, or both.</p>
    </div>

    <div class="card">
      <h3>Specialized Learning</h3>
      <p>Enjoy professional development opportunities to hone your skills, maintain relevant licensure, and take your career to the next level.</p>
    </div>
  </div>

  <a href="#" class="btn-outline">Explore all learning options</a>
</div>
```

### Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, legal
- **Tags:** dark-theme, simple-links
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-dark: #282937;
      --text-light: #ffffff;
      --text-muted: #a0a0a0;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 40px;
      font-size: 12px;
    }

    .comp-footer * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    .comp-footer .container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 40px;
    }

    .comp-footer .copyright {
      flex: 1;
      line-height: 1.5;
      color: var(--text-muted);
    }

    .comp-footer .links {
      display: flex;
      flex-wrap: wrap;
      gap: 15px;
      justify-content: flex-end;
      max-width: 600px;
    }

    .comp-footer .links a {
      color: var(--text-light);
      text-decoration: none;
    }

    .comp-footer .links a:hover {
      text-decoration: underline;
    }
    
    .comp-footer .links .separator {
      color: var(--text-muted);
    }

    @media (max-width: 768px) {
      .comp-footer .container {
        flex-direction: column;
      }
      .comp-footer .links {
        justify-content: flex-start;
      }
    }
  </style>

  <div class="container">
    <div class="copyright">
      This site is brought to you by the Association of International Certified Professional Accountants, the global voice of the accounting and finance profession, founded by the American Institute of CPAs and The Chartered Institute of Management Accountants.
    </div>
    <div class="links">
      <a href="#">About</a> <span class="separator">|</span>
      <a href="#">Terms & Conditions</a> <span class="separator">|</span>
      <a href="#">Accessibility</a> <span class="separator">|</span>
      <a href="#">Privacy Policy</a> <span class="separator">|</span>
      <a href="#">Contact</a> <span class="separator">|</span>
      <a href="#">Help</a> <span class="separator">|</span>
      <a href="#">Site Map</a>
      <br>
      <a href="#" style="font-weight: bold;">CA Do Not Sell or Share My Personal Information</a>
    </div>
  </div>
</div>
```

---

## Page: Full-Page.Png

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #72246C;
      --text-dark: #333;
      --text-light: #fff;
      --bg-top: #72246C;
      --bg-main: #fff;
      --bg-sub: #f8f8f8;
      font-family: system-ui, -apple-system, sans-serif;
      width: 100%;
    }
    .comp-header-nav .top-bar {
      background-color: var(--bg-top);
      color: var(--text-light);
      display: flex;
      justify-content: flex-end;
      padding: 8px 24px;
      font-size: 12px;
      gap: 20px;
    }
    .comp-header-nav .top-bar a {
      color: var(--text-light);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .comp-header-nav .main-bar {
      background-color: var(--bg-main);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 24px;
      border-bottom: 1px solid #eee;
    }
    .comp-header-nav .logo {
      font-size: 24px;
      font-weight: bold;
      color: var(--primary);
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .comp-header-nav .logo-icon {
      width: 30px;
      height: 30px;
      background-color: var(--primary);
      border-radius: 50%;
      display: inline-block;
    }
    .comp-header-nav .search-container {
      flex-grow: 1;
      max-width: 500px;
      margin: 0 40px;
      position: relative;
    }
    .comp-header-nav .search-input {
      width: 100%;
      padding: 10px 16px 10px 40px;
      border: 1px solid #ccc;
      border-radius: 20px;
      font-size: 14px;
    }
    .comp-header-nav .search-icon {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      color: #666;
    }
    .comp-header-nav .auth-buttons {
      display: flex;
      gap: 12px;
    }
    .comp-header-nav .btn {
      padding: 8px 24px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      text-decoration: none;
    }
    .comp-header-nav .btn-login {
      background-color: var(--primary);
      color: var(--text-light);
      border: 1px solid var(--primary);
    }
    .comp-header-nav .btn-register {
      background-color: transparent;
      color: var(--primary);
      border: 1px solid var(--primary);
    }
    .comp-header-nav .sub-nav {
      background-color: var(--bg-main);
      padding: 12px 24px;
      display: flex;
      gap: 24px;
      font-size: 14px;
      border-bottom: 1px solid #eee;
      justify-content: center;
    }
    .comp-header-nav .sub-nav a {
      color: var(--text-dark);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .comp-header-nav .sub-nav a:hover {
      color: var(--primary);
    }
    .comp-header-nav .dropdown-icon {
      font-size: 10px;
    }
    @media (max-width: 768px) {
      .comp-header-nav .search-container,
      .comp-header-nav .sub-nav {
        display: none;
      }
    }
  </style>
  <div class="top-bar">
    <a href="#">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
      Currency: US dollars ($) <span class="dropdown-icon">▼</span>
    </a>
    <a href="#">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
      Cart
    </a>
    <a href="#">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
      Help
    </a>
  </div>
  <div class="main-bar">
    <div class="logo">
      <div class="logo-icon"></div>
      [Company Name]
    </div>
    <div class="search-container">
      <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      <input type="text" class="search-input" placeholder="Search [Company Name].com">
    </div>
    <div class="auth-buttons">
      <a href="#" class="btn btn-login">Log in</a>
      <a href="#" class="btn btn-register">Register</a>
    </div>
  </div>
  <div class="sub-nav">
    <a href="#">Membership <span class="dropdown-icon">▼</span></a>
    <a href="#">Candidates <span class="dropdown-icon">▼</span></a>
    <a href="#">Resources <span class="dropdown-icon">▼</span></a>
    <a href="#">Learning <span class="dropdown-icon">▼</span></a>
    <a href="#">Credentials <span class="dropdown-icon">▼</span></a>
    <a href="#">Careers <span class="dropdown-icon">▼</span></a>
    <a href="#">News <span class="dropdown-icon">▼</span></a>
    <a href="#">Engage365</a>
    <a href="#">Local sites</a>
    <a href="#">About</a>
  </div>
</div>
```

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --primary: #72246C;
      --bg-gradient-start: #D97B29;
      --bg-gradient-end: #A65D1F;
      --text-light: #fff;
      font-family: system-ui, -apple-system, sans-serif;
      position: relative;
      background: linear-gradient(135deg, var(--bg-gradient-start), var(--bg-gradient-end));
      color: var(--text-light);
      padding: 80px 5%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      overflow: hidden;
      min-height: 400px;
    }
    .comp-hero-section .content {
      max-width: 600px;
      z-index: 2;
    }
    .comp-hero-section .kicker {
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 16px;
      display: block;
    }
    .comp-hero-section h1 {
      font-size: 42px;
      line-height: 1.2;
      margin: 0 0 16px 0;
      font-weight: 400;
    }
    .comp-hero-section h2 {
      font-size: 28px;
      margin: 0 0 24px 0;
      font-weight: 400;
    }
    .comp-hero-section p {
      font-size: 16px;
      line-height: 1.5;
      margin: 0 0 32px 0;
    }
    .comp-hero-section .btn-primary {
      background-color: var(--text-light);
      color: var(--primary);
      padding: 12px 32px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: bold;
      display: inline-block;
      border: none;
      cursor: pointer;
    }
    .comp-hero-section .image-container {
      position: absolute;
      right: -5%;
      top: 50%;
      transform: translateY(-50%);
      width: 50%;
      max-width: 600px;
      z-index: 1;
    }
    .comp-hero-section .image-container img {
      width: 100%;
      height: auto;
      object-fit: contain;
    }
    
    /* Floating Widgets */
    .comp-hero-section .floating-left {
      position: absolute;
      left: 20px;
      bottom: 20px;
      background-color: var(--primary);
      border-radius: 50%;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 10;
      border: 2px solid white;
    }
    .comp-hero-section .floating-left svg {
      fill: white;
      width: 24px;
      height: 24px;
    }

    .comp-hero-section .chat-widget {
      position: absolute;
      right: 40px;
      bottom: 40px;
      z-index: 10;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
    }
    .comp-hero-section .chat-popup {
      background: white;
      color: #333;
      padding: 24px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      width: 280px;
      text-align: center;
      margin-bottom: 16px;
      position: relative;
    }
    .comp-hero-section .chat-popup .close-btn {
      position: absolute;
      top: 8px;
      right: 8px;
      background: none;
      border: none;
      font-size: 16px;
      cursor: pointer;
      color: #999;
    }
    .comp-hero-section .chat-popup h3 {
      margin: 0 0 8px 0;
      font-size: 18px;
      font-weight: normal;
    }
    .comp-hero-section .chat-popup p {
      font-size: 14px;
      color: #666;
      margin: 0 0 16px 0;
    }
    .comp-hero-section .chat-popup .btn-chat {
      background-color: var(--primary);
      color: white;
      border: none;
      padding: 10px 24px;
      border-radius: 4px;
      cursor: pointer;
      width: 100%;
    }
    .comp-hero-section .chat-icon {
      background-color: var(--primary);
      border-radius: 50%;
      width: 50px;
      height: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }
    .comp-hero-section .chat-icon svg {
      stroke: white;
      width: 24px;
      height: 24px;
    }
    @media (max-width: 768px) {
      .comp-hero-section {
        padding: 40px 5%;
        flex-direction: column;
        align-items: flex-start;
      }
      .comp-hero-section .image-container {
        position: relative;
        right: auto;
        top: auto;
        transform: none;
        width: 100%;
        margin-top: 40px;
      }
      .comp-hero-section .chat-widget {
        right: 20px;
        bottom: 20px;
      }
    }
  </style>
  
  <div class="content">
    <span class="kicker">Welcome to [Company Name]</span>
    <h1>Is Your June 30 Deadline Approaching?</h1>
    <h2>Save 20% Before Time Runs Out</h2>
    <p>Earn the credits you need with flexible online learning from [Company Name].<br>
    <strong>Save 20%</strong> on eligible products with code <strong>JUNE26</strong>.</p>
    <a href="#" class="btn-primary">Secure Your Spot</a>
  </div>

  <div class="image-container">
    <img src="https://via.placeholder.com/600x600/A65D1F/ffffff?text=Coffee+Cup+Clock" alt="Coffee cup with clock face">
  </div>

  <div class="floating-left">
    <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
  </div>

  <div class="chat-widget">
    <div class="chat-popup">
      <button class="close-btn">×</button>
      <h3>Let us assist you</h3>
      <p>Browse our quick answers, or chat with an Advisor</p>
      <button class="btn-chat">Start chat</button>
    </div>
    <div class="chat-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
    </div>
  </div>
</div>
```

```html
<div class="comp-signin-prompt">
  <style>
    .comp-signin-prompt {
      --primary: #72246C;
      --bg-color: #F4F4F4;
      --text-color: #333;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 16px 5%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid #ddd;
    }
    .comp-signin-prompt p {
      margin: 0;
      font-size: 16px;
      color: var(--text-color);
    }
    .comp-signin-prompt .actions {
      display: flex;
      gap: 16px;
    }
    .comp-signin-prompt .btn {
      padding: 10px 32px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      text-decoration: none;
      text-align: center;
      min-width: 120px;
    }
    .comp-signin-prompt .btn-login {
      background-color: var(--primary);
      color: white;
      border: 1px solid var(--primary);
    }
    .comp-signin-prompt .btn-register {
      background-color: white;
      color: var(--primary);
      border: 1px solid #ccc;
    }
    @media (max-width: 768px) {
      .comp-signin-prompt {
        flex-direction: column;
        gap: 16px;
        text-align: center;
      }
    }
  </style>
  <p>There's more to see when you sign in to [Company Name].com</p>
  <div class="actions">
    <a href="#" class="btn btn-login">Log in</a>
    <a href="#" class="btn btn-register">Register</a>
  </div>
</div>
```

```html
<div class="comp-advocacy-section">
  <style>
    .comp-advocacy-section {
      --primary: #72246C;
      --bg-dark: #1a1a2e;
      font-family: system-ui, -apple-system, sans-serif;
      position: relative;
      background-color: var(--bg-dark);
      background-image: radial-gradient(circle at 70% 50%, #4a235a 0%, #1a1a2e 60%);
      padding: 100px 10%;
      min-height: 500px;
      display: flex;
      align-items: center;
      overflow: hidden;
    }
    .comp-advocacy-section::before {
      content: '';
      position: absolute;
      top: -20%;
      right: -10%;
      width: 80%;
      height: 140%;
      background: radial-gradient(ellipse at center, rgba(114,36,108,0.4) 0%, rgba(0,0,0,0) 70%);
      transform: rotate(-30deg);
      z-index: 1;
    }
    .comp-advocacy-section .card {
      background-color: #f0f2f5;
      padding: 48px;
      max-width: 450px;
      position: relative;
      z-index: 2;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }
    .comp-advocacy-section h2 {
      font-size: 32px;
      color: #333;
      margin: 0 0 24px 0;
      font-weight: 400;
    }
    .comp-advocacy-section p {
      font-size: 16px;
      color: #555;
      line-height: 1.6;
      margin: 0 0 32px 0;
    }
    .comp-advocacy-section .btn {
      background-color: var(--primary);
      color: white;
      padding: 12px 24px;
      border: none;
      border-radius: 4px;
      font-size: 16px;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
    }
    @media (max-width: 768px) {
      .comp-advocacy-section {
        padding: 60px 5%;
      }
      .comp-advocacy-section .card {
        padding: 32px;
      }
    }
  </style>
  <div class="card">
    <h2>Advocacy</h2>
    <p>Advocacy is a core element of our purpose and value proposition. It is a strong mechanism for promoting trust and confidence in the profession as well as our credentials around the world.</p>
    <a href="#" class="btn">Learn more</a>
  </div>
</div>
```

```html
<div class="comp-support-grid">
  <style>
    .comp-support-grid {
      --primary: #72246C;
      --bg-light: #f4f4f4;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-light);
      padding: 80px 5%;
      text-align: center;
    }
    .comp-support-grid h2 {
      font-size: 32px;
      color: #333;
      margin: 0 0 4

---

## Page: Home

### Global Header
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** mobile-responsive, sticky-bar, search-bar
- **Reusability:** high

```html
<div class="comp-global-header">
  <style>
    .comp-global-header {
      --primary: #72246c;
      --primary-hover: #892265;
      --bg-top: #72246c;
      --bg-main: #ffffff;
      --bg-nav: #f8f8f8;
      --text-dark: #333333;
      --text-light: #ffffff;
      --border-color: #e0e0e0;
      font-family: Roboto, system-ui, -apple-system, sans-serif;
      width: 100%;
    }

    /* Top Utility Bar (Desktop Only) */
    .comp-global-header .top-bar {
      background-color: var(--bg-top);
      color: var(--text-light);
      font-size: 12px;
      padding: 8px 24px;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 24px;
    }
    .comp-global-header .top-bar-item {
      display: flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
    }
    .comp-global-header .top-bar-item svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }

    /* Main Header Area */
    .comp-global-header .main-header {
      background-color: var(--bg-main);
      padding: 16px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid var(--border-color);
    }
    .comp-global-header .logo-area {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .comp-global-header .hamburger {
      display: none;
      cursor: pointer;
      flex-direction: column;
      gap: 4px;
    }
    .comp-global-header .hamburger span {
      display: block;
      width: 24px;
      height: 2px;
      background-color: var(--primary);
    }
    .comp-global-header .logo {
      font-size: 24px;
      font-weight: bold;
      color: var(--primary);
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
    }
    .comp-global-header .logo svg {
      width: 32px;
      height: 32px;
      fill: var(--primary);
    }

    /* Search Bar */
    .comp-global-header .search-container {
      flex: 1;
      max-width: 500px;
      margin: 0 24px;
      position: relative;
    }
    .comp-global-header .search-input {
      width: 100%;
      padding: 10px 16px 10px 40px;
      border: 1px solid var(--border-color);
      border-radius: 20px;
      font-size: 14px;
      outline: none;
    }
    .comp-global-header .search-input:focus {
      border-color: var(--primary);
    }
    .comp-global-header .search-icon {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      width: 16px;
      height: 16px;
      fill: #666;
    }

    /* Action Buttons */
    .comp-global-header .actions {
      display: flex;
      gap: 12px;
      align-items: center;
    }
    .comp-global-header .btn {
      padding: 8px 24px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      text-decoration: none;
      text-align: center;
      transition: all 0.2s;
    }
    .comp-global-header .btn-primary {
      background-color: var(--primary);
      color: var(--text-light);
      border: 1px solid var(--primary);
    }
    .comp-global-header .btn-primary:hover {
      background-color: var(--primary-hover);
    }
    .comp-global-header .btn-secondary {
      background-color: transparent;
      color: var(--primary);
      border: 1px solid var(--primary);
    }
    .comp-global-header .btn-secondary:hover {
      background-color: #f9f0f8;
    }
    .comp-global-header .mobile-icons {
      display: none;
      gap: 16px;
      align-items: center;
    }
    .comp-global-header .mobile-icons svg {
      width: 24px;
      height: 24px;
      fill: var(--primary);
    }

    /* Navigation Bar */
    .comp-global-header .nav-bar {
      background-color: var(--bg-main);
      border-bottom: 1px solid var(--border-color);
      padding: 0 24px;
    }
    .comp-global-header .nav-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      justify-content: center;
      gap: 32px;
    }
    .comp-global-header .nav-item {
      position: relative;
    }
    .comp-global-header .nav-link {
      display: block;
      padding: 16px 0;
      color: var(--text-dark);
      text-decoration: none;
      font-size: 14px;
      font-weight: 400;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .comp-global-header .nav-link:hover {
      color: var(--primary);
    }
    .comp-global-header .nav-link svg {
      width: 10px;
      height: 10px;
      fill: currentColor;
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .comp-global-header .top-bar,
      .comp-global-header .search-container,
      .comp-global-header .actions,
      .comp-global-header .nav-bar {
        display: none;
      }
      .comp-global-header .hamburger {
        display: flex;
      }
      .comp-global-header .mobile-icons {
        display: flex;
      }
      .comp-global-header .main-header {
        padding: 16px;
      }
    }
  </style>

  <div class="top-bar">
    <div class="top-bar-item">
      <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.31-8.86c-1.77-.45-2.34-.94-2.34-1.67 0-.84.79-1.43 2.1-1.43 1.38 0 1.9.66 1.94 1.64h1.71c-.05-1.34-.87-2.57-2.49-2.97V5H10.9v1.69c-1.51.32-2.72 1.3-2.72 2.81 0 1.79 1.49 2.69 3.66 3.21 1.95.46 2.34 1.15 2.34 1.87 0 .53-.39 1.64-2.25 1.64-1.74 0-2.33-.89-2.41-1.76H7.73c.14 1.86 1.49 2.96 3.17 3.3V19h2.32v-1.67c1.67-.35 2.87-1.41 2.87-3.02 0-2.14-1.78-2.78-3.78-3.17z"/></svg>
      Currency: US dollars ($)
      <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
    </div>
    <div class="top-bar-item">
      <svg viewBox="0 0 24 24"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
      Cart
    </div>
    <div class="top-bar-item">
      <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/></svg>
      Help
    </div>
  </div>

  <div class="main-header">
    <div class="logo-area">
      <div class="hamburger">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <a href="#" class="logo">
        <svg viewBox="0 0 24 24"><path d="M12 2L2 22h20L12 2zm0 5.5l5.5 11h-11l5.5-11z"/></svg>
        [Company] & [Company]
      </a>
    </div>

    <div class="search-container">
      <svg class="search-icon" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      <input type="text" class="search-input" placeholder="Search [Company].com">
    </div>

    <div class="actions">
      <a href="#" class="btn btn-primary">Log in</a>
      <a href="#" class="btn btn-secondary">Register</a>
    </div>

    <div class="mobile-icons">
      <svg viewBox="0 0 24 24"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
    </div>
  </div>

  <div class="nav-bar">
    <ul class="nav-list">
      <li class="nav-item"><a href="#" class="nav-link">Membership <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li class="nav-item"><a href="#" class="nav-link">Candidates <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li class="nav-item"><a href="#" class="nav-link">Resources <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li class="nav-item"><a href="#" class="nav-link">Learning <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li class="nav-item"><a href="#" class="nav-link">Credentials <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li class="nav-item"><a href="#" class="nav-link">Careers <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li class="nav-item"><a href="#" class="nav-link">News <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li class="nav-item"><a href="#" class="nav-link">Engage365 <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li class="nav-item"><a href="#" class="nav-link">Local sites <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li class="nav-item"><a href="#" class="nav-link">About <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
    </ul>
  </div>
</div>
```

### Hero Banner
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** urgency, direct-response
- **Tags:** hero-section, cta-button, promotional
- **Reusability:** medium

```html
<div class="comp-hero-banner">
  <style>
    .comp-hero-banner {
      --bg-color: #d36b1d; /* Approximate orange from screenshot */
      --text-color: #ffffff;
      --btn-text: #72246c;
      font-family: Roboto, system-ui, -apple-system, sans-serif;
      background: linear-gradient(135deg, #b85210 0%, #e88a35 100%);
      color: var(--text-color);
      padding: 64px 24px;
      position: relative;
      overflow: hidden;
    }
    .comp-hero-banner .container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 40px;
      position: relative;
      z-index: 2;
    }
    .comp-hero-banner .content {
      flex: 1;
      max-width: 600px;
    }
    .comp-hero-banner .eyebrow {
      font-size: 16px;
      margin-bottom: 16px;
      font-weight: 400;
    }
    .comp-hero-banner .title {
      font-size: 48px;
      line-height: 1.2;
      margin: 0 0 16px 0;
      font-weight: 400;
    }
    .comp-hero-banner .subtitle {
      font-size: 28px;
      margin: 0 0 24px 0;
      font-weight: 400;
    }
    .comp-hero-banner .description {
      font-size: 16px;
      line-height: 1.5;
      margin: 0 0 32px 0;
    }
    .comp-hero-banner .description strong {
      font-weight: 700;
    }
    .comp-hero-banner .btn {
      display: inline-block;
      background-color: #ffffff;
      color: var(--btn-text);
      padding: 12px 32px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      font-size: 16px;
      transition: background-color 0.2s;
    }
    .comp-hero-banner .btn:hover {
      background-color: #f0f0f0;
    }
    .comp-hero-banner .image-wrapper {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .comp-hero-banner .image-wrapper img {
      max-width: 100%;
      height: auto;
      border-radius: 50%; /* Assuming the coffee cup is round */
      box-shadow: 0 20px 40px rgba(0,0,0,0.2);
    }
    .comp-hero-banner .pagination-dot {
      position: absolute;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      width: 12px;
      height: 12px;
      background-color: #ffffff;
      border-radius: 50%;
      z-index: 2;
    }

    @media (max-width: 768px) {
      .comp-hero-banner {
        padding: 40px 20px;
      }
      .comp-hero-banner .container {
        flex-direction: column;
        text-align: left;
      }
      .comp-hero-banner .title {
        font-size: 36px;
      }
      .comp-hero-banner .subtitle {
        font-size: 24px;
      }
      .comp-hero-banner .image-wrapper {
        margin-top: 32px;
      }
    }
  </style>

  <div class="container">
    <div class="content">
      <div class="eyebrow">Welcome to [Company] & [Company]</div>
      <h1 class="title">Is Your June 30 CPE Deadline Approaching?</h1>
      <h2 class="subtitle">Save 20% Before Time Runs Out</h2>
      <p class="description">
        Earn the credits you need with flexible online learning from [Company].<br>
        <strong>Save 20%</strong> on eligible CPE products with code <strong>JUNE26</strong>.
      </p>
      <a href="#" class="btn">Secure Your CPE</a>
    </div>
    <div class="image-wrapper">
      <img src="/images/coffee-cup-clock.jpg" alt="Coffee cup with clock hands indicating time running out" style="width: 400px; height: 400px; object-fit: cover; border-radius: 50%;">
    </div>
  </div>
  <div class="pagination-dot"></div>
</div>
```

### Services Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** grid-layout, service-cards
- **Reusability:** high

```html
<div class="comp-services-grid">
  <style>
    .comp-services-grid {
      --bg-color: #ffffff;
      --text-main: #333333;
      --text-muted: #666666;
      --card-bg: #ffffff;
      --card-shadow: 0 4px 12px rgba(0,0,0,0.05);
      font-family: Roboto, system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 80px 24px;
      text-align: center;
    }
    .comp-services-grid .header {
      max-width: 800px;
      margin: 0 auto 48px auto;
    }
    .comp-services-grid .title {
      font-size: 32px;
      font-weight: 300;
      color: var(--text-main);
      margin: 0 0 16px 0;
    }
    .comp-services-grid .subtitle {
      font-size: 16px;
      color: var(--text-muted);
      line-height: 1.5;
      margin: 0;
    }
    .comp-services-grid .grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-services-grid .card {
      background-color: var(--card-bg);
      border-radius: 8px;
      box-shadow: var(--card-shadow);
      display: flex;
      align-items: center;
      padding: 16px;
      text-align: left;
      transition: transform 0.2s, box-shadow 0.2s;
      border: 1px solid #f0f0f0;
    }
    .comp-services-grid .card:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(0,0,0,0.1);
    }
    .comp-services-grid .card-image {
      width: 80px;
      height: 80px;
      border-radius: 4px;
      object-fit: cover;
      margin-right: 20px;
      flex-shrink: 0;
    }
    .comp-services-grid .card-content {
      flex: 1;
    }
    .comp-services-grid .card-title {
      font-size: 18px;
      font-weight: 500;
      color: var(--text-main);
      margin: 0 0 8px 0;
    }
    .comp-services-grid .card-desc {
      font-size: 14px;
      color: var(--text-muted);
      margin: 0;
      line-height: 1.4;
    }

    @media (max-width: 768px) {
      .comp-services-grid {
        padding: 48px 20px;
      }
      .comp-services-grid .grid {
        grid-template-columns: 1fr;
      }
      .comp-services-grid .title {
        font-size: 28px;
      }
    }
  </style>

  <div class="header">
    <h2 class="title">How we help you and the profession evolve</h2>
    <p class="subtitle">We empower accounting and finance professionals to adapt, grow, and lead through our lineup of conferences, courses and guides.</p>
  </div>

  <div class="grid">
    <div class="card">
      <img src="/images/audit-files.jpg" alt="Filing cabinets" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Audit & Assurance</h3>
        <p class="card-desc">Maintain trust in audit and attestation practices</p>
      </div>
    </div>
    <div class="card">
      <img src="/images/tax-calculator.jpg" alt="Calculator and tax forms" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Tax</h3>
        <p class="card-desc">Access guidance and insights on tax developments</p>
      </div>
    </div>
    <div class="card">
      <img src="/images/management-accounting.jpg" alt="People in a meeting" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Management Accounting & Finance</h3>
        <p class="card-desc">Enhance corporate finance strategy</p>
      </div>
    </div>
    <div class="card">
      <img src="/images/leadership.jpg" alt="Professional man smiling" class="card-image">
      <div class="card-content">
        <h3 class="card-title">People, Leadership, & Advancement</h3>
        <p class="card-desc">Build leadership, management and coaching skills</p>
      </div>
    </div>
    <div class="card">
      <img src="/images/technology-abstract.jpg" alt="Abstract digital technology" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Technology</h3>
        <p class="card-desc">Get AI, data analysis, and cybersecurity learning</p>
      </div>
    </div>
    <div class="card">
      <img src="/images/firm-practice.jpg" alt="Hands stacked together" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Firm Practice Management</h3>
        <p class="card-desc">Manage talent, grow services and adapt today</p>
      </div>
    </div>
  </div>
</div>
```

### Feature Advocacy
- **Category:** Feature Section
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** dark-theme, overlapping-content
- **Reusability:** medium

```html
<div class="comp-feature-advocacy">
  <style>
    .comp-feature-advocacy {
      --primary: #72246c;
      --primary-hover: #892265;
      --bg-dark: #1a1a24;
      --box-bg: #ffffff;
      --text-main: #333333;
      font-family: Roboto, system-ui, -apple-system, sans-serif;
      position: relative;
      background-color: var(--bg-dark);
      background-image: url('/images/abstract-waves-dark.jpg'); /* Placeholder for the glowing waves */
      background-size: cover;
      background-position: center;
      padding: 100px 24px;
      display: flex;
      align-items: center;
      min-height: 500px;
    }
    .comp-feature-advocacy .container {
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
    }
    .comp-feature-advocacy .content-box {
      background-color: var(--box-bg);
      padding: 48px;
      max-width: 450px;
      border-radius: 4px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }
    .comp-feature-advocacy .title {
      font-size: 32px;
      font-weight: 300;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }
    .comp-feature-advocacy .description {
      font-size: 16px;
      color: #555;
      line-height: 1.6;
      margin: 0 0 32px 0;
    }
    .comp-feature-advocacy .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      font-size: 16px;
      transition: background-color 0.2s;
    }
    .comp-feature-advocacy .btn:hover {
      background-color: var(--primary-hover);
    }

    @media (max-width: 768px) {
      .comp-feature-advocacy {
        padding: 40px 20px;
        align-items: flex-start;
      }
      .comp-feature-advocacy .content-box {
        padding: 32px;
        max-width: 100%;
      }
    }
  </style>

  <div class="container">
    <div class="content-box">
      <h2 class="title">Advocacy</h2>
      <p class="description">
        Advocacy is a core element of our purpose and value proposition. It is a strong mechanism for promoting trust and confidence in the CPA as well as [Company]'s & [Company]'s CGMA and other credentials around the world.
      </p>
      <a href="#" class="btn">Learn more</a>
    </div>
  </div>
</div>
```

### Audience Support Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, lead-gen
- **Tags:** card-grid, audience-segmentation
- **Reusability:** high

```html
<div class="comp-audience-support">
  <style>
    .comp-audience-support {
      --bg-color: #f4f4f6;
      --text-main: #333333;
      --text-muted: #666666;
      --card-bg: #ffffff;
      --primary: #72246c;
      font-family: Roboto, system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 80px 24px;
      text-align: center;
    }
    .comp-audience-support .title {
      font-size: 32px;
      font-weight: 300;
      color: var(--text-main);
      margin: 0 0 48px 0;
    }
    .comp-audience-support .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
      max-width: 1200px;
      margin: 0 auto 48px auto;
    }
    .comp-audience-support .card {
      background-color: var(--card-bg);
      border-radius: 4px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
      display: flex;
      flex-direction: column;
      text-align: center;
    }
    .comp-audience-support .card-image {
      width: 100%;
      height: 160px;
      object-fit: cover;
    }
    .comp-audience-support .card-content {
      padding: 24px;
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .comp-audience-support .card-title {
      font-size: 20px;
      font-weight: 400;
      color: var(--text-main);
      margin: 0 0 16px 0;
    }
    .comp-audience-support .card-desc {
      font-size: 14px;
      color: var(--text-muted);
      line-height: 1.5;
      margin: 0;
      flex: 1;
    }
    .comp-audience-support .btn-outline {
      display: inline-block;
      background-color: transparent;
      color: var(--primary);
      border: 1px solid var(--primary);
      padding: 12px 32px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      font-size: 16px;
      transition: background-color 0.2s;
    }
    .comp-audience-support .btn-outline:hover {
      background-color: #f9f0f8;
    }

    @media (max-width: 1024px) {
      .comp-audience-support .grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 768px) {
      .comp-audience-support {
        padding: 48px 20px;
      }
      .comp-audience-support .grid {
        grid-template-columns: 1fr;
      }
      .comp-audience-support .title {
        font-size: 28px;
      }
    }
  </style>

  <h2 class="title">Personalized support to fit your specific needs</h2>

  <div class="grid">
    <div class="card">
      <img src="/images/students.jpg" alt="Students studying" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Students</h3>
        <p class="card-desc">Advance your accounting and finance career with [Company] & [Company]. Gain the tools, insights, and support to thrive in the finance profession.</p>
      </div>
    </div>
    <div class="card">
      <img src="/images/public-accounting.jpg" alt="Professionals looking at a laptop" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Public Accounting</h3>
        <p class="card-desc">From guidance to leadership, [Company] & [Company] equip public accounting professionals with the resources, learning, and insights to thrive in a rapidly evolving profession.</p>
      </div>
    </div>
    <div class="card">
      <img src="/images/management-accounting-group.jpg" alt="Group discussion" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Management Accounting</h3>
        <p class="card-desc">Unlock exclusive benefits, professional qualifications, and the globally recognized CGMA qualification — designed to keep finance professionals ahead in a competitive landscape.</p>
      </div>
    </div>
    <div class="card">
      <img src="/images/business-solutions.jpg" alt="Office environment" class="card-image">
      <div class="card-content">
        <h3 class="card-title">Business Solutions</h3>
        <p class="card-desc">Discover in-demand training and upskilling opportunities designed for firms, organizations, and corporations.</p>
      </div>
    </div>
  </div>

  <a href="#" class="btn-outline">Set up your free account</a>
</div>
```

### Split Reconnect CTA
- **Category:** Call to Action
- **Position:** mid page
- **Conversion Function:** direct-response, retention
- **Tags:** split-layout, geometric-design
- **Reusability:** medium

```html
<div class="comp-split-reconnect">
  <style>
    .comp-split-reconnect {
      --primary: #72246c;
      --primary-hover: #892265;
      --bg-light: #e6f2f8; /* Approximate light blue */
      --text-main: #333333;
      font-family: Roboto, system-ui, -apple-system, sans-serif;
      display: flex;
      min-height: 500px;
      background-color: var(--bg-light);
      position: relative;
      overflow: hidden;
    }
    /* Background pattern simulation */
    .comp-split-reconnect::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 100%);
      z-index: 1;
    }
    .comp-split-reconnect .left-col {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 64px;
      position: relative;
      z-index: 2;
    }
    .comp-split-reconnect .content-box {
      background-color: rgba(255, 255, 255, 0.95);
      padding: 48px;
      max-width: 500px;
      border-radius: 4px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }
    .comp-split-reconnect .title {
      font-size: 32px;
      font-weight: 300;
      color: var(--text-main);
      margin: 0 0 24px 0;
      line-height: 1.2;
    }
    .comp-split-reconnect .description {
      font-size: 16px;
      color: #555;
      line-height: 1.6;
      margin: 0 0 32px 0;
    }
    .comp-split-reconnect .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      font-size: 16px;
      transition: background-color 0.2s;
    }
    .comp-split-reconnect .btn:hover {
      background-color: var(--primary-hover);
    }
    .comp-split-reconnect .right-col {
      flex: 1;
      background-image: url('/images/geometric-collage.jpg'); /* Placeholder for the right side collage */
      background-size: cover;
      background-position: center;
      position: relative;
      z-index: 2;
    }

    @media (max-width: 900px) {
      .comp-split-reconnect {
        flex-direction: column;
      }
      .comp-split-reconnect .left-col {
        padding: 40px 20px;
      }
      .comp-split-reconnect .right-col {
        min-height: 300px;
      }
    }
  </style>

  <div class="left-col">
    <div class="content-box">
      <h2 class="title">Let's get you reconnected.<br>Rejoin today; support is available.</h2>
      <p class="description">
        If you've missed the [Company]® renewal deadline for 2026, your membership or subscription is now lapsed. We're here to help you reconnect to the [Company] community; personalised support options are also available if circumstances make rejoining difficult.
      </p>
      <a href="#" class="btn">Contact us today</a>
    </div>
  </div>
  <div class="right-col"></div>
</div>
```

### Resources Grid
- **Category:** Resource Hub
- **Position:** lower page
- **Conversion Function:** education, navigation
- **Tags:** card-grid, resources
- **Reusability:** high

```html
<div class="comp-resources-grid">
  <style>
    .comp-resources-grid {
      --bg-color: #f4f4f6;
      --text-main: #333333;
      --text-muted: #666666;
      --card-bg: #ffffff;
      --primary: #72246c;
      font-family: Roboto, system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 80px 24px;
      text-align: center;
    }
    .comp-resources-grid .header {
      margin-bottom: 48px;
    }
    .comp-resources-grid .title {
      font-size: 32px;
      font-weight: 300;
      color: var(--text-main);
      margin: 0 0 16px 0;
    }
    .comp-resources-grid .subtitle {
      font-size: 16px;
      color: var(--text-muted);
      margin: 0;
    }
    .comp-resources-grid .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      max-width: 1200px;
      margin: 0 auto 48px auto;
    }
    .comp-resources-grid .card {
      background-color: var(--card-bg);
      border-radius: 4px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0,0

---

## Page: Input-Default-0.Png

### Header Search Input
- **Category:** Navigation
- **Position:** Header
- **Conversion Function:** navigation
- **Tags:** search, input, placeholder, header-utility
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-header-search-input">
  <style>
    .comp-header-search-input {
      /* Visual approximations based on screenshot, as provided tokens only listed #000000 */
      --input-text-color: #526675; 
      --input-font-family: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      --input-font-size: 18px;
      
      display: flex;
      align-items: center;
      padding: 4px 8px 4px 0; /* Slight padding for breathing room */
    }

    .comp-header-search-input__field {
      border: none;
      background-color: transparent;
      color: var(--input-text-color);
      font-family: var(--input-font-family);
      font-size: var(--input-font-size);
      font-weight: 400;
      letter-spacing: 0.2px;
      padding: 0;
      margin: 0;
      outline: none;
      width: 100%;
      min-width: 260px;
      -webkit-appearance: none;
    }

    .comp-header-search-input__field::placeholder {
      color: var(--input-text-color);
      opacity: 1; /* Ensure placeholder color is solid */
    }
    
    /* Focus state for accessibility, though not explicitly shown in default state screenshot */
    .comp-header-search-input__field:focus {
      color: #000000; /* Darker text on focus */
    }
    
    .comp-header-search-input__field:focus::placeholder {
      opacity: 0.7;
    }
  </style>
  <input type="text" class="comp-header-search-input__field" placeholder="Search [Company Name].com" aria-label="Search website">
</div>
```

**Design Tokens Used:**
- Colors: `--input-text-color: #526675` (Estimated from visual to match the slate-grey/blue tint, overriding the generic `#000000` token for fidelity)
- Typography: `--input-font-family: system-ui, sans-serif`, `--input-font-size: 18px`, `font-weight: 400`

---

## Page: Mobile-Dark.Png

### Assist Modal
- **Category:** Overlay Modal
- **Position:** Top
- **Conversion Function:** direct-response, navigation
- **Tags:** modal, chat-prompt, sticky-top
- **Reusability:** high

```html
<div class="comp-assist-modal">
  <style>
    .comp-assist-modal {
      --primary: #72246c;
      --text-dark: #000000;
      --bg-white: #ffffff;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-white);
      padding: 40px 20px;
      text-align: center;
      position: relative;
      border-bottom: 1px solid #eaeaea;
    }
    .comp-assist-modal .close-btn {
      position: absolute;
      top: 15px;
      right: 15px;
      background: none;
      border: none;
      font-size: 24px;
      color: #999;
      cursor: pointer;
      padding: 5px;
      line-height: 1;
    }
    .comp-assist-modal h2 {
      margin: 0 0 12px;
      font-size: 22px;
      font-weight: 400;
      color: var(--text-dark);
    }
    .comp-assist-modal p {
      margin: 0 0 24px;
      font-size: 15px;
      color: #555;
      line-height: 1.5;
    }
    .comp-assist-modal .btn-primary {
      background-color: var(--primary);
      color: #ffffff;
      border: none;
      padding: 12px 32px;
      font-size: 15px;
      border-radius: 4px;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
      font-weight: 500;
      transition: background-color 0.2s ease;
    }
    .comp-assist-modal .btn-primary:hover {
      background-color: #892265;
    }
  </style>
  <button class="close-btn" aria-label="Close">&times;</button>
  <h2>Let us assist you</h2>
  <p>Browse our quick answers, or chat with an<br>Advisor</p>
  <a href="#" class="btn-primary">Start chat</a>
</div>
```

### Floating Action Buttons
- **Category:** Floating Action Button
- **Position:** Fixed Bottom
- **Conversion Function:** navigation, accessibility
- **Tags:** fab, fixed-position, icon-button
- **Reusability:** high

```html
<div class="comp-floating-actions">
  <style>
    .comp-floating-actions {
      --primary: #72246c;
      /* Positioned relative here for document flow visibility, 
         but typically these would be position: fixed; bottom: 20px; */
      position: relative; 
      display: flex;
      justify-content: space-between;
      padding: 20px;
      pointer-events: none;
      background: #f4f5f6; /* Added for contrast in standalone view */
    }
    .comp-floating-actions .fab {
      width: 56px;
      height: 56px;
      background-color: var(--primary);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      pointer-events: auto;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      cursor: pointer;
      transition: transform 0.2s ease;
    }
    .comp-floating-actions .fab:hover {
      transform: scale(1.05);
    }
    .comp-floating-actions .fab svg {
      width: 28px;
      height: 28px;
      fill: currentColor;
    }
  </style>
  
  <!-- Left FAB (Accessibility/Settings) -->
  <div class="fab" aria-label="Accessibility Settings">
    <svg viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v2h-2zm0 4h2v6h-2z"/>
    </svg>
  </div>
  
  <!-- Right FAB (Chat) -->
  <div class="fab" aria-label="Open Chat">
    <svg viewBox="0 0 24 24">
      <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z"/>
    </svg>
  </div>
</div>
```

### Service Topic List
- **Category:** Service Grid
- **Position:** Mid Page
- **Conversion Function:** navigation, education
- **Tags:** list-view, icon-cards, service-menu
- **Reusability:** high

```html
<div class="comp-service-list">
  <style>
    .comp-service-list {
      --bg-light: #f4f5f6;
      --text-dark: #000000;
      --card-bg: #ffffff;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-light);
      padding: 50px 20px;
      text-align: center;
    }
    .comp-service-list h2 {
      font-size: 26px;
      font-weight: 300;
      margin: 0 0 16px;
      color: var(--text-dark);
      line-height: 1.3;
    }
    .comp-service-list > p {
      font-size: 15px;
      color: #555;
      max-width: 600px;
      margin: 0 auto 40px;
      line-height: 1.6;
    }
    .comp-service-list .list-container {
      display: flex;
      flex-direction: column;
      gap: 16px;
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-service-list .list-item {
      background-color: var(--card-bg);
      border-radius: 8px;
      display: flex;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.04);
      text-align: left;
    }
    .comp-service-list .list-item img {
      width: 110px;
      height: 110px;
      object-fit: cover;
      background-color: #e0e0e0;
    }
    .comp-service-list .item-content {
      padding: 20px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .comp-service-list .item-content h3 {
      margin: 0 0 6px;
      font-size: 17px;
      font-weight: 500;
      color: var(--text-dark);
    }
    .comp-service-list .item-content p {
      margin: 0;
      font-size: 14px;
      color: #666;
      line-height: 1.4;
    }
    @media (min-width: 768px) {
      .comp-service-list .list-container {
        flex-direction: row;
        flex-wrap: wrap;
      }
      .comp-service-list .list-item {
        width: calc(50% - 8px);
      }
    }
  </style>
  
  <h2>How we help you and the<br>profession evolve</h2>
  <p>We empower accounting and finance professionals to adapt, grow, and lead through our lineup of conferences, courses and guides.</p>
  
  <div class="list-container">
    <div class="list-item">
      <img src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=200&q=80" alt="Audit & Assurance">
      <div class="item-content">
        <h3>Audit & Assurance</h3>
        <p>Maintain trust in audit and attestation practices</p>
      </div>
    </div>
    <div class="list-item">
      <img src="https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=200&q=80" alt="Tax">
      <div class="item-content">
        <h3>Tax</h3>
        <p>Access guidance and insights on tax developments</p>
      </div>
    </div>
    <div class="list-item">
      <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=200&q=80" alt="Management Accounting">
      <div class="item-content">
        <h3>Management Accounting & Finance</h3>
        <p>Enhance corporate finance strategy</p>
      </div>
    </div>
    <div class="list-item">
      <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&w=200&q=80" alt="People Leadership">
      <div class="item-content">
        <h3>People, Leadership, & Advancement</h3>
        <p>Build leadership, management and coaching skills</p>
      </div>
    </div>
    <div class="list-item">
      <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=200&q=80" alt="Technology">
      <div class="item-content">
        <h3>Technology</h3>
        <p>Get AI, data analysis, and cybersecurity learning</p>
      </div>
    </div>
    <div class="list-item">
      <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=200&q=80" alt="Firm Practice">
      <div class="item-content">
        <h3>Firm Practice Management</h3>
        <p>Manage talent, grow services and adapt today</p>
      </div>
    </div>
  </div>
</div>
```

### Advocacy Banner
- **Category:** Feature Banner
- **Position:** Mid Page
- **Conversion Function:** education, trust-building
- **Tags:** dark-theme, background-image, text-overlay
- **Reusability:** medium

```html
<div class="comp-advocacy-banner">
  <style>
    .comp-advocacy-banner {
      --primary: #72246c;
      --bg-dark: #2d2d39;
      font-family: system-ui, -apple-system, sans-serif;
      /* Using a generic abstract gradient to simulate the background image */
      background: linear-gradient(135deg, rgba(45,45,57,0.9) 0%, rgba(20,20,30,0.9) 100%), url('https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1000&q=80') center/cover;
      padding: 60px 20px;
      text-align: center;
    }
    .comp-advocacy-banner .content-card {
      background-color: rgba(255, 255, 255, 0.95);
      padding: 40px 24px;
      max-width: 500px;
      margin: 0 auto;
      border-radius: 2px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    }
    .comp-advocacy-banner h2 {
      font-size: 26px;
      font-weight: 400;
      margin: 0 0 16px;
      color: #000000;
    }
    .comp-advocacy-banner p {
      font-size: 15px;
      line-height: 1.6;
      margin: 0 0 24px;
      color: #444;
    }
    .comp-advocacy-banner .btn-primary {
      background-color: var(--primary);
      color: #ffffff;
      border: none;
      padding: 12px 28px;
      font-size: 15px;
      border-radius: 4px;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
      font-weight: 500;
    }
  </style>
  
  <div class="content-card">
    <h2>Advocacy</h2>
    <p>Advocacy is a core element of our purpose and value proposition. It is a strong mechanism for promoting trust and confidence in the profession as well as our global credentials around the world.</p>
    <a href="#" class="btn-primary">Learn more</a>
  </div>
</div>
```

### Personalized Support Grid
- **Category:** Card Grid
- **Position:** Mid Page
- **Conversion Function:** navigation, lead-gen
- **Tags:** large-cards, image-top, outline-button
- **Reusability:** high

```html
<div class="comp-support-grid">
  <style>
    .comp-support-grid {
      --bg-light: #f4f5f6;
      --text-dark: #000000;
      --card-bg: #ffffff;
      --primary: #72246c;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-light);
      padding: 60px 20px;
      text-align: center;
    }
    .comp-support-grid h2 {
      font-size: 30px;
      font-weight: 300;
      margin: 0 0 40px;
      color: var(--text-dark);
      line-height: 1.2;
    }
    .comp-support-grid .grid-container {
      display: flex;
      flex-direction: column;
      gap: 30px;
      max-width: 1000px;
      margin: 0 auto 40px;
    }
    .comp-support-grid .support-card {
      background-color: var(--card-bg);
      border-radius: 0;
      overflow: hidden;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
      display: flex;
      flex-direction: column;
    }
    .comp-support-grid .support-card img {
      width: 100%;
      height: 220px;
      object-fit: cover;
      background-color: #e0e0e0;
    }
    .comp-support-grid .card-body {
      padding: 30px 24px;
      flex-grow: 1;
      display: flex;
      flex-direction: column;
    }
    .comp-support-grid .support-card h3 {
      margin: 0 0 16px;
      font-size: 22px;
      font-weight: 400;
      color: var(--text-dark);
    }
    .comp-support-grid .divider {
      height: 1px;
      background-color: #eaeaea;
      margin: 0 0 20px;
      width: 100%;
    }
    .comp-support-grid .support-card p {
      margin: 0;
      font-size: 15px;
      color: #555;
      line-height: 1.6;
    }
    .comp-support-grid .btn-outline {
      background-color: transparent;
      color: var(--primary);
      border: 1px solid var(--primary);
      padding: 12px 32px;
      font-size: 15px;
      border-radius: 4px;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
      font-weight: 500;
      transition: background-color 0.2s ease;
    }
    .comp-support-grid .btn-outline:hover {
      background-color: rgba(114, 36, 108, 0.05);
    }
    @media (min-width: 768px) {
      .comp-support-grid .grid-container {
        flex-direction: row;
        flex-wrap: wrap;
      }
      .comp-support-grid .support-card {
        width: calc(50% - 15px);
      }
    }
  </style>
  
  <h2>Personalized support to<br>fit your specific needs</h2>
  
  <div class="grid-container">
    <div class="support-card">
      <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80" alt="Students">
      <div class="card-body">
        <h3>Students</h3>
        <div class="divider"></div>
        <p>Advance your accounting and finance career with our global network. Gain the tools, insights, and support to thrive in the finance profession.</p>
      </div>
    </div>
    
    <div class="support-card">
      <img src="https://images.unsplash.com/photo-1573164574572-cb89e39749b4?auto=format&fit=crop&w=600&q=80" alt="Public Accounting">
      <div class="card-body">
        <h3>Public Accounting</h3>
        <div class="divider"></div>
        <p>From guidance to leadership, we equip public accounting professionals with the resources, learning, and insights to thrive in a rapidly evolving profession.</p>
      </div>
    </div>
    
    <div class="support-card">
      <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=600&q=80" alt="Management Accounting">
      <div class="card-body">
        <h3>Management<br>Accounting</h3>
        <div class="divider"></div>
        <p>Unlock exclusive benefits, professional qualifications, and globally recognized credentials — designed to keep finance professionals ahead in a competitive landscape.</p>
      </div>
    </div>
    
    <div class="support-card">
      <div class="card-body" style="justify-content: center; min-height: 300px;">
        <h3>Business Solutions</h3>
        <div class="divider"></div>
        <p>Discover in-demand training and upskilling opportunities designed for firms, organizations, and corporations.</p>
      </div>
    </div>
  </div>
  
  <a href="#" class="btn-outline">Set up your free account</a>
</div>
```

### Reconnect Call-to-Action
- **Category:** Call to Action
- **Position:** Mid Page
- **Conversion Function:** direct-response, urgency
- **Tags:** colored-background, centered-content
- **Reusability:** medium

```html
<div class="comp-reconnect-cta">
  <style>
    .comp-reconnect-cta {
      --bg-blue: #dcf0fa;
      --primary: #72246c;
      --text-dark: #000000;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-blue);
      padding: 60px 20px;
      text-align: center;
      position: relative;
    }
    .comp-reconnect-cta .cta-box {
      background-color: rgba(255, 255, 255, 0.85);
      max-width: 550px;
      margin: 0 auto;
      padding: 40px 24px;
      border-radius: 2px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.05);
    }
    .comp-reconnect-cta h2 {
      font-size: 26px;
      font-weight: 400;
      margin: 0 0 16px;
      color: var(--text-dark);
      line-height: 1.3;
    }
    .comp-reconnect-cta p {
      font-size: 15px;
      color: #444;
      line-height: 1.6;
      margin: 0 0 24px;
    }
    .comp-reconnect-cta .btn-primary {
      background-color: var(--primary);
      color: #ffffff;
      border: none;
      padding: 12px 28px;
      font-size: 15px;
      border-radius: 4px;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
      font-weight: 500;
    }
  </style>
  
  <div class="cta-box">
    <h2>Let's get you reconnected.<br>Rejoin today; support is<br>available.</h2>
    <p>If you've missed the renewal deadline for 2026, your membership or subscription is now lapsed. We're here to help you reconnect to the community; personalised support options are also available if circumstances make rejoining difficult.</p>
    <a href="#" class="btn-primary">Contact us today</a>
  </div>
</div>
```

### Resources Grid
- **Category:** Card Grid
- **Position:** Lower Page
- **Conversion Function:** education, navigation
- **Tags:** text-cards, resource-hub
- **Reusability:** high

```html
<div class="comp-resources-grid">
  <style>
    .comp-resources-grid {
      --bg-light: #f4f5f6;
      --text-dark: #000000;
      --card-bg: #ffffff;
      --primary: #72246c;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-light);
      padding: 60px 20px;
      text-align: center;
    }
    .comp-resources-grid h2 {
      font-size: 28px;
      font-weight: 300;
      margin: 0 0 12px;
      color: var(--text-dark);
      line-height: 1.2;
    }
    .comp-resources-grid > p {
      font-size: 16px;
      color: #555;
      margin: 0 0 40px;
    }
    .comp-resources-grid .grid-container {
      display: flex;
      flex-direction: column;
      gap: 24px;
      max-width: 1000px;
      margin: 0 auto 40px;
    }
    .comp-resources-grid .resource-card {
      background-color: var(--card-bg);
      padding: 40px 24px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.03);
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-height: 220px;
      border-radius: 2px;
    }
    .comp-resources-grid .resource-card h3 {
      margin: 0 0 16px;
      font-size: 22px;
      font-weight: 400;
      color: var(--text-dark);
    }
    .comp-resources-grid .resource-card p {
      margin: 0;
      font-size: 15px;
      color: #555;
      line-height: 1.6;
    }
    .comp-resources-grid .btn-outline {
      background-color: transparent;
      color: var(--primary);
      border: 1px solid var(--primary);
      padding: 12px 32px;
      font-size: 15px;
      border-radius: 4px;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
      font-weight: 500;
    }
    @media (min-width: 768px) {
      .comp-resources-grid .grid-container {
        flex-direction: row;
        flex-wrap: wrap;
      }
      .comp-resources-grid .resource-card {
        width: calc(33.333% - 16px);
      }
    }
  </style>
  
  <h2>Critical accounting and<br>finance resources</h2>
  <p>For individuals and organizations.</p>
  
  <div class="grid-container">
    <div class="resource-card">
      <h3>Global Wellbeing<br>Support</h3>
      <p>Are you struggling or know someone who is? Help is here. If you're in immediate danger, call emergency services. For free, confidential support, explore 1,300+ vetted services on the world's largest helpline directory here.</p>
    </div>
    <div class="resource-card">
      <h3>Upcoming Events</h3>
      <p>Gain insights from leading experts on a wide range of critical topics at our conferences and events — in-person, live online, or both.</p>
    </div>
    <div class="resource-card">
      <h3>Specialized Learning</h3>
      <p>Enjoy professional development opportunities to hone your skills, maintain relevant licensure, and take your career to the next level.</p>
    </div>
  </div>
  
  <a href="#" class="btn-outline">Explore all learning options</a>
</div>
```

### Simple Footer
- **Category:** Footer
- **Position:** Bottom
- **Conversion Function:** navigation, legal
- **Tags:** dark-theme, inline-links, copyright
- **Reusability:** high

```html
<div class="comp-simple-footer">
  <style>
    .comp-simple-footer {
      --bg-dark: #2d2e38;
      --text-light: #d1d1d1;
      --link-color: #ffffff;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-dark);
      padding: 40px 20px;
      color: var(--text-light);
      font-size: 13px;
      line-height: 1.6;
    }
    .comp-simple-footer .footer-inner {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-simple-footer p {
      margin: 0 0 24px;
      max-width: 800px;
    }
    .comp-simple-footer .footer-links {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 20px;
      align-items: center;
    }
    .comp-simple-footer .footer-links a {
      color: var(--link-color);
      text-decoration: none;
    }
    .comp-simple-footer .footer-links a:hover {
      text-decoration: underline;
    }
    .comp-simple-footer .footer-links .separator {
      color: #666;
      font-size: 12px;
    }
    .comp-simple-footer .privacy-link {
      color: var(--link-color);
      font-weight: 600;
      text-decoration: none;
      display: block;
      margin-top: 12px;
    }
    .comp-simple-footer .privacy-link:hover {
      text-decoration: underline;
    }
  </style>
  
  <div class="footer-inner">
    <p>This site is brought to you by the Association of International Certified Professional Accountants, the global voice of the accounting and finance profession, founded by the American Institute of CPAs and The Chartered Institute of Management Accountants.</p>
    
    <div class="footer-links">
      <a href="#">About</a> <span class="separator">|</span>
      <a href="#">Terms & Conditions</a> <span class="separator">|</span>
      <a href="#">Accessibility</a> <span class="separator">|</span>
      <a href="#">Privacy Policy</a> <span class="separator">|</span>
      <a href="#">Contact</a> <span class="separator">|</span>
      <a href="#">Help</a> <span class="separator">|</span>
      <a href="#">Site Map</a>
    </div>
    
    <a href="#" class="privacy-link">CA Do Not Sell or Share My Personal Information</a>
  </div>
</div>
```

---

## Page: Mobile-Light.Png

<!-- RECONSTRUCTION FAILED: <urlopen error [Errno -3] Temporary failure in name resolution> -->

---

## Page: Tablet-Dark.Png

<!-- RECONSTRUCTION FAILED: <urlopen error [Errno -3] Temporary failure in name resolution> -->

---

## Page: Tablet-Light.Png

<!-- RECONSTRUCTION FAILED: <urlopen error [Errno -3] Temporary failure in name resolution> -->

---

## Page: Wide-Dark.Png

<!-- RECONSTRUCTION FAILED: <urlopen error [Errno -3] Temporary failure in name resolution> -->

---

## Page: Wide-Light.Png

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, utility
- **Tags:** top-bar, search, login, multi-level-nav
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #72246c;
      --primary-hover: #892265;
      --top-bar-bg: #912767;
      --text-dark: #222222;
      --text-light: #ffffff;
      --border-color: #e0e0e0;
      --bg-white: #ffffff;
      font-family: system-ui, -apple-system, sans-serif;
      width: 100%;
      background-color: var(--bg-white);
    }

    /* Top Utility Bar */
    .comp-header-nav .top-bar {
      background-color: var(--top-bar-bg);
      color: var(--text-light);
      padding: 8px 24px;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      font-size: 12px;
      gap: 24px;
    }
    .comp-header-nav .top-bar-item {
      display: flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
    }
    .comp-header-nav .top-bar-item svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }

    /* Main Header Area */
    .comp-header-nav .main-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 40px;
      border-bottom: 1px solid var(--border-color);
      max-width: 1400px;
      margin: 0 auto;
    }
    .comp-header-nav .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 24px;
      font-weight: bold;
      color: var(--primary);
      text-decoration: none;
    }
    .comp-header-nav .logo svg {
      height: 32px;
      width: auto;
    }

    /* Search Bar */
    .comp-header-nav .search-container {
      flex: 1;
      max-width: 500px;
      margin: 0 40px;
      position: relative;
    }
    .comp-header-nav .search-input {
      width: 100%;
      padding: 10px 16px 10px 40px;
      border: 1px solid var(--border-color);
      border-radius: 4px;
      font-size: 14px;
      outline: none;
    }
    .comp-header-nav .search-input:focus {
      border-color: var(--primary);
    }
    .comp-header-nav .search-icon {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      width: 16px;
      height: 16px;
      fill: #666;
    }

    /* Auth Buttons */
    .comp-header-nav .auth-buttons {
      display: flex;
      gap: 12px;
    }
    .comp-header-nav .btn {
      padding: 10px 24px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      text-decoration: none;
      text-align: center;
      transition: all 0.2s;
    }
    .comp-header-nav .btn-primary {
      background-color: var(--primary);
      color: var(--text-light);
      border: 1px solid var(--primary);
    }
    .comp-header-nav .btn-primary:hover {
      background-color: var(--primary-hover);
      border-color: var(--primary-hover);
    }
    .comp-header-nav .btn-outline {
      background-color: transparent;
      color: var(--primary);
      border: 1px solid var(--primary);
    }
    .comp-header-nav .btn-outline:hover {
      background-color: rgba(114, 36, 108, 0.05);
    }

    /* Navigation Menu */
    .comp-header-nav .nav-menu {
      display: flex;
      justify-content: center;
      padding: 16px 40px;
      gap: 24px;
      max-width: 1400px;
      margin: 0 auto;
      flex-wrap: wrap;
    }
    .comp-header-nav .nav-link {
      color: var(--text-dark);
      text-decoration: none;
      font-size: 14px;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .comp-header-nav .nav-link:hover {
      color: var(--primary);
    }
    .comp-header-nav .nav-link svg {
      width: 10px;
      height: 10px;
      fill: currentColor;
    }

    @media (max-width: 1024px) {
      .comp-header-nav .search-container {
        display: none; /* Hide search on smaller screens for simplicity in this static build */
      }
      .comp-header-nav .nav-menu {
        display: none; /* Hide nav on mobile, would typically be a hamburger menu */
      }
      .comp-header-nav .main-header {
        padding: 16px 20px;
      }
    }
  </style>

  <div class="top-bar">
    <div class="top-bar-item">
      <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.31-8.86c-1.77-.45-2.34-.94-2.34-1.67 0-.84.79-1.43 2.1-1.43 1.38 0 1.9.66 1.94 1.64h1.71c-.05-1.34-.87-2.57-2.49-2.97V5H10.9v1.69c-1.51.32-2.72 1.3-2.72 2.81 0 1.79 1.49 2.69 3.66 3.21 1.95.46 2.34 1.15 2.34 1.87 0 .53-.39 1.64-2.25 1.64-1.74 0-2.1-.96-2.15-1.92H8.03c.05 1.68 1.24 2.83 2.87 3.2V19h2.34v-1.67c1.67-.35 2.85-1.36 2.85-2.93-.01-2.18-1.85-2.89-3.78-3.26z"/></svg>
      Currency: US dollars ($)
      <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
    </div>
    <div class="top-bar-item">
      <svg viewBox="0 0 24 24"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
      Cart
    </div>
    <div class="top-bar-item">
      <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/></svg>
      Help
    </div>
  </div>

  <div class="main-header">
    <a href="#" class="logo">
      <svg viewBox="0 0 100 100" style="fill: var(--primary);"><circle cx="50" cy="50" r="40"/><path d="M50 20 L80 80 L20 80 Z" fill="#fff"/></svg>
      Organization Name
    </a>

    <div class="search-container">
      <svg class="search-icon" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      <input type="text" class="search-input" placeholder="Search Website.com">
    </div>

    <div class="auth-buttons">
      <a href="#" class="btn btn-primary">Log in</a>
      <a href="#" class="btn btn-outline">Register</a>
    </div>
  </div>

  <div class="nav-menu">
    <a href="#" class="nav-link">Membership <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
    <a href="#" class="nav-link">Candidates <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
    <a href="#" class="nav-link">Resources <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
    <a href="#" class="nav-link">Learning <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
    <a href="#" class="nav-link">Credentials <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
    <a href="#" class="nav-link">Careers <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
    <a href="#" class="nav-link">News <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
    <a href="#" class="nav-link">Engage365 <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
    <a href="#" class="nav-link">Local sites <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
    <a href="#" class="nav-link">About <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
  </div>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** direct-response, urgency
- **Tags:** gradient-background, cta-button, deadline
- **Reusability:** medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --bg-gradient-start: #d96b1e;
      --bg-gradient-end: #b85514;
      --text-light: #ffffff;
      --text-dark: #72246c;
      --bg-white: #ffffff;
      font-family: system-ui, -apple-system, sans-serif;
      width: 100%;
      background: linear-gradient(135deg, var(--bg-gradient-start) 0%, var(--bg-gradient-end) 100%);
      padding: 80px 40px;
      position: relative;
      overflow: hidden;
    }

    .comp-hero-section .container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 40px;
      position: relative;
      z-index: 2;
    }

    .comp-hero-section .content {
      flex: 1;
      max-width: 600px;
      color: var(--text-light);
    }

    .comp-hero-section .eyebrow {
      font-size: 14px;
      margin-bottom: 16px;
      display: block;
    }

    .comp-hero-section .headline {
      font-size: 42px;
      line-height: 1.2;
      font-weight: 400;
      margin: 0 0 16px 0;
    }

    .comp-hero-section .subheadline {
      font-size: 24px;
      font-weight: 400;
      margin: 0 0 24px 0;
    }

    .comp-hero-section .description {
      font-size: 16px;
      line-height: 1.5;
      margin: 0 0 32px 0;
    }

    .comp-hero-section .description strong {
      font-weight: bold;
    }

    .comp-hero-section .btn {
      display: inline-block;
      background-color: var(--bg-white);
      color: var(--text-dark);
      padding: 12px 32px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      font-size: 16px;
      transition: background-color 0.2s;
    }

    .comp-hero-section .btn:hover {
      background-color: #f0f0f0;
    }

    .comp-hero-section .image-container {
      flex: 1;
      display: flex;
      justify-content: flex-end;
      max-width: 500px;
    }

    .comp-hero-section .hero-image {
      width: 100%;
      height: auto;
      border-radius: 50%;
      box-shadow: 0 20px 40px rgba(0,0,0,0.2);
    }

    /* Pagination Dot */
    .comp-hero-section .pagination {
      position: absolute;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 8px;
    }
    .comp-hero-section .dot {
      width: 10px;
      height: 10px;
      background-color: var(--bg-white);
      border-radius: 50%;
      opacity: 1;
    }

    @media (max-width: 900px) {
      .comp-hero-section .container {
        flex-direction: column;
        text-align: center;
      }
      .comp-hero-section .image-container {
        justify-content: center;
        margin-top: 40px;
      }
      .comp-hero-section .headline {
        font-size: 32px;
      }
    }
  </style>

  <div class="container">
    <div class="content">
      <span class="eyebrow">Welcome to Organization Name</span>
      <h1 class="headline">Is Your June 30 CPE Deadline Approaching?</h1>
      <h2 class="subheadline">Save 20% Before Time Runs Out</h2>
      <p class="description">
        Earn the credits you need with flexible online learning from Organization.
        <br><strong>Save 20%</strong> on eligible CPE products with code <strong>JUNE26</strong>.
      </p>
      <a href="#" class="btn">Secure Your CPE</a>
    </div>
    <div class="image-container">
      <img src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80" alt="Coffee cup with clock hands" class="hero-image">
    </div>
  </div>
  <div class="pagination">
    <div class="dot"></div>
  </div>
</div>
```

### Floating Overlays
- **Category:** Floating Widget
- **Position:** fixed
- **Conversion Function:** support, accessibility
- **Tags:** chat-widget, floating-buttons, accessibility
- **Reusability:** high

```html
<div class="comp-floating-overlays">
  <style>
    .comp-floating-overlays {
      --primary: #72246c;
      --bg-white: #ffffff;
      --text-dark: #222222;
      --text-light: #ffffff;
      --shadow: 0 4px 12px rgba(0,0,0,0.15);
      font-family: system-ui, -apple-system, sans-serif;
    }

    /* Left Floating Tools */
    .comp-floating-overlays .left-tools {
      position: fixed;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      flex-direction: column;
      gap: 8px;
      z-index: 100;
    }

    .comp-floating-overlays .tool-btn {
      width: 40px;
      height: 40px;
      background-color: var(--primary);
      color: var(--text-light);
      border-radius: 0 20px 20px 0;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: var(--shadow);
      border: none;
    }
    .comp-floating-overlays .tool-btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    /* Right Chat Widget */
    .comp-floating-overlays .chat-widget {
      position: fixed;
      right: 20px;
      bottom: 80px;
      width: 280px;
      background-color: var(--bg-white);
      border-radius: 8px;
      box-shadow: var(--shadow);
      padding: 20px;
      text-align: center;
      z-index: 100;
    }

    .comp-floating-overlays .chat-close {
      position: absolute;
      top: 10px;
      right: 10px;
      background: none;
      border: none;
      cursor: pointer;
      color: #999;
    }
    .comp-floating-overlays .chat-close svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    .comp-floating-overlays .chat-title {
      font-size: 16px;
      font-weight: bold;
      color: var(--text-dark);
      margin: 0 0 8px 0;
    }

    .comp-floating-overlays .chat-desc {
      font-size: 12px;
      color: #666;
      margin: 0 0 16px 0;
      line-height: 1.4;
    }

    .comp-floating-overlays .chat-btn {
      background-color: var(--primary);
      color: var(--text-light);
      border: none;
      padding: 8px 24px;
      border-radius: 4px;
      font-size: 14px;
      cursor: pointer;
      width: 100%;
    }

    .comp-floating-overlays .chat-icon-btn {
      position: fixed;
      right: 20px;
      bottom: 20px;
      width: 50px;
      height: 50px;
      background-color: var(--primary);
      color: var(--text-light);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: var(--shadow);
      border: none;
      z-index: 100;
    }
    .comp-floating-overlays .chat-icon-btn svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
  </style>

  <!-- Left Tools -->
  <div class="left-tools">
    <button class="tool-btn" aria-label="Share">
      <svg viewBox="0 0 24 24"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/></svg>
    </button>
    <button class="tool-btn" aria-label="Accessibility">
      <svg viewBox="0 0 24 24"><path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18v2z"/></svg>
    </button>
  </div>

  <!-- Right Chat -->
  <div class="chat-widget">
    <button class="chat-close" aria-label="Close">
      <svg viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
    </button>
    <h3 class="chat-title">Let us assist you</h3>
    <p class="chat-desc">Browse our quick answers, or chat with an Advisor</p>
    <button class="chat-btn">Start chat</button>
  </div>

  <button class="chat-icon-btn" aria-label="Open Chat">
    <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/></svg>
  </button>
</div>
```

### Login Prompt Banner
- **Category:** Banner
- **Position:** mid page
- **Conversion Function:** lead-gen
- **Tags:** login-prompt, thin-banner
- **Reusability:** high

```html
<div class="comp-login-banner">
  <style>
    .comp-login-banner {
      --bg-color: #fcfcfc;
      --border-color: #eaeaea;
      --text-color: #333333;
      --primary: #72246c;
      --primary-hover: #892265;
      --bg-white: #ffffff;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      border-bottom: 1px solid var(--border-color);
      padding: 16px 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 24px;
      flex-wrap: wrap;
    }

    .comp-login-banner .message {
      font-size: 14px;
      color: var(--text-color);
      margin: 0;
    }

    .comp-login-banner .actions {
      display: flex;
      gap: 12px;
    }

    .comp-login-banner .btn {
      padding: 8px 24px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      text-decoration: none;
      text-align: center;
      transition: all 0.2s;
    }

    .comp-login-banner .btn-primary {
      background-color: var(--primary);
      color: var(--bg-white);
      border: 1px solid var(--primary);
    }

    .comp-login-banner .btn-primary:hover {
      background-color: var(--primary-hover);
      border-color: var(--primary-hover);
    }

    .comp-login-banner .btn-outline {
      background-color: var(--bg-white);
      color: var(--primary);
      border: 1px solid var(--border-color);
    }

    .comp-login-banner .btn-outline:hover {
      border-color: var(--primary);
    }
  </style>

  <p class="message">There's more to see when you sign in to Organization.com</p>
  <div class="actions">
    <a href="#" class="btn btn-primary">Log in</a>
    <a href="#" class="btn btn-outline">Register</a>
  </div>
</div>
```

### Services Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** grid-layout, service-cards, icon-cards
- **Reusability:** high

```html
<div class="comp-services-grid">
  <style>
    .comp-services-grid {
      --bg-white: #ffffff;
      --text-dark: #222222;
      --text-muted: #666666;
      --border-color: #eaeaea;
      --shadow: 0 2px 8px rgba(0,0,0,0.05);
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-white);
      padding: 60px 20px;
      text-align: center;
    }

    .comp-services-grid .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-services-grid .section-title {
      font-size: 28px;
      font-weight: 400;
      color: var(--text-dark);
      margin: 0 0 12px 0;
    }

    .comp-services-grid .section-subtitle {
      font-size: 16px;
      color: var(--text-muted);
      margin: 0 0 40px 0;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
      line-height: 1.5;
    }

    .comp-services-grid .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 24px;
      text-align: left;
    }

    .comp-services-grid .card {
      display: flex;
      align-items: center;
      padding: 16px;
      border: 1px solid var(--border-color);
      border-radius: 8px;
      background-color: var(--bg-white);
      box-shadow: var(--shadow);
      text-decoration: none;
      color: inherit;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .comp-services-grid .card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .comp-services-grid .card-img {
      width: 80px;
      height: 60px;
      object-fit: cover;
      border-radius: 4px;
      margin-right: 16px;
      flex-shrink: 0;
    }

    .comp-services-grid .card-content {
      flex: 1;
    }

    .comp-services-grid .card-title {
      font-size: 16px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 4px 0;
    }

    .comp-services-grid .card-desc {
      font-size: 12px;
      color: var(--text-muted);
      margin: 0;
      line-height: 1.4;
    }

    @media (max-width: 768px) {
      .comp-services-grid .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="container">
    <h2 class="section-title">How we help you and the profession evolve</h2>
    <p class="section-subtitle">We empower accounting and finance professionals to adapt, grow, and lead through our lineup of conferences, courses and guides.</p>
    
    <div class="grid">
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=160&q=80" alt="Audit & Assurance" class="card-img">
        <div class="card-content">
          <h3 class="card-title">Audit & Assurance</h3>
          <p class="card-desc">Maintain trust in audit and attestation practices</p>
        </div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1554224154-26032ffc0d04?auto=format&fit=crop&w=160&q=80" alt="Tax" class="card-img">
        <div class="card-content">
          <h3 class="card-title">Tax</h3>
          <p class="card-desc">Access guidance and insights on tax developments</p>
        </div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=160&q=80" alt="Management Accounting" class="card-img">
        <div class="card-content">
          <h3 class="card-title">Management Accounting & Finance</h3>
          <p class="card-desc">Enhance corporate finance strategy</p>
        </div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=160&q=80" alt="People Leadership" class="card-img">
        <div class="card-content">
          <h3 class="card-title">People, Leadership, & Advancement</h3>
          <p class="card-desc">Build leadership, management and coaching skills</p>
        </div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=160&q=80" alt="Technology" class="card-img">
        <div class="card-content">
          <h3 class="card-title">Technology</h3>
          <p class="card-desc">Get AI, data analysis, and cybersecurity learning</p>
        </div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=160&q=80" alt="Firm Practice Management" class="card-img">
        <div class="card-content">
          <h3 class="card-title">Firm Practice Management</h3>
          <p class="card-desc">Manage talent, grow services and adapt today</p>
        </div>
      </a>
    </div>
  </div>
</div>
```

### Advocacy Feature Section
- **Category:** Feature Section
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** background-image, card-overlay, dark-theme
- **Reusability:** medium

```html
<div class="comp-advocacy-feature">
  <style>
    .comp-advocacy-feature {
      --primary: #72246c;
      --primary-hover: #892265;
      --bg-white: #f4f4f6;
      --text-dark: #222222;
      --text-muted: #555555;
      font-family: system-ui, -apple-system, sans-serif;
      width: 100%;
      /* Using a placeholder gradient to simulate the abstract dark background */
      background: linear-gradient(rgba(20,20,30,0.8), rgba(20,20,30,0.8)), url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1920&q=80') center/cover no-repeat;
      padding: 100px 40px;
      display: flex;
      align-items: center;
    }

    .comp-advocacy-feature .container {
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
    }

    .comp-advocacy-feature .card {
      background-color: var(--bg-white);
      padding: 48px;
      max-width: 400px;
      border-radius: 4px;
    }

    .comp-advocacy-feature .title {
      font-size: 28px;
      font-weight: 400;
      color: var(--text-dark);
      margin: 0 0 16px 0;
    }

    .comp-advocacy-feature .desc {
      font-size: 14px;
      line-height: 1.6;
      color: var(--text-muted);
      margin: 0 0 32px 0;
    }

    .comp-advocacy-feature .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      font-size: 14px;
      transition: background-color 0.2s;
    }

    .comp-advocacy-feature .btn:hover {
      background-color: var(--primary-hover);
    }

    @media (max-width: 768px) {
      .comp-advocacy-feature {
        padding: 60px 20px;
      }
      .comp-advocacy-feature .card {
        max-width: 100%;
        padding: 32px;
      }
    }
  </style>

  <div class="container">
    <div class="card">
      <h2 class="title">Advocacy</h2>
      <p class="desc">Advocacy is a core element of our purpose and value proposition. It is a strong mechanism for promoting trust and confidence in the profession as well as our credentials around the world.</p>
      <a href="#" class="btn">Learn more</a>
    </div>
  </div>
</div>
```

### Personalized Support Cards
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, direct-response
- **Tags:** 4-column-grid, image-cards, light-background
- **Reusability:** high

```html
<div class="comp-support-cards">
  <style>
    .comp-support-cards {
      --bg-section: #f4f4f6;
      --bg-white: #ffffff;
      --text-dark: #222222;
      --text-muted: #555555;
      --primary: #72246c;
      --border-color: #eaeaea;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-section);
      padding: 80px 20px;
      text-align: center;
    }

    .comp-support-cards .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-support-cards .section-title {
      font-size: 28px;
      font-weight: 400;
      color: var(--text-dark);
      margin: 0 0 40px 0;
    }

    .comp-support-cards .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
      margin-bottom: 40px;
    }

    .comp-support-cards .card {
      background-color: var(--bg-white);
      border: 1px solid var(--border-color);
      border-radius: 4px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      text-align: center;
    }

    .comp-support-cards .card-img {
      width: 100%;
      height: 160px;
      object-fit: cover;
    }

    .comp-support-cards .card-content {
      padding: 24px;
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .comp-support-cards .card-title {
      font-size: 18px;
      font-weight: 400;
      color: var(--text-dark);
      margin: 0 0 16px 0;
      min-height: 44px; /* Align titles */
    }

    .comp-support-cards .card-desc {
      font-size: 13px;
      line-height: 1.5;
      color: var(--text-muted);
      margin: 0;
    }

    .comp-support-cards .btn-outline {
      display: inline-block;
      background-color: transparent;
      color: var(--primary);
      border: 1px solid var(--primary);
      padding: 10px 24px;
      border-radius: 4px;
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
      transition: background-color 0.2s;
    }

    .comp-support-cards .btn-outline:hover {
      background-color: rgba(114, 36, 108, 0.05);
    }

    @media (max-width: 1024px) {
      .comp-support-cards .grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 600px) {
      .comp-support-cards .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="container">
    <h2 class="section-title">Personalized support to fit your specific needs</h2>
    
    <div class="grid">
      <div class="card">
        <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=400&q=80" alt="Students" class="card-img">
        <div class="card-content">
          <h3 class="card-title">Students</h3>
          <p class="card-desc">Advance your accounting and finance career. Gain the tools, insights, and support to thrive in the profession.</p>
        </div>
      </div>
      <div class="card">
        <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=400&q=80" alt="Public Accounting" class="card-img">
        <div class="card-content">
          <h3 class="card-title">Public Accounting</h3>
          <p class="card-desc">From guidance to leadership, equip public accounting professionals with the resources, learning, and insights to thrive.</p>
        </div>
      </div>
      <div class="card">
        <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=80" alt="Management Accounting" class="card-img">
        <div class="card-content">
          <h3 class="card-title">Management Accounting</h3>
          <p class="card-desc">Unlock exclusive benefits, professional qualifications, and globally recognized credentials designed to keep you ahead.</p>
        </div>
      </div>
      <div class="card">
        <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&w=400&q=80" alt="Business Solutions" class="card-img">
        <div class="card-content">
          <h3 class="card-title">Business Solutions</h3>
          <p class="card-desc">Discover in-demand training and upskilling opportunities designed for firms, organizations, and corporations.</p>
        </div>
      </div>
    </div>

    <a href="#" class="btn-outline">Set up your free account</a>
  </div>
</div>
```

### Reconnect Feature Section
- **Category:** Feature Section
- **Position:** mid page
- **Conversion Function:** direct-response, retention
- **Tags:** background-pattern, card-overlay, light-card
- **Reusability:** medium

```html
<div class="comp-reconnect-feature">
  <style>
    .comp-reconnect-feature {
      --primary: #72246c;
      --primary-hover: #892265;
      --bg-white: #f4f4f6;
      --text-dark: #222222;
      --text-muted: #555555;
      font-family: system-ui, -apple-system, sans-serif;
      width: 100%;
      /* Placeholder for the geometric blue/green background */
      background: url('https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1920&q=80') center/cover no-repeat;
      padding: 100px 40px;
      display: flex;
      align-items: center;
    }

    .comp-reconnect-feature .container {
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
    }

    .comp-reconnect-feature .card {
      background-color: var(--bg-white);
      padding: 48px;
      max-width: 400px;
      border-radius: 4px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .comp-reconnect-feature .title {
      font-size: 28px;
      font-weight: 400;
      color: var(--text-dark);
      margin: 0 0 16px 0;
      line-height: 1.3;
    }

    .comp-reconnect-feature .desc {
      font-size: 14px;
      line-height: 1.6;
      color: var(--text-muted);
      margin: 0 0 32px 0;
    }

    .comp-reconnect-feature .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      font-size: 14px;
      transition: background-color 0.2s;
    }

    .comp-reconnect-feature .btn:hover {
      background-color: var(--primary-hover);
    }

    @media (max-width: 768px) {
      .comp-reconnect-feature {
        padding: 60px 20px;
      }
      .comp-reconnect-feature .card {
        max-width: 100%;
        padding: 32px;
      }
    }
  </style>

  <div class="container">
    <div class="card">
      <h2 class="title">Let's get you reconnected.<br>Rejoin today; support is available.</h2>
      <p class="desc">If you've missed the renewal deadline for 2026, your membership or subscription is now lapsed. We're here to help you reconnect to the community; personalized support options are also available if circumstances make rejoining difficult.</p>
      <a href="#" class="btn">Contact us today</a>
    </div>
  </div>
</div>
```

### Resources Grid
- **Category:** Service Grid
- **Position:** lower page
- **Conversion Function:** education, navigation
- **Tags:** 3-column-grid, text-cards, light-background
- **Reusability:** high

```html
<div class="comp-resources-grid">
  <style>
    .comp-resources-grid {
      --bg-section: #f4f4f6;
      --bg-white: #ffffff;
      --text-dark: #222222;
      --text-muted: #555555;
      --primary: #72246c;
      --border-color: #eaeaea;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-section);
      padding: 80px 20px;
      text-align: center;
    }

    .comp-resources-grid .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-resources-grid .section-title {
      font-size: 28px;
      font-weight: 400;
      color: var(--text-dark);
      margin: 0 0 8px 0;
    }

    .comp-resources-grid .section-subtitle {
      font-size: 14px;
      color: var(--text-muted);
      margin: 0 0 40px 0;
    }

    .comp-resources-grid .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      margin-bottom: 40px;
    }

    .comp-resources-grid .card {
      background-color: var(--bg-white);
      border: 1px solid var(--border-color);