# Reconstructed assets for greenhow-com (25 pages)

## Page: About

<!-- RECONSTRUCTION FAILED: Gemini blocked: unknown -->

---

## Page: Blog

### Header Navigation
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** mobile-responsive, tap-to-call
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #4d8c40;
      --secondary: #719430;
      --text-dark: #333333;
      --text-gray: #686868;
      --bg-white: #ffffff;
      --border-light: #e1e1e1;
      font-family: "open sans", system-ui, -apple-system, sans-serif;
      background-color: var(--bg-white);
      border-bottom: 1px solid var(--border-light);
    }

    .comp-header-nav .header-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 15px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .comp-header-nav .logo {
      display: flex;
      flex-direction: column;
      text-decoration: none;
    }

    .comp-header-nav .logo-top {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-dark);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .comp-header-nav .logo-bottom {
      font-size: 32px;
      font-weight: 700;
      color: var(--primary);
      line-height: 1;
      letter-spacing: -1px;
    }

    .comp-header-nav .desktop-nav {
      display: flex;
      gap: 25px;
      align-items: center;
    }

    .comp-header-nav .nav-link {
      text-decoration: none;
      color: var(--text-gray);
      font-size: 15px;
      font-weight: 600;
      transition: color 0.2s;
    }

    .comp-header-nav .nav-link:hover {
      color: var(--secondary);
    }

    .comp-header-nav .header-actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .comp-header-nav .icon-btn {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--text-dark);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 5px;
    }

    .comp-header-nav .icon-btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    .comp-header-nav .phone-cta {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: #b89047; /* Matching the gold color from screenshot */
      font-size: 22px;
      font-weight: 600;
    }

    .comp-header-nav .phone-icon-circle {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background-color: #b89047;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
    }

    .comp-header-nav .phone-icon-circle svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    .comp-header-nav .mobile-actions {
      display: none;
      align-items: center;
      gap: 15px;
    }

    .comp-header-nav .mobile-menu-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
      color: var(--secondary);
    }

    .comp-header-nav .mobile-menu-btn svg {
      width: 30px;
      height: 30px;
      fill: currentColor;
    }

    .comp-header-nav .mobile-phone-btn {
      color: var(--secondary);
    }
    
    .comp-header-nav .mobile-phone-btn svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }

    @media (max-width: 992px) {
      .comp-header-nav .desktop-nav,
      .comp-header-nav .header-actions {
        display: none;
      }
      .comp-header-nav .mobile-actions {
        display: flex;
      }
      .comp-header-nav .logo-bottom {
        font-size: 28px;
      }
    }
  </style>

  <header>
    <div class="header-container">
      <a href="/" class="logo">
        <span class="logo-top">More Than Know-How</span>
        <span class="logo-bottom">GreenHow</span>
      </a>

      <nav class="desktop-nav">
        <a href="#" class="nav-link">Our Services</a>
        <a href="#" class="nav-link">Service Areas</a>
        <a href="#" class="nav-link">About Us</a>
        <a href="#" class="nav-link">Resources</a>
        <a href="#" class="nav-link">Contact</a>
      </nav>

      <div class="header-actions">
        <button class="icon-btn" aria-label="Search">
          <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        </button>
        <button class="icon-btn" aria-label="User Account">
          <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
        </button>
        <a href="tel:617-964-4733" class="phone-cta">
          <div class="phone-icon-circle">
            <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
          </div>
          617-964-4733
        </a>
      </div>

      <div class="mobile-actions">
        <a href="tel:617-964-4733" class="mobile-phone-btn" aria-label="Call Us">
          <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
        </a>
        <button class="mobile-menu-btn" aria-label="Menu">
          <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
        </button>
      </div>
    </div>
  </header>
</div>
```

### Breadcrumbs
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** breadcrumbs
- **Reusability:** high

```html
<div class="comp-breadcrumbs">
  <style>
    .comp-breadcrumbs {
      --text-gray: #686868;
      --border-light: #e1e1e1;
      font-family: "open sans", system-ui, -apple-system, sans-serif;
      border-bottom: 1px solid var(--border-light);
      background-color: #ffffff;
    }

    .comp-breadcrumbs .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 15px 20px;
      text-align: right;
      font-size: 11px;
      color: var(--text-gray);
    }

    .comp-breadcrumbs a {
      color: var(--text-gray);
      text-decoration: none;
    }

    .comp-breadcrumbs a:hover {
      text-decoration: underline;
    }

    @media (max-width: 992px) {
      .comp-breadcrumbs .container {
        text-align: center;
      }
    }
  </style>

  <div class="container">
    You are here: <a href="/">Home</a> / Blog
  </div>
</div>
```

### Blog Listing & Sidebar
- **Category:** Blog Layout
- **Position:** mid page
- **Conversion Function:** education, lead-gen
- **Tags:** blog-list, sidebar, pagination, search-widget, category-list
- **Reusability:** medium

```html
<div class="comp-blog-layout">
  <style>
    .comp-blog-layout {
      --primary: #4d8c40;
      --secondary: #719430;
      --text-dark: #333333;
      --text-gray: #686868;
      --text-light: #999999;
      --border-light: #e1e1e1;
      --bg-light: #fbfbfb;
      font-family: "open sans", system-ui, -apple-system, sans-serif;
      background-color: #ffffff;
      padding: 40px 20px;
    }

    .comp-blog-layout .container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 320px;
      gap: 50px;
    }

    /* Main Content - Blog List */
    .comp-blog-layout .article-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 35px 0;
      border-bottom: 1px solid var(--border-light);
      text-decoration: none;
      color: inherit;
      group: article;
    }

    .comp-blog-layout .article-item:first-child {
      padding-top: 0;
    }

    .comp-blog-layout .article-content {
      padding-right: 20px;
    }

    .comp-blog-layout .article-title {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-dark);
      text-transform: uppercase;
      margin: 0 0 15px 0;
      line-height: 1.3;
      transition: color 0.2s;
    }

    .comp-blog-layout .article-item:hover .article-title {
      color: var(--secondary);
    }

    .comp-blog-layout .article-meta {
      font-size: 11px;
      color: var(--text-light);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      line-height: 1.6;
    }

    .comp-blog-layout .article-meta-cat {
      margin-bottom: 5px;
    }

    .comp-blog-layout .article-icon {
      flex-shrink: 0;
      width: 32px;
      height: 32px;
      border: 1px solid var(--secondary);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary);
      transition: background-color 0.2s, color 0.2s;
    }

    .comp-blog-layout .article-item:hover .article-icon {
      background-color: var(--secondary);
      color: white;
    }

    .comp-blog-layout .article-icon svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    /* Pagination */
    .comp-blog-layout .pagination {
      display: flex;
      align-items: center;
      gap: 8px;
      padding-top: 40px;
    }

    .comp-blog-layout .page-link {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1px solid var(--border-light);
      display: flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      color: var(--text-gray);
      font-size: 13px;
      transition: all 0.2s;
    }

    .comp-blog-layout .page-link:hover,
    .comp-blog-layout .page-link.active {
      border-color: var(--secondary);
      color: var(--secondary);
    }

    .comp-blog-layout .page-info {
      margin-left: auto;
      font-size: 12px;
      color: var(--text-light);
    }

    /* Sidebar */
    .comp-blog-layout .sidebar {
      border-left: 1px solid var(--border-light);
      padding-left: 40px;
    }

    .comp-blog-layout .widget {
      margin-bottom: 50px;
    }

    .comp-blog-layout .widget-title {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-dark);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin: 0 0 20px 0;
    }

    /* Promo Widget */
    .comp-blog-layout .promo-widget {
      background-color: var(--primary);
      color: white;
      text-align: center;
      overflow: hidden;
    }

    .comp-blog-layout .promo-img {
      width: 100%;
      height: 180px;
      background-color: #8c7b65; /* Placeholder color for dirt image */
      background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect fill="%238c7b65" width="100" height="100"/><text x="50" y="50" font-family="sans-serif" font-size="10" fill="%23ffffff" text-anchor="middle" dominant-baseline="middle">Image Placeholder</text></svg>');
      background-size: cover;
      background-position: center;
    }

    .comp-blog-layout .promo-content {
      padding: 25px 20px;
    }

    .comp-blog-layout .promo-title {
      font-size: 22px;
      font-weight: 300;
      margin: 0 0 15px 0;
      line-height: 1.2;
    }

    .comp-blog-layout .promo-btn {
      display: inline-block;
      background-color: white;
      color: var(--primary);
      text-decoration: none;
      padding: 10px 20px;
      font-size: 13px;
      font-weight: 600;
      text-transform: uppercase;
      border-radius: 3px;
      transition: background-color 0.2s;
    }

    .comp-blog-layout .promo-btn:hover {
      background-color: #f0f0f0;
    }

    /* Latest News Widget */
    .comp-blog-layout .news-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .comp-blog-layout .news-item {
      margin-bottom: 15px;
    }

    .comp-blog-layout .news-link {
      display: block;
      color: var(--secondary);
      font-size: 13px;
      text-decoration: none;
      line-height: 1.4;
      margin-bottom: 4px;
    }

    .comp-blog-layout .news-link:hover {
      text-decoration: underline;
    }

    .comp-blog-layout .news-date {
      font-size: 11px;
      color: var(--text-light);
    }

    /* Categories Widget */
    .comp-blog-layout .cat-list {
      list-style: none;
      padding: 0;
      margin: 0;
      border-top: 1px solid var(--border-light);
    }

    .comp-blog-layout .cat-item {
      border-bottom: 1px solid var(--border-light);
      background-color: var(--bg-light);
    }

    .comp-blog-layout .cat-link {
      display: block;
      padding: 12px 15px;
      color: var(--secondary);
      font-size: 13px;
      text-decoration: none;
      transition: background-color 0.2s;
    }

    .comp-blog-layout .cat-link:hover {
      background-color: #f0f0f0;
    }

    /* Archives Widget */
    .comp-blog-layout .archive-select {
      width: 100%;
      padding: 10px;
      border: 1px solid var(--border-light);
      color: var(--text-gray);
      font-size: 13px;
      font-family: inherit;
      background-color: white;
      appearance: none;
      background-image: url('data:image/svg+xml;utf8,<svg fill="%23686868" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M7 10l5 5 5-5z"/><path d="M0 0h24v24H0z" fill="none"/></svg>');
      background-repeat: no-repeat;
      background-position-x: 98%;
      background-position-y: 50%;
    }

    /* Search Widget */
    .comp-blog-layout .search-form {
      display: flex;
    }

    .comp-blog-layout .search-input {
      flex-grow: 1;
      padding: 10px 15px;
      border: 1px solid var(--border-light);
      border-right: none;
      font-size: 13px;
      font-family: inherit;
      color: var(--text-gray);
    }

    .comp-blog-layout .search-input:focus {
      outline: none;
      border-color: var(--secondary);
    }

    .comp-blog-layout .search-btn {
      background-color: var(--secondary);
      color: white;
      border: none;
      padding: 0 15px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s;
    }

    .comp-blog-layout .search-btn:hover {
      background-color: var(--primary);
    }

    .comp-blog-layout .search-btn svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    @media (max-width: 992px) {
      .comp-blog-layout .container {
        grid-template-columns: 1fr;
        gap: 60px;
      }
      .comp-blog-layout .sidebar {
        border-left: none;
        padding-left: 0;
        border-top: 1px solid var(--border-light);
        padding-top: 40px;
      }
      .comp-blog-layout .article-title {
        font-size: 20px;
      }
    }
  </style>

  <div class="container">
    <main class="blog-list">
      
      <a href="#" class="article-item">
        <div class="article-content">
          <h2 class="article-title">THE BEST TICK CONTROL SERVICES IN CAPE COD OF 2026</h2>
          <div class="article-meta">
            <div class="article-meta-cat">INTEGRATED PEST MANAGEMENT AND PEST CONTROL AKA PEST EXTERMINATION</div>
            <div class="article-meta-date">JUNE 25, 2026 / BY DANIELA PEDROZA</div>
          </div>
        </div>
        <div class="article-icon">
          <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
        </div>
      </a>

      <a href="#" class="article-item">
        <div class="article-content">
          <h2 class="article-title">CARPENTER ANTS IN YOUR HOME: HOW TO SPOT THE SIGNS AND WHAT WE DO ABOUT THEM</h2>
          <div class="article-meta">
            <div class="article-meta-cat">INTEGRATED PEST MANAGEMENT AND PEST CONTROL AKA PEST EXTERMINATION, CARPENTER ANTS</div>
            <div class="article-meta-date">JUNE 22, 2026 / BY SEAN GREENHOW</div>
          </div>
        </div>
        <div class="article-icon">
          <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
        </div>
      </a>

      <a href="#" class="article-item">
        <div class="article-content">
          <h2 class="article-title">HOW TO GET RID OF FRUIT FLIES IN YOUR HOME KITCHEN</h2>
          <div class="article-meta">
            <div class="article-meta-cat">INTEGRATED PEST MANAGEMENT AND PEST CONTROL AKA PEST EXTERMINATION</div>
            <div class="article-meta-date">JUNE 19, 2026 / BY SEAN GREENHOW</div>
          </div>
        </div>
        <div class="article-icon">
          <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
        </div>
      </a>

      <a href="#" class="article-item">
        <div class="article-content">
          <h2 class="article-title">BITING MIDGES IN MASSACHUSETTS: WHAT ARE NO-SEE-UMS AND HOW TO STOP THEM</h2>
          <div class="article-meta">
            <div class="article-meta-cat">INSECTS AND ENTOMOLOGY, GREENHOW THE COMPANY</div>
            <div class="article-meta-date">JUNE 19, 2026 / BY SEAN GREENHOW</div>
          </div>
        </div>
        <div class="article-icon">
          <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
        </div>
      </a>

      <a href="#" class="article-item">
        <div class="article-content">
          <h2 class="article-title">GREENHEAD FLIES IN MASSACHUSETTS: WHAT THEY ARE, WHERE THEY STRIKE, AND HOW TO PROTECT YOURSELF</h2>
          <div class="article-meta">
            <div class="article-meta-cat">INSECTS AND ENTOMOLOGY, GREENHOW THE COMPANY</div>
            <div class="article-meta-date">JUNE 18, 2026 / BY SEAN GREENHOW</div>
          </div>
        </div>
        <div class="article-icon">
          <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
        </div>
      </a>

      <a href="#" class="article-item">
        <div class="article-content">
          <h2 class="article-title">THE BEST TICK CONTROL SERVICES IN SOUTH SHORE OF 2026</h2>
          <div class="article-meta">
            <div class="article-meta-cat">INTEGRATED PEST MANAGEMENT AND PEST CONTROL AKA PEST EXTERMINATION</div>
            <div class="article-meta-date">JUNE 16, 2026 / BY SEAN GREENHOW</div>
          </div>
        </div>
        <div class="article-icon">
          <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
        </div>
      </a>

      <a href="#" class="article-item">
        <div class="article-content">
          <h2 class="article-title">THE BEST TICK CONTROL SERVICES IN BOSTON OF 2026</h2>
          <div class="article-meta">
            <div class="article-meta-cat">INTEGRATED PEST MANAGEMENT AND PEST CONTROL AKA PEST EXTERMINATION</div>
            <div class="article-meta-date">JUNE 3, 2026 / BY SEAN GREENHOW</div>
          </div>
        </div>
        <div class="article-icon">
          <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
        </div>
      </a>

      <a href="#" class="article-item">
        <div class="article-content">
          <h2 class="article-title">PERCENTAGE OF TICK BITES THAT CAUSE DISEASE: 2026 REPORT</h2>
          <div class="article-meta">
            <div class="article-meta-cat">INTEGRATED PEST MANAGEMENT AND PEST CONTROL AKA PEST EXTERMINATION</div>
            <div class="article-meta-date">JUNE 3, 2026 / BY SEAN GREENHOW</div>
          </div>
        </div>
        <div class="article-icon">
          <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
        </div>
      </a>

      <a href="#" class="article-item">
        <div class="article-content">
          <h2 class="article-title">EXPERT INTERVIEW: THE REAL VALUE OF ADDRESSING PROBLEMS BEFORE LISTING</h2>
          <div class="article-meta">
            <div class="article-meta-cat">INTEGRATED PEST MANAGEMENT AND PEST CONTROL AKA PEST EXTERMINATION</div>
            <div class="article-meta-date">MAY 22, 2026 / BY SEAN GREENHOW</div>
          </div>
        </div>
        <div class="article-icon">
          <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
        </div>
      </a>

      <a href="#" class="article-item">
        <div class="article-content">
          <h2 class="article-title">THE BEST TERMITE TREATMENT COMPANIES IN BOSTON OF 2026</h2>
          <div class="article-meta">
            <div class="article-meta-cat">INTEGRATED PEST MANAGEMENT AND PEST CONTROL AKA PEST EXTERMINATION</div>
            <div class="article-meta-date">MAY 20, 2026 / BY SEAN GREENHOW</div>
          </div>
        </div>
        <div class="article-icon">
          <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
        </div>
      </a>

      <div class="pagination">
        <a href="#" class="page-link active">1</a>
        <a href="#" class="page-link">2</a>
        <a href="#" class="page-link">3</a>
        <a href="#" class="page-link">›</a>
        <a href="#" class="page-link">»</a>
        <span class="page-info">Page 1 of 31</span>
      </div>

    </main>

    <aside class="sidebar">
      
      <div class="widget promo-widget">
        <div class="promo-img"></div>
        <div class="promo-content">
          <h3 class="promo-title">Pest Problems?<br>We Can Help.</h3>
          <a href="#" class="promo-btn">Contact Us</a>
        </div>
      </div>

      <div class="widget">
        <h3 class="widget-title">Latest News</h3>
        <ul class="news-list">
          <li class="news-item">
            <a href="#" class="news-link">The Best Tick Control Services in Cape Cod of 2026</a>
            <span class="news-date">June 25, 2026 - 9:09 am</span>
          </li>
          <li class="news-item">
            <a href="#" class="news-link">Carpenter Ants in Your Home: How to Spot the Signs and What We Do About Them</a>
            <span class="news-date">June 22, 2026 - 10:00 am</span>
          </li>
          <li class="news-item">
            <a href="#" class="news-link">How to Get Rid of Fruit Flies in Your Home Kitchen</a>
            <span class="news-date">June 19, 2026 - 7:36 am</span>
          </li>
          <li class="news-item">
            <a href="#" class="news-link">Biting Midges in Massachusetts: What Are No-See-Ums and How to Stop Them</a>
            <span class="news-date">June 19, 2026 - 7:08 am</span>
          </li>
          <li class="news-item">
            <a href="#" class="news-link">Greenhead Flies in Massachusetts: What They Are, Where They Strike, and How to Protect Yourself</a>
            <span class="news-date">June 18, 2026 - 9:34 am</span>
          </li>
          <li class="news-item">
            <a href="#" class="news-link">The Best Tick Control Services in South Shore of 2026</a>
            <span class="news-date">June 16, 2026 - 5:11 am</span>
          </li>
          <li class="news-item">
            <a href="#" class="news-link">The Best Tick Control Services in Boston of 2026</a>
            <span class="news-date">June 3, 2026 - 7:13 am</span>
          </li>
          <li class="news-item">
            <a href="#" class="news-link">Percentage of Tick Bites That Cause Disease: 2026 Report</a>
            <span class="news-date">June 3, 2026 - 5:51 am</span>
          </li>
          <li class="news-item">
            <a href="#" class="news-link">Expert Interview: The Real Value of Addressing Problems Before Listing</a>
            <span class="news-date">May 22, 2026 - 6:12 am</span>
          </li>
          <li class="news-item">
            <a href="#" class="news-link">The Best Termite Treatment Companies in Boston of 2026</a>
            <span class="news-date">May 20, 2026 - 5:55 am</span>
          </li>
        </ul>
      </div>

      <div class="widget">
        <h3 class="widget-title">Categories</h3>
        <ul class="cat-list">
          <li class="cat-item"><a href="#" class="cat-link">Integrated Pest Management and Pest Control aka Pest Extermination</a></li>
          <li class="cat-item"><a href="#" class="cat-link">Lawn Care</a></li>
          <li class="cat-item"><a href="#" class="cat-link">Dehumidifier</a></li>
          <li class="cat-item"><a href="#" class="cat-link">Rodent Pest Control</a></li>
          <li class="cat-item"><a href="#" class="cat-link">Plant Health Care</a></li>
          <li class="cat-item"><a href="#" class="cat-link">Termite Control aka Termite Extermination</a></li>
          <li class="cat-item"><a href="#" class="cat-link">Carpenter Ants</a></li>
          <li class="cat-item"><a href="#" class="cat-link">Pest Control</a></li>
          <li class="cat-item"><a href="#" class="cat-link">Insects and Entomology</a></li>
          <li class="cat-item"><a href="#" class="cat-link">Greenhow the Company</a></li>
          <li class="cat-item"><a href="#" class="cat-link">Mosquitoes</a></li>
        </ul>
      </div>

      <div class="widget">
        <h3 class="widget-title">Archives</h3>
        <select class="archive-select">
          <option>Select Month</option>
          <option>June 2026</option>
          <option>May 2026</option>
        </select>
      </div>

      <div class="widget">
        <form class="search-form">
          <input type="text" class="search-input" placeholder="Search...">
          <button type="submit" class="search-btn" aria-label="Search">
            <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
          </button>
        </form>
      </div>

    </aside>
  </div>
</div>
```

### Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, local-seo, trust-building
- **Tags:** multi-column, dark-theme, social-links
- **Reusability:** high

```html
<div class="comp-footer-main">
  <style>
    .comp-footer-main {
      --bg-dark: #101709;
      --text-light: #eeeeee;
      --text-muted: #999999;
      --border-dark: #333333;
      font-family: "open sans", system-ui, -apple-system, sans-serif;
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 60px 20px 20px 20px;
    }

    .comp-footer-main .container {

---

## Page: Button-Default-0.Png

### [Primary CTA Button]
- **Category:** Direct-Response
- **Position:** Any
- **Conversion Function:** lead-gen
- **Tags:** cta, button, primary-action, high-contrast
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-primary-cta-button">
  <style>
    .comp-primary-cta-button {
      /* Design Tokens */
      --color-primary: #4d8c40;
      --color-primary-hover: #3e7033;
      --color-text: #ffffff;
      --font-sans: 'open sans', system-ui, -apple-system, sans-serif;
      --font-size-desktop: 26px;
      --font-size-mobile: 22px;
      --font-weight: 600;
      --radius: 8px;
      --padding-y: 16px;
      --padding-x: 32px;
      
      /* Container styles for isolation */
      display: inline-block;
    }

    .comp-primary-cta-button .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--color-primary);
      color: var(--color-text);
      font-family: var(--font-sans);
      font-size: var(--font-size-desktop);
      font-weight: var(--font-weight);
      text-decoration: none;
      padding: var(--padding-y) var(--padding-x);
      border-radius: var(--radius);
      border: none;
      cursor: pointer;
      line-height: 1.2;
      transition: background-color 0.2s ease-in-out, transform 0.1s ease-in-out;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-align: center;
    }

    .comp-primary-cta-button .btn:hover {
      background-color: var(--color-primary-hover);
    }

    .comp-primary-cta-button .btn:active {
      transform: scale(0.98);
    }

    @media (max-width: 768px) {
      .comp-primary-cta-button .btn {
        font-size: var(--font-size-mobile);
        padding: 14px 28px;
      }
    }
  </style>
  
  <a href="#consultation" class="btn">Get a Free Consultation</a>
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary: #4d8c40`, `--color-text: #ffffff`
- Spacing: `padding: 16px 32px`
- Typography: `font-family: 'open sans'`, `font-size: 26px`, `font-weight: 600`
- Radius: `border-radius: 8px`

---

## Page: Button-Default-1.Png

### Button Default
- **Category:** Direct-Response
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** button, cta, reviews, primary-action
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-default">
  <style>
    .comp-button-default {
      /* Design Tokens */
      --color-primary: #4d8c40;
      --color-text: #ffffff;
      --font-sans: 'open sans', system-ui, -apple-system, sans-serif;
      --font-size: 26px;
      --font-weight: 600;
      --radius: 16px; /* Approximated between md and full tokens */
      --padding-y: 18px;
      --padding-x: 36px;
      
      display: inline-block;
    }
    
    .comp-button-default .btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--color-primary);
      color: var(--color-text);
      font-family: var(--font-sans);
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      text-decoration: none;
      padding: var(--padding-y) var(--padding-x);
      border-radius: var(--radius);
      border: none;
      cursor: pointer;
      transition: opacity 0.2s ease, transform 0.1s ease;
      line-height: 1.2;
      text-align: center;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    
    .comp-button-default .btn-primary:hover {
      opacity: 0.9;
    }
    
    .comp-button-default .btn-primary:active {
      transform: scale(0.98);
    }

    @media (max-width: 768px) {
      .comp-button-default .btn-primary {
        font-size: 22px; /* Slightly smaller on mobile */
        padding: 16px 32px;
      }
    }
  </style>
  
  <a href="#reviews" class="btn-primary">Read Our Reviews</a>
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary: #4d8c40`, `--color-text: #ffffff`
- Spacing: Custom padding based on visual proportions
- Typography: `--font-sans: 'open sans'`, `--font-size: 26px`, `--font-weight: 600`
- Border Radius: Custom `16px` (interpolated between available tokens for visual match)

---

## Page: Button-Default-2.Png

### Button Default
- **Category:** Button
- **Position:** N/A
- **Conversion Function:** direct-response
- **Tags:** button, cta, solid, primary
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-default">
  <style>
    .comp-button-default {
      --primary: #4d8c40;
      --text-color: #ffffff;
      --font-family: 'open sans', sans-serif;
      --font-size: 26px;
      --font-weight: 600;
      --border-radius: 12px;
      display: inline-block;
    }
    
    .comp-button-default .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--primary);
      color: var(--text-color);
      font-family: var(--font-family);
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      text-decoration: none;
      padding: 16px 32px;
      border-radius: var(--border-radius);
      border: none;
      cursor: pointer;
      line-height: 1.2;
      transition: background-color 0.2s ease-in-out;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    
    .comp-button-default .btn:hover {
      background-color: #3e7033; /* Slightly darker shade for hover interaction */
    }
    
    @media (max-width: 768px) {
      .comp-button-default .btn {
        font-size: 22px;
        padding: 14px 28px;
      }
    }
  </style>
  <a href="#" class="btn">Read Our Reviews</a>
</div>
```

**Design Tokens Used:**
- Colors: `--primary: #4d8c40`, `--text-color: #ffffff`
- Typography: `font-family: 'open sans'`, `font-size: 26px`, `font-weight: 600`
- Spacing: `padding: 16px 32px`
- Radius: `border-radius: 12px` (approximated from visual, slightly larger than the 8px token)

---

## Page: Button.Png

### Phone Contact Button
- **Category:** Contact Element
- **Position:** Header/Navigation
- **Conversion Function:** direct-response
- **Tags:** tap-to-call, contact-info, icon-text
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-phone-contact-button">
  <style>
    .comp-phone-contact-button {
      /* Design Tokens */
      --primary-color: #bd9a57;
      --font-sans: 'open sans', sans-serif;
      --font-size: 26px;
      --font-weight: 600;
      --icon-size: 36px;
      --icon-inner-size: 18px;
      --gap: 12px;
      
      display: inline-block;
    }
    
    .comp-phone-contact-button .contact-link {
      display: inline-flex;
      align-items: center;
      gap: var(--gap);
      text-decoration: none;
      font-family: var(--font-sans);
      transition: opacity 0.2s ease;
    }
    
    .comp-phone-contact-button .contact-link:hover {
      opacity: 0.8;
    }
    
    .comp-phone-contact-button .icon-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      width: var(--icon-size);
      height: var(--icon-size);
      background-color: var(--primary-color);
      border-radius: 50%;
      color: #ffffff;
    }
    
    .comp-phone-contact-button .icon-wrapper svg {
      width: var(--icon-inner-size);
      height: var(--icon-inner-size);
      fill: currentColor;
    }
    
    .comp-phone-contact-button .phone-text {
      color: var(--primary-color);
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      line-height: 1;
      letter-spacing: 0.5px;
    }
  </style>
  
  <a href="tel:[Phone]" class="contact-link" aria-label="Call us at [Phone]">
    <span class="icon-wrapper" aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
        <path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"/>
      </svg>
    </span>
    <span class="phone-text">[Phone]</span>
  </a>
</div>
```

**Design Tokens Used:**
- Colors: `--primary-color: #bd9a57`
- Spacing: `gap: 12px`
- Typography: `font-size: 26px`, `font-weight: 600`, `font-family: 'open sans', sans-serif`

---

## Page: Contact

```html
<div class="comp-breadcrumbs">
  <style>
    .comp-breadcrumbs {
      --bg-color: #fbfbfb;
      --text-color: #808080;
      --border-color: #e1e1e1;
      --font-family: 'open sans', sans-serif;
      
      background-color: var(--bg-color);
      border-bottom: 1px solid var(--border-color);
      padding: 15px 20px;
      font-family: var(--font-family);
      font-size: 12px;
      color: var(--text-color);
      text-align: right;
    }
    
    .comp-breadcrumbs-inner {
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .comp-breadcrumbs a {
      color: var(--text-color);
      text-decoration: none;
    }
    
    .comp-breadcrumbs a:hover {
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      .comp-breadcrumbs {
        text-align: center;
        padding: 15px 10px;
      }
    }
  </style>
  <div class="comp-breadcrumbs-inner">
    You are here: <a href="#">Home</a> / Contact
  </div>
</div>
```

```html
<div class="comp-contact-main">
  <style>
    .comp-contact-main {
      --primary: #4d8c40;
      --heading-green: #719430;
      --text-dark: #444444;
      --text-gray: #686868;
      --text-light: #808080;
      --border-color: #e1e1e1;
      --bg-light: #fbfbfb;
      --font-family: 'open sans', sans-serif;
      
      font-family: var(--font-family);
      color: var(--text-dark);
      padding: 60px 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-contact-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 60px;
    }

    /* Left Column - Form Area */
    .contact-header {
      margin-bottom: 30px;
    }

    .title-wrapper {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 10px;
    }

    .main-title {
      color: var(--heading-green);
      font-size: 30px;
      font-weight: 600;
      text-transform: uppercase;
      margin: 0;
      letter-spacing: 1px;
    }

    .title-line {
      flex: 1;
      height: 1px;
      background-color: var(--border-color);
    }

    .sub-title {
      color: var(--text-light);
      font-size: 26px;
      font-weight: 300;
      margin: 0 0 20px 0;
      text-transform: uppercase;
    }

    .intro-text {
      color: var(--text-gray);
      font-size: 14px;
      line-height: 1.8;
      margin-bottom: 40px;
    }

    .intro-text p {
      margin-bottom: 15px;
    }

    .intro-text a {
      color: var(--heading-green);
      text-decoration: none;
      font-weight: 600;
    }

    /* Form Styles */
    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 25px;
    }

    .form-row {
      display: flex;
      gap: 20px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .form-group label {
      font-size: 13px;
      color: var(--text-dark);
      margin-bottom: 8px;
      font-weight: 600;
    }

    .form-control {
      border: 1px solid var(--border-color);
      padding: 12px 15px;
      font-size: 14px;
      font-family: var(--font-family);
      color: var(--text-dark);
      background-color: #fff;
      border-radius: 2px;
      outline: none;
      transition: border-color 0.2s;
    }

    .form-control:focus {
      border-color: var(--heading-green);
    }

    select.form-control {
      appearance: none;
      background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23686868%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
      background-repeat: no-repeat;
      background-position: right 15px top 50%;
      background-size: 10px auto;
    }

    .form-row.three-col .col-city { flex: 2; }
    .form-row.three-col .col-state { flex: 1; }
    .form-row.three-col .col-zip { flex: 1; }

    .char-count {
      font-size: 11px;
      color: var(--text-light);
      margin-top: 5px;
      text-align: right;
    }

    .radio-group-label {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-dark);
      margin-bottom: 15px;
    }

    .radio-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .radio-item {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 13px;
      color: var(--text-gray);
      cursor: pointer;
    }

    .radio-item input[type="radio"] {
      margin: 0;
      cursor: pointer;
    }

    textarea.form-control {
      resize: vertical;
      min-height: 150px;
    }

    .submit-btn {
      background-color: var(--heading-green);
      color: #fff;
      border: none;
      padding: 15px 40px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      border-radius: 3px;
      align-self: flex-start;
      transition: background-color 0.2s;
    }

    .submit-btn:hover {
      background-color: var(--primary);
    }

    /* Right Column - Sidebar */
    .sidebar {
      display: flex;
      flex-direction: column;
      gap: 30px;
    }

    .customer-btn {
      display: block;
      background-color: var(--heading-green);
      color: #fff;
      text-align: center;
      padding: 15px;
      text-decoration: none;
      font-weight: 600;
      font-size: 14px;
      border-radius: 3px;
      transition: background-color 0.2s;
    }

    .customer-btn:hover {
      background-color: var(--primary);
    }

    .map-placeholder {
      width: 100%;
      height: 300px;
      background-color: #eaeaea;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-light);
      font-size: 14px;
      border: 1px solid var(--border-color);
    }

    .locations-list {
      display: flex;
      flex-direction: column;
    }

    .location-item {
      text-align: left;
    }

    .location-title {
      color: var(--heading-green);
      font-size: 16px;
      font-weight: 600;
      margin: 0 0 5px 0;
    }

    .location-address {
      color: var(--text-gray);
      font-size: 13px;
      line-height: 1.6;
      margin: 0 0 5px 0;
    }

    .location-phone {
      color: var(--text-gray);
      font-size: 13px;
      margin: 0;
    }

    .location-phone span {
      color: var(--heading-green);
    }

    .location-divider {
      text-align: center;
      margin: 25px 0;
      position: relative;
    }

    .location-divider::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      height: 1px;
      background-color: var(--border-color);
      z-index: 1;
    }

    .location-divider span {
      display: inline-block;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid var(--border-color);
      background-color: #fff;
      position: relative;
      z-index: 2;
    }

    /* Responsive */
    @media (max-width: 992px) {
      .comp-contact-grid {
        grid-template-columns: 1fr;
      }
      
      .main-title {
        font-size: 24px;
        white-space: normal;
      }
      
      .sub-title {
        font-size: 20px;
      }
    }

    @media (max-width: 768px) {
      .form-row {
        flex-direction: column;
        gap: 25px;
      }
      
      .form-row.three-col {
        flex-direction: column;
      }
      
      .submit-btn {
        width: 100%;
      }
      
      .comp-contact-main {
        padding: 40px 15px;
      }
    }
  </style>

  <div class="comp-contact-grid">
    <!-- Left Column: Form -->
    <div class="contact-form-area">
      <div class="contact-header">
        <div class="title-wrapper">
          <h1 class="main-title">CONTACT [COMPANY NAME] PEST CONTROL</h1>
          <div class="title-line"></div>
        </div>
        <h2 class="sub-title">CALL [PHONE NUMBER] – WE ARE HERE TO HELP.</h2>
        
        <div class="intro-text">
          <p>A real [Company Name] team member will answer the phone from 7 am to 5:30 pm Eastern time Monday to Friday and 8 am to noon on Saturday.</p>
          <p>After hours or if you are at work and don't want your boss to know please use the form below to tell us a bit more about your needs. For simple questions, check out the <a href="#">frequently asked questions page</a>.</p>
          <p>We are happy to visit your home or business and give you a <a href="#">free consultation</a> on your problem and what we suggest for it.</p>
        </div>
      </div>

      <form class="contact-form">
        <div class="form-row">
          <div class="form-group">
            <label for="firstName">First Name *</label>
            <input type="text" id="firstName" class="form-control" required>
          </div>
          <div class="form-group">
            <label for="lastName">Last Name *</label>
            <input type="text" id="lastName" class="form-control" required>
          </div>
        </div>

        <div class="form-group">
          <label for="email">Email *</label>
          <input type="email" id="email" class="form-control" required>
        </div>

        <div class="form-group">
          <label for="phone">Phone</label>
          <input type="tel" id="phone" class="form-control">
        </div>

        <div class="form-group">
          <label for="address">Street Address *</label>
          <input type="text" id="address" class="form-control" required>
        </div>

        <div class="form-row three-col">
          <div class="form-group col-city">
            <label for="city">City *</label>
            <input type="text" id="city" class="form-control" required>
          </div>
          <div class="form-group col-state">
            <label for="state">State *</label>
            <select id="state" class="form-control" required>
              <option value="">- Select State -</option>
              <option value="MA">Massachusetts</option>
              <option value="RI">Rhode Island</option>
            </select>
          </div>
          <div class="form-group col-zip">
            <label for="zip">Zip *</label>
            <input type="text" id="zip" class="form-control" required maxlength="5">
            <div class="char-count">5 of 5 Character(s) left</div>
          </div>
        </div>

        <div class="form-group">
          <div class="radio-group-label">Select a Free Consultation for</div>
          <div class="radio-list">
            <label class="radio-item"><input type="radio" name="consultation" value="residential"> Pest Control (Residential)</label>
            <label class="radio-item"><input type="radio" name="consultation" value="commercial"> Pest Control (Commercial)</label>
            <label class="radio-item"><input type="radio" name="consultation" value="termite"> Termite, Wood Destroying Insects, Fungus</label>
            <label class="radio-item"><input type="radio" name="consultation" value="mosquito"> Mosquito and Tick Control</label>
            <label class="radio-item"><input type="radio" name="consultation" value="bedbug"> Bed Bug</label>
            <label class="radio-item"><input type="radio" name="consultation" value="lawn"> Lawn and Tree Care</label>
            <label class="radio-item"><input type="radio" name="consultation" value="plant"> Plant Health Care</label>
          </div>
        </div>

        <div class="form-group">
          <label for="message">Message *</label>
          <textarea id="message" class="form-control" required></textarea>
        </div>

        <button type="submit" class="submit-btn">Send</button>
      </form>
    </div>

    <!-- Right Column: Sidebar -->
    <div class="sidebar">
      <a href="#" class="customer-btn">Existing Customer? Click Here</a>
      
      <!-- Map Placeholder (Visible primarily on mobile layout in original, but fits here structurally) -->
      <div class="map-placeholder">
        [ Interactive Map Embed ]
      </div>

      <div class="locations-list">
        <div class="location-item">
          <h3 class="location-title">[Company Name], Inc.</h3>
          <p class="location-address">123 Main Street, Suite 100<br>[City Name], MA 01234-5678</p>
          <p class="location-phone">Phone: <span>[Phone Number]</span></p>
        </div>
        
        <div class="location-divider"><span></span></div>
        
        <div class="location-item">
          <h3 class="location-title">[Company Name] – [City Name 2]</h3>
          <p class="location-address">456 Secondary Rd.<br>[City Name 2], MA 02345</p>
          <p class="location-phone">Phone: <span>[Phone Number 2]</span></p>
        </div>
        
        <div class="location-divider"><span></span></div>
        
        <div class="location-item">
          <h3 class="location-title">[Company Name] – [City Name 3]</h3>
          <p class="location-address">789 Tertiary Ave, Unit 5<br>[City Name 3], MA 03456</p>
          <p class="location-phone">Phone: <span>[Phone Number 3]</span></p>
        </div>
      </div>
    </div>
  </div>
</div>
```

```html
<div class="comp-navigation-bar">
  <style>
    .comp-navigation-bar {
      --bg-color: #ffffff;
      --text-color: #444444;
      --hover-color: #719430;
      --accent-color: #bd9b57;
      --border-color: #e1e1e1;
      --font-family: 'open sans', sans-serif;
      
      background-color: var(--bg-color);
      border-top: 1px solid var(--border-color);
      border-bottom: 1px solid var(--border-color);
      font-family: var(--font-family);
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    }

    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 15px 20px;
    }

    .nav-logo {
      display: flex;
      flex-direction: column;
      text-decoration: none;
    }

    .nav-logo-tagline {
      font-size: 12px;
      color: var(--hover-color);
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 2px;
    }

    .nav-logo-main {
      font-size: 28px;
      font-weight: 700;
      color: var(--hover-color);
      letter-spacing: -1px;
    }

    .nav-logo-main span {
      color: #d4a017; /* Approximate gold color from logo */
    }

    .nav-links {
      display: flex;
      gap: 25px;
      align-items: center;
    }

    .nav-links a {
      color: var(--text-color);
      text-decoration: none;
      font-size: 15px;
      font-weight: 600;
      transition: color 0.2s;
    }

    .nav-links a:hover, .nav-links a.active {
      color: var(--hover-color);
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .icon-btn {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--text-color);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 5px;
    }

    .icon-btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    .icon-btn:hover {
      color: var(--hover-color);
    }

    .nav-phone {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--accent-color);
      font-size: 22px;
      font-weight: 600;
      text-decoration: none;
    }

    .nav-phone svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }

    .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 10px;
    }

    .mobile-menu-btn span {
      display: block;
      width: 25px;
      height: 3px;
      background-color: var(--text-color);
      margin: 5px 0;
      transition: 0.3s;
    }

    @media (max-width: 992px) {
      .nav-links, .nav-actions .icon-btn {
        display: none;
      }
      .mobile-menu-btn {
        display: block;
      }
      .nav-phone {
        font-size: 18px;
      }
      .nav-phone svg {
        width: 20px;
        height: 20px;
        fill: var(--hover-color);
      }
      .nav-phone {
        color: var(--hover-color);
      }
    }
  </style>

  <div class="nav-container">
    <a href="#" class="nav-logo">
      <span class="nav-logo-tagline">More Than Know-How</span>
      <span class="nav-logo-main">[Company]<span>Name</span></span>
    </a>

    <nav class="nav-links">
      <a href="#">Our Services</a>
      <a href="#">Service Areas</a>
      <a href="#">About Us</a>
      <a href="#">Resources</a>
      <a href="#" class="active">Contact</a>
    </nav>

    <div class="nav-actions">
      <button class="icon-btn" aria-label="User Account">
        <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
      </button>
      <button class="icon-btn" aria-label="Search">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      </button>
      <a href="tel:[Phone Number]" class="nav-phone">
        <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
        [Phone Number]
      </a>
      <button class="mobile-menu-btn" aria-label="Menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </div>
</div>
```

```html
<div class="comp-team-banner">
  <style>
    .comp-team-banner {
      --bg-green: #4d8c40;
      --btn-green: #719430;
      --text-dark: #333333;
      --text-gray: #686868;
      --font-family: 'open sans', sans-serif;
      
      background-color: var(--bg-green);
      padding: 40px 20px;
      font-family: var(--font-family);
    }

    .banner-inner {
      max-width: 1000px;
      margin: 0 auto;
      background-color: #ffffff;
      padding: 30px 40px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 30px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    }

    .banner-content {
      flex: 1;
    }

    .banner-title {
      color: var(--text-dark);
      font-size: 18px;
      font-weight: 600;
      margin: 0 0 8px 0;
    }

    .banner-text {
      color: var(--text-gray);
      font-size: 14px;
      margin: 0;
      line-height: 1.5;
    }

    .banner-btn {
      background-color: var(--btn-green);
      color: #ffffff;
      text-decoration: none;
      padding: 12px 30px;
      font-size: 14px;
      font-weight: 600;
      border-radius: 3px;
      white-space: nowrap;
      transition: background-color 0.2s;
    }

    .banner-btn:hover {
      background-color: #5a7a26; /* Slightly darker green */
    }

    @media (max-width: 768px) {
      .banner-inner {
        flex-direction: column;
        text-align: center;
        padding: 25px 20px;
      }
      
      .banner-btn {
        width: 100%;
        box-sizing: border-box;
      }
    }
  </style>

  <div class="banner-inner">
    <div class="banner-content">
      <h3 class="banner-title">Meet the [Company Name] Team</h3>
      <p class="banner-text">Prior to every service visit you will receive an email notification and picture showing you who will be coming and what their credentials are.</p>
    </div>
    <a href="#" class="banner-btn">Meet the Team</a>
  </div>
</div>
```

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-dark: #101709;
      --text-gray: #808080;
      --text-white: #ffffff;
      --hover-green: #4d8c40;
      --border-dark: #333333;
      --font-family: 'open sans', sans-serif;
      
      background-color: var(--bg-dark);
      color: var(--text-gray);
      font-family: var(--font-family);
      padding: 60px 20px 20px;
      font-size: 13px;
      line-height: 1.6;
    }

    .footer-grid {
      max-width: 1200px;
      margin: 0 auto 40px;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 40px;
    }

    .footer-col h4 {
      color: var(--text-white);
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin: 0 0 20px 0;
    }

    .footer-col ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .footer-col li {
      margin-bottom: 12px;
    }

    .footer-col a {
      color: var(--text-gray);
      text-decoration: none;
      transition: color 0.2s;
    }

    .footer-col a:hover {
      color: var(--hover-green);
    }

    .footer-col p {
      margin: 0 0 10px 0;
    }
    
    .footer-col p em {
      font-style: italic;
      color: #a0a0a0;
    }

    .footer-bottom {
      max-width: 1200px;
      margin: 0 auto;
      border-top: 1px solid var(--border-dark);
      padding-top: 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 20px;
    }

    .footer-copyright {
      flex: 1;
      min-width: 250px;
    }

    .footer-links {
      display: flex;
      gap: 15px;
      flex-wrap: wrap;
    }

    .footer-links a {
      color: var(--text-gray);
      text-decoration: none;
    }
    
    .footer-links a:hover {
      color: var(--hover-green);
    }

    .footer-links span {
      color: var(--border-dark);
    }

    .footer-social {
      display: flex;
      gap: 15px;
      align-items: center;
    }

    .footer-social a {
      color: var(--text-gray);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: color 0.2s;
    }

    .footer-social a:hover {
      color: var(--text-white);
    }

    .footer-social svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    .chat-widget-btn {
      background-color: #7a00df; /* Purple from tokens */
      color: white;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      border: none;
      cursor: pointer;
      position: fixed;
      bottom: 20px;
      right: 20px;
      box-shadow: 0 4px 10px rgba(0,0,0,0.3);
      z-index: 1000;
    }
    
    .chat-widget-btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    
    .scroll-top-btn {
      background-color: #222;
      color: #888;
      width: 30px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: none;
      cursor: pointer;
      position: fixed;
      bottom: 70px;
      right: 25px;
      border-radius: 3px;
      z-index: 999;
    }

    @media (max-width: 992px) {
      .footer-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .footer-grid {
        grid-template-columns: 1fr;
        gap: 30px;
      }
      
      .footer-bottom {
        flex-direction: column;
        text-align: center;
        justify-content: center;
      }
      
      .footer-links {
        justify-content: center;
      }
    }
  </style>

  <div class="footer-grid">
    <div class="footer-col">
      <h4>OUR SERVICES</h4>
      <ul>
        <li><a href="#">Pest Control</a></li>
        <li><a href="#">- Ant Control & Extermination</a></li>
        <li><a href="#">- Cockroach Removal, Extermination, and Control</a></li>
        <li><a href="#">- Spider Removal & Extermination</a></li>
        <li><a href="#">- Stinging Insect Control</a></li>
        <li><a href="#">Termite Treatment and Control</a></li>
        <li><a href="#">Mosquito and Tick Control</a></li>
        <li><a href="#">Mice & Rodent Control</a></li>
        <li><a href="#">Lawn Care and Plant Health Care</a></li>
      </ul>
    </div>
    
    <div class="footer-col">
      <h4>ABOUT [COMPANY NAME]</h4>
      <ul>
        <li><a href="#">About Us</a></li>
        <li><a href="#">Customer Reviews</a></li>
        <li><a href="#">The [Company Name] Team</a></li>
        <li><a href="#">Guarantee</a></li>
      </ul>
    </div>
    
    <div class="footer-col">
      <h4>CONTACT US</h4>
      <ul>
        <li><a href="#" style="color: var(--text-white); font-weight: 600;">Contact</a></li>
        <li><a href="#">Terms of Use</a></li>
        <li><a href="#">Privacy Policy</a></li>
        <li><a href="#">SMS Terms of Use</a></li>
        <li><a href="#">Sitemap</a></li>
      </ul>
    </div>
    
    <div class="footer-col">
      <h4>COVERING EASTERN MASSACHUSETTS & CAPE COD FROM OUR LOCAL OFFICES</h4>
      <p><em>Covering Metro Boston Area</em><br>
      123 Main Street, Suite 100, [City Name], MA 01234-5678<br>
      Phone: [Phone Number]</p>
      
      <p><em>Covering the South Shore</em><br>
      456 Secondary Rd., Unit 5 [City Name 2], MA 02345-6789<br>
      Phone: [Phone Number 2]</p>
      
      <p><em>Covering the Upper Cape</em><br>
      789 Tertiary Ave, [City Name 3], MA 03456-7890<br>
      Phone: [Phone Number 3]</p>
    </div>
  </div>

  <div class="footer-bottom">
    <div class="footer-copyright">
      © Copyright 2026 - [Company Name] Pest Control Inc., [City Name], MA
    </div>
    
    <div class="footer-links">
      <a href="#">Our Services</a> <span>|</span>
      <a href="#">Service Areas</a> <span>|</span>
      <a href="#">About Us</a> <span>|</span>
      <a href="#">Resources</a> <span>|</span>
      <a href="#">Contact</a>
    </div>
    
    <div class="footer-social">
      <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z"/></svg></a>
      <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg></a>
      <a href="#" aria-label="Twitter"><svg viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.05c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/></svg></a>
      <a href="#" aria-label="Pinterest"><svg viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.35

---

## Page: Desktop-Dark.Png

<!-- RECONSTRUCTION FAILED: Gemini blocked: unknown -->

---

## Page: Desktop-Light.Png

<!-- RECONSTRUCTION FAILED: Gemini blocked: unknown -->

---

## Page: Full-Page.Png

<!-- RECONSTRUCTION FAILED: Gemini blocked: unknown -->

---

## Page: Greenhow-Com-Logo.Png

### Header Logo
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** trust-building, navigation
- **Tags:** logo, brand-identity, two-tone, typography
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-header-logo">
  <style>
    .comp-header-logo {
      /* Design Tokens */
      --color-primary: #4d8c40;
      --color-accent: #bd9b57;
      
      display: inline-flex;
      flex-direction: column;
      align-items: flex-start;
      font-family: system-ui, -apple-system, 'Arial', sans-serif;
      user-select: none;
      text-decoration: none;
    }
    
    .comp-header-logo .logo-slogan {
      color: var(--color-primary);
      font-size: 15px;
      font-weight: 800;
      letter-spacing: 0.5px;
      margin-left: 3px;
      margin-bottom: -4px;
      text-transform: capitalize;
    }
    
    .comp-header-logo .logo-brand {
      font-size: 52px;
      font-weight: 900;
      /* Using heavy system fonts to approximate the thick, slightly condensed original logo font */
      font-family: 'Arial Black', 'Impact', system-ui, sans-serif;
      letter-spacing: -1.5px;
      line-height: 1;
    }
    
    .comp-header-logo .brand-primary {
      color: var(--color-primary);
    }
    
    .comp-header-logo .brand-accent {
      color: var(--color-accent);
    }

    @media (max-width: 768px) {
      .comp-header-logo .logo-slogan {
        font-size: 13px;
        margin-bottom: -2px;
      }
      .comp-header-logo .logo-brand {
        font-size: 42px;
      }
    }
  </style>
  
  <div class="logo-slogan">[Company Slogan]</div>
  <div class="logo-brand">
    <span class="brand-primary">[Brand]</span><span class="brand-accent">Name</span>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary: #4d8c40`, `--color-accent: #bd9b57`
- Typography: Heavy font weights (800, 900), tight letter-spacing (-1.5px) to match visual density.

---

## Page: Hero.Png

### Split Background Hero
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen, trust-building
- **Tags:** split-background, hero-section, cta-button, trust-badges, responsive
- **Reusability:** high

```html
<div class="comp-split-hero">
  <style>
    .comp-split-hero {
      --primary: #4d8c40;
      --text-white: #ffffff;
      --overlay-color: rgba(16, 23, 9, 0.45);
      --font-sans: 'open sans', system-ui, -apple-system, sans-serif;
      --radius-sm: 5px;
      
      position: relative;
      width: 100%;
      min-height: 650px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-sans);
      overflow: hidden;
      background-color: #101709;
    }

    .comp-split-hero__bg-container {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: flex;
      z-index: 1;
    }

    .comp-split-hero__bg-left,
    .comp-split-hero__bg-right {
      flex: 1;
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
    }

    /* Placeholders representing the 'before' (stressed) and 'after' (happy) states */
    .comp-split-hero__bg-left {
      background-image: url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200&auto=format&fit=crop');
      background-position: center right;
    }

    .comp-split-hero__bg-right {
      background-image: url('https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1200&auto=format&fit=crop');
      background-position: center left;
    }

    .comp-split-hero__overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: var(--overlay-color);
      z-index: 2;
    }

    .comp-split-hero__content {
      position: relative;
      z-index: 3;
      text-align: center;
      color: var(--text-white);
      max-width: 1100px;
      padding: 60px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 24px;
    }

    .comp-split-hero__subhead {
      font-size: 26px;
      font-weight: 600;
      line-height: 32.5px;
      margin: 0;
      text-shadow: 0 2px 4px rgba(0,0,0,0.5);
    }

    .comp-split-hero__headline {
      font-size: 70px;
      font-weight: 700;
      line-height: 77px;
      margin: 0;
      text-shadow: 0 2px 8px rgba(0,0,0,0.6);
    }

    .comp-split-hero__features {
      display: flex;
      gap: 40px;
      justify-content: center;
      flex-wrap: wrap;
      margin-top: 16px;
      margin-bottom: 24px;
    }

    .comp-split-hero__feature {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 20px;
      font-weight: 600;
      text-shadow: 0 1px 3px rgba(0,0,0,0.5);
    }

    .comp-split-hero__feature svg {
      width: 18px;
      height: 18px;
      fill: none;
      stroke: var(--text-white);
      stroke-width: 2.5;
      filter: drop-shadow(0 1px 2px rgba(0,0,0,0.5));
    }

    .comp-split-hero__cta {
      display: inline-block;
      background-color: var(--primary);
      color: var(--text-white);
      padding: 16px 32px;
      font-size: 18px;
      font-weight: 600;
      text-decoration: none;
      border-radius: var(--radius-sm);
      transition: background-color 0.2s ease, transform 0.2s ease;
      box-shadow: 0 4px 6px rgba(0,0,0,0.2);
    }

    .comp-split-hero__cta:hover {
      background-color: #3e7333;
      transform: translateY(-2px);
    }

    @media (max-width: 992px) {
      .comp-split-hero__headline {
        font-size: 50px;
        line-height: 55px;
      }
      .comp-split-hero__subhead {
        font-size: 22px;
        line-height: 28px;
      }
    }

    @media (max-width: 768px) {
      .comp-split-hero {
        min-height: 500px;
      }
      
      .comp-split-hero__bg-container {
        flex-direction: column;
      }
      
      .comp-split-hero__bg-left {
        display: none; /* Simplify background on small screens to ensure text readability */
      }
      
      .comp-split-hero__bg-right {
        background-position: center;
      }

      .comp-split-hero__headline {
        font-size: 40px;
        line-height: 46px;
      }
      
      .comp-split-hero__subhead {
        font-size: 18px;
        line-height: 24px;
      }

      .comp-split-hero__features {
        flex-direction: column;
        gap: 16px;
        align-items: center;
      }
      
      .comp-split-hero__content {
        padding: 40px 20px;
      }
    }
  </style>
  
  <div class="comp-split-hero__bg-container">
    <div class="comp-split-hero__bg-left" aria-hidden="true"></div>
    <div class="comp-split-hero__bg-right" aria-hidden="true"></div>
  </div>
  
  <div class="comp-split-hero__overlay"></div>
  
  <div class="comp-split-hero__content">
    <p class="comp-split-hero__subhead">Effective, Efficient, and Environmentally Friendly</p>
    <h1 class="comp-split-hero__headline">Residential & Commercial [Service Type] Services in [Service Area]</h1>
    
    <div class="comp-split-hero__features">
      <div class="comp-split-hero__feature">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle></svg>
        Prompt
      </div>
      <div class="comp-split-hero__feature">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle></svg>
        Prepared
      </div>
      <div class="comp-split-hero__feature">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle></svg>
        Professional
      </div>
    </div>
    
    <a href="#consultation" class="comp-split-hero__cta">Get a Free Consultation</a>
  </div>
</div>
```

---

## Page: Home

<!-- RECONSTRUCTION FAILED: Gemini blocked: unknown -->

---

## Page: Mobile-Dark.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary: #719430;
      --bg: #ffffff;
      font-family: 'open sans', sans-serif;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px 20px;
      background-color: var(--bg);
      border-bottom: 1px solid #e1e1e1;
    }
    .comp-header .logo {
      font-size: 24px;
      font-weight: 700;
      color: var(--primary);
      display: flex;
      flex-direction: column;
      line-height: 1;
    }
    .comp-header .logo span {
      font-size: 12px;
      color: #686868;
      font-weight: 400;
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
      stroke: var(--primary);
      fill: none;
      stroke-width: 2;
    }
  </style>
  <div class="logo">
    <span>More Than Know-How</span>
    GreenHow
  </div>
  <div class="actions">
    <button class="icon-btn" aria-label="Call us">
      <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09

---

## Page: Mobile-Light.Png

<!-- RECONSTRUCTION FAILED: Gemini blocked: unknown -->

---

## Page: Nav.Png

### Main Navigation Bar
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** desktop-nav, tap-to-call, sticky-potential
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-main-navigation">
  <style>
    .comp-main-navigation {
      --font-sans: 'open sans', sans-serif;
      --color-text-link: #808080;
      --color-text-hover: #4d8c40;
      --color-icon: #686868;
      --color-accent: #bd9a57;
      --color-white: #ffffff;
      
      font-family: var(--font-sans);
      display: flex;
      align-items: center;
      justify-content: flex-start;
      padding: 20px 0;
      background-color: var(--color-white);
      width: 100%;
    }

    .comp-main-navigation .nav-list {
      display: flex;
      list-style: none;
      margin: 0;
      padding: 0;
      gap: 32px;
    }

    .comp-main-navigation .nav-link {
      text-decoration: none;
      color: var(--color-text-link);
      font-size: 16px;
      font-weight: 600;
      transition: color 0.2s ease;
      white-space: nowrap;
    }

    .comp-main-navigation .nav-link:hover {
      color: var(--color-text-hover);
    }

    .comp-main-navigation .nav-actions {
      display: flex;
      align-items: center;
      margin-left: 45px;
      gap: 24px;
    }

    .comp-main-navigation .icon-button {
      background: none;
      border: none;
      padding: 0;
      cursor: pointer;
      color: var(--color-icon);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: color 0.2s ease;
    }

    .comp-main-navigation .icon-button:hover {
      color: var(--color-text-hover);
    }

    .comp-main-navigation .icon-button svg {
      width: 22px;
      height: 22px;
    }

    .comp-main-navigation .phone-cta {
      display: flex;
      align-items: center;
      text-decoration: none;
      gap: 12px;
      margin-left: 16px;
      transition: opacity 0.2s ease;
    }
    
    .comp-main-navigation .phone-cta:hover {
      opacity: 0.8;
    }

    .comp-main-navigation .phone-icon-wrapper {
      background-color: var(--color-accent);
      color: var(--color-white);
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .comp-main-navigation .phone-icon-wrapper svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    .comp-main-navigation .phone-number {
      color: var(--color-accent);
      font-size: 26px;
      font-weight: 600;
      white-space: nowrap;
    }

    @media (max-width: 1024px) {
      .comp-main-navigation {
        flex-wrap: wrap;
        justify-content: center;
        gap: 20px;
      }
      .comp-main-navigation .nav-actions {
        margin-left: 0;
      }
    }
    
    @media (max-width: 768px) {
      .comp-main-navigation .nav-list {
        display: none;
      }
    }
  </style>

  <ul class="nav-list">
    <li><a href="#" class="nav-link">Our Services</a></li>
    <li><a href="#" class="nav-link">Service Areas</a></li>
    <li><a href="#" class="nav-link">About Us</a></li>
    <li><a href="#" class="nav-link">Resources</a></li>
    <li><a href="#" class="nav-link">Contact</a></li>
  </ul>

  <div class="nav-actions">
    <button class="icon-button" aria-label="User Profile">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
    </button>
    <button class="icon-button" aria-label="Search">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
    </button>
    <a href="tel:[Phone]" class="phone-cta">
      <span class="phone-icon-wrapper">
        <svg viewBox="0 0 24 24">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
      </span>
      <span class="phone-number">[Phone]</span>
    </a>
  </div>
</div>
```

---

## Page: Other

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --primary: #4d8c40;
      --text-light: #ffffff;
      --overlay: rgba(16, 23, 9, 0.6);
      font-family: 'Open Sans', system-ui, -apple-system, sans-serif;
      position: relative;
      background-image: url('/images/hero-pest-control.jpg');
      background-size: cover;
      background-position: center;
      padding: 120px 20px;
      text-align: center;
      color: var(--text-light);
    }
    .comp-hero::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: var(--overlay);
      z-index: 1;
    }
    .comp-hero-content {
      position: relative;
      z-index: 2;
      max-width: 900px;
      margin: 0 auto;
    }
    .comp-hero h2 {
      font-size: 22px;
      font-weight: 600;
      margin-bottom: 10px;
    }
    .comp-hero h1 {
      font-size: 50px;
      font-weight: 700;
      line-height: 1.2;
      margin-bottom: 30px;
    }
    .comp-hero-features {
      display: flex;
      justify-content: center;
      gap: 30px;
      margin-bottom: 40px;
      flex-wrap: wrap;
    }
    .comp-hero-feature {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 18px;
      font-weight: 600;
    }
    .comp-hero-feature svg {
      width: 20px;
      height: 20px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
    }
    .comp-hero-btn {
      display: inline-block;
      background-color: var(--primary);
      color: var(--text-light);
      padding: 15px 30px;
      border-radius: 5px;
      text-decoration: none;
      font-size: 18px;
      font-weight: 600;
      transition: background-color 0.3s;
    }
    .comp-hero-btn

---

## Page: Privacy

<!-- RECONSTRUCTION FAILED: Gemini blocked: unknown -->

---

## Page: Reviews

<!-- RECONSTRUCTION FAILED: Gemini blocked: unknown -->

---

## Page: Services

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** mobile-responsive, sticky-bar, tap-to-call
- **Reusability:** high

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary: #4d8c40;
      --accent: #bd9b57;
      --text-dark: #333333;
      --text-gray: #686868;
      --bg-white: #ffffff;
      --font-sans: 'Open Sans', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      background-color: var(--bg-white);
      border-bottom: 1px solid #e1e1e1;
      position: relative;
      z-index: 100;
    }

    .comp-header__container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .comp-header__logo {
      display: flex;
      flex-direction: column;
      text-decoration: none;
    }

    .comp-header__logo-top {
      font-size: 12px;
      font-weight: 700;
      color: var(--primary);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      line-height: 1;
    }

    .comp-header__logo-bottom {
      font-size: 32px;
      font-weight: 800;
      color: var(--primary);
      line-height: 1;
      letter-spacing: -1px;
    }

    .comp-header__logo-bottom span {
      color: var(--accent);
    }

    .comp-header__nav {
      display: none;
    }

    .comp-header__actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .comp-header__icon-btn {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--text-dark);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 5px;
    }

    .comp-header__icon-btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    .comp-header__phone {
      display: none;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: var(--accent);
      font-size: 22px;
      font-weight: 600;
    }

    .comp-header__phone svg {
      width: 24px;
      height: 24px;
      fill: var(--accent);
    }

    .comp-header__hamburger {
      display: block;
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
    }

    .comp-header__hamburger span {
      display: block;
      width: 25px;
      height: 3px;
      background-color: var(--text-dark);
      margin: 5px 0;
      border-radius: 2px;
    }

    @media (min-width: 1024px) {
      .comp-header__container {
        padding: 20px;
      }

      .comp-header__nav {
        display: flex;
        gap: 25px;
        align-items: center;
      }

      .comp-header__nav-link {
        text-decoration: none;
        color: var(--text-dark);
        font-size: 16px;
        font-weight: 600;
        transition: color 0.3s ease;
      }

      .comp-header__nav-link:hover {
        color: var(--primary);
      }

      .comp-header__phone {
        display: flex;
      }

      .comp-header__hamburger {
        display: none;
      }

      .comp-header__mobile-phone-icon {
        display: none;
      }
    }
  </style>

  <div class="comp-header__container">
    <a href="#" class="comp-header__logo">
      <span class="comp-header__logo-top">More Than Know-How</span>
      <span class="comp-header__logo-bottom">Green<span>How</span></span>
    </a>

    <nav class="comp-header__nav">
      <a href="#" class="comp-header__nav-link">Our Services</a>
      <a href="#" class="comp-header__nav-link">Service Areas</a>
      <a href="#" class="comp-header__nav-link">About Us</a>
      <a href="#" class="comp-header__nav-link">Resources</a>
      <a href="#" class="comp-header__nav-link">Contact</a>
    </nav>

    <div class="comp-header__actions">
      <button class="comp-header__icon-btn comp-header__nav" aria-label="User Account">
        <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
      </button>
      <button class="comp-header__icon-btn comp-header__nav" aria-label="Search">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      </button>
      
      <a href="tel:617-964-4733" class="comp-header__icon-btn comp-header__mobile-phone-icon" aria-label="Call Us">
        <svg viewBox="0 0 24 24" style="fill: var(--primary);"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
      </a>

      <a href="tel:617-964-4733" class="comp-header__phone">
        <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
        617-964-4733
      </a>

      <button class="comp-header__hamburger" aria-label="Menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </div>
</div>
```

### Breadcrumbs
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** breadcrumbs, desktop-only-alignment
- **Reusability:** high

```html
<div class="comp-breadcrumbs">
  <style>
    .comp-breadcrumbs {
      --text-gray: #808080;
      --border-color: #e1e1e1;
      --font-sans: 'Open Sans', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      border-bottom: 1px solid var(--border-color);
      padding: 12px 20px;
      background-color: #ffffff;
    }

    .comp-breadcrumbs__container {
      max-width: 1200px;
      margin: 0 auto;
      text-align: center;
      font-size: 12px;
      color: var(--text-gray);
    }

    .comp-breadcrumbs__link {
      color: var(--text-gray);
      text-decoration: none;
    }

    .comp-breadcrumbs__link:hover {
      text-decoration: underline;
    }

    @media (min-width: 1024px) {
      .comp-breadcrumbs__container {
        text-align: right;
      }
    }
  </style>

  <div class="comp-breadcrumbs__container">
    You are here: <a href="#" class="comp-breadcrumbs__link">Home</a> / Services
  </div>
</div>
```

### Services Hero
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** education
- **Tags:** text-center, intro-section
- **Reusability:** medium

```html
<div class="comp-services-hero">
  <style>
    .comp-services-hero {
      --accent: #bd9b57;
      --text-dark: #101709;
      --text-gray: #686868;
      --font-sans: 'Open Sans', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      padding: 60px 20px;
      background-color: #ffffff;
      text-align: center;
    }

    .comp-services-hero__container {
      max-width: 900px;
      margin: 0 auto;
    }

    .comp-services-hero__title {
      font-size: 36px;
      font-weight: 600;
      color: var(--accent);
      margin-bottom: 30px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .comp-services-hero__subtitle {
      font-size: 18px;
      font-weight: 600;
      color: var(--text-dark);
      line-height: 1.5;
      margin-bottom: 30px;
      text-transform: uppercase;
    }

    .comp-services-hero__text {
      font-size: 16px;
      font-weight: 400;
      color: var(--text-gray);
      line-height: 1.8;
      max-width: 800px;
      margin: 0 auto;
    }

    @media (min-width: 768px) {
      .comp-services-hero {
        padding: 80px 20px;
      }
      .comp-services-hero__title {
        font-size: 50px;
      }
      .comp-services-hero__subtitle {
        font-size: 22px;
      }
      .comp-services-hero__text {
        font-size: 18px;
      }
    }
  </style>

  <div class="comp-services-hero__container">
    <h1 class="comp-services-hero__title">Our Services</h1>
    <h2 class="comp-services-hero__subtitle">
      Pest Control, Lawn Health Care, Termite Control, and Tick and Mosquito Control Services with offices in Newton, Plymouth, and Hyannis, Massachusetts
    </h2>
    <p class="comp-services-hero__text">
      At [Company Name], we provide comprehensive lawn and pest control services in eastern Massachusetts. Our expert team ensures your yard stays lush and pest-free, with effective, eco-friendly treatments. Backed by a money-back guarantee, we're dedicated to keeping your home and property safe and beautiful. Explore our services below.
    </p>
  </div>
</div>
```

### Service Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, navigation
- **Tags:** 2-column, service-cards
- **Reusability:** high

```html
<div class="comp-service-grid">
  <style>
    .comp-service-grid {
      --primary: #719430;
      --text-dark: #101709;
      --text-gray: #686868;
      --border-color: #e1e1e1;
      --font-sans: 'Open Sans', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      padding: 0 20px 60px;
      background-color: #ffffff;
    }

    .comp-service-grid__container {
      max-width: 1200px;
      margin: 0 auto;
      border-top: 1px solid var(--border-color);
      border-bottom: 1px solid var(--border-color);
      padding: 60px 0;
      display: grid;
      grid-template-columns: 1fr;
      gap: 40px;
    }

    .comp-service-grid__item {
      display: flex;
      flex-direction: column;
    }

    .comp-service-grid__title {
      font-size: 26px;
      font-weight: 600;
      color: var(--text-dark);
      margin-bottom: 20px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .comp-service-grid__subtitle {
      font-size: 18px;
      font-weight: 600;
      color: var(--text-dark);
      margin-bottom: 20px;
      line-height: 1.4;
      text-transform: uppercase;
    }

    .comp-service-grid__text {
      font-size: 16px;
      color: var(--text-gray);
      line-height: 1.8;
      margin-bottom: 20px;
      flex-grow: 1;
    }

    .comp-service-grid__link {
      font-size: 14px;
      color: var(--primary);
      text-decoration: none;
      font-weight: 600;
      transition: opacity 0.3s ease;
    }

    .comp-service-grid__link:hover {
      opacity: 0.8;
    }

    @media (min-width: 768px) {
      .comp-service-grid__container {
        grid-template-columns: 1fr 1fr;
        gap: 60px;
      }
    }
  </style>

  <div class="comp-service-grid__container">
    <div class="comp-service-grid__item">
      <h3 class="comp-service-grid__title">Pest Control Services</h3>
      <h4 class="comp-service-grid__subtitle">Comprehensive Pest and Exterminator Services Based in Newton, Plymouth, and Hyannis, MA</h4>
      <p class="comp-service-grid__text">
        Our business depends on solving your pest problems efficiently, effectively, and with the least risk to anything except the target pest. We have been a leader in Integrated Pest Management, the combination of different techniques & strategies to control pests, since we started.
      </p>
      <a href="#" class="comp-service-grid__link">Learn More</a>
    </div>

    <div class="comp-service-grid__item">
      <h3 class="comp-service-grid__title">Lawn and Plant Health Care</h3>
      <h4 class="comp-service-grid__subtitle">Comprehensive Lawn Fertility Services Based in Newton, MA</h4>
      <p class="comp-service-grid__text">
        We offer customized lawn and plant health care programs tailored to your specific needs. Starting with a site analysis and soil test, we determine what your soil requires for a lush, productive lawns and ornamental plants. You provide sunlight and water, and we handle the rest.
      </p>
      <a href="#" class="comp-service-grid__link">Learn More</a>
    </div>
  </div>
</div>
```

### Service Areas Hub
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** local-seo, navigation
- **Tags:** grid, dropdown-style, local
- **Reusability:** medium

```html
<div class="comp-service-areas">
  <style>
    .comp-service-areas {
      --accent: #bd9b57;
      --text-dark: #101709;
      --bg-btn: #e1e1e1;
      --font-sans: 'Open Sans', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      padding: 60px 20px;
      background-color: #ffffff;
      text-align: center;
    }

    .comp-service-areas__container {
      max-width: 1000px;
      margin: 0 auto;
    }

    .comp-service-areas__title {
      font-size: 36px;
      font-weight: 600;
      color: var(--accent);
      margin-bottom: 40px;
      text-transform: uppercase;
      letter-spacing: 1px;
      line-height: 1.2;
    }

    .comp-service-areas__grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
      text-align: left;
    }

    .comp-service-areas__btn {
      background-color: var(--bg-btn);
      color: var(--text-dark);
      padding: 15px 20px;
      font-size: 18px;
      font-weight: 600;
      text-decoration: none;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-radius: 2px;
      transition: background-color 0.3s ease;
    }

    .comp-service-areas__btn:hover {
      background-color: #d1d1d1;
    }

    .comp-service-areas__btn svg {
      width: 12px;
      height: 12px;
      fill: currentColor;
    }

    @media (min-width: 768px) {
      .comp-service-areas__title {
        font-size: 50px;
        margin-bottom: 60px;
      }
      .comp-service-areas__grid {
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
      }
    }
  </style>

  <div class="comp-service-areas__container">
    <h2 class="comp-service-areas__title">Eastern Massachusetts Service Areas</h2>
    
    <div class="comp-service-areas__grid">
      <a href="#" class="comp-service-areas__btn">
        South Shore
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </a>
      <a href="#" class="comp-service-areas__btn">
        North West of Boston
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </a>
      <a href="#" class="comp-service-areas__btn">
        Metro Boston
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </a>
      <a href="#" class="comp-service-areas__btn">
        Metro West
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </a>
      <a href="#" class="comp-service-areas__btn">
        South West of Boston
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </a>
      <a href="#" class="comp-service-areas__btn">
        North Shore
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </a>
      <a href="#" class="comp-service-areas__btn">
        Cape Cod
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, trust-building, local-seo
- **Tags:** dark-theme, multi-column, social-links, floating-chat
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-dark: #101709;
      --text-white: #ffffff;
      --text-gray: #e1e1e1;
      --text-muted: #999999;
      --border-color: #333333;
      --chat-bg: #7a00df;
      --font-sans: 'Open Sans', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      background-color: var(--bg-dark);
      color: var(--text-gray);
      padding: 60px 20px 20px;
      position: relative;
    }

    .comp-footer__container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-footer__grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 40px;
      margin-bottom: 60px;
    }

    .comp-footer__col-title {
      color: var(--text-white);
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      margin-bottom: 20px;
      letter-spacing: 1px;
    }

    .comp-footer__list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .comp-footer__list li {
      margin-bottom: 12px;
    }

    .comp-footer__link {
      color: var(--text-gray);
      text-decoration: none;
      font-size: 13px;
      transition: color 0.3s ease;
      display: flex;
      align-items: flex-start;
    }

    .comp-footer__link:hover {
      color: var(--text-white);
    }

    .comp-footer__link-bullet {
      margin-right: 8px;
      color: var(--text-muted);
    }

    .comp-footer__address-block {
      margin-bottom: 20px;
      font-size: 13px;
      line-height: 1.6;
    }

    .comp-footer__address-title {
      font-style: italic;
      margin-bottom: 5px;
      display: block;
    }

    .comp-footer__bottom {
      border-top: 1px solid var(--border-color);
      padding-top: 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 15px;
      font-size: 11px;
      color: var(--text-muted);
      text-align: center;
    }

    .comp-footer__bottom-links {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
    }

    .comp-footer__bottom-links a {
      color: var(--text-muted);
      text-decoration: none;
    }

    .comp-footer__bottom-links a:hover {
      color: var(--text-white);
    }

    .comp-footer__bottom-links span {
      color: var(--border-color);
    }

    .comp-footer__social {
      display: flex;
      gap: 15px;
    }

    .comp-footer__social a {
      color: var(--text-muted);
      transition: color 0.3s ease;
    }

    .comp-footer__social a:hover {
      color: var(--text-white);
    }

    .comp-footer__social svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }

    .comp-footer__chat-btn {
      position: fixed;
      bottom: 20px;
      right: 20px;
      width: 50px;
      height: 50px;
      background-color: var(--chat-bg);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      box-shadow: 0 4px 10px rgba(0,0,0,0.3);
      cursor: pointer;
      z-index: 1000;
      border: none;
    }

    .comp-footer__chat-btn svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }

    @media (min-width: 768px) {
      .comp-footer__grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (min-width: 1024px) {
      .comp-footer__grid {
        grid-template-columns: repeat(4, 1fr);
      }
      .comp-footer__bottom {
        flex-direction: row;
        justify-content: space-between;
        text-align: left;
      }
    }
  </style>

  <div class="comp-footer__container">
    <div class="comp-footer__grid">
      
      <div>
        <h4 class="comp-footer__col-title">Our Services</h4>
        <ul class="comp-footer__list">
          <li><a href="#" class="comp-footer__link">Pest Control</a></li>
          <li><a href="#" class="comp-footer__link"><span class="comp-footer__link-bullet">&middot;</span> Ant Control & Extermination</a></li>
          <li><a href="#" class="comp-footer__link"><span class="comp-footer__link-bullet">&middot;</span> Cockroach Removal, Extermination, and Control</a></li>
          <li><a href="#" class="comp-footer__link"><span class="comp-footer__link-bullet">&middot;</span> Spider Removal & Extermination</a></li>
          <li><a href="#" class="comp-footer__link"><span class="comp-footer__link-bullet">&middot;</span> Stinging Insect Control</a></li>
          <li><a href="#" class="comp-footer__link">Termite Treatment and Control</a></li>
          <li><a href="#" class="comp-footer__link">Mosquito and Tick Control</a></li>
          <li><a href="#" class="comp-footer__link">Mice & Rodent Control</a></li>
          <li><a href="#" class="comp-footer__link">Lawn Care and Plant Health Care</a></li>
        </ul>
      </div>

      <div>
        <h4 class="comp-footer__col-title">About [Company]</h4>
        <ul class="comp-footer__list">
          <li><a href="#" class="comp-footer__link">About Us</a></li>
          <li><a href="#" class="comp-footer__link">Customer Reviews</a></li>
          <li><a href="#" class="comp-footer__link">The [Company] Team</a></li>
          <li><a href="#" class="comp-footer__link">Guarantee</a></li>
        </ul>
      </div>

      <div>
        <h4 class="comp-footer__col-title">Contact Us</h4>
        <ul class="comp-footer__list">
          <li><a href="#" class="comp-footer__link">Contact</a></li>
          <li><a href="#" class="comp-footer__link">Terms of Use</a></li>
          <li><a href="#" class="comp-footer__link">Privacy Policy</a></li>
          <li><a href="#" class="comp-footer__link">SMS Terms of Use</a></li>
          <li><a href="#" class="comp-footer__link">Sitemap</a></li>
        </ul>
      </div>

      <div>
        <h4 class="comp-footer__col-title">Covering Eastern Massachusetts & Cape Cod From Our Local Offices</h4>
        
        <div class="comp-footer__address-block">
          <span class="comp-footer__address-title">Covering Metro Boston Area</span>
          225 Riverview Ave, Suite B3, Auburndale, MA 02466-1369<br>
          Phone: (617) 964-4733
        </div>
        
        <div class="comp-footer__address-block">
          <span class="comp-footer__address-title">Covering the South Shore</span>
          6 Resnik Rd, Unit 105 Plymouth, MA 02360-5380<br>
          Phone: (508) 927-4968
        </div>
        
        <div class="comp-footer__address-block">
          <span class="comp-footer__address-title">Covering the Upper Cape</span>
          100 Independence Way, Hyannis, MA 02601-1898<br>
          Phone: (508) 419-7677
        </div>
      </div>

    </div>

    <div class="comp-footer__bottom">
      <div>&copy; Copyright 2026 - [Company] Pest Control Inc., Newton, MA</div>
      
      <div class="comp-footer__bottom-links">
        <a href="#">Our Services</a> <span>|</span>
        <a href="#">Service Areas</a> <span>|</span>
        <a href="#">About Us</a> <span>|</span>
        <a href="#">Resources</a> <span>|</span>
        <a href="#">Contact</a>
      </div>

      <div class="comp-footer__social">
        <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z"/></svg></a>
        <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85c.15-3.23 1.66-4.77 4.92-4.92C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07c-4.27.2-6.78 2.71-6.98 6.98C0 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.27 2.71 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.27-.2 6.78-2.71 6.98-6.98C23.99 15.67 24 15.26 24 12s-.01-3.67-.07-4.95c-.2-4.27-2.71-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1018.16 12 6.16 6.16 0 0012 5.84zm0 10.16A4 4 0 1116 12a4 4 0 01-4 4zm7.85-11.4a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/></svg></a>
        <a href="#" aria-label="Twitter"><svg viewBox="0 0 24 24"><path d="M24 4.56a9.83 9.83 0 01-2.83.77 4.93 4.93 0 002.16-2.72 9.86 9.86 0 01-3.13 1.2 4.93 4.93 0 00-8.38 4.48A13.98 13.98 0 011.67 3.15a4.93 4.93 0 001.52 6.57 4.9 4.9 0 01-2.23-.62v.06a4.93 4.93 0 003.95 4.83 4.92 4.92 0 01-2.22.08 4.93 4.93 0 004.6 3.42A9.87 9.87 0 010 19.54a13.94 13.94 0 007.55 2.21c9.06 0 14.01-7.5 14.01-14.01v-.64A10.02 10.02 0 0024 4.56z"/></svg></a>
        <a href="#" aria-label="Pinterest"><svg viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.624 0 12.017 0z"/></svg></a>
      </div>
    </div>
  </div>

  <button class="comp-footer__chat-btn" aria-label="Open Chat">
    <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 10H6v-2h12v2zm0-3H6V7h12v2z"/></svg>
  </button>
</div>
```

---

## Page: Tablet-Dark.Png

<!-- RECONSTRUCTION FAILED: Gemini blocked: unknown -->

---

## Page: Tablet-Light.Png

<!-- RECONSTRUCTION FAILED: Gemini blocked: unknown -->

---

## Page: Terms

<!-- RECONSTRUCTION FAILED: Gemini blocked: unknown -->

---

## Page: Wide-Dark.Png

<!-- RECONSTRUCTION FAILED: Gemini blocked: unknown -->

---

## Page: Wide-Light.Png

<!-- RECONSTRUCTION FAILED: Gemini blocked: unknown -->