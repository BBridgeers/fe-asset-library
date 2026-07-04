# Reconstructed assets for aloa-org (26 pages)

## Page: About

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #da2b15;
      --text-dark: #333333;
      --text-light: #ffffff;
      --bg-white: #ffffff;
      --font-main: system-ui, -apple-system, sans-serif;
      font-family: var(--font-main);
      position: relative;
      z-index: 100;
      width: 100%;
    }
    .comp-header-top {
      background-color: var(--primary);
      color: var(--text-light);
      padding: 8px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
    }
    .comp-header-search {
      flex: 1;
      max-width: 400px;
    }
    .comp-header-search input {
      width: 100%;
      padding: 6px 12px;
      border-radius: 20px;
      border: none;
      outline: none;
      font-family: var(--font-main);
      font-size: 13px;
    }
    .comp-header-top-right {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-header-links {
      display: flex;
      gap: 15px;
    }
    .comp-header-links a {
      color: var(--text-light);
      text-decoration: none;
      font-weight: 500;
    }
    .comp-header-links a:hover {
      text-decoration: underline;
    }
    .comp-header-social {
      display: flex;
      gap: 10px;
    }
    .comp-header-social a {
      color: var(--text-light);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-header-social svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }
    .comp-header-main {
      background-color: var(--bg-white);
      padding: 0 20px;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      height: 60px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      position: relative;
    }
    .comp-header-logo-container {
      position: absolute;
      left: 40px;
      top: -20px;
      width: 110px;
      height: 110px;
      background: var(--bg-white);
      border-radius: 50%;
      padding: 5px;
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
      z-index: 10;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-header-logo-container svg {
      width: 90%;
      height: 90%;
    }
    .comp-header-menu {
      display: flex;
      gap: 20px;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .comp-header-menu li a {
      color: var(--text-dark);
      text-decoration: none;
      font-size: 13px;
      font-weight: 500;
      text-transform: capitalize;
    }
    .comp-header-menu li a:hover {
      color: var(--primary);
    }
    .comp-header-mobile-toggle {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
    }
    .comp-header-mobile-toggle svg {
      width: 28px;
      height: 28px;
      fill: var(--text-dark);
    }

    @media (max-width: 991px) {
      .comp-header-top {
        flex-direction: column;
        gap: 12px;
        padding: 15px 20px;
      }
      .comp-header-search {
        max-width: 100%;
        width: 100%;
      }
      .comp-header-top-right {
        width: 100%;
        justify-content: space-between;
      }
      .comp-header-main {
        justify-content: space-between;
        padding-left: 120px; /* Make room for logo */
        height: 70px;
      }
      .comp-header-menu {
        display: none; /* Hide desktop menu */
      }
      .comp-header-mobile-toggle {
        display: block;
      }
      .comp-header-logo-container {
        left: 15px;
        top: -15px;
        width: 90px;
        height: 90px;
      }
    }
    @media (max-width: 479px) {
      .comp-header-top-right {
        flex-direction: column;
        gap: 10px;
      }
    }
  </style>

  <div class="comp-header-top">
    <div class="comp-header-search">
      <input type="text" placeholder="Search..." aria-label="Search">
    </div>
    <div class="comp-header-top-right">
      <div class="comp-header-links">
        <a href="#">Member Login</a>
        <a href="#">Join [Company Name]</a>
        <a href="#">Donate to ASF</a>
      </div>
      <div class="comp-header-social">
        <a href="#" aria-label="Facebook">
          <svg viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/></svg>
        </a>
        <a href="#" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
        </a>
      </div>
    </div>
  </div>

  <div class="comp-header-main">
    <div class="comp-header-logo-container">
      <svg viewBox="0 0 100 100" style="fill:var(--primary);">
        <circle cx="50" cy="50" r="48" fill="#fff" stroke="var(--primary)" stroke-width="4"/>
        <path d="M50 15 L25 35 L25 75 L50 85 L75 75 L75 35 Z" fill="var(--primary)"/>
        <circle cx="50" cy="45" r="10" fill="#fff"/>
        <rect x="46" y="55" width="8" height="18" fill="#fff"/>
      </svg>
    </div>
    
    <ul class="comp-header-menu">
      <li><a href="#">About [Company Name] ∨</a></li>
      <li><a href="#">Membership ∨</a></li>
      <li><a href="#">Education ∨</a></li>
      <li><a href="#">Conventions ∨</a></li>
      <li><a href="#">Divisions ∨</a></li>
      <li><a href="#">Keynotes Magazine</a></li>
      <li><a href="#">For Consumers</a></li>
      <li><a href="#">[Company Name] Store</a></li>
    </ul>

    <button class="comp-header-mobile-toggle" aria-label="Open Menu">
      <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
    </button>
  </div>
</div>
```

```html
<div class="comp-hero-about">
  <style>
    .comp-hero-about {
      --primary-dark: #a82f28;
      --text-dark: #242828;
      --bg-light: #e8e8e8;
      --font-main: system-ui, -apple-system, sans-serif;
      font-family: var(--font-main);
      background-color: var(--bg-light);
      background-image: linear-gradient(to right, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.8) 40%, rgba(255,255,255,0.3) 100%);
      position: relative;
      overflow: hidden;
      padding: 80px 20px 60px;
      min-height: 400px;
      display: flex;
      align-items: center;
    }
    .comp-hero-about-inner {
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
      position: relative;
      z-index: 2;
    }
    .comp-hero-about h1 {
      font-size: 48px;
      font-weight: 800;
      color: var(--text-dark);
      margin: 0 0 15px 0;
      line-height: 1.1;
      letter-spacing: -0.5px;
    }
    .comp-hero-about-divider {
      height: 3px;
      background-color: #000;
      width: 100%;
      max-width: 650px;
      margin: 0 0 25px 0;
    }
    .comp-hero-about p {
      font-size: 19px;
      font-weight: 700;
      color: var(--text-dark);
      max-width: 650px;
      margin: 0 0 35px 0;
      line-height: 1.4;
    }
    .comp-hero-about-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 15px;
      max-width: 700px;
    }
    .comp-hero-about-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 12px 24px;
      border: 1px solid var(--primary-dark);
      border-radius: 500px;
      background: #fff;
      color: var(--primary-dark);
      font-weight: 700;
      font-size: 14px;
      text-decoration: none;
      text-transform: uppercase;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      transition: all 0.2s ease;
    }
    .comp-hero-about-btn:hover {
      background: var(--primary-dark);
      color: #fff;
    }
    .comp-hero-about-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }
    .comp-hero-watermark {
      position: absolute;
      right: 5%;
      top: 50%;
      transform: translateY(-50%);
      width: 450px;
      height: 450px;
      opacity: 0.15;
      z-index: 1;
      pointer-events: none;
    }
    
    @media (max-width: 991px) {
      .comp-hero-about {
        padding: 60px 20px 40px;
        background-image: linear-gradient(to bottom, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%);
      }
      .comp-hero-about h1 {
        font-size: 36px;
      }
      .comp-hero-about p {
        font-size: 17px;
      }
      .comp-hero-watermark {
        display: none;
      }
      .comp-hero-about-buttons {
        flex-direction: column;
        align-items: stretch;
      }
      .comp-hero-about-btn {
        width: 100%;
      }
      .comp-hero-about-divider {
        max-width: 100%;
      }
    }
  </style>

  <div class="comp-hero-watermark">
    <svg viewBox="0 0 100 100" style="fill:#000;">
      <circle cx="50" cy="50" r="48" fill="none" stroke="#000" stroke-width="2"/>
      <path d="M50 15 L25 35 L25 75 L50 85 L75 75 L75 35 Z" fill="none" stroke="#000" stroke-width="2"/>
      <circle cx="50" cy="45" r="10" fill="none" stroke="#000" stroke-width="2"/>
      <rect x="46" y="55" width="8" height="18" fill="none" stroke="#000" stroke-width="2"/>
    </svg>
  </div>

  <div class="comp-hero-about-inner">
    <h1>About [Company Name] SPAI</h1>
    <div class="comp-hero-about-divider"></div>
    <p>[Company Name] is dedicated to furthering the industry through education, leadership and promoting professionalism and ethics for security professionals worldwide.</p>
    
    <div class="comp-hero-about-buttons">
      <a href="#" class="comp-hero-about-btn">
        <svg viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>
        JOIN [Company Name]
      </a>
      <a href="#" class="comp-hero-about-btn">
        <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        [Company Name] AWARDS
      </a>
      <a href="#" class="comp-hero-about-btn">
        <svg viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
        [Company Name] HISTORY
      </a>
      <a href="#" class="comp-hero-about-btn">
        <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
        [Company Name] BOARD
      </a>
      <a href="#" class="comp-hero-about-btn">
        <svg viewBox="0 0 24 24"><path d="M21 10h-8.35C11.83 7.67 9.61 6 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c2.61 0 4.83-1.67 5.65-4H13l2 2 2-2 2 2 2-2v-2zm-14 4c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/></svg>
        [Company Name] CONVENTION
      </a>
    </div>
  </div>
</div>
```

```html
<div class="comp-content-split">
  <style>
    .comp-content-split {
      --primary: #da2b15;
      --primary-dark: #a82f28;
      --text-dark: #333333;
      --bg-white: #ffffff;
      --font-main: system-ui, -apple-system, sans-serif;
      font-family: var(--font-main);
      background-color: var(--bg-white);
      padding: 80px 20px;
    }
    .comp-content-split-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      gap: 50px;
      align-items: flex-start;
    }
    .comp-content-split-image {
      flex: 1;
      max-width: 45%;
    }
    .comp-content-split-image img {
      width: 100%;
      height: auto;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      display: block;
    }
    .comp-content-split-text {
      flex: 1;
      color: var(--text-dark);
      font-size: 17px;
      line-height: 1.6;
    }
    .comp-content-split-text p {
      margin-top: 0;
      margin-bottom: 24px;
    }
    .comp-content-split-text strong {
      font-weight: 700;
    }
    .comp-content-split-text a {
      color: var(--primary-dark);
      text-decoration: underline;
      text-underline-offset: 2px;
    }
    .comp-content-split-text a:hover {
      text-decoration: none;
    }
    .comp-content-split-btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 14px 28px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 700;
      font-size: 15px;
      text-transform: uppercase;
      margin-top: 10px;
      border: none;
      cursor: pointer;
      transition: background-color 0.2s ease;
    }
    .comp-content-split-btn:hover {
      background-color: var(--primary-dark);
    }

    @media (max-width: 991px) {
      .comp-content-split {
        padding: 50px 20px;
      }
      .comp-content-split-inner {
        flex-direction: column;
        gap: 30px;
      }
      .comp-content-split-image {
        max-width: 100%;
      }
      .comp-content-split-btn {
        display: block;
        text-align: center;
        width: 100%;
        box-sizing: border-box;
      }
    }
  </style>

  <div class="comp-content-split-inner">
    <div class="comp-content-split-image">
      <!-- Placeholder for the vintage black and white photo -->
      <img src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Vintage group photo of association founders holding a certificate" />
    </div>
    
    <div class="comp-content-split-text">
      <p><strong>[Company Name] Security Professionals Association, Inc.</strong> ([Company Name] SPAI or [Company Name], formerly known as the [Former Company Name]) is a U.S.-based member organization for locksmiths and other physical security professionals worldwide. As the largest association of its sort in North America, [Company Name] — founded in 1955 — focuses on providing hands-on education, certification and networking opportunities for professionals.</p>
      
      <p>Additionally, [Company Name] has divisions for safe technicians <a href="#">(SAVTA)</a>, institutional locksmiths <a href="#">(AIL)</a>, investigative locksmiths <a href="#">(IAIL)</a> and automotive locksmiths <a href="#">(IAAL)</a>. Through these, security professionals receive specialized training and opportunities focused on their respective areas of expertise.</p>
      
      <p>[Company Name]'s <a href="#">continuing education (ACE) program</a> holds webinars and hosts classes at the [Company Name] Training Center (based in [City, State]), at various local and regional locksmith events and at our own conventions: the annual <a href="#">[Company Name] Convention & Security Expo</a>, the annual <a href="#">SAFETECH Convention</a>, the <a href="#">IAAL Auto Lock Expo</a>, IAIL conference and more. [Company Name] Education students can participate in <a href="#">our certification program</a> — the Proficiency Registration Program — to earn certifications in specialized areas of the trade.</p>
      
      <p>Through association programs and staff and board support, members of [Company Name] can benefit from technical advice and legislative information, job referrals, discounts on education and books, and a large network of peer support worldwide.</p>
      
      <a href="#" class="comp-content-split-btn">BE A PART OF [Company Name] TODAY</a>
    </div>
  </div>
</div>
```

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-dark: #231f20;
      --text-light: #ffffff;
      --text-grey: #cccccc;
      --primary-dark: #a82f28;
      --font-main: system-ui, -apple-system, sans-serif;
      font-family: var(--font-main);
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 70px 20px 30px;
    }
    .comp-footer-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 2fr 1fr;
      gap: 50px;
      margin-bottom: 50px;
    }
    .comp-footer-logo {
      display: flex;
      justify-content: flex-start;
      align-items: flex-start;
    }
    .comp-footer-logo-svg {
      width: 180px;
      height: 180px;
      background: #fff;
      border-radius: 50%;
      padding: 10px;
    }
    .comp-footer-col h3 {
      color: var(--primary-dark);
      font-size: 18px;
      margin-top: 0;
      margin-bottom: 25px;
      font-weight: 700;
      text-transform: uppercase;
    }
    .comp-footer-col p {
      color: var(--text-light);
      font-size: 14px;
      line-height: 1.8;
      margin: 0 0 15px 0;
    }
    .comp-footer-col a {
      color: var(--text-light);
      font-size: 14px;
      line-height: 1.8;
      text-decoration: none;
      display: block;
      margin-bottom: 12px;
      transition: color 0.2s ease;
    }
    .comp-footer-col a:hover {
      color: var(--primary-dark);
    }
    .comp-footer-social {
      display: flex;
      gap: 15px;
      margin-bottom: 25px;
    }
    .comp-footer-social a {
      color: var(--primary-dark);
      display: inline-block;
      margin-bottom: 0;
    }
    .comp-footer-social a:hover {
      color: var(--text-light);
    }
    .comp-footer-social svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
    .comp-footer-bottom {
      text-align: center;
      color: var(--text-grey);
      font-size: 14px;
      line-height: 1.6;
    }
    .comp-footer-bottom p {
      margin: 5px 0;
    }

    @media (max-width: 991px) {
      .comp-footer {
        padding: 50px 20px 30px;
      }
      .comp-footer-inner {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 40px;
      }
      .comp-footer-logo {
        justify-content: center;
      }
      .comp-footer-social {
        justify-content: center;
      }
    }
  </style>

  <div class="comp-footer-inner">
    <div class="comp-footer-logo">
      <div class="comp-footer-logo-svg">
        <svg viewBox="0 0 100 100" style="fill:var(--primary-dark); width:100%; height:100%;">
          <circle cx="50" cy="50" r="48" fill="#fff" stroke="var(--primary-dark)" stroke-width="4"/>
          <path d="M50 15 L25 35 L25 75 L50 85 L75 75 L75 35 Z" fill="var(--primary-dark)"/>
          <circle cx="50" cy="45" r="10" fill="#fff"/>
          <rect x="46" y="55" width="8" height="18" fill="#fff"/>
        </svg>
      </div>
    </div>
    
    <div class="comp-footer-col">
      <h3>[Company Name] Security Professionals Association, Inc.</h3>
      <p>Mailing Address:<br>
      [Street Address]<br>
      [Suite Number]<br>
      [City, State Zip]</p>
      
      <div class="comp-footer-social">
        <a href="#" aria-label="Facebook">
          <svg viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.

---

## Page: Blog

### Header Navigation
- **Category:** Header, Global Navigation
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** mobile-responsive, sticky-bar, search-bar
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #da2b15;
      --bg-white: #ffffff;
      --text-dark: #333333;
      --text-light: #ffffff;
      --border-light: #e0e0e0;
      font-family: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      width: 100%;
      position: relative;
      z-index: 100;
    }

    /* Top Bar */
    .comp-header-nav .top-bar {
      background-color: var(--primary);
      color: var(--text-light);
      padding: 10px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
    }

    .comp-header-nav .top-bar-left {
      flex: 1;
      max-width: 400px;
    }

    .comp-header-nav .search-input {
      width: 100%;
      padding: 8px 12px;
      border-radius: 5px;
      border: none;
      font-size: 14px;
      color: var(--text-dark);
      outline: none;
    }

    .comp-header-nav .top-bar-right {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .comp-header-nav .top-links {
      display: flex;
      gap: 15px;
    }

    .comp-header-nav .top-links a {
      color: var(--text-light);
      text-decoration: none;
      font-weight: 500;
    }

    .comp-header-nav .top-links a:hover {
      text-decoration: underline;
    }

    .comp-header-nav .social-icons {
      display: flex;
      gap: 10px;
    }

    .comp-header-nav .social-icons svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
      cursor: pointer;
    }

    /* Main Nav Bar */
    .comp-header-nav .main-bar {
      background-color: var(--bg-white);
      padding: 0 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      height: 80px;
    }

    .comp-header-nav .logo-container {
      position: relative;
      z-index: 10;
      margin-top: -30px; /* Overlap effect */
    }

    .comp-header-nav .logo {
      width: 120px;
      height: 120px;
      background-color: var(--bg-white);
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      box-shadow: 0 4px 10px rgba(0,0,0,0.15);
      border: 4px solid var(--primary);
    }

    .comp-header-nav .logo svg {
      width: 80%;
      height: 80%;
    }

    .comp-header-nav .nav-menu {
      display: flex;
      gap: 25px;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .comp-header-nav .nav-menu li a {
      color: var(--text-dark);
      text-decoration: none;
      font-size: 13.5px;
      font-weight: 500;
      text-transform: capitalize;
      display: flex;
      align-items: center;
      gap: 5px;
      transition: color 0.2s;
    }

    .comp-header-nav .nav-menu li a:hover {
      color: var(--primary);
    }

    .comp-header-nav .nav-menu li a svg {
      width: 10px;
      height: 10px;
      fill: currentColor;
    }

    .comp-header-nav .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 10px;
    }

    .comp-header-nav .mobile-menu-btn svg {
      width: 30px;
      height: 30px;
      fill: var(--text-dark);
    }

    /* Responsive */
    @media (max-width: 991px) {
      .comp-header-nav .nav-menu {
        display: none;
      }
      .comp-header-nav .mobile-menu-btn {
        display: block;
      }
      .comp-header-nav .top-bar {
        flex-direction: column;
        gap: 15px;
        padding: 15px 20px;
      }
      .comp-header-nav .top-bar-left {
        width: 100%;
        max-width: none;
      }
      .comp-header-nav .top-bar-right {
        width: 100%;
        justify-content: space-between;
      }
      .comp-header-nav .logo-container {
        margin-top: 0;
      }
      .comp-header-nav .logo {
        width: 80px;
        height: 80px;
        border-width: 2px;
      }
      .comp-header-nav .main-bar {
        height: auto;
        padding: 10px 20px;
      }
    }
    
    @media (max-width: 479px) {
      .comp-header-nav .top-bar-right {
        flex-direction: column;
        gap: 10px;
      }
    }
  </style>

  <div class="top-bar">
    <div class="top-bar-left">
      <input type="text" class="search-input" placeholder="Search...">
    </div>
    <div class="top-bar-right">
      <div class="top-links">
        <a href="#">Member Login</a>
        <a href="#">Join [Association]</a>
        <a href="#">Donate to [Foundation]</a>
      </div>
      <div class="social-icons">
        <!-- Facebook Icon -->
        <svg viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
        <!-- LinkedIn Icon -->
        <svg viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
      </div>
    </div>
  </div>

  <div class="main-bar">
    <div class="logo-container">
      <div class="logo">
        <!-- Placeholder for the complex badge logo -->
        <svg viewBox="0 0 100 100" fill="none" stroke="var(--primary)" stroke-width="2">
          <circle cx="50" cy="50" r="45" />
          <path d="M30 70 L70 30 M30 30 L70 70" stroke-width="4"/>
          <circle cx="50" cy="50" r="15" fill="var(--primary)"/>
          <path d="M45 50 L45 65 L55 65 L55 50" fill="var(--bg-white)"/>
        </svg>
      </div>
    </div>
    
    <ul class="nav-menu">
      <li><a href="#">About [Association] <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li><a href="#">Membership <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li><a href="#">Education <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li><a href="#">Conventions <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li><a href="#">Divisions <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li><a href="#">Keynotes Magazine</a></li>
      <li><a href="#">For Consumers</a></li>
      <li><a href="#">[Association] Store</a></li>
    </ul>

    <button class="mobile-menu-btn">
      <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
    </button>
  </div>
</div>
```

### Hero Section
- **Category:** Hero, Navigation Hub
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** mobile-responsive, icon-buttons, background-image
- **Reusability:** medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --bg-light: #f4f4f4;
      --text-dark: #242828;
      --text-red: #a82f28;
      --border-red: #a82f28;
      --btn-bg: #ffffff;
      font-family: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-light);
      /* Simulating the wall background with logo */
      background-image: linear-gradient(to right, rgba(244,244,244,1) 40%, rgba(244,244,244,0.7) 100%), url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600');
      background-size: cover;
      background-position: center right;
      padding: 60px 20px 80px;
      position: relative;
      overflow: hidden;
    }

    .comp-hero-section .container {
      max-width: 1200px;
      margin: 0 auto;
      position: relative;
      z-index: 2;
    }

    .comp-hero-section h1 {
      font-size: 51.2px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 10px 0;
      line-height: 1.1;
    }

    .comp-hero-section .divider {
      height: 2px;
      background-color: var(--text-dark);
      width: 100%;
      max-width: 600px;
      margin: 20px 0;
    }

    .comp-hero-section p {
      font-size: 20px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 30px 0;
      max-width: 600px;
    }

    .comp-hero-section .button-group {
      display: flex;
      flex-wrap: wrap;
      gap: 15px;
      max-width: 700px;
    }

    .comp-hero-section .action-btn {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background-color: var(--btn-bg);
      color: var(--text-red);
      border: 1px solid var(--border-red);
      border-radius: 5px;
      padding: 12px 20px;
      font-size: 13.5px;
      font-weight: 700;
      text-transform: uppercase;
      text-decoration: none;
      transition: all 0.2s ease;
      box-shadow: 0 2px 5px rgba(0,0,0,0.05);
    }

    .comp-hero-section .action-btn:hover {
      background-color: var(--text-red);
      color: var(--btn-bg);
    }

    .comp-hero-section .action-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    /* Decorative wall logo simulation */
    .comp-hero-section .wall-logo {
      position: absolute;
      right: 5%;
      top: 50%;
      transform: translateY(-50%);
      width: 400px;
      height: 400px;
      opacity: 0.8;
      pointer-events: none;
      z-index: 1;
    }

    @media (max-width: 991px) {
      .comp-hero-section .wall-logo {
        width: 300px;
        height: 300px;
        right: -50px;
        opacity: 0.3;
      }
    }

    @media (max-width: 767px) {
      .comp-hero-section {
        padding: 40px 20px;
        background-image: linear-gradient(to bottom, rgba(244,244,244,0.9) 0%, rgba(244,244,244,0.9) 100%), url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800');
      }
      .comp-hero-section h1 {
        font-size: 32px;
      }
      .comp-hero-section p {
        font-size: 18px;
      }
      .comp-hero-section .button-group {
        flex-direction: column;
        align-items: stretch;
      }
      .comp-hero-section .action-btn {
        justify-content: center;
      }
      .comp-hero-section .wall-logo {
        display: none;
      }
    }
  </style>

  <!-- Simulating the large embossed logo on the right -->
  <svg class="wall-logo" viewBox="0 0 100 100" fill="none" stroke="#d0d0d0" stroke-width="1">
    <circle cx="50" cy="50" r="45" fill="#e8e8e8" />
    <circle cx="50" cy="50" r="40" stroke="#c0c0c0" stroke-width="2"/>
    <path d="M30 70 L70 30 M30 30 L70 70" stroke-width="3" stroke="#b0b0b0"/>
    <circle cx="50" cy="50" r="12" fill="#d0d0d0"/>
    <path d="M47 50 L47 62 L53 62 L53 50" fill="#c0c0c0"/>
  </svg>

  <div class="container">
    <h1>[Association Name] News</h1>
    <div class="divider"></div>
    <p>Read the latest [Association Name] announcements and happenings.</p>
    
    <div class="button-group">
      <a href="#" class="action-btn">
        <svg viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>
        JOIN [ASSOCIATION]
      </a>
      <a href="#" class="action-btn">
        <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        [ASSOCIATION] AWARDS
      </a>
      <a href="#" class="action-btn">
        <svg viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
        [ASSOCIATION] HISTORY
      </a>
      <a href="#" class="action-btn">
        <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
        [ASSOCIATION] BOARD
      </a>
      <a href="#" class="action-btn">
        <svg viewBox="0 0 24 24"><path d="M12.65 10C11.83 7.67 9.61 6 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c2.61 0 4.83-1.67 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/></svg>
        [ASSOCIATION] CONVENTION
      </a>
    </div>
  </div>
</div>
```

### Announcement Card
- **Category:** Announcement, Content Card
- **Position:** mid page
- **Conversion Function:** direct-response, education
- **Tags:** mobile-responsive, bordered-card, cta-button
- **Reusability:** high

```html
<div class="comp-announcement-card">
  <style>
    .comp-announcement-card {
      --bg-white: #ffffff;
      --border-red: #a82f28;
      --text-red: #a82f28;
      --text-dark: #333333;
      --btn-bg: #da2b15;
      --btn-text: #ffffff;
      font-family: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-white);
      padding: 40px 20px;
      display: flex;
      justify-content: center;
    }

    .comp-announcement-card .card-container {
      width: 100%;
      max-width: 1200px;
      border: 1px solid var(--border-red);
      border-radius: 10px;
      padding: 35px 40px;
      background-color: var(--bg-white);
      box-shadow: 0 4px 10px rgba(0,0,0,0.02);
    }

    .comp-announcement-card h2 {
      color: var(--text-red);
      font-size: 28px;
      font-weight: 700;
      margin: 0 0 20px 0;
      line-height: 1.2;
    }

    .comp-announcement-card p {
      color: var(--text-dark);
      font-size: 19.2px;
      font-weight: 400;
      line-height: 1.5;
      margin: 0 0 25px 0;
      font-family: 'Roboto', system-ui, sans-serif;
    }

    .comp-announcement-card .read-more-btn {
      display: inline-block;
      background-color: var(--btn-bg);
      color: var(--btn-text);
      font-size: 13.5px;
      font-weight: 700;
      text-transform: uppercase;
      text-decoration: none;
      padding: 12px 24px;
      border-radius: 5px;
      transition: background-color 0.2s ease;
    }

    .comp-announcement-card .read-more-btn:hover {
      background-color: var(--border-red);
    }

    @media (max-width: 767px) {
      .comp-announcement-card {
        padding: 20px 15px;
      }
      .comp-announcement-card .card-container {
        padding: 25px 20px;
      }
      .comp-announcement-card h2 {
        font-size: 24px;
      }
      .comp-announcement-card p {
        font-size: 16px;
      }
    }
  </style>

  <div class="card-container">
    <h2>[Association Name] Announces 2026 Board Election Results</h2>
    <p>Meet your [Association Name] Board members who have been elected for 2026-2028.</p>
    <a href="#" class="read-more-btn">READ MORE</a>
  </div>
</div>
```

### Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, credibility, contact
- **Tags:** mobile-responsive, dark-theme, multi-column
- **Reusability:** high

```html
<div class="comp-footer-section">
  <style>
    .comp-footer-section {
      --bg-dark: #231f20;
      --text-light: #ffffff;
      --text-red: #a82f28;
      --text-gray: #cccccc;
      --primary: #da2b15;
      font-family: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 60px 20px 30px;
    }

    .comp-footer-section .footer-grid {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1.5fr 1.5fr 1fr;
      gap: 40px;
    }

    /* Logo Column */
    .comp-footer-section .logo-col {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .comp-footer-section .footer-logo {
      width: 150px;
      height: 150px;
      background-color: #fff;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      border: 4px solid var(--primary);
      margin-bottom: 20px;
    }

    .comp-footer-section .footer-logo svg {
      width: 80%;
      height: 80%;
    }

    /* Address Column */
    .comp-footer-section .col-title {
      color: var(--text-red);
      font-size: 18px;
      font-weight: 700;
      margin: 0 0 20px 0;
      text-transform: uppercase;
    }

    .comp-footer-section p {
      font-family: 'Roboto', system-ui, sans-serif;
      font-size: 14px;
      line-height: 1.8;
      margin: 0 0 10px 0;
      color: var(--text-light);
    }

    /* Contact Column */
    .comp-footer-section .social-row {
      display: flex;
      gap: 15px;
      margin-bottom: 20px;
    }

    .comp-footer-section .social-row a {
      color: var(--text-red);
      background-color: transparent;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: color 0.2s;
    }
    
    .comp-footer-section .social-row a:hover {
      color: var(--primary);
    }

    .comp-footer-section .social-row svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }

    .comp-footer-section .contact-link {
      color: var(--text-light);
      text-decoration: none;
      display: block;
      margin-bottom: 10px;
      font-family: 'Roboto', system-ui, sans-serif;
      font-size: 14px;
      transition: color 0.2s;
    }

    .comp-footer-section .contact-link:hover {
      color: var(--text-red);
    }

    /* Links Column */
    .comp-footer-section .quick-links {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .comp-footer-section .quick-links li {
      margin-bottom: 15px;
    }

    .comp-footer-section .quick-links a {
      color: var(--text-light);
      text-decoration: none;
      font-family: 'Roboto', system-ui, sans-serif;
      font-size: 14px;
      transition: color 0.2s;
    }

    .comp-footer-section .quick-links a:hover {
      color: var(--text-red);
    }

    /* Copyright */
    .comp-footer-section .copyright {
      text-align: center;
      margin-top: 60px;
      padding-top: 20px;
      border-top: 1px solid rgba(255,255,255,0.1);
      font-family: 'Roboto', system-ui, sans-serif;
      font-size: 14px;
      color: var(--text-gray);
    }

    @media (max-width: 991px) {
      .comp-footer-section .footer-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    @media (max-width: 767px) {
      .comp-footer-section .footer-grid {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 30px;
      }
      .comp-footer-section .logo-col {
        align-items: center;
      }
      .comp-footer-section .social-row {
        justify-content: center;
      }
    }
  </style>

  <div class="footer-grid">
    <div class="logo-col">
      <div class="footer-logo">
        <svg viewBox="0 0 100 100" fill="none" stroke="var(--primary)" stroke-width="2">
          <circle cx="50" cy="50" r="45" />
          <path d="M30 70 L70 30 M30 30 L70 70" stroke-width="4"/>
          <circle cx="50" cy="50" r="15" fill="var(--primary)"/>
          <path d="M45 50 L45 65 L55 65 L55 50" fill="#fff"/>
        </svg>
      </div>
    </div>

    <div class="address-col">
      <h3 class="col-title">[Full Association Name, Inc.]</h3>
      <p>Mailing Address:</p>
      <p>1408 N. Riverfront Blvd.</p>
      <p>Suite 303</p>
      <p>[City, ST 12345]</p>
    </div>

    <div class="contact-col">
      <div class="social-row">
        <a href="#" aria-label="Facebook">
          <svg viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
        </a>
        <a href="#" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
        </a>
      </div>
      <a href="tel:5551234567" class="contact-link">[(555) 123-4567]</a>
      <a href="tel:8005550199" class="contact-link">[(800) 555-0199]</a>
      <a href="mailto:info@association.org" class="contact-link">[info@association.org]</a>
      <p style="margin-top: 10px;">[State License #12345678]</p>
      <a href="#" class="contact-link" style="margin-top: 10px;">Privacy Policy</a>
    </div>

    <div class="links-col">
      <h3 class="col-title">QUICK LINKS</h3>
      <ul class="quick-links">
        <li><a href="#">Member Login</a></li>
        <li><a href="#">Register for Classes/Events</a></li>
        <li><a href="#">[Association Name] Convention</a></li>
      </ul>
    </div>
  </div>

  <div class="copyright">
    <p>© 2026 [Full Association Name, Inc.]</p>
    <p>Powered by [Agency Name]</p>
  </div>
</div>
```

---

## Page: Button-Default-0.Png

### Button - About
- **Category:** Navigation
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** button, icon-button, primary-cta
- **Reusability:** high

```html
<div class="comp-button-about">
  <style>
    .comp-button-about {
      /* Design Tokens */
      --color-primary: #da2b15;
      --color-text: #ffffff;
      --font-family: 'aktiv-grotesk-condensed', 'Arial Narrow', system-ui, -apple-system, sans-serif;
      --radius-sm: 5px;
      
      display: inline-block;
    }

    .comp-button-about .btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--color-primary);
      color: var(--color-text);
      font-family: var(--font-family);
      font-size: 24px;
      font-weight: 700;
      text-decoration: none;
      padding: 14px 28px;
      border-radius: var(--radius-sm);
      gap: 14px;
      line-height: 1;
      border: none;
      cursor: pointer;
      transition: background-color 0.2s ease, transform 0.2s ease;
      box-shadow: rgba(0, 0, 0, 0.1) 0px 2px 4px;
    }

    .comp-button-about .btn-primary:hover {
      background-color: #a82f28; /* Darker red from tokens */
      transform: translateY(-1px);
    }

    .comp-button-about .btn-primary:active {
      transform: translateY(0);
    }

    .comp-button-about .icon-shield {
      width: 24px;
      height: 28px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2.5;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
  </style>
  
  <a href="#" class="btn-primary" aria-label="About Us">
    <svg class="icon-shield" viewBox="0 0 24 28" aria-hidden="true">
      <!-- Custom shield path matching the upward-pointing top edge in the design -->
      <path d="M12 2 L3 6 V14 C3 20 8 25 12 27 C16 25 21 20 21 14 V6 L12 2 Z" />
    </svg>
    <span>ABOUT</span>
  </a>
</div>
```

---

## Page: Button-Default-1.Png

### Shield Icon Badge
- **Category:** Trust Badge / Icon
- **Position:** versatile (can be used in buttons, headers, or feature lists)
- **Conversion Function:** trust-building, credibility
- **Tags:** icon, shield, security, trust-badge, primary-color
- **Reusability:** high

**Reconstructed HTML:**

```html
<div class="comp-shield-icon-badge">
  <style>
    .comp-shield-icon-badge {
      /* Design Tokens */
      --color-primary: #da2b15;
      --color-white: #ffffff;
      
      /* Component Styles */
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--color-primary);
      
      /* Sizing based on typical icon button proportions, 
         as the source image is a tight crop */
      width: 48px;
      height: 48px;
      
      /* Assuming sharp corners based on the cropped image, 
         though buttons often have slight radii */
      border-radius: 0; 
    }

    .comp-shield-icon-badge .shield-svg {
      width: 28px;
      height: 28px;
      color: var(--color-white);
    }
  </style>
  
  <svg class="shield-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary: #da2b15`, `--color-white: #ffffff`
- Spacing/Sizing: `48px` container, `28px` icon (inferred for optimal visual weight matching the source)

---

## Page: Button-Default-2.Png

### [Nav Item - About]
- **Category:** Navigation
- **Position:** header
- **Conversion Function:** navigation
- **Tags:** nav-link, primary-color, bold-text, uppercase
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-nav-item-about">
  <style>
    .comp-nav-item-about {
      /* Design Tokens */
      --primary: #da2b15;
      --neutral-50: #ffffff;
      --font-condensed: 'aktiv-grotesk-condensed', system-ui, -apple-system, sans-serif;
      --size-large: 51.2px; /* Using closest token size */
      
      background-color: var(--primary);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      /* Padding adjusted to approximate the tight crop of the source image */
      padding: 12px 16px; 
      box-sizing: border-box;
    }
    
    .comp-nav-item-about .nav-text {
      color: var(--neutral-50);
      font-family: var(--font-condensed);
      font-size: var(--size-large);
      font-weight: 700;
      text-transform: uppercase;
      line-height: 1;
      margin: 0;
      letter-spacing: -0.5px;
      
      /* Simulating the subtle chromatic aberration/edge artifacts visible in the source screenshot */
      text-shadow: 
        -1.5px 0px 0px rgba(255, 180, 0, 0.7), 
        1.5px 0px 0px rgba(180, 0, 255, 0.5);
    }
  </style>
  
  <span class="nav-text">ABOUT</span>
</div>
```

**Design Tokens Used:**
- Colors: `--primary: #da2b15`, `--neutral-50: #ffffff`
- Typography: `font-family: 'aktiv-grotesk-condensed'`, `font-size: 51.2px`, `font-weight: 700`

---

## Page: Card-Default-0.Png

### News Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, navigation
- **Tags:** grid-layout, news-cards, announcements, responsive
- **Reusability:** high

```html
<div class="comp-news-grid">
  <style>
    .comp-news-grid {
      --bg-card: #f4f4f4;
      --text-dark: #242828;
      --text-body: #333333;
      --text-link: #a82f28;
      --font-main: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      font-family: var(--font-main);
      padding: 40px 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .comp-news-grid .news-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
    }
    
    .comp-news-grid .news-card {
      background-color: var(--bg-card);
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
      border: 1px solid #eaeaea;
      display: flex;
      overflow: hidden;
    }
    
    .comp-news-grid .news-card-img-col {
      flex: 0 0 35%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 30px;
    }
    
    .comp-news-grid .news-card.person-card .news-card-img-col {
      padding: 0;
      background-color: #ffffff;
    }
    
    .comp-news-grid .news-card-img-col img {
      max-width: 100%;
      height: auto;
      object-fit: contain;
    }
    
    .comp-news-grid .news-card.person-card .news-card-img-col img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top center;
    }
    
    .comp-news-grid .news-card-content {
      flex: 1;
      padding: 30px 30px 30px 10px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    
    .comp-news-grid .news-card-title {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 12px 0;
      line-height: 1.2;
    }
    
    .comp-news-grid .news-card-text {
      font-size: 16px;
      color: var(--text-body);
      margin: 0 0 16px 0;
      line-height: 1.5;
    }
    
    .comp-news-grid .news-card-link {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-link);
      text-decoration: none;
      text-transform: uppercase;
      display: inline-block;
      transition: color 0.2s ease;
    }
    
    .comp-news-grid .news-card-link:hover {
      text-decoration: underline;
      color: #8a2520; /* Slightly darker red for hover */
    }

    @media (max-width: 991px) {
      .comp-news-grid .news-grid {
        grid-template-columns: 1fr;
      }
    }
    
    @media (max-width: 576px) {
      .comp-news-grid .news-card {
        flex-direction: column;
      }
      .comp-news-grid .news-card-img-col {
        flex: none;
        width: 100%;
        padding: 20px;
      }
      .comp-news-grid .news-card.person-card .news-card-img-col {
        height: 250px;
      }
      .comp-news-grid .news-card-content {
        padding: 20px;
      }
    }
  </style>
  
  <div class="news-grid">
    <!-- Card 1 -->
    <div class="news-card">
      <div class="news-card-img-col">
        <img src="/images/placeholder-logo-cards.png" alt="Play Your Cards Right 70 Years Las Vegas" />
      </div>
      <div class="news-card-content">
        <h3 class="news-card-title">ALOA 2026 Registration Is Open!</h3>
        <p class="news-card-text">Join us June 21-27 in Las Vegas.</p>
        <div><a href="#" class="news-card-link">FIND OUT MORE</a></div>
      </div>
    </div>
    
    <!-- Card 2 -->
    <div class="news-card person-card">
      <div class="news-card-img-col">
        <img src="/images/placeholder-person-speaker.jpg" alt="Keynote Speaker Lee Odess" />
      </div>
      <div class="news-card-content">
        <h3 class="news-card-title">NEW! Keynote Speaker at ALOA 2026 in Las Vegas</h3>
        <p class="news-card-text">Keynote speaker Lee Odess will discuss the changing trends shaping our industry.</p>
        <div><a href="#" class="news-card-link">LEARN MORE</a></div>
      </div>
    </div>
    
    <!-- Card 3 -->
    <div class="news-card">
      <div class="news-card-img-col">
        <img src="/images/placeholder-logo-association.png" alt="ALOA Security Professionals Association, Inc." />
      </div>
      <div class="news-card-content">
        <h3 class="news-card-title">ALOA Announces 2026 Board Election Results</h3>
        <p class="news-card-text">Meet your ALOA Board members who have been elected for 2026-2028.</p>
        <div><a href="#" class="news-card-link">LEARN MORE</a></div>
      </div>
    </div>
    
    <!-- Card 4 -->
    <div class="news-card">
      <div class="news-card-img-col">
        <img src="/images/placeholder-logo-cards.png" alt="Play Your Cards Right 70 Years Las Vegas" />
      </div>
      <div class="news-card-content">
        <h3 class="news-card-title">NOTICE: ALOA Does Not Sell Attendee Lists</h3>
        <p class="news-card-text">If a vendor contacts you about purchasing an ALOA Convention attendee list, please ignore the message.</p>
      </div>
    </div>
  </div>
</div>
```

---

## Page: Card-Default-1.Png

### Event Promo Card
- **Category:** Direct-Response, Event Promotion
- **Position:** mid page
- **Conversion Function:** lead-gen, direct-response
- **Tags:** event-registration, call-to-action, card-layout, responsive
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-event-promo">
  <style>
    .comp-event-promo {
      /* Design Tokens */
      --bg-color: #f4f4f4;
      --text-main: #242828;
      --text-accent: #a82f28;
      --font-family: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      --radius-md: 10px;
      
      /* Component Styles */
      background-color: var(--bg-color);
      border-radius: var(--radius-md);
      padding: 50px 60px;
      font-family: var(--font-family);
      display: flex;
      align-items: center;
      gap: 60px;
      max-width: 1000px;
      margin: 0 auto;
      box-sizing: border-box;
    }

    .comp-event-promo__image-wrapper {
      flex: 0 0 auto;
      width: 320px; /* Approximate width to match visual proportion */
    }

    .comp-event-promo__image {
      width: 100%;
      height: auto;
      display: block;
      object-fit: contain;
    }

    .comp-event-promo__content {
      flex: 1 1 auto;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .comp-event-promo__heading {
      color: var(--text-main);
      font-size: 32px;
      font-weight: 700;
      line-height: 1.2;
      margin: 0;
    }

    .comp-event-promo__text {
      color: var(--text-main);
      font-size: 24px;
      font-weight: 400;
      line-height: 1.4;
      margin: 0;
    }

    .comp-event-promo__link {
      color: var(--text-accent);
      font-size: 25px;
      font-weight: 700;
      text-decoration: none;
      text-transform: uppercase;
      display: inline-block;
      margin-top: 10px;
      transition: opacity 0.2s ease;
    }

    .comp-event-promo__link:hover {
      opacity: 0.8;
    }

    /* Responsive Styles */
    @media (max-width: 768px) {
      .comp-event-promo {
        flex-direction: column;
        padding: 40px 25px;
        text-align: center;
        gap: 40px;
      }

      .comp-event-promo__image-wrapper {
        width: 260px;
        max-width: 100%;
      }

      .comp-event-promo__heading {
        font-size: 28px;
      }

      .comp-event-promo__text {
        font-size: 20px;
      }
      
      .comp-event-promo__link {
        font-size: 22px;
      }
    }
  </style>
  
  <div class="comp-event-promo__image-wrapper">
    <img src="/images/event-theme-graphic.png" alt="Event Theme Graphic with Playing Cards" class="comp-event-promo__image">
  </div>
  
  <div class="comp-event-promo__content">
    <h2 class="comp-event-promo__heading">[Event Name] 2026 Registration Is Open!</h2>
    <p class="comp-event-promo__text">Join us [Month] [Dates] in [City].</p>
    <a href="#" class="comp-event-promo__link">FIND OUT MORE</a>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #f4f4f4`, `--text-main: #242828`, `--text-accent: #a82f28`
- Spacing: `padding: 50px 60px`, `gap: 60px`, `gap: 20px`
- Typography: `font-size: 32px` (heading), `font-size: 24px` (body), `font-size: 25px` (link), `font-weight: 700`, `font-weight: 400`
- Border Radius: `--radius-md: 10px`

---

## Page: Card-Default-2.Png

```html
### Event Promo Graphic
- **Category:** Hero, Promotional Graphic, Event Branding
- **Position:** mid page
- **Conversion Function:** education, credibility, event-awareness
- **Tags:** event-logo, custom-graphic, responsive-scale
- **Reusability:** low

```html
<div class="comp-event-promo">
  <style>
    .comp-event-promo {
      /* Design Tokens */
      --bg-color: #f4f4f4;
      --primary-red: #da2b15;
      --card-black: #000000;
      --text-white: #ffffff;
      --text-gray: #7b7b7b;
      --suit-gray: #aaaaaa;
      --suit-pink: #ffcccc;

      background-color: var(--bg-color);
      padding: 60px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      overflow: hidden;
      box-sizing: border-box;
      width: 100%;
    }

    .comp-event-promo * {
      box-sizing: border-box;
    }

    .comp-event-promo .title {
      font-family: 'Brush Script MT', 'Lucida Handwriting', 'Segoe UI Historic', cursive;
      font-size: 46px;
      color: var(--card-black);
      margin: 0 0 -15px 0;
      z-index: 10;
      position: relative;
      text-align: center;
      font-weight: normal;
    }

    .comp-event-promo .cards-container {
      width: 500px;
      height: 250px;
      position: relative;
      margin: 0 auto;
    }

    .comp-event-promo .card {
      width: 135px;
      height: 195px;
      border-radius: 10px;
      border: 4px solid var(--text-white);
      position: absolute;
      display: flex;
      justify-content: center;
      align-items: center;
      box-shadow: 0 6px 12px rgba(0,0,0,0.15);
      transform-origin: bottom center;
    }

    .comp-event-promo .card.black {
      background-color: var(--card-black);
      color: var(--text-white);
    }

    .comp-event-promo .card.red {
      background-color: var(--primary-red);
      color: var(--text-white);
    }

    /* Precise Positioning and Rotation for Fan Effect */
    .comp-event-promo .card-1 { left: 15px; bottom: 30px; transform: rotate(-16deg); z-index: 1; }
    .comp-event-promo .card-2 { left: 125px; bottom: 5px; transform: rotate(-5deg); z-index: 2; }
    .comp-event-promo .card-3 { left: 245px; bottom: 5px; transform: rotate(5deg); z-index: 3; }
    .comp-event-promo .card-4 { left: 355px; bottom: 30px; transform: rotate(16deg); z-index: 4; }

    .comp-event-promo .corner {
      position: absolute;
      top: 8px;
      left: 10px;
      display: flex;
      flex-direction: column;
      align-items: center;
      line-height: 1;
    }

    .comp-event-promo .corner-num {
      font-family: 'Arial Black', 'Impact', sans-serif;
      font-size: 22px;
      font-weight: 900;
    }

    .comp-event-promo .corner-suit {
      font-size: 20px;
      margin-top: 2px;
      line-height: 1;
    }

    .comp-event-promo .card.black .corner-suit { color: var(--suit-gray); }
    .comp-event-promo .card.red .corner-suit { color: var(--suit-pink); }

    .comp-event-promo .card-letter {
      font-family: 'Rockwell', 'Courier Bold', 'Georgia', serif;
      font-size: 95px;
      font-weight: bold;
      line-height: 1;
      margin-top: 10px;
    }

    .comp-event-promo .subtitle {
      font-family: 'Brush Script MT', 'Lucida Handwriting', 'Segoe UI Historic', cursive;
      font-size: 42px;
      color: var(--text-gray);
      margin: -40px 0 0 0;
      z-index: 10;
      position: relative;
      text-align: center;
      font-weight: normal;
      /* Thick outline effect to cut through cards */
      text-shadow:
        -4px -4px 0 var(--bg-color),
         4px -4px 0 var(--bg-color),
        -4px  4px 0 var(--bg-color),
         4px  4px 0 var(--bg-color),
        -4px  0px 0 var(--bg-color),
         4px  0px 0 var(--bg-color),
         0px -4px 0 var(--bg-color),
         0px  4px 0 var(--bg-color);
    }

    .comp-event-promo .location {
      font-family: 'Arial Black', 'Impact', sans-serif;
      font-size: 40px;
      font-weight: 900;
      color: var(--text-gray);
      letter-spacing: 6px;
      margin: -5px 0 0 0;
      text-align: center;
      text-transform: uppercase;
    }

    /* Responsive scaling for smaller screens */
    @media (max-width: 600px) {
      .comp-event-promo {
        padding: 40px 10px 0 10px;
      }
      .comp-event-promo .graphic-wrapper {
        transform: scale(0.7);
        transform-origin: top center;
        margin-bottom: -80px; /* Compensate for scaled height */
      }
    }
    
    @media (max-width: 400px) {
      .comp-event-promo .graphic-wrapper {
        transform: scale(0.55);
        margin-bottom: -120px;
      }
    }
  </style>

  <div class="graphic-wrapper">
    <h2 class="title">Play Your Cards Right</h2>
    
    <div class="cards-container">
      <div class="card black card-1">
        <div class="corner">
          <span class="corner-num">2</span>
          <span class="corner-suit">&spades;</span>
        </div>
        <span class="card-letter">A</span>
      </div>
      
      <div class="card red card-2">
        <div class="corner">
          <span class="corner-num">0</span>
          <span class="corner-suit">&hearts;</span>
        </div>
        <span class="card-letter">C</span>
      </div>
      
      <div class="card black card-3">
        <div class="corner">
          <span class="corner-num">2</span>
          <span class="corner-suit">&clubs;</span>
        </div>
        <span class="card-letter">M</span>
      </div>
      
      <div class="card red card-4">
        <div class="corner">
          <span class="corner-num">6</span>
          <span class="corner-suit">&diams;</span>
        </div>
        <span class="card-letter">E</span>
      </div>
    </div>

    <div class="subtitle">[XX] Years</div>
    <div class="location">[CITY]</div>
  </div>
</div>
```

---

## Page: Contact

### Header Navigation
- **Category:** Header Navigation
- **Position:** above fold
- **Conversion Function:** navigation, direct-response (login/join)
- **Tags:** mobile-responsive, sticky-bar, search-bar, multi-level-nav
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #da2b15;
      --text-dark: #333333;
      --text-light: #ffffff;
      --bg-white: #ffffff;
      --font-main: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      font-family: var(--font-main);
      position: relative;
      z-index: 100;
    }

    .comp-header-nav .top-bar {
      background-color: var(--primary);
      color: var(--text-light);
      padding: 10px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
    }

    .comp-header-nav .top-bar-left {
      flex: 1;
      max-width: 400px;
    }

    .comp-header-nav .search-input {
      width: 100%;
      padding: 8px 12px;
      border-radius: 20px;
      border: none;
      outline: none;
      font-family: var(--font-main);
    }

    .comp-header-nav .top-bar-right {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .comp-header-nav .top-links {
      display: flex;
      gap: 15px;
    }

    .comp-header-nav .top-links a {
      color: var(--text-light);
      text-decoration: none;
      font-weight: 500;
    }

    .comp-header-nav .top-links a:hover {
      text-decoration: underline;
    }

    .comp-header-nav .social-icons {
      display: flex;
      gap: 10px;
    }

    .comp-header-nav .social-icons svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    .comp-header-nav .main-nav {
      background-color: var(--bg-white);
      padding: 0 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 60px;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
      position: relative;
    }

    .comp-header-nav .logo-container {
      position: absolute;
      top: 0;
      left: 20px;
      z-index: 10;
    }

    .comp-header-nav .logo {
      width: 120px;
      height: 120px;
      background-color: var(--bg-white);
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      box-shadow: 0 2px 5px rgba(0,0,0,0.2);
      padding: 5px;
    }

    .comp-header-nav .logo img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      border-radius: 50%;
    }

    .comp-header-nav .nav-links {
      display: flex;
      gap: 25px;
      margin-left: 160px; /* Space for logo */
      flex: 1;
      justify-content: flex-end;
    }

    .comp-header-nav .nav-links a {
      color: var(--text-dark);
      text-decoration: none;
      font-size: 13.5px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .comp-header-nav .nav-links a:hover {
      color: var(--primary);
    }

    .comp-header-nav .dropdown-icon {
      width: 10px;
      height: 10px;
      fill: currentColor;
    }

    .comp-header-nav .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 10px;
    }

    .comp-header-nav .mobile-menu-btn svg {
      width: 24px;
      height: 24px;
      fill: var(--text-dark);
    }

    @media (max-width: 991px) {
      .comp-header-nav .top-bar {
        flex-direction: column;
        gap: 15px;
        padding: 15px 20px;
      }
      .comp-header-nav .top-bar-left {
        max-width: 100%;
      }
      .comp-header-nav .nav-links {
        display: none;
      }
      .comp-header-nav .mobile-menu-btn {
        display: block;
        margin-left: auto;
      }
      .comp-header-nav .logo {
        width: 100px;
        height: 100px;
      }
      .comp-header-nav .logo-container {
        left: 10px;
      }
    }
  </style>

  <div class="top-bar">
    <div class="top-bar-left">
      <input type="text" class="search-input" placeholder="Search...">
    </div>
    <div class="top-bar-right">
      <div class="top-links">
        <a href="#">Member Login</a>
        <a href="#">Join [Company]</a>
        <a href="#">Donate to ASF</a>
      </div>
      <div class="social-icons">
        <a href="#" aria-label="Facebook">
          <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
        </a>
        <a href="#" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
        </a>
      </div>
    </div>
  </div>

  <div class="main-nav">
    <div class="logo-container">
      <div class="logo">
        <img src="https://placehold.co/120x120/da2b15/ffffff?text=LOGO" alt="Company Logo">
      </div>
    </div>
    
    <div class="nav-links">
      <a href="#">About [Company] <svg class="dropdown-icon" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></a>
      <a href="#">Membership <svg class="dropdown-icon" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></a>
      <a href="#">Education <svg class="dropdown-icon" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></a>
      <a href="#">Conventions <svg class="dropdown-icon" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></a>
      <a href="#">Divisions <svg class="dropdown-icon" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></a>
      <a href="#">Keynotes Magazine</a>
      <a href="#">For Consumers</a>
      <a href="#">[Company] Store</a>
    </div>

    <button class="mobile-menu-btn" aria-label="Menu">
      <svg viewBox="0 0 24 24"><path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>
    </button>
  </div>
</div>
```

### Page Title Hero
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** navigation, context-setting
- **Tags:** page-header, background-image
- **Reusability:** high

```html
<div class="comp-page-title-hero">
  <style>
    .comp-page-title-hero {
      --bg-color: #e8e8e8;
      --text-dark: #242828;
      --font-main: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      font-family: var(--font-main);
      background-color: var(--bg-color);
      background-image: linear-gradient(to right, rgba(232,232,232,1) 40%, rgba(232,232,232,0.7) 100%), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000');
      background-size: cover;
      background-position: center right;
      padding: 80px 20px 40px 20px;
      position: relative;
      overflow: hidden;
    }

    .comp-page-title-hero .container {
      max-width: 1200px;
      margin: 0 auto;
      position: relative;
      z-index: 2;
    }

    .comp-page-title-hero h1 {
      font-size: 51.2px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0;
      line-height: 1.1;
      padding-bottom: 15px;
      display: inline-block;
      position: relative;
    }

    .comp-page-title-hero h1::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 150%; /* Extends past the text */
      max-width: 600px;
      height: 3px;
      background-color: #000000;
    }

    .comp-page-title-hero .watermark {
      position: absolute;
      right: 10%;
      top: 50%;
      transform: translateY(-50%);
      width: 300px;
      height: 300px;
      opacity: 0.15;
      pointer-events: none;
      z-index: 1;
    }

    @media (max-width: 768px) {
      .comp-page-title-hero {
        padding: 60px 20px 30px 20px;
      }
      .comp-page-title-hero h1 {
        font-size: 36px;
      }
      .comp-page-title-hero h1::after {
        width: 100%;
      }
      .comp-page-title-hero .watermark {
        width: 200px;
        height: 200px;
        right: -50px;
      }
    }
  </style>

  <img src="https://placehold.co/300x300/000000/ffffff?text=LOGO+MARK" alt="" class="watermark">
  
  <div class="container">
    <h1>Get In Touch</h1>
  </div>
</div>
```

### Contact Information & Image
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** education, direct-response
- **Tags:** contact-details, image-grid, email-links
- **Reusability:** medium

```html
<div class="comp-contact-info-section">
  <style>
    .comp-contact-info-section {
      --text-dark: #242828;
      --text-main: #333333;
      --link-color: #a82f28;
      --font-main: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      font-family: var(--font-main);
      padding: 60px 20px;
      background-color: #ffffff;
    }

    .comp-contact-info-section .container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: start;
    }

    .comp-contact-info-section .info-column {
      color: var(--text-main);
      font-size: 19.2px;
      line-height: 1.5;
    }

    .comp-contact-info-section h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-dark);
      margin-top: 0;
      margin-bottom: 15px;
    }

    .comp-contact-info-section p {
      margin-bottom: 25px;
    }

    .comp-contact-info-section .divider {
      height: 1px;
      background-color: #cccccc;
      margin: 30px 0;
    }

    .comp-contact-info-section h3 {
      font-size: 20px;
      font-weight: 700;
      color: var(--text-dark);
      margin-top: 30px;
      margin-bottom: 10px;
      text-transform: uppercase;
    }

    .comp-contact-info-section a {
      color: var(--link-color);
      text-decoration: underline;
      font-weight: 400;
    }

    .comp-contact-info-section a:hover {
      text-decoration: none;
    }

    .comp-contact-info-section .image-column img {
      width: 100%;
      height: auto;
      border-radius: 5px;
      box-shadow: 0 4px 10px rgba(0,0,0,0.1);
      object-fit: cover;
    }

    @media (max-width: 991px) {
      .comp-contact-info-section .container {
        grid-template-columns: 1fr;
        gap: 40px;
      }
    }
  </style>

  <div class="container">
    <div class="info-column">
      <h2>Mailing Address:</h2>
      <p>
        1408 N. Riverfront Blvd.<br>
        Suite 303<br>
        Dallas, TX 75207
      </p>

      <h2>Shipping/Warehouse Address for Freight and Packages:</h2>
      <p>
        1471 Prudential Drive<br>
        Dallas, TX 75235
      </p>

      <div class="divider"></div>

      <p>
        For general inquiries, fill out the form below. Otherwise, please use the following email addresses, or call (214) 819-9733 or (800) 532-2562.
      </p>

      <h3>MEMBERSHIP</h3>
      <p><a href="mailto:membership@example.org">membership@example.org</a></p>

      <h3>EDUCATION</h3>
      <p><a href="mailto:education@example.org">education@example.org</a></p>

      <h3>CONVENTIONS</h3>
      <p><a href="mailto:conventions@example.org">conventions@example.org</a></p>
    </div>

    <div class="image-column">
      <img src="https://images.unsplash.com/photo-1558025137-0b406e9cb1db?auto=format&fit=crop&q=80&w=800" alt="Lock hardware and cylinders">
    </div>
  </div>
</div>
```

### Contact Form
- **Category:** Contact Form
- **Position:** mid page
- **Conversion Function:** lead-gen, direct-response
- **Tags:** form, recaptcha, input-fields
- **Reusability:** high

```html
<div class="comp-contact-form-section">
  <style>
    .comp-contact-form-section {
      --primary: #da2b15;
      --heading-color: #a82f28;
      --border-color: #333333;
      --input-border: #cccccc;
      --bg-white: #ffffff;
      --text-main: #333333;
      --font-main: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      font-family: var(--font-main);
      padding: 0 20px 60px 20px;
      background-color: #ffffff;
    }

    .comp-contact-form-section .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-contact-form-section .form-wrapper {
      border: 1px solid var(--border-color);
      padding: 40px;
      background-color: var(--bg-white);
      border-radius: 5px;
    }

    .comp-contact-form-section h2 {
      color: var(--heading-color);
      font-size: 28px;
      font-weight: 700;
      margin-top: 0;
      margin-bottom: 25px;
    }

    .comp-contact-form-section .form-group {
      margin-bottom: 20px;
    }

    .comp-contact-form-section input[type="text"],
    .comp-contact-form-section input[type="email"],
    .comp-contact-form-section input[type="tel"],
    .comp-contact-form-section textarea {
      width: 100%;
      padding: 12px 15px;
      border: 1px solid var(--input-border);
      border-radius: 5px;
      font-size: 16px;
      font-family: var(--font-main);
      color: var(--text-main);
      box-sizing: border-box;
    }

    .comp-contact-form-section input::placeholder,
    .comp-contact-form-section textarea::placeholder {
      color: #999;
    }

    .comp-contact-form-section textarea {
      height: 120px;
      resize: vertical;
    }

    .comp-contact-form-section .recaptcha-placeholder {
      width: 300px;
      height: 78px;
      background-color: #f9f9f9;
      border: 1px solid #d3d3d3;
      border-radius: 3px;
      display: flex;
      align-items: center;
      padding: 0 12px;
      margin-bottom: 25px;
      box-shadow: 0px 0px 4px 1px rgba(0,0,0,0.08);
    }

    .comp-contact-form-section .recaptcha-placeholder .checkbox {
      width: 28px;
      height: 28px;
      border: 2px solid #c1c1c1;
      border-radius: 2px;
      background: #fff;
      margin-right: 12px;
    }

    .comp-contact-form-section .recaptcha-placeholder .text {
      font-family: Roboto, helvetica, arial, sans-serif;
      font-size: 14px;
      color: #222;
      flex: 1;
    }

    .comp-contact-form-section .recaptcha-placeholder .logo {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    
    .comp-contact-form-section .recaptcha-placeholder .logo svg {
      width: 32px;
      height: 32px;
      fill: #4285f4;
    }
    
    .comp-contact-form-section .recaptcha-placeholder .logo span {
      font-size: 10px;
      color: #555;
      margin-top: 2px;
    }

    .comp-contact-form-section .submit-btn {
      background-color: var(--primary);
      color: #ffffff;
      border: none;
      padding: 12px 30px;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      border-radius: 3px;
      text-transform: uppercase;
      transition: background-color 0.3s;
    }

    .comp-contact-form-section .submit-btn:hover {
      background-color: #b82210;
    }

    @media (max-width: 768px) {
      .comp-contact-form-section .form-wrapper {
        padding: 20px;
      }
      .comp-contact-form-section .recaptcha-placeholder {
        width: 100%;
        max-width: 300px;
      }
    }
  </style>

  <div class="container">
    <div class="form-wrapper">
      <h2>Contact Us</h2>
      <form action="#" method="POST">
        <div class="form-group">
          <input type="text" name="name" placeholder="Name" required>
        </div>
        <div class="form-group">
          <input type="email" name="email" placeholder="Email" required>
        </div>
        <div class="form-group">
          <input type="tel" name="phone" placeholder="Phone">
        </div>
        <div class="form-group">
          <textarea name="message" placeholder="Your Message" required></textarea>
        </div>
        
        <!-- Simulated reCAPTCHA -->
        <div class="recaptcha-placeholder">
          <div class="checkbox"></div>
          <div class="text">I'm not a robot</div>
          <div class="logo">
            <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
            <span>reCAPTCHA</span>
          </div>
        </div>

        <button type="submit" class="submit-btn">SEND</button>
      </form>
    </div>
  </div>
</div>
```

### Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, trust-building
- **Tags:** dark-theme, quick-links, contact-info
- **Reusability:** high

```html
<div class="comp-footer-section">
  <style>
    .comp-footer-section {
      --bg-dark: #231f20;
      --text-light: #ffffff;
      --heading-color: #a82f28;
      --font-main: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      font-family: var(--font-main);
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 60px 20px 30px 20px;
    }

    .comp-footer-section .container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 2fr 1fr;
      gap: 40px;
    }

    .comp-footer-section .logo-col {
      display: flex;
      justify-content: center;
      align-items: flex-start;
    }

    .comp-footer-section .logo {
      width: 150px;
      height: 150px;
      background-color: #000;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      border: 2px solid #fff;
    }

    .comp-footer-section .logo img {
      width: 90%;
      height: 90%;
      object-fit: contain;
    }

    .comp-footer-section h3 {
      color: var(--heading-color);
      font-size: 18px;
      font-weight: 700;
      margin-top: 0;
      margin-bottom: 20px;
      text-transform: uppercase;
    }

    .comp-footer-section .contact-col p {
      font-size: 14px;
      line-height: 1.8;
      margin: 0 0 15px 0;
    }

    .comp-footer-section .contact-col a {
      color: var(--text-light);
      text-decoration: none;
    }

    .comp-footer-section .contact-col a:hover {
      text-decoration: underline;
    }

    .comp-footer-section .social-icons {
      display: flex;
      gap: 15px;
      margin: 20px 0;
    }

    .comp-footer-section .social-icons a {
      color: var(--heading-color);
    }

    .comp-footer-section .social-icons svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }

    .comp-footer-section .links-col ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .comp-footer-section .links-col li {
      margin-bottom: 12px;
    }

    .comp-footer-section .links-col a {
      color: var(--text-light);
      text-decoration: none;
      font-size: 14px;
    }

    .comp-footer-section .links-col a:hover {
      text-decoration: underline;
    }

    .comp-footer-section .copyright {
      text-align: center;
      margin-top: 60px;
      padding-top: 20px;
      font-size: 14px;
      color: #999;
    }

    @media (max-width: 991px) {
      .comp-footer-section .container {
        grid-template-columns: 1fr;
        text-align: center;
      }
      .comp-footer-section .logo-col {
        justify-content: center;
      }
      .comp-footer-section .social-icons {
        justify-content: center;
      }
    }
  </style>

  <div class="container">
    <div class="logo-col">
      <div class="logo">
        <img src="https://placehold.co/150x150/000000/ffffff?text=LOGO" alt="Company Logo">
      </div>
    </div>

    <div class="contact-col">
      <h3>[Company] Security Professionals Association, Inc.</h3>
      <p>
        Mailing Address:<br>
        1408 N. Riverfront Blvd.<br>
        Suite 303<br>
        Dallas, TX 75207
      </p>
      
      <div class="social-icons">
        <a href="#" aria-label="Facebook">
          <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
        </a>
        <a href="#" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
        </a>
      </div>

      <p>
        (214) 819-9733<br>
        (800) 532-2562<br>
        <a href="mailto:membership@example.org">membership@example.org</a><br>
        State of Texas PSB Lic# Y30879401<br>
        <a href="#">Privacy Policy</a>
      </p>
    </div>

    <div class="links-col">
      <h3>QUICK LINKS</h3>
      <ul>
        <li><a href="#">Member Login</a></li>
        <li><a href="#">Register for Classes/Events</a></li>
        <li><a href="#">[Company] Convention</a></li>
      </ul>
    </div>
  </div>

  <div class="copyright">
    © 2026 [Company] Security Professionals Association, Inc.<br>
    Powered by [Agency Name]
  </div>
</div>
```

---

## Page: Desktop-Dark.Png

### Header Navigation
- **Category:** Header Navigation
- **Position:** above fold
- **Conversion Function:** navigation, utility
- **Tags:** sticky-bar, search, member-login, dropdowns
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #da2b15;
      --text-dark: #333333;
      --text-light: #ffffff;
      --bg-white: #ffffff;
      --font-sans: system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      position: relative;
      z-index: 100;
    }

    /* Utility Bar */
    .utility-bar {
      background-color: var(--primary);
      color: var(--text-light);
      padding: 8px 0;
      font-size: 14px;
    }
    .utility-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 20px 0 160px; /* Left padding to clear absolute logo */
    }
    .search-box {
      display: flex;
      align-items: center;
      background: var(--bg-white);
      border-radius: 4px;
      padding: 4px 8px;
      width: 300px;
    }
    .search-box input {
      border: none;
      outline: none;
      width: 100%;
      font-size: 14px;
      color: var(--text-dark);
    }
    .utility-links {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .utility-links a {
      color: var(--text-light);
      text-decoration: none;
      font-weight: 500;
    }
    .utility-links a:hover {
      text-decoration: underline;
    }
    .social-icons {
      display: flex;
      gap: 10px;
      margin-left: 10px;
    }
    .social-icons svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    /* Main Nav */
    .main-nav {
      background-color: var(--bg-white);
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
      padding: 15px 0;
    }
    .main-nav-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: flex-end; /* Align links to right */
      align-items: center;
      padding: 0 20px;
    }
    .logo-wrapper {
      position: absolute;
      top: 10px;
      left: max(20px, calc((100% - 1200px) / 2));
      width: 130px;
      height: 130px;
      background: var(--bg-white);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      z-index: 101;
    }
    .logo-wrapper img {
      width: 110px;
      height: 110px;
      object-fit: contain;
    }
    .nav-links {
      display: flex;
      gap: 25px;
      align-items: center;
    }
    .nav-links a {
      color: var(--text-dark);
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .nav-links a:hover {
      color: var(--primary);
    }
    .nav-links svg {
      width: 10px;
      height: 10px;
      fill: currentColor;
    }
    .nav-links .store-link {
      color: var(--primary);
    }

    @media (max-width: 991px) {
      .utility-container {
        padding-left: 20px;
        flex-direction: column;
        gap: 10px;
      }
      .logo-wrapper {
        position: relative;
        top: 0;
        left: 0;
        width: 80px;
        height: 80px;
        margin-bottom: 10px;
      }
      .logo-wrapper img {
        width: 60px;
        height: 60px;
      }
      .main-nav-container {
        flex-direction: column;
        align-items: flex-start;
      }
      .nav-links {
        flex-wrap: wrap;
        gap: 15px;
      }
    }
  </style>

  <div class="utility-bar">
    <div class="utility-container">
      <div class="search-box">
        <input type="text" placeholder="Search...">
      </div>
      <div class="utility-links">
        <a href="#">Member Login</a>
        <a href="#">Join [Association]</a>
        <a href="#">Donate to [Foundation]</a>
        <div class="social-icons">
          <a href="#" aria-label="Facebook">
            <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
          </a>
          <a href="#" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
        </div>
      </div>
    </div>
  </div>

  <div class="main-nav">
    <div class="logo-wrapper">
      <!-- Placeholder for circular logo -->
      <svg viewBox="0 0 100 100" style="width: 100%; height: 100%; fill: #da2b15;">
        <circle cx="50" cy="50" r="48" fill="white" stroke="#da2b15" stroke-width="2"/>
        <path d="M50 20 L80 80 L20 80 Z" fill="#da2b15"/>
        <circle cx="50" cy="60" r="10" fill="white"/>
      </svg>
    </div>
    <div class="main-nav-container">
      <nav class="nav-links">
        <a href="#">About [Association] <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></a>
        <a href="#">Membership <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></a>
        <a href="#">Education <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></a>
        <a href="#">Conventions <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></a>
        <a href="#">Divisions <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></a>
        <a href="#">Keynotes Magazine</a>
        <a href="#">For Consumers</a>
        <a href="#" class="store-link">[Association] Store</a>
      </nav>
    </div>
  </div>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** direct-response, education
- **Tags:** call-to-action, background-texture
- **Reusability:** medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --primary: #da2b15;
      --text-dark: #242828;
      --bg-color: #e0e0e0; /* Fallback for texture */
      --font-sans: system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg-color);
      /* Simulating the textured background */
      background-image: linear-gradient(rgba(255,255,255,0.8), rgba(255,255,255,0.8)), repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.05) 10px, rgba(0,0,0,0.05) 20px);
      padding: 60px 20px;
      min-height: 400px;
      display: flex;
      align-items: center;
    }
    .hero-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 40px;
    }
    .hero-content {
      flex: 1;
    }
    .hero-title {
      font-size: 42px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 15px 0;
      line-height: 1.1;
      border-bottom: 3px solid var(--text-dark);
      padding-bottom: 15px;
      display: inline-block;
    }
    .hero-subtitle {
      font-size: 20px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 30px 0;
      line-height: 1.4;
      max-width: 800px;
    }
    .hero-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 15px;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--primary);
      color: white;
      text-decoration: none;
      padding: 12px 20px;
      border-radius: 4px;
      font-weight: 700;
      font-size: 14px;
      text-transform: uppercase;
      gap: 8px;
      transition: background-color 0.2s;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    }
    .btn:hover {
      background-color: #b82210;
    }
    .btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }
    .btn-large {
      padding: 12px 25px;
      text-align: left;
      line-height: 1.2;
    }
    .btn-large span {
      display: flex;
      flex-direction: column;
    }
    .btn-large strong {
      font-size: 16px;
    }
    .hero-image {
      flex: 0 0 300px;
      display: flex;
      justify-content: center;
    }
    .hero-image img {
      max-width: 100%;
      height: auto;
      filter: drop-shadow(0 10px 15px rgba(0,0,0,0.3));
    }

    @media (max-width: 991px) {
      .hero-container {
        flex-direction: column;
        text-align: center;
      }
      .hero-title {
        font-size: 32px;
      }
      .hero-buttons {
        justify-content: center;
      }
      .hero-image {
        margin-top: 30px;
      }
    }
  </style>

  <div class="hero-container">
    <div class="hero-content">
      <h1 class="hero-title">[Association Name] Security Professionals Association, Inc.</h1>
      <p class="hero-subtitle">[Association Name] is dedicated to furthering the industry through education, leadership and promoting professionalism and ethics for security professionals worldwide.</p>
      
      <div class="hero-buttons">
        <a href="#" class="btn">
          <svg viewBox="0 0 24 24"><path d="M12 2L2 22h20L12 2zm0 3.8l7.2 14.2H4.8L12 5.8zM11 16h2v2h-2v-2zm0-7h2v5h-2V9z"/></svg>
          ABOUT
        </a>
        <a href="#" class="btn">
          <svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          JOIN
        </a>
        <a href="#" class="btn">
          <svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          EVENT/CLASS REGISTRATION
        </a>
        <a href="#" class="btn">
          <svg viewBox="0 0 24 24"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
          MEMBER LOGIN
        </a>
        <a href="#" class="btn btn-large">
          <svg viewBox="0 0 24 24" style="width: 24px; height: 24px;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <span>
            <strong>FOR CONSUMERS</strong>
            INFO & FIND A QUALIFIED LOCKSMITH
          </span>
        </a>
      </div>
    </div>
    <div class="hero-image">
      <!-- Placeholder for the lock/card reader image -->
      <svg viewBox="0 0 200 300" style="width: 200px; height: auto;">
        <rect x="40" y="50" width="120" height="200" rx="10" fill="#d0d0d0" stroke="#999" stroke-width="2"/>
        <rect x="50" y="60" width="100" height="80" fill="#333"/>
        <circle cx="100" cy="200" r="20" fill="#999"/>
        <path d="M100 190 L100 210 M90 200 L110 200" stroke="#666" stroke-width="2"/>
        <!-- Card -->
        <rect x="60" y="10" width="80" height="50" fill="white" stroke="#ccc" transform="rotate(15 100 35)"/>
        <circle cx="100" cy="35" r="8" fill="#da2b15" transform="rotate(15 100 35)"/>
      </svg>
    </div>
  </div>
</div>
```

### Partner Logos Grid
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** credibility, social-proof
- **Tags:** logo-grid, sponsors
- **Reusability:** high

```html
<div class="comp-partner-logos">
  <style>
    .comp-partner-logos {
      --bg-white: #ffffff;
      background-color: var(--bg-white);
      padding: 40px 20px;
    }
    .logos-container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 30px;
      align-items: center;
      justify-items: center;
    }
    .logo-item {
      max-width: 180px;
      height: auto;
      opacity: 0.8;
      transition: opacity 0.2s;
    }
    .logo-item:hover {
      opacity: 1;
    }
    /* Placeholder styling for SVGs */
    .logo-placeholder {
      width: 100%;
      height: 60px;
      background: #f4f4f4;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #999;
      font-family: sans-serif;
      font-weight: bold;
      border-radius: 4px;
    }
  </style>

  <div class="logos-container">
    <div class="logo-placeholder">McGrath SmartLocks</div>
    <div class="logo-placeholder">TURN 10</div>
    <div class="logo-placeholder">SECLOCK</div>
    <div class="logo-placeholder">SDC</div>
    <div class="logo-placeholder">medeco ASSA ABLOY</div>
    <div class="logo-placeholder">SCHLAGE</div>
    <div class="logo-placeholder">DESLOC</div>
  </div>
</div>
```

### The Latest (News/Events)
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, direct-response
- **Tags:** news-cards, grid-layout
- **Reusability:** high

```html
<div class="comp-the-latest">
  <style>
    .comp-the-latest {
      --dark-red: #a82f28;
      --text-dark: #242828;
      --bg-light: #f4f4f4;
      --font-sans: system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      padding: 60px 20px;
      background-color: #ffffff;
    }
    .latest-container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .section-header {
      display: flex;
      align-items: center;
      margin-bottom: 40px;
    }
    .section-title {
      color: var(--dark-red);
      font-size: 28px;
      font-weight: 700;
      margin: 0;
      white-space: nowrap;
    }
    .section-line {
      flex: 1;
      height: 2px;
      background-color: var(--text-dark);
      margin-left: 20px;
    }
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 30px;
    }
    .news-card {
      background-color: var(--bg-light);
      display: flex;
      padding: 25px;
      gap: 20px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
      border-radius: 4px;
      align-items: flex-start;
    }
    .card-image {
      flex: 0 0 140px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .card-image img, .card-image svg {
      width: 100%;
      height: auto;
      max-height: 140px;
      object-fit: contain;
    }
    .card-content {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .card-title {
      font-size: 20px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 10px 0;
      line-height: 1.3;
    }
    .card-desc {
      font-size: 14px;
      color: var(--text-dark);
      margin: 0 0 15px 0;
      line-height: 1.5;
    }
    .card-link {
      color: var(--dark-red);
      font-weight: 700;
      font-size: 14px;
      text-decoration: none;
      text-transform: uppercase;
      margin-top: auto;
    }
    .card-link:hover {
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      .cards-grid {
        grid-template-columns: 1fr;
      }
      .news-card {
        flex-direction: column;
        align-items: center;
        text-align: center;
      }
      .card-image {
        margin-bottom: 15px;
      }
    }
  </style>

  <div class="latest-container">
    <div class="section-header">
      <h2 class="section-title">The Latest</h2>
      <div class="section-line"></div>
    </div>

    <div class="cards-grid">
      <!-- Card 1 -->
      <div class="news-card">
        <div class="card-image">
          <svg viewBox="0 0 100 100" style="fill: #da2b15;"><rect x="10" y="20" width="80" height="60" rx="5" fill="#fff" stroke="#333" stroke-width="2"/><text x="50" y="55" font-size="24" text-anchor="middle" fill="#da2b15" font-weight="bold">2026</text></svg>
        </div>
        <div class="card-content">
          <h3 class="card-title">[Association Name] 2026 Registration Is Open!</h3>
          <p class="card-desc">Join us June 21-27 in Las Vegas.</p>
          <a href="#" class="card-link">FIND OUT MORE</a>
        </div>
      </div>

      <!-- Card 2 -->
      <div class="news-card">
        <div class="card-image">
          <svg viewBox="0 0 100 100"><circle cx="50" cy="40" r="25" fill="#ccc"/><path d="M20 90 Q50 60 80 90 Z" fill="#ccc"/></svg>
        </div>
        <div class="card-content">
          <h3 class="card-title">NEW! Keynote Speaker at [Association Name] 2026 in Las Vegas</h3>
          <p class="card-desc">Keynote speaker Lee Odess will discuss the changing trends shaping our industry.</p>
          <a href="#" class="card-link">LEARN MORE</a>
        </div>
      </div>

      <!-- Card 3 -->
      <div class="news-card">
        <div class="card-image">
          <svg viewBox="0 0 100 100" style="fill: #da2b15;"><circle cx="50" cy="50" r="45" fill="none" stroke="#da2b15" stroke-width="4"/><path d="M50 20 L80 80 L20 80 Z" fill="#333"/></svg>
        </div>
        <div class="card-content">
          <h3 class="card-title">[Association Name] Announces 2026 Board Election Results</h3>
          <p class="card-desc">Meet your [Association Name] Board members who have been elected for 2026-2028.</p>
          <a href="#" class="card-link">LEARN MORE</a>
        </div>
      </div>

      <!-- Card 4 -->
      <div class="news-card">
        <div class="card-image">
          <svg viewBox="0 0 100 100" style="fill: #da2b15;"><rect x="10" y="20" width="80" height="60" rx="5" fill="#fff" stroke="#333" stroke-width="2"/><text x="50" y="55" font-size="20" text-anchor="middle" fill="#333" font-weight="bold">NOTICE</text></svg>
        </div>
        <div class="card-content">
          <h3 class="card-title">NOTICE: [Association Name] Does Not Sell Attendee Lists</h3>
          <p class="card-desc">If a vendor contacts you about purchasing an [Association Name] Convention attendee list, please ignore the message.</p>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Testimonials Section
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof, trust-building
- **Tags:** testimonials, dark-theme, carousel
- **Reusability:** high

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-dark-red: #a82f28;
      --text-dark: #242828;
      --bg-white: #ffffff;
      --font-sans: system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg-dark-red);
      padding: 60px 20px;
    }
    .testi-container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .section-header {
      display: flex;
      align-items: center;
      margin-bottom: 80px; /* Extra space for overlapping avatars */
    }
    .section-title {
      color: var(--bg-white);
      font-size: 28px;
      font-weight: 700;
      margin: 0 20px;
      white-space: nowrap;
    }
    .section-line {
      flex: 1;
      height: 2px;
      background-color: var(--bg-white);
    }
    .testi-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
    }
    .testi-card {
      background-color: var(--bg-white);
      border-radius: 8px;
      padding: 60px 30px 30px;
      position: relative;
      display: flex;
      flex-direction: column;
      box-shadow: 0 4px 10px rgba(0,0,0,0.2);
    }
    .testi-avatar {
      position: absolute;
      top: -50px;
      left: 50%;
      transform: translateX(-50%);
      width: 100px;
      height: 100px;
      border-radius: 50%;
      border: 4px solid var(--bg-white);
      background-color: #ccc;
      overflow: hidden;
    }
    .testi-avatar svg {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .testi-quote {
      font-size: 14px;
      line-height: 1.6;
      color: var(--text-dark);
      margin-bottom: 20px;
      flex: 1;
    }
    .testi-author {
      font-size: 14px;
      color: var(--text-dark);
      margin: 0;
      line-height: 1.4;
    }
    .testi-author strong {
      font-size: 16px;
      display: block;
      margin-bottom: 4px;
    }
    .carousel-controls {
      display: flex;
      justify-content: center;
      gap: 40px;
      margin-top: 40px;
    }
    .carousel-controls svg {
      width: 40px;
      height: 40px;
      fill: var(--bg-white);
      cursor: pointer;
      opacity: 0.8;
      transition: opacity 0.2s;
    }
    .carousel-controls svg:hover {
      opacity: 1;
    }

    @media (max-width: 991px) {
      .testi-grid {
        grid-template-columns: 1fr;
        gap: 80px; /* Space for avatars between stacked cards */
      }
    }
  </style>

  <div class="testi-container">
    <div class="section-header">
      <div class="section-line"></div>
      <h2 class="section-title">What Our Members Say</h2>
      <div class="section-line"></div>
    </div>

    <div class="testi-grid">
      <!-- Card 1 -->
      <div class="testi-card">
        <div class="testi-avatar">
          <svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#ddd"/><circle cx="50" cy="40" r="20" fill="#999"/><path d="M20 100 Q50 60 80 100 Z" fill="#999"/></svg>
        </div>
        <p class="testi-quote">"Membership helps us to stay up to date with all that is happening from the field. From seminars, online webinars and tech support, it is a great addition to any locksmith who wants to have support along his journey. I, in fact, love the fast response and support from the team. It makes my family and I feel like family to [Association Name]. When we travel to conventions and classes, we feel supported and loved like an important part of the locksmith wheel. I have been a member since 2013, and as a now-31-year-old, will continue to be as long as [Association Name] keeps serving the good stuff. Thanks, [Association Name], for the support."</p>
        <p class="testi-author">
          <strong>— Alexander "Zander" Kemp, CAI</strong>
          A1 Lock & Key Service, Nassau, Bahamas
        </p>
      </div>

      <!-- Card 2 -->
      <div class="testi-card">
        <div class="testi-avatar">
          <svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#ddd"/><circle cx="50" cy="40" r="20" fill="#999"/><path d="M20 100 Q50 60 80 100 Z" fill="#999"/></svg>
        </div>
        <p class="testi-quote">"Joining [Association Name] will go down as a defining moment in the history of my business. I love it because the people are always kind and encouraging and with their help, I have found new pieces of myself I didn't even know were possible. Simply put, [Association Name] is now and will always be a part of my story because of the focus on the membership, and the education, but most of all, because of the people."</p>
        <p class="testi-author">
          <strong>— Brandon Whigham, CMAL</strong>
          Anthony's Lock Service
        </p>
      </div>

      <!-- Card 3 -->
      <div class="testi-card">
        <div class="testi-avatar">
          <svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#ddd"/><circle cx="50" cy="40" r="20" fill="#999"/><path d="M20 100 Q50 60 80 100 Z" fill="#999"/></svg>
        </div>
        <p class="testi-quote">"[Association Name] enriched my life and my career. We've witnessed firsthand the tremendous opportunities and resources [Association Name] provides to its members. Above all, it's the people that make [Association Name] exceptional. This is an organization filled with dedicated, driven and truly remarkable individuals. I highly recommend you get involved with [Association Name]. It can be one of the most rewarding decisions you'll ever make."</p>
        <p class="testi-author">
          <strong>— Denise Parks</strong>
          National Acct. Mgr. PBP – Retired<br>Accurate Security Pros Marketing Director
        </p>
      </div>
    </div>

    <div class="carousel-controls">
      <svg viewBox="0 0 24 24"><path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
    </div>
  </div>
</div>
```

### Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, credibility
- **Tags:** dark-theme, contact-info, quick-links
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-dark: #231f20;
      --text-light: #f4f4f4;
      --primary: #da2b15;
      --font-sans: system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 60px 20px 20px;
      font-size: 14px;
    }
    .footer-container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1.5fr 1fr 1fr;
      gap: 40px;
      margin-bottom: 40px;
    }
    .footer-logo svg {
      width: 150px;
      height: 150px;
    }
    .footer-col h4 {
      color: var(--primary);
      font-size: 16px;
      margin: 0 0 20px 0;
      font-weight: 700;
      line-height: 1.4;
    }
    .footer-col p {
      margin: 0 0 10px 0;
      line-height: 1.6;
    }
    .footer-col a {
      color: var(--text-light);
      text-decoration: none;
      display: block;
      margin-bottom: 10px;
    }
    .footer-col a:hover {
      color: var(--primary);
    }
    .social-links {
      display: flex;
      gap: 15px;
      margin-bottom: 20px;
    }
    .social-links a {
      color: var(--primary);
      display: inline-block;
      margin: 0;
    }
    .social-links svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
    .footer-bottom {
      text-align: center;
      border-top: 1px solid rgba(255,255,255,0.1);
      padding-top: 20px;
      color: #999;
    }

    @media (max-width: 991px) {
      .footer-container {
        grid-template-columns: 1fr 1fr;
      }
    }
    @media (max-width: 576px) {
      .footer-container {
        grid-template-columns: 1fr;
      }
      .footer-logo {
        text-align: center;
      }
    }
  </style>

  <div class="footer-container">
    <div class="footer-col footer-logo">
      <svg viewBox="0 0 100 100" style="fill: #da2b15;">
        <circle cx="50" cy="50" r="48" fill="none" stroke="#da2b15" stroke-width="2"/>
        <path d="M50 20 L80 80 L20 80 Z" fill="#da2b15"/>
        <circle cx="50" cy="60" r="10" fill="white"/>
      </svg>
    </div>
    
    <div class="footer-col">
      <h4>[Association Name] Security Professionals Association, Inc.</h4>
      <p>Mailing Address:</p>
      <p>1408 N. Riverfront Blvd.<br>Suite 303<br>Dallas, TX 75207</p>
    </div>

    <div class="footer-col">
      <div class="social-links">
        <a href="#" aria-label="Facebook">
          <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
        </a>
        <a href="#" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
        </a>
      </div>
      <p>(214) 819-9733<br>(800) 532-2562</p>
      <p><a href="mailto:membership@example.org">membership@example.org</a></p>
      <p>State of Texas PSB Lic#<br>Y30879401</p>
      <p><a href="#">Privacy Policy</a></p>
    </div>

    <div class="footer-col">
      <h4>QUICK LINKS</h4>
      <a href="#">Member Login</a>
      <a href="#">Register for Classes/Events</a>
      <a href="#">[Association Name] Convention</a>
    </div>
  </div>

  <div class="footer-bottom">
    <p>&copy; 2026 [Association Name] Security Professionals Association, Inc.<br>Powered by BlueCrest Digital</p>
  </div>
</div>
```

---

## Page: Desktop-Light.Png

### Header Navigation
- **Category:** Header Navigation
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** sticky-bar, search-bar, multi-level-nav, logo-overlap
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #da2b15;
      --text-dark: #333333;
      --text-red: #a82f28;
      --bg-white: #ffffff;
      --font-sans: system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      position: relative;
      z-index: 100;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    }
    .header-top-bar {
      background-color: var(--primary);
      color: var(--bg-white);
      display: flex;
      justify-content: flex-end;
      align-items: center;
      padding: 10px 40px 10px 180px;
      font-size: 14px;
      gap: 20px;
    }
    .header-search {
      flex-grow: 1;
      max-width: 400px;
      margin-right: auto;
    }
    .header-search input {
      width: 100%;
      padding: 8px 15px;
      border-radius: 20px;
      border: none;
      outline: none;
      font-size: 14px;
    }
    .header-top-links {
      display: flex;
      gap: 20px;
      align-items: center;
    }
    .header-top-links a {
      color: var(--bg-white);
      text-decoration: none;
      font-weight: 500;
    }
    .header-top-links a:hover {
      text-decoration: underline;
    }
    .header-socials {
      display: flex;
      gap: 10px;
    }
    .header-socials svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
      cursor: pointer;
    }
    .header-main-nav {
      background-color: var(--bg-white);
      padding: 15px 40px 15px 180px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .nav-links {
      display: flex;
      gap: 25px;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .nav-links li a {
      color: var(--text-red);
      text-decoration: none;
      font-size: 13.5px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .nav-links li a:hover {
      color: var(--primary);
    }
    .nav-links li a svg {
      width: 10px;
      height: 10px;
      fill: currentColor;
    }
    .header-logo {
      position: absolute;
      top: 10px;
      left: 30px;
      width: 130px;
      height: 130px;
      background-color: var(--bg-white);
      border-radius: 50%;
      border: 2px solid var(--primary);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      z-index: 101;
    }
    .header-logo svg {
      width: 110px;
      height: 110px;
    }
    @media (max-width: 991px) {
      .header-top-bar, .header-main-nav {
        padding-left: 20px;
        padding-right: 20px;
        flex-direction: column;
        align-items: flex-start;
      }
      .header-logo {
        position: relative;
        top: 0;
        left: 0;
        margin-bottom: 15px;
        width: 80px;
        height: 80px;
      }
      .header-logo svg {
        width: 60px;
        height: 60px;
      }
      .nav-links {
        flex-wrap: wrap;
        gap: 15px;
      }
      .header-search {
        margin-bottom: 15px;
        width: 100%;
        max-width: none;
      }
    }
  </style>
  
  <div class="header-logo">
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="48" fill="#fff" stroke="#da2b15" stroke-width="2"/>
      <circle cx="50" cy="50" r="40" fill="#242828"/>
      <path d="M50 20 L65 45 L55 45 L55 70 L45 70 L45 45 L35 45 Z" fill="#da2b15"/>
      <circle cx="50" cy="35" r="5" fill="#fff"/>
      <path d="M30 60 L40 70 M70 60 L60 70" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <text x="50" y="12" font-size="8" text-anchor="middle" fill="#da2b15" font-weight="bold" transform="rotate(15 50 50)">ASSOCIATION</text>
      <text x="50" y="92" font-size="8" text-anchor="middle" fill="#da2b15" font-weight="bold" transform="rotate(-15 50 50)">PROFESSIONALS</text>
    </svg>
  </div>

  <div class="header-top-bar">
    <div class="header-search">
      <input type="text" placeholder="Search...">
    </div>
    <div class="header-top-links">
      <a href="#">Member Login</a>
      <a href="#">Join Association</a>
      <a href="#">Donate to Fund</a>
    </div>
    <div class="header-socials">
      <svg viewBox="0 0 24 24"><path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C13.39 9.94 12.5 10.96 12 11.53V10.13H8.89V18.5H12V13.57C12 12.27 12.26 11.94 13.16 11.94C14.05 11.94 14.31 12.5 14.31 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"/></svg>
    </div>
  </div>

  <div class="header-main-nav">
    <ul class="nav-links">
      <li><a href="#">About Us <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li><a href="#">Membership <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li><a href="#">Education <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li><a href="#">Conventions <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li><a href="#">Divisions <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a></li>
      <li><a href="#">Magazine</a></li>
      <li><a href="#">For Consumers</a></li>
      <li><a href="#">Store</a></li>
    </ul>
  </div>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen, direct-response, education
- **Tags:** action-buttons, hero-image, value-proposition
- **Reusability:** medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --primary: #da2b15;
      --text-dark: #242828;
      --bg-color: #e2dfd8;
      --font-sans: system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background: linear-gradient(to bottom, #e2dfd8, #d1cec7);
      padding: 80px 40px 60px;
      display: flex;
      justify-content: center;
      align-items: center;
      overflow: hidden;
    }
    .hero-container {
      max-width: 1200px;
      width: 100%;
      display: flex;
      align-items: center;
      gap: 40px;
    }
    .hero-content {
      flex: 1;
      max-width: 700px;
    }
    .hero-title {
      font-size: 42px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 15px 0;
      line-height: 1.1;
      border-bottom: 3px solid var(--text-dark);
      padding-bottom: 15px;
      display: inline-block;
    }
    .hero-subtitle {
      font-size: 20px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 30px 0;
      line-height: 1.4;
    }
    .hero-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .btn {
      background-color: var(--primary);
      color: #ffffff;
      text-decoration: none;
      padding: 12px 20px;
      border-radius: 4px;
      font-weight: 700;
      font-size: 14px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      text-transform: uppercase;
      border: none;
      cursor: pointer;
      transition: background-color 0.2s;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    }
    .btn:hover {
      background-color: #b82210;
    }
    .btn svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .btn-large {
      width: 100%;
      max-width: 350px;
      padding: 15px 20px;
      font-size: 16px;
      text-align: left;
      justify-content: flex-start;
    }
    .btn-large span {
      display: block;
      font-size: 12px;
      font-weight: 400;
      text-transform: none;
    }
    .hero-image {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .hero-image svg {
      width: 100%;
      max-width: 300px;
      height: auto;
      filter: drop-shadow(0 10px 15px rgba(0,0,0,0.3));
    }
    @media (max-width: 991px) {
      .hero-container {
        flex-direction: column;
        text-align: center;
      }
      .hero-title {
        font-size: 32px;
      }
      .hero-buttons {
        justify-content: center;
      }
      .btn-large {
        max-width: 100%;
        justify-content: center;
        text-align: center;
      }
    }
  </style>
  
  <div class="hero-container">
    <div class="hero-content">
      <h1 class="hero-title">Security Professionals Association, Inc.</h1>
      <p class="hero-subtitle">Dedicated to furthering the industry through education, leadership and promoting professionalism and ethics for security professionals worldwide.</p>
      
      <div class="hero-buttons">
        <a href="#" class="btn">
          <svg viewBox="0 0 24 24"><path d="M12 2L2 22h20L12 2zm0 3.8l7.2 14.2H4.8L12 5.8zM11 16h2v2h-2v-2zm0-7h2v5h-2V9z"/></svg>
          About
        </a>
        <a href="#" class="btn">
          <svg viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>
          Join
        </a>
        <a href="#" class="btn">
          <svg viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7v-5z"/></svg>
          Event/Class Registration
        </a>
        <a href="#" class="btn">
          <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>
          Member Login
        </a>
        <a href="#" class="btn btn-large">
          <svg viewBox="0 0 24 24" style="width: 24px; height: 24px;"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
          <div>
            For Consumers
            <span>Info & Find a Qualified Professional</span>
          </div>
        </a>
      </div>
    </div>
    
    <div class="hero-image">
      <svg viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
        <rect x="50" y="50" width="100" height="200" rx="10" fill="#d4d4d4" stroke="#999" stroke-width="2"/>
        <rect x="60" y="60" width="80" height="40" fill="#222" rx="5"/>
        <rect x="60" y="110" width="80" height="10" fill="#999"/>
        <circle cx="100" cy="200" r="25" fill="#bbb" stroke="#888" stroke-width="2"/>
        <circle cx="100" cy="200" r="15" fill="#999"/>
        <path d="M100 195 L100 205 M95 200 L105 200" stroke="#555" stroke-width="2"/>
        <!-- Card -->
        <g transform="translate(70, 10) rotate(15)">
          <rect x="0" y="0" width="60" height="40" fill="#fff" rx="3" stroke="#ccc" stroke-width="1"/>
          <circle cx="30" cy="20" r="8" fill="#da2b15"/>
          <path d="M30 15 L33 23 L27 23 Z" fill="#fff"/>
        </g>
      </svg>
    </div>
  </div>
</div>
```

### Partner Logos Grid
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** credibility, social-proof
- **Tags:** logo-grid, sponsors
- **Reusability:** high

```html
<div class="comp-partner-logos">
  <style>
    .comp-partner-logos {
      --bg-white: #ffffff;
      background-color: var(--bg-white);
      padding: 40px 20px;
      display: flex;
      justify-content: center;
    }
    .logos-container {
      max-width: 1200px;
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 40px 60px;
    }
    .logo-item {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 60px;
      opacity: 0.8;
      transition: opacity 0.3s;
    }
    .logo-item:hover {
      opacity: 1;
    }
    .logo-item svg {
      max-height: 100%;
      max-width: 200px;
      fill: #333;
    }
    @media (max-width: 768px) {
      .logos-container {
        gap: 30px;
      }
      .logo-item {
        height: 40px;
      }
    }
  </style>
  
  <div class="logos-container">
    <!-- Placeholder Logos using SVG text/shapes to mimic the layout -->
    <div class="logo-item">
      <svg viewBox="0 0 200 50"><text x="10" y="35" font-family="sans-serif" font-size="24" font-weight="bold" fill="#007aff">SmartLocks</text></svg>
    </div>
    <div class="logo-item">
      <svg viewBox="0 0 150 50"><rect width="150" height="50" fill="#211f54"/><text x="25" y="32" font-family="sans-serif" font-size="20" font-weight="bold" fill="#fff">TURN 10</text></svg>
    </div>
    <div class="logo-item">
      <svg viewBox="0 0 200 50"><circle cx="25" cy="25" r="15" fill="#da2b15"/><text x="50" y="35" font-family="sans-serif" font-size="24" font-weight="bold" fill="#555" letter-spacing="2">SECLOCK</text></svg>
    </div>
    <div class="logo-item">
      <svg viewBox="0 0 150 50"><text x="10" y="40" font-family="sans-serif" font-size="40" font-weight="900" fill="#f28e2b" stroke="#211f54" stroke-width="2" font-style="italic">SDC</text></svg>
    </div>
    <div class="logo-item">
      <svg viewBox="0 0 150 50"><text x="10" y="35" font-family="sans-serif" font-size="30" font-weight="bold" fill="#000">medeco</text><path d="M10 45 L140 45" stroke="#000" stroke-width="2"/></svg>
    </div>
    <div class="logo-item">
      <svg viewBox="0 0 200 50"><rect x="10" y="10" width="180" height="30" rx="15" fill="none" stroke="#555" stroke-width="3"/><text x="30" y="32" font-family="sans-serif" font-size="22" font-weight="900" fill="#555" font-style="italic">SCHLAGE</text></svg>
    </div>
    <div class="logo-item">
      <svg viewBox="0 0 150 50"><text x="10" y="35" font-family="sans-serif" font-size="28" font-weight="900" fill="#000">DESL<tspan fill="#da2b15">O</tspan>C</text></svg>
    </div>
  </div>
</div>
```

### The Latest (News Grid)
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, navigation
- **Tags:** news-cards, grid-layout
- **Reusability:** high

```html
<div class="comp-the-latest">
  <style>
    .comp-the-latest {
      --primary: #da2b15;
      --text-red: #a82f28;
      --text-dark: #242828;
      --bg-light: #f4f4f4;
      --font-sans: system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      padding: 60px 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .section-header {
      display: flex;
      align-items: center;
      margin-bottom: 40px;
    }
    .section-title {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-red);
      margin: 0;
      white-space: nowrap;
    }
    .section-line {
      flex-grow: 1;
      height: 2px;
      background-color: var(--text-dark);
      margin-left: 20px;
    }
    .news-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 30px;
    }
    .news-card {
      background-color: var(--bg-light);
      border-radius: 5px;
      display: flex;
      box-shadow: 0 4px 6px rgba(0,0,0,0.05);
      overflow: hidden;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .news-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 12px rgba(0,0,0,0.1);
    }
    .news-image {
      width: 180px;
      flex-shrink: 0;
      background-color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      border-right: 1px solid #eaeaea;
    }
    .news-image svg {
      width: 100%;
      height: auto;
    }
    .news-content {
      padding: 25px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .news-title {
      font-size: 20px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 10px 0;
      line-height: 1.3;
    }
    .news-excerpt {
      font-size: 14px;
      color: #555;
      margin: 0 0 15px 0;
      line-height: 1.5;
    }
    .news-link {
      color: var(--text-red);
      font-weight: 700;
      font-size: 14px;
      text-decoration: none;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .news-link:hover {
      text-decoration: underline;
    }
    @media (max-width: 991px) {
      .news-grid {
        grid-template-columns: 1fr;
      }
    }
    @media (max-width: 576px) {
      .news-card {
        flex-direction: column;
      }
      .news-image {
        width: 100%;
        height: 150px;
        border-right: none;
        border-bottom: 1px solid #eaeaea;
      }
    }
  </style>
  
  <div class="section-header">
    <h2 class="section-title">The Latest</h2>
    <div class="section-line"></div>
  </div>
  
  <div class="news-grid">
    <!-- Card 1 -->
    <div class="news-card">
      <div class="news-image">
        <svg viewBox="0 0 100 100">
          <rect width="100" height="100" fill="#fff"/>
          <text x="50" y="40" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#000">Play Your Cards Right</text>
          <rect x="10" y="50" width="80" height="30" fill="#da2b15" rx="2"/>
          <text x="50" y="70" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle" fill="#fff">LAS VEGAS</text>
        </svg>
      </div>
      <div class="news-content">
        <h3 class="news-title">2026 Registration Is Open!</h3>
        <p class="news-excerpt">Join us June 21-27 in Las Vegas.</p>
        <a href="#" class="news-link">FIND OUT MORE</a>
      </div>
    </div>
    
    <!-- Card 2 -->
    <div class="news-card">
      <div class="news-image">
        <svg viewBox="0 0 100 100">
          <rect width="100" height="100" fill="#e0e0e0"/>
          <circle cx="50" cy="40" r="25" fill="#ccc"/>
          <path d="M20 100 Q50 60 80 100 Z" fill="#333"/>
        </svg>
      </div>
      <div class="news-content">
        <h3 class="news-title">NEW! Keynote Speaker at 2026 in Las Vegas</h3>
        <p class="news-excerpt">Keynote speaker will discuss the changing trends shaping our industry.</p>
        <a href="#" class="news-link">LEARN MORE</a>
      </div>
    </div>
    
    <!-- Card 3 -->
    <div class="news-card">
      <div class="news-image">
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="#fff" stroke="#da2b15" stroke-width="2"/>
          <circle cx="50" cy="50" r="35" fill="#242828"/>
          <path d="M50 25 L60 45 L55 45 L55 65 L45 65 L45 45 L40 45 Z" fill="#da2b15"/>
        </svg>
      </div>
      <div class="news-content">
        <h3 class="news-title">Announces 2026 Board Election Results</h3>
        <p class="news-excerpt">Meet your Board members who have been elected for 2026-2028.</p>
        <a href="#" class="news-link">LEARN MORE</a>
      </div>
    </div>
    
    <!-- Card 4 -->
    <div class="news-card">
      <div class="news-image">
        <svg viewBox="0 0 100 100">
          <rect width="100" height="100" fill="#fff"/>
          <g transform="rotate(-10 50 50)">
            <rect x="20" y="30" width="20" height="30" fill="#da2b15" rx="2"/>
            <rect x="45" y="25" width="20" height="30" fill="#da2b15" rx="2"/>
            <rect x="70" y="35" width="20" height="30" fill="#da2b15" rx="2"/>
          </g>
        </svg>
      </div>
      <div class="news-content">
        <h3 class="news-title">NOTICE: We Do Not Sell Attendee Lists</h3>
        <p class="news-excerpt">If a vendor contacts you about purchasing an attendee list, please ignore the message.</p>
      </div>
    </div>
  </div>
</div>
```

### Testimonials Section
- **Category:** Review Carousel
- **Position:** below fold
- **Conversion Function:** social-proof, trust-building
- **Tags:** testimonials, carousel, dark-theme
- **Reusability:** high

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-dark-red: #a82f28;
      --text-white: #ffffff;
      --text-dark: #242828;
      --font-sans: system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg-dark-red);
      padding: 60px 20px 80px;
    }
    .testimonials-container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .section-header {
      display: flex;
      align-items: center;
      margin-bottom: 80px; /* Extra space for overlapping avatars */
    }
    .section-title {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-white);
      margin: 0;
      white-space: nowrap;
    }
    .section-line {
      flex-grow: 1;
      height: 2px;
      background-color: var(--text-white);
      margin-left: 20px;
    }
    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
    }
    .testimonial-card {
      background-color: var(--text-white);
      border-radius: 10px;
      padding: 60px 30px 30px;
      position: relative;
      display: flex;
      flex-direction: column;
      box-shadow: 0 10px 20px rgba(0,0,0,0.15);
    }
    .testimonial-avatar {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      position: absolute;
      top: -50px;
      left: 50%;
      transform: translateX(-50%);
      border: 4px solid var(--text-white);
      background-color: #e0e0e0;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    .testimonial-avatar svg {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .testimonial-text {
      font-size: 14px;
      color: #444;
      line-height: 1.6;
      flex-grow: 1;
      margin-bottom: 20px;
    }
    .testimonial-author {
      font-weight: 700;
      font-size: 14px;
      color: var(--text-dark);
      margin: 0;
    }
    .testimonial-company {
      font-size: 14px;
      color: var(--text-dark);
      margin: 0;
      font-weight: 700;
    }
    .carousel-controls {
      display: flex;
      justify-content: center;
      gap: 40px;
      margin-top: 40px;
    }
    .carousel-arrow {
      background: none;
      border: none;
      color: var(--text-white);
      cursor: pointer;
      padding: 10px;
      transition: transform 0.2s;
    }
    .carousel-arrow:hover {
      transform: scale(1.1);
    }
    .carousel-arrow svg {
      width: 30px;
      height: 30px;
      fill: currentColor;
    }
    @media (max-width: 991px) {
      .testimonials-grid {
        grid-template-columns: 1fr;
        gap: 80px; /* Space for avatars between stacked cards */
      }
    }
  </style>
  
  <div class="testimonials-container">
    <div class="section-header">
      <h2 class="section-title">What Our Members Say</h2>
      <div class="section-line"></div>
    </div>
    
    <div class="testimonials-grid">
      <!-- Card 1 -->
      <div class="testimonial-card">
        <div class="testimonial-avatar">
          <svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#ccc"/><circle cx="50" cy="40" r="20" fill="#999"/><path d="M20 100 Q50 60 80 100 Z" fill="#666"/></svg>
        </div>
        <p class="testimonial-text">"Membership helps us to stay up to date with all that is happening from the field. From seminars, online webinars and tech support, it is a great addition to any professional who wants to have support along his journey. I, in fact, love the fast response and support from the team. It makes my family and I feel like family to the association. When we travel to conventions and classes, we feel supported and loved like an important part of the wheel. I have been a member since 2013, and as a now-31-year-old, will continue to be as long as the association keeps serving the good stuff. Thanks for the support."</p>
        <div>
          <p class="testimonial-author">— Alexander "Zander" Kemp, CAI</p>
          <p class="testimonial-company">A1 Service, Nassau, Bahamas</p>
        </div>
      </div>
      
      <!-- Card 2 -->
      <div class="testimonial-card">
        <div class="testimonial-avatar">
          <svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#ddd"/><circle cx="50" cy="40" r="20" fill="#aaa"/><path d="M20 100 Q50 60 80 100 Z" fill="#777"/></svg>
        </div>
        <p class="testimonial-text">"Joining will go down as a defining moment in the history of my business. I love it because the people are always kind and encouraging and with their help, I have found new pieces of myself I didn't even know were possible. Simply put, the association is now and will always be a part of my story because of the focus on the membership, and the education, but most of all, because of the people."</p>
        <div>
          <p class="testimonial-author">— Brandon Whigham, CMAL</p>
          <p class="testimonial-company">Anthony's Service</p>
        </div>
      </div>
      
      <!-- Card 3 -->
      <div class="testimonial-card">
        <div class="testimonial-avatar">
          <svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#eee"/><circle cx="50" cy="40" r="20" fill="#bbb"/><path d="M20 100 Q50 60 80 100 Z" fill="#888"/></svg>
        </div>
        <p class="testimonial-text">"The association enriched my life and my career. We've witnessed firsthand the tremendous opportunities and resources provided to its members. Above all, it's the people that make it exceptional. This is an organization filled with dedicated, driven and truly remarkable individuals. I highly recommend you get involved. It can be one of the most rewarding decisions you'll ever make."</p>
        <div>
          <p class="testimonial-author">— Denise Parks</p>
          <p class="testimonial-company">National Acct. Mgr. PBP – Retired<br>Accurate Security Pros Marketing Director</p>
        </div>
      </div>
    </div>
    
    <div class="carousel-controls">
      <button class="carousel-arrow" aria-label="Previous">
        <svg viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
      </button>
      <button class="carousel-arrow" aria-label="Next">
        <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
      </button>
    </div>
  </div>
</div>
```

### Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, credibility
- **Tags:** dark-theme, multi-column, contact-info
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-dark: #231f20;
      --text-light: #f4f4f4;
      --text-red: #da2b15;
      --font-sans: system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 60px 20px 20px;
    }
    .footer-container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 2fr 1fr 1fr;
      gap: 40px;
      margin-bottom: 40px;
    }
    .footer-logo svg {
      width: 150px;
      height: 150px;
    }
    .footer-col h3 {
      color: var(--text-red);
      font-size: 16px;
      font-weight: 700;
      margin-top: 0;
      margin-bottom: 20px;
      text-transform: uppercase;
    }
    .footer-col p, .footer-col a {
      font-size: 14px;
      color: var(--text-light);
      line-height: 1.8;
      margin: 0 0 10px 0;
      text-decoration: none;
    }
    .footer-col a:hover {
      color: var(--text-red);
    }
    .footer-socials {
      display: flex;
      gap: 15px;
      margin-bottom: 20px;
    }
    .footer-socials a {
      color: var(--text-red);
    }
    .footer-socials svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
    .footer-bottom {
      text-align: center;
      padding-top: 20px;
      border-top: 1px solid #444;
      font-size: 14px;
      color: #888;
    }
    @media (max-width: 991px) {
      .footer-container {
        grid-template-columns: 1fr 1fr;
      }
      .footer-logo {
        grid-column: 1 / -1;
        text-align: center;
      }
    }
    @media (max-width: 576px) {
      .footer-container {
        grid-template-columns: 1fr;
      }
    }
  </style>
  
  <div class="footer-container">
    <div class="footer-logo">
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="48" fill="#231f20" stroke="#da2b15" stroke-width="2"/>
        <circle cx="50" cy="50" r="40" fill="#fff"/>
        <path d="M50 20 L65 45 L55 45 L55 70 L45 70 L45 45 L35 45 Z" fill="#da2b15"/>
        <circle cx="50" cy="35" r="5" fill="#fff"/>
        <path d="M30 60 L40 70 M70 60 L60 70" stroke="#da2b15" stroke-width="3" stroke-linecap="round"/>
        <text x="50" y="12" font-size="8" text-anchor="middle" fill="#fff" font-weight="bold" transform="rotate(15 50 50)">ASSOCIATION</text>
        <text x="50" y="92" font-size="8" text-anchor="middle" fill="#fff" font-weight="bold" transform="rotate(-15 50 50)">PROFESSIONALS</text>
      </svg>
    </div>
    
    <div class="footer-col">
      <h3>Security Professionals Association, Inc.</h3>
      <p>Mailing Address:<br>
      1408 N. Riverfront Blvd.<br>
      Suite 303<br>
      Dallas, TX 75207</p>
    </div>
    
    <div class="footer-col">
      <div class="footer-socials">
        <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z"/></svg></a>
        <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C13.39 9.94 12.5 10.96 12 11.53V10.13H8.89V18.5H12V13.57C12 12.27 12.26 11.94 13.16 11.94C14.05 11.94 14.31 12.5 14.31 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"/></svg></a>
      </div>
      <p>(214) 819-9733<br>
      (800) 532-2562</p>
      <p><a href="mailto:membership@association.org">membership@association.org</a></p>
      <p>State of Texas PSB Lic#<br>Y30879401</p>
      <p><a href="#">Privacy Policy</a></p>
    </div>
    
    <div class="footer-col">
      <h3>QUICK LINKS</h3>
      <p><a href="#">Member Login</a></p>
      <p><a href="#">Register for Classes/Events</a></p>
      <p><a href="#">Convention</a></p>
    </div>
  </div>
  
  <div class="footer-

---

## Page: Faq

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** mobile-responsive, sticky-bar, search-bar
- **Reusability:** high

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary-red: #da2b15;
      --dark-red: #a82f28;
      --dark-gray: #242828;
      --light-gray: #f4f4f4;
      --white: #ffffff;
      --text-main: #333333;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    }

    /* Top Bar */
    .comp-header .top-bar {
      background-color: var(--primary-red);
      color: var(--white);
      padding: 8px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
    }

    .comp-header .top-bar-left {
      flex: 1;
    }

    .comp-header .search-input {
      width: 100%;
      max-width: 400px;
      padding: 6px 12px;
      border-radius: 4px;
      border: none;
      font-size: 14px;
    }

    .comp-header .top-bar-right {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .comp-header .top-link {
      color: var(--white);
      text-decoration: none;
      font-weight: 500;
    }

    .comp-header .top-link:hover {
      text-decoration: underline;
    }

    .comp-header .social-icons {
      display: flex;
      gap: 10px;
      align-items: center;
    }

    .comp-header .social-icon {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    /* Main Nav */
    .comp-header .main-nav {
      background-color: var(--white);
      padding: 10px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #eee;
    }

    .comp-header .logo-container {
      display: flex;
      align-items: center;
    }

    .comp-header .logo-placeholder {
      width: 80px;
      height: 80px;
      background-color: var(--dark-gray);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--white);
      font-weight: bold;
      text-align: center;
      font-size: 10px;
      border: 4px solid var(--primary-red);
    }

    .comp-header .nav-links {
      display: flex;
      gap: 20px;
      align-items: center;
    }

    .comp-header .nav-link {
      color: var(--dark-gray);
      text-decoration: none;
      font-size: 13.5px;
      font-weight: 500;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .comp-header .nav-link:hover {
      color: var(--primary-red);
    }

    .comp-header .dropdown-icon {
      width: 10px;
      height: 10px;
      fill: currentColor;
    }

    .comp-header .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 10px;
    }

    .comp-header .hamburger-icon {
      width: 30px;
      height: 24px;
      fill: var(--dark-gray);
    }

    @media (max-width: 991px) {
      .comp-header .top-bar {
        flex-direction: column;
        gap: 10px;
        padding: 10px;
      }
      .comp-header .search-input {
        max-width: 100%;
      }
      .comp-header .top-bar-right {
        width: 100%;
        justify-content: center;
        flex-wrap: wrap;
        gap: 15px;
      }
      .comp-header .nav-links {
        display: none;
      }
      .comp-header .mobile-menu-btn {
        display: block;
      }
      .comp-header .logo-placeholder {
        width: 60px;
        height: 60px;
      }
    }
  </style>

  <div class="top-bar">
    <div class="top-bar-left">
      <input type="text" class="search-input" placeholder="Search...">
    </div>
    <div class="top-bar-right">
      <a href="#" class="top-link">Member Login</a>
      <a href="#" class="top-link">Join Association</a>
      <a href="#" class="top-link">Donate to Fund</a>
      <div class="social-icons">
        <a href="#" aria-label="Facebook" class="top-link">
          <svg class="social-icon" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
        </a>
        <a href="#" aria-label="LinkedIn" class="top-link">
          <svg class="social-icon" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
        </a>
      </div>
    </div>
  </div>

  <div class="main-nav">
    <div class="logo-container">
      <div class="logo-placeholder">LOGO<br>HERE</div>
    </div>
    
    <div class="nav-links">
      <a href="#" class="nav-link">About Us <svg class="dropdown-icon" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></a>
      <a href="#" class="nav-link">Membership <svg class="dropdown-icon" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></a>
      <a href="#" class="nav-link">Education <svg class="dropdown-icon" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></a>
      <a href="#" class="nav-link">Conventions <svg class="dropdown-icon" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></a>
      <a href="#" class="nav-link">Divisions <svg class="dropdown-icon" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></a>
      <a href="#" class="nav-link">Magazine</a>
      <a href="#" class="nav-link">For Consumers</a>
      <a href="#" class="nav-link">Store</a>
    </div>

    <button class="mobile-menu-btn" aria-label="Open Menu">
      <svg class="hamburger-icon" viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"></path></svg>
    </button>
  </div>
</div>
```

### Page Title & Top Actions
- **Category:** Page Header
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** title-section, call-to-action
- **Reusability:** medium

```html
<div class="comp-page-header">
  <style>
    .comp-page-header {
      --primary-red: #da2b15;
      --text-dark: #242828;
      --bg-color: #ffffff;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      padding: 40px 20px 20px;
      max-width: 1200px;
      margin: 0 auto;
      background-color: var(--bg-color);
    }

    .comp-page-header h1 {
      font-size: 36px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 15px 0;
      letter-spacing: -0.5px;
    }

    .comp-page-header .divider {
      height: 2px;
      background-color: var(--text-dark);
      width: 100%;
      margin-bottom: 20px;
    }

    .comp-page-header .actions {
      display: flex;
      gap: 15px;
    }

    .comp-page-header .btn {
      background-color: var(--primary-red);
      color: #ffffff;
      text-decoration: none;
      padding: 12px 24px;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      border-radius: 4px;
      display: inline-block;
      text-align: center;
      transition: background-color 0.2s;
    }

    .comp-page-header .btn:hover {
      background-color: #b82210;
    }

    @media (max-width: 768px) {
      .comp-page-header {
        padding: 30px 15px 15px;
      }
      .comp-page-header h1 {
        font-size: 28px;
      }
      .comp-page-header .actions {
        flex-direction: column;
        gap: 10px;
      }
      .comp-page-header .btn {
        width: 100%;
      }
    }
  </style>

  <h1>Frequently Asked Questions</h1>
  <div class="divider"></div>
  <div class="actions">
    <a href="#" class="btn">GET INFORMATION FOR CONSUMERS</a>
    <a href="#" class="btn">ABOUT ASSOCIATION</a>
  </div>
</div>
```

### FAQ List
- **Category:** FAQ Accordion
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** faq-cards, informational
- **Reusability:** high

```html
<div class="comp-faq-list">
  <style>
    .comp-faq-list {
      --card-bg: #f4f4f4;
      --text-dark: #242828;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .comp-faq-list .faq-card {
      background-color: var(--card-bg);
      padding: 20px 25px;
      border-radius: 5px;
      color: var(--text-dark);
      font-size: 18px;
      font-weight: 700;
      line-height: 1.4;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .comp-faq-list .faq-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }

    @media (max-width: 768px) {
      .comp-faq-list {
        padding: 15px;
        gap: 12px;
      }
      .comp-faq-list .faq-card {
        font-size: 16px;
        padding: 15px 20px;
      }
    }
  </style>

  <div class="faq-card">I recently submitted an application to join the Association. When will I be an official member and added to the directory?</div>
  <div class="faq-card">I renewed my membership, but I haven't received an updated membership card. When should I contact the Association to check on my renewal status?</div>
  <div class="faq-card">I was late paying my dues. When will I no longer be considered an active member?</div>
  <div class="faq-card">When are milestone anniversary year pins mailed to members?</div>
  <div class="faq-card">Does the Association offer group health insurance as a benefit?</div>
  <div class="faq-card">Who qualifies as a retired member?</div>
  <div class="faq-card">I let my membership lapse a while ago. Can I rejoin and have my old membership number?</div>
  <div class="faq-card">How do I access the Tech Link?</div>
  <div class="faq-card">How do I place a classified ad in the Magazine?</div>
  <div class="faq-card">How do I register for classes?</div>
  <div class="faq-card">Why am I no longer receiving the Magazine in the mail?</div>
  <div class="faq-card">How do I sign up for an add-on membership for specialized divisions?</div>
  <div class="faq-card">How do I change my directory listing?</div>
  <div class="faq-card">Why am I being charged a fee to have credit card transactions processed?</div>
</div>
```

### Bottom Action Buttons
- **Category:** Call to Action
- **Position:** mid page
- **Conversion Function:** direct-response
- **Tags:** button-group, centered
- **Reusability:** medium

```html
<div class="comp-bottom-cta">
  <style>
    .comp-bottom-cta {
      --primary-red: #da2b15;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      padding: 40px 20px;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: center;
      gap: 20px;
      flex-wrap: wrap;
    }

    .comp-bottom-cta .btn {
      background-color: var(--primary-red);
      color: #ffffff;
      text-decoration: none;
      padding: 12px 24px;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      border-radius: 4px;
      text-align: center;
      transition: background-color 0.2s;
      min-width: 180px;
    }

    .comp-bottom-cta .btn:hover {
      background-color: #b82210;
    }

    @media (max-width: 768px) {
      .comp-bottom-cta {
        flex-direction: column;
        padding: 30px 15px;
        gap: 15px;
      }
      .comp-bottom-cta .btn {
        width: 100%;
      }
    }
  </style>

  <a href="#" class="btn">JOIN ASSOCIATION</a>
  <a href="#" class="btn">UPCOMING EVENTS</a>
  <a href="#" class="btn">WRITE FOR MAGAZINE</a>
</div>
```

### Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, credibility
- **Tags:** dark-theme, multi-column, contact-info
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-dark: #231f20;
      --text-light: #ffffff;
      --text-gray: #cccccc;
      --accent-red: #a82f28;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 60px 20px 40px;
    }

    .comp-footer .footer-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 2fr 2fr 1.5fr;
      gap: 40px;
    }

    .comp-footer .logo-col {
      display: flex;
      justify-content: center;
      align-items: flex-start;
    }

    .comp-footer .logo-placeholder {
      width: 120px;
      height: 120px;
      background-color: #333;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-light);
      font-weight: bold;
      text-align: center;
      font-size: 14px;
      border: 4px solid var(--accent-red);
    }

    .comp-footer h3 {
      color: var(--accent-red);
      font-size: 16px;
      font-weight: 700;
      margin: 0 0 15px 0;
      text-transform: uppercase;
    }

    .comp-footer p, .comp-footer a {
      color: var(--text-light);
      font-size: 14px;
      line-height: 1.8;
      margin: 0 0 10px 0;
      text-decoration: none;
      display: block;
    }

    .comp-footer a:hover {
      color: var(--accent-red);
    }

    .comp-footer .social-icons {
      display: flex;
      gap: 15px;
      margin-bottom: 15px;
    }

    .comp-footer .social-icon {
      width: 20px;
      height: 20px;
      fill: var(--accent-red);
      transition: fill 0.2s;
    }

    .comp-footer .social-icon:hover {
      fill: var(--text-light);
    }

    .comp-footer .copyright {
      text-align: center;
      color: var(--text-gray);
      font-size: 13px;
      margin-top: 60px;
      border-top: 1px solid #333;
      padding-top: 20px;
    }

    @media (max-width: 991px) {
      .comp-footer .footer-inner {
        grid-template-columns: 1fr 1fr;
      }
    }

    @media (max-width: 768px) {
      .comp-footer {
        padding: 40px 20px 20px;
      }
      .comp-footer .footer-inner {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 30px;
      }
      .comp-footer .logo-col {
        justify-content: center;
      }
      .comp-footer .social-icons {
        justify-content: center;
      }
    }
  </style>

  <div class="footer-inner">
    <div class="logo-col">
      <div class="logo-placeholder">LOGO<br>HERE</div>
    </div>
    
    <div class="address-col">
      <h3>Security Professionals Association, Inc.</h3>
      <p>Mailing Address:<br>
      1234 Main Street Blvd.<br>
      Suite 100<br>
      Cityville, ST 12345</p>
    </div>

    <div class="contact-col">
      <div class="social-icons">
        <a href="#" aria-label="Facebook">
          <svg class="social-icon" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
        </a>
        <a href="#" aria-label="LinkedIn">
          <svg class="social-icon" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
        </a>
      </div>
      <p>(555) 123-4567<br>
      (800) 555-0199<br>
      <a href="mailto:info@association.org">info@association.org</a><br>
      State License# 123456789<br>
      <a href="#">Privacy Policy</a></p>
    </div>

    <div class="links-col">
      <h3>QUICK LINKS</h3>
      <a href="#">Member Login</a>
      <a href="#">Register for Classes/Events</a>
      <a href="#">Annual Convention</a>
    </div>
  </div>

  <div class="copyright">
    © 2026 Security Professionals Association, Inc.<br>
    Powered by Web Solutions
  </div>
</div>
```

---

## Page: Full-Page.Png

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** sticky-bar, navigation, search, login
- **Reusability:** high

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary: #da2b15;
      --primary-dark: #a82f28;
      --text-light: #ffffff;
      --text-dark: #242828;
      --bg-white: #ffffff;
      font-family: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      position: relative;
      z-index: 100;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    /* Top Bar */
    .comp-header .top-bar {
      background-color: var(--primary);
      color: var(--text-light);
      padding: 8px 20px;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      font-size: 14px;
      gap: 20px;
    }

    .comp-header .search-container {
      margin-right: auto;
      margin-left: 140px; /* Space for logo */
    }

    .comp-header .search-input {
      background-color: var(--bg-white);
      border: none;
      border-radius: 20px;
      padding: 6px 15px;
      width: 300px;
      font-size: 13px;
      outline: none;
    }

    .comp-header .top-links {
      display: flex;
      gap: 20px;
      align-items: center;
    }

    .comp-header .top-links a {
      color: var(--text-light);
      text-decoration: none;
      font-weight: 500;
    }

    .comp-header .social-icons {
      display: flex;
      gap: 10px;
    }

    .comp-header .social-icons svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    /* Main Nav */
    .comp-header .main-nav {
      background-color: var(--bg-white);
      padding: 15px 20px 15px 160px; /* Space for logo */
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .comp-header .nav-links {
      display: flex;
      gap: 25px;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .comp-header .nav-links a {
      color: var(--primary-dark);
      text-decoration: none;
      font-size: 13.5px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .comp-header .nav-links svg {
      width: 10px;
      height: 10px;
      stroke: currentColor;
      stroke-width: 2;
    }

    /* Logo */
    .comp-header .logo-container {
      position: absolute;
      top: 10px;
      left: 20px;
      width: 120px;
      height: 120px;
      background-color: var(--bg-white);
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      border: 2px solid var(--primary);
      z-index: 101;
    }

    .comp-header .logo-placeholder {
      width: 90%;
      height: 90%;
      border-radius: 50%;
      background-color: #f4f4f4;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      color: var(--primary);
      font-weight: bold;
      font-size: 10px;
      border: 1px solid var(--primary);
    }

    .comp-header .logo-placeholder svg {
      width: 30px;
      height: 30px;
      margin-bottom: 5px;
    }

    @media (max-width: 991px) {
      .comp-header .top-bar {
        flex-direction: column;
        align-items: center;
        gap: 10px;
      }
      .comp-header .search-container {
        margin-left: 0;
        width: 100%;
        text-align: center;
      }
      .comp-header .main-nav {
        padding-left: 20px;
        flex-wrap: wrap;
      }
      .comp-header .logo-container {
        position: relative;
        top: 0;
        left: 0;
        margin: 10px auto;
        width: 80px;
        height: 80px;
      }
      .comp-header .nav-links {
        flex-wrap: wrap;
        justify-content: center;
        gap: 15px;
      }
    }
  </style>

  <div class="logo-container">
    <div class="logo-placeholder">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>
      [Association]<br>Logo
    </div>
  </div>

  <div class="top-bar">
    <div class="search-container">
      <input type="text" class="search-input" placeholder="Search...">
    </div>
    <div class="top-links">
      <a href="#">Member Login</a>
      <a href="#">Join [Association]</a>
      <a href="#">Donate to [Foundation]</a>
      <div class="social-icons">
        <a href="#"><svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
        <a href="#"><svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg></a>
      </div>
    </div>
  </div>

  <div class="main-nav">
    <ul class="nav-links">
      <li><a href="#">About [Association] <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg></a></li>
      <li><a href="#">Membership <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg></a></li>
      <li><a href="#">Education <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg></a></li>
      <li><a href="#">Conventions <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg></a></li>
      <li><a href="#">Divisions <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg></a></li>
      <li><a href="#">Keynotes Magazine</a></li>
      <li><a href="#">For Consumers</a></li>
      <li><a href="#">[Association] Store</a></li>
    </ul>
  </div>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** direct-response, education
- **Tags:** hero-banner, call-to-action, multi-button
- **Reusability:** medium

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --primary: #da2b15;
      --text-dark: #242828;
      --bg-color: #dcdad5; /* Approximate textured bg color */
      font-family: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      background-image: linear-gradient(rgba(255,255,255,0.3), rgba(255,255,255,0.1));
      padding: 80px 5% 60px 5%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 40px;
      min-height: 400px;
    }

    .comp-hero .content {
      flex: 1;
      max-width: 800px;
    }

    .comp-hero h1 {
      font-size: 42px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 20px 0;
      line-height: 1.1;
      border-bottom: 3px solid var(--text-dark);
      padding-bottom: 15px;
      display: inline-block;
    }

    .comp-hero p {
      font-size: 20px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 30px 0;
      line-height: 1.4;
      max-width: 700px;
    }

    .comp-hero .button-group {
      display: flex;
      flex-wrap: wrap;
      gap: 15px;
    }

    .comp-hero .btn {
      background-color: var(--primary);
      color: #ffffff;
      text-decoration: none;
      padding: 12px 20px;
      border-radius: 5px;
      font-size: 14px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      text-transform: uppercase;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .comp-hero .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.3);
    }

    .comp-hero .btn svg {
      width: 18px;
      height: 18px;
      stroke: currentColor;
      stroke-width: 2;
      fill: none;
    }

    .comp-hero .btn-large {
      width: 100%;
      max-width: 400px;
      padding: 15px 20px;
    }

    .comp-hero .image-container {
      flex: 0 0 300px;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .comp-hero .image-container img {
      max-width: 100%;
      height: auto;
      filter: drop-shadow(0 10px 15px rgba(0,0,0,0.3));
    }

    @media (max-width: 991px) {
      .comp-hero {
        flex-direction: column;
        padding: 40px 20px;
        text-align: center;
      }
      .comp-hero h1 {
        font-size: 32px;
      }
      .comp-hero .button-group {
        justify-content: center;
      }
      .comp-hero .image-container {
        margin-top: 30px;
      }
    }
  </style>

  <div class="content">
    <h1>[Association] Security Professionals Association, Inc.</h1>
    <p>[Association] is dedicated to furthering the industry through education, leadership and promoting professionalism and ethics for security professionals worldwide.</p>
    
    <div class="button-group">
      <a href="#" class="btn">
        <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        ABOUT
      </a>
      <a href="#" class="btn">
        <svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        JOIN
      </a>
      <a href="#" class="btn">
        <svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
        EVENT/CLASS REGISTRATION
      </a>
      <a href="#" class="btn">
        <svg viewBox="0 0 24 24"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>
        MEMBER LOGIN
      </a>
      <a href="#" class="btn btn-large">
        <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        FOR CONSUMERS<br>INFO & FIND A QUALIFIED LOCKSMITH
      </a>
    </div>
  </div>

  <div class="image-container">
    <!-- Placeholder for the lock/card reader image -->
    <img src="https://images.unsplash.com/photo-1558002038-1055907df827?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Security Lock Device" style="border-radius: 10px;">
  </div>
</div>
```

### Partner Logos
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** trust-building, credibility
- **Tags:** logo-grid, sponsors, partners
- **Reusability:** high

```html
<div class="comp-partner-logos">
  <style>
    .comp-partner-logos {
      background-color: #ffffff;
      padding: 40px 5%;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 40px;
    }

    .comp-partner-logos .logo-item {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 60px;
      filter: grayscale(100%) opacity(0.7);
      transition: filter 0.3s;
    }

    .comp-partner-logos .logo-item:hover {
      filter: grayscale(0%) opacity(1);
    }

    .comp-partner-logos .logo-item img {
      max-height: 100%;
      max-width: 150px;
      object-fit: contain;
    }

    /* Styling placeholders to look like logos */
    .comp-partner-logos .placeholder-logo {
      font-family: system-ui, sans-serif;
      font-weight: 800;
      font-size: 20px;
      color: #333;
      text-transform: uppercase;
      letter-spacing: -0.5px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .comp-partner-logos .placeholder-logo span {
      color: #007aff;
    }
  </style>

  <div class="logo-item">
    <div class="placeholder-logo">[SmartLocks]</div>
  </div>
  <div class="logo-item">
    <div class="placeholder-logo" style="background: #211f54; color: white; padding: 5px 10px;">TURN 10</div>
  </div>
  <div class="logo-item">
    <div class="placeholder-logo"><span style="color: #da2b15;">●</span> SECLOCK</div>
  </div>
  <div class="logo-item">
    <div class="placeholder-logo" style="color: #f26522; font-style: italic; font-size: 30px;">SDC</div>
  </div>
  <div class="logo-item">
    <div class="placeholder-logo" style="display: flex; flex-direction: column; line-height: 1;">
      <span style="color: black; font-size: 24px;">medeco</span>
      <span style="color: black; font-size: 12px; font-weight: 400;">ASSA ABLOY</span>
    </div>
  </div>
  <div class="logo-item">
    <div class="placeholder-logo" style="border: 2px solid #333; border-radius: 20px; padding: 5px 15px;">SCHLAGE</div>
  </div>
  <div class="logo-item">
    <div class="placeholder-logo">DESL<span style="color: black;">O</span>C</div>
  </div>
</div>
```

### The Latest (News Grid)
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, direct-response
- **Tags:** news-cards, grid-layout, latest-updates
- **Reusability:** high

```html
<div class="comp-latest-news">
  <style>
    .comp-latest-news {
      --primary-dark: #a82f28;
      --bg-card: #f4f4f4;
      --text-dark: #242828;
      --text-gray: #333333;
      font-family: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      background-color: #ffffff;
      padding: 60px 5%;
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-latest-news .section-header {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 40px;
    }

    .comp-latest-news h2 {
      font-family: 'quatro-slab', Georgia, serif;
      font-size: 28px;
      font-weight: 700;
      color: var(--primary-dark);
      margin: 0;
      white-space: nowrap;
    }

    .comp-latest-news .line {
      flex: 1;
      height: 2px;
      background-color: var(--text-dark);
    }

    .comp-latest-news .grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 30px;
    }

    .comp-latest-news .card {
      background-color: var(--bg-card);
      display: flex;
      border-radius: 5px;
      overflow: hidden;
      box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 6px;
      transition: transform 0.2s;
    }

    .comp-latest-news .card:hover {
      transform: translateY(-3px);
      box-shadow: rgba(0, 0, 0, 0.15) 0px 6px 12px;
    }

    .comp-latest-news .card-image {
      flex: 0 0 180px;
      background-color: #fff;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
      border-right: 1px solid #e0e0e0;
    }

    .comp-latest-news .card-image img {
      max-width: 100%;
      height: auto;
      object-fit: contain;
    }

    .comp-latest-news .card-content {
      padding: 25px;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .comp-latest-news .card h3 {
      font-size: 20px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 10px 0;
      line-height: 1.3;
    }

    .comp-latest-news .card p {
      font-size: 14px;
      color: var(--text-gray);
      margin: 0 0 15px 0;
      line-height: 1.5;
    }

    .comp-latest-news .card a {
      color: var(--primary-dark);
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .comp-latest-news .card a:hover {
      text-decoration: underline;
    }

    @media (max-width: 991px) {
      .comp-latest-news .grid {
        grid-template-columns: 1fr;
      }
    }
    @media (max-width: 600px) {
      .comp-latest-news .card {
        flex-direction: column;
      }
      .comp-latest-news .card-image {
        border-right: none;
        border-bottom: 1px solid #e0e0e0;
        height: 150px;
      }
    }
  </style>

  <div class="section-header">
    <h2>The Latest</h2>
    <div class="line"></div>
  </div>

  <div class="grid">
    <!-- Card 1 -->
    <div class="card">
      <div class="card-image">
        <img src="https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Event Logo Placeholder">
      </div>
      <div class="card-content">
        <h3>[Association] 2026 Registration Is Open!</h3>
        <p>Join us June 21-27 in [City].</p>
        <a href="#">FIND OUT MORE</a>
      </div>
    </div>

    <!-- Card 2 -->
    <div class="card">
      <div class="card-image" style="padding: 0;">
        <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Keynote Speaker" style="width: 100%; height: 100%; object-fit: cover;">
      </div>
      <div class="card-content">
        <h3>NEW! Keynote Speaker at [Association] 2026 in [City]</h3>
        <p>Keynote speaker Lee Odess will discuss the changing trends shaping our industry.</p>
        <a href="#">LEARN MORE</a>
      </div>
    </div>

    <!-- Card 3 -->
    <div class="card">
      <div class="card-image">
        <img src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Association Logo Placeholder">
      </div>
      <div class="card-content">
        <h3>[Association] Announces 2026 Board Election Results</h3>
        <p>Meet your [Association] Board members who have been elected for 2026-2028.</p>
        <a href="#">LEARN MORE</a>
      </div>
    </div>

    <!-- Card 4 -->
    <div class="card">
      <div class="card-image">
        <img src="https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Event Logo Placeholder">
      </div>
      <div class="card-content">
        <h3>NOTICE: [Association] Does Not Sell Attendee Lists</h3>
        <p>If a vendor contacts you about purchasing an [Association] Convention attendee list, please ignore the message.</p>
      </div>
    </div>
  </div>
</div>
```

### Testimonials
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof, trust-building
- **Tags:** testimonials, reviews, member-stories
- **Reusability:** high

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-color: #a82f28;
      --text-light: #ffffff;
      --text-dark: #242828;
      --card-bg: #ffffff;
      font-family: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 60px 5% 80px 5%;
    }

    .comp-testimonials .section-header {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 20px;
      margin-bottom: 80px; /* Extra space for avatars */
      max-width: 1200px;
      margin-left: auto;
      margin-right: auto;
    }

    .comp-testimonials h2 {
      font-family: 'quatro-slab', Georgia, serif;
      font-size: 28px;
      font-weight: 700;
      color: var(--text-light);
      margin: 0;
      white-space: nowrap;
    }

    .comp-testimonials .line {
      flex: 1;
      height: 2px;
      background-color: var(--text-light);
      opacity: 0.5;
    }

    .comp-testimonials .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-testimonials .card {
      background-color: var(--card-bg);
      border-radius: 10px;
      padding: 60px 30px 30px 30px;
      position: relative;
      display: flex;
      flex-direction: column;
      box-shadow: 0 10px 20px rgba(0,0,0,0.15);
    }

    .comp-testimonials .avatar {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      border: 4px solid var(--card-bg);
      position: absolute;
      top: -50px;
      left: 50%;
      transform: translateX(-50%);
      object-fit: cover;
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }

    .comp-testimonials .quote {
      font-size: 14px;
      line-height: 1.6;
      color: var(--text-dark);
      margin-bottom: 20px;
      flex: 1;
    }

    .comp-testimonials .author {
      font-weight: 700;
      font-size: 14px;
      color: var(--text-dark);
      border-top: 2px solid #f4f4f4;
      padding-top: 15px;
    }

    .comp-testimonials .carousel-controls {
      display: flex;
      justify-content: center;
      gap: 40px;
      margin-top: 40px;
    }

    .comp-testimonials .carousel-controls svg {
      width: 40px;
      height: 40px;
      stroke: var(--text-light);
      stroke-width: 2;
      fill: none;
      cursor: pointer;
      transition: opacity 0.2s;
    }

    .comp-testimonials .carousel-controls svg:hover {
      opacity: 0.7;
    }

    @media (max-width: 991px) {
      .comp-testimonials .grid {
        grid-template-columns: 1fr;
        gap: 80px; /* Space for avatars between stacked cards */
      }
    }
  </style>

  <div class="section-header">
    <div class="line"></div>
    <h2>What Our Members Say</h2>
    <div class="line"></div>
  </div>

  <div class="grid">
    <!-- Testimonial 1 -->
    <div class="card">
      <img src="https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Member Avatar" class="avatar">
      <div class="quote">
        Membership helps us to stay up to date with all that is happening from the field. From seminars, online webinars and tech support, it is a great addition to any locksmith who wants to have support along his journey. I, in fact, love the fast response and support from the team. It makes my family and I feel like family to [Association]. When we travel to conventions and classes, we feel supported and loved like an important part of the locksmith wheel. I have been a member since 2013, and as a now-31-year-old, will continue to be as long as [Association] keeps serving the good stuff. Thanks, [Association], for the support.
      </div>
      <div class="author">
        — Alexander "Zander" Kemp, CAI<br>
        A1 Lock & Key Service, Nassau, Bahamas
      </div>
    </div>

    <!-- Testimonial 2 -->
    <div class="card">
      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Member Avatar" class="avatar">
      <div class="quote">
        "Joining [Association] will go down as a defining moment in the history of my business. I love it because the people are always kind and encouraging and with their help, I have found new pieces of myself I didn't even know were possible. Simply put, [Association] is now and will always be a part of my story because of the focus on the membership, and the education, but most of all, because of the people."
      </div>
      <div class="author">
        — Brandon Whigham, CMAL<br>
        Anthony's Lock Service
      </div>
    </div>

    <!-- Testimonial 3 -->
    <div class="card">
      <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Member Avatar" class="avatar">
      <div class="quote">
        "[Association] enriched my life and my career. We've witnessed firsthand the tremendous opportunities and resources [Association] provides to its members. Above all, it's the people that make [Association] exceptional. This is an organization filled with dedicated, driven and truly remarkable individuals. I highly recommend you get involved with [Association]. It can be one of the most rewarding decisions you'll ever make."
      </div>
      <div class="author">
        — Denise Parks<br>
        National Acct. Mgr. PBP – Retired<br>
        Accurate Security Pros Marketing Director
      </div>
    </div>
  </div>

  <div class="carousel-controls">
    <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"></polyline></svg>
    <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </div>
</div>
```

### Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, credibility
- **Tags:** footer, contact-info, quick-links, dark-theme
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-color: #231f20;
      --text-light: #ffffff;
      --text-gray: #cccccc;
      --primary: #da2b15;
      font-family: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      color: var(--text-light);
      padding: 60px 5% 20px 5%;
    }

    .comp-footer .container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      gap: 40px;
      justify-content: space-between;
    }

    .comp-footer .logo-col {
      flex: 0 0 200px;
    }

    .comp-footer .logo-placeholder {
      width: 150px;
      height: 150px;
      border-radius: 50%;
      border: 2px solid var(--primary);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      font-size: 12px;
      font-weight: bold;
      color: var(--text-light);
    }

    .comp-footer .logo-placeholder svg {
      width: 40px;
      height: 40px;
      margin-bottom: 10px;
      stroke: var(--primary);
    }

    .comp-footer .text-col {
      flex: 1;
      min-width: 200px;
    }

    .comp-footer h4 {
      color: var(--primary);
      font-size: 16px;
      font-weight: 700;
      margin: 0 0 20px 0;
      text-transform: uppercase;
    }

    .comp-footer p, .comp-footer a {
      color: var(--text-light);
      font-size: 14px;
      line-height: 1.8;
      margin: 0 0 10px 0;
      text-decoration: none;
      display: block;
    }

    .comp-footer a:hover {
      color: var(--primary);
    }

    .comp-footer .social-icons {
      display: flex;
      gap: 15px;
      margin-bottom: 20px;
    }

    .comp-footer .social-icons svg {
      width: 20px;
      height: 20px;
      fill: var(--primary);
    }

    .comp-footer .copyright {
      text-align: center;
      margin-top: 60px;
      padding-top: 20px;
      border-top: 1px solid rgba(255,255,255,0.1);
      color: var(--text-gray);
      font-size: 14px;
    }

    @media (max-width: 768px) {
      .comp-footer .container {
        flex-direction: column;
        align-items: center;
        text-align: center;
      }
      .comp-footer .social-icons {
        justify-content: center;
      }
    }
  </style>

  <div class="container">
    <div class="logo-col">
      <div class="logo-placeholder">
        <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>
        [Association]<br>Logo
      </div>
    </div>

    <div class="text-col">
      <h4>[Association] Security Professionals Association, Inc.</h4>
      <p>Mailing Address:</p>
      <p>1408 N. Riverfront Blvd.<br>Suite 303<br>[City], [State] [Zip]</p>
    </div>

    <div class="text-col">
      <div class="social-icons">
        <a href="#"><svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
        <a href="#"><svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg></a>
      </div>
      <p>(214) 819-9733<br>(800) 532-2562</p>
      <p><a href="mailto:membership@association.org">membership@association.org</a></p>
      <p>State of [State] PSB Lic#<br>Y30879401</p>
      <p><a href="#">Privacy Policy</a></p>
    </div>

    <div class="text-col">
      <h4>QUICK LINKS</h4>
      <a href="#">Member Login</a>
      <a href="#">Register for Classes/Events</a>
      <a href="#">[Association] Convention</a>
    </div>
  </div>

  <div class="copyright">
    © 2026 [Association] Security Professionals Association, Inc.<br>
    Powered by [Agency Name]
  </div>
</div>
```

---

## Page: Hero.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary: #da2b15;
      --bg-white: #ffffff;
      --text-red: #a82f28;
      --text-white: #ffffff;
      --text-muted: #8a9ba8;
      --font-sans: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      width: 100%;
      position: relative;
      z-index: 100;
    }
    
    .comp-header * {
      box-sizing: border-box;
    }

    .comp-header .top-bar {
      background-color: var(--primary);
      padding: 12px 0;
    }

    .comp-header .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 20px;
      display: flex;
      align-items: center;
      position: relative;
    }

    .comp-header .top-bar .container {
      justify-content: space-between;
    }

    .comp-header .search-wrapper {
      flex: 1;
      padding-left: 150px; /* Space for overlapping logo */
      padding-right: 40px;
    }

    .comp-header .search-input {
      width: 100%;
      max-width: 600px;
      padding: 10px 20px;
      border-radius: 25px;
      border: none;
      outline: none;
      font-family: var(--font-sans);
      font-size: 14px;
      color: #333;
      background-color: var(--bg-white);
    }

    .comp-header .search-input::placeholder {
      color: #999;
    }

    .comp-header .top-links {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    .comp-header .top-link {
      color: var(--text-white);
      text-decoration: none;
      font-size: 16px;
      font-weight: 400;
      transition: opacity 0.2s;
    }

    .comp-header .top-link:hover {
      opacity: 0.8;
    }

    .comp-header .top-link.donate {
      color: var(--text-muted);
    }

    .comp-header .social-icons {
      display: flex;
      gap: 12px;
      align-items: center;
      margin-left: 8px;
    }

    .comp-header .social-icon {
      color: var(--text-white);
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.2s;
    }
    
    .comp-header .social-icon:hover {
      opacity: 0.8;
    }

    .comp-header .social-icon svg {
      width: 100%;
      height: 100%;
      fill: currentColor;
    }

    .comp-header .main-nav {
      background-color: var(--bg-white);
      padding: 20px 0;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    }

    .comp-header .main-nav .container {
      justify-content: flex-end;
    }

    .comp-header .logo-wrapper {
      position: absolute;
      left: 20px;
      top: -30px; /* Overlap top bar */
      width: 130px;
      height: 130px;
      z-index: 10;
      background: var(--bg-white);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
      padding: 5px;
    }

    .comp-header .logo-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      border-radius: 50%;
      /* Placeholder styling to mimic the dark logo background */
      background-color: #231f20; 
    }

    .comp-header .nav-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: calc(100% - 150px); /* Account for logo space */
    }

    .comp-header .nav-links-primary {
      display: flex;
      gap: 28px;
      align-items: center;
    }

    .comp-header .nav-item {
      color: var(--text-red);
      text-decoration: none;
      font-size: 15px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      transition: opacity 0.2s;
    }

    .comp-header .nav-item:hover {
      opacity: 0.7;
    }

    .comp-header .nav-item svg {
      width: 12px;
      height: 12px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      margin-top: 2px;
    }

    .comp-header .nav-links-secondary {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 8px;
    }

    @media (max-width: 1024px) {
      .comp-header .nav-links-primary {
        gap: 15px;
      }
      .comp-header .nav-item {
        font-size: 14px;
      }
      .comp-header .search-wrapper {
        padding-right: 20px;
      }
    }

    @media (max-width: 768px) {
      .comp-header .top-bar .container {
        flex-direction: column;
        gap: 15px;
      }
      .comp-header .search-wrapper {
        padding-left: 0;
        padding-right: 0;
        width: 100%;
        display: flex;
        justify-content: center;
      }
      .comp-header .logo-wrapper {
        position: relative;
        top: 0;
        left: 0;
        width: 90px;
        height: 90px;
        margin-bottom: 15px;
      }
      .comp-header .main-nav .container {
        flex-direction: column;
        align-items: center;
      }
      .comp-header .nav-content {
        width: 100%;
        flex-direction: column;
        gap: 20px;
      }
      .comp-header .nav-links-primary {
        flex-wrap: wrap;
        justify-content: center;
        gap: 15px;
      }
      .comp-header .nav-links-secondary {
        align-items: center;
      }
    }
  </style>

  <header>
    <div class="top-bar">
      <div class="container">
        <div class="search-wrapper">
          <input type="text" class="search-input" placeholder="Search..." aria-label="Search" />
        </div>
        <div class="top-links">
          <a href="#" class="top-link">Member Login</a>
          <a href="#" class="top-link">Join ALOA</a>
          <a href="#" class="top-link donate">Donate to ASF</a>
          <div class="social-icons">
            <a href="#" class="social-icon" aria-label="Facebook">
              <svg viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/></svg>
            </a>
            <a href="#" class="social-icon" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-1.85 0-2.67.99-3.13 1.68v-1.44h-2.8v8.32h2.8v-4.64c0-1.22.23-2.4 1.74-2.4 1.48 0 1.5 1.38 1.5 2.48v4.56h2.85M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.32H5.5v8.32h2.77z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="main-nav">
      <div class="container">
        <div class="logo-wrapper">
          <img src="/images/aloa-logo-placeholder.png" alt="ALOA Security Professionals Association Logo" class="logo-img" />
        </div>
        <div class="nav-content">
          <div class="nav-links-primary">
            <a href="#" class="nav-item">
              About ALOA 
              <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>
            </a>
            <a href="#" class="nav-item">
              Membership 
              <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>
            </a>
            <a href="#" class="nav-item">
              Education 
              <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>
            </a>
            <a href="#" class="nav-item">
              Conventions 
              <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>
            </a>
            <a href="#" class="nav-item">
              Divisions 
              <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>
            </a>
            <a href="#" class="nav-item">Keynotes Magazine</a>
          </div>
          <div class="nav-links-secondary">
            <a href="#" class="nav-item">For Consumers</a>
            <a href="#" class="nav-item">ALOA Store</a>
          </div>
        </div>
      </div>
    </div>
  </header>
</div>
```

---

## Page: Home

<!-- RECONSTRUCTION FAILED: Gemini blocked: unknown -->

---

## Page: Input-Default-0.Png

### Search Input Bar
- **Category:** Navigation
- **Position:** Header / Top Bar
- **Conversion Function:** navigation
- **Tags:** search-bar, input-field, pill-shape, utility
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-search-input-bar">
  <style>
    .comp-search-input-bar {
      --bg-primary: #da2b15;
      --input-bg: #ffffff;
      --input-border: #cccccc;
      --text-placeholder: #7b7b7b;
      --text-main: #333333;
      --radius-pill: 500px;
      --font-base: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
      
      background-color: var(--bg-primary);
      padding: 6px; /* Matches the visible red margin around the input */
      display: flex;
      width: 100%;
      box-sizing: border-box;
    }

    .comp-search-input-bar__field {
      width: 100%;
      background-color: var(--input-bg);
      border: 1px solid var(--input-border);
      border-radius: var(--radius-pill);
      padding: 12px 20px;
      font-family: var(--font-base);
      font-size: 16px;
      color: var(--text-main);
      box-sizing: border-box;
      outline: none;
      -webkit-appearance: none;
      transition: border-color 0.2s ease;
    }

    .comp-search-input-bar__field::placeholder {
      color: var(--text-placeholder);
      opacity: 1; /* Ensures consistent color across browsers */
      font-weight: 400;
    }

    .comp-search-input-bar__field:focus {
      border-color: #a82f28; /* Darker red for focus state based on palette */
    }
  </style>
  <input type="text" class="comp-search-input-bar__field" placeholder="Search..." aria-label="Search site content">
</div>
```

**Design Tokens Used:**
- Colors: `--bg-primary: #da2b15`, `--input-bg: #ffffff`, `--input-border: #cccccc`, `--text-placeholder: #7b7b7b`
- Spacing: `padding: 6px` (container), `padding: 12px 20px` (input)
- Typography: `font-size: 16px`, `font-family: system-ui`
- Border Radius: `border-radius: 500px`

---

## Page: Input.Png

### Search Input
- **Category:** Navigation
- **Position:** header
- **Conversion Function:** navigation
- **Tags:** search, input, form-element
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-search-input">
  <style>
    .comp-search-input {
      /* Design Tokens */
      --color-primary: #da2b15;
      --color-neutral-100: #ffffff;
      --color-neutral-300: #333333;
      --color-neutral-500: #7b7b7b;
      --color-neutral-700: #cccccc;
      --radius-md: 10px;
      --font-sans: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      
      /* Contextual background to match the screenshot's red header area */
      background-color: var(--color-primary);
      padding: 4px 0 4px 4px; /* Red visible on top, bottom, left */
      display: flex;
      width: 100%;
      max-width: 400px;
      box-sizing: border-box;
      overflow: hidden; /* To handle the right edge cut-off if needed, though input will contain itself */
    }

    .comp-search-input__field {
      width: 100%;
      height: 38px;
      padding: 8px 16px;
      border: 1px solid var(--color-neutral-700);
      border-radius: var(--radius-md);
      background-color: var(--color-neutral-100);
      color: var(--color-neutral-300);
      font-family: var(--font-sans);
      font-size: 14px;
      line-height: 20px;
      box-sizing: border-box;
      outline: none;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    .comp-search-input__field::placeholder {
      color: var(--color-neutral-500);
      opacity: 1; /* Ensure placeholder color is solid */
    }

    .comp-search-input__field:focus {
      border-color: #007aff; /* Secondary brand color for focus */
      box-shadow: 0 0 0 2px rgba(0, 122, 255, 0.2);
    }
  </style>
  
  <input 
    type="text" 
    class="comp-search-input__field" 
    placeholder="Search..." 
    aria-label="Search website"
  >
</div>
```

---

## Page: Mobile-Dark.Png

### Top Utility Bar
- **Category:** Utility Nav
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** mobile-responsive, search-bar, utility-links, social-links
- **Reusability:** high

```html
<div class="comp-utility-bar">
  <style>
    .comp-utility-bar {
      --primary: #da2b15;
      --text-light: #ffffff;
      --font-sans: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      
      background-color: var(--primary);
      padding: 10px 15px;
      font-family: var(--font-sans);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
    }

    .comp-utility-bar .search-container {
      width: 100%;
      max-width: 400px;
    }

    .comp-utility-bar .search-input {
      width: 100%;
      padding: 8px 12px;
      border-radius: 20px;
      border: none;
      font-size: 14px;
      box-sizing: border-box;
      outline: none;
    }

    .comp-utility-bar .links-container {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 15px;
      font-size: 13.5px;
    }

    .comp-utility-bar .utility-link {
      color: var(--text-light);
      text-decoration: none;
      font-weight: 500;
    }

    .comp-utility-bar .utility-link:hover {
      text-decoration: underline;
    }

    .comp-utility-bar .social-container {
      display: flex;
      gap: 15px;
      margin-top: 5px;
    }

    .comp-utility-bar .social-icon {
      width: 20px;
      height: 20px;
      fill: var(--text-light);
    }
  </style>

  <div class="search-container">
    <input type="text" class="search-input" placeholder="Search...">
  </div>
  
  <div class="links-container">
    <a href="#" class="utility-link">Member Login</a>
    <a href="#" class="utility-link">Join [Association]</a>
    <a href="#" class="utility-link">Donate to [Foundation]</a>
  </div>

  <div class="social-container">
    <a href="#" aria-label="Facebook">
      <svg class="social-icon" viewBox="0 0 24 24">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
      </svg>
    </a>
    <a href="#" aria-label="LinkedIn">
      <svg class="social-icon" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
      </svg>
    </a>
  </div>
</div>
```

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, trust-building
- **Tags:** mobile-responsive, sticky-bar, logo, hamburger-menu
- **Reusability:** high

```html
<div class="comp-header">
  <style>
    .comp-header {
      --bg-color: #ffffff;
      --border-color: #f4f4f4;
      
      background-color: var(--bg-color);
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 2px solid var(--border-color);
    }

    .comp-header .logo-container {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      border: 2px solid #da2b15;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      background-color: #fff;
    }

    .comp-header .logo-placeholder {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    .comp-header .menu-toggle {
      background: none;
      border: none;
      cursor: pointer;
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .comp-header .menu-line {
      width: 35px;
      height: 3px;
      background-color: #211f54;
      border-radius: 2px;
    }
  </style>

  <div class="logo-container">
    <!-- Placeholder for Association Logo -->
    <svg class="logo-placeholder" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="48" stroke="#da2b15" stroke-width="4"/>
      <path d="M50 20 L80 80 L20 80 Z" stroke="#242828" stroke-width="4" fill="none"/>
      <circle cx="50" cy="60" r="10" fill="#da2b15"/>
    </svg>
  </div>

  <button class="menu-toggle" aria-label="Open Menu">
    <span class="menu-line"></span>
    <span class="menu-line"></span>
    <span class="menu-line"></span>
  </button>
</div>
```

### Hero Action Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** direct-response, education
- **Tags:** mobile-responsive, action-buttons, textured-background
- **Reusability:** medium

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --primary: #da2b15;
      --dark-red: #a82f28;
      --text-dark: #242828;
      --text-light: #ffffff;
      --font-sans: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      
      /* Simulating the textured wall background */
      background-color: #dcdcdc;
      background-image: repeating-linear-gradient(
        45deg,
        rgba(255,255,255,0.1) 0px,
        rgba(255,255,255,0.1) 2px,
        transparent 2px,
        transparent 4px
      );
      padding: 40px 20px;
      font-family: var(--font-sans);
      text-align: left;
    }

    .comp-hero .hero-title {
      color: var(--text-dark);
      font-size: 28px;
      font-weight: 700;
      line-height: 1.1;
      margin: 0 0 15px 0;
      border-bottom: 2px solid var(--text-dark);
      padding-bottom: 15px;
    }

    .comp-hero .hero-subtitle {
      color: var(--text-dark);
      font-size: 18px;
      font-weight: 700;
      line-height: 1.4;
      margin: 0 0 30px 0;
    }

    .comp-hero .button-grid {
      display: flex;
      flex-direction: column;
      gap: 15px;
      align-items: center;
    }

    .comp-hero .button-row-2 {
      display: flex;
      gap: 15px;
      width: 100%;
      max-width: 400px;
    }

    .comp-hero .action-btn {
      background-color: var(--primary);
      color: var(--text-light);
      border: 2px solid var(--dark-red);
      border-radius: 5px;
      padding: 12px 15px;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      text-decoration: none;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.2);
      width: 100%;
      max-width: 400px;
      box-sizing: border-box;
      text-align: center;
    }

    .comp-hero .action-btn.half {
      flex: 1;
    }

    .comp-hero .action-btn.tall {
      padding: 15px;
      flex-direction: row;
      justify-content: flex-start;
      text-align: center;
    }

    .comp-hero .tall-text {
      flex: 1;
      display: flex;
      flex-direction: column;
      line-height: 1.3;
    }

    .comp-hero .btn-icon {
      width: 20px;
      height: 20px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      flex-shrink: 0;
    }

    .comp-hero .hero-image-container {
      margin-top: 40px;
      display: flex;
      justify-content: center;
    }

    .comp-hero .hero-image {
      width: 120px;
      height: auto;
      filter: drop-shadow(0 10px 15px rgba(0,0,0,0.3));
    }
  </style>

  <h1 class="hero-title">[Association Name] Security Professionals Association, Inc.</h1>
  <p class="hero-subtitle">[Association Name] is dedicated to furthering the industry through education, leadership and promoting professionalism and ethics for security professionals worldwide.</p>

  <div class="button-grid">
    <div class="button-row-2">
      <a href="#" class="action-btn half">
        <svg class="btn-icon" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        ABOUT
      </a>
      <a href="#" class="action-btn half">
        <svg class="btn-icon" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        JOIN
      </a>
    </div>
    
    <a href="#" class="action-btn">
      <svg class="btn-icon" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
      EVENT/CLASS REGISTRATION
    </a>
    
    <a href="#" class="action-btn">
      <svg class="btn-icon" viewBox="0 0 24 24"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>
      MEMBER LOGIN
    </a>
    
    <a href="#" class="action-btn tall">
      <svg class="btn-icon" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      <div class="tall-text">
        <span>FOR CONSUMERS</span>
        <span>INFO & FIND</span>
        <span>A QUALIFIED LOCKSMITH</span>
      </div>
    </a>
  </div>

  <div class="hero-image-container">
    <!-- Placeholder for the lockbox image -->
    <svg class="hero-image" viewBox="0 0 100 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="40" width="60" height="90" rx="5" fill="#999" stroke="#666" stroke-width="2"/>
      <path d="M20 40 L50 10 L80 40 Z" fill="#eee" stroke="#666" stroke-width="2"/>
      <circle cx="50" cy="60" r="8" fill="#333"/>
      <rect x="48" y="60" width="4" height="12" fill="#333"/>
      <rect x="30" y="90" width="40" height="30" rx="2" fill="#ccc" stroke="#666"/>
    </svg>
  </div>
</div>
```

### Partner Logos
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** credibility, trust-building
- **Tags:** mobile-responsive, logo-grid
- **Reusability:** high

```html
<div class="comp-partners">
  <style>
    .comp-partners {
      background-color: #ffffff;
      padding: 30px 20px;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 20px 30px;
    }

    .comp-partners .partner-logo {
      height: 30px;
      width: auto;
      max-width: 120px;
      object-fit: contain;
      opacity: 0.8;
      /* Using CSS filters to simulate logo appearance if real images aren't available */
      filter: grayscale(100%) contrast(120%);
    }
  </style>

  <!-- Placeholders for partner logos -->
  <svg class="partner-logo" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
    <text x="10" y="20" font-family="sans-serif" font-size="14" font-weight="bold" fill="#333">[Partner 1]</text>
  </svg>
  <svg class="partner-logo" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="30" fill="#0045b7"/>
    <text x="20" y="20" font-family="sans-serif" font-size="14" font-weight="bold" fill="#fff">[Partner 2]</text>
  </svg>
  <svg class="partner-logo" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
    <text x="10" y="20" font-family="sans-serif" font-size="14" font-weight="bold" fill="#da2b15">[Partner 3]</text>
  </svg>
  <svg class="partner-logo" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
    <text x="10" y="20" font-family="sans-serif" font-size="20" font-style="italic" font-weight="900" fill="#f2a900">[Partner 4]</text>
  </svg>
  <svg class="partner-logo" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
    <text x="10" y="20" font-family="sans-serif" font-size="16" font-weight="bold" fill="#000">[Partner 5]</text>
  </svg>
  <svg class="partner-logo" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="30" rx="15" fill="#333"/>
    <text x="20" y="20" font-family="sans-serif" font-size="14" font-weight="bold" fill="#fff">[Partner 6]</text>
  </svg>
  <svg class="partner-logo" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
    <text x="10" y="20" font-family="sans-serif" font-size="18" font-weight="900" fill="#000">[Partner 7]</text>
  </svg>
</div>
```

### The Latest (News & Events)
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, direct-response
- **Tags:** mobile-responsive, card-layout, news-feed
- **Reusability:** high

```html
<div class="comp-news-section">
  <style>
    .comp-news-section {
      --bg-color: #f4f4f4;
      --primary-red: #a82f28;
      --text-dark: #242828;
      --font-sans: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      --font-serif: 'quatro-slab', Georgia, serif;
      
      background-color: var(--bg-color);
      padding: 40px 20px;
      font-family: var(--font-sans);
    }

    .comp-news-section .section-title {
      color: var(--primary-red);
      font-family: var(--font-serif);
      font-size: 28px;
      font-weight: 700;
      margin: 0 0 30px 0;
    }

    .comp-news-section .news-card {
      background-color: #ffffff;
      border-radius: 5px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      padding: 20px;
      margin-bottom: 25px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .comp-news-section .card-image {
      width: 100%;
      max-width: 250px;
      height: auto;
      margin-bottom: 20px;
      object-fit: contain;
    }

    .comp-news-section .card-image.circle {
      border-radius: 50%;
      width: 200px;
      height: 200px;
      object-fit: cover;
    }

    .comp-news-section .card-title {
      color: var(--text-dark);
      font-size: 22px;
      font-weight: 700;
      line-height: 1.2;
      margin: 0 0 15px 0;
    }

    .comp-news-section .card-desc {
      color: var(--text-dark);
      font-size: 16px;
      line-height: 1.5;
      margin: 0 0 20px 0;
    }

    .comp-news-section .card-link {
      color: var(--primary-red);
      font-size: 16px;
      font-weight: 700;
      text-decoration: none;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .comp-news-section .card-link:hover {
      text-decoration: underline;
    }
  </style>

  <h2 class="section-title">The Latest</h2>

  <!-- Card 1 -->
  <div class="news-card">
    <svg class="card-image" viewBox="0 0 300 150" fill="#eee" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="150" rx="10"/>
      <text x="150" y="75" font-family="sans-serif" font-size="20" fill="#999" text-anchor="middle" dominant-baseline="middle">[Event Graphic Placeholder]</text>
    </svg>
    <h3 class="card-title">[Event Name] Registration Is Open!</h3>
    <p class="card-desc">Join us June 21-27 in [City].</p>
    <a href="#" class="card-link">FIND OUT MORE</a>
  </div>

  <!-- Card 2 -->
  <div class="news-card">
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23ddd'/%3E%3Ccircle cx='100' cy='80' r='40' fill='%23999'/%3E%3Cpath d='M40 200 Q100 120 160 200' fill='%23999'/%3E%3C/svg%3E" alt="Speaker" class="card-image circle">
    <h3 class="card-title">NEW! Keynote Speaker at [Event Name] in [City]</h3>
    <p class="card-desc">Keynote speaker [Speaker Name] will discuss the changing trends shaping our industry.</p>
    <a href="#" class="card-link">LEARN MORE</a>
  </div>

  <!-- Card 3 -->
  <div class="news-card">
    <svg class="card-image circle" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="95" stroke="#da2b15" stroke-width="10"/>
      <path d="M100 40 L160 160 L40 160 Z" stroke="#242828" stroke-width="8" fill="none"/>
      <circle cx="100" cy="120" r="20" fill="#da2b15"/>
    </svg>
    <h3 class="card-title">[Association Name] Announces 2026 Board Election Results</h3>
    <p class="card-desc">Meet your [Association Name] Board members who have been elected for 2026-2028.</p>
    <a href="#" class="card-link">LEARN MORE</a>
  </div>

  <!-- Card 4 -->
  <div class="news-card">
    <svg class="card-image" viewBox="0 0 300 150" fill="#eee" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="150" rx="10"/>
      <text x="150" y="75" font-family="sans-serif" font-size="20" fill="#999" text-anchor="middle" dominant-baseline="middle">[Notice Graphic Placeholder]</text>
    </svg>
    <h3 class="card-title">NOTICE: [Association Name] Does Not Sell Attendee Lists</h3>
    <p class="card-desc">If a vendor contacts you about purchasing an [Association Name] Convention attendee list, please ignore the message.</p>
  </div>
</div>
```

### Testimonials Carousel
- **Category:** Review Carousel
- **Position:** below fold
- **Conversion Function:** social-proof, trust-building
- **Tags:** mobile-responsive, horizontal-scroll, testimonials
- **Reusability:** high

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-color: #a82f28;
      --text-light: #ffffff;
      --text-dark: #242828;
      --font-sans: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      --font-serif: 'quatro-slab', Georgia, serif;
      
      background-color: var(--bg-color);
      padding: 50px 0 50px 20px; /* Right padding 0 for scroll bleed */
      font-family: var(--font-sans);
      overflow: hidden;
    }

    .comp-testimonials .header-area {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 40px;
      padding-right: 20px;
    }

    .comp-testimonials .section-title {
      color: var(--text-light);
      font-family: var(--font-serif);
      font-size: 32px;
      font-weight: 700;
      line-height: 1.1;
      margin: 0;
      max-width: 60%;
    }

    .comp-testimonials .title-line {
      flex-grow: 1;
      height: 2px;
      background-color: var(--text-light);
    }

    .comp-testimonials .carousel-container {
      display: flex;
      gap: 20px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      padding-bottom: 20px;
      /* Hide scrollbar for cleaner look */
      scrollbar-width: none; 
      -ms-overflow-style: none;
    }
    .comp-testimonials .carousel-container::-webkit-scrollbar {
      display: none;
    }

    .comp-testimonials .testimonial-card {
      background-color: #ffffff;
      border-radius: 20px;
      padding: 40px 30px;
      min-width: 280px;
      width: 75vw;
      max-width: 400px;
      scroll-snap-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: left;
      box-shadow: 0 10px 20px rgba(0,0,0,0.15);
    }

    .comp-testimonials .profile-img {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      object-fit: cover;
      margin-bottom: 25px;
      background-color: #eee;
    }

    .comp-testimonials .quote-text {
      color: var(--text-dark);
      font-size: 16px;
      line-height: 1.6;
      margin: 0 0 30px 0;
      flex-grow: 1;
    }

    .comp-testimonials .author-info {
      color: var(--text-dark);
      font-size: 16px;
      font-weight: 700;
      line-height: 1.4;
      width: 100%;
    }

    .comp-testimonials .carousel-nav {
      display: flex;
      justify-content: center;
      gap: 40px;
      margin-top: 20px;
      padding-right: 20px;
    }

    .comp-testimonials .nav-arrow {
      width: 30px;
      height: 30px;
      fill: none;
      stroke: var(--text-light);
      stroke-width: 3;
      stroke-linecap: round;
      stroke-linejoin: round;
      cursor: pointer;
    }
  </style>

  <div class="header-area">
    <h2 class="section-title">What Our Members Say</h2>
    <div class="title-line"></div>
  </div>

  <div class="carousel-container">
    <!-- Partial Card Left -->
    <div class="testimonial-card" style="opacity: 0.5;">
      <div class="quote-text">...</div>
    </div>

    <!-- Main Card -->
    <div class="testimonial-card">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' fill='%23ccc'/%3E%3Ccircle cx='60' cy='50' r='25' fill='%23999'/%3E%3Cpath d='M20 120 Q60 70 100 120' fill='%23999'/%3E%3C/svg%3E" alt="Member Profile" class="profile-img">
      <p class="quote-text">"Joining [Association Name] will go down as a defining moment in the history of my business. I love it because the people are always kind and encouraging and with their help, I have found new pieces of myself I didn't even know were possible. Simply put, [Association Name] is now and will always be a part of my story because of the focus on the membership, and the education, but most of all, because of the people."</p>
      <div class="author-info">
        – [Member Name], CMAL<br>
        [Company Name]
      </div>
    </div>

    <!-- Partial Card Right -->
    <div class="testimonial-card">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' fill='%23ccc'/%3E%3Ccircle cx='60' cy='50' r='25' fill='%23999'/%3E%3Cpath d='M20 120 Q60 70 100 120' fill='%23999'/%3E%3C/svg%3E" alt="Member Profile" class="profile-img">
      <p class="quote-text">"[Association Name] has provided me with tremendous opportunities..."</p>
      <div class="author-info">
        – [Another Member]<br>
        [Another Company]
      </div>
    </div>
  </div>

  <div class="carousel-nav">
    <svg class="nav-arrow" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
    <svg class="nav-arrow" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
  </div>
</div>
```

### Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, credibility
- **Tags:** mobile-responsive, dark-theme, contact-info, quick-links
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-color: #231f20;
      --text-light: #ffffff;
      --text-muted: #7b7b7b;
      --primary-red: #da2b15;
      --dark-red: #a82f28;
      --font-sans: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      color: var(--text-light);
      padding: 50px 20px 30px;
      font-family: var(--font-sans);
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 25px;
    }

    .comp-footer .footer-logo {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      border: 2px solid var(--primary-red);
      background-color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 10px;
    }

    .comp-footer .org-name {
      color: var(--primary-red);
      font-size: 18px;
      font-weight: 700;
      margin: 0;
      line-height: 1.3;
    }

    .comp-footer .contact-info {
      font-size: 14px;
      line-height: 1.8;
      margin: 0;
    }

    .comp-footer .social-links {
      display: flex;
      gap: 15px;
      justify-content: center;
      margin: 10px 0;
    }

    .comp-footer .social-icon {
      width: 24px;
      height: 24px;
      fill: var(--primary-red);
    }

    .comp-footer .contact-methods {
      font-size: 14px;
      line-height: 1.8;
    }

    .comp-footer .contact-link {
      color: var(--text-light);
      text-decoration: none;
    }

    .comp-footer .license-info {
      font-size: 14px;
      margin: 10px 0;
    }

    .comp-footer .quick-links-title {
      color: var(--primary-red);
      font-size: 16px;
      font-weight: 700;
      text-transform: uppercase;
      margin: 20px 0 10px;
    }

    .comp-footer .quick-links {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .comp-footer .quick-link {
      color: var(--text-light);
      text-decoration: none;
      font-size: 14px;
    }

    .comp-footer .copyright {
      color: var(--text-muted);
      font-size: 12px;
      margin-top: 30px;
      line-height: 1.5;
    }
  </style>

  <div class="footer-logo">
    <!-- Placeholder for Logo -->
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="48" stroke="#da2b15" stroke-width="4"/>
      <path d="M50 20 L80 80 L20 80 Z" stroke="#242828" stroke-width="4" fill="none"/>
      <circle cx="50" cy="60" r="10" fill="#da2b15"/>
    </svg>
  </div>

  <h3 class="org-name">[Association Name] Security Professionals<br>Association, Inc.</h3>

  <div class="contact-info">
    Mailing Address:<br>
    1408 N. Riverfront Blvd.<br>
    Suite 303<br>
    [City, State Zip]
  </div>

  <div class="social-links">
    <a href="#" aria-label="Facebook">
      <svg class="social-icon" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/></svg>
    </a>
    <a href="#" aria-label="LinkedIn">
      <svg class="social-icon" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
    </a>
  </div>

  <div class="contact-methods">
    <a href="tel:2148199733" class="contact-link">[Phone Number]</a><br>
    <a href="tel:8005322562" class="contact-link">[Toll Free Number]</a><br>
    <a href="mailto:membership@example.org" class="contact-link">[Email Address]</a>
  </div>

  <div class="license-info">
    State of Texas PSB Lic# Y30879401<br>
    <a href="#" class="contact-link">Privacy Policy</a>
  </div>

  <div>
    <h4 class="quick-links-title">QUICK LINKS</h4>
    <ul class="quick-links">
      <li><a href="#" class="quick-link">Member Login</a></li>
      <li><a href="#" class="quick-link">Register for Classes/Events</a></li>
      <li><a href="#" class="quick-link">[Association Name] Convention</a></li>
    </ul>
  </div>

  <div class="copyright">
    © 2026 [Association Name] Security Professionals<br>Association, Inc.<br>
    Powered by [Agency Name]
  </div>
</div>
```

---

## Page: Mobile-Light.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary: #da2b15;
      --bg-white: #ffffff;
      --text-light: #ffffff;
      font-family: 'aktiv-grotesk', system-ui, sans-serif;
    }
    .comp-header .top-bar {
      background-color: var(--primary);
      padding: 15px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }
    .comp-header .search-container {
      width: 100%;
      max-width: 400px;
    }
    .comp-header .search-input {
      width: 100%;
      padding: 10px 15px;
      border-radius: 20px;
      border: none;
      font-size: 14px;
      box-sizing: border-box;
      outline: none;
    }
    .comp-header .top-links {
      display: flex;
      gap: 15px;
      font-size: 13px;
      font-weight: 500;
    }
    .comp-header .top-links a {
      color: var(--text-light);
      text-decoration: none;
    }
    .comp-header .social-icons {
      display: flex;
      gap: 15px;
    }
    .comp-header .social-icons svg {
      width: 20px;
      height: 20px;
      fill: none;
      stroke: var(--text-light);
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .comp-header .main-header {
      background-color: var(--bg-white);
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #eee;
    }
    .comp-header .logo {
      height: 70px;
      width: auto;
    }
    .comp-header .hamburger {
      display: flex;
      flex-direction: column;
      gap: 6px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
    }
    .comp-header .hamburger span {
      display: block;
      width: 32px;
      height: 3px;
      background-color: #211f54;
      border-radius: 2px;
    }
  </style>
  <div class="top-bar">
    <div class="search-container">
      <input type="text" class="search-input" placeholder="Search...">
    </div>
    <div class="top-links">
      <a href="#">Member Login</a>
      <a href="#">Join ALOA</a>
      <a href="#">Donate to ASF</a>
    </div>
    <div class="social-icons">
      <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
      <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg></a>
    </div>
  </div>
  <div class="main-header">
    <img src="https://placehold.co/150x150/ffffff/da2b15?text=ALOA+LOGO" alt="ALOA Logo" class="logo">
    <button class="hamburger" aria-label="Menu">
      <span></span>
      <span></span>
      <span></span>
    </button>
  </div>
</div>
```

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --primary: #da2b15;
      --text-dark: #242828;
      --bg-color: #dcdcdc;
      background-color: var(--bg-color);
      padding: 40px 20px;
      font-family: 'aktiv-grotesk', system-ui, sans-serif;
      text-align: center;
      /* Subtle noise pattern to mimic the textured background */
      background-image: radial-gradient(#c0c0c0 1px, transparent 1px);
      background-size: 4px 4px;
    }
    .comp-hero h1 {
      color: var(--text-dark);
      font-size: 28px;
      font-weight: 700;
      line-height: 1.1;
      margin: 0 0 20px 0;
      text-align: left;
    }
    .comp-hero p {
      color: var(--text-dark);
      font-size: 17px;
      font-weight: 700;
      line-height: 1.4;
      margin: 0 0 30px 0;
      text-align: left;
    }
    .comp-hero .btn-group {
      display: flex;
      flex-direction: column;
      gap: 15px;
      align-items: center;
    }
    .comp-hero .btn-row {
      display: flex;
      gap: 15px;
      width: 100%;
      max-width: 350px;
    }
    .comp-hero .btn {
      background-color: var(--primary);
      color: #ffffff;
      border: none;
      border-radius: 5px;
      padding: 12px 15px;
      font-size: 14px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      cursor: pointer;
      width: 100%;
      max-width: 350px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.15);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .comp-hero .btn.half {
      flex: 1;
    }
    .comp-hero .btn.large {
      padding: 15px;
      flex-direction: column;
      gap: 5px;
      text-align: center;
      line-height: 1.3;
    }
    .comp-hero .btn svg {
      width: 20px;
      height: 20px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .comp-hero .hero-image {
      margin-top: 40px;
      max-width: 80px;
      height: auto;
      filter: drop-shadow(0 10px 15px rgba(0,0,0,0.2));
    }
  </style>
  <h1>ALOA Security Professionals Association, Inc.</h1>
  <p>ALOA is dedicated to furthering the industry through education, leadership and promoting professionalism and ethics for security professionals worldwide.</p>
  
  <div class="btn-group">
    <div class="btn-row">
      <button class="btn half">
        <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
        ABOUT
      </button>
      <button class="btn half">
        <svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
        JOIN
      </button>
    </div>
    <button class="btn">
      <svg viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
      EVENT/CLASS REGISTRATION
    </button>
    <button class="btn">
      <svg viewBox="0 0 24 24"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path></svg>
      MEMBER LOGIN
    </button>
    <button class="btn large">
      <div style="display: flex; align-items: center; gap: 8px;">
        <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        <span>FOR CONSUMERS</span>
      </div>
      <span>INFO & FIND<br>A QUALIFIED LOCKSMITH</span>
    </button>
  </div>
  
  <img src="https://placehold.co/100x150/cccccc/666666?text=Lock+Device" alt="Security Lock Device" class="hero-image">
</div>
```

```html
<div class="comp-logos">
  <style>
    .comp-logos {
      background-color: #ffffff;
      padding: 30px 20px;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 25px;
    }
    .comp-logos img {
      max-height: 35px;
      max-width: 110px;
      object-fit: contain;
    }
  </style>
  <img src="https://placehold.co/120x40/ffffff/000000?text=McGrath" alt="McGrath Smart Locks">
  <img src="https://placehold.co/120x40/ffffff/000000?text=TURN+10" alt="Turn 10">
  <img src="https://placehold.co/120x40/ffffff/000000?text=SECLOCK" alt="Seclock">
  <img src="https://placehold.co/120x40/ffffff/000000?text=SDC" alt="SDC">
  <img src="https://placehold.co/120x40/ffffff/000000?text=medeco" alt="Medeco">
  <img src="https://placehold.co/120x40/ffffff/000000?text=SCHLAGE" alt="Schlage">
  <img src="https://placehold.co/120x40/ffffff/000000?text=DESLOC" alt="Desloc">
</div>
```

```html
<div class="comp-latest">
  <style>
    .comp-latest {
      --bg-color: #ffffff;
      --card-bg: #f4f4f4;
      --text-dark: #242828;
      --text-red: #a82f28;
      background-color: var(--bg-color);
      padding: 40px 20px;
      font-family: 'aktiv-grotesk', system-ui, sans-serif;
    }
    .comp-latest h2 {
      color: var(--text-red);
      font-size: 28px;
      font-family: 'quatro-slab', serif;
      font-weight: 700;
      margin: 0 0 30px 0;
    }
    .comp-latest .cards-container {
      display: flex;
      flex-direction: column;
      gap: 30px;
    }
    .comp-latest .card {
      background-color: var(--card-bg);
      border-radius: 5px;
      padding: 25px 20px;
      text-align: center;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-latest .card img {
      width: 100%;
      max-width: 280px;
      height: auto;
      margin-bottom: 20px;
    }
    .comp-latest .card h3 {
      color: var(--text-dark);
      font-size: 22px;
      font-weight: 700;
      margin: 0 0 15px 0;
      line-height: 1.2;
    }
    .comp-latest .card p {
      color: var(--text-dark);
      font-size: 16px;
      margin: 0 0 20px 0;
      line-height: 1.5;
    }
    .comp-latest .card a {
      color: var(--text-red);
      font-size: 16px;
      font-weight: 700;
      text-decoration: none;
      text-transform: uppercase;
      margin-top: auto;
    }
  </style>
  <h2>The Latest</h2>
  <div class="cards-container">
    
    <div class="card">
      <img src="https://placehold.co/400x250/ffffff/da2b15?text=ALOA+70+Years+Las+Vegas" alt="ALOA 70 Years Las Vegas">
      <h3>ALOA 2026 Registration Is Open!</h3>
      <p>Join us June 21-27 in Las Vegas.</p>
      <a href="#">FIND OUT MORE</a>
    </div>

    <div class="card">
      <img src="https://placehold.co/300x300/e0e0e0/333333?text=Speaker+Photo" alt="Keynote Speaker Lee Odess" style="border-radius: 50%; max-width: 220px;">
      <h3>NEW! Keynote Speaker at ALOA 2026 in Las Vegas</h3>
      <p>Keynote speaker Lee Odess will discuss the changing trends shaping our industry.</p>
      <a href="#">LEARN MORE</a>
    </div>

    <div class="card">
      <img src="https://placehold.co/250x250/ffffff/da2b15?text=ALOA+Logo" alt="ALOA Logo" style="border-radius: 50%; max-width: 200px;">
      <h3>ALOA Announces 2026 Board Election Results</h3>
      <p>Meet your ALOA Board members who have been elected for 2026-2028.</p>
      <a href="#">LEARN MORE</a>
    </div>

    <div class="card">
      <img src="https://placehold.co/400x250/ffffff/da2b15?text=ALOA+70+Years+Las+Vegas" alt="ALOA 70 Years Las Vegas">
      <h3>NOTICE: ALOA Does Not Sell Attendee Lists</h3>
      <p>If a vendor contacts you about purchasing an ALOA Convention attendee list, please ignore the message.</p>
    </div>

  </div>
</div>
```

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-color: #a82f28;
      --text-light: #ffffff;
      --card-bg: #ffffff;
      --text-dark: #333333;
      background-color: var(--bg-color);
      padding: 50px 0 40px 0;
      font-family: 'aktiv-grotesk', system-ui, sans-serif;
      overflow: hidden;
    }
    .comp-testimonials .header {
      display: flex;
      align-items: center;
      padding: 0 20px;
      margin-bottom: 40px;
    }
    .comp-testimonials h2 {
      color: var(--text-light);
      font-size: 28px;
      font-family: 'quatro-slab', serif;
      font-weight: 700;
      margin: 0;
      max-width: 60%;
      line-height: 1.2;
    }
    .comp-testimonials .line {
      flex-grow: 1;
      height: 2px;
      background-color: var(--text-light);
      margin-left: 20px;
    }
    .comp-testimonials .carousel {
      display: flex;
      gap: 20px;
      padding: 0 20px;
      /* Offset to show partial cards on mobile */
      transform: translateX(-12%);
    }
    .comp-testimonials .card {
      background-color: var(--card-bg);
      border-radius: 20px;
      padding: 30px 20px;
      min-width: 290px;
      max-width: 290px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      box-shadow: 0 10px 20px rgba(0,0,0,0.15);
    }
    .comp-testimonials .card img {
      width: 130px;
      height: 130px;
      border-radius: 50%;
      object-fit: cover;
      margin-bottom: 20px;
      background-color: #e0e0e0;
    }
    .comp-testimonials .card p {
      color: var(--text-dark);
      font-size: 15px;
      line-height: 1.6;
      margin: 0 0 20px 0;
      flex-grow: 1;
    }
    .comp-testimonials .card strong {
      color: var(--text-dark);
      font-size: 16px;
      font-weight: 700;
      line-height: 1.4;
    }
    .comp-testimonials .controls {
      display: flex;
      justify-content: center;
      gap: 50px;
      margin-top: 40px;
    }
    .comp-testimonials .controls svg {
      width: 35px;
      height: 35px;
      fill: none;
      stroke: var(--text-light);
      stroke-width: 3;
      stroke-linecap: round;
      stroke-linejoin: round;
      cursor: pointer;
    }
  </style>
  <div class="header">
    <h2>What Our Members Say</h2>
    <div class="line"></div>
  </div>
  
  <div class="carousel">
    <div class="card" style="opacity: 0.6;">
      <img src="https://placehold.co/150x150/cccccc/666666?text=Photo" alt="Member Photo">
      <p>"ALOA has been instrumental in growing my business..."</p>
      <strong>- John Doe</strong>
    </div>
    
    <div class="card">
      <img src="https://placehold.co/150x150/cccccc/666666?text=Photo" alt="Brandon Whigham">
      <p>“Joining ALOA will go down as a defining moment in the history of my business. I love it because the people are always kind and encouraging and with their help, I have found new pieces of myself I didn't even know were possible. Simply put, ALOA is now and will always be a part of my story because of the focus on the membership, and the education, but most of all, because of the people.”</p>
      <strong>– Brandon Whigham, CMAL<br>Anthony's Lock Service</strong>
    </div>
    
    <div class="card" style="opacity: 0.6;">
      <img src="https://placehold.co/150x150/cccccc/666666?text=Photo" alt="Member Photo">
      <p>"The networking opportunities are unmatched..."</p>
      <strong>- Jane Smith</strong>
    </div>
  </div>
  
  <div class="controls">
    <svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"></path></svg>
    <svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"></path></svg>
  </div>
</div>
```

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-color: #231f20;
      --text-light: #ffffff;
      --text-red: #da2b15;
      background-color: var(--bg-color);
      padding: 50px 20px 30px 20px;
      font-family: 'aktiv-grotesk', system-ui, sans-serif;
      text-align: center;
      color: var(--text-light);
    }
    .comp-footer img.logo {
      width: 130px;
      height: auto;
      margin-bottom: 25px;
    }
    .comp-footer h3 {
      color: var(--text-red);
      font-size: 18px;
      font-weight: 700;
      margin: 0 0 25px 0;
      line-height: 1.4;
    }
    .comp-footer p {
      font-size: 14px;
      margin: 0 0 12px 0;
      line-height: 1.6;
    }
    .comp-footer a {
      color: var(--text-light);
      text-decoration: none;
      font-size: 14px;
      display: block;
      margin-bottom: 12px;
    }
    .comp-footer .socials {
      display: flex;
      justify-content: center;
      gap: 15px;
      margin: 25px 0;
    }
    .comp-footer .socials svg {
      width: 24px;
      height: 24px;
      fill: var(--text-red);
    }
    .comp-footer h4 {
      color: var(--text-red);
      font-size: 16px;
      font-weight: 700;
      margin: 35px 0 20px 0;
      text-transform: uppercase;
    }
    .comp-footer .copyright {
      margin-top:

---

## Page: Nav.Png

### Desktop Navigation Bar
- **Category:** Navigation
- **Position:** header
- **Conversion Function:** navigation
- **Tags:** desktop-nav, dropdown-menus, main-menu
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-desktop-navigation">
  <style>
    .comp-desktop-navigation {
      /* Design Tokens */
      --nav-text-color: #a82f28; /* Primary brand red */
      --nav-icon-color: #211f54; /* Accent dark blue */
      --nav-bg-color: #ffffff;
      --nav-font-family: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      --nav-font-size: 18px;
      --nav-font-weight: 400;
      --nav-item-spacing: 36px;
      
      background-color: var(--nav-bg-color);
      padding: 24px 40px;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      box-sizing: border-box;
      font-family: var(--nav-font-family);
    }

    .comp-desktop-navigation .nav-list {
      display: flex;
      list-style: none;
      margin: 0;
      padding: 0;
      align-items: center;
      gap: var(--nav-item-spacing);
      flex-wrap: wrap;
      justify-content: center;
    }

    .comp-desktop-navigation .nav-item {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      position: relative;
      padding: 8px 0;
    }

    .comp-desktop-navigation .nav-link {
      color: var(--nav-text-color);
      text-decoration: none;
      font-size: var(--nav-font-size);
      font-weight: var(--nav-font-weight);
      white-space: nowrap;
      transition: opacity 0.2s ease;
    }

    .comp-desktop-navigation .nav-item:hover .nav-link {
      opacity: 0.7;
    }

    .comp-desktop-navigation .dropdown-icon {
      width: 14px;
      height: 8px;
      flex-shrink: 0;
      margin-top: 2px;
      transition: transform 0.3s ease;
    }
    
    .comp-desktop-navigation .nav-item:hover .dropdown-icon {
      transform: rotate(180deg);
    }

    /* Responsive adjustments for smaller desktop screens */
    @media (max-width: 1200px) {
      .comp-desktop-navigation .nav-list {
        gap: 24px;
      }
      .comp-desktop-navigation .nav-link {
        font-size: 16px;
      }
    }

    /* Hide on mobile/tablet where a hamburger menu would typically take over */
    @media (max-width: 991px) {
      .comp-desktop-navigation {
        display: none; 
      }
    }
  </style>
  
  <nav aria-label="Main Navigation">
    <ul class="nav-list">
      <li class="nav-item">
        <a href="#" class="nav-link">About [Company]</a>
        <svg class="dropdown-icon" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M1 1L7 7L13 1" stroke="var(--nav-icon-color)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </li>
      <li class="nav-item">
        <a href="#" class="nav-link">Membership</a>
        <svg class="dropdown-icon" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M1 1L7 7L13 1" stroke="var(--nav-icon-color)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </li>
      <li class="nav-item">
        <a href="#" class="nav-link">Education</a>
        <svg class="dropdown-icon" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M1 1L7 7L13 1" stroke="var(--nav-icon-color)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </li>
      <li class="nav-item">
        <a href="#" class="nav-link">Conventions</a>
        <svg class="dropdown-icon" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M1 1L7 7L13 1" stroke="var(--nav-icon-color)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </li>
      <li class="nav-item">
        <a href="#" class="nav-link">Divisions</a>
        <svg class="dropdown-icon" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M1 1L7 7L13 1" stroke="var(--nav-icon-color)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </li>
      <li class="nav-item">
        <a href="#" class="nav-link">Keynotes Magazine</a>
      </li>
      <li class="nav-item">
        <a href="#" class="nav-link">For Consumers</a>
      </li>
      <li class="nav-item">
        <a href="#" class="nav-link">[Company] Store</a>
      </li>
    </ul>
  </nav>
</div>
```

---

## Page: Other

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary: #da2b15;
      --text-dark: #242828;
      --bg-white: #ffffff;
      font-family: system-ui, -apple-system, sans-serif;
      width: 100%;
    }
    .comp-header .top-bar {
      background-color: var(--primary);
      color: white;
      padding: 10px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
    }
    .comp-header .top-bar-left {
      display: flex;
      align-items: center;
    }
    .comp-header .search-input {
      padding: 6px 12px;
      border-radius: 4px;
      border: none;
      width: 250px;
      font-size: 14px;
    }
    .comp-header .top-bar-right {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-header .top-bar-right a {
      color: white;
      text-decoration: none;
      font-weight: 500;
    }
    .comp-header .social-icons {
      display: flex;
      gap: 12px;
      align-items: center;
    }
    .comp-header .social-icons svg {
      width: 16px;
      height: 16px;
      fill: white;
    }
    .comp-header .main-nav {
      background-color: var(--bg-white);
      padding: 15px 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #eee;
    }
    .comp-header .logo {
      display: flex;
      align-items: center;
    }
    .comp-header .logo svg {
      height: 70px;
      width: auto;
    }
    .comp-header .nav-links {
      display: flex;
      gap: 25px;
      align-items: center;
    }
    .comp-header .nav-links a {
      color: var(--text-dark);
      text-decoration: none;
      font-weight: 500;
      font-size: 13px;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .comp-header .nav-links svg {
      width: 10px;
      height: 10px;
      fill: var(--text-dark);
    }
    .comp-header .hamburger {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 10px;
    }
    .comp-header .hamburger svg {
      width: 30px;
      height: 30px;
      fill: var(--text-dark);
    }
    @media (max-width: 991px) {
      .comp-header .top-bar {
        flex-direction: column;
        gap: 15px;
        padding: 15px;
      }
      .comp-header .search-input {
        width: 100%;
        max-width: 400px;
      }
      .comp-header .top-bar-right {
        flex-wrap: wrap;
        justify-content: center;
        gap: 15px;
      }
      .comp-header .main-nav {
        padding: 15px 20px;
      }
      .comp-header .nav-links {
        display: none;
      }
      .comp-header .hamburger {
        display: block;
      }
    }
  </style>
  
  <div class="top-bar">
    <div class="top-bar-left">
      <input type="text" class="search-input" placeholder="Search...">
    </div>
    <div class="top-bar-right">
      <a href="#">Member Login</a>
      <a href="#">Join Association</a>
      <a href="#">Donate to ASF</a>
      <div class="social-icons">
        <a href="#" aria-label="Facebook">
          <svg viewBox="0 0 320 512"><path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"/></svg>
        </a>
        <a href="#" aria-label="LinkedIn">
          <svg viewBox="0 0 448 512"><path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/></svg>
        </a>
      </div>
    </div>
  </div>
  
  <div class="main-nav">
    <div class="logo">
      <svg viewBox="0 0 100 100" width="100" height="100">
        <circle cx="50" cy="50" r="45" fill="white" stroke="#da2b15" stroke-width="5"/>
        <path d="M30 70 L70 30 M30 30 L70 70" stroke="#242828" stroke-width="8" stroke-linecap="round"/>
        <circle cx="50" cy="50" r="15" fill="#da2b15"/>
        <path d="M50 65 L50 85" stroke="#da2b15" stroke-width="6"/>
      </svg>
    </div>
    <div class="nav-links">
      <a href="#">About Association <svg viewBox="0 0 320 512"><path d="M143 352.3L7 216.3c-9.4-9.4-9.4-24.6 0-33.9l22.6-22.6c9.4-9.4 24.6-9.4 33.9 0l96.4 96.4 96.4-96.4c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9l-136 136c-9.2 9.4-24.4 9.4-33.8 0z"/></svg></a>
      <a href="#">Membership <svg viewBox="0 0 320 512"><path d="M143 352.3L7 216.3c-9.4-9.4-9.4-24.6 0-33.9l22.6-22.6c9.4-9.4 24.6-9.4 33.9 0l96.4 96.4 96.4-96.4c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9l-136 136c-9.2 9.4-24.4 9.4-33.8 0z"/></svg></a>
      <a href="#">Education <svg viewBox="0 0 320 512"><path d="M143 352.3L7 216.3c-9.4-9.4-9.4-24.6 0-33.9l22.6-22.6c9.4-9.4 24.6-9.4 33.9 0l96.4 96.4 96.4-96.4c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9l-136 136c-9.2 9.4-24.4 9.4-33.8 0z"/></svg></a>
      <a href="#">Conventions <svg viewBox="0 0 320 512"><path d="M143 352.3L7 216.3c-9.4-9.4-9.4-24.6 0-33.9l22.6-22.6c9.4-9.4 24.6-9.4 33.9 0l96.4 96.4 96.4-96.4c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9l-136 136c-9.2 9.4-24.4 9.4-33.8 0z"/></svg></a>
      <a href="#">Divisions <svg viewBox="0 0 320 512"><path d="M143 352.3L7 216.3c-9.4-9.4-9.4-24.6 0-33.9l22.6-22.6c9.4-9.4 24.6-9.4 33.9 0l96.4 96.4 96.4-96.4c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9l-136 136c-9.2 9.4-24.4 9.4-33.8 0z"/></svg></a>
      <a href="#">Keynotes Magazine</a>
      <a href="#">For Consumers</a>
      <a href="#">Association Store</a>
    </div>
    <button class="hamburger" aria-label="Menu">
      <svg viewBox="0 0 448 512"><path d="M16 132h416c8.8 0 16-7.2 16-16V76c0-8.8-7.2-16-16-16H16C7.2 60 0 67.2 0 76v40c0 8.8 7.2 16 16 16zm0 160h416c8.8 0 16-7.2 16-16v-40c0-8.8-7.2-16-16-16H16c-8.8 0-16 7.2-16 16v40c0 8.8 7.2 16 16 16zm0 160h416c8.8 0 16-7.2 16-16v-40c0-8.8-7.2-16-16-16H16c-8.8 0-16 7.2-16 16v40c0 8.8 7.2 16 16 16z"/></svg>
    </button>
  </div>
</div>
```

```html
<div class="comp-page-header">
  <style>
    .comp-page-header {
      --text-dark: #242828;
      --primary: #da2b15;
      max-width: 1200px;
      margin: 0 auto;
      padding: 50px 20px 30px;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .comp-page-header h1 {
      font-size: 42px;
      color: var(--text-dark);
      margin: 0 0 15px 0;
      font-weight: 700;
    }
    .comp-page-header hr {
      border: none;
      border-top: 2px solid var(--text-dark);
      margin: 0 0 25px 0;
      width: 100%;
    }
    .comp-page-header p {
      font-size: 20px;
      color: var(--text-dark);
      font-weight: 700;
      line-height: 1.5;
      max-width: 850px;
      margin-bottom: 35px;
    }
    .comp-page-header .actions {
      display: flex;
      gap: 15px;
    }
    .comp-page-header .btn {
      background-color: var(--primary);
      color: white;
      padding: 14px 28px;
      text-decoration: none;
      font-weight: 700;
      border-radius: 4px;
      font-size: 14px;
      text-transform: uppercase;
      display: inline-block;
    }
    @media (max-width: 768px) {
      .comp-page-header {
        padding: 30px 20px 20px;
      }
      .comp-page-header h1 {
        font-size: 32px;
      }
      .comp-page-header p {
        font-size: 18px;
      }
      .comp-page-header .actions {
        flex-direction: column;
        gap: 10px;
      }
      .comp-page-header .btn {
        text-align: center;
        width: 100%;
        box-sizing: border-box;
      }
    }
  </style>
  
  <h1>How to Join Association</h1>
  <hr>
  <p>Welcome to your first step in being a bigger part of the security industry! With thousands of members across the globe, Association can help you further your career through membership, education and camaraderie.</p>
  <div class="actions">
    <a href="#" class="btn">APPLY ONLINE</a>
    <a href="#" class="btn">WHY JOIN ASSOCIATION</a>
  </div>
</div>
```

```html
<div class="comp-join-steps">
  <style>
    .comp-join-steps {
      --bg-grey: #f4f4f4;
      --text-dark: #242828;
      --heading-red: #a82f28;
      --link-red: #a82f28;
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .comp-join-steps .step-block {
      display: flex;
      gap: 40px;
      margin-bottom: 40px;
      align-items: stretch;
    }
    .comp-join-steps .step-block.grey-bg {
      background-color: var(--bg-grey);
      border-radius: 10px;
      overflow: hidden;
    }
    .comp-join-steps .step-block.grey-bg .text-col {
      padding: 40px;
    }
    .comp-join-steps .text-col {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .comp-join-steps .img-col {
      flex: 1;
      display: flex;
    }
    .comp-join-steps .img-col img,
    .comp-join-steps .img-col svg {
      width: 100%;
      height: 100%;
      min-height: 300px;
      object-fit: cover;
      border-radius: 10px;
    }
    .comp-join-steps .step-block.grey-bg .img-col img,
    .comp-join-steps .step-block.grey-bg .img-col svg {
      border-radius: 0 10px 10px 0;
    }
    .comp-join-steps h2 {
      color: var(--heading-red);
      font-size: 28px;
      margin-top: 0;
      margin-bottom: 20px;
      font-weight: 700;
    }
    .comp-join-steps p, .comp-join-steps ul {
      color: var(--text-dark);
      font-size: 16px;
      line-height: 1.6;
      margin-bottom: 20px;
    }
    .comp-join-steps ul {
      padding-left: 20px;
    }
    .comp-join-steps li {
      margin-bottom: 10px;
    }
    .comp-join-steps a {
      color: var(--link-red);
      text-decoration: underline;
    }
    @media (max-width: 768px) {
      .comp-join-steps .step-block {
        flex-direction: column;
        gap: 20px;
      }
      .comp-join-steps .step-block.reverse {
        flex-direction: column-reverse;
      }
      .comp-join-steps .step-block.grey-bg .text-col {
        padding: 20px;
      }
      .comp-join-steps .step-block.grey-bg .img-col img,
      .comp-join-steps .step-block.grey-bg .img-col svg {
        border-radius: 0 0 10px 10px;
      }
    }
  </style>
  
  <div class="step-block grey-bg">
    <div class="text-col">
      <h2>Your First Steps</h2>
      <p>Your first step in joining Association is to fill out a membership application. You can do so <a href="#">online</a> or by downloading and submitting the appropriate <a href="#">hard-copy</a> applications.</p>
      <p>Once we receive your application, it will take one to three weeks to process. After your application has been verified, your name and location will be published in the next issue of Keynotes — the official magazine of Association — for review by Association members.</p>
      <p>Upon final clearance (90 days after acceptance, unless you are on a one-year probationary period) you will receive a welcome packet, including a permanent membership card and certificate. At that time, you may log into the <a href="#">members-only</a> section of Association.org and fill out the form to be listed on FindALocksmith.com. This is a good time to make sure the Association logo is evident on your shop window, service vehicles and business cards, as these customers are expecting to contact an Association member.</p>
    </div>
    <div class="img-col">
      <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" style="background-color: #ddd;">
        <rect width="100%" height="100%" fill="#e0e0e0"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#888" font-size="24">Image: Person on Stairs</text>
      </svg>
    </div>
  </div>
  
  <div class="step-block reverse">
    <div class="img-col">
      <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" style="background-color: #ddd;">
        <rect width="100%" height="100%" fill="#e0e0e0"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#888" font-size="24">Image: Installing Lock</text>
      </svg>
    </div>
    <div class="text-col">
      <h2>What You Need</h2>
      <p>To apply for Active Membership in Association, you will need the following:</p>
      <ul>
        <li>2+ years of experience in the locksmith/security industry</li>
        <li>A character reference from two people in the locksmith/security industry</li>
        <li>A character reference from a local locksmith association or locksmith supplier</li>
        <li>Proof of employment in the locksmith/security industry</li>
      </ul>
      <p>Current dues and application fees are listed on the <a href="#">online application</a> and the <a href="#">downloadable applications</a>. Please note that prospective members undergo a background check as part of the application process.</p>
    </div>
  </div>
</div>
```

```html
<div class="comp-membership-types">
  <style>
    .comp-membership-types {
      --text-dark: #242828;
      --heading-red: #a82f28;
      --primary: #da2b15;
      --link-red: #a82f28;
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 20px;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .comp-membership-types h2 {
      color: var(--heading-red);
      font-size: 28px;
      margin: 0 0 10px 0;
      font-weight: 700;
    }
    .comp-membership-types hr {
      border: none;
      border-top: 2px solid var(--text-dark);
      margin: 0 0 30px 0;
    }
    .comp-membership-types > p {
      font-size: 16px;
      color: var(--text-dark);
      line-height: 1.6;
      margin-bottom: 40px;
    }
    .comp-membership-types .type-item {
      margin-bottom: 35px;
    }
    .comp-membership-types h3 {
      font-size: 22px;
      color: var(--text-dark);
      margin: 0 0 15px 0;
      font-weight: 700;
    }
    .comp-membership-types .type-item p {
      font-size: 16px;
      color: var(--text-dark);
      line-height: 1.6;
      margin: 0;
    }
    .comp-membership-types a {
      color: var(--link-red);
      text-decoration: underline;
    }
    .comp-membership-types .bottom-actions {
      display: flex;
      gap: 20px;
      justify-content: center;
      margin-top: 60px;
    }
    .comp-membership-types .btn {
      background-color: var(--primary);
      color: white;
      padding: 14px 28px;
      text-decoration: none;
      font-weight: 700;
      border-radius: 4px;
      font-size: 14px;
      text-transform: uppercase;
      display: inline-block;
    }
    @media (max-width: 768px) {
      .comp-membership-types .bottom-actions {
        flex-direction: column;
        gap: 15px;
      }
      .comp-membership-types .btn {
        text-align: center;
        width: 100%;
        box-sizing: border-box;
      }
    }
  </style>
  
  <h2>Membership Types</h2>
  <hr>
  <p>Association has several membership types and add-on options to join one or more of our divisions. For questions about any of these membership types, please contact membership@association.org.</p>
  
  <div class="type-item">
    <h3>Active Membership</h3>
    <p>Active Membership is available to those who have been in the locksmith/security industry for two or more years and can provide two industry character references, proof of employment in the industry and have a membership sponsor or belong to a locksmith association.</p>
  </div>
  
  <div class="type-item">
    <h3>Probationary Membership</h3>
    <p>This membership type is for those who have not yet been in the industry for two years but can provide two industry character references and proof of employment in the industry. The probationary period is generally one year. The probationary period may be 1-3 years before becoming an active member, based on your background.</p>
  </div>
  
  <div class="type-item">
    <h3>Apprentice Membership</h3>
    <p>This category is for persons actively engaged in or recently graduated from an Association-recognized training program to learn the locksmith/access control industry. The applicant must provide a copy of the certificate of completion or proof of training if still engaged in training. There is no sponsorship required for Apprentice Membership. Applicants will go through a background check, and membership is good for 2 years. After that, membership must be converted to Active Membership or terminated.</p>
  </div>
  
  <div class="type-item">
    <h3>Allied Membership</h3>
    <p>This is for those who work in the locksmith/access control industry in related but non-locksmith roles and cannot qualify for any other class of membership.</p>
  </div>
  
  <div class="type-item">
    <h3>Associate Membership</h3>
    <p>Associate Members are companies actively engaged in the security industry by manufacturing or distributing products, or providing services such as insurance. Associate Members get discounts on booths at Association, SAFETECH and IAAL conventions, plus they get a listing in Keynotes each month, among other benefits. An application is available <a href="#">here.</a></p>
  </div>
  
  <div class="type-item">
    <h3>Company Membership</h3>
    <p>For locksmith companies with at least one member contact and several employees. Take advantage of the Company Membership option for discounted rates per person after paying a company fee. For assistance with this process, please contact membership@association.org.</p>
  </div>
  
  <div class="type-item">
    <h3>Division Memberships</h3>
    <p>Are you an Association member looking to add on membership in one of our divisions? You can join AIL or IAAL for just $60 or IAIL for just $70! You can also add a SAVTA membership for $275. Fill out <a href="#">this form</a> and email it to <a href="#">membership@association.org</a>. Feel free to reach out with any questions.</p>
  </div>
  
  <div class="bottom-actions">
    <a href="#" class="btn">APPLY ONLINE TODAY</a>
    <a href="#" class="btn">DOWNLOAD APPLICATIONS</a>
  </div>
</div>
```

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-dark: #231f20;
      --text-light: #ffffff;
      --text-red: #a82f28;
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 60px 20px 30px;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .comp-footer .footer-grid {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 2fr 1fr;
      gap: 40px;
      margin-bottom: 50px;
    }
    .comp-footer .col-logo {
      display: flex;
      justify-content: center;
      align-items: flex-start;
    }
    .comp-footer .col-logo svg {
      max-width: 180px;
      height: auto;
    }
    .comp-footer h4 {
      color: var(--text-red);
      font-size: 18px;
      margin: 0 0 20px 0;
      font-weight: 700;
    }
    .comp-footer p, .comp-footer a {
      color: var(--text-light);
      font-size: 14px;
      line-height: 1.8;
      text-decoration: none;
      margin: 0 0 8px 0;
      display: block;
    }
    .comp-footer .col-info p {
      margin-bottom: 4px;
    }
    .comp-footer .social-icons {
      display: flex;
      gap: 15px;
      margin-bottom: 20px;
    }
    .comp-footer .social-icons a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background-color: var(--text-red);
      margin: 0;
    }
    .comp-footer .social

---

## Page: Privacy

### Header Navigation
- **Category:** Header Navigation
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** mobile-responsive, sticky-bar, search-bar
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #da2b15;
      --bg-light: #ffffff;
      --text-dark: #333333;
      --text-light: #ffffff;
      --font-sans: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
    }

    .comp-header-nav * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    /* Top Bar */
    .comp-header-nav .top-bar {
      background-color: var(--primary);
      color: var(--text-light);
      padding: 10px 20px;
      font-size: 14px;
    }

    .comp-header-nav .top-bar-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }

    .comp-header-nav .search-form {
      flex: 1;
      max-width: 400px;
      min-width: 200px;
    }

    .comp-header-nav .search-input {
      width: 100%;
      padding: 8px 15px;
      border: none;
      border-radius: 20px;
      font-size: 14px;
      outline: none;
    }

    .comp-header-nav .top-links {
      display: flex;
      align-items: center;
      gap: 20px;
      flex-wrap: wrap;
    }

    .comp-header-nav .top-links a {
      color: var(--text-light);
      text-decoration: none;
      font-weight: 500;
    }

    .comp-header-nav .top-links a:hover {
      text-decoration: underline;
    }

    .comp-header-nav .social-icons {
      display: flex;
      gap: 10px;
      align-items: center;
    }

    .comp-header-nav .social-icons svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
      cursor: pointer;
    }

    /* Main Navigation */
    .comp-header-nav .main-nav {
      background-color: var(--bg-light);
      border-bottom: 1px solid #eee;
      padding: 15px 20px;
    }

    .comp-header-nav .main-nav-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .comp-header-nav .logo {
      display: flex;
      align-items: center;
    }

    .comp-header-nav .logo svg {
      height: 80px;
      width: auto;
    }

    .comp-header-nav .desktop-menu {
      display: flex;
      gap: 25px;
      align-items: center;
    }

    .comp-header-nav .desktop-menu a {
      color: var(--text-dark);
      text-decoration: none;
      font-size: 13.5px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 5px;
      text-transform: capitalize;
    }

    .comp-header-nav .desktop-menu a:hover {
      color: var(--primary);
    }

    .comp-header-nav .dropdown-icon {
      width: 10px;
      height: 10px;
      fill: currentColor;
    }

    .comp-header-nav .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 10px;
    }

    .comp-header-nav .mobile-menu-btn svg {
      width: 30px;
      height: 30px;
      fill: var(--text-dark);
    }

    /* Responsive Design */
    @media (max-width: 991px) {
      .comp-header-nav .desktop-menu {
        display: none;
      }

      .comp-header-nav .mobile-menu-btn {
        display: block;
      }

      .comp-header-nav .top-bar-container {
        flex-direction: column;
        align-items: center;
        text-align: center;
      }

      .comp-header-nav .search-form {
        width: 100%;
        max-width: 100%;
        margin-bottom: 10px;
      }

      .comp-header-nav .top-links {
        justify-content: center;
        gap: 15px;
      }
      
      .comp-header-nav .logo svg {
        height: 100px;
      }
    }
  </style>

  <header>
    <div class="top-bar">
      <div class="top-bar-container">
        <div class="search-form">
          <input type="text" class="search-input" placeholder="Search...">
        </div>
        <div class="top-links">
          <a href="#">Member Login</a>
          <a href="#">Join Association</a>
          <a href="#">Donate to Foundation</a>
          <div class="social-icons">
            <!-- Facebook Icon -->
            <svg viewBox="0 0 320 512"><path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"/></svg>
            <!-- LinkedIn Icon -->
            <svg viewBox="0 0 448 512"><path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/></svg>
          </div>
        </div>
      </div>
    </div>

    <div class="main-nav">
      <div class="main-nav-container">
        <a href="#" class="logo">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="95" fill="white" stroke="#da2b15" stroke-width="5"/>
            <circle cx="100" cy="100" r="85" fill="none" stroke="#242828" stroke-width="2"/>
            <path d="M100 30 C 60 30, 40 60, 40 100 C 40 140, 60 170, 100 170 C 140 170, 160 140, 160 100 C 160 60, 140 30, 100 30 Z" fill="#da2b15"/>
            <circle cx="100" cy="80" r="15" fill="white"/>
            <rect x="95" y="95" width="10" height="40" fill="white"/>
            <path d="M40 140 L 160 60 M 40 60 L 160 140" stroke="#242828" stroke-width="8" stroke-linecap="round"/>
            <circle cx="50" cy="150" r="10" fill="white" stroke="#242828" stroke-width="3"/>
            <circle cx="150" cy="150" r="10" fill="white" stroke="#242828" stroke-width="3"/>
            <text x="100" y="20" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#242828">SECURITY PROFESSIONALS</text>
            <text x="100" y="190" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#242828">ASSOCIATION, INC.</text>
          </svg>
        </a>

        <nav class="desktop-menu">
          <a href="#">About Us <svg class="dropdown-icon" viewBox="0 0 320 512"><path d="M143 352.3L7 216.3c-9.4-9.4-9.4-24.6 0-33.9l22.6-22.6c9.4-9.4 24.6-9.4 33.9 0l96.4 96.4 96.4-96.4c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9l-136 136c-9.2 9.4-24.4 9.4-33.8 0z"/></svg></a>
          <a href="#">Membership <svg class="dropdown-icon" viewBox="0 0 320 512"><path d="M143 352.3L7 216.3c-9.4-9.4-9.4-24.6 0-33.9l22.6-22.6c9.4-9.4 24.6-9.4 33.9 0l96.4 96.4 96.4-96.4c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9l-136 136c-9.2 9.4-24.4 9.4-33.8 0z"/></svg></a>
          <a href="#">Education <svg class="dropdown-icon" viewBox="0 0 320 512"><path d="M143 352.3L7 216.3c-9.4-9.4-9.4-24.6 0-33.9l22.6-22.6c9.4-9.4 24.6-9.4 33.9 0l96.4 96.4 96.4-96.4c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9l-136 136c-9.2 9.4-24.4 9.4-33.8 0z"/></svg></a>
          <a href="#">Conventions <svg class="dropdown-icon" viewBox="0 0 320 512"><path d="M143 352.3L7 216.3c-9.4-9.4-9.4-24.6 0-33.9l22.6-22.6c9.4-9.4 24.6-9.4 33.9 0l96.4 96.4 96.4-96.4c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9l-136 136c-9.2 9.4-24.4 9.4-33.8 0z"/></svg></a>
          <a href="#">Divisions <svg class="dropdown-icon" viewBox="0 0 320 512"><path d="M143 352.3L7 216.3c-9.4-9.4-9.4-24.6 0-33.9l22.6-22.6c9.4-9.4 24.6-9.4 33.9 0l96.4 96.4 96.4-96.4c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9l-136 136c-9.2 9.4-24.4 9.4-33.8 0z"/></svg></a>
          <a href="#">Keynotes Magazine</a>
          <a href="#">For Consumers</a>
          <a href="#">Store</a>
        </nav>

        <button class="mobile-menu-btn" aria-label="Toggle Menu">
          <svg viewBox="0 0 448 512"><path d="M16 132h416c8.8 0 16-7.2 16-16V76c0-8.8-7.2-16-16-16H16C7.2 60 0 67.2 0 76v40c0 8.8 7.2 16 16 16zm0 160h416c8.8 0 16-7.2 16-16v-40c0-8.8-7.2-16-16-16H16c-8.8 0-16 7.2-16 16v40c0 8.8 7.2 16 16 16zm0 160h416c8.8 0 16-7.2 16-16v-40c0-8.8-7.2-16-16-16H16c-8.8 0-16 7.2-16 16v40c0 8.8 7.2 16 16 16z"/></svg>
        </button>
      </div>
    </div>
  </header>
</div>
```

### Privacy Policy Content
- **Category:** Legal Content
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** text-heavy, legal, privacy
- **Reusability:** medium

```html
<div class="comp-privacy-content">
  <style>
    .comp-privacy-content {
      --text-dark: #242828;
      --text-red: #a82f28;
      --text-body: #333333;
      --font-sans: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      --font-heading: 'quatro-slab', Georgia, serif;
      
      font-family: var(--font-sans);
      color: var(--text-body);
      line-height: 1.6;
      padding: 60px 20px;
      background-color: #ffffff;
    }

    .comp-privacy-content .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-privacy-content h1 {
      font-size: 40px;
      font-weight: 700;
      color: var(--text-dark);
      margin-bottom: 40px;
      line-height: 1.2;
    }

    .comp-privacy-content h2 {
      font-family: var(--font-heading);
      font-size: 28px;
      font-weight: 700;
      color: var(--text-red);
      margin-top: 40px;
      margin-bottom: 20px;
      line-height: 1.3;
    }

    .comp-privacy-content p {
      font-size: 18px;
      margin-bottom: 25px;
    }

    @media (max-width: 768px) {
      .comp-privacy-content {
        padding: 40px 15px;
      }
      
      .comp-privacy-content h1 {
        font-size: 32px;
        margin-bottom: 30px;
      }

      .comp-privacy-content h2 {
        font-size: 24px;
        margin-top: 30px;
        margin-bottom: 15px;
      }

      .comp-privacy-content p {
        font-size: 16px;
        margin-bottom: 20px;
      }
    }
  </style>

  <main class="container">
    <h1>Association Privacy Policy</h1>

    <p>The Association is committed to protecting your privacy and ensuring that your personal information is handled in a safe and responsible way. This privacy policy outlines how we collect, use, disclose, and protect your personal information.</p>

    <h2>Information We Collect</h2>
    <p>We collect personal information such as your name, address, phone number, and email address when you register for our industry education, networking, or certification programs. We also collect information about your professional background, work experience, and business affiliations to help us provide you with relevant services.</p>

    <h2>Use of Information</h2>
    <p>We use your personal information to provide you with industry education, networking, and certification services. We may also use your information to communicate with you about these services and to inform you about upcoming events, training opportunities, and industry news.</p>

    <h2>Disclosure of Information</h2>
    <p>We do not sell or rent your personal information to third parties. We may share your information with our partners, affiliates, or service providers who are involved in delivering our services. These third parties are required to protect your personal information and use it only for the purposes for which it was disclosed.</p>

    <h2>Data Security</h2>
    <p>We take reasonable measures to protect your personal information from unauthorized access, use, or disclosure. We use secure servers and encryption technologies to safeguard your information, and we require our employees and contractors to adhere to strict confidentiality standards.</p>

    <h2>Your Choices</h2>
    <p>You can choose not to provide us with your personal information, but this may limit your ability to participate in our industry education, networking, and certification programs. You may also choose to opt-out of receiving marketing communications from us at any time.</p>

    <h2>Changes to this Policy</h2>
    <p>We may update this privacy policy from time to time to reflect changes in our services or applicable laws. We encourage you to review this policy periodically to stay informed about how we are protecting your personal information.</p>

    <h2>Contact Us</h2>
    <p>If you have any questions or concerns about our privacy policy, please contact us at membership@association.org.</p>
  </main>
</div>
```

### Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, credibility, local-seo
- **Tags:** dark-theme, multi-column, social-links
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-dark: #231f20;
      --text-light: #ffffff;
      --text-red: #a82f28;
      --text-muted: #aaaaaa;
      --font-sans: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-dark);
      color: var(--text-light);
      font-family: var(--font-sans);
      padding: 60px 20px 20px;
    }

    .comp-footer * {
      box-sizing: border-box;
    }

    .comp-footer .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-footer .footer-grid {
      display: grid;
      grid-template-columns: 1fr 2fr 1fr;
      gap: 40px;
      margin-bottom: 40px;
    }

    .comp-footer .logo-col {
      display: flex;
      justify-content: flex-start;
      align-items: flex-start;
    }

    .comp-footer .logo-col svg {
      width: 180px;
      height: auto;
    }

    .comp-footer h3 {
      color: var(--text-red);
      font-size: 16px;
      font-weight: 700;
      margin-bottom: 20px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .comp-footer p {
      font-size: 14px;
      line-height: 1.8;
      margin-bottom: 15px;
    }

    .comp-footer a {
      color: var(--text-light);
      text-decoration: none;
      transition: color 0.2s;
    }

    .comp-footer a:hover {
      color: var(--text-red);
    }

    .comp-footer .social-icons {
      display: flex;
      gap: 15px;
      margin: 20px 0;
    }

    .comp-footer .social-icons a {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      background-color: var(--text-red);
      border-radius: 50%;
      color: var(--bg-dark);
    }
    
    .comp-footer .social-icons a:hover {
      background-color: #ffffff;
    }

    .comp-footer .social-icons svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    .comp-footer .links-col nav {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .comp-footer .links-col a {
      font-size: 14px;
    }

    .comp-footer .footer-bottom {
      text-align: center;
      padding-top: 30px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      color: var(--text-muted);
      font-size: 14px;
      line-height: 1.6;
    }

    @media (max-width: 768px) {
      .comp-footer .footer-grid {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 40px;
      }

      .comp-footer .logo-col {
        justify-content: center;
      }

      .comp-footer .social-icons {
        justify-content: center;
      }
    }
  </style>

  <footer>
    <div class="container">
      <div class="footer-grid">
        
        <div class="logo-col">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="95" fill="white" stroke="#da2b15" stroke-width="5"/>
            <circle cx="100" cy="100" r="85" fill="none" stroke="#242828" stroke-width="2"/>
            <path d="M100 30 C 60 30, 40 60, 40 100 C 40 140, 60 170, 100 170 C 140 170, 160 140, 160 100 C 160 60, 140 30, 100 30 Z" fill="#da2b15"/>
            <circle cx="100" cy="80" r="15" fill="white"/>
            <rect x="95" y="95" width="10" height="40" fill="white"/>
            <path d="M40 140 L 160 60 M 40 60 L 160 140" stroke="#242828" stroke-width="8" stroke-linecap="round"/>
            <circle cx="50" cy="150" r="10" fill="white" stroke="#242828" stroke-width="3"/>
            <circle cx="150" cy="150" r="10" fill="white" stroke="#242828" stroke-width="3"/>
            <text x="100" y="20" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#242828">SECURITY PROFESSIONALS</text>
            <text x="100" y="190" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#242828">ASSOCIATION, INC.</text>
          </svg>
        </div>

        <div class="contact-col">
          <h3>Security Professionals Association, Inc.</h3>
          <p>
            Mailing Address:<br>
            1234 Main Street Blvd.<br>
            Suite 100<br>
            Cityville, ST 12345
          </p>
          
          <div class="social-icons">
            <a href="#" aria-label="Facebook">
              <svg viewBox="0 0 320 512"><path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"/></svg>
            </a>
            <a href="#" aria-label="LinkedIn">
              <svg viewBox="0 0 448 512"><path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/></svg>
            </a>
          </div>

          <p>
            (555) 123-4567<br>
            (800) 555-0199<br>
            membership@association.org<br>
            State License# X1234567<br>
            <a href="#">Privacy Policy</a>
          </p>
        </div>

        <div class="links-col">
          <h3>QUICK LINKS</h3>
          <nav>
            <a href="#">Member Login</a>
            <a href="#">Register for Classes/Events</a>
            <a href="#">Annual Convention</a>
          </nav>
        </div>

      </div>

      <div class="footer-bottom">
        <p>&copy; 2026 Security Professionals Association, Inc.<br>Powered by Digital Agency</p>
      </div>
    </div>
  </footer>
</div>
```

---

## Page: Tablet-Dark.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary: #da2b15;
      --bg-white: #ffffff;
      --text-dark: #333333;
      --text-light: #ffffff;
      font-family: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      width: 100%;
    }
    .comp-header .top-bar {
      background-color: var(--primary);
      color: var(--text-light);
      padding: 10px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
    }
    .comp-header .search-container {
      flex: 1;
    }
    .comp-header .search-container input {
      padding: 6px 12px;
      border-radius: 5px;
      border: none;
      width: 100%;
      max-width: 250px;
      font-size: 14px;
      color: #333;
    }
    .comp-header .top-links {
      display: flex;
      gap: 20px;
      align-items: center;
    }
    .comp-header .top-links a {
      color: var(--text-light);
      text-decoration: none;
      font-weight: 400;
    }
    .comp-header .social-icons {
      display: flex;
      gap: 15px;
      margin-left: 20px;
    }
    .comp-header .social-icons svg {
      width: 16px;
      height: 16px;
      fill: var(--text-light);
    }
    .comp-header .main-nav {
      background-color: var(--bg-white);
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 2px 5px rgba(0,0,0,0.05);
    }
    .comp-header .logo {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 80px;
      height: 80px;
      background-color: #f4f4f4;
      border-radius: 50%;
      border: 2px solid var(--primary);
      color: var(--primary);
      font-weight: bold;
      font-size: 12px;
      text-align: center;
      line-height: 1.2;
    }
    .comp-header .hamburger {
      display: flex;
      flex-direction: column;
      gap: 6px;
      cursor: pointer;
    }
    .comp-header .hamburger span {
      display: block;
      width: 35px;
      height: 3px;
      background-color: var(--text-dark);
      border-radius: 2px;
    }
    @media (max-width: 768px) {
      .comp-header .top-bar {
        flex-direction: column;
        gap: 15px;
        align-items: stretch;
      }
      .comp-header .search-container input {
        max-width: 100%;
      }
      .comp-header .top-links {
        justify-content: space-between;
        flex-wrap: wrap;
      }
      .comp-header .social-icons {
        margin-left: 0;
      }
    }
  </style>
  <div class="top-bar">
    <div class="search-container">
      <input type="text" placeholder="Search...">
    </div>
    <div class="top-links">
      <a href="#">Member Login</a>
      <a href="#">Join [Company Name]</a>
      <a href="#">Donate to [Organization]</a>
      <div class="social-icons">
        <svg viewBox="0 0 320 512"><path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"/></svg>
        <svg viewBox="0 0 448 512"><path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/></svg>
      </div>
    </div>
  </div>
  <div class="main-nav">
    <div class="logo">
      [Logo<br>Placeholder]
    </div>
    <div class="hamburger">
      <span></span>
      <span></span>
      <span></span>
    </div>
  </div>
</div>
```

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --primary: #da2b15;
      --text-dark: #242828;
      --bg-light: #e8e8e8;
      font-family: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-light);
      background-image: linear-gradient(rgba(255,255,255,0.6), rgba(255,255,255,0.6)), repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.02) 10px, rgba(0,0,0,0.02) 20px);
      padding: 60px 40px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 40px;
    }
    .comp-hero-section .content {
      flex: 1;
      max-width: 600px;
    }
    .comp-hero-section h1 {
      font-size: 42px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 20px 0;
      line-height: 1.1;
    }
    .comp-hero-section .divider {
      height: 3px;
      background-color: var(--text-dark);
      width: 100%;
      margin-bottom: 20px;
    }
    .comp-hero-section p {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 30px 0;
      line-height: 1.4;
    }
    .comp-hero-section .button-group {
      display: flex;
      flex-wrap: wrap;
      gap: 15px;
    }
    .comp-hero-section .btn {
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 20px;
      text-decoration: none;
      font-weight: 700;
      font-size: 14px;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      text-transform: uppercase;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    }
    .comp-hero-section .btn svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-hero-section .btn-half {
      flex: 1 1 calc(50% - 15px);
      min-width: 120px;
    }
    .comp-hero-section .btn-full {
      flex: 1 1 100%;
    }
    .comp-hero-section .btn-partial {
      flex: 0 1 auto;
      padding-left: 30px;
      padding-right: 30px;
    }
    .comp-hero-section .btn-tall {
      flex: 1 1 100%;
      padding: 15px 20px;
      text-align: center;
      flex-direction: column;
      gap: 5px;
    }
    .comp-hero-section .btn-tall span {
      display: block;
    }
    .comp-hero-section .image-wrapper {
      flex: 0 0 200px;
      display: flex;
      justify-content: center;
    }
    .comp-hero-section .image-wrapper img {
      width: 100%;
      max-width: 180px;
      height: auto;
      filter: drop-shadow(0 15px 20px rgba(0,0,0,0.4));
    }
    @media (max-width: 768px) {
      .comp-hero-section {
        flex-direction: column;
        padding: 40px 20px;
      }
      .comp-hero-section .image-wrapper {
        align-self: center;
        margin-top: 20px;
      }
    }
  </style>
  <div class="content">
    <h1>[Company Name] Security Professionals Association, Inc.</h1>
    <div class="divider"></div>
    <p>[Company Name] is dedicated to furthering the industry through education, leadership and promoting professionalism and ethics for security professionals worldwide.</p>
    <div class="button-group">
      <a href="#" class="btn btn-half">
        <svg viewBox="0 0 512 512"><path d="M256 0c-38.4 0-73.9 13.5-101.3 36.1L32 134.4V352c0 88.4 71.6 160 160 160h128c88.4 0 160-71.6 160-160V134.4l-122.7-98.3C329.9 13.5 294.4 0 256 0zm0 64c22.1 0 43.3 7.5 60.4 21.2l87.6 70.1v196.7c0 53-43 96-96 96H204c-53 0-96-43-96-96V155.3l87.6-70.1C212.7 71.5 233.9 64 256 64z"/></svg>
        ABOUT
      </a>
      <a href="#" class="btn btn-half">
        <svg viewBox="0 0 448 512"><path d="M400 224h-24v-72C376 68.2 307.8 0 224 0S72 68.2 72 152v72H48c-26.5 0-48 21.5-48 48v192c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V272c0-26.5-21.5-48-48-48zm-104 0H152v-72c0-39.7 32.3-72 72-72s72 32.3 72 72v72z"/></svg>
        JOIN
      </a>
      <a href="#" class="btn btn-full">
        <svg viewBox="0 0 512 512"><path d="M497.9 142.1l-46.1 46.1c-4.7 4.7-12.3 4.7-17 0l-111-111c-4.7-4.7-4.7-12.3 0-17l46.1-46.1c18.7-18.7 49.1-18.7 67.9 0l60.1 60.1c18.8 18.7 18.8 49.1 0 67.9zM284.2 99.8L21.6 362.4.4 483.9c-2.9 16.4 11.4 30.6 27.8 27.8l121.5-21.3 262.6-262.6c4.7-4.7 4.7-12.3 0-17l-111-111c-4.8-4.7-12.4-4.7-17.1 0zM124.1 339.9c-5.5-5.5-5.5-14.3 0-19.8l154-154c5.5-5.5 14.3-5.5 19.8 0s5.5 14.3 0 19.8l-154 154c-5.5 5.5-14.3 5.5-19.8 0zM88 424h48v36.3l-64.5 11.3-31.1-31.1L51.7 376H88v48z"/></svg>
        EVENT/CLASS REGISTRATION
      </a>
      <a href="#" class="btn btn-partial">
        <svg viewBox="0 0 512 512"><path d="M336 256c0 44.1-35.9 80-80 80s-80-35.9-80-80 35.9-80 80-80 80 35.9 80 80zm152.2-22.1l-104-104c-12.5-12.5-32.8-12.5-45.3 0l-26.6 26.6c-27.1-16.5-58.8-26.1-92.3-26.1-97.2 0-176 78.8-176 176s78.8 176 176 176 176-78.8 176-176c0-11.4-1.1-22.6-3.2-33.5l26.6-26.6c12.5-12.5 12.5-32.8 0-45.3l-31.2-31.2zM256 384c-70.7 0-128-57.3-128-128s57.3-128 128-128 128 57.3 128 128-57.3 128-128 128z"/></svg>
        MEMBER LOGIN
      </a>
      <a href="#" class="btn btn-tall">
        <div style="display:flex; align-items:center; justify-content:center; gap:10px;">
          <svg viewBox="0 0 448 512"><path d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm89.6 32h-16.7c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16h-16.7C60.2 288 0 348.2 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-74.2-60.2-134.4-134.4-134.4z"/></svg>
          <span>FOR CONSUMERS</span>
        </div>
        <span>INFO & FIND A QUALIFIED LOCKSMITH</span>
      </a>
    </div>
  </div>
  <div class="image-wrapper">
    <!-- Placeholder for the lock device image -->
    <div style="width: 150px; height: 250px; background: linear-gradient(to bottom, #e0e0e0, #999); border-radius: 10px 10px 5px 5px; border: 2px solid #ccc; position: relative; box-shadow: inset 0 0 10px rgba(0,0,0,0.1);">
      <div style="width: 40px; height: 40px; background: #fff; border-radius: 50%; position: absolute; top: 20px; left: 50%; transform: translateX(-50%); border: 2px solid #da2b15; display: flex; align-items: center; justify-content: center;"><div style="width: 15px; height: 15px; background: #da2b15; border-radius: 50%;"></div></div>
      <div style="width: 100px; height: 120px; background: #333; position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); border-radius: 5px;"></div>
    </div>
  </div>
</div>
```

```html
<div class="comp-partner-logos">
  <style>
    .comp-partner-logos {
      background-color: #ffffff;
      padding: 40px 20px;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 40px;
      border-bottom: 1px solid #eee;
    }
    .comp-partner-logos .logo-item {
      font-family: 'aktiv-grotesk', system-ui, sans-serif;
      font-weight: 700;
      font-size: 20px;
      color: #211f54;
      text-transform: uppercase;
      letter-spacing: 1px;
      display: flex;
      align-items: center;
      gap: 10px;
      opacity: 0.8;
    }
    .comp-partner-logos .logo-item.blue { color: #0045b7; }
    .comp-partner-logos .logo-item.red { color: #da2b15; }
    .comp-partner-logos .logo-item.black { color: #000000; }
    
    @media (max-width: 768px) {
      .comp-partner-logos {
        gap: 20px;
        padding: 30px 15px;
      }
      .comp-partner-logos .logo-item {
        font-size: 16px;
      }
    }
  </style>
  <div class="logo-item blue">[Partner 1]</div>
  <div class="logo-item blue" style="background:#211f54; color:white; padding:5px 10px;">[Partner 2]</div>
  <div class="logo-item red"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg> [Partner 3]</div>
  <div class="logo-item blue" style="font-style:italic; font-size: 28px; color:#f28e2b; -webkit-text-stroke: 1px #211f54;">[Partner 4]</div>
  <div class="logo-item black" style="font-size: 24px; border-bottom: 3px solid black; padding-bottom: 5px;">[Partner 5]</div>
  <div class="logo-item black" style="border: 2px solid black; padding: 5px 15px; border-radius: 20px;">[Partner 6]</div>
  <div class="logo-item black" style="letter-spacing: 3px;">[Partner 7]</div>
</div>
```

```html
<div class="comp-latest-news">
  <style>
    .comp-latest-news {
      --text-red: #a82f28;
      --bg-card: #f4f4f4;
      --text-dark: #242828;
      padding: 60px 40px;
      background-color: #ffffff;
      font-family: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
    }
    .comp-latest-news .section-header {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 40px;
    }
    .comp-latest-news h2 {
      color: var(--text-red);
      font-size: 28px;
      font-weight: 700;
      margin: 0;
      font-family: 'quatro-slab', serif;
    }
    .comp-latest-news .header-line {
      flex-grow: 1;
      height: 2px;
      background-color: var(--text-dark);
    }
    .comp-latest-news .grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 30px;
    }
    .comp-latest-news .card {
      background-color: var(--bg-card);
      padding: 30px 20px;
      text-align: center;
      box-shadow: rgba(0, 0, 0, 0.2) 0px 0px 0px 0px inset, rgba(0, 0, 0, 0.2) 0px 5px 5px 0px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-latest-news .card-img-placeholder {
      width: 80%;
      height: 150px;
      background-color: #e0e0e0;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #666;
      font-weight: bold;
      border: 2px dashed #ccc;
    }
    .comp-latest-news .card h3 {
      font-size: 22px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 15px 0;
      line-height: 1.2;
    }
    .comp-latest-news .card p {
      font-size: 16px;
      color: var(--text-dark);
      margin: 0 0 25px 0;
      line-height: 1.5;
      flex-grow: 1;
    }
    .comp-latest-news .card a {
      color: var(--text-red);
      font-weight: 700;
      text-decoration: none;
      font-size: 16px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    @media (max-width: 768px) {
      .comp-latest-news {
        padding: 40px 20px;
      }
      .comp-latest-news .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
  <div class="section-header">
    <h2>The Latest</h2>
    <div class="header-line"></div>
  </div>
  <div class="grid">
    <div class="card">
      <div class="card-img-placeholder">[Event Graphic]</div>
      <h3>[Company Name] 2026 Registration Is Open!</h3>
      <p>Join us June 21-27 in [City].</p>
      <a href="#">FIND OUT MORE</a>
    </div>
    <div class="card">
      <div class="card-img-placeholder" style="border-radius: 50%; width: 150px;">[Speaker Photo]</div>
      <h3>NEW! Keynote Speaker at [Company Name] 2026 in [City]</h3>
      <p>Keynote speaker [Speaker Name] will discuss the changing trends shaping our industry.</p>
      <a href="#">LEARN MORE</a>
    </div>
    <div class="card">
      <div class="card-img-placeholder" style="border-radius: 50%; width: 150px; border: 4px solid #da2b15;">[Logo Graphic]</div>
      <h3>[Company Name] Announces 2026 Board Election Results</h3>
      <p>Meet your [Company Name] Board members who have been elected for 2026-2028.</p>
      <a href="#">LEARN MORE</a>
    </div>
    <div class="card">
      <div class="card-img-placeholder">[Event Graphic]</div>
      <h3>NOTICE: [Company Name] Does Not Sell Attendee Lists</h3>
      <p>If a vendor contacts you about purchasing an [Company Name] Convention attendee list, please ignore the message.</p>
    </div>
  </div>
</div>
```

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-red: #a82f28;
      --text-light: #ffffff;
      --text-dark: #242828;
      background-color: var(--bg-red);
      padding: 60px 0;
      font-family: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      overflow: hidden;
    }
    .comp-testimonials .section-header {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 50px;
      padding: 0 40px;
    }
    .comp-testimonials h2 {
      color: var(--text-light);
      font-size: 28px;
      font-weight: 700;
      margin: 0;
      font-family: 'quatro-slab', serif;
    }
    .comp-testimonials .header-line {
      flex-grow: 1;
      height: 2px;
      background-color: var(--text-light);
    }
    .comp-testimonials .carousel-container {
      display: flex;
      justify-content: center;
      align-items: stretch;
      gap: 30px;
      padding: 0 20px;
      position: relative;
    }
    .comp-testimonials .card {
      background-color: #ffffff;
      border-radius: 10px;
      padding: 40px 30px;
      width: 50%;
      min-width: 320px;
      max-width: 450px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      box-shadow: 0 10px 20px rgba(0,0,0,0.15);
      flex-shrink: 0;
    }
    .comp-testimonials .card.partial {
      opacity: 0.9;
      transform: scale(0.95);
      margin-top: 10px;
      margin-bottom: 10px;
    }
    .comp-testimonials .profile-placeholder {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      background-color: #ccc;
      margin-bottom: 25px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-weight: bold;
    }
    .comp-testimonials .quote {
      font-size: 16px;
      color: var(--text-dark);
      line-height: 1.6;
      margin-bottom: 30px;
      flex-grow: 1;
    }
    .comp-testimonials .author {
      font-weight: 700;
      color: var(--text-dark);
      font-size: 16px;
      line-height: 1.4;
    }
    .comp-testimonials .controls {
      display: flex;
      justify-content: center;
      gap: 60px;
      margin-top: 40px;
    }
    .comp-testimonials .controls svg {
      width: 24px;
      height: 24px;
      fill: var(--text-light);
      cursor: pointer;
    }
    @media (max-width: 768px) {
      .comp-testimonials .section-header {
        padding: 0 20px;
      }
      .comp-testimonials .card {
        width: 80%;
      }
      .comp-testimonials .card.partial {
        display: none; /* Simplify for smaller screens if needed, or keep partials */
      }
    }
  </style>
  <div class="section-header">
    <h2>What Our Members Say</h2>
    <div class="header-line"></div>
  </div>
  <div class="carousel-container">
    <div class="card partial" style="margin-left: -20%;">
      <div class="profile-placeholder">Photo</div>
      <p class="quote">"...o stay up to date learning from the field. Webinars and tech addition to any who have support fact, love the fast from the team. It feel like family to to conventions supported and part of the been a member w-31-year-old, long as [Company Name] l stuff. Thanks,"</p>
      <div class="author">– [Member Name]<br>[Member Company]</div>
    </div>
    
    <div class="card">
      <div class="profile-placeholder" style="background-color: #7b9a9a;">Photo</div>
      <p class="quote">“Joining [Company Name] will go down as a defining moment in the history of my business. I love it because the people are always kind and encouraging and with their help, I have found new pieces of myself I didn’t even know were possible. Simply put, [Company Name] is now and will always be a part of my story because of the focus on the membership, and the education, but most of all, because of the people.”</p>
      <div class="author">– [Member Name], CMAL<br>[Member Company]</div>
    </div>

    <div class="card partial" style="margin-right: -20%;">
      <div class="profile-placeholder">Photo</div>
      <p class="quote">“[Company Name] enriched my We’ve witnessed fir tremendous oppor [Company Name] provides to it all, it’s the people t exceptional. This is with dedicated, dri remarkable individu recommend you ge It can be one of the decisions you’ll eve”</p>
      <div class="author">– [Member Name]<br>National Acct. M<br>[Member Company]<br>Marketing Direc</div>
    </div>
  </div>
  <div class="controls">
    <svg viewBox="0 0 320 512"><path d="M34.52 239.03L228.87 44.69c9.37-9.37 24.57-9.37 33.94 0l22.67 22.67c9.36 9.36 9.37 24.52.04 33.9L131.49 256l154.02 154.75c9.34 9.38 9.32 24.54-.04 33.9l-22.67 22.67c-9.37 9.37-24.57 9.37-33.94 0L34.52 272.97c-9.37-9.37-9.37-24.57 0-33.94z"/></svg>
    <svg viewBox="0 0 320 512"><path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 23

---

## Page: Tablet-Light.Png

### Utility Nav Bar
- **Category:** Utility Nav
- **Position:** Top
- **Conversion Function:** Navigation, direct-response (Login, Join, Donate)
- **Tags:** top-bar, utility-links, social-icons
- **Reusability:** High

```html
<div class="comp-utility-bar">
  <style>
    .comp-utility-bar {
      --primary: #da2b15;
      --text-light: #ffffff;
      --font-sans: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      
      background-color: var(--primary);
      color: var(--text-light);
      font-family: var(--font-sans);
      padding: 8px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
    }

    .comp-utility-bar .left-side {
      display: flex;
      align-items: center;
    }

    .comp-utility-bar .search-input {
      background-color: var(--text-light);
      border: none;
      border-radius: 4px;
      padding: 6px 12px;
      font-size: 13px;
      width: 150px;
      color: #333;
    }

    .comp-utility-bar .right-side {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .comp-utility-bar .nav-links {
      display: flex;
      gap: 15px;
    }

    .comp-utility-bar a {
      color: var(--text-light);
      text-decoration: none;
      font-weight: 500;
      transition: opacity 0.2s;
    }

    .comp-utility-bar a:hover {
      opacity: 0.8;
    }

    .comp-utility-bar .social-icons {
      display: flex;
      gap: 10px;
      align-items: center;
    }

    .comp-utility-bar .social-icons svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    @media (max-width: 768px) {
      .comp-utility-bar {
        flex-direction: column;
        gap: 10px;
        padding: 10px;
      }
      .comp-utility-bar .right-side {
        width: 100%;
        justify-content: space-between;
      }
    }
  </style>

  <div class="left-side">
    <input type="text" class="search-input" placeholder="Search..." aria-label="Search">
  </div>
  <div class="right-side">
    <div class="nav-links">
      <a href="#">Member Login</a>
      <a href="#">Join [Association Name]</a>
      <a href="#">Donate to [Foundation Name]</a>
    </div>
    <div class="social-icons">
      <a href="#" aria-label="Facebook">
        <svg viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/></svg>
      </a>
      <a href="#" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-1.85 0-2.67 1.02-3.13 1.73v-1.48h-2.9v8.31h2.9v-4.64c0-1.24.23-2.44 1.77-2.44 1.52 0 1.54 1.42 1.54 2.52v4.57h2.91M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.31H5.5v8.31h2.77z"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Main Header
- **Category:** Header
- **Position:** Top
- **Conversion Function:** Navigation, branding
- **Tags:** sticky-header, logo, mobile-menu
- **Reusability:** High

```html
<div class="comp-main-header">
  <style>
    .comp-main-header {
      --bg-color: #ffffff;
      --border-color: #e0e0e0;
      
      background-color: var(--bg-color);
      padding: 15px 30px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid var(--border-color);
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }

    .comp-main-header .logo-container img {
      height: 60px;
      width: auto;
      display: block;
    }

    .comp-main-header .menu-toggle {
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .comp-main-header .menu-toggle span {
      display: block;
      width: 35px;
      height: 3px;
      background-color: #211f54;
      border-radius: 2px;
      transition: all 0.3s ease;
    }

    @media (max-width: 768px) {
      .comp-main-header {
        padding: 10px 20px;
      }
      .comp-main-header .logo-container img {
        height: 50px;
      }
    }
  </style>

  <div class="logo-container">
    <a href="#">
      <img src="https://placehold.co/200x80/ffffff/da2b15?text=[Association+Logo]" alt="[Association Name] Logo">
    </a>
  </div>
  <button class="menu-toggle" aria-label="Toggle Menu">
    <span></span>
    <span></span>
    <span></span>
  </button>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** Above fold
- **Conversion Function:** Direct-response, education
- **Tags:** hero-banner, multiple-ctas, background-image
- **Reusability:** Medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --primary: #da2b15;
      --primary-hover: #a82f28;
      --text-dark: #242828;
      --text-light: #ffffff;
      --font-sans: 'aktiv-grotesk', system-ui, sans-serif;
      --font-serif: 'quatro-slab', Georgia, serif;
      
      position: relative;
      background-image: linear-gradient(rgba(255,255,255,0.8), rgba(255,255,255,0.8)), url('https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&w=1920&q=80');
      background-size: cover;
      background-position: center;
      padding: 60px 30px;
      font-family: var(--font-sans);
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      overflow: hidden;
    }

    .comp-hero-section .content-wrapper {
      max-width: 600px;
      position: relative;
      z-index: 2;
    }

    .comp-hero-section h1 {
      font-family: var(--font-sans);
      font-size: 42px;
      font-weight: 700;
      color: var(--text-dark);
      line-height: 1.1;
      margin: 0 0 20px 0;
    }

    .comp-hero-section .divider {
      height: 3px;
      width: 100%;
      background-color: var(--text-dark);
      margin-bottom: 20px;
    }

    .comp-hero-section p {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-dark);
      line-height: 1.4;
      margin: 0 0 30px 0;
      max-width: 90%;
    }

    .comp-hero-section .button-group {
      display: flex;
      flex-direction: column;
      gap: 12px;
      max-width: 400px;
    }

    .comp-hero-section .button-row {
      display: flex;
      gap: 12px;
    }

    .comp-hero-section .btn {
      background-color: var(--primary);
      color: var(--text-light);
      text-decoration: none;
      padding: 12px 20px;
      border-radius: 4px;
      font-weight: 700;
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: background-color 0.2s;
      text-align: center;
      border: none;
      cursor: pointer;
      text-transform: uppercase;
    }

    .comp-hero-section .btn:hover {
      background-color: var(--primary-hover);
    }

    .comp-hero-section .btn.flex-1 {
      flex: 1;
    }

    .comp-hero-section .btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
      flex-shrink: 0;
    }

    .comp-hero-section .btn-large {
      flex-direction: column;
      padding: 15px;
      gap: 5px;
    }

    .comp-hero-section .btn-large .icon-wrapper {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .comp-hero-section .badge-image {
      position: absolute;
      top: 40px;
      right: 40px;
      width: 120px;
      filter: drop-shadow(0 10px 15px rgba(0,0,0,0.3));
      z-index: 1;
    }

    @media (max-width: 768px) {
      .comp-hero-section {
        padding: 40px 20px;
        flex-direction: column;
      }
      .comp-hero-section h1 {
        font-size: 32px;
        max-width: 80%;
      }
      .comp-hero-section .badge-image {
        top: 20px;
        right: 20px;
        width: 100px;
      }
      .comp-hero-section .button-group {
        max-width: 100%;
      }
    }
  </style>

  <div class="content-wrapper">
    <h1>[Association Name] Security Professionals Association, Inc.</h1>
    <div class="divider"></div>
    <p>[Association Name] is dedicated to furthering the industry through education, leadership and promoting professionalism and ethics for security professionals worldwide.</p>
    
    <div class="button-group">
      <div class="button-row">
        <a href="#" class="btn flex-1">
          <svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></svg>
          ABOUT
        </a>
        <a href="#" class="btn flex-1">
          <svg viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>
          JOIN
        </a>
      </div>
      <a href="#" class="btn">
        <svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
        EVENT/CLASS REGISTRATION
      </a>
      <a href="#" class="btn">
        <svg viewBox="0 0 24 24"><path d="M12.65 10C11.83 7.67 9.61 6 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c2.61 0 4.83-1.67 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/></svg>
        MEMBER LOGIN
      </a>
      <a href="#" class="btn btn-large">
        <div class="icon-wrapper">
          <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
          <span>FOR CONSUMERS</span>
        </div>
        <span>INFO & FIND A QUALIFIED LOCKSMITH</span>
      </a>
    </div>
  </div>
  
  <img src="https://placehold.co/150x200/cccccc/666666?text=Badge" alt="[Association Name] Badge" class="badge-image">
</div>
```

### Partner Logos
- **Category:** Trust Badge Bar
- **Position:** Mid page
- **Conversion Function:** Trust-building, credibility
- **Tags:** logo-strip, partners, sponsors
- **Reusability:** High

```html
<div class="comp-partner-logos">
  <style>
    .comp-partner-logos {
      background-color: #ffffff;
      padding: 40px 20px;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 40px;
      border-bottom: 2px solid #242828;
    }

    .comp-partner-logos img {
      max-height: 40px;
      max-width: 150px;
      object-fit: contain;
      opacity: 0.9;
      transition: opacity 0.3s;
    }

    .comp-partner-logos img:hover {
      opacity: 1;
    }

    @media (max-width: 768px) {
      .comp-partner-logos {
        gap: 30px;
        padding: 30px 15px;
      }
      .comp-partner-logos img {
        max-height: 35px;
        max-width: 120px;
      }
    }
  </style>

  <img src="https://placehold.co/200x60/ffffff/0045b7?text=[Partner+1]" alt="Partner 1 Logo">
  <img src="https://placehold.co/200x60/ffffff/211f54?text=[Partner+2]" alt="Partner 2 Logo">
  <img src="https://placehold.co/200x60/ffffff/da2b15?text=[Partner+3]" alt="Partner 3 Logo">
  <img src="https://placehold.co/200x60/ffffff/f2a900?text=[Partner+4]" alt="Partner 4 Logo">
  <img src="https://placehold.co/200x60/ffffff/000000?text=[Partner+5]" alt="Partner 5 Logo">
  <img src="https://placehold.co/200x60/ffffff/333333?text=[Partner+6]" alt="Partner 6 Logo">
  <img src="https://placehold.co/200x60/ffffff/000000?text=[Partner+7]" alt="Partner 7 Logo">
</div>
```

### The Latest (News Grid)
- **Category:** Content Grid
- **Position:** Mid page
- **Conversion Function:** Education, engagement
- **Tags:** news-cards, grid-layout, latest-updates
- **Reusability:** High

```html
<div class="comp-latest-news">
  <style>
    .comp-latest-news {
      --primary-dark: #a82f28;
      --text-dark: #242828;
      --bg-card: #f4f4f4;
      --font-sans: 'aktiv-grotesk', system-ui, sans-serif;
      
      padding: 50px 30px;
      background-color: #ffffff;
      font-family: var(--font-sans);
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-latest-news .section-header {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 40px;
    }

    .comp-latest-news .section-header h2 {
      color: var(--primary-dark);
      font-size: 28px;
      font-weight: 700;
      margin: 0;
      white-space: nowrap;
    }

    .comp-latest-news .section-header .line {
      flex-grow: 1;
      height: 2px;
      background-color: var(--text-dark);
    }

    .comp-latest-news .grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 30px;
    }

    .comp-latest-news .card {
      background-color: var(--bg-card);
      border-radius: 4px;
      padding: 30px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      box-shadow: 0 4px 6px rgba(0,0,0,0.05);
      transition: transform 0.3s ease;
    }

    .comp-latest-news .card:hover {
      transform: translateY(-5px);
    }

    .comp-latest-news .card-image {
      width: 100%;
      max-width: 250px;
      height: auto;
      margin-bottom: 20px;
      object-fit: contain;
    }

    .comp-latest-news .card h3 {
      font-size: 22px;
      color: var(--text-dark);
      margin: 0 0 15px 0;
      line-height: 1.3;
    }

    .comp-latest-news .card p {
      font-size: 16px;
      color: #555;
      margin: 0 0 25px 0;
      line-height: 1.5;
      flex-grow: 1;
    }

    .comp-latest-news .card a {
      color: var(--primary-dark);
      text-decoration: none;
      font-weight: 700;
      font-size: 16px;
      text-transform: uppercase;
      margin-top: auto;
      transition: color 0.2s;
    }

    .comp-latest-news .card a:hover {
      color: #da2b15;
    }

    @media (max-width: 768px) {
      .comp-latest-news {
        padding: 40px 20px;
      }
      .comp-latest-news .grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }
    }
  </style>

  <div class="section-header">
    <h2>The Latest</h2>
    <div class="line"></div>
  </div>

  <div class="grid">
    <!-- Card 1 -->
    <div class="card">
      <img src="https://placehold.co/400x300/f4f4f4/da2b15?text=Event+Graphic" alt="Event Graphic" class="card-image">
      <h3>[Association Name] 2026 Registration Is Open!</h3>
      <p>Join us June 21-27 in [City].</p>
      <a href="#">FIND OUT MORE</a>
    </div>

    <!-- Card 2 -->
    <div class="card">
      <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80" alt="Keynote Speaker" class="card-image" style="border-radius: 50%; width: 200px; height: 200px; object-fit: cover;">
      <h3>NEW! Keynote Speaker at [Association Name] 2026 in [City]</h3>
      <p>Keynote speaker [Speaker Name] will discuss the changing trends shaping our industry.</p>
      <a href="#">LEARN MORE</a>
    </div>

    <!-- Card 3 -->
    <div class="card">
      <img src="https://placehold.co/300x300/f4f4f4/242828?text=Association+Seal" alt="Association Seal" class="card-image">
      <h3>[Association Name] Announces 2026 Board Election Results</h3>
      <p>Meet your [Association Name] Board members who have been elected for 2026-2028.</p>
      <a href="#">LEARN MORE</a>
    </div>

    <!-- Card 4 -->
    <div class="card">
      <img src="https://placehold.co/400x300/f4f4f4/da2b15?text=Notice+Graphic" alt="Notice Graphic" class="card-image">
      <h3>NOTICE: [Association Name] Does Not Sell Attendee Lists</h3>
      <p>If a vendor contacts you about purchasing an [Association Name] Convention attendee list, please ignore the message.</p>
      <a href="#">LEARN MORE</a>
    </div>
  </div>
</div>
```

### Testimonials Carousel
- **Category:** Review Carousel
- **Position:** Lower mid page
- **Conversion Function:** Social-proof, trust-building
- **Tags:** testimonials, member-quotes, carousel
- **Reusability:** High

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-color: #a82f28;
      --text-light: #ffffff;
      --text-dark: #242828;
      --font-sans: 'aktiv-grotesk', system-ui, sans-serif;
      
      background-color: var(--bg-color);
      padding: 60px 0 80px 0;
      font-family: var(--font-sans);
      overflow: hidden;
      position: relative;
    }

    .comp-testimonials .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 30px;
    }

    .comp-testimonials .section-header {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 60px;
    }

    .comp-testimonials .section-header h2 {
      color: var(--text-light);
      font-size: 28px;
      font-weight: 700;
      margin: 0;
      white-space: nowrap;
    }

    .comp-testimonials .section-header .line {
      flex-grow: 1;
      height: 2px;
      background-color: var(--text-light);
    }

    .comp-testimonials .carousel-track {
      display: flex;
      justify-content: center;
      gap: 30px;
      align-items: stretch;
    }

    .comp-testimonials .card {
      background-color: #ffffff;
      border-radius: 8px;
      padding: 50px 30px 30px 30px;
      width: 350px;
      flex-shrink: 0;
      position: relative;
      display: flex;
      flex-direction: column;
      box-shadow: 0 10px 20px rgba(0,0,0,0.15);
    }

    .comp-testimonials .card.partial {
      opacity: 0.7;
      transform: scale(0.95);
    }

    .comp-testimonials .avatar {
      position: absolute;
      top: -40px;
      left: 50%;
      transform: translateX(-50%);
      width: 80px;
      height: 80px;
      border-radius: 50%;
      border: 4px solid #ffffff;
      object-fit: cover;
      background-color: #eee;
    }

    .comp-testimonials .quote {
      font-size: 16px;
      color: #555;
      line-height: 1.6;
      margin-bottom: 30px;
      flex-grow: 1;
    }

    .comp-testimonials .author {
      font-weight: 700;
      color: var(--text-dark);
      font-size: 16px;
      line-height: 1.4;
    }

    .comp-testimonials .carousel-controls {
      display: flex;
      justify-content: center;
      gap: 40px;
      margin-top: 40px;
    }

    .comp-testimonials .control-btn {
      background: none;
      border: none;
      color: var(--text-light);
      cursor: pointer;
      padding: 10px;
      transition: transform 0.2s;
    }

    .comp-testimonials .control-btn:hover {
      transform: scale(1.2);
    }

    .comp-testimonials .control-btn svg {
      width: 30px;
      height: 30px;
      fill: currentColor;
    }

    @media (max-width: 768px) {
      .comp-testimonials .carousel-track {
        justify-content: flex-start;
        overflow-x: auto;
        padding-bottom: 20px;
        scroll-snap-type: x mandatory;
      }
      .comp-testimonials .card {
        scroll-snap-align: center;
        width: 80vw;
        max-width: 350px;
      }
      .comp-testimonials .card.partial {
        opacity: 1;
        transform: none;
      }
    }
  </style>

  <div class="container">
    <div class="section-header">
      <h2>What Our Members Say</h2>
      <div class="line"></div>
    </div>
  </div>

  <div class="carousel-track">
    <!-- Left Partial Card -->
    <div class="card partial">
      <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80" alt="Member" class="avatar">
      <div class="quote">
        "I stay up to date learning from the field. The webinars and tech addition to any who have support fact, love the fast from the team. It feel like family to go conventions supported and part of the been a member now-31-year-old, long as [Association Name] all stuff. Thanks,"
      </div>
      <div class="author">
        – [Member Name],<br>
        [Company Name], [City], [State]
      </div>
    </div>

    <!-- Center Active Card -->
    <div class="card">
      <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80" alt="Member" class="avatar">
      <div class="quote">
        "Joining [Association Name] will go down as a defining moment in the history of my business. I love it because the people are always kind and encouraging and with their help, I have found new pieces of myself I didn't even know were possible. Simply put, [Association Name] is now and will always be a part of my story because of the focus on the membership, and the education, but most of all, because of the people."
      </div>
      <div class="author">
        – [Member Name, Title]<br>
        [Company Name]
      </div>
    </div>

    <!-- Right Partial Card -->
    <div class="card partial">
      <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80" alt="Member" class="avatar">
      <div class="quote">
        "[Association Name] enriched my We've witnessed tremendous oppor [Association Name] provides to it all, it's the people t exceptional. This is with dedicated, dri remarkable individu recommend you ge It can be one of the decisions you'll eve"
      </div>
      <div class="author">
        – [Member Name]<br>
        National Acct. M<br>
        [Company Name]<br>
        Marketing Direc
      </div>
    </div>
  </div>

  <div class="carousel-controls">
    <button class="control-btn" aria-label="Previous">
      <svg viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
    </button>
    <button class="control-btn" aria-label="Next">
      <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
    </button>
  </div>
</div>
```

### Footer
- **Category:** Footer
- **Position:** Bottom
- **Conversion Function:** Navigation, contact info, legal
- **Tags:** dark-footer, multi-column, quick-links
- **Reusability:** High

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-color: #231f20;
      --text-color: #ffffff;
      --text-muted: #cccccc;
      --primary: #da2b15;
      --font-sans: 'aktiv-grotesk', system-ui, sans-serif;
      
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-sans);
      padding: 60px 30px 30px 30px;
    }

    .comp-footer .logo-container {
      text-align: center;
      margin-bottom: 50px;
    }

    .comp-footer .logo-container img {
      width: 150px;
      height: auto;
    }

    .comp-footer .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 40px;
      max-width: 1200px;
      margin: 0 auto;
      margin-bottom: 50px;
    }

    .comp-footer h4 {
      color: var(--primary);
      font-size: 18px;
      font-weight: 700;
      margin: 0 0 20px 0;
      text-transform: uppercase;
    }

    .comp-footer p, .comp-footer a {
      color: var(--text-color);
      font-size: 15px;
      line-height: 1.8;
      margin: 0 0 10px 0;
      text-decoration: none;
    }

    .comp-footer a:hover {
      color: var(--primary);
    }

    .comp-footer .social-icons {
      display: flex;
      gap: 15px;
      margin-bottom: 20px;
    }

    .comp-footer .social-icons a {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      background-color: var(--primary);
      border-radius: 50%;
      color: #ffffff;
      transition: background-color 0.2s;
    }

    .comp-footer .social-icons a:hover {
      background-color: #a82f28;
    }

    .comp-footer .social-icons svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    .comp-footer .quick-links {
      display: flex;
      flex-direction: column;
    }

    .comp-footer .copyright {
      text-align: center;
      color: var(--text-muted);
      font-size: 14px;
      border-top: 1px solid rgba(255,255,255,0.1);
      padding-top: 30px;
    }

    @media (max-width: 768px) {
      .comp-footer .grid {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 30px;
      }
      .comp-footer .social-icons {
        justify-content: center;
      }
    }
  </style>

  <div class="logo-container">
    <img src="https://placehold.co/300x300/231f20/ffffff?text=[Association+Seal]" alt="[Association Name] Seal">
  </div>

  <div class="grid">
    <div class="col">
      <h4>[Association Name] Security Professionals Association, Inc.</h4>
      <p>Mailing Address:</p>
      <p>1408 N. Riverfront Blvd.<br>
      Suite 303<br>
      [City, State Zip]</p>
    </div>

    <div class="col">
      <div class="social-icons">
        <a href="#" aria-label="Facebook">
          <svg viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/></svg>
        </a>
        <a href="#" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-1.85 0-2.67 1.02-3.13 1.73v-1.48h-2.9v8.31h2.9v-4.64c0-1.24.23-2.44 1.77-2.44 1.52 0 1.54 1.42 1.54 2.52v4.57h2.91M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.31H5.5v8.31h2.77z"/></svg>
        </a>
      </div>
      <p>(214) 819-9733<br>
      (800) 532-2562</p>
      <p><a href="mailto:membership@example.org">membership@example.org</a></p>
      <p>[State] PSB<br>
      Lic# [License Number]</p>
      <p><a href="#">Privacy Policy</a></p>
    </div>

    <div class="col quick-links">
      <h4>QUICK LINKS</h4>
      <a href="#">Member Login</a>
      <a href="#">Register for Classes/Events</a>
      <a href="#">[Association Name] Convention</a>
    </div>
  </div>

  <div class="copyright">
    © 2026 [Association Name] Security Professionals Association, Inc.<br>
    Powered by [Agency Name]
  </div>
</div>
```

---

## Page: Wide-Dark.Png

### [Header Navigation]
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** sticky-bar, search, member-login, dropdown-nav
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #da2b15;
      --dark-red: #a82f28;
      --white: #ffffff;
      --text-dark: #333333;
      --bg-light: #f4f4f4;
      font-family: system-ui, -apple-system, sans-serif;
      position: relative;
      z-index: 100;
    }
    .comp-header-nav * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .header-top {
      background-color: var(--primary);
      color: var(--white);
      padding: 10px 0;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      height: 50px;
    }
    .header-container {
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
      position: relative;
    }
    .top-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      padding-left: 220px; /* Space for logo */
      padding-right: 20px;
    }
    .search-bar {
      display: flex;
      align-items: center;
      background: var(--white);
      border-radius: 5px;
      padding: 4px 12px;
      width: 300px;
    }
    .search-bar input {
      border: none;
      outline: none;
      width: 100%;
      font-size: 14px;
      color: var(--text-dark);
    }
    .top-links {
      display: flex;
      align-items: center;
      gap: 20px;
      font-size: 14px;
      font-weight: 500;
    }
    .top-links a {
      color: var(--white);
      text-decoration: none;
    }
    .top-links a:hover {
      text-decoration: underline;
    }
    .social-icons {
      display: flex;
      gap: 10px;
      align-items: center;
    }
    .social-icons svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }
    .header-bottom {
      background-color: var(--white);
      border-bottom: 1px solid #eee;
      height: 60px;
      display: flex;
      align-items: center;
    }
    .bottom-content {
      display: flex;
      justify-content: center;
      width: 100%;
      padding-left: 220px; /* Space for logo */
    }
    .main-nav {
      display: flex;
      gap: 30px;
      list-style: none;
    }
    .main-nav li {
      display: flex;
      align-items: center;
      gap: 5px;
      cursor: pointer;
    }
    .main-nav a {
      color: var(--dark-red);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
    }
    .main-nav svg {
      width: 10px;
      height: 10px;
      fill: var(--dark-red);
    }
    .logo-container {
      position: absolute;
      top: 0;
      left: 20px;
      width: 160px;
      height: 160px;
      background: var(--white);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 10px rgba(0,0,0,0.1);
      z-index: 10;
      padding: 10px;
    }
    .logo-container img {
      width: 100%;
      height: auto;
      border-radius: 50%;
    }
    @media (max-width: 991px) {
      .top-content, .bottom-content {
        padding-left: 120px;
      }
      .logo-container {
        width: 100px;
        height: 100px;
      }
      .search-bar {
        width: 200px;
      }
      .main-nav {
        gap: 15px;
      }
    }
    @media (max-width: 768px) {
      .header-top {
        flex-direction: column;
        height: auto;
        padding: 10px;
      }
      .top-content {
        padding-left: 0;
        flex-direction: column;
        gap: 10px;
      }
      .logo-container {
        position: relative;
        left: 0;
        margin: 0 auto 10px;
        width: 80px;
        height: 80px;
      }
      .bottom-content {
        padding-left: 0;
        overflow-x: auto;
      }
      .main-nav {
        padding: 0 15px;
      }
    }
  </style>
  
  <div class="header-container">
    <div class="logo-container">
      <img src="https://placehold.co/150x150/da2b15/ffffff?text=LOGO" alt="Association Logo">
    </div>
  </div>

  <div class="header-top">
    <div class="header-container">
      <div class="top-content">
        <div class="search-bar">
          <input type="text" placeholder="Search...">
        </div>
        <div class="top-links">
          <a href="#">Member Login</a>
          <a href="#">Join [Association]</a>
          <a href="#">Donate to ASF</a>
          <div class="social-icons">
            <a href="#" aria-label="Facebook">
              <svg viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/></svg>
            </a>
            <a href="#" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.16-3.51c-1.56 0-2.26.86-2.65 1.46v-1.25h-2.94v8.6h2.94v-4.8c0-1.28.24-2.52 1.83-2.52 1.57 0 1.59 1.47 1.59 2.6v4.72h2.89M7.05 18.5h-2.9V9.9h2.9v8.6M5.6 8.48a1.68 1.68 0 1 1 0-3.36 1.68 1.68 0 0 1 0 3.36z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="header-bottom">
    <div class="header-container">
      <div class="bottom-content">
        <ul class="main-nav">
          <li><a href="#">About [Association]</a> <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></li>
          <li><a href="#">Membership</a> <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></li>
          <li><a href="#">Education</a> <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></li>
          <li><a href="#">Conventions</a> <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></li>
          <li><a href="#">Divisions</a> <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></li>
          <li><a href="#">Keynotes Magazine</a></li>
          <li><a href="#">For Consumers</a></li>
          <li><a href="#">[Association] Store</a></li>
        </ul>
      </div>
    </div>
  </div>
</div>
```

### [Hero Section]
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** direct-response, education
- **Tags:** action-buttons, hero-banner
- **Reusability:** medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --primary: #da2b15;
      --text-dark: #242828;
      --white: #ffffff;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: #dcd7d0; /* Fallback for wood texture */
      background-image: linear-gradient(rgba(255,255,255,0.3), rgba(255,255,255,0.3)), url('https://placehold.co/1920x600/dcd7d0/dcd7d0?text=Wood+Texture');
      background-size: cover;
      background-position: center;
      padding: 80px 20px;
      position: relative;
    }
    .hero-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 40px;
    }
    .hero-content {
      flex: 1;
      max-width: 700px;
    }
    .hero-title {
      font-size: 32px;
      font-weight: 700;
      color: var(--text-dark);
      margin-bottom: 20px;
      line-height: 1.2;
    }
    .hero-desc {
      font-size: 19.2px;
      font-weight: 700;
      color: var(--text-dark);
      margin-bottom: 30px;
      line-height: 1.4;
    }
    .button-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
      margin-bottom: 15px;
    }
    .btn {
      background-color: var(--primary);
      color: var(--white);
      border: none;
      border-radius: 5px;
      padding: 12px 20px;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      cursor: pointer;
      text-decoration: none;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      transition: background-color 0.2s;
    }
    .btn:hover {
      background-color: #b82210;
    }
    .btn-full {
      grid-column: 1 / -1;
      padding: 15px 20px;
      display: flex;
      flex-direction: column;
      text-align: center;
      gap: 5px;
    }
    .btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .hero-image {
      flex: 0 0 300px;
      display: flex;
      justify-content: center;
    }
    .hero-image img {
      max-width: 100%;
      height: auto;
      filter: drop-shadow(0 10px 15px rgba(0,0,0,0.2));
    }
    @media (max-width: 991px) {
      .hero-container {
        flex-direction: column;
        text-align: center;
      }
      .hero-title {
        font-size: 28px;
      }
    }
    @media (max-width: 576px) {
      .button-grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="hero-container">
    <div class="hero-content">
      <h1 class="hero-title">[Association] Security Professionals Association, Inc.</h1>
      <p class="hero-desc">[Association] is dedicated to furthering the industry through education, leadership and promoting professionalism and ethics for security professionals worldwide.</p>
      
      <div class="button-grid">
        <a href="#" class="btn">
          <svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></svg>
          ABOUT
        </a>
        <a href="#" class="btn">
          <svg viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/></svg>
          JOIN
        </a>
        <a href="#" class="btn">
          <svg viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/></svg>
          EVENT/CLASS REGISTRATION
        </a>
        <a href="#" class="btn">
          <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
          MEMBER LOGIN
        </a>
        <a href="#" class="btn btn-full">
          <div style="display: flex; align-items: center; gap: 10px;">
            <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
            <span>FOR CONSUMERS<br>INFO & FIND A QUALIFIED LOCKSMITH</span>
          </div>
        </a>
      </div>
    </div>
    <div class="hero-image">
      <img src="https://placehold.co/300x400/cccccc/ffffff?text=Device+Image" alt="Security Device">
    </div>
  </div>
</div>
```

### [Partner Logos]
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** credibility, social-proof
- **Tags:** logo-grid, partners
- **Reusability:** high

```html
<div class="comp-partner-logos">
  <style>
    .comp-partner-logos {
      background-color: #ffffff;
      padding: 40px 20px;
      border-bottom: 1px solid #eee;
    }
    .logos-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 40px 60px;
    }
    .logo-item {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 60px;
    }
    .logo-item img {
      max-height: 100%;
      max-width: 200px;
      object-fit: contain;
      filter: grayscale(100%) opacity(0.7);
      transition: filter 0.3s;
    }
    .logo-item img:hover {
      filter: grayscale(0%) opacity(1);
    }
  </style>

  <div class="logos-container">
    <div class="logo-item"><img src="https://placehold.co/200x60/ffffff/333333?text=Partner+1" alt="Partner Logo 1"></div>
    <div class="logo-item"><img src="https://placehold.co/200x60/ffffff/333333?text=Partner+2" alt="Partner Logo 2"></div>
    <div class="logo-item"><img src="https://placehold.co/200x60/ffffff/333333?text=Partner+3" alt="Partner Logo 3"></div>
    <div class="logo-item"><img src="https://placehold.co/200x60/ffffff/333333?text=Partner+4" alt="Partner Logo 4"></div>
    <div class="logo-item"><img src="https://placehold.co/200x60/ffffff/333333?text=Partner+5" alt="Partner Logo 5"></div>
    <div class="logo-item"><img src="https://placehold.co/200x60/ffffff/333333?text=Partner+6" alt="Partner Logo 6"></div>
  </div>
</div>
```

### [The Latest News]
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, direct-response
- **Tags:** news-cards, events
- **Reusability:** medium

```html
<div class="comp-the-latest">
  <style>
    .comp-the-latest {
      --dark-red: #a82f28;
      --text-dark: #242828;
      --bg-light: #f4f4f4;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: #ffffff;
      padding: 60px 20px;
    }
    .latest-container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .section-header {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 40px;
    }
    .section-title {
      font-size: 28px;
      font-weight: 700;
      color: var(--dark-red);
      margin: 0;
      white-space: nowrap;
    }
    .header-line {
      flex-grow: 1;
      height: 2px;
      background-color: var(--text-dark);
    }
    .news-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 30px;
    }
    .news-card {
      background-color: var(--bg-light);
      border-radius: 5px;
      padding: 20px;
      display: flex;
      gap: 20px;
      align-items: center;
      box-shadow: 0 4px 6px rgba(0,0,0,0.05);
    }
    .card-image {
      flex: 0 0 120px;
      height: 120px;
      background-color: #fff;
      border-radius: 5px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .card-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .card-content {
      flex: 1;
    }
    .card-title {
      font-size: 20px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 10px 0;
      line-height: 1.3;
    }
    .card-desc {
      font-size: 14px;
      color: var(--text-dark);
      margin: 0 0 15px 0;
      line-height: 1.5;
    }
    .card-link {
      font-size: 14px;
      font-weight: 700;
      color: var(--dark-red);
      text-decoration: none;
      text-transform: uppercase;
    }
    .card-link:hover {
      text-decoration: underline;
    }
    @media (max-width: 991px) {
      .news-grid {
        grid-template-columns: 1fr;
      }
    }
    @media (max-width: 576px) {
      .news-card {
        flex-direction: column;
        text-align: center;
      }
      .card-image {
        margin: 0 auto;
      }
    }
  </style>

  <div class="latest-container">
    <div class="section-header">
      <h2 class="section-title">The Latest</h2>
      <div class="header-line"></div>
    </div>

    <div class="news-grid">
      <!-- Card 1 -->
      <div class="news-card">
        <div class="card-image">
          <img src="https://placehold.co/120x120/cccccc/ffffff?text=Event" alt="Event Image">
        </div>
        <div class="card-content">
          <h3 class="card-title">[Association] 2026 Registration Is Open!</h3>
          <p class="card-desc">Join us June 21-27 in Las Vegas.</p>
          <a href="#" class="card-link">FIND OUT MORE</a>
        </div>
      </div>
      
      <!-- Card 2 -->
      <div class="news-card">
        <div class="card-image">
          <img src="https://placehold.co/120x120/cccccc/ffffff?text=Speaker" alt="Speaker Image">
        </div>
        <div class="card-content">
          <h3 class="card-title">NEW! Keynote Speaker at [Association] 2026 in Las Vegas</h3>
          <p class="card-desc">Keynote speaker [Name] will discuss the changing trends shaping our industry.</p>
          <a href="#" class="card-link">LEARN MORE</a>
        </div>
      </div>

      <!-- Card 3 -->
      <div class="news-card">
        <div class="card-image">
          <img src="https://placehold.co/120x120/cccccc/ffffff?text=Logo" alt="Logo Image">
        </div>
        <div class="card-content">
          <h3 class="card-title">[Association] Announces 2026 Board Election Results</h3>
          <p class="card-desc">Meet your [Association] Board members who have been elected for 2026-2028.</p>
          <a href="#" class="card-link">LEARN MORE</a>
        </div>
      </div>

      <!-- Card 4 -->
      <div class="news-card">
        <div class="card-image">
          <img src="https://placehold.co/120x120/cccccc/ffffff?text=Notice" alt="Notice Image">
        </div>
        <div class="card-content">
          <h3 class="card-title">NOTICE: [Association] Does Not Sell Attendee Lists</h3>
          <p class="card-desc">If a vendor contacts you about purchasing an [Association] Convention attendee list, please ignore the message.</p>
        </div>
      </div>
    </div>
  </div>
</div>
```

### [Testimonials Carousel]
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof, trust-building
- **Tags:** testimonials, member-reviews
- **Reusability:** high

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --dark-red: #a82f28;
      --white: #ffffff;
      --text-dark: #333333;
      --bg-light: #f4f4f4;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--dark-red);
      padding: 80px 20px;
    }
    .test-container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .section-header {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 80px; /* Extra space for overlapping avatars */
    }
    .section-title {
      font-size: 28px;
      font-weight: 700;
      color: var(--white);
      margin: 0;
      white-space: nowrap;
    }
    .header-line {
      flex-grow: 1;
      height: 2px;
      background-color: var(--white);
    }
    .cards-row {
      display: flex;
      gap: 30px;
      justify-content: center;
    }
    .test-card {
      background-color: var(--bg-light);
      border-radius: 5px;
      padding: 60px 30px 30px;
      position: relative;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      box-shadow: 0 10px 20px rgba(0,0,0,0.1);
    }
    .avatar {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      position: absolute;
      top: -50px;
      left: 50%;
      transform: translateX(-50%);
      overflow: hidden;
      border: 4px solid var(--bg-light);
      background-color: #ccc;
    }
    .avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .quote-text {
      font-size: 14px;
      line-height: 1.6;
      color: var(--text-dark);
      margin-bottom: 30px;
    }
    .author-info {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-dark);
      line-height: 1.4;
    }
    .carousel-controls {
      display: flex;
      justify-content: center;
      gap: 40px;
      margin-top: 40px;
    }
    .control-btn {
      background: none;
      border: none;
      color: var(--white);
      cursor: pointer;
      padding: 10px;
      transition: transform 0.2s;
    }
    .control-btn:hover {
      transform: scale(1.1);
    }
    .control-btn svg {
      width: 30px;
      height: 30px;
      fill: currentColor;
    }
    @media (max-width: 991px) {
      .cards-row {
        flex-direction: column;
        gap: 80px; /* Space for avatars when stacked */
      }
    }
  </style>

  <div class="test-container">
    <div class="section-header">
      <h2 class="section-title">What Our Members Say</h2>
      <div class="header-line"></div>
    </div>

    <div class="cards-row">
      <!-- Testimonial 1 -->
      <div class="test-card">
        <div class="avatar">
          <img src="https://placehold.co/100x100/cccccc/ffffff?text=User1" alt="Member Photo">
        </div>
        <p class="quote-text">"Membership helps us to stay up to date with all that is happening from the field. From seminars, online webinars and tech support, it is a great addition to any locksmith who wants to have support along his journey. I, in fact, love the fast response and support from the team. It makes my family and I feel like family to [Association]. When we travel to conventions and classes, we feel supported and loved like an important part of the locksmith wheel. I have been a member since 2013, and as a now-31-year-old, will continue to be as long as [Association] keeps serving the good stuff. Thanks, [Association], for the support."</p>
        <div class="author-info">
          — [Name], CAI<br>
          [Company] Lock & Key Service, [City], [State]
        </div>
      </div>

      <!-- Testimonial 2 -->
      <div class="test-card">
        <div class="avatar">
          <img src="https://placehold.co/100x100/cccccc/ffffff?text=User2" alt="Member Photo">
        </div>
        <p class="quote-text">"Joining [Association] will go down as a defining moment in the history of my business. I love it because the people are always kind and encouraging and with their help, I have found new pieces of myself I didn't even know were possible. Simply put, [Association] is now and will always be a part of my story because of the focus on the membership, and the education, but most of all, because of the people."</p>
        <div class="author-info">
          — [Name], CMAL<br>
          [Company]'s Lock Service
        </div>
      </div>

      <!-- Testimonial 3 -->
      <div class="test-card">
        <div class="avatar">
          <img src="https://placehold.co/100x100/cccccc/ffffff?text=User3" alt="Member Photo">
        </div>
        <p class="quote-text">"[Association] enriched my life and my career. We've witnessed firsthand the tremendous opportunities and resources [Association] provides to its members. Above all, it's the people that make [Association] exceptional. This is an organization filled with dedicated, driven and truly remarkable individuals. I highly recommend you get involved with [Association]. It can be one of the most rewarding decisions you'll ever make."</p>
        <div class="author-info">
          — [Name]<br>
          National Acct. Mgr. PBP – Retired<br>
          [Company] Security Pros Marketing Director
        </div>
      </div>
    </div>

    <div class="carousel-controls">
      <button class="control-btn" aria-label="Previous">
        <svg viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
      </button>
      <button class="control-btn" aria-label="Next">
        <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
      </button>
    </div>
  </div>
</div>
```

### [Footer]
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, credibility
- **Tags:** dark-theme, contact-info, quick-links
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-dark: #231f20;
      --text-light: #ffffff;
      --text-muted: #cccccc;
      --primary: #da2b15;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 60px 20px 20px;
    }
    .footer-container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 2fr 1fr;
      gap: 40px;
      margin-bottom: 40px;
    }
    .footer-logo {
      display: flex;
      justify-content: center;
      align-items: flex-start;
    }
    .footer-logo img {
      width: 150px;
      height: 150px;
      border-radius: 50%;
      background: #fff;
      padding: 10px;
    }
    .footer-col h4 {
      color: var(--primary);
      font-size: 16px;
      font-weight: 700;
      margin-bottom: 20px;
      text-transform: uppercase;
    }
    .footer-col p, .footer-col a {
      color: var(--text-light);
      font-size: 14px;
      line-height: 1.8;
      text-decoration: none;
      margin-bottom: 10px;
      display: block;
    }
    .footer-col a:hover {
      color: var(--primary);
    }
    .social-links {
      display: flex;
      gap: 15px;
      margin-bottom: 20px;
    }
    .social-links a {
      color: var(--primary);
      display: inline-block;
    }
    .social-links svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
    .footer-bottom {
      text-align: center;
      border-top: 1px solid rgba(255,255,255,0.1);
      padding-top: 20px;
      color: var(--text-muted);
      font-size: 14px;
    }
    @media (max-width: 768px) {
      .footer-container {
        grid-template-columns: 1fr;
        text-align: center;
      }
      .social-links {
        justify-content: center;
      }
    }
  </style>

  <div class="footer-container">
    <div class="footer-logo">
      <img src="https://placehold.co/150x150/da2b15/ffffff?text=LOGO" alt="Association Logo">
    </div>
    
    <div class="footer-col">
      <h4>[Association] Security Professionals Association, Inc.</h4>
      <div class="social-links">
        <a href="#" aria-label="Facebook">
          <svg viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/></svg>
        </a>
        <a href="#" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.16-3.51c-1.56 0-2.26.86-2.65 1.46v-1.25h-2.94v8.6h2.94v-4.8c0-1.28.24-2.52 1.83-2.52 1.57 0 1.59 1.47 1.59 2.6v4.72h2.89M7.05 18.5h-2.9V9.9h2.9v8.6M5.6 8.48a1.68 1.68 0 1 1 0-3.36 1.68 1.68 0 0 1 0 3.36z"/></svg>
        </a>
      </div>
      <div style="display: flex; gap: 40px; flex-wrap: wrap;">
        <div>
          <p>Mailing Address:<br>
          1234 N. Riverfront Blvd.<br>
          Suite 303<br>
          [City], [State] 75207</p>
        </div>
        <div>
          <p>(555) 819-9733<br>
          (800) 532-2562</p>
          <p><a href="mailto:membership@example.org">membership@example.org</a></p>
          <p>State of [State] PSB Lic# Y30879401</p>
          <p><a href="#">Privacy Policy</a></p>
        </div>
      </div>
    </div>

    <div class="footer-col">
      <h4>QUICK LINKS</h4>
      <a href="#">Member Login</a>
      <a href="#">Register for Classes/Events</a>
      <a href="#">[Association] Convention</a>
    </div>
  </div>

  <div class="footer-bottom">
    <p>© 2026 [Association] Security Professionals Association, Inc.<br>
    Powered by [Agency Name] Digital</p>
  </div>
</div>
```

---

## Page: Wide-Light.Png

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #da2b15;
      --bg-white: #ffffff;
      --text-dark: #333333;
      --text-light: #ffffff;
      --font-sans: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      position: relative;
      z-index: 100;
      width: 100%;
    }
    .comp-header-nav-top {
      background-color: var(--primary);
      color: var(--text-light);
      padding: 8px 40px 8px 240px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
    }
    .comp-header-nav-search {
      flex: 1;
      max-width: 400px;
    }
    .comp-header-nav-search input {
      width: 100%;
      padding: 8px 12px;
      border-radius: 5px;
      border: none;
      font-size: 14px;
      outline: none;
    }
    .comp-header-nav-top-links {
      display: flex;
      gap: 25px;
      align-items: center;
    }
    .comp-header-nav-top-links a {
      color: var(--text-light);
      text-decoration: none;
      font-weight: 500;
    }
    .comp-header-nav-social {
      display: flex;
      gap: 15px;
      align-items: center;
      margin-left: 10px;
    }
    .comp-header-nav-social a {
      color: var(--text-light);
      display: flex;
      align-items: center;
    }
    .comp-header-nav-bottom {
      background-color: var(--bg-white);
      padding: 15px 40px 15px 240px;
      display: flex;
      gap: 30px;
      border-bottom: 1px solid #eee;
      font-size: 13.5px;
      font-weight: 500;
    }
    .comp-header-nav-bottom a {
      color: var(--text-dark);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .comp-header-nav-bottom a svg {
      width: 10px;
      height: 10px;
    }
    .comp-header-nav-logo {
      position: absolute;
      top: 10px;
      left: 60px;
      width: 140px;
      height: 140px;
      background-color: var(--bg-white);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 10px rgba(0,0,0,0.15);
      border: 4px solid var(--primary);
      z-index: 10;
      overflow: hidden;
    }
    .comp-header-nav-logo img {
      width: 90%;
      height: 90%;
      object-fit: contain;
    }
    @media (max-width: 991px) {
      .comp-header-nav-top, .comp-header-nav-bottom {
        padding-left: 20px;
        padding-right: 20px;
        flex-direction: column;
        gap: 15px;
      }
      .comp-header-nav-logo {
        position: static;
        margin: 10px auto;
        width: 100px;
        height: 100px;
      }
      .comp-header-nav-bottom {
        flex-wrap: wrap;
        justify-content: center;
      }
    }
  </style>
  <div class="comp-header-nav-logo">
    <img src="https://placehold.co/200x200/ffffff/da2b15?text=Logo" alt="Association Logo">
  </div>
  <div class="comp-header-nav-top">
    <div class="comp-header-nav-search">
      <input type="text" placeholder="Search...">
    </div>
    <div class="comp-header-nav-top-links">
      <a href="#">Member Login</a>
      <a href="#">Join [Association Name]</a>
      <a href="#">Donate to [Foundation Name]</a>
      <div class="comp-header-nav-social">
        <a href="#" aria-label="Facebook">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
        </a>
        <a href="#" aria-label="LinkedIn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
        </a>
      </div>
    </div>
  </div>
  <div class="comp-header-nav-bottom">
    <a href="#">About [Association Name] <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg></a>
    <a href="#">Membership <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg></a>
    <a href="#">Education <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg></a>
    <a href="#">Conventions <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg></a>
    <a href="#">Divisions <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg></a>
    <a href="#">Keynotes Magazine</a>
    <a href="#">For Consumers</a>
    <a href="#">[Association Name] Store</a>
  </div>
</div>
```

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --primary: #da2b15;
      --text-dark: #242828;
      --bg-color: #e2ded5;
      background-color: var(--bg-color);
      background-image: linear-gradient(rgba(255,255,255,0.1), rgba(255,255,255,0.1)), url('data:image/svg+xml;utf8,<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch"/></filter><rect width="100" height="100" filter="url(%23noise)" opacity="0.05"/></svg>');
      padding: 80px 40px;
      display: flex;
      justify-content: center;
      font-family: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
    }
    .comp-hero-section-inner {
      max-width: 1200px;
      width: 100%;
      display: flex;
      gap: 60px;
      align-items: center;
    }
    .comp-hero-section-content {
      flex: 1;
    }
    .comp-hero-section-title {
      font-size: 32px;
      font-weight: 700;
      color: var(--text-dark);
      margin-bottom: 20px;
      line-height: 1.2;
    }
    .comp-hero-section-desc {
      font-size: 19.2px;
      font-weight: 700;
      margin-bottom: 30px;
      color: var(--text-dark);
      line-height: 1.4;
    }
    .comp-hero-section-buttons {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
    }
    .comp-hero-section-btn {
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 20px;
      border-radius: 5px;
      text-decoration: none;
      font-weight: 700;
      font-size: 13.5px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      text-transform: uppercase;
      border: none;
      cursor: pointer;
      box-shadow: 0 2px 5px rgba(0,0,0,0.2);
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .comp-hero-section-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.3);
    }
    .comp-hero-section-btn svg {
      width: 18px;
      height: 18px;
    }
    .comp-hero-section-btn.full-width {
      grid-column: span 2;
      padding: 15px 20px;
      flex-direction: column;
      gap: 5px;
      text-align: center;
    }
    .comp-hero-section-btn.full-width span {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .comp-hero-section-image {
      flex: 0 0 350px;
      display: flex;
      justify-content: center;
    }
    .comp-hero-section-image img {
      max-width: 100%;
      height: auto;
      filter: drop-shadow(0 15px 25px rgba(0,0,0,0.4));
    }
    @media (max-width: 991px) {
      .comp-hero-section-inner {
        flex-direction: column;
        text-align: center;
      }
      .comp-hero-section-image {
        flex: 0 0 auto;
        margin-top: 40px;
      }
    }
    @media (max-width: 600px) {
      .comp-hero-section-buttons {
        grid-template-columns: 1fr;
      }
      .comp-hero-section-btn.full-width {
        grid-column: span 1;
      }
    }
  </style>
  <div class="comp-hero-section-inner">
    <div class="comp-hero-section-content">
      <h1 class="comp-hero-section-title">[Association Name] Security Professionals Association, Inc.</h1>
      <p class="comp-hero-section-desc">[Association Name] is dedicated to furthering the industry through education, leadership and promoting professionalism and ethics for security professionals worldwide.</p>
      <div class="comp-hero-section-buttons">
        <a href="#" class="comp-hero-section-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
          ABOUT
        </a>
        <a href="#" class="comp-hero-section-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          JOIN
        </a>
        <a href="#" class="comp-hero-section-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
          EVENT/CLASS REGISTRATION
        </a>
        <a href="#" class="comp-hero-section-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path></svg>
          MEMBER LOGIN
        </a>
        <a href="#" class="comp-hero-section-btn full-width">
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            FOR CONSUMERS
          </span>
          INFO & FIND A QUALIFIED LOCKSMITH
        </a>
      </div>
    </div>
    <div class="comp-hero-section-image">
      <img src="https://placehold.co/300x400/cccccc/ffffff?text=Security+Device" alt="Security Device">
    </div>
  </div>
</div>
```

```html
<div class="comp-partner-logos">
  <style>
    .comp-partner-logos {
      background-color: #ffffff;
      padding: 50px 20px;
      display: flex;
      justify-content: center;
    }
    .comp-partner-logos-inner {
      max-width: 1200px;
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 60px;
    }
    .comp-partner-logos-img {
      max-height: 45px;
      width: auto;
      object-fit: contain;
      opacity: 0.8;
      transition: opacity 0.3s;
    }
    .comp-partner-logos-img:hover {
      opacity: 1;
    }
    @media (max-width: 768px) {
      .comp-partner-logos-inner {
        gap: 30px;
      }
      .comp-partner-logos-img {
        max-height: 35px;
      }
    }
  </style>
  <div class="comp-partner-logos-inner">
    <img src="https://placehold.co/200x60/ffffff/333333?text=[Partner+Name]" alt="Partner Logo" class="comp-partner-logos-img">
    <img src="https://placehold.co/150x60/ffffff/333333?text=[Partner+Name]" alt="Partner Logo" class="comp-partner-logos-img">
    <img src="https://placehold.co/200x60/ffffff/333333?text=[Partner+Name]" alt="Partner Logo" class="comp-partner-logos-img">
    <img src="https://placehold.co/120x60/ffffff/333333?text=[Partner+Name]" alt="Partner Logo" class="comp-partner-logos-img">
    <img src="https://placehold.co/180x60/ffffff/333333?text=[Partner+Name]" alt="Partner Logo" class="comp-partner-logos-img">
    <img src="https://placehold.co/180x60/ffffff/333333?text=[Partner+Name]" alt="Partner Logo" class="comp-partner-logos-img">
    <img src="https://placehold.co/150x60/ffffff/333333?text=[Partner+Name]" alt="Partner Logo" class="comp-partner-logos-img">
  </div>
</div>
```

```html
<div class="comp-latest-news">
  <style>
    .comp-latest-news {
      --bg-card: #f4f4f4;
      --text-red: #a82f28;
      --text-dark: #333333;
      --font-sans: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      padding: 60px 40px;
      background-color: #ffffff;
      font-family: var(--font-sans);
    }
    .comp-latest-news-inner {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-latest-news-header {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 40px;
    }
    .comp-latest-news-title {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-red);
      margin: 0;
      font-family: 'quatro-slab', serif; /* Approximation for the serif heading */
    }
    .comp-latest-news-line {
      flex: 1;
      height: 2px;
      background-color: #242828;
    }
    .comp-latest-news-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 30px;
    }
    .comp-latest-news-card {
      background-color: var(--bg-card);
      border-radius: 5px;
      display: flex;
      overflow: hidden;
      box-shadow: 0 2px 5px rgba(0,0,0,0.05);
      border: 1px solid #eaeaea;
    }
    .comp-latest-news-card-img {
      width: 35%;
      padding: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #ffffff;
    }
    .comp-latest-news-card-img img {
      max-width: 100%;
      height: auto;
      object-fit: contain;
    }
    .comp-latest-news-card-content {
      width: 65%;
      padding: 30px 25px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .comp-latest-news-card-title {
      font-size: 20px;
      font-weight: 700;
      margin: 0 0 10px 0;
      color: var(--text-dark);
      line-height: 1.3;
    }
    .comp-latest-news-card-desc {
      font-size: 14px;
      margin: 0 0 15px 0;
      color: #555;
      line-height: 1.5;
    }
    .comp-latest-news-card-link {
      color: var(--text-red);
      font-weight: 700;
      font-size: 13.5px;
      text-decoration: none;
      text-transform: uppercase;
      display: inline-block;
    }
    @media (max-width: 991px) {
      .comp-latest-news-grid {
        grid-template-columns: 1fr;
      }
    }
    @media (max-width: 600px) {
      .comp-latest-news-card {
        flex-direction: column;
      }
      .comp-latest-news-card-img {
        width: 100%;
        padding: 40px 20px;
      }
      .comp-latest-news-card-content {
        width: 100%;
      }
    }
  </style>
  <div class="comp-latest-news-inner">
    <div class="comp-latest-news-header">
      <h2 class="comp-latest-news-title">The Latest</h2>
      <div class="comp-latest-news-line"></div>
    </div>
    <div class="comp-latest-news-grid">
      
      <div class="comp-latest-news-card">
        <div class="comp-latest-news-card-img">
          <img src="https://placehold.co/200x150/ffffff/333333?text=Event+Graphic" alt="Event Graphic">
        </div>
        <div class="comp-latest-news-card-content">
          <h3 class="comp-latest-news-card-title">[Association Name] 2026 Registration Is Open!</h3>
          <p class="comp-latest-news-card-desc">Join us June 21-27 in [City].</p>
          <a href="#" class="comp-latest-news-card-link">FIND OUT MORE</a>
        </div>
      </div>

      <div class="comp-latest-news-card">
        <div class="comp-latest-news-card-img">
          <img src="https://placehold.co/200x200/ffffff/333333?text=Speaker+Photo" alt="Speaker Photo">
        </div>
        <div class="comp-latest-news-card-content">
          <h3 class="comp-latest-news-card-title">NEW! Keynote Speaker at [Association Name] 2026 in [City]</h3>
          <p class="comp-latest-news-card-desc">Keynote speaker [Speaker Name] will discuss the changing trends shaping our industry.</p>
          <a href="#" class="comp-latest-news-card-link">LEARN MORE</a>
        </div>
      </div>

      <div class="comp-latest-news-card">
        <div class="comp-latest-news-card-img">
          <img src="https://placehold.co/200x200/ffffff/333333?text=Association+Logo" alt="Association Logo">
        </div>
        <div class="comp-latest-news-card-content">
          <h3 class="comp-latest-news-card-title">[Association Name] Announces 2026 Board Election Results</h3>
          <p class="comp-latest-news-card-desc">Meet your [Association Name] Board members who have been elected for 2026-2028.</p>
          <a href="#" class="comp-latest-news-card-link">LEARN MORE</a>
        </div>
      </div>

      <div class="comp-latest-news-card">
        <div class="comp-latest-news-card-img">
          <img src="https://placehold.co/200x150/ffffff/333333?text=Event+Graphic" alt="Event Graphic">
        </div>
        <div class="comp-latest-news-card-content">
          <h3 class="comp-latest-news-card-title">NOTICE: [Association Name] Does Not Sell Attendee Lists</h3>
          <p class="comp-latest-news-card-desc">If a vendor contacts you about purchasing an [Association Name] Convention attendee list, please ignore the message.</p>
        </div>
      </div>

    </div>
  </div>
</div>
```

```html
<div class="comp-testimonials-section">
  <style>
    .comp-testimonials-section {
      --bg-red: #a82f28;
      --text-light: #ffffff;
      --bg-card: #ffffff;
      --text-dark: #333333;
      --font-sans: 'aktiv-grotesk', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-red);
      padding: 80px 40px 100px;
      font-family: var(--font-sans);
    }
    .comp-testimonials-section-inner {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-testimonials-section-header {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 80px;
    }
    .comp-testimonials-section-title {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-light);
      margin: 0;
      font-family: 'quatro-slab', serif;
    }
    .comp-testimonials-section-line {
      flex: 1;
      height: 2px;
      background-color: var(--text-light);
    }
    .comp-testimonials-section-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
    }
    .comp-testimonials-section-card {
      background-color: var(--bg-card);
      border-radius: 10px;
      padding: 70px 30px 40px;
      position: relative;
      display: flex;
      flex-direction: column;
      box-shadow: 0 10px 20px rgba(0,0,0,0.15);
      margin-top: 50px;
    }
    .comp-testimonials-section-avatar {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      border: 4px solid var(--bg-card);
      position: absolute;
      top: -50px;
      left: 50%;
      transform: translateX(-50%);
      overflow: hidden;
      box-shadow: 0 4px 10px rgba(0,0,0,0.1);
      background-color: #eee;
    }
    .comp-testimonials-section-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-testimonials-section-text {
      font-size: 14px;
      line-height: 1.6;
      color: var(--text-dark);
      margin-bottom: 30px;
      flex: 1;
    }
    .comp-testimonials-section-author {
      font-weight: 700;
      font-size: 14px;
      color: var(--text-dark);
      line-height: 1.4;
    }
    .comp-testimonials-section-author span {
      display: block;
      font-weight: 400;
      color: #666;
    }
    .comp-testimonials-section-nav {
      display: flex;
      justify-content: center;
      gap: 40px;
      margin-top: 50px;
    }
    .comp-testimonials-section-arrow {
      color: var(--text-light);
      font-size: 40px;
      cursor: pointer;
      user-select: none;
      transition: transform 0.2s;
    }
    .comp-testimonials-section-arrow:hover {
      transform: scale(1.1);
    }
    @media (max-width: 991px) {
      .comp-testimonials-section-grid {
        grid-template-columns: 1fr;
        gap: 80px;
      }
    }
  </style>
  <div class="comp-testimonials-section-inner">
    <div class="comp-testimonials-section-header">
      <h2 class="comp-testimonials-section-title">What Our Members Say</h2>
      <div class="comp-testimonials-section-line"></div>
    </div>
    <div class="comp-testimonials-section-grid">
      
      <div class="comp-testimonials-section-card">
        <div class="comp-testimonials-section-avatar">
          <img src="https://placehold.co/100x100/cccccc/ffffff?text=Photo" alt="Member Photo">
        </div>
        <div class="comp-testimonials-section-text">
          Membership helps us to stay up to date with all that is happening from the field. From seminars, online webinars and tech support, it is a great addition to any locksmith who wants to have support along his journey. I, in fact, love the fast response and support from the team. It makes my family and I feel like family to [Association Name]. When we travel to conventions and classes, we feel supported and loved like an important part of the locksmith wheel. I have been a member since 2013, and as a now-31-year-old, will continue to be as long as [Association Name] keeps serving the good stuff. Thanks, [Association Name], for the support.
        </div>
        <div class="comp-testimonials-section-author">
          — [Member Name], CAI<br>
          <span>A1 Lock & Key Service, [City], [State]</span>
        </div>
      </div>

      <div class="comp-testimonials-section-card">
        <div class="comp-testimonials-section-avatar">
          <img src="https://placehold.co/100x100/cccccc/ffffff?text=Photo" alt="Member Photo">
        </div>
        <div class="comp-testimonials-section-text">
          “Joining [Association Name] will go down as a defining moment in the history of my business. I love it because the people are always kind and encouraging and with their help, I have found new pieces of myself I didn’t even know were possible. Simply put, [Association Name] is now and will always be a part of my story because of the focus on the membership, and the education, but most of all, because of the people.”
        </div>
        <div class="comp-testimonials-section-author">
          — [Member Name], CMAL<br>
          <span>[Company Name] Lock Service</span>
        </div>
      </div>

      <div class="comp-testimonials-section-card">
        <div class="comp-testimonials-section-avatar">
          <img src="https://placehold.co/100x100/cccccc/ffffff?text=Photo" alt="Member Photo">
        </div>
        <div class="comp-testimonials-section-text">
          “[Association Name] enriched my life and my career. We’ve witnessed firsthand the tremendous opportunities and resources [Association Name] provides to its members. Above all, it’s the people that make [Association Name] exceptional. This is an organization filled with dedicated, driven and truly remarkable individuals. I highly recommend you get involved with [Association Name]. It can be one of the most rewarding decisions you’ll ever make.”
        </div>
        <div class="comp-testimonials-section-author">
          — [Member Name]<br>
          <span>National Acct. Mgr. PBP – Retired<br>Accurate Security Pros Marketing Director</span>
        </div>
      </div>

    </div>
    <div class="comp-testimonials-section-nav">
      <div class="comp-testimonials-section-arrow">
        <svg width="24" height="40" viewBox="0 0 24 40" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 4 4 20 20 36"></polyline></svg>
      </div>
      <div class="comp-testimonials-section-