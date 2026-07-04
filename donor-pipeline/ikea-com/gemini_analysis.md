# Reconstructed assets for ikea-com (56 pages)

## Page: About

```html
<div class="comp-utility-header">
  <style>
    .comp-utility-header {
      --bg: #111111;
      --text: #ffffff;
      --font: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      font-family: var(--font);
      font-size: 12px;
      padding: 8px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .comp-utility-header .left,
    .comp-utility-header .right {
      display: flex;
      align-items: center;
      gap: 24px;
    }
    .comp-utility-header .item {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }
    .comp-utility-header .item:hover {
      text-decoration: underline;
    }
    .comp-utility-header svg {
      width: 16px;
      height: 16px;
    }
    @media (max-width: 768px) {
      .comp-utility-header {
        padding: 8px 16px;
      }
      .comp-utility-header .left .text-long { display: none; }
      .comp-utility-header .left::after { content: "EN"; }
      .comp-utility-header .right { gap: 16px; }
      .comp-utility-header .right .store-text { display: none; }
    }
  </style>
  <div class="left">
    <div class="item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
      <span class="text-long">US | English</span>
    </div>
  </div>
  <div class="right">
    <div class="item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
      <span>[Zip Code]</span>
    </div>
    <div class="item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
      <span class="store-text">[City, State]</span>
    </div>
  </div>
</div>
```

```html
<div class="comp-main-header">
  <style>
    .comp-main-header {
      --bg: #ffffff;
      --text: #111111;
      --search-bg: #f5f5f5;
      --border: #dfdfdf;
      --brand-blue: #0058a3;
      --brand-yellow: #ffdb00;
      --font: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      font-family: var(--font);
      padding: 16px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 32px;
      border-bottom: 1px solid var(--border);
    }
    .comp-main-header .logo {
      width: 90px;
      height: 36px;
      background-color: var(--brand-blue);
      color: var(--brand-yellow);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 900;
      font-size: 24px;
      letter-spacing: -1px;
      border-radius: 2px;
      text-decoration: none;
    }
    .comp-main-header .nav-links {
      display: flex;
      gap: 24px;
      font-size: 14px;
      font-weight: 700;
    }
    .comp-main-header .nav-links a {
      color: var(--text);
      text-decoration: none;
    }
    .comp-main-header .nav-links a:hover {
      text-decoration: underline;
    }
    .comp-main-header .search-container {
      flex: 1;
      max-width: 600px;
      position: relative;
    }
    .comp-main-header .search-input {
      width: 100%;
      background-color: var(--search-bg);
      border: none;
      border-radius: 64px;
      padding: 16px 48px;
      font-size: 16px;
      font-family: var(--font);
      outline: none;
      box-sizing: border-box;
    }
    .comp-main-header .search-input:focus {
      background-color: var(--border);
    }
    .comp-main-header .search-icon {
      position: absolute;
      left: 16px;
      top: 50%;
      transform: translateY(-50%);
      width: 20px;
      height: 20px;
      color: #484848;
    }
    .comp-main-header .camera-icon {
      position: absolute;
      right: 16px;
      top: 50%;
      transform: translateY(-50%);
      width: 20px;
      height: 20px;
      color: #484848;
      cursor: pointer;
    }
    .comp-main-header .actions {
      display: flex;
      align-items: center;
      gap: 24px;
    }
    .comp-main-header .action-item {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      color: var(--text);
      text-decoration: none;
      font-size: 14px;
      font-weight: 700;
    }
    .comp-main-header .action-item svg {
      width: 24px;
      height: 24px;
    }
    .comp-main-header .mobile-menu {
      display: none;
    }
    @media (max-width: 1024px) {
      .comp-main-header .nav-links { display: none; }
      .comp-main-header .action-item span { display: none; }
    }
    @media (max-width: 768px) {
      .comp-main-header {
        flex

---

## Page: Blog

```html
<div class="comp-utility-promo">
  <style>
    .comp-utility-promo {
      --bg-dark: #111111;
      --text-light: #ffffff;
      --bg-light: #ffffff;
      --text-dark: #111111;
      --accent-blue: #0058a3;
      --border-color: #dfdfdf;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .comp-utility-promo .utility-bar {
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 8px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      font-weight: 700;
    }
    .comp-utility-promo .utility-left,
    .comp-utility-promo .utility-right {
      display: flex;
      align-items: center;
      gap: 24px;
    }
    .comp-utility-promo .utility-item {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }
    .comp-utility-promo .utility-item svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-utility-promo .utility-item:hover {
      text-decoration: underline;
    }
    .comp-utility-promo .promo-banner {
      background-color: var(--bg-light);
      padding: 16px 24px;
      display: flex;
      justify-content: center;
      border-bottom: 1px solid var(--border-color);
    }
    .comp-utility-promo .promo-content {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      max-width: 1200px;
      width: 100%;
    }
    .comp-utility-promo .promo-icon {
      color: var(--accent-blue);
      flex-shrink: 0;
      margin-top: 2px;
    }
    .comp-utility-promo .promo-icon svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .comp-utility-promo .promo-text {
      font-size: 14px;
      color: var(--text-dark);
      line-height: 1.5;
    }
    .comp-utility-promo .promo-text a {
      color: var(--text-dark);
      text-decoration: underline;
      font-weight: 400;
    }
    .comp-utility-promo .promo-text a:hover {
      text-decoration: none;
    }
    .comp-utility-promo .promo-subtext {
      font-size: 12px;
      color: #484848;
      margin-top: 4px;
    }
    .comp-utility-promo .promo-subtext a {
      color: #484848;
    }
    @media (max-width: 768px) {
      .comp-utility-promo .utility-bar {
        padding: 8px 16px;
      }
      .comp-utility-promo .utility-left span {
        display: none; /* Hide "US | English" text on mobile if needed, but screenshot shows it. Let's keep it. */
      }
      .comp-utility-promo .promo-banner {
        padding: 16px;
      }
    }
  </style>

  <div class="utility-bar">
    <div class="utility-left">
      <div class="utility-item">
        <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
        <span>US | English</span>
      </div>
    </div>
    <div class="utility-right">
      <div class="utility-item">
        <svg viewBox="0 0 24 24"><path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>
        <span>75201</span>
      </div>
      <div class="utility-item">
        <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
        <span>University Park, TX</span>
      </div>
    </div>
  </div>

  <div class="promo-banner">
    <div class="promo-content">
      <div class="promo-icon">
        <svg viewBox="0 0 24 24"><path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z"/></svg>
      </div>
      <div class="promo-text-container">
        <div class="promo-text">
          <a href="#">Save up to 50% at the [Company Name] Summer Sale</a><br>
          <a href="#">Shop online and in-store thru 7/2/26</a>
        </div>
        <div class="promo-subtext">
          <a href="#">See full Terms and Conditions.</a>
        </div>
      </div>
    </div>
  </div>
</div>
```

```html
<div class="comp-page-hero">
  <style>
    .comp-page-hero {
      --text-main: #111111;
      --text-muted: #484848;
      --bg-yellow: #ffdb00;
      --btn-bg: #111111;
      --btn-text: #ffffff;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 40px 24px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-page-hero .header-section {
      margin-bottom: 32px;
    }
    .comp-page-hero h1 {
      font-size: 40px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 16px 0;
      line-height: 1.2;
    }
    .comp-page-hero p.subtitle {
      font-size: 16px;
      color: var(--text-muted);
      margin: 0;
      max-width: 600px;
      line-height: 1.5;
    }
    .comp-page-hero .hero-container {
      position: relative;
      width: 100%;
      display: flex;
      flex-direction: column;
    }
    .comp-page-hero .hero-image {
      width: 100%;
      height: auto;
      display: block;
      object-fit: cover;
      aspect-ratio: 16 / 9;
    }
    .comp-page-hero .hero-content-box {
      background-color: var(--bg-yellow);
      padding: 48px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }
    .comp-page-hero .hero-content-box h2 {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 16px 0;
      line-height: 1.2;
    }
    .comp-page-hero .hero-content-box p {
      font-size: 14px;
      color: var(--text-main);
      margin: 0 0 32px 0;
      line-height: 1.5;
    }
    .comp-page-hero .btn-primary {
      background-color: var(--btn-bg);
      color: var(--btn-text);
      padding: 12px 24px;
      border-radius: 64px;
      text-decoration: none;
      font-weight: 700;
      font-size: 14px;
      display: inline-block;
      border: none;
      cursor: pointer;
    }
    .comp-page-hero .btn-primary:hover {
      background-color: #333333;
    }

    @media (min-width: 768px) {
      .comp-page-hero .hero-container {
        flex-direction: row;
      }
      .comp-page-hero .hero-image {
        width: 100%;
        height: 500px;
      }
      .comp-page-hero .hero-content-box {
        position: absolute;
        right: 0;
        top: 0;
        bottom: 0;
        width: 40%;
        min-width: 350px;
        justify-content: center;
      }
    }
    @media (max-width: 767px) {
      .comp-page-hero {
        padding: 24px 16px;
      }
      .comp-page-hero h1 {
        font-size: 32px;
      }
      .comp-page-hero .hero-content-box {
        padding: 32px 24px;
      }
      .comp-page-hero .hero-content-box h2 {
        font-size: 24px;
      }
    }
  </style>

  <div class="header-section">
    <h1>[Company Name] [Region] Newsroom</h1>
    <p class="subtitle">Welcome to the [Company Name] [Region] Newsroom, here you'll find our latest news and related press material.</p>
  </div>

  <div class="hero-container">
    <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1600" alt="Two people looking at a computer screen" class="hero-image">
    <div class="hero-content-box">
      <h2>[Company Name] at [Partner Name]: A new way to plan and order</h2>
      <p>A new [Company Name] shopping experience is at select [Partner Name]® stores in Florida and Texas! Design your dream kitchen or storage space with functional furnishings and high-tech appliances – all in one spot.</p>
      <a href="#" class="btn-primary">Learn more</a>
    </div>
  </div>
</div>
```

```html
<div class="comp-news-grid">
  <style>
    .comp-news-grid {
      --text-main: #111111;
      --text-muted: #484848;
      --bg-card: #f5f5f5;
      --bg-pill: #f5f5f5;
      --border-color: #111111;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 40px 24px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-news-grid .section-header {
      margin-bottom: 32px;
    }
    .comp-news-grid h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }
    .comp-news-grid .filters {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }
    .comp-news-grid .filter-pill {
      background-color: var(--bg-pill);
      color: var(--text-main);
      padding: 8px 16px;
      border-radius: 64px;
      font-size: 14px;
      font-weight: 700;
      border: none;
      cursor: pointer;
    }
    .comp-news-grid .filter-pill:hover {
      background-color: #e5e5e5;
    }
    .comp-news-grid .grid-container {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
      margin-bottom: 48px;
    }
    .comp-news-grid .news-card {
      display: flex;
      flex-direction: column;
      background-color: var(--bg-card);
      text-decoration: none;
      color: inherit;
      height: 100%;
    }
    .comp-news-grid .news-card:hover .card-icon {
      background-color: var(--text-main);
      color: #ffffff;
    }
    .comp-news-grid .card-image-wrapper {
      width: 100%;
      aspect-ratio: 4 / 3;
      overflow: hidden;
      background-color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-news-grid .card-image-wrapper img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-news-grid .card-image-wrapper.logo-only img {
      width: 60%;
      height: auto;
      object-fit: contain;
    }
    .comp-news-grid .card-content {
      padding: 32px 24px 24px 24px;
      display: flex;
      flex-direction: column;
      flex-grow: 1;
    }
    .comp-news-grid .card-meta {
      font-size: 12px;
      color: var(--text-muted);
      margin-bottom: 12px;
    }
    .comp-news-grid .card-meta strong {
      color: var(--text-main);
      font-weight: 700;
    }
    .comp-news-grid .card-title {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 12px 0;
      line-height: 1.3;
    }
    .comp-news-grid .card-excerpt {
      font-size: 14px;
      color: var(--text-muted);
      margin: 0 0 32px 0;
      line-height: 1.5;
      flex-grow: 1;
    }
    .comp-news-grid .card-footer {
      display: flex;
      justify-content: flex-start;
      margin-top: auto;
    }
    .comp-news-grid .card-icon {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-main);
      transition: all 0.2s ease;
    }
    .comp-news-grid .card-icon svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .comp-news-grid .load-more-container {
      display: flex;
      justify-content: center;
    }
    .comp-news-grid .btn-outline {
      background-color: transparent;
      color: var(--text-main);
      padding: 12px 32px;
      border-radius: 64px;
      border: 1px solid var(--border-color);
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .comp-news-grid .btn-outline:hover {
      border-width: 2px;
      padding: 11px 31px; /* adjust for border width change */
    }

    @media (min-width: 768px) {
      .comp-news-grid .grid-container {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (min-width: 1024px) {
      .comp-news-grid .grid-container {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    @media (max-width: 767px) {
      .comp-news-grid {
        padding: 24px 16px;
      }
    }
  </style>

  <div class="section-header">
    <h2>Latest news of [Company Name] [Region]</h2>
    <div class="filters">
      <button class="filter-pill">Categories</button>
      <button class="filter-pill">Topics</button>
    </div>
  </div>

  <div class="grid-container">
    <!-- Card 1 -->
    <a href="#" class="news-card">
      <div class="card-image-wrapper logo-only">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Ikea_logo.svg/1200px-Ikea_logo.svg.png" alt="Company Logo">
      </div>
      <div class="card-content">
        <div class="card-meta"><strong>Corporate news</strong> • Retail, Expansion</div>
        <h3 class="card-title">[Company Name] [Region] Opens [Location] on June 26</h3>
        <p class="card-excerpt">[Company Name] [Location] marks the 10th [Company Name] store in Texas, expanding access to affordable home furnishings in the Houston metro area.</p>
        <div class="card-footer">
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
        </div>
      </div>
    </a>

    <!-- Card 2 -->
    <a href="#" class="news-card">
      <div class="card-image-wrapper logo-only">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Ikea_logo.svg/1200px-Ikea_logo.svg.png" alt="Company Logo">
      </div>
      <div class="card-content">
        <div class="card-meta"><strong>Corporate news</strong> • Retail, Expansion</div>
        <h3 class="card-title">[Company Name] [Region] Announces New Store Opening in [Location], New York in Early 2027</h3>
        <p class="card-excerpt">[Company Name] [Region] is pleased to announce plans to open a new store in [Location], New York, in early 2027. The location will mark the fourth [Company Name] store in the state, expanding access to affordable, well-designed home furnishings for customers across Western New York. Located at Walden Galleria Mall, 1 Walden Galleria, [Location], NY 14225, [Company Name] [Location] will bring the [Company Name] experience closer to the many people in the region.</p>
        <div class="card-footer">
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
        </div>
      </div>
    </a>

    <!-- Card 3 -->
    <a href="#" class="news-card">
      <div class="card-image-wrapper">
        <img src="https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&q=80&w=800" alt="Store exterior">
      </div>
      <div class="card-content">
        <div class="card-meta"><strong>Corporate news</strong> • Retail, Expansion</div>
        <h3 class="card-title">[Company Name] expands in [Region] with new [Location] store opening June 18</h3>
        <p class="card-excerpt">This new format store brings the [Company Name] experience closer to Northern Virginia, expanding access to affordable home furnishings for the local community.</p>
        <div class="card-footer">
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
        </div>
      </div>
    </a>

    <!-- Card 4 -->
    <a href="#" class="news-card">
      <div class="card-image-wrapper">
        <img src="https://images.unsplash.com/photo-1573331519317-30b24326bb9a?auto=format&fit=crop&q=80&w=800" alt="Group of people celebrating">
      </div>
      <div class="card-content">
        <div class="card-meta"><strong>Corporate news</strong> • Retail, Equality</div>
        <h3 class="card-title">[Company Name] [Region] celebrates Pride Month with “Celebrate Your Space,” honoring visibility, authenticity, and belonging</h3>
        <p class="card-excerpt">[Company Name] [Region] is celebrating Pride Month with “Celebrate Your Space,” a campaign that invites people to embrace and express themselves authentically, and find pride in the spaces they create. Rooted in [Company Name]’s Better Lives positioning, “Celebrate Your Space” is a call to act boldly, live proudly, and welcome others in, while honoring the LGBTQ+ community’s history, resilience, and contributions and reinforcing [Company Name] [Region]’s commitment to belonging.</p>
        <div class="card-footer">
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
        </div>
      </div>
    </a>

    <!-- Card 5 -->
    <a href="#" class="news-card">
      <div class="card-image-wrapper">
        <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800" alt="Office furniture">
      </div>
      <div class="card-content">
        <div class="card-meta"><strong>Corporate news</strong> • Retail</div>
        <h3 class="card-title">New [Company Name] [Product] Office Storage System Debuts at [Location] Design Week</h3>
        <p class="card-excerpt">[Company Name] [Region] is delighted to announce its second-ever pop-up showroom at Fulton Market Design Days 2026, June 8-10.</p>
        <div class="card-footer">
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
        </div>
      </div>
    </a>

    <!-- Card 6 -->
    <a href="#" class="news-card">
      <div class="card-image-wrapper">
        <img src="https://images.unsplash.com/photo-1567449303183-ae0d6ed1498e?auto=format&fit=crop&q=80&w=800" alt="Store entrance">
      </div>
      <div class="card-content">
        <div class="card-meta"><strong>Corporate news</strong> • Retail</div>
        <h3 class="card-title">[Company Name] [Location] opens new Plan and order point with pick-up on May 27, 2026.</h3>
        <p class="card-excerpt">The new format store will be the second [Company Name] location in the [Location] metro area.</p>
        <div class="card-footer">
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
        </div>
      </div>
    </a>

    <!-- Card 7 -->
    <a href="#" class="news-card">
      <div class="card-image-wrapper">
        <img src="https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&q=80&w=800" alt="Furniture collection">
      </div>
      <div class="card-content">
        <div class="card-meta"><strong>Range news</strong> • Retail, Life at home</div>
        <h3 class="card-title">[Company Name] [Product] launches its tenth edition with designs built around playful functionality</h3>
        <p class="card-excerpt">[Company Name] returns with the tenth edition of [Company Name] [Product] — its most progressive design collection, where pushing the boundaries of Scandinavian design and making it accessible to the many are the same ambition. [Company Name] [Product] 2026 introduces over 40 pieces where everyday function meets unexpected elements of playfulness — from a rotating floor lamp and an inflatable easy chair to furniture and objects that rock, fold, climb and more.</p>
        <div class="card-footer">
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
        </div>
      </div>
    </a>

    <!-- Card 8 -->
    <a href="#" class="news-card">
      <div class="card-image-wrapper">
        <img src="https://images.unsplash.com/photo-1572949645841-094f3a9c4c94?auto=format&fit=crop&q=80&w=800" alt="Map graphic">
      </div>
      <div class="card-content">
        <div class="card-meta"><strong>Corporate news</strong> • Retail, Expansion</div>
        <h3 class="card-title">[Company Name] [Region] announces plans to open a second store in [Location]</h3>
        <p class="card-excerpt">Hej [Location] neighbors – [Company Name] [Location] is coming fall 2026.</p>
        <div class="card-footer">
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
        </div>
      </div>
    </a>

    <!-- Card 9 -->
    <a href="#" class="news-card">
      <div class="card-image-wrapper">
        <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800" alt="Aerial view of store">
      </div>
      <div class="card-content">
        <div class="card-meta"><strong>Corporate news</strong> • Retail, Expansion</div>
        <h3 class="card-title">[Company Name] [Region] to celebrate grand opening of [Company Name] [Location] on May 13</h3>
        <p class="card-excerpt">[Company Name] [Location] marks the ninth [Company Name] store in the Lone Star State.</p>
        <div class="card-footer">
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
        </div>
      </div>
    </a>

    <!-- Card 10 -->
    <a href="#" class="news-card">
      <div class="card-image-wrapper">
        <img src="https://images.unsplash.com/photo-1555529771-835f59fc5efe?auto=format&fit=crop&q=80&w=800" alt="Storefront">
      </div>
      <div class="card-content">
        <div class="card-meta"><strong>Corporate news</strong> • Retail, Expansion</div>
        <h3 class="card-title">[Company Name] [Location] Plan and order point with pick-up opens April 22, 2026</h3>
        <p class="card-excerpt">The new format store will be the second [Company Name] location in the [Location] metro area.</p>
        <div class="card-footer">
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
        </div>
      </div>
    </a>

    <!-- Card 11 -->
    <a href="#" class="news-card">
      <div class="card-image-wrapper">
        <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800" alt="Furniture design">
      </div>
      <div class="card-content">
        <div class="card-meta"><strong>Range news</strong> • Retail, Life at home</div>
        <h3 class="card-title">[Company Name] [Product] 2026</h3>
        <p class="card-excerpt">[Company Name] [Product] is back, previewing three designs from its upcoming tenth edition</p>
        <div class="card-footer">
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
        </div>
      </div>
    </a>

    <!-- Card 12 -->
    <a href="#" class="news-card">
      <div class="card-image-wrapper">
        <img src="https://images.unsplash.com/photo-1572949645841-094f3a9c4c94?auto=format&fit=crop&q=80&w=800" alt="Map graphic">
      </div>
      <div class="card-content">
        <div class="card-meta"><strong>Corporate news</strong> • Retail, Expansion</div>
        <h3 class="card-title">[Company Name] [Region] announces plans to open [Location] location late summer 2026</h3>
        <p class="card-excerpt">[Company Name] [Region] is excited to announce plans for a new store in [Location], Florida, slated to open late summer 2026, marking the sixth location in the state. Located in the University Town Center at 147 N. Cattleman Rd</p>
        <div class="card-footer">
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
        </div>
      </div>
    </a>
  </div>

  <div class="load-more-container">
    <button class="btn-outline">Load 12 more</button>
  </div>
</div>
```

```html
<div class="comp-recalls-grid">
  <style>
    .comp-recalls-grid {
      --text-main: #111111;
      --bg-card: #f5f5f5;
      --bg-image: #ffffff;
      --btn-bg: #111111;
      --btn-text: #ffffff;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 40px 24px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-recalls-grid h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 32px 0;
    }
    .comp-recalls-grid .grid-container {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
      margin-bottom: 48px;
    }
    .comp-recalls-grid .recall-card {
      display: flex;
      flex-direction: column;
      text-decoration: none;
      color: inherit;
      height: 100%;
    }
    .comp-recalls-grid .card-image-wrapper {
      width: 100%;
      aspect-ratio: 4 / 3;
      background-color: var(--bg-image);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .comp-recalls-grid .card-image-wrapper img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }
    .comp-recalls-grid .card-content {
      background-color: var(--bg-card);
      padding: 32px 24px;
      display: flex;
      flex-direction: column;
      flex-grow: 1;
    }
    .comp-recalls-grid .card-title {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 24px 0;
      line-height: 1.4;
      flex-grow: 1;
    }
    .comp-recalls-grid .card-footer {
      display: flex;
      justify-content: flex-start;
    }
    .comp-recalls-grid .icon-circle-black {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: var(--text-main);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s ease;
    }
    .comp-recalls-grid .recall-card:hover .icon-circle-black {
      background-color: #333333;
    }
    .comp-recalls-grid .icon-circle-black svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .comp-recalls-grid .btn-primary {
      background-color: var(--btn-bg);
      color: var(--btn-text);
      padding: 12px 32px;
      border-radius: 64px;
      text-decoration: none;
      font-weight: 700;
      font-size: 14px;
      display: inline-block;
      border: none;
      cursor: pointer;
    }
    .comp-recalls-grid .btn-primary:hover {
      background-color: #333333;
    }

    @media (min-width: 768px) {
      .comp-recalls-grid .grid-container {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    @media (max-width: 767px) {
      .comp-recalls-grid {
        padding: 24px 16px;
      }
    }
  </style>

  <h2>Product Recalls</h2>

  <div class="grid-container">
    <!-- Card 1 -->
    <a href="#" class="recall-card">
      <div class="card-image-wrapper">
        <img src="https://images.unsplash.com/photo-1585237672814-8f85a8118bf6?auto=format&fit=crop&q=80&w=400" alt="Garlic press">
      </div>
      <div class="card-content">
        <h3 class="card-title">[Company Name] recalls the [Product] garlic press due to laceration and ingestion risk</h3>
        <div class="card-footer">
          <div class="icon-circle-black"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
        </div>
      </div>
    </a>

    <!-- Card 2 -->
    <a href="#" class="recall-card">
      <div class="card-image-wrapper">
        <img src="https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&q=80&w=400" alt="Power banks">
      </div>
      <div class="card-content">
        <h3 class="card-title">[Company Name] recalls certain [Product] Power Banks due to fire hazard</h3>
        <div class="card-footer">
          <div class="icon-circle-black"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
        </div>
      </div>
    </a>

    <!-- Card 3 -->
    <a href="#" class="recall-card">
      <div class="card-image-wrapper">
        <img src="https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&q=80&w=400" alt="USB charger">
      </div>
      <div class="card-content">
        <h3 class="card-title">[Company Name] recalls [Product] USB charger due to burn and electric shock hazard</h3>
        <div class="card-footer">
          <div class="icon-circle-black"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
        </div>
      </div>
    </a>
  </div>

  <div>
    <a href="#" class="btn-primary">See more Product Recalls</a>
  </div>
</div>
```

```html
<div class="comp-media-assets">
  <style>
    .comp-media-assets {
      --text-main: #111111;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 40px 24px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-media-assets h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 32px 0;
    }
    .comp-media-assets .grid-container {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }
    .comp-media-assets .asset-card {
      display: flex;
      flex-direction: column;
      text-decoration: none;
      color: inherit;
    }
    .comp-media-assets .card-image-wrapper {
      width: 100%;
      aspect-ratio: 16 / 9;
      overflow: hidden;
    }
    .comp-media-assets .card-image-wrapper img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-media-assets .card-content {
      padding: 16px 0;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .comp-media-assets .card-title {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0;
    }
    .comp-media-assets .card-icon {
      color: var(--text-main);
      display: flex;
    }
    .comp-media-assets .card-icon svg {
      width: 20px;
      height: 20px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .comp-media-assets .asset-card:hover .card-title {
      text-decoration: underline;
    }

    @media (min-width: 768px) {
      .comp-media-assets .grid-container {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    @media (max-width: 767px) {
      .comp-media-assets {
        padding: 24px 16px;
      }
    }
  </style>

  <h2>[Company Name] [Region] news and media assets</h2>

  <div class="grid-container">
    <!-- Card 1 -->
    <a href="#" class="asset-card">
      <div class="card-image-wrapper">
        <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" alt="Corporate building">
      </div>
      <div class="card-content">
        <h3 class="card-title">Corporate news</h3>
        <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
      </div>
    </a>

    <!-- Card 2 -->
    <a href="#" class="asset-card">
      <div class="card-image-wrapper">
        <img src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=800" alt="Product range">
      </div>
      <div class="card-content">
        <h3 class="card-title">Range news

---

## Page: Button-Default-0.Png

### Region & Language Selector
- **Category:** Navigation
- **Position:** footer
- **Conversion Function:** localization
- **Tags:** dark-theme, icon-link, utility-nav, language-selector
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-region-selector">
  <style>
    .comp-region-selector {
      /* Design Tokens */
      --bg-color: #111111;
      --text-color: #ffffff;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      --font-size: 16px;
      --font-weight: 400;
      --icon-size: 24px;
      --gap-icon-text: 12px;
      --gap-text-sep: 10px;
      
      /* Component Container */
      background-color: var(--bg-color);
      display: inline-flex;
      padding: 16px; /* Padding added for standalone visibility */
    }

    .comp-region-selector__link {
      display: flex;
      align-items: center;
      gap: var(--gap-icon-text);
      color: var(--text-color);
      font-family: var(--font-family);
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      text-decoration: none;
      cursor: pointer;
      transition: opacity 0.2s ease;
    }

    .comp-region-selector__link:hover .comp-region-selector__label {
      text-decoration: underline;
    }

    .comp-region-selector__icon {
      width: var(--icon-size);
      height: var(--icon-size);
      fill: currentColor;
      flex-shrink: 0;
    }

    .comp-region-selector__label {
      display: flex;
      align-items: center;
      gap: var(--gap-text-sep);
      line-height: 1;
    }

    .comp-region-selector__sep {
      width: 1px;
      height: 18px;
      background-color: var(--text-color);
      opacity: 0.9;
    }
  </style>
  
  <a href="#" class="comp-region-selector__link" aria-label="Change region or language">
    <svg class="comp-region-selector__icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm1.63 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/>
    </svg>
    <span class="comp-region-selector__label">
      <span>US</span>
      <span class="comp-region-selector__sep" aria-hidden="true"></span>
      <span>English</span>
    </span>
  </a>
</div>
```

---

## Page: Button-Default-1.Png

### Utility Zip Code Indicator
- **Category:** Utility Navigation
- **Position:** Header / Global Navigation
- **Conversion Function:** Navigation, Local SEO
- **Tags:** zip-code, store-selector, icon-text, utility-bar, dark-theme
- **Reusability:** High

**Reconstructed HTML:**
```html
<div class="comp-utility-zip-code">
  <style>
    .comp-utility-zip-code {
      /* Design Tokens */
      --color-text: #ffffff;
      --color-bg: #111111;
      --font-family: 'Noto IKEA', Arial, sans-serif;
      --font-size: 18px;
      --icon-size: 28px;
      --gap: 12px;
      --radius: 4px;

      /* Component Styles */
      display: inline-flex;
      align-items: center;
      gap: var(--gap);
      color: var(--color-text);
      background-color: var(--color-bg);
      font-family: var(--font-family);
      font-size: var(--font-size);
      font-weight: 400;
      line-height: 1.2;
      padding: 8px 12px;
      border-radius: var(--radius);
      cursor: pointer;
      transition: background-color 0.2s ease;
      /* Ensure text rendering is crisp */
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .comp-utility-zip-code:hover {
      /* Subtle hover state based on typical dark mode interactions */
      background-color: #333333; 
    }

    .comp-utility-zip-code svg {
      width: var(--icon-size);
      height: var(--icon-size);
      flex-shrink: 0;
      display: block;
    }

    .comp-utility-zip-code span {
      /* Slight letter spacing adjustment to match screenshot */
      letter-spacing: 0.5px; 
    }
  </style>
  
  <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Truck Body -->
    <path d="M3 9H15V21H12" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    <path d="M3 21V9" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    <path d="M3 21H6" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    <!-- Truck Cab -->
    <path d="M15 13H19L24 18V21H22" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    <path d="M15 21H17" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    <!-- Wheels -->
    <circle cx="9" cy="21" r="3" stroke="currentColor" stroke-width="2"/>
    <circle cx="19.5" cy="21" r="3" stroke="currentColor" stroke-width="2"/>
    <!-- Wheel Hubs -->
    <circle cx="9" cy="21" r="1" fill="currentColor"/>
    <circle cx="19.5" cy="21" r="1" fill="currentColor"/>
  </svg>
  
  <span>02293</span>
</div>
```

---

## Page: Button-Default-2.Png

### Location Zip Button
- **Category:** Navigation
- **Position:** Header
- **Conversion Function:** Utility
- **Tags:** location-selector, header-utility, dark-theme, icon-button
- **Reusability:** High

**Reconstructed HTML:**
```html
<div class="comp-location-zip-button">
  <style>
    .comp-location-zip-button {
      --bg-color: #111111;
      --text-color: #ffffff;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      
      display: inline-flex;
      align-items: center;
      gap: 12px;
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-family);
      padding: 8px 12px;
      cursor: pointer;
      border-radius: 4px;
      transition: opacity 0.2s ease;
      user-select: none;
    }
    
    .comp-location-zip-button:hover {
      opacity: 0.8;
    }

    .comp-location-zip-button svg {
      width: 32px;
      height: 24px;
      flex-shrink: 0;
    }

    .comp-location-zip-button .zip-text {
      font-size: 21px;
      font-weight: 400;
      line-height: 1;
      letter-spacing: 0.5px;
    }
  </style>
  
  <svg viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M2 4H16V16H2V4Z" stroke="currentColor" stroke-width="2"/>
    <path d="M16 8H21L25 13V16H16V8Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="8" cy="17" r="3.5" fill="var(--bg-color)"/>
    <circle cx="8" cy="17" r="2.5" stroke="currentColor" stroke-width="2"/>
    <circle cx="8" cy="17" r="1" fill="currentColor"/>
    <circle cx="20" cy="17" r="3.5" fill="var(--bg-color)"/>
    <circle cx="20" cy="17" r="2.5" stroke="currentColor" stroke-width="2"/>
    <circle cx="20" cy="17" r="1" fill="currentColor"/>
  </svg>
  <span class="zip-text">02293</span>
</div>
```

---

## Page: Button-Default-Medium-0.Png

### Accordion Toggle
- **Category:** Navigation
- **Position:** mid page
- **Conversion Function:** interaction
- **Tags:** accordion, toggle, collapsible, interactive
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-accordion-toggle">
  <style>
    .comp-accordion-toggle {
      /* Design Tokens */
      --color-text: #111111;
      --color-border: #dfdfdf;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      --font-size: 18px;
      --font-weight: 700;
      --line-height: 22.5px;
      --letter-spacing: -0.214286px;
      --padding-y: 24px;
      
      width: 100%;
      font-family: var(--font-family);
      box-sizing: border-box;
    }
    
    .comp-accordion-toggle *, .comp-accordion-toggle *::before, .comp-accordion-toggle *::after {
      box-sizing: inherit;
    }
    
    .comp-accordion-toggle .toggle-button {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: var(--padding-y) 0;
      background: transparent;
      border: none;
      border-top: 1px solid var(--color-border);
      cursor: pointer;
      color: var(--color-text);
      text-align: left;
      outline: none;
      transition: color 0.2s ease;
    }
    
    .comp-accordion-toggle .toggle-button:hover .toggle-text {
      text-decoration: underline;
    }
    
    .comp-accordion-toggle .toggle-button:focus-visible {
      outline: 2px solid var(--color-text);
      outline-offset: 2px;
    }
    
    .comp-accordion-toggle .toggle-text {
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      line-height: var(--line-height);
      letter-spacing: var(--letter-spacing);
      margin: 0;
    }
    
    .comp-accordion-toggle .toggle-icon {
      width: 24px;
      height: 24px;
      fill: currentColor;
      flex-shrink: 0;
      margin-left: 16px;
    }
  </style>
  
  <button class="toggle-button" aria-expanded="true">
    <span class="toggle-text">Kitchen deals and offers</span>
    <svg class="toggle-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M12 8.00001L20.0001 16L18.5859 17.4142L12 10.8284L5.41426 17.4142L4.00005 16L12 8.00001Z"></path>
    </svg>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #111111`, `--color-border: #dfdfdf`
- Spacing: `--padding-y: 24px`
- Typography: `--font-size: 18px`, `--font-weight: 700`, `--line-height: 22.5px`, `--letter-spacing: -0.214286px`

---

## Page: Button-Default-Medium-1.Png

### Accordion Toggle
- **Category:** FAQ Accordion
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** accordion, toggle, expandable, mobile-responsive, interactive
- **Reusability:** high

```html
<div class="comp-accordion-toggle">
  <style>
    .comp-accordion-toggle {
      --color-text-primary: #111111;
      --color-border-light: #dfdfdf;
      --color-bg-surface: #ffffff;
      --font-family-sans: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      
      width: 100%;
      background-color: var(--color-bg-surface);
      font-family: var(--font-family-sans);
    }
    
    .comp-accordion-toggle__button {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: 32px 0;
      background: transparent;
      border: none;
      border-top: 1px solid var(--color-border-light);
      border-bottom: 1px solid var(--color-border-light);
      cursor: pointer;
      text-align: left;
      color: var(--color-text-primary);
      transition: background-color 0.2s ease;
      /* Reset default button styles */
      appearance: none;
      -webkit-appearance: none;
      margin: 0;
    }
    
    /* Prevent double borders if multiple accordions are stacked */
    .comp-accordion-toggle + .comp-accordion-toggle .comp-accordion-toggle__button {
      border-top: none;
    }

    .comp-accordion-toggle__button:hover .comp-accordion-toggle__title {
      text-decoration: underline;
    }

    .comp-accordion-toggle__title {
      font-size: 18px;
      font-weight: 700;
      line-height: 1.4;
      margin: 0;
    }

    .comp-accordion-toggle__icon {
      width: 24px;
      height: 24px;
      flex-shrink: 0;
      margin-left: 16px;
      color: currentColor;
      transition: transform 0.3s ease;
    }
    
    /* State for when accordion is open (optional, for completeness) */
    .comp-accordion-toggle__button[aria-expanded="true"] .comp-accordion-toggle__icon {
      transform: rotate(180deg);
    }

    @media (max-width: 768px) {
      .comp-accordion-toggle__button {
        padding: 24px 0;
      }
      .comp-accordion-toggle__title {
        font-size: 16px;
      }
    }
  </style>
  
  <button class="comp-accordion-toggle__button" aria-expanded="false" type="button">
    <span class="comp-accordion-toggle__title">Discover your kitchen style</span>
    <svg class="comp-accordion-toggle__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <path d="M4.5 8.5L12 16L19.5 8.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </button>
</div>
```

---

## Page: Button-Default-Medium-2.Png

### Accordion Header
- **Category:** FAQ Accordion
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** accordion, collapsible, interactive, mobile-responsive
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-accordion-header">
  <style>
    .comp-accordion-header {
      --color-text: #111111;
      --color-border: #dfdfdf;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      
      width: 100%;
      border-top: 1px solid var(--color-border);
      border-bottom: 1px solid var(--color-border);
      background-color: #ffffff;
      box-sizing: border-box;
    }

    .comp-accordion-header .accordion-trigger {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      padding: 32px 0;
      background: transparent;
      border: none;
      cursor: pointer;
      text-align: left;
      color: var(--color-text);
      font-family: var(--font-family);
      box-sizing: border-box;
      transition: opacity 0.2s ease;
    }

    .comp-accordion-header .accordion-trigger:hover {
      opacity: 0.8;
    }

    .comp-accordion-header .accordion-title {
      font-size: 21px;
      font-weight: 700;
      line-height: 1.5;
      margin: 0;
      padding-right: 24px;
    }

    .comp-accordion-header .accordion-icon-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      flex-shrink: 0;
      color: var(--color-text);
    }

    .comp-accordion-header .accordion-icon {
      width: 100%;
      height: 100%;
      fill: currentColor;
      transition: transform 0.3s ease;
    }

    .comp-accordion-header .accordion-trigger[aria-expanded="true"] .accordion-icon {
      transform: rotate(180deg);
    }

    @media (max-width: 768px) {
      .comp-accordion-header .accordion-trigger {
        padding: 24px 0;
      }
      .comp-accordion-header .accordion-title {
        font-size: 18px;
      }
    }
  </style>
  
  <button class="accordion-trigger" aria-expanded="false">
    <span class="accordion-title">Find a kitchen color that feels like you</span>
    <span class="accordion-icon-wrapper">
      <svg class="accordion-icon" focusable="false" viewBox="0 0 24 24" aria-hidden="true">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M12.0003 15.5996L5.2002 8.79956L6.61441 7.38535L12.0003 12.7712L17.3862 7.38535L18.8004 8.79956L12.0003 15.5996Z"></path>
      </svg>
    </span>
  </button>
</div>
```

---

## Page: Button-Default-Small-0.Png

### [Pause Button Small]
- **Category:** Media Control
- **Position:** Any
- **Conversion Function:** navigation
- **Tags:** button, icon-only, circular, pause, media-control, dark-theme
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-pause-small">
  <style>
    .comp-button-pause-small {
      /* Design Tokens */
      --color-bg-default: #111111; /* from --colour-interactive-primary-bg-default */
      --color-bg-hover: #333333;   /* from --colour-interactive-primary-bg-hover */
      --color-bg-pressed: #000000; /* from --colour-interactive-primary-bg-pressed */
      --color-icon: #ffffff;       /* from neutral.n300 */
      
      /* Component Variables */
      --btn-size: 40px;
      --icon-size: 16px;
      
      display: inline-flex;
    }
    
    .comp-button-pause-small .btn-pause {
      width: var(--btn-size);
      height: var(--btn-size);
      border-radius: 50%;
      background-color: var(--color-bg-default);
      color: var(--color-icon);
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      transition: background-color 0.2s ease-in-out;
      outline-offset: 2px;
    }
    
    .comp-button-pause-small .btn-pause:hover {
      background-color: var(--color-bg-hover);
    }
    
    .comp-button-pause-small .btn-pause:active {
      background-color: var(--color-bg-pressed);
    }
    
    .comp-button-pause-small .btn-pause:focus-visible {
      outline: 2px solid var(--color-bg-default);
    }
    
    .comp-button-pause-small .btn-pause svg {
      width: var(--icon-size);
      height: var(--icon-size);
      fill: currentColor;
      display: block;
    }
  </style>
  
  <button class="btn-pause" aria-label="Pause" type="button">
    <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <rect x="4" y="3" width="3" height="10" />
      <rect x="9" y="3" width="3" height="10" />
    </svg>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--color-bg-default: #111111`, `--color-bg-hover: #333333`, `--color-bg-pressed: #000000`, `--color-icon: #ffffff`
- Shape: `border-radius: 50%` (circular)

---

## Page: Button-Default-Small-1.Png

### Button - Add to Bag
- **Category:** Icon Button
- **Position:** isolated component
- **Conversion Function:** direct-response
- **Tags:** button, icon, add-to-cart, primary-action, circular
- **Reusability:** high

**Reconstructed HTML:**

```html
<div class="comp-button-add-to-bag">
  <style>
    .comp-button-add-to-bag {
      /* Design Tokens */
      --color-primary: #0058a3; /* Interactive Emphasised BG Default */
      --color-primary-hover: rgb(0, 79, 147); /* Interactive Emphasised BG Hover */
      --color-primary-pressed: rgb(0, 62, 114); /* Interactive Emphasised BG Pressed */
      --color-icon: #ffffff;
      --btn-size: 40px;
      --btn-radius: 50%;
      
      display: inline-flex;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
    }

    .comp-button-add-to-bag .action-btn {
      width: var(--btn-size);
      height: var(--btn-size);
      border-radius: var(--btn-radius);
      background-color: var(--color-primary);
      color: var(--color-icon);
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      transition: background-color 0.2s ease, transform 0.1s ease;
      /* Removing default button styles */
      outline: none;
      -webkit-tap-highlight-color: transparent;
    }

    .comp-button-add-to-bag .action-btn:hover {
      background-color: var(--color-primary-hover);
    }

    .comp-button-add-to-bag .action-btn:active {
      background-color: var(--color-primary-pressed);
      transform: scale(0.95);
    }

    .comp-button-add-to-bag .action-btn:focus-visible {
      box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px var(--color-primary);
    }

    .comp-button-add-to-bag .action-btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
      /* Ensure SVG is centered perfectly */
      display: block;
    }
  </style>
  
  <button class="action-btn" aria-label="Add to shopping bag" type="button">
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <!-- Basket Body and Handle -->
      <path d="M12 4C10.3431 4 9 5.34315 9 7V10H4L6.5 19H14V16H8.1L6.6 10H17.4L17.9 12H20.5L19 7H15V7C15 5.34315 13.6569 4 12 4ZM11 7C11 6.44772 11.4477 6 12 6C12.5523 6 13 6.44772 13 7V10H11V7Z" />
      <!-- Plus Sign -->
      <path d="M18 13V16H15V18H18V21H20V18H23V16H20V13H18Z" />
    </svg>
  </button>
</div>
```

---

## Page: Button-Default-Small-2.Png

### Add to Bag Button
- **Category:** Direct-Response
- **Position:** inline
- **Conversion Function:** direct-response
- **Tags:** button, icon-only, add-to-cart, primary-action, circular
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-icon-button-add">
  <style>
    .comp-icon-button-add {
      /* Design Tokens */
      --btn-bg: #0058a3; /* Primary Interactive Emphasised */
      --btn-bg-hover: #004f93;
      --btn-bg-pressed: #003e72;
      --btn-color: #ffffff;
      --btn-size: 40px;
      --icon-size: 24px;
      --transition-speed: 0.2s;
      
      display: inline-block;
    }

    .comp-icon-button-add .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--btn-size);
      height: var(--btn-size);
      border-radius: 50%;
      background-color: var(--btn-bg);
      color: var(--btn-color);
      border: none;
      cursor: pointer;
      padding: 0;
      transition: background-color var(--transition-speed) ease;
      -webkit-tap-highlight-color: transparent;
    }

    .comp-icon-button-add .btn:hover {
      background-color: var(--btn-bg-hover);
    }

    .comp-icon-button-add .btn:active {
      background-color: var(--btn-bg-pressed);
    }

    .comp-icon-button-add .btn:focus-visible {
      outline: 2px solid #111111;
      outline-offset: 2px;
    }

    .comp-icon-button-add .icon {
      width: var(--icon-size);
      height: var(--icon-size);
      fill: currentColor;
      display: block;
    }
  </style>
  
  <button class="btn" aria-label="Add to shopping bag" title="Add to shopping bag">
    <svg class="icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <!-- Handle Top -->
      <path d="M8 7c0-2.21 1.79-4 4-4s4 1.79 4 4v3H8V7zm2 0c0-1.1.9-2 2-2s2 .9 2 2v3h-4V7z"/>
      <!-- Handle Bottom -->
      <path d="M8 12v1c0 2.21 1.79 4 4 4s4-1.79 4-4v-1h-2v1c0 1.1-.9 2-2 2s-2-.9-2-2v-1H8z"/>
      <!-- Rim -->
      <rect x="3" y="10" width="18" height="2"/>
      <!-- Basket Left & Bottom -->
      <path d="M4.5 12L7 19h6v-2H8.6l-1.8-5H4.5z"/>
      <!-- Basket Right Stub -->
      <path d="M19.5 12l-1 2.8h-2.1l.8-2.8h2.3z"/>
      <!-- Plus Sign -->
      <path d="M15 15h2v-2h2v2h2v2h-2v2h-2v-2h-2v-2z"/>
    </svg>
  </button>
</div>
```

---

## Page: Button-Primary-Small-0.Png

### Small Primary Button
- **Category:** Button
- **Position:** Any
- **Conversion Function:** direct-response
- **Tags:** button, primary, small, dark-theme
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-small-primary-button">
  <style>
    .comp-small-primary-button {
      /* Design Tokens */
      --btn-bg: #111111;
      --btn-bg-hover: #333333;
      --btn-bg-pressed: #000000;
      --btn-text: #ffffff;
      --btn-radius: 64px;
      --btn-font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      --btn-font-size: 12px;
      --btn-font-weight: 700;
      --btn-padding-y: 8px;
      --btn-padding-x: 16px;
      --btn-line-height: 1.5;
    }

    .comp-small-primary-button .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--btn-bg);
      color: var(--btn-text);
      border-radius: var(--btn-radius);
      font-family: var(--btn-font-family);
      font-size: var(--btn-font-size);
      font-weight: var(--btn-font-weight);
      padding: var(--btn-padding-y) var(--btn-padding-x);
      border: none;
      cursor: pointer;
      text-decoration: none;
      line-height: var(--btn-line-height);
      transition: background-color 0.2s ease;
      text-align: center;
      /* Ensure text doesn't wrap awkwardly in small buttons */
      white-space: nowrap; 
    }

    .comp-small-primary-button .btn:hover {
      background-color: var(--btn-bg-hover);
    }

    .comp-small-primary-button .btn:active {
      background-color: var(--btn-bg-pressed);
    }
    
    .comp-small-primary-button .btn:focus-visible {
      outline: 2px solid #0058a3;
      outline-offset: 2px;
    }
  </style>
  <button class="btn" type="button">
    Action
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--btn-bg: #111111`, `--btn-text: #ffffff`, `--btn-bg-hover: #333333`
- Spacing: `--btn-padding-y: 8px`, `--btn-padding-x: 16px`
- Typography: `--btn-font-size: 12px`, `--btn-font-weight: 700`
- Border Radius: `--btn-radius: 64px`

---

## Page: Button-Primary-Small-1.Png

### Button Primary Small
- **Category:** CTA
- **Position:** Anywhere
- **Conversion Function:** direct-response
- **Tags:** button, primary, small, dark-theme
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-primary-small">
  <style>
    .comp-button-primary-small {
      /* Colors */
      --btn-bg-default: rgb(17, 17, 17); /* #111111 */
      --btn-bg-hover: rgb(51, 51, 51);   /* #333333 */
      --btn-bg-pressed: rgb(0, 0, 0);    /* #000000 */
      --btn-text-color: #ffffff;
      
      /* Typography */
      --btn-font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      --btn-font-size: 0.875rem; /* 14px */
      --btn-font-weight: 700;
      --btn-line-height: 1.5;
      
      /* Spacing & Shape */
      --btn-padding-y: 0.5rem;  /* 8px */
      --btn-padding-x: 1rem;    /* 16px */
      --btn-min-height: 2rem;   /* 32px */
      --btn-border-radius: 64px; /* Pill shape */
      
      display: inline-flex;
    }

    .comp-button-primary-small .btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--btn-bg-default);
      color: var(--btn-text-color);
      border-radius: var(--btn-border-radius);
      font-family: var(--btn-font-family);
      font-size: var(--btn-font-size);
      font-weight: var(--btn-font-weight);
      line-height: var(--btn-line-height);
      padding: var(--btn-padding-y) var(--btn-padding-x);
      min-height: var(--btn-min-height);
      border: none;
      cursor: pointer;
      text-decoration: none;
      text-align: center;
      transition: background-color 0.2s ease-in-out;
      box-sizing: border-box;
    }

    .comp-button-primary-small .btn-primary:hover {
      background-color: var(--btn-bg-hover);
    }

    .comp-button-primary-small .btn-primary:active {
      background-color: var(--btn-bg-pressed);
    }

    .comp-button-primary-small .btn-primary:focus-visible {
      outline: 2px solid var(--btn-bg-default);
      outline-offset: 2px;
    }
  </style>
  
  <button type="button" class="btn-primary">
    Button text
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--colour-interactive-primary-bg-default: 17, 17, 17`, `--colour-interactive-primary-bg-hover: 51, 51, 51`, `--colour-interactive-primary-bg-pressed: 0, 0, 0`, `--color-neutral-300: #ffffff`
- Spacing: `--space-50: .5rem`, `--space-100: 1rem`
- Typography: `--font-size-75: .875rem`, `font-weight: 700`
- Border Radius: `--radius-full: 64px`

---

## Page: Button-Primary-Small-2.Png

### CTA Button Pill
- **Category:** CTA
- **Position:** any
- **Conversion Function:** direct-response
- **Tags:** button, pill, primary, dark, cta
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-cta-button-pill">
  <style>
    .comp-cta-button-pill {
      /* Design Tokens */
      --btn-bg: #111111; /* primitive.color.neutral.n200 */
      --btn-bg-hover: #333333; /* colour-interactive-primary-bg-hover */
      --btn-text: #ffffff; /* primitive.color.neutral.n300 */
      --btn-font-family: 'Noto IKEA', Arial, sans-serif;
      --btn-font-size: 14px;
      --btn-font-weight: 700;
      --btn-radius: 64px; /* primitive.radius.r4 */
      --btn-padding-y: 12px;
      --btn-padding-x: 24px;
      
      display: inline-block;
    }

    .comp-cta-button-pill .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--btn-bg);
      color: var(--btn-text);
      font-family: var(--btn-font-family);
      font-size: var(--btn-font-size);
      font-weight: var(--btn-font-weight);
      text-decoration: none;
      padding: var(--btn-padding-y) var(--btn-padding-x);
      border-radius: var(--btn-radius);
      border: none;
      cursor: pointer;
      line-height: 1.4;
      white-space: nowrap;
      transition: background-color 0.2s ease-in-out;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .comp-cta-button-pill .btn:hover,
    .comp-cta-button-pill .btn:focus {
      background-color: var(--btn-bg-hover);
      outline: none;
    }
    
    .comp-cta-button-pill .btn:active {
      background-color: #000000; /* colour-interactive-primary-bg-pressed */
    }
  </style>
  
  <a href="#" class="btn">Book a free kitchen appointment</a>
</div>
```

**Design Tokens Used:**
- Colors: `--btn-bg: #111111`, `--btn-text: #ffffff`, `--btn-bg-hover: #333333`
- Spacing: `padding: 12px 24px`
- Typography: `font-family: 'Noto IKEA', Arial, sans-serif`, `font-size: 14px`, `font-weight: 700`
- Border Radius: `border-radius: 64px`

---

## Page: Button-Secondary-Small-0.Png

### Button Secondary Small
- **Category:** Button
- **Position:** Any
- **Conversion Function:** navigation
- **Tags:** button, secondary, small, icon-only, circular
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-secondary-small-wrapper">
  <style>
    .comp-button-secondary-small-wrapper {
      /* Design Tokens */
      --btn-size: 40px;
      --btn-bg: #f5f5f5; /* --colour-interactive-secondary-bg-default */
      --btn-border: #111111; /* --color-neutral-100 */
      --btn-icon: #111111; /* --color-neutral-100 */
      --btn-bg-hover: #dfdfdf; /* --colour-interactive-secondary-bg-hover */
      
      display: inline-block;
    }
    
    .comp-button-secondary-small {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--btn-size);
      height: var(--btn-size);
      border-radius: 50%;
      background-color: var(--btn-bg);
      border: 1px solid var(--btn-border);
      cursor: pointer;
      transition: background-color 0.2s ease;
      padding: 0;
      box-sizing: border-box;
      outline: none;
    }
    
    .comp-button-secondary-small:hover {
      background-color: var(--btn-bg-hover);
    }

    .comp-button-secondary-small:focus-visible {
      box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #0058a3;
    }

    .comp-button-secondary-small svg {
      width: 24px;
      height: 24px;
      fill: var(--btn-icon);
    }
  </style>
  
  <button class="comp-button-secondary-small" aria-label="Next">
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M14.2929 5.29289L21 12L14.2929 18.7071L12.8787 17.2929L17.1716 13H3V11H17.1716L12.8787 6.70711L14.2929 5.29289Z" />
    </svg>
  </button>
</div>
```

---

## Page: Button-Secondary-Small-1.Png

### Circular Icon Button
- **Category:** Navigation
- **Position:** inline
- **Conversion Function:** navigation
- **Tags:** button, icon-only, circular, secondary, arrow
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-circular-icon-button">
  <style>
    .comp-circular-icon-button {
      /* Design Tokens */
      --btn-bg: #f5f5f5; /* --colour-interactive-secondary-bg-default */
      --btn-border: #111111; /* --colour-interactive-primary-bg-default */
      --btn-icon: #111111;
      --btn-size: 40px;
      --btn-hover-bg: #dfdfdf; /* --colour-interactive-secondary-bg-hover */
      --btn-focus-ring: #0058a3; /* --colour-interactive-emphasised-bg-default */
      
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--btn-size);
      height: var(--btn-size);
      border-radius: 50%;
      background-color: var(--btn-bg);
      border: 1px solid var(--btn-border);
      color: var(--btn-icon);
      cursor: pointer;
      transition: background-color 0.2s ease, border-color 0.2s ease;
      padding: 0;
      box-sizing: border-box;
      appearance: none;
      outline: none;
    }

    .comp-circular-icon-button:hover {
      background-color: var(--btn-hover-bg);
    }

    .comp-circular-icon-button:focus-visible {
      outline: 2px solid var(--btn-focus-ring);
      outline-offset: 2px;
    }

    .comp-circular-icon-button svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
      /* Ensure the icon is perfectly centered */
      display: block; 
    }
  </style>
  
  <button class="comp-circular-icon-button" aria-label="Next step">
    <svg focusable="false" viewBox="0 0 24 24" aria-hidden="true">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M14.2929 5.29289L21 12L14.2929 18.7071L12.8787 17.2929L17.1716 13H3V11H17.1716L12.8787 6.70711L14.2929 5.29289Z"></path>
    </svg>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--btn-bg: #f5f5f5`, `--btn-border: #111111`, `--btn-icon: #111111`, `--btn-hover-bg: #dfdfdf`
- Spacing: `width: 40px`, `height: 40px`
- Border Radius: `50%` (circular)

---

## Page: Button-Secondary-Small-2.Png

### Button Secondary Small Icon
- **Category:** Navigation
- **Position:** anywhere
- **Conversion Function:** navigation
- **Tags:** button, icon-only, circular, secondary
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-secondary-small-icon">
  <style>
    .comp-button-secondary-small-icon {
      /* Design Tokens */
      --color-bg-3: #f5f5f5;
      --color-neutral-100: #111111;
      --color-bg-2: #dfdfdf;
      --color-focus: #0058a3;
      
      display: inline-block;
    }

    .comp-button-secondary-small-icon .btn-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: var(--color-bg-3);
      border: 1px solid var(--color-neutral-100);
      color: var(--color-neutral-100);
      cursor: pointer;
      transition: background-color 0.2s ease, border-color 0.2s ease;
      padding: 0;
      box-sizing: border-box;
      outline: none;
      -webkit-tap-highlight-color: transparent;
    }

    .comp-button-secondary-small-icon .btn-icon:hover {
      background-color: var(--color-bg-2);
    }
    
    .comp-button-secondary-small-icon .btn-icon:focus-visible {
      box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px var(--color-focus);
    }

    .comp-button-secondary-small-icon .btn-icon svg {
      width: 20px;
      height: 20px;
      stroke: currentColor;
      stroke-width: 2;
      fill: none;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  </style>
  
  <button class="btn-icon" aria-label="Next">
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <line x1="4" y1="12" x2="20" y2="12"></line>
      <polyline points="14 6 20 12 14 18"></polyline>
    </svg>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--color-bg-3: #f5f5f5`, `--color-neutral-100: #111111`, `--color-bg-2: #dfdfdf`
- Spacing: `width: 40px`, `height: 40px`
- Typography: N/A (Icon only)

---

## Page: Button-Subtle-0.Png

### Navigation Subtle Button
- **Category:** Navigation
- **Position:** Header / Navigation Bar
- **Conversion Function:** navigation
- **Tags:** button, subtle, navigation, link, interactive
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-navigation-subtle-button">
  <style>
    .comp-navigation-subtle-button {
      /* Design Tokens */
      --color-text: #111111;
      --color-bg-hover: #f5f5f5;
      --color-bg-pressed: #dfdfdf;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      --font-size: 14px;
      --font-weight: 700;
      --line-height: 1.5;
      --radius: 64px;
      --spacing-x: 16px;
      --spacing-y: 10px;
      --transition-speed: 0.2s;
      
      display: inline-flex;
    }

    .comp-navigation-subtle-button .subtle-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: var(--spacing-y) var(--spacing-x);
      background-color: transparent;
      color: var(--color-text);
      font-family: var(--font-family);
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      line-height: var(--line-height);
      text-decoration: none;
      border: none;
      border-radius: var(--radius);
      cursor: pointer;
      transition: background-color var(--transition-speed) ease;
      -webkit-appearance: none;
      appearance: none;
    }

    .comp-navigation-subtle-button .subtle-btn:hover,
    .comp-navigation-subtle-button .subtle-btn:focus {
      background-color: var(--color-bg-hover);
      outline: none;
    }

    .comp-navigation-subtle-button .subtle-btn:active {
      background-color: var(--color-bg-pressed);
    }
  </style>
  
  <button class="subtle-btn" type="button">
    Products
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #111111`, `--color-bg-hover: #f5f5f5`, `--color-bg-pressed: #dfdfdf`
- Spacing: `padding: 10px 16px`
- Typography: `font-size: 14px`, `font-weight: 700`, `font-family: 'Noto IKEA', sans-serif`
- Border Radius: `--radius: 64px`

---

## Page: Button-Subtle-1.Png

### Subtle Navigation Button
- **Category:** Navigation
- **Position:** header / navigation bar
- **Conversion Function:** navigation
- **Tags:** button, subtle, text-link, navigation
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-subtle-1">
  <style>
    .comp-button-subtle-1 {
      /* Design Tokens */
      --color-text: #111111;
      --color-text-hover: #111111;
      --font-sans: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      --font-size: 16px;
      --font-weight: 700; /* Appears slightly bold in the crop */
      --line-height: 1.5;
      --padding-y: 8px;
      --padding-x: 12px;
    }

    .comp-button-subtle-1 .subtle-btn {
      color: var(--color-text);
      font-family: var(--font-sans);
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      line-height: var(--line-height);
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      background: transparent;
      border: none;
      padding: var(--padding-y) var(--padding-x);
      margin: 0;
      transition: text-decoration 0.2s ease;
    }

    .comp-button-subtle-1 .subtle-btn:hover,
    .comp-button-subtle-1 .subtle-btn:focus-visible {
      text-decoration: underline;
      color: var(--color-text-hover);
      outline: none;
    }
    
    /* Focus ring for accessibility */
    .comp-button-subtle-1 .subtle-btn:focus-visible {
      outline: 2px solid var(--color-text);
      outline-offset: 2px;
      border-radius: 2px;
    }
  </style>
  
  <button class="subtle-btn" type="button">
    Rooms
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #111111`
- Spacing: `--padding-y: 8px`, `--padding-x: 12px` (estimated for clickable area)
- Typography: `--font-size: 16px`, `--font-weight: 700`, `--font-sans: 'Noto IKEA', system-ui, -apple-system, sans-serif`

---

## Page: Button-Subtle-2.Png

### Subtle Button
- **Category:** Navigation
- **Position:** Header/Nav
- **Conversion Function:** navigation
- **Tags:** button, subtle, text-link, navigation-item
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-subtle-button">
  <style>
    .comp-subtle-button {
      /* Design Tokens */
      --color-text: #111111; /* Neutral 200 */
      --color-bg-hover: #f5f5f5; /* Neutral 600 / Interactive Subtle Hover */
      --color-bg-pressed: #dfdfdf; /* Neutral 400 / Interactive Subtle Pressed */
      --color-focus-ring: #0058a3; /* Accent */
      
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      --font-size: 14px; /* Standard body size */
      --font-weight: 700; /* Bold for navigation items */
      --line-height: 1.5;
      
      --border-radius: 64px; /* Radius Full */
      --padding-y: 8px;
      --padding-x: 16px;
    }

    .comp-subtle-button .btn-subtle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: var(--padding-y) var(--padding-x);
      background-color: transparent;
      color: var(--color-text);
      font-family: var(--font-family);
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      line-height: var(--line-height);
      border: none;
      border-radius: var(--border-radius);
      cursor: pointer;
      text-decoration: none;
      transition: background-color 0.2s ease, color 0.2s ease;
      -webkit-appearance: none;
      -moz-appearance: none;
      appearance: none;
      white-space: nowrap;
    }

    .comp-subtle-button .btn-subtle:hover {
      background-color: var(--color-bg-hover);
    }

    .comp-subtle-button .btn-subtle:active {
      background-color: var(--color-bg-pressed);
    }
    
    .comp-subtle-button .btn-subtle:focus-visible {
      outline: 2px solid var(--color-focus-ring);
      outline-offset: 2px;
    }
  </style>
  
  <button class="btn-subtle" type="button">
    Deals
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #111111`, `--color-bg-hover: #f5f5f5`, `--color-bg-pressed: #dfdfdf`
- Spacing: `--padding-y: 8px`, `--padding-x: 16px`
- Typography: `--font-size: 14px`, `--font-weight: 700`
- Border Radius: `--border-radius: 64px`

---

## Page: Button-Tertiary-0.Png

### Camera Icon
- **Category:** Icon
- **Position:** N/A
- **Conversion Function:** navigation
- **Tags:** icon, camera, utility, button-element
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-camera-icon">
  <style>
    .comp-camera-icon {
      /* Design Tokens */
      --icon-color: #111111; /* --color-neutral-100 */
      --bg-color: #f5f5f5; /* --color-bg-3 */
      
      /* Container styling to match the screenshot's framing */
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100px; 
      height: 100px;
      background-color: var(--bg-color);
    }
    
    .comp-camera-icon svg {
      width: 48px; 
      height: 48px;
      color: var(--icon-color);
    }
  </style>
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M3 8 h 4 l 2 -3 h 6 l 2 3 h 4 v 12 h -18 z" />
      <circle cx="12" cy="14" r="3.5" />
    </g>
  </svg>
</div>
```

**Design Tokens Used:**
- Colors: `--icon-color: #111111`, `--bg-color: #f5f5f5`
- Spacing: Centered alignment within a fixed container to match the image crop.

---

## Page: Button-Tertiary-Small-0.Png

### Button Tertiary Small Heart
- **Category:** Button
- **Position:** Any
- **Conversion Function:** engagement, navigation
- **Tags:** icon-button, favorites, heart, tertiary, micro-interaction
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-tertiary-small-heart">
  <style>
    .comp-button-tertiary-small-heart {
      /* Design Tokens */
      --color-icon: #111111;
      --color-bg-hover: #f5f5f5;
      --color-bg-active: #cccccc;
      --color-focus-ring: #0058a3;
      
      --btn-size: 40px;
      --icon-size: 24px;
      --transition-speed: 0.2s;
      
      display: inline-flex;
    }

    .comp-button-tertiary-small-heart .btn-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: var(--btn-size);
      height: var(--btn-size);
      border: none;
      background: transparent;
      border-radius: 50%;
      cursor: pointer;
      color: var(--color-icon);
      transition: background-color var(--transition-speed) ease, transform var(--transition-speed) ease;
      padding: 0;
      outline: none;
      -webkit-tap-highlight-color: transparent;
    }

    .comp-button-tertiary-small-heart .btn-icon:hover {
      background-color: var(--color-bg-hover);
    }

    .comp-button-tertiary-small-heart .btn-icon:active {
      background-color: var(--color-bg-active);
      transform: scale(0.95);
    }

    .comp-button-tertiary-small-heart .btn-icon:focus-visible {
      box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px var(--color-icon);
    }

    .comp-button-tertiary-small-heart .btn-icon svg {
      width: var(--icon-size);
      height: var(--icon-size);
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      display: block;
    }
  </style>
  
  <button class="btn-icon" aria-label="Save to favorites" type="button" title="Save to favorites">
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
    </svg>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--color-icon: #111111`, `--color-bg-hover: #f5f5f5`, `--color-bg-active: #cccccc`
- Spacing/Sizing: `--btn-size: 40px`, `--icon-size: 24px`
- Border Radius: `50%` for circular hover state

---

## Page: Button-Tertiary-Small-1.Png

### Favorite Button Small
- **Category:** Button
- **Position:** anywhere
- **Conversion Function:** engagement
- **Tags:** icon-button, favorite, tertiary, micro-interaction
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-favorite-button-small">
  <style>
    .comp-favorite-button-small {
      /* Colors mapped from design tokens */
      --color-icon: #111111; /* --colour-interactive-primary-bg-default */
      --color-bg-hover: #f5f5f5; /* --colour-interactive-subtle-bg-hover */
      --color-bg-pressed: #dfdfdf; /* --colour-interactive-subtle-bg-pressed */
      
      /* Sizing */
      --btn-size: 40px; /* Standard touch target size */
      --icon-size: 24px;
      
      display: inline-block;
    }
    
    .comp-favorite-button-small .btn-favorite {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--btn-size);
      height: var(--btn-size);
      border-radius: 50%;
      border: none;
      background-color: transparent;
      color: var(--color-icon);
      cursor: pointer;
      transition: background-color 0.2s ease;
      padding: 0;
      outline: none;
      -webkit-tap-highlight-color: transparent;
    }
    
    .comp-favorite-button-small .btn-favorite:hover {
      background-color: var(--color-bg-hover);
    }
    
    .comp-favorite-button-small .btn-favorite:active {
      background-color: var(--color-bg-pressed);
    }
    
    .comp-favorite-button-small .btn-favorite:focus-visible {
      box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #0058a3; /* Accessibility focus ring */
    }
    
    .comp-favorite-button-small .btn-favorite svg {
      width: var(--icon-size);
      height: var(--icon-size);
      fill: currentColor;
      display: block;
    }
  </style>
  
  <button class="btn-favorite" aria-label="Save to favorites" type="button" title="Save to favorites">
    <svg focusable="false" viewBox="0 0 24 24" aria-hidden="true">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M12 20.1l-1.2-1.1C5.4 14.1 2 11 2 7.2 2 4 4.4 1.5 7.5 1.5c1.7 0 3.4.8 4.5 2.1 1.1-1.3 2.8-2.1 4.5-2.1 3.1 0 5.5 2.5 5.5 5.7 0 3.8-3.4 6.9-8.8 11.8l-1.2 1.1zm0-2.7l1-.9c4.8-4.4 7.8-7.1 7.8-10.3 0-2.1-1.6-3.7-3.7-3.7-1.5 0-3 1-3.5 2.4h-3.2C9.9 3.5 8.4 2.5 6.9 2.5 4.8 2.5 3.2 4.1 3.2 6.2c0 3.2 3 5.9 7.8 10.3l1 .9z"></path>
    </svg>
  </button>
</div>
```

**Design Tokens Used:**
- **Colors:** `--color-icon: #111111`, `--color-bg-hover: #f5f5f5`, `--color-bg-pressed: #dfdfdf`
- **Spacing/Sizing:** `--btn-size: 40px`, `--icon-size: 24px`
- **Typography:** N/A (Icon only component)

---

## Page: Button-Tertiary-Small-2.Png

### Action Icon - Favorite
- **Category:** Action Icon
- **Position:** Contextual (typically overlaid on product images or in headers)
- **Conversion Function:** Engagement, Personalization
- **Tags:** icon-button, favorite, save, interactive, micro-interaction, svg
- **Reusability:** High

**Reconstructed HTML:**
```html
<div class="comp-action-icon-favorite">
  <style>
    .comp-action-icon-favorite {
      /* Design Tokens mapped from provided specification */
      --icon-color: #111111; /* --color-neutral-100 */
      --hover-bg: #f5f5f5; /* --color-bg-3 / --colour-interactive-secondary-bg-default */
      --active-bg: #dfdfdf; /* --color-bg-2 / --colour-interactive-secondary-bg-hover */
      --focus-ring: #0058a3; /* --color-accent */
      
      /* Sizing */
      --btn-size: 40px; /* Standard accessible touch target */
      --icon-size: 24px;
      
      display: inline-flex;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
    }

    .comp-action-icon-favorite .favorite-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: var(--btn-size);
      height: var(--btn-size);
      border: none;
      background-color: transparent;
      border-radius: 50%; /* --radius-full */
      cursor: pointer;
      padding: 0;
      color: var(--icon-color);
      transition: background-color 0.2s ease, transform 0.1s ease;
      -webkit-tap-highlight-color: transparent; /* Clean mobile interaction */
    }

    /* Interactive States */
    .comp-action-icon-favorite .favorite-btn:hover {
      background-color: var(--hover-bg);
    }

    .comp-action-icon-favorite .favorite-btn:active {
      background-color: var(--active-bg);
      transform: scale(0.95); /* Subtle press effect */
    }

    .comp-action-icon-favorite .favorite-btn:focus-visible {
      outline: 2px solid var(--focus-ring);
      outline-offset: 2px;
      background-color: var(--hover-bg);
    }

    /* SVG Styling */
    .comp-action-icon-favorite svg {
      width: var(--icon-size);
      height: var(--icon-size);
      fill: none;
      stroke: currentColor;
      stroke-width: 2.2; /* Matched to the visual weight of the screenshot */
      stroke-linecap: round;
      stroke-linejoin: round;
      transition: fill 0.2s ease;
    }

    /* State class for when item is saved (optional usage) */
    .comp-action-icon-favorite .favorite-btn.is-saved svg {
      fill: currentColor;
    }
  </style>
  
  <button class="favorite-btn" aria-label="Save to favorites" type="button" title="Save to favorites">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
    </svg>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--icon-color: #111111`, `--hover-bg: #f5f5f5`, `--active-bg: #dfdfdf`
- Spacing: `--btn-size: 40px` (derived from standard touch targets in this design system)
- Border Radius: `50%` (maps to `--radius-full`)

---

## Page: Card-Default-0.Png

### Promotional Card
- **Category:** Promotional Card
- **Position:** mid page
- **Conversion Function:** direct-response
- **Tags:** promo, card, image-with-text, clickable, responsive
- **Reusability:** high

**Reconstructed HTML:**

```html
<div class="comp-promo-card-wrapper">
  <style>
    .comp-promo-card-wrapper {
      /* Design Tokens */
      --color-text: #111111;
      --color-bg: #ffffff;
      --font-family: 'Noto IKEA', Arial, sans-serif;
      --font-size-title: 28px;
      --font-weight-title: 700;
      --line-height-title: 1.2;
      --spacing-top: 24px;
      --icon-size: 32px;
      
      /* Container styling for presentation */
      max-width: 800px;
      margin: 0 auto;
      background-color: var(--color-bg);
      font-family: var(--font-family);
    }

    .comp-promo-card {
      display: flex;
      flex-direction: column;
      text-decoration: none;
      color: var(--color-text);
      width: 100%;
      cursor: pointer;
      group: promo-card; /* For hover state targeting if needed in complex setups */
    }

    .comp-promo-card:hover .comp-promo-card__title {
      text-decoration: underline;
    }

    .comp-promo-card__image-wrapper {
      width: 100%;
      display: block;
      overflow: hidden;
    }

    .comp-promo-card__image {
      width: 100%;
      height: auto;
      display: block;
      object-fit: cover;
      aspect-ratio: 4 / 5; /* Approximate aspect ratio from the image */
      background-color: #f5f5f5; /* Placeholder background */
    }

    .comp-promo-card__content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: var(--spacing-top);
      gap: 24px;
    }

    .comp-promo-card__title {
      font-size: var(--font-size-title);
      font-weight: var(--font-weight-title);
      line-height: var(--line-height-title);
      margin: 0;
      flex: 1;
      letter-spacing: -0.5px;
    }

    .comp-promo-card__icon {
      flex-shrink: 0;
      width: var(--icon-size);
      height: var(--icon-size);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--color-text);
    }

    .comp-promo-card__icon svg {
      width: 100%;
      height: 100%;
      stroke: currentColor;
    }

    @media (max-width: 768px) {
      .comp-promo-card-wrapper {
        --font-size-title: 24px;
        --spacing-top: 16px;
        --icon-size: 28px;
      }
      
      .comp-promo-card__image {
        aspect-ratio: 1 / 1; /* Adjust aspect ratio for mobile if needed */
      }
    }
  </style>
  
  <a href="#" class="comp-promo-card">
    <div class="comp-promo-card__image-wrapper">
      <img src="/images/kitchen-promo-dark-grey.jpg" alt="Modern dark grey kitchen cabinets with white countertops and three pendant lights" class="comp-promo-card__image">
    </div>
    <div class="comp-promo-card__content">
      <h3 class="comp-promo-card__title">Save on select kitchen fronts, countertops & faucets*</h3>
      <div class="comp-promo-card__icon">
        <svg focusable="false" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
      </div>
    </div>
  </a>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #111111`, `--color-bg: #ffffff`
- Spacing: `padding-top: 24px`, `gap: 24px`
- Typography: `font-size: 28px`, `font-weight: 700`, `line-height: 1.2`, `font-family: 'Noto IKEA', Arial, sans-serif`

---

## Page: Card-Default-1.Png

### [Promo Banner Simple]
- **Category:** CTA
- **Position:** mid page
- **Conversion Function:** direct-response, navigation
- **Tags:** promo, banner, cta, arrow-link, text-heavy
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-promo-banner-simple">
  <style>
    .comp-promo-banner-simple {
      /* Design Tokens */
      --color-text: #111111;
      --color-bg: #ffffff;
      --font-sans: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      --font-size-desktop: 24px;
      --line-height-desktop: 36px;
      --letter-spacing-desktop: -0.535714px;
      --font-size-mobile: 21px;
      --line-height-mobile: 32.991px;
      --font-weight-bold: 700;
      --icon-size: 24px;
      --spacing-padding: 24px 0;
      
      background-color: var(--color-bg);
      font-family: var(--font-sans);
      width: 100%;
      display: block;
    }

    .comp-promo-banner-simple .promo-link {
      display: flex;
      align-items: center;
      justify-content: space-between;
      text-decoration: none;
      color: var(--color-text);
      padding: var(--spacing-padding);
      cursor: pointer;
      transition: opacity 0.2s ease;
    }

    .comp-promo-banner-simple .promo-link:hover .promo-text {
      text-decoration: underline;
      text-underline-offset: 4px;
      text-decoration-thickness: 2px;
    }

    .comp-promo-banner-simple .promo-text {
      font-size: var(--font-size-desktop);
      font-weight: var(--font-weight-bold);
      line-height: var(--line-height-desktop);
      letter-spacing: var(--letter-spacing-desktop);
      margin-right: 32px;
      display: block;
    }

    .comp-promo-banner-simple .promo-icon {
      flex-shrink: 0;
      width: var(--icon-size);
      height: var(--icon-size);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .comp-promo-banner-simple .promo-icon svg {
      width: 100%;
      height: 100%;
      fill: currentColor;
    }

    @media (max-width: 768px) {
      .comp-promo-banner-simple .promo-text {
        font-size: var(--font-size-mobile);
        line-height: var(--line-height-mobile);
        letter-spacing: normal;
      }
    }
  </style>
  
  <a href="#" class="promo-link" aria-label="Save on select kitchen fronts, countertops & faucets">
    <span class="promo-text">Save on select kitchen fronts,<br>countertops &amp; faucets*</span>
    <span class="promo-icon" aria-hidden="true">
      <svg focusable="false" viewBox="0 0 24 24">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M20.0001 11.9998L13.293 5.29272L11.8788 6.70694L16.1716 10.9998H4V12.9998H16.1716L11.8788 17.2927L13.293 18.7069L20.0001 11.9998Z"></path>
      </svg>
    </span>
  </a>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #111111`, `--color-bg: #ffffff`
- Typography: `--font-size-desktop: 24px`, `--line-height-desktop: 36px`, `--font-weight-bold: 700`, `--letter-spacing-desktop: -0.535714px`
- Spacing: `--spacing-padding: 24px 0`

---

## Page: Card-Default-2.Png

### Promo Heading
- **Category:** Promotional Banner
- **Position:** mid page
- **Conversion Function:** direct-response
- **Tags:** promo, heading, typography, offer
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-promo-heading">
  <style>
    .comp-promo-heading {
      /* Design Tokens */
      --color-text: #111111;
      --color-bg: #ffffff;
      --font-sans: 'Noto IKEA', 'Noto Sans', system-ui, -apple-system, sans-serif;
      
      background-color: var(--color-bg);
      padding: 24px 16px;
      box-sizing: border-box;
      width: 100%;
      display: flex;
      justify-content: flex-start;
    }
    
    .comp-promo-heading .promo-title {
      font-family: var(--font-sans);
      font-size: 28px;
      font-weight: 700;
      line-height: 1.15;
      color: var(--color-text);
      margin: 0;
      letter-spacing: -0.5px;
    }

    /* Responsive adjustments based on typical token scales */
    @media (min-width: 768px) {
      .comp-promo-heading {
        padding: 32px 24px;
      }
      .comp-promo-heading .promo-title {
        font-size: 40px;
        line-height: 1.1;
        letter-spacing: -1.39px;
      }
    }
  </style>
  
  <h2 class="promo-title">Save on select kitchen fronts,<br>countertops &amp; faucets*</h2>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #111111`, `--color-bg: #ffffff`
- Spacing: `padding: 24px 16px` (mobile), `32px 24px` (desktop)
- Typography: `font-size: 28px` (mobile) / `40px` (desktop), `font-weight: 700`, `line-height: 1.15` / `1.1`

---

## Page: Card-Default-Small-0.Png

### [Kitchen System Feature Card]
- **Category:** Content Card
- **Position:** mid page
- **Conversion Function:** education, navigation
- **Tags:** feature-card, text-block, circular-cta, light-theme
- **Reusability:** high

**Reconstructed HTML:**

```html
<div class="comp-kitchen-system-card">
  <style>
    .comp-kitchen-system-card {
      --bg-color: #f5f5f5; /* --color-neutral-500 / --color-bg-3 */
      --text-primary: #111111; /* --color-neutral-200 / --color-text-2 */
      --text-secondary: #484848; /* --color-neutral-100 / --color-text-1 */
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 48px 40px; /* Estimated from visual spacing */
      font-family: var(--font-family);
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      max-width: 600px; /* Constrain width for readability like a card */
      box-sizing: border-box;
    }

    .comp-kitchen-system-card .card-heading {
      font-size: 32px; /* Visually between 28px and 40px tokens */
      font-weight: 700;
      color: var(--text-primary);
      margin: 0 0 24px 0;
      line-height: 1.2;
      letter-spacing: -0.5px;
    }

    .comp-kitchen-system-card .card-description {
      font-size: 18px; /* --font-size-18 */
      font-weight: 400;
      color: var(--text-secondary);
      margin: 0 0 40px 0;
      line-height: 1.5;
      max-width: 90%;
    }

    .comp-kitchen-system-card .card-cta-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 56px; /* Slightly larger button */
      height: 56px;
      border-radius: 50%; /* --radius-full */
      border: 1.5px solid var(--text-primary);
      background-color: transparent;
      cursor: pointer;
      transition: background-color 0.2s ease, transform 0.2s ease;
      padding: 0;
      color: var(--text-primary);
    }

    .comp-kitchen-system-card .card-cta-btn:hover {
      background-color: rgba(17, 17, 17, 0.05); /* Subtle hover state */
      transform: scale(1.02);
    }

    .comp-kitchen-system-card .card-cta-btn svg {
      width: 24px;
      height: 24px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    @media (max-width: 768px) {
      .comp-kitchen-system-card {
        padding: 32px 24px;
      }
      .comp-kitchen-system-card .card-heading {
        font-size: 28px;
      }
      .comp-kitchen-system-card .card-description {
        font-size: 16px;
        margin-bottom: 32px;
      }
      .comp-kitchen-system-card .card-cta-btn {
        width: 48px;
        height: 48px;
      }
    }
  </style>

  <div class="card-content">
    <h2 class="card-heading">[System Name] kitchens</h2>
    <p class="card-description">Our most flexible kitchen ever—endless choices, built to last, designed to be 100% you.</p>
    <button class="card-cta-btn" aria-label="Explore [System Name] kitchens">
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </button>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #f5f5f5`, `--text-primary: #111111`, `--text-secondary: #484848`
- Spacing: `padding: 48px 40px`, `margin-bottom: 24px`, `margin-bottom: 40px`
- Typography: `font-size: 32px` (Heading), `font-size: 18px` (Body), `font-weight: 700`, `font-weight: 400`

---

## Page: Card-Default-Small-1.Png

### Simple Content Card
- **Category:** Content Card
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** card, informational, link-button, light-theme
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-simple-content-card">
  <style>
    .comp-simple-content-card {
      --bg-color: #f5f5f5;
      --text-primary: #111111;
      --text-secondary: #484848;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 48px 40px;
      font-family: var(--font-family);
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      max-width: 100%;
      box-sizing: border-box;
    }

    .comp-simple-content-card .card-title {
      color: var(--text-primary);
      font-size: 32px;
      font-weight: 700;
      margin: 0 0 16px 0;
      line-height: 1.2;
      letter-spacing: -0.02em;
    }

    .comp-simple-content-card .card-description {
      color: var(--text-secondary);
      font-size: 18px;
      line-height: 1.5;
      margin: 0 0 40px 0;
    }

    .comp-simple-content-card .card-action-btn {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 1px solid var(--text-primary);
      background-color: transparent;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--text-primary);
      transition: background-color 0.2s ease, transform 0.2s ease;
      padding: 0;
    }

    .comp-simple-content-card .card-action-btn:hover {
      background-color: rgba(17, 17, 17, 0.05);
    }

    .comp-simple-content-card .card-action-btn:active {
      transform: scale(0.95);
    }

    .comp-simple-content-card .icon-arrow {
      width: 24px;
      height: 24px;
    }

    @media (max-width: 768px) {
      .comp-simple-content-card {
        padding: 32px 24px;
      }
      
      .comp-simple-content-card .card-title {
        font-size: 28px;
      }
      
      .comp-simple-content-card .card-description {
        font-size: 16px;
        margin: 0 0 32px 0;
      }
    }
  </style>

  <h2 class="card-title">KNOXHULT kitchens</h2>
  <p class="card-description">
    A straightforward kitchen with everything included.<br>
    Simple, affordable, ready to go.
  </p>
  <button class="card-action-btn" aria-label="Explore KNOXHULT kitchens">
    <svg class="icon-arrow" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #f5f5f5`, `--text-primary: #111111`, `--text-secondary: #484848`
- Spacing: `padding: 48px 40px`, `margin-bottom: 16px`, `margin-bottom: 40px`
- Typography: `font-size: 32px`, `font-size: 18px`, `font-weight: 700`

---

## Page: Card-Default-Small-2.Png

### Category Promo Card
- **Category:** Navigation Card
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** category-link, modular-systems, card, light-theme
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-category-promo-card">
  <style>
    .comp-category-promo-card {
      --bg-color: #f5f5f5;
      --text-primary: #111111;
      --text-secondary: #484848;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      padding: 48px 40px;
      font-family: var(--font-family);
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      box-sizing: border-box;
      width: 100%;
    }

    .comp-category-promo-card .content-wrapper {
      max-width: 520px;
    }

    .comp-category-promo-card .title {
      color: var(--text-primary);
      font-size: 40px;
      font-weight: 700;
      line-height: 1.2;
      margin: 0 0 20px 0;
      letter-spacing: -1.39px;
    }

    .comp-category-promo-card .description {
      color: var(--text-secondary);
      font-size: 18px;
      font-weight: 400;
      line-height: 1.5;
      margin: 0 0 40px 0;
    }

    .comp-category-promo-card .action-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      border: 1px solid var(--text-primary);
      background-color: transparent;
      cursor: pointer;
      padding: 0;
      transition: background-color 0.2s ease;
      color: var(--text-primary);
    }

    .comp-category-promo-card .action-btn:hover {
      background-color: rgba(17, 17, 17, 0.05);
    }

    .comp-category-promo-card .action-btn svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }

    @media (max-width: 768px) {
      .comp-category-promo-card {
        padding: 32px 24px;
      }
      .comp-category-promo-card .title {
        font-size: 32px;
        margin-bottom: 16px;
        letter-spacing: -0.5px;
      }
      .comp-category-promo-card .description {
        font-size: 16px;
        margin-bottom: 32px;
      }
      .comp-category-promo-card .action-btn {
        width: 48px;
        height: 48px;
      }
    }
  </style>
  <div class="content-wrapper">
    <h2 class="title">Kitchenettes</h2>
    <p class="description">Smart modular systems that fit your space, style, and everyday life.</p>
    <button class="action-btn" aria-label="Explore Kitchenettes">
      <svg focusable="false" viewBox="0 0 24 24" aria-hidden="true">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M20.0001 11.9998L14.0001 5.99976L12.5859 7.41397L16.1717 10.9998H4V12.9998H16.1717L12.5859 16.5855L14.0001 17.9998L20.0001 11.9998Z"></path>
      </svg>
    </button>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #f5f5f5`, `--text-primary: #111111`, `--text-secondary: #484848`
- Spacing: `padding: 48px 40px`, `margin-bottom: 20px`, `margin-bottom: 40px`
- Typography: `font-size: 40px`, `font-weight: 700`, `font-size: 18px`, `font-weight: 400`

---

## Page: Card-Default-Xl-0.Png

### Section Title
- **Category:** Heading
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** heading, title, typography
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-section-title">
  <style>
    .comp-section-title {
      /* Colors */
      --bg-color: #f5f5f5;
      --text-color: #111111;
      
      /* Typography */
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      --font-size-desktop: 40px;
      --font-weight: 700;
      --line-height-desktop: 60px;
      --letter-spacing-desktop: -1.39286px;
      
      --font-size-mobile: 28px;
      --line-height-mobile: 36px;
      --letter-spacing-mobile: normal;
      
      /* Spacing */
      --padding-x: 24px;
      --padding-y: 16px;
      
      background-color: var(--bg-color);
      padding: var(--padding-y) var(--padding-x);
      box-sizing: border-box;
      width: 100%;
      display: flex;
      align-items: center;
    }
    
    .comp-section-title h2 {
      margin: 0;
      color: var(--text-color);
      font-family: var(--font-family);
      font-size: var(--font-size-desktop);
      font-weight: var(--font-weight);
      line-height: var(--line-height-desktop);
      letter-spacing: var(--letter-spacing-desktop);
    }

    @media (max-width: 768px) {
      .comp-section-title {
        --padding-x: 16px;
      }
      .comp-section-title h2 {
        font-size: var(--font-size-mobile);
        line-height: var(--line-height-mobile);
        letter-spacing: var(--letter-spacing-mobile);
      }
    }
  </style>
  <h2>SEKTION kitchens</h2>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #f5f5f5`, `--text-color: #111111`
- Typography: `font-size: 40px` (desktop) / `28px` (mobile), `font-weight: 700`, `line-height: 60px` (desktop) / `36px` (mobile)
- Spacing: `padding: 16px 24px`

---

## Page: Card-Default-Xl-1.Png

### Category Heading
- **Category:** Header
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** category-title, section-header, typography
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-category-heading">
  <style>
    .comp-category-heading {
      /* Design Tokens */
      --bg-color: #f5f5f5;
      --text-color: #111111;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      --font-size: 40px;
      --font-weight: 700;
      --line-height: 1.2;
      --letter-spacing: -0.02em;
      
      /* Layout */
      background-color: var(--bg-color);
      padding: 16px 24px; /* Estimated from crop */
      width: 100%;
      box-sizing: border-box;
      display: flex;
      align-items: center;
    }

    .comp-category-heading__title {
      margin: 0;
      font-family: var(--font-family);
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      color: var(--text-color);
      line-height: var(--line-height);
      letter-spacing: var(--letter-spacing);
    }

    /* Responsive adjustments */
    @media (max-width: 768px) {
      .comp-category-heading {
        padding: 16px 20px;
      }
      .comp-category-heading__title {
        font-size: 28px; /* Scale down for mobile */
      }
    }
  </style>
  
  <h1 class="comp-category-heading__title">KNOXHULT kitchens</h1>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #f5f5f5`, `--text-color: #111111`
- Spacing: `padding: 16px 24px`
- Typography: `font-size: 40px`, `font-weight: 700`, `font-family: 'Noto IKEA', system-ui, sans-serif`

---

## Page: Card-Default-Xl-2.Png

### Section Heading
- **Category:** Typography
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** heading, title, section-header
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-section-heading">
  <style>
    .comp-section-heading {
      /* Design Tokens */
      --color-bg: #f5f5f5;
      --color-text: #111111;
      --font-sans: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      --font-size-desktop: 40px;
      --line-height-desktop: 60px;
      --letter-spacing-desktop: -1.39286px;
      --font-size-mobile: 28px;
      --line-height-mobile: 36px;
      
      background-color: var(--color-bg);
      /* Padding added to match the visual framing of the screenshot */
      padding: 16px 24px; 
      display: flex;
      align-items: center;
      width: 100%;
      box-sizing: border-box;
    }

    .comp-section-heading h2 {
      font-family: var(--font-sans);
      font-size: var(--font-size-desktop);
      font-weight: 700;
      line-height: var(--line-height-desktop);
      letter-spacing: var(--letter-spacing-desktop);
      color: var(--color-text);
      margin: 0;
    }
    
    /* Responsive adjustments */
    @media (max-width: 768px) {
      .comp-section-heading {
        padding: 12px 16px;
      }
      .comp-section-heading h2 {
        font-size: var(--font-size-mobile);
        line-height: var(--line-height-mobile);
        letter-spacing: normal;
      }
    }
  </style>
  <h2>Kitchenettes</h2>
</div>
```

**Design Tokens Used:**
- Colors: `--color-bg: #f5f5f5`, `--color-text: #111111`
- Spacing: `padding: 16px 24px`
- Typography: `font-size: 40px`, `font-weight: 700`, `line-height: 60px`, `letter-spacing: -1.39286px`

---

## Page: Card-Subtle-0.Png

### Category Card Subtle
- **Category:** Navigation
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** category-card, subtle-design, icon-navigation, grid-item
- **Reusability:** high

```html
<div class="comp-category-card-subtle">
  <style>
    .comp-category-card-subtle {
      /* Component wrapper to isolate styles */
      display: block;
      width: 100%;
      max-width: 400px; /* Example max width for standalone display */
    }
    
    .comp-category-card-subtle-link {
      /* Design Tokens */
      --color-bg-subtle: #f5f5f5;
      --color-bg-surface: #ffffff;
      --color-text-primary: #111111;
      --color-icon: #484848;
      --font-sans: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      --radius-md: 8px;
      
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 100%;
      aspect-ratio: 1 / 1;
      background-color: var(--color-bg-subtle);
      border-radius: var(--radius-md);
      text-decoration: none;
      transition: background-color 0.2s ease;
      box-sizing: border-box;
      padding: 20px;
    }
    
    .comp-category-card-subtle-link:hover {
      background-color: #dfdfdf; /* Interactive secondary hover state */
    }

    .comp-category-card-subtle-circle {
      background-color: var(--color-bg-surface);
      width: 42%; /* Proportional sizing based on container */
      aspect-ratio: 1 / 1;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 12%;
    }

    .comp-category-card-subtle-icon {
      width: 40%;
      height: 40%;
      color: var(--color-icon);
    }

    .comp-category-card-subtle-title {
      font-family: var(--font-sans);
      font-size: 28px;
      color: var(--color-text-primary);
      margin: 0;
      font-weight: 400;
      text-align: center;
      letter-spacing: normal;
    }

    /* Responsive adjustments */
    @media (max-width: 768px) {
      .comp-category-card-subtle-title {
        font-size: 24px;
      }
    }
  </style>
  
  <a href="#" class="comp-category-card-subtle-link" aria-label="Navigate to Rooms category">
    <div class="comp-category-card-subtle-circle">
      <!-- Custom SVG matching the specific icon in the screenshot -->
      <svg class="comp-category-card-subtle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
        <path d="M12 5v13h4" />
        <path d="M7 10l5-5 5 5" />
      </svg>
    </div>
    <h3 class="comp-category-card-subtle-title">Rooms</h3>
  </a>
</div>
```

---

## Page: Card-Subtle-1.Png

### Category Card
- **Category:** Navigation Grid Item
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** category-card, image-card, subtle-background, hover-effect
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-category-card">
  <style>
    .comp-category-card {
      --card-bg: #f5f5f5;
      --card-bg-hover: #dfdfdf;
      --text-color: #111111;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      --border-radius: 4px;
      --spacing-base: 8px;
      
      /* Container sizing for demonstration purposes */
      width: 100%;
      max-width: 340px;
      display: block;
    }
    
    .comp-category-card .category-link {
      display: flex;
      flex-direction: column;
      align-items: center;
      background-color: var(--card-bg);
      border-radius: var(--border-radius);
      text-decoration: none;
      color: var(--text-color);
      font-family: var(--font-family);
      width: 100%;
      box-sizing: border-box;
      transition: background-color 0.2s ease-in-out;
      padding: calc(var(--spacing-base) * 6) 0; /* 48px top/bottom padding */
      cursor: pointer;
    }

    .comp-category-card .category-link:hover,
    .comp-category-card .category-link:focus {
      background-color: var(--card-bg-hover);
      outline: none;
    }

    .comp-category-card .image-wrapper {
      width: 100%;
      padding: 0 calc(var(--spacing-base) * 5); /* 40px side padding */
      box-sizing: border-box;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: calc(var(--spacing-base) * 4); /* 32px gap below image */
    }

    .comp-category-card .category-image {
      width: 100%;
      height: auto;
      display: block;
      object-fit: contain;
      /* Assuming a transparent or matching background image */
    }

    .comp-category-card .category-title {
      font-size: 28px;
      font-weight: 400;
      line-height: 1.2;
      margin: 0;
      text-align: center;
      padding: 0 calc(var(--spacing-base) * 3); /* 24px side padding for text */
      letter-spacing: normal;
    }

    @media (max-width: 768px) {
      .comp-category-card .category-link {
        padding: calc(var(--spacing-base) * 4) 0; /* 32px top/bottom padding on mobile */
      }
      .comp-category-card .image-wrapper {
        padding: 0 calc(var(--spacing-base) * 3); /* 24px side padding on mobile */
        margin-bottom: calc(var(--spacing-base) * 3); /* 24px gap on mobile */
      }
      .comp-category-card .category-title {
        font-size: 24px;
      }
    }
  </style>
  
  <a href="#" class="category-link" aria-label="Explore Kitchen systems">
    <div class="image-wrapper">
      <!-- Placeholder image representing the light wood kitchen system -->
      <img src="https://images.unsplash.com/photo-1556910103-1c02745a872f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Light wood kitchen cabinets with white countertops and stainless steel appliances" class="category-image" style="mix-blend-mode: multiply; border-radius: 2px;">
    </div>
    <h3 class="category-title">Kitchen systems</h3>
  </a>
</div>
```

**Design Tokens Used:**
- Colors: `--card-bg: #f5f5f5`, `--card-bg-hover: #dfdfdf`, `--text-color: #111111`
- Spacing: `48px` vertical padding, `40px` horizontal image padding, `32px` gap
- Typography: `28px` font-size, `400` font-weight, `1.2` line-height
- Border Radius: `4px`

---

## Page: Card-Subtle-2.Png

### Category Card Subtle
- **Category:** Navigation Grid Item
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** category-card, subtle-background, square-aspect, product-link
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-category-card-subtle">
  <style>
    .comp-category-card-subtle {
      /* Design Tokens */
      --bg-color: #f5f5f5; /* --color-neutral-500 */
      --bg-color-hover: #dfdfdf; /* --color-neutral-400 */
      --text-color: #111111; /* --color-text-2 */
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      --radius: 8px; /* --radius-md */
      
      display: flex;
      flex-direction: column;
      text-decoration: none;
      background-color: var(--bg-color);
      border-radius: var(--radius);
      overflow: hidden;
      width: 100%;
      max-width: 320px; /* Approximate based on typical grid sizing */
      aspect-ratio: 1 / 1; /* Perfect square as seen in screenshot */
      box-sizing: border-box;
      transition: background-color 0.2s ease;
      cursor: pointer;
    }

    .comp-category-card-subtle:hover,
    .comp-category-card-subtle:focus {
      background-color: var(--bg-color-hover);
      outline: none;
    }

    .comp-category-card-subtle__image-wrapper {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 15% 15% 0 15%; /* Relative padding to maintain proportions */
    }

    .comp-category-card-subtle__image {
      width: 100%;
      height: 100%;
      object-fit: contain;
      /* mix-blend-mode: multiply; Optional: helps blend white image backgrounds into the gray card */
    }

    .comp-category-card-subtle__title {
      font-family: var(--font-family);
      font-size: 24px; /* --font-size-24 */
      font-weight: 400;
      color: var(--text-color);
      text-align: center;
      margin: 0;
      padding: 24px 16px 32px 16px;
      line-height: 1.2;
      letter-spacing: normal;
    }

    @media (max-width: 768px) {
      .comp-category-card-subtle__title {
        font-size: 21px; /* Slightly smaller on mobile */
        padding: 16px 12px 24px 12px;
      }
    }
  </style>
  
  <a href="#" class="comp-category-card-subtle" aria-label="Shop Kitchen cabinets">
    <div class="comp-category-card-subtle__image-wrapper">
      <!-- Placeholder image representing the cabinet -->
      <img src="https://images.unsplash.com/photo-1556910103-1c02745a872f?auto=format&fit=crop&w=400&q=80" alt="White kitchen cabinet with light wood top" class="comp-category-card-subtle__image" style="mix-blend-mode: multiply; filter: grayscale(100%) brightness(1.2) contrast(0.8); /* Styling to mimic the flat product shot */">
    </div>
    <h3 class="comp-category-card-subtle__title">Kitchen cabinets</h3>
  </a>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #f5f5f5`, `--bg-color-hover: #dfdfdf`, `--text-color: #111111`
- Spacing: Relative padding `15%` for image, fixed padding `24px 16px 32px` for text
- Typography: `font-size: 24px`, `font-weight: 400`, `line-height: 1.2`
- Border Radius: `8px`

---

## Page: Desktop-Dark.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --bg-top: #111111;
      --text-top: #ffffff;
      --bg-main: #ffffff;
      --text-main: #111111;
      --border-color: #dfdfdf;
      --hover-bg: #f5f5f5;
      --brand-blue: #0058a3;
      --brand-yellow: #ffdb00;
      font-family: system-ui, -apple-system, sans-serif;
      width: 100%;
    }
    .comp-header * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .comp-header .top-bar {
      background-color: var(--bg-top);
      color: var(--text-top);
      font-size: 12px;
      padding: 8px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .comp-header .top-bar-left, .comp-header .top-bar-right {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .comp-header .top-bar a {
      color: var(--text-top);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .comp-header .top-bar a:hover {
      text-decoration: underline;
    }
    .comp-header .main-nav {
      background-color: var(--bg-main);
      padding: 16px 24px;
      display: flex;
      align-items: center;
      gap: 32px;
      border-bottom: 1px solid var(--border-color);
    }
    .comp-header .logo {
      width: 90px;
      height: 36px;
      background-color: var(--brand-blue);
      color: var(--brand-yellow);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 900;
      font-size: 24px;
      letter-spacing: -1px;
      text-decoration: none;
    }
    .comp-header .nav-links {
      display: flex;
      gap: 24px;
      font-size: 14px;
      font-weight: 700;
    }
    .comp-header .nav-links a {
      color: var(--text-main);
      text-decoration: none;
    }
    .comp-header .nav-links a:hover {
      text-decoration: underline;
    }
    .comp-header .search-container {
      flex-grow: 1;
      position: relative;
    }
    .comp-header .search-input {
      width: 100%;
      background-color: var(--hover-bg);
      border: none;
      border-radius: 50px;
      padding: 12px 16px 12px 48px;
      font-size: 14px;
      outline: none;
    }
    .comp-header .search-input:focus {
      background-color: #e8e8e8;
    }
    .comp-header .search-icon {
      position: absolute;
      left: 16px;
      top: 50%;
      transform: translateY(-50%);
      width: 20px;
      height: 20px;
      fill: var(--text-main);
    }
    .comp-header .camera-icon {
      position: absolute;
      right: 16px;
      top: 50%;
      transform: translateY(-50%);
      width: 20px;
      height: 20px;
      fill: var(--text-main);
      cursor: pointer;
    }
    .comp-header .icon-links {
      display: flex;
      gap: 20px;
      align-items: center;
    }
    .comp-header .icon-links a {
      color: var(--text-main);
      text-decoration: none;
      display: flex;
      flex-direction: column;
      align-items: center;
      font-size: 12px;
      gap: 4px;
    }
    .comp-header .icon-links svg {
      width: 24px;
      height: 24px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
    }
    .comp-header .breadcrumbs {
      padding: 16px 24px;
      font-size: 12px;
      color: #484848;
      display: flex;
      gap: 8px;
    }
    .comp-header .breadcrumbs a {
      color: #111111;
      text-decoration: none;
    }
    .comp-header .breadcrumbs a:hover {
      text-decoration: underline;
    }
    @media (max-width: 768px) {
      .comp-header .nav-links { display: none; }
      .comp-header .top-bar { display: none; }
      .comp-header .main-nav { flex-wrap: wrap; gap: 16px; }
      .comp-header .search-container { order: 3; width: 100%; }
    }
  </style>
  <div class="top-bar">
    <div class="top-bar-left">
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>
        US | English
      </a>
    </div>
    <div class="top-bar-right">
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
        02293
      </a>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
        Stoughton, MA
      </a>
    </div>
  </div>
  <div class="main-nav">
    <a href="#" class="logo">IKEA</a>
    <div class="nav-links">
      <a href="#">Products</a>
      <a href="#">Rooms</a>
      <a href="#">Deals</a>
      <a href="#">Design & ideas</a>
      <a href="#">Services</a>
    </div>
    <div class="search-container">
      <svg class="search-icon" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      <input type="text" class="search-input" placeholder="What are you looking for?">
      <svg class="camera-icon" viewBox="0 0 24 24"><path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.65 0-3 1.35-3 3s1.35 3 3 3 3-1.35 3-3-1.35-3-3-3z"/></svg>
    </div>
    <div class="icon-links">
      <a href="#">
        <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
        Hej! Log in or sign up
      </a>
      <a href="#">
        <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
      </a>
      <a href="#">
        <svg viewBox="0 0 24 24"><path d="M19 6h-2c0-2.76-2.24-5-5-5S7 3.24 7 6H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-7-3c1.66 0 3 1.34 3 3H9c0-1.66 1.34-3 3-3zm7 17H5V8h14v12zm-7-8c-1.66 0-3-1.34-3-3H7c0 2.76 2.24 5 5 5s5-2.24 5-5h-2c0 1.66-1.34 3-3 3z"/></svg>
      </a>
    </div>
  </div>
  <div class="breadcrumbs">
    <a href="#">Rooms</a> › <span>Kitchen</span>
  </div>
</div>
```

```html
<div class="comp-category-nav">
  <style>
    .comp-category-nav {
      --bg: #ffffff;
      --text-main: #111111;
      --text-secondary: #484848;
      --border: #dfdfdf;
      --card-bg: #f5f5f5;
      --blue: #0058a3;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 0 24px 40px 24px;
      max-width: 1440px;
      margin: 0 auto;
    }
    .comp-category-nav * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .comp-category-nav .notification {
      border: 1px solid var(--border);
      border-left: 4px solid var(--blue);
      padding: 16px;
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 14px;
      margin-bottom: 32px;
      border-radius: 4px;
    }
    .comp-category-nav .notification a {
      color: var(--text-main);
      text-decoration: underline;
    }
    .comp-category-nav .notification svg {
      width: 24px;
      height: 24px;
      fill: var(--blue);
    }
    .comp-category-nav h1 {
      font-size: 40px;
      font-weight: 700;
      margin-bottom: 24px;
      color: var(--text-main);
    }
    .comp-category-nav .quick-links {
      display: flex;
      gap: 16px;
      overflow-x: auto;
      padding-bottom: 16px;
      scrollbar-width: none; /* Firefox */
    }
    .comp-category-nav .quick-links::-webkit-scrollbar {
      display: none; /* Chrome */
    }
    .comp-category-nav .quick-link-card {
      min-width: 120px;
      background-color: var(--card-bg);
      border-radius: 4px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      text-decoration: none;
      color: var(--text-main);
      font-size: 12px;
      font-weight: 700;
      gap: 12px;
      transition: background-color 0.2s;
    }
    .comp-category-nav .quick-link-card:hover {
      background-color: #e8e8e8;
      text-decoration: underline;
    }
    .comp-category-nav .quick-link-card img {
      width: 64px;
      height: 64px;
      object-fit: contain;
    }
    .comp-category-nav .cookie-banner {
      background-color: var(--text-main);
      color: #ffffff;
      padding: 16px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      border-radius: 8px;
      margin-bottom: 24px;
    }
    .comp-category-nav .cookie-banner a {
      color: #ffffff;
      text-decoration: underline;
    }
    .comp-category-nav .cookie-buttons {
      display: flex;
      gap: 12px;
    }
    .comp-category-nav .cookie-btn {
      background-color: transparent;
      border: 1px solid #ffffff;
      color: #ffffff;
      padding: 8px 16px;
      border-radius: 50px;
      font-weight: 700;
      cursor: pointer;
    }
    .comp-category-nav .cookie-btn.primary {
      background-color: #ffffff;
      color: var(--text-main);
    }
    @media (max-width: 768px) {
      .comp-category-nav h1 { font-size: 28px; }
      .comp-category-nav .cookie-banner { flex-direction: column; gap: 16px; align-items: flex-start; }
    }
  </style>
  
  <div class="notification">
    <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
    <span>Thinking about your dream kitchen? <a href="#">Book an appointment with a kitchen expert or call us at 1-888-888-4532 to get started.</a></span>
  </div>

  <h1>Kitchen</h1>

  <div class="quick-links">
    <a href="#" class="quick-link-card">
      <img src="/images/cat-rooms.jpg" alt="Rooms" style="background:#e5e5e5; border-radius:50%;">
      Rooms
    </a>
    <a href="#" class="quick-link-card">
      <img src="/images/cat-systems.jpg" alt="Kitchen systems" style="background:#e5e5e5;">
      Kitchen systems
    </a>
    <a href="#" class="quick-link-card">
      <img src="/images/cat-cabinets.jpg" alt="Kitchen cabinets" style="background:#e5e5e5;">
      Kitchen cabinets
    </a>
    <a href="#" class="quick-link-card">
      <img src="/images/cat-countertops.jpg" alt="Kitchen countertops" style="background:#e5e5e5;">
      Kitchen countertops
    </a>
    <a href="#" class="quick-link-card">
      <img src="/images/cat-appliances.jpg" alt="Kitchen appliances" style="background:#e5e5e5;">
      Kitchen appliances
    </a>
    <a href="#" class="quick-link-card">
      <img src="/images/cat-organization.jpg" alt="Kitchen cabinet & drawer organization" style="background:#e5e5e5;">
      Kitchen cabinet &<br>drawer organization
    </a>
    <a href="#" class="quick-link-card">
      <img src="/images/cat-wall.jpg" alt="Kitchen organization & wall storage" style="background:#e5e5e5;">
      Kitchen organization<br>& wall storage
    </a>
  </div>

  <div class="cookie-banner">
    <div>
      IKEA US and our digital partners use cookies on this site. Some are strictly necessary to run the site and others are used for measuring site usage, enabling personalization and for advertising, marketing, and social media. View our <a href="#">Privacy Policy</a>, <a href="#">California Notice at Collection</a>, and <a href="#">Cookie Policy</a> for more information.
    </div>
    <div class="cookie-buttons">
      <button class="cookie-btn">Your privacy choices</button>
      <button class="cookie-btn primary">OK</button>
    </div>
  </div>
</div>
```

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --text-main: #111111;
      font-family: system-ui, -apple-system, sans-serif;
      max-width: 1440px;
      margin: 0 auto;
      padding: 0 24px 40px 24px;
    }
    .comp-hero * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .comp-hero .hero-container {
      position: relative;
      width: 100%;
      aspect-ratio: 21 / 9;
      background-color: #e5e5e5;
      overflow: hidden;
      margin-bottom: 16px;
    }
    .comp-hero .hero-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-hero .hero-overlay {
      position: absolute;
      bottom: 40px;
      left: 40px;
      color: #ffffff;
    }
    .comp-hero .hero-title {
      font-size: 14px;
      font-weight: 700;
      margin-bottom: 4px;
      text-transform: uppercase;
    }
    .comp-hero .hero-price {
      font-size: 40px;
      font-weight: 700;
    }
    .comp-hero .hero-caption {
      font-size: 12px;
      color: #484848;
    }
    @media (max-width: 768px) {
      .comp-hero .hero-container { aspect-ratio: 4 / 3; }
      .comp-hero .hero-overlay { bottom: 24px; left: 24px; }
      .comp-hero .hero-price { font-size: 28px; }
    }
  </style>
  <div class="hero-container">
    <img src="/images/kitchen-hero-main.jpg" alt="Modern kitchen with green cabinets and wooden island" class="hero-image">
    <div class="hero-overlay">
      <div class="hero-title">SEKTION/TISTORP</div>
      <div class="hero-price">$9,575.98</div>
    </div>
  </div>
  <div class="hero-caption">
    Price includes total kitchen including kitchen furniture and fittings, countertops and wall panels, lighting, home appliances. Excludes accessories and other room furniture. Book an appointment for a personalized quote.
  </div>
</div>
```

```html
<div class="comp-intro-accordions">
  <style>
    .comp-intro-accordions {
      --text-main: #111111;
      --text-secondary: #484848;
      --border: #dfdfdf;
      font-family: system-ui, -apple-system, sans-serif;
      max-width: 1440px;
      margin: 0 auto;
      padding: 0 24px 40px 24px;
    }
    .comp-intro-accordions * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .comp-intro-accordions .intro-text {
      max-width: 600px;
      margin-bottom: 40px;
    }
    .comp-intro-accordions h2 {
      font-size: 24px;
      font-weight: 700;
      margin-bottom: 16px;
      color: var(--text-main);
    }
    .comp-intro-accordions p {
      font-size: 14px;
      line-height: 1.5;
      color: var(--text-secondary);
      margin-bottom: 24px;
    }
    .comp-intro-accordions .btn-primary {
      display: inline-block;
      background-color: var(--text-main);
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 700;
      font-size: 14px;
    }
    .comp-intro-accordions .btn-primary:hover {
      background-color: #333333;
    }
    .comp-intro-accordions .accordion {
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }
    .comp-intro-accordions .accordion-summary {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px 0;
      cursor: pointer;
      font-weight: 700;
      font-size: 16px;
      color: var(--text-main);
      list-style: none;
    }
    .comp-intro-accordions .accordion-summary::-webkit-details-marker {
      display: none;
    }
    .comp-intro-accordions .accordion-summary svg {
      width: 24px;
      height: 24px;
      transition: transform 0.2s;
    }
    .comp-intro-accordions details[open] .accordion-summary svg {
      transform: rotate(180deg);
    }
    .comp-intro-accordions .accordion-content {
      padding-bottom: 24px;
      font-size: 14px;
      color: var(--text-secondary);
    }
    
    .comp-intro-accordions .styles-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      margin-top: 40px;
      margin-bottom: 40px;
    }
    .comp-intro-accordions .style-card {
      text-decoration: none;
      color: var(--text-main);
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .comp-intro-accordions .style-card img {
      width: 100%;
      aspect-ratio: 1 / 1;
      object-fit: cover;
      background-color: #e5e5e5;
    }
    .comp-intro-accordions .style-card-title {
      font-size: 16px;
      font-weight: 700;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .comp-intro-accordions .style-card:hover .style-card-title {
      text-decoration: underline;
    }
    .comp-intro-accordions .style-card-title svg {
      width: 24px;
      height: 24px;
    }

    .comp-intro-accordions .link-list {
      display: flex;
      flex-direction: column;
    }
    .comp-intro-accordions .link-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px 0;
      border-bottom: 1px solid var(--border);
      text-decoration: none;
      color: var(--text-main);
      font-weight: 700;
      font-size: 14px;
    }
    .comp-intro-accordions .link-item:hover {
      text-decoration: underline;
    }
    .comp-intro-accordions .link-item svg {
      width: 24px;
      height: 24px;
    }

    @media (max-width: 768px) {
      .comp-intro-accordions .styles-grid { grid-template-columns: 1fr; }
    }
  </style>

  <div class="intro-text">
    <h2>Design your dream kitchen</h2>
    <p>Transform your dream kitchen into reality with IKEA! Explore our wide selection of materials, colors, finishes and styles to create a space that's uniquely yours.</p>
    <a href="#" class="btn-primary">Book a free kitchen appointment</a>
  </div>

  <details class="accordion">
    <summary class="accordion-summary">
      Kitchen deals and offers
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
    </summary>
    <div class="accordion-content">
      IKEA Summer Sale savings, plus offers on custom countertops and dinnerware thru 7/2.
    </div>
  </details>

  <div class="styles-grid">
    <a href="#" class="style-card">
      <img src="/images/style-fronts.jpg" alt="Kitchen fronts">
      <div class="style-card-title">
        Save on select kitchen fronts, countertops & faucets*
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </div>
    </a>
    <a href="#" class="style-card">
      <img src="/images/style-countertops.jpg" alt="Custom countertops">
      <div class="style-card-title">
        15% off select custom countertops*
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </div>
    </a>
    <a href="#" class="style-card">
      <img src="/images/style-dinnerware.jpg" alt="Dinnerware">
      <div class="style-card-title">
        20% off select dinnerware*
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </div>
    </a>
  </div>

  <div class="link-list">
    <a href="#" class="link-item">
      Discover your kitchen style
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
    </a>
    <a href="#" class="link-item">
      Find a kitchen color that feels like you
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
    </a>
    <a href="#" class="link-item">
      Kitchen planning services - your vision, our expertise
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
    </a>
    <a href="#" class="link-item">
      Choose financing that fits you
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
    </a>
    <a href="#" class="link-item">
      Order today and install with ease
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
    </a>
  </div>
</div>
```

```html
<div class="comp-systems-grid">
  <style>
    .comp-systems-grid {
      --text-main: #111111;
      --text-secondary: #484848;
      --bg-card: #f5f5f5;
      --border: #dfdfdf;
      font-family: system-ui, -apple-system, sans-serif;
      max-width: 1440px;
      margin: 0 auto;
      padding: 40px 24px;
    }
    .comp-systems-grid * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .comp-systems-grid h2 {
      font-size: 24px;
      font-weight: 700;
      margin-bottom: 24px;
      color: var(--text-main);
    }
    .comp-systems-grid .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }
    .comp-systems-grid .card {
      background-color: var(--bg-card);
      display: flex;
      flex-direction: column;
      text-decoration: none;
      color: var(--text-main);
      position: relative;
    }
    .comp-systems-grid .card img {
      width: 100%;
      aspect-ratio: 4 / 3;
      object-fit: cover;
      background-color: #e5e5e5;
    }
    .comp-systems-grid .card-content {
      padding: 24px;
      flex-grow: 1;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .comp-systems-grid .card h3 {
      font-size: 18px;
      font-weight: 700;
    }
    .comp-systems-grid .card p {
      font-size: 14px;
      color: var(--text-secondary);
      line-height: 1.5;
      margin-bottom: 32px;
    }
    .comp-systems-grid .card-btn {
      position: absolute;
      bottom: 24px;
      left: 24px;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: #ffffff;
      border: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: border-color 0.2s;
    }
    .comp-systems-grid .card:hover .card-btn {
      border-color: var(--text-main);
    }
    .comp-systems-grid .card-btn svg {
      width: 20px;
      height: 20px;
    }
    @media (max-width: 768px) {
      .comp-systems-grid .grid { grid-template-columns: 1fr; }
    }
  </style>
  <h2>Explore our different kitchen systems</h2>
  <div class="grid">
    <a href="#" class="card">
      <img src="/images/system-sektion.jpg" alt="SEKTION kitchens">
      <div class="card-content">
        <h3>SEKTION kitchens</h3>
        <p>Our most flexible kitchen ever—endless choices, built to last, designed to be 100% you.</p>
        <div class="card-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </div>
    </a>
    <a href="#" class="card">
      <img src="/images/system-knoxhult.jpg" alt="KNOXHULT kitchens">
      <div class="card-content">
        <h3>KNOXHULT kitchens</h3>
        <p>A straightforward kitchen with everything included. Simple, affordable, ready to go.</p>
        <div class="card-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </div>
    </a>
    <a href="#" class="card">
      <img src="/images/system-kitchenettes.jpg" alt="Kitchenettes">
      <div class="card-content">
        <h3>Kitchenettes</h3>
        <p>Smart modular systems that fit your space, style and everyday life.</p>
        <div class="card-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </div>
    </a>
  </div>
</div>
```

```html
<div class="comp-product-carousel-dining">
  <style>
    .comp-product-carousel-dining {
      --text-main: #111111;
      --text-secondary: #484848;
      --border: #dfdfdf;
      --blue: #0058a3;
      --green: #0a8a00;
      --red: #cc0008;
      font-family: system-ui, -apple-system, sans-serif;
      max-width: 1440px;
      margin: 0 auto;
      padding: 40px 24px;
    }
    .comp-product-carousel-dining * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .comp-product-carousel-dining .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-bottom: 32px;
    }
    .comp-product-carousel-dining .header-text {
      max-width: 600px;
    }
    .comp-product-carousel-dining h2 {
      font-size: 24px;
      font-weight: 700;
      margin-bottom: 8px;
    }
    .comp-product-carousel-dining p {
      font-size: 14px;
      color: var(--text-secondary);
    }
    .comp-product-carousel-dining .btn-outline {
      border: 1px solid var(--border);
      background: transparent;
      padding: 8px 24px;
      border-radius: 50px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
    }
    .comp-product-carousel-dining .btn-outline:hover {
      border-color: var(--text-main);
    }
    .comp-product-carousel-dining .carousel {
      display: flex;
      gap: 16px;
      overflow-x: auto;
      padding-bottom: 24px;
      scrollbar-width: none;
    }
    .comp-product-carousel-dining .carousel::-webkit-scrollbar { display: none; }
    
    .comp-product-carousel-dining .product-card {
      min-width: 240px;
      flex: 1;
      display: flex;
      flex-direction: column;
      position: relative;
    }
    .comp-product-carousel-dining .badge {
      position: absolute;
      top: 8px;
      left: 8px;
      background-color: var(--text-main);
      color: #ffffff;
      font-size: 12px;
      font-weight: 700;
      padding: 4px 8px;
      z-index: 1;
    }
    .comp-product-carousel-dining .product-img {
      width: 100%;
      aspect-ratio: 1 / 1;
      object-fit: contain;
      background-color: transparent;
      margin-bottom: 16px;
    }
    .comp-product-carousel-dining .product-title {
      font-size: 14px;
      font-weight: 700;
      margin-bottom: 4px;
    }
    .comp-product-carousel-dining .product-desc {
      font-size: 14px;
      color: var(--text-secondary);
      margin-bottom: 8px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .comp-product-carousel-dining .product-price {
      font-size: 24px;
      font-weight: 700;
      margin-bottom: 8px;
      display: flex;
      align-items: flex-start;
    }
    .comp-product-carousel-dining .product-price sup {
      font-size: 12px;
      margin-top: 4px;
    }
    .comp-product-carousel-dining .product-rating {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      color: var(--text-secondary);
      margin-bottom: 16px;
    }
    .comp-product-carousel-dining .stars {
      display: flex;
      color: var(--text-main);
    }
    .comp-product-carousel-dining .stars svg { width: 12px; height: 12px; fill: currentColor; }
    
    .comp-product-carousel-dining .product-actions {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
    }
    .comp-product-carousel-dining .btn-cart {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: var(--blue);
      color: #ffffff;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .comp-product-carousel-dining .btn-cart:hover { background-color: #004a8a; }
    .comp-product-carousel-dining .btn-cart svg { width: 20px; height: 20px; fill: currentColor; }
    .comp-product-carousel-dining .btn-fav {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: transparent;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--text-main);
    }
    .comp-product-carousel-dining .btn-fav:hover { background-color: #f5f5f5; }
    .comp-product-carousel-dining .btn-fav svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; }
    
    .comp-product-carousel-dining .delivery-info {
      font-size: 12px;
      color: var(--text-secondary);
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .comp-product-carousel-dining .delivery-info span {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .comp-product-carousel-dining .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: var(--green);
    }
    .comp-product-carousel-dining .variants {
      display: flex;
      gap: 4px;
      margin-top: 8px;
    }
    .comp-product-carousel-dining .variant-swatch {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 1px solid var(--border);
      background-color: #e5e5e5;
    }
    @media (max-width: 768px) {
      .comp-product-carousel-dining .header { flex-direction: column; align-items: flex-start; gap: 16px; }
    }
  </style>
  
  <div class="header">
    <div class="header-text">
      <h2>A perfect match for any dining space, from cozy to grand</h2>
      <p>These dining favorites bring people together, whether it's pancakes at sunrise or pasta at midnight.</p>
    </div>
    <button class="btn-outline">Shop all dining room sets</button>
  </div>

  <div class="carousel">
    <!-- Product 1 -->
    <div class="product-card">
      <img src="/images/prod-hagernas.jpg" alt="HÄGERNÄS" class="product-img">
      <div class="product-title">HÄGERNÄS</div>
      <div class="product-desc">Table and 4 chairs, pine</div>
      <div class="product-price">$259<sup>99</sup></div>
      <div class="product-rating">
        <div class="stars"><svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg><svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg><svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg><svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l

---

## Page: Desktop-Light.Png

### Global Header & Navigation
- **Category:** Global Header
- **Position:** above fold
- **Conversion Function:** navigation, utility
- **Tags:** top-bar, main-nav, search, breadcrumbs, notification-banner
- **Reusability:** high

```html
<div class="comp-global-header">
  <style>
    .comp-global-header {
      --color-text-main: #111111;
      --color-text-muted: #484848;
      --color-bg-main: #ffffff;
      --color-bg-dark: #111111;
      --color-bg-muted: #f5f5f5;
      --color-border: #dfdfdf;
      --color-accent: #0058a3;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      width: 100%;
    }
    .comp-global-header * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .comp-global-header .top-bar {
      background-color: var(--color-bg-dark);
      color: var(--color-bg-main);
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 24px;
      font-size: 12px;
      font-weight: 700;
    }
    .comp-global-header .top-bar-left,
    .comp-global-header .top-bar-right {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .comp-global-header .top-bar a {
      color: var(--color-bg-main);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .comp-global-header .main-nav {
      background-color: var(--color-bg-main);
      padding: 16px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--color-border);
    }
    .comp-global-header .nav-left {
      display: flex;
      align-items: center;
      gap: 32px;
    }
    .comp-global-header .logo {
      width: 90px;
      height: 36px;
      background-color: #0058a3;
      color: #ffdb00;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 900;
      font-size: 24px;
      letter-spacing: -1px;
    }
    .comp-global-header .nav-links {
      display: flex;
      gap: 24px;
    }
    .comp-global-header .nav-links a {
      color: var(--color-text-main);
      text-decoration: none;
      font-size: 14px;
      font-weight: 700;
    }
    .comp-global-header .nav-center {
      flex: 1;
      max-width: 600px;
      margin: 0 32px;
    }
    .comp-global-header .search-bar {
      display: flex;
      align-items: center;
      background-color: var(--color-bg-muted);
      border-radius: 50px;
      padding: 12px 24px;
      width: 100%;
    }
    .comp-global-header .search-bar input {
      border: none;
      background: transparent;
      width: 100%;
      font-size: 16px;
      outline: none;
      margin-left: 12px;
    }
    .comp-global-header .nav-right {
      display: flex;
      align-items: center;
      gap: 24px;
    }
    .comp-global-header .icon-btn {
      background: none;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-global-header .breadcrumbs {
      padding: 16px 24px;
      font-size: 12px;
      color: var(--color-text-muted);
    }
    .comp-global-header .breadcrumbs a {
      color: var(--color-text-main);
      text-decoration: none;
    }
    .comp-global-header .breadcrumbs span {
      margin: 0 8px;
    }
    .comp-global-header .info-banner {
      margin: 0 24px 24px;
      padding: 16px;
      background-color: var(--color-bg-main);
      border: 1px solid var(--color-border);
      border-left: 4px solid var(--color-accent);
      font-size: 14px;
      color: var(--color-text-main);
    }
    .comp-global-header .info-banner a {
      color: var(--color-text-main);
      text-decoration: underline;
    }
    @media (max-width: 1024px) {
      .comp-global-header .nav-links,
      .comp-global-header .search-bar {
        display: none;
      }
    }
  </style>
  
  <div class="top-bar">
    <div class="top-bar-left">
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
        US | English
      </a>
    </div>
    <div class="top-bar-right">
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H4v-4h11v4zm0-5H4V9h11v4zm5 5h-4V9h4v9z"/></svg>
        02293
      </a>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
        Stoughton, MA
      </a>
    </div>
  </div>

  <div class="main-nav">
    <div class="nav-left">
      <div class="logo">IKEA</div>
      <div class="nav-links">
        <a href="#">Products</a>
        <a href="#">Rooms</a>
        <a href="#">Deals</a>
        <a href="#">Design & ideas</a>
        <a href="#">Services</a>
      </div>
    </div>
    <div class="nav-center">
      <div class="search-bar">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
        <input type="text" placeholder="What are you looking for?">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
      </div>
    </div>
    <div class="nav-right">
      <button class="icon-btn">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      </button>
      <button class="icon-btn">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
      <button class="icon-btn">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
      </button>
    </div>
  </div>

  <div class="breadcrumbs">
    <a href="#">Rooms</a> <span>›</span> Kitchen
  </div>

  <div class="info-banner">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle; margin-right: 8px;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
    Thinking about your dream kitchen? <a href="#">Book an appointment with a kitchen expert or call us at 1-888-888-4532 to get started.</a>
  </div>
</div>
```

### Page Header & Category Navigation
- **Category:** Category Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** horizontal-scroll, category-grid
- **Reusability:** high

```html
<div class="comp-page-header-categories">
  <style>
    .comp-page-header-categories {
      --color-text-main: #111111;
      --color-bg-muted: #f5f5f5;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 0 24px 40px;
    }
    .comp-page-header-categories h1 {
      font-size: 40px;
      font-weight: 700;
      color: var(--color-text-main);
      margin: 0 0 32px 0;
    }
    .comp-page-header-categories .category-scroll {
      display: flex;
      gap: 16px;
      overflow-x: auto;
      padding-bottom: 16px;
      scrollbar-width: none;
    }
    .comp-page-header-categories .category-scroll::-webkit-scrollbar {
      display: none;
    }
    .comp-page-header-categories .category-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-decoration: none;
      color: var(--color-text-main);
      min-width: 120px;
      gap: 12px;
    }
    .comp-page-header-categories .category-img {
      width: 120px;
      height: 120px;
      background-color: var(--color-bg-muted);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-page-header-categories .category-img div {
      width: 80%;
      height: 60%;
      background-color: #e0e0e0;
    }
    .comp-page-header-categories .category-name {
      font-size: 14px;
      text-align: center;
      font-weight: 400;
      line-height: 1.4;
    }
  </style>
  
  <h1>Kitchen</h1>
  <div class="category-scroll">
    <a href="#" class="category-item">
      <div class="category-img" style="border-radius: 50%;"><div></div></div>
      <span class="category-name">Rooms</span>
    </a>
    <a href="#" class="category-item">
      <div class="category-img"><div></div></div>
      <span class="category-name">Kitchen systems</span>
    </a>
    <a href="#" class="category-item">
      <div class="category-img"><div></div></div>
      <span class="category-name">Kitchen cabinets</span>
    </a>
    <a href="#" class="category-item">
      <div class="category-img"><div></div></div>
      <span class="category-name">Kitchen countertops</span>
    </a>
    <a href="#" class="category-item">
      <div class="category-img"><div></div></div>
      <span class="category-name">Kitchen appliances</span>
    </a>
    <a href="#" class="category-item">
      <div class="category-img"><div></div></div>
      <span class="category-name">Kitchen cabinet &<br>drawer organization</span>
    </a>
    <a href="#" class="category-item">
      <div class="category-img"><div></div></div>
      <span class="category-name">Kitchen organization<br>& wall storage</span>
    </a>
  </div>
</div>
```

### Hero Section & Cookie Banner
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen, direct-response
- **Tags:** hero-image, price-overlay, cookie-banner, cta-button
- **Reusability:** medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --color-text-main: #111111;
      --color-text-muted: #484848;
      --color-bg-main: #ffffff;
      --color-bg-dark: #111111;
      --color-border: #dfdfdf;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 0 24px 40px;
    }
    .comp-hero-section .cookie-banner {
      background-color: var(--color-bg-main);
      border: 1px solid var(--color-border);
      padding: 16px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
      font-size: 12px;
      color: var(--color-text-main);
      gap: 24px;
    }
    .comp-hero-section .cookie-banner a {
      color: var(--color-text-main);
      text-decoration: underline;
    }
    .comp-hero-section .cookie-btns {
      display: flex;
      gap: 12px;
      flex-shrink: 0;
    }
    .comp-hero-section .btn-dark {
      background-color: var(--color-bg-dark);
      color: var(--color-bg-main);
      border: none;
      border-radius: 50px;
      padding: 12px 24px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .comp-hero-section .hero-container {
      position: relative;
      width: 100%;
      height: 600px;
      background-color: #e0e0e0;
      margin-bottom: 16px;
    }
    .comp-hero-section .price-tag {
      position: absolute;
      bottom: 40px;
      left: 40px;
      background-color: rgba(17, 17, 17, 0.8);
      color: var(--color-bg-main);
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .comp-hero-section .price-tag-title {
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
    }
    .comp-hero-section .price-tag-price {
      font-size: 40px;
      font-weight: 700;
    }
    .comp-hero-section .hero-caption {
      font-size: 12px;
      color: var(--color-text-muted);
      margin-bottom: 48px;
    }
    .comp-hero-section .design-cta {
      max-width: 600px;
    }
    .comp-hero-section .design-cta h2 {
      font-size: 24px;
      font-weight: 700;
      margin-bottom: 16px;
      color: var(--color-text-main);
    }
    .comp-hero-section .design-cta p {
      font-size: 14px;
      color: var(--color-text-muted);
      margin-bottom: 24px;
      line-height: 1.5;
    }
    @media (max-width: 768px) {
      .comp-hero-section .cookie-banner {
        flex-direction: column;
        align-items: flex-start;
      }
      .comp-hero-section .hero-container {
        height: 400px;
      }
      .comp-hero-section .price-tag {
        bottom: 20px;
        left: 20px;
        padding: 16px;
      }
      .comp-hero-section .price-tag-price {
        font-size: 28px;
      }
    }
  </style>

  <div class="cookie-banner">
    <div>
      IKEA US and our digital partners use cookies on this site. Some are strictly necessary to run the site and others are used for measuring site usage, enabling personalization and for advertising, marketing, and social media. View our <a href="#">Privacy Policy</a>, <a href="#">California Notice at Collection</a>, and <a href="#">Cookie Policy</a> for more information.
    </div>
    <div class="cookie-btns">
      <button class="btn-dark">Your privacy choices</button>
      <button class="btn-dark">OK</button>
    </div>
  </div>

  <div class="hero-container">
    <div class="price-tag">
      <span class="price-tag-title">SEKTION/TISTORP</span>
      <span class="price-tag-price">$9,575.98</span>
    </div>
  </div>
  
  <div class="hero-caption">
    Price includes total kitchen including kitchen furniture and fittings, countertops and wall panels, lighting, home appliances. Excludes accessories and other room furniture. Book an appointment for a personalized quote.
  </div>

  <div class="design-cta">
    <h2>Design your dream kitchen</h2>
    <p>Transform your dream kitchen into reality with IKEA! Explore our wide selection of materials, colors, finishes and styles to create a space that's uniquely yours.</p>
    <button class="btn-dark">Book a free kitchen appointment</button>
  </div>
</div>
```

### Promotions & Accordions
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** direct-response, education
- **Tags:** accordion, promo-cards, grid
- **Reusability:** medium

```html
<div class="comp-promotions-accordions">
  <style>
    .comp-promotions-accordions {
      --color-text-main: #111111;
      --color-text-muted: #484848;
      --color-border: #dfdfdf;
      --color-bg-muted: #f5f5f5;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 0 24px 40px;
    }
    .comp-promotions-accordions .accordion-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px 0;
      border-top: 1px solid var(--color-border);
      border-bottom: 1px solid var(--color-border);
      cursor: pointer;
      font-weight: 700;
      font-size: 16px;
      color: var(--color-text-main);
    }
    .comp-promotions-accordions .accordion-content {
      padding: 24px 0;
    }
    .comp-promotions-accordions .promo-text {
      font-size: 14px;
      color: var(--color-text-muted);
      margin-bottom: 24px;
    }
    .comp-promotions-accordions .promo-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      margin-bottom: 40px;
    }
    .comp-promotions-accordions .promo-card {
      display: flex;
      flex-direction: column;
      gap: 16px;
      text-decoration: none;
      color: var(--color-text-main);
    }
    .comp-promotions-accordions .promo-img {
      width: 100%;
      aspect-ratio: 1;
      background-color: var(--color-bg-muted);
    }
    .comp-promotions-accordions .promo-title {
      font-size: 16px;
      font-weight: 700;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    .comp-promotions-accordions .accordion-list {
      border-top: 1px solid var(--color-border);
    }
    .comp-promotions-accordions .accordion-list-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px 0;
      border-bottom: 1px solid var(--color-border);
      cursor: pointer;
      font-weight: 700;
      font-size: 14px;
      color: var(--color-text-main);
    }
    @media (max-width: 768px) {
      .comp-promotions-accordions .promo-grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="accordion-header">
    <span>Kitchen deals and offers</span>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg>
  </div>
  
  <div class="accordion-content">
    <div class="promo-text">IKEA Summer Sale savings, plus offers on custom countertops and dinnerware thru 7/2.</div>
    <div class="promo-grid">
      <a href="#" class="promo-card">
        <div class="promo-img"></div>
        <div class="promo-title">
          <span>Save on select kitchen fronts, countertops & faucets*</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </a>
      <a href="#" class="promo-card">
        <div class="promo-img"></div>
        <div class="promo-title">
          <span>15% off select custom countertops*</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </a>
      <a href="#" class="promo-card">
        <div class="promo-img"></div>
        <div class="promo-title">
          <span>20% off select dinnerware*</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </a>
    </div>
  </div>

  <div class="accordion-list">
    <div class="accordion-list-item">
      <span>Discover your kitchen style</span>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
    </div>
    <div class="accordion-list-item">
      <span>Find a kitchen color that feels like you</span>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
    </div>
    <div class="accordion-list-item">
      <span>Kitchen planning services - your vision, our expertise</span>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
    </div>
    <div class="accordion-list-item">
      <span>Choose financing that fits you</span>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
    </div>
    <div class="accordion-list-item">
      <span>Order today and install with ease</span>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
    </div>
  </div>
</div>
```

### Kitchen Systems Cards
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, navigation
- **Tags:** 3-col-grid, cards
- **Reusability:** high

```html
<div class="comp-kitchen-systems">
  <style>
    .comp-kitchen-systems {
      --color-text-main: #111111;
      --color-text-muted: #484848;
      --color-bg-muted: #f5f5f5;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 0 24px 40px;
    }
    .comp-kitchen-systems h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--color-text-main);
      margin-bottom: 24px;
    }
    .comp-kitchen-systems .systems-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }
    .comp-kitchen-systems .system-card {
      background-color: var(--color-bg-muted);
      display: flex;
      flex-direction: column;
      text-decoration: none;
      color: var(--color-text-main);
    }
    .comp-kitchen-systems .system-img {
      width: 100%;
      aspect-ratio: 4/3;
      background-color: #e0e0e0;
    }
    .comp-kitchen-systems .system-content {
      padding: 24px;
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    .comp-kitchen-systems .system-title {
      font-size: 18px;
      font-weight: 700;
      margin-bottom: 8px;
    }
    .comp-kitchen-systems .system-desc {
      font-size: 14px;
      color: var(--color-text-muted);
      margin-bottom: 24px;
      line-height: 1.5;
      flex: 1;
    }
    .comp-kitchen-systems .icon-btn-circle {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid var(--color-text-main);
      display: flex;
      align-items: center;
      justify-content: center;
      align-self: flex-start;
    }
    @media (max-width: 768px) {
      .comp-kitchen-systems .systems-grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <h2>Explore our different kitchen systems</h2>
  <div class="systems-grid">
    <a href="#" class="system-card">
      <div class="system-img"></div>
      <div class="system-content">
        <div class="system-title">SEKTION kitchens</div>
        <div class="system-desc">Our most flexible kitchen ever—endless choices, built to last, designed to be 100% you.</div>
        <div class="icon-btn-circle">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </div>
    </a>
    <a href="#" class="system-card">
      <div class="system-img"></div>
      <div class="system-content">
        <div class="system-title">KNOXHULT kitchens</div>
        <div class="system-desc">A straightforward kitchen with everything included. Simple, affordable, ready to go.</div>
        <div class="icon-btn-circle">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </div>
    </a>
    <a href="#" class="system-card">
      <div class="system-img"></div>
      <div class="system-content">
        <div class="system-title">Kitchenettes</div>
        <div class="system-desc">Smart modular systems that fit your space, and everyday life.</div>
        <div class="icon-btn-circle">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </div>
    </a>
  </div>
</div>
```

### Product Showcase (Dining)
- **Category:** Product Grid
- **Position:** mid page
- **Conversion Function:** direct-response
- **Tags:** 5-col-grid, product-cards, add-to-cart
- **Reusability:** high

```html
<div class="comp-product-showcase-dining">
  <style>
    .comp-product-showcase-dining {
      --color-text-main: #111111;
      --color-text-muted: #484848;
      --color-accent: #0058a3;
      --color-secondary: #cc0008;
      --color-bg-main: #ffffff;
      --color-border: #dfdfdf;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 0 24px 40px;
    }
    .comp-product-showcase-dining .header-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-bottom: 24px;
    }
    .comp-product-showcase-dining .header-text {
      max-width: 600px;
    }
    .comp-product-showcase-dining h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--color-text-main);
      margin-bottom: 8px;
    }
    .comp-product-showcase-dining p {
      font-size: 14px;
      color: var(--color-text-muted);
    }
    .comp-product-showcase-dining .btn-outline {
      border: 1px solid var(--color-text-main);
      background: transparent;
      border-radius: 50px;
      padding: 10px 20px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
    }
    .comp-product-showcase-dining .product-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 16px;
    }
    .comp-product-showcase-dining .product-card {
      display: flex;
      flex-direction: column;
      position: relative;
    }
    .comp-product-showcase-dining .product-img {
      width: 100%;
      aspect-ratio: 1;
      background-color: #f5f5f5;
      margin-bottom: 12px;
    }
    .comp-product-showcase-dining .badge-dark {
      position: absolute;
      top: 8px;
      right: 8px;
      background-color: var(--color-text-main);
      color: var(--color-bg-main);
      font-size: 10px;
      font-weight: 700;
      padding: 4px 8px;
    }
    .comp-product-showcase-dining .product-title {
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    .comp-product-showcase-dining .product-desc {
      font-size: 14px;
      color: var(--color-text-muted);
      margin-bottom: 8px;
      line-height: 1.4;
    }
    .comp-product-showcase-dining .product-price {
      font-size: 24px;
      font-weight: 700;
      margin-bottom: 8px;
      display: flex;
      align-items: flex-start;
    }
    .comp-product-showcase-dining .product-price sup {
      font-size: 12px;
      margin-top: 4px;
    }
    .comp-product-showcase-dining .price-red {
      color: var(--color-secondary);
    }
    .comp-product-showcase-dining .price-strike {
      font-size: 12px;
      color: var(--color-text-muted);
      text-decoration: line-through;
      margin-bottom: 4px;
    }
    .comp-product-showcase-dining .rating {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      color: var(--color-text-muted);
      margin-bottom: 12px;
    }
    .comp-product-showcase-dining .rating svg {
      width: 12px;
      height: 12px;
      fill: var(--color-text-main);
    }
    .comp-product-showcase-dining .card-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }
    .comp-product-showcase-dining .btn-cart {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: var(--color-accent);
      color: var(--color-bg-main);
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .comp-product-showcase-dining .btn-fav {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--color-text-muted);
    }
    .comp-product-showcase-dining .availability {
      font-size: 12px;
      color: var(--color-text-muted);
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-bottom: 8px;
    }
    .comp-product-showcase-dining .availability span {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .comp-product-showcase-dining .dot-green {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: #0a8a00;
    }
    .comp-product-showcase-dining .variants {
      display: flex;
      gap: 4px;
    }
    .comp-product-showcase-dining .variant-dot {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 1px solid var(--color-border);
    }
    @media (max-width: 1024px) {
      .comp-product-showcase-dining .product-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    @media (max-width: 768px) {
      .comp-product-showcase-dining .header-row {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
      }
      .comp-product-showcase-dining .product-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  </style>

  <div class="header-row">
    <div class="header-text">
      <h2>A perfect match for any dining space, from cozy to grand</h2>
      <p>These dining favorites bring people together, whether it's pancakes at sunrise or pasta at midnight.</p>
    </div>
    <button class="btn-outline">Shop all dining room sets</button>
  </div>

  <div class="product-grid">
    <!-- Product 1 -->
    <div class="product-card">
      <div class="product-img"></div>
      <div class="product-title">HÄGERNÄS</div>
      <div class="product-desc">Table and 4 chairs, pine</div>
      <div class="product-price">$259<sup>99</sup></div>
      <div class="rating">
        <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        (449)
      </div>
      <div class="card-actions">
        <button class="btn-cart"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></button>
        <button class="btn-fav"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></button>
      </div>
      <div class="availability">
        <span><div class="dot-green"></div> Available for delivery</span>
        <span><div class="dot-green"></div> In stock in Stoughton, MA</span>
      </div>
      <div style="font-size: 12px; color: var(--color-text-muted); margin-bottom: 4px;">More options</div>
      <div class="variants">
        <div class="variant-dot" style="background-color: #e6d5c3;"></div>
        <div class="variant-dot" style="background-color: #4a4a4a;"></div>
        <div class="variant-dot" style="background-color: #8b5a2b;"></div>
      </div>
    </div>
    
    <!-- Product 2 -->
    <div class="product-card">
      <div class="product-img"></div>
      <div class="product-title">NORDEN / HÖGVED</div>
      <div class="product-desc">Table and 2 chairs, birch/birch veneer, 10 1/4/35/59 7/8 "</div>
      <div class="product-price">$549<sup>99</sup></div>
      <div class="card-actions" style="margin-top: 24px;">
        <button class="btn-cart"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></button>
        <button class="btn-fav"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></button>
      </div>
      <div class="availability">
        <span><div class="dot-green"></div> Available for delivery</span>
        <span><div class="dot-green"></div> In stock in Stoughton, MA</span>
      </div>
      <div style="font-size: 12px; color: var(--color-text-muted); margin-bottom: 4px;">More options</div>
      <div class="variants">
        <div class="variant-dot" style="background-color: #d2b48c;"></div>
      </div>
    </div>

    <!-- Product 3 -->
    <div class="product-card">
      <div class="product-img"></div>
      <div class="product-title">SANDSBERG</div>
      <div class="product-desc">Table and 4 chairs, black black/black, 43 1/4x26 3/8 "</div>
      <div class="product-price">$129<sup>99</sup></div>
      <div class="rating">
        <svg viewBox="0 0 24 24

---

## Page: Full-Page.Png

### Breadcrumbs & Promo Banner
- **Category:** Navigation, Promotional Banner
- **Position:** above fold
- **Conversion Function:** navigation, awareness
- **Tags:** breadcrumbs, promo-banner, info-alert
- **Reusability:** high

```html
<div class="comp-breadcrumbs-promo">
  <style>
    .comp-breadcrumbs-promo {
      --color-text: #111111;
      --color-text-light: #484848;
      --color-bg-banner: #f5f5f5;
      --color-accent: #0058a3;
      --font-sans: system-ui, -apple-system, sans-serif;
      --spacing-md: 16px;
      --spacing-lg: 24px;
      
      font-family: var(--font-sans);
      max-width: 1440px;
      margin: 0 auto;
      padding: var(--spacing-lg) 5%;
    }

    .comp-breadcrumbs-promo .breadcrumbs {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: var(--color-text-light);
      margin-bottom: var(--spacing-lg);
    }

    .comp-breadcrumbs-promo .breadcrumbs a {
      color: var(--color-text-light);
      text-decoration: none;
    }

    .comp-breadcrumbs-promo .breadcrumbs a:hover {
      text-decoration: underline;
    }

    .comp-breadcrumbs-promo .breadcrumbs span {
      color: var(--color-text);
    }

    .comp-breadcrumbs-promo .promo-banner {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      background-color: var(--color-bg-banner);
      padding: var(--spacing-md);
      border-left: 4px solid var(--color-accent);
      font-size: 14px;
      color: var(--color-text);
      line-height: 1.5;
    }

    .comp-breadcrumbs-promo .promo-banner a {
      color: var(--color-text);
      text-decoration: underline;
      font-weight: 700;
    }

    .comp-breadcrumbs-promo .icon {
      width: 20px;
      height: 20px;
      fill: var(--color-accent);
      flex-shrink: 0;
      margin-top: 2px;
    }
  </style>

  <div class="breadcrumbs">
    <a href="#">Rooms</a>
    <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M9.29 15.88L13.17 12 9.29 8.12c-.39-.39-.39-1.02 0-1.41.39-.39 1.02-.39 1.41 0l4.59 4.59c.39.39.39 1.02 0 1.41L10.7 17.29c-.39.39-1.02.39-1.41 0-.38-.39-.39-1.03 0-1.41z"></path></svg>
    <span>Kitchen</span>
  </div>

  <div class="promo-banner">
    <svg class="icon" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"></path></svg>
    <div>
      Thinking about your dream kitchen? <a href="#">Book an appointment with a kitchen expert or call us at 1-888-888-4532 to get started.</a>
    </div>
  </div>
</div>
```

### Category Header & Grid
- **Category:** Navigation Grid
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** category-grid, visual-navigation
- **Reusability:** high

```html
<div class="comp-category-header">
  <style>
    .comp-category-header {
      --color-text: #111111;
      --color-bg-card: #f5f5f5;
      --color-bg-card-hover: #dfdfdf;
      --font-sans: system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      max-width: 1440px;
      margin: 0 auto;
      padding: 24px 5%;
    }

    .comp-category-header h1 {
      font-size: 40px;
      font-weight: 700;
      color: var(--color-text);
      margin: 0 0 32px 0;
      letter-spacing: -1px;
    }

    .comp-category-header .category-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
      gap: 16px;
    }

    @media (min-width: 1024px) {
      .comp-category-header .category-grid {
        grid-template-columns: repeat(8, 1fr);
      }
    }

    .comp-category-header .category-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background-color: var(--color-bg-card);
      padding: 16px 8px;
      text-decoration: none;
      color: var(--color-text);
      text-align: center;
      transition: background-color 0.2s ease;
      min-height: 120px;
    }

    .comp-category-header .category-card:hover {
      background-color: var(--color-bg-card-hover);
    }

    .comp-category-header .category-card img {
      width: 64px;
      height: 64px;
      object-fit: contain;
      margin-bottom: 12px;
    }

    .comp-category-header .category-card span {
      font-size: 12px;
      font-weight: 700;
      line-height: 1.4;
    }

    .comp-category-header .icon-circle {
      width: 48px;
      height: 48px;
      background-color: #fff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 12px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }
  </style>

  <h1>Kitchen</h1>

  <div class="category-grid">
    <a href="#" class="category-card">
      <div class="icon-circle">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z"></path></svg>
      </div>
      <span>Rooms</span>
    </a>
    <a href="#" class="category-card">
      <img src="/images/cat-kitchen-systems.jpg" alt="Kitchen systems" />
      <span>Kitchen systems</span>
    </a>
    <a href="#" class="category-card">
      <img src="/images/cat-kitchen-cabinets.jpg" alt="Kitchen cabinets" />
      <span>Kitchen cabinets</span>
    </a>
    <a href="#" class="category-card">
      <img src="/images/cat-kitchen-countertops.jpg" alt="Kitchen countertops" />
      <span>Kitchen countertops</span>
    </a>
    <a href="#" class="category-card">
      <img src="/images/cat-kitchen-appliances.jpg" alt="Kitchen appliances" />
      <span>Kitchen appliances</span>
    </a>
    <a href="#" class="category-card">
      <img src="/images/cat-kitchen-organization.jpg" alt="Kitchen cabinet & drawer organization" />
      <span>Kitchen cabinet &<br>drawer organization</span>
    </a>
    <a href="#" class="category-card">
      <img src="/images/cat-kitchen-wall.jpg" alt="Kitchen organization & wall storage" />
      <span>Kitchen organization<br>& wall storage</span>
    </a>
    <a href="#" class="category-card">
      <img src="/images/cat-kitchen-islands.jpg" alt="Kitchen islands & carts" />
      <span>Kitchen islands<br>& carts</span>
    </a>
  </div>
</div>
```

### Hero Banner with Hotspots
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** inspiration, direct-response
- **Tags:** hero-image, shoppable-image, price-tag
- **Reusability:** medium

```html
<div class="comp-hero-banner">
  <style>
    .comp-hero-banner {
      --font-sans: system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      max-width: 1440px;
      margin: 0 auto;
      padding: 0 5%;
      position: relative;
    }

    .comp-hero-banner .image-container {
      position: relative;
      width: 100%;
      height: 600px;
      background-color: #e5e5e5;
      overflow: hidden;
    }

    .comp-hero-banner img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .comp-hero-banner .hotspot-pill {
      position: absolute;
      top: 24px;
      left: 24px;
      background-color: #fff;
      padding: 8px 16px;
      border-radius: 64px;
      font-size: 12px;
      font-weight: 700;
      display: flex;
      gap: 8px;
      align-items: center;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .comp-hero-banner .hotspot-pill span:first-child {
      padding-right: 8px;
      border-right: 1px solid #dfdfdf;
    }

    .comp-hero-banner .price-overlay {
      position: absolute;
      bottom: 40px;
      left: 40px;
      color: #fff;
      text-shadow: 0 2px 4px rgba(0,0,0,0.5);
    }

    .comp-hero-banner .price-overlay h2 {
      font-size: 16px;
      margin: 0 0 4px 0;
      font-weight: 700;
      text-transform: uppercase;
    }

    .comp-hero-banner .price-overlay .price {
      font-size: 40px;
      font-weight: 700;
      margin: 0;
      letter-spacing: -1px;
    }

    .comp-hero-banner .disclaimer {
      font-size: 12px;
      color: #484848;
      margin-top: 12px;
      line-height: 1.5;
    }

    .comp-hero-banner .pause-btn {
      position: absolute;
      top: 24px;
      right: 24px;
      width: 40px;
      height: 40px;
      background-color: rgba(0,0,0,0.5);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      cursor: pointer;
    }
  </style>

  <div class="image-container">
    <img src="/images/hero-kitchen-dark-wood.jpg" alt="Modern dark wood kitchen with island" />
    
    <div class="hotspot-pill">
      <span>I-shape</span>
      <span>107 ft²</span>
    </div>

    <div class="pause-btn">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path></svg>
    </div>

    <div class="price-overlay">
      <h2>SEKTION/TISTORP</h2>
      <div class="price">$9,575.98</div>
    </div>
  </div>
  
  <div class="disclaimer">
    Price includes total kitchen including kitchen furniture and fittings, countertops and wall panels, lighting, home appliances. Excludes accessories and other room furniture. Book an appointment for a personalized quote.
  </div>
</div>
```

### Text & CTA Block
- **Category:** Content Block
- **Position:** mid page
- **Conversion Function:** lead-gen
- **Tags:** text-block, primary-cta
- **Reusability:** high

```html
<div class="comp-text-cta">
  <style>
    .comp-text-cta {
      --color-text: #111111;
      --color-text-light: #484848;
      --color-btn-bg: #111111;
      --color-btn-text: #ffffff;
      --font-sans: system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      max-width: 1440px;
      margin: 0 auto;
      padding: 48px 5%;
      max-width: 800px;
      margin-left: 0;
    }

    .comp-text-cta h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--color-text);
      margin: 0 0 16px 0;
    }

    .comp-text-cta p {
      font-size: 14px;
      color: var(--color-text-light);
      line-height: 1.6;
      margin: 0 0 32px 0;
    }

    .comp-text-cta .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--color-btn-bg);
      color: var(--color-btn-text);
      padding: 0 32px;
      height: 48px;
      border-radius: 64px;
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      transition: background-color 0.2s;
    }

    .comp-text-cta .btn:hover {
      background-color: #333;
    }
  </style>

  <h2>Design your dream kitchen</h2>
  <p>Transform your dream kitchen into reality with [Brand]! Explore our wide selection of materials, colors, finishes and styles to create a space that's uniquely yours.</p>
  <a href="#" class="btn">Book a free kitchen appointment</a>
</div>
```

### Accordion (Single Item)
- **Category:** Accordion
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** accordion, offers
- **Reusability:** high

```html
<div class="comp-accordion">
  <style>
    .comp-accordion {
      --color-text: #111111;
      --color-border: #dfdfdf;
      --font-sans: system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      max-width: 1440px;
      margin: 0 auto;
      padding: 0 5%;
    }

    .comp-accordion .accordion-item {
      border-top: 1px solid var(--color-border);
      border-bottom: 1px solid var(--color-border);
    }

    .comp-accordion .accordion-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px 0;
      cursor: pointer;
      font-size: 16px;
      font-weight: 700;
      color: var(--color-text);
    }

    .comp-accordion .accordion-content {
      padding-bottom: 24px;
      font-size: 14px;
      color: #484848;
      line-height: 1.5;
    }

    .comp-accordion .icon {
      width: 24px;
      height: 24px;
      transition: transform 0.3s;
    }
  </style>

  <div class="accordion-item">
    <div class="accordion-header">
      Kitchen deals and offers
      <svg class="icon" viewBox="0 0 24 24" fill="currentColor" style="transform: rotate(180deg);"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path></svg>
    </div>
    <div class="accordion-content">
      [Brand] Summer Sale savings, plus offers on custom countertops and dinnerware thru 7/2.
    </div>
  </div>
</div>
```

### Promo Cards (3 Columns)
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** direct-response
- **Tags:** promo-cards, image-grid
- **Reusability:** high

```html
<div class="comp-promo-cards-3">
  <style>
    .comp-promo-cards-3 {
      --color-text: #111111;
      --font-sans: system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      max-width: 1440px;
      margin: 0 auto;
      padding: 48px 5%;
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }

    @media (min-width: 768px) {
      .comp-promo-cards-3 {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    .comp-promo-cards-3 .card {
      display: flex;
      flex-direction: column;
      text-decoration: none;
      color: var(--color-text);
      group: hover;
    }

    .comp-promo-cards-3 .image-wrapper {
      width: 100%;
      aspect-ratio: 1 / 1;
      background-color: #f5f5f5;
      margin-bottom: 16px;
      overflow: hidden;
    }

    .comp-promo-cards-3 img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .comp-promo-cards-3 .card:hover img {
      transform: scale(1.05);
    }

    .comp-promo-cards-3 .card-content {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
    }

    .comp-promo-cards-3 h3 {
      font-size: 16px;
      font-weight: 700;
      margin: 0;
      line-height: 1.4;
    }

    .comp-promo-cards-3 .icon-arrow {
      width: 24px;
      height: 24px;
      fill: currentColor;
      flex-shrink: 0;
    }
  </style>

  <a href="#" class="card">
    <div class="image-wrapper">
      <img src="/images/promo-kitchen-fronts.jpg" alt="Kitchen fronts" />
    </div>
    <div class="card-content">
      <h3>Save on select kitchen fronts, countertops & faucets*</h3>
      <svg class="icon-arrow" viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"></path></svg>
    </div>
  </a>

  <a href="#" class="card">
    <div class="image-wrapper">
      <img src="/images/promo-countertops.jpg" alt="Custom countertops" />
    </div>
    <div class="card-content">
      <h3>15% off select custom countertops*</h3>
      <svg class="icon-arrow" viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"></path></svg>
    </div>
  </a>

  <a href="#" class="card">
    <div class="image-wrapper">
      <img src="/images/promo-dinnerware.jpg" alt="Dinnerware" />
    </div>
    <div class="card-content">
      <h3>20% off select dinnerware*</h3>
      <svg class="icon-arrow" viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"></path></svg>
    </div>
  </a>
</div>
```

### Accordion Group (Multiple Items)
- **Category:** Accordion
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** accordion-list
- **Reusability:** high

```html
<div class="comp-accordion-group">
  <style>
    .comp-accordion-group {
      --color-text: #111111;
      --color-border: #dfdfdf;
      --font-sans: system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      max-width: 1440px;
      margin: 0 auto;
      padding: 24px 5%;
    }

    .comp-accordion-group .accordion-item {
      border-bottom: 1px solid var(--color-border);
    }

    .comp-accordion-group .accordion-item:first-child {
      border-top: 1px solid var(--color-border);
    }

    .comp-accordion-group .accordion-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px 0;
      cursor: pointer;
      font-size: 14px;
      font-weight: 700;
      color: var(--color-text);
    }

    .comp-accordion-group .icon {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
  </style>

  <div class="accordion-item">
    <div class="accordion-header">
      Discover your kitchen style
      <svg class="icon" viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path></svg>
    </div>
  </div>
  <div class="accordion-item">
    <div class="accordion-header">
      Find a kitchen color that feels like you
      <svg class="icon" viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path></svg>
    </div>
  </div>
  <div class="accordion-item">
    <div class="accordion-header">
      Kitchen planning services - your vision, our expertise
      <svg class="icon" viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path></svg>
    </div>
  </div>
  <div class="accordion-item">
    <div class="accordion-header">
      Choose financing that fits you
      <svg class="icon" viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path></svg>
    </div>
  </div>
  <div class="accordion-item">
    <div class="accordion-header">
      Order today and install with ease
      <svg class="icon" viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path></svg>
    </div>
  </div>
</div>
```

### Systems Cards Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** card-grid, system-overview
- **Reusability:** high

```html
<div class="comp-systems-cards">
  <style>
    .comp-systems-cards {
      --color-text: #111111;
      --color-text-light: #484848;
      --color-bg-card: #f5f5f5;
      --font-sans: system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      max-width: 1440px;
      margin: 0 auto;
      padding: 48px 5%;
    }

    .comp-systems-cards h2 {
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 32px 0;
    }

    .comp-systems-cards .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }

    @media (min-width: 768px) {
      .comp-systems-cards .grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    .comp-systems-cards .card {
      background-color: var(--color-bg-card);
      display: flex;
      flex-direction: column;
      text-decoration: none;
      color: var(--color-text);
    }

    .comp-systems-cards .image-wrapper {
      width: 100%;
      aspect-ratio: 4 / 3;
      overflow: hidden;
    }

    .comp-systems-cards img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .comp-systems-cards .content {
      padding: 32px;
      display: flex;
      flex-direction: column;
      flex-grow: 1;
    }

    .comp-systems-cards h3 {
      font-size: 18px;
      font-weight: 700;
      margin: 0 0 12px 0;
    }

    .comp-systems-cards p {
      font-size: 14px;
      color: var(--color-text-light);
      line-height: 1.5;
      margin: 0 0 32px 0;
      flex-grow: 1;
    }

    .comp-systems-cards .btn-circle {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      align-self: flex-start;
    }

    .comp-systems-cards .btn-circle svg {
      width: 20px;
      height: 20px;
    }
  </style>

  <h2>Explore our different kitchen systems</h2>
  
  <div class="grid">
    <a href="#" class="card">
      <div class="image-wrapper">
        <img src="/images/system-sektion.jpg" alt="SEKTION kitchen" />
      </div>
      <div class="content">
        <h3>SEKTION kitchens</h3>
        <p>Our most flexible kitchen ever—endless choices, built to last, designed to be 100% you.</p>
        <div class="btn-circle">
          <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"></path></svg>
        </div>
      </div>
    </a>

    <a href="#" class="card">
      <div class="image-wrapper">
        <img src="/images/system-knoxhult.jpg" alt="KNOXHULT kitchen" />
      </div>
      <div class="content">
        <h3>KNOXHULT kitchens</h3>
        <p>A straightforward kitchen with everything included. Simple, affordable, ready to go.</p>
        <div class="btn-circle">
          <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"></path></svg>
        </div>
      </div>
    </a>

    <a href="#" class="card">
      <div class="image-wrapper">
        <img src="/images/system-kitchenettes.jpg" alt="Kitchenettes" />
      </div>
      <div class="content">
        <h3>Kitchenettes</h3>
        <p>Smart modular systems that fit your space, style, and everyday life.</p>
        <div class="btn-circle">
          <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"></path></svg>
        </div>
      </div>
    </a>
  </div>
</div>
```

### Product Carousel / Grid
- **Category:** Product Grid
- **Position:** mid page
- **Conversion Function:** direct-response, e-commerce
- **Tags:** product-cards, shopping-grid, add-to-cart
- **Reusability:** high

```html
<div class="comp-product-carousel">
  <style>
    .comp-product-carousel {
      --color-text: #111111;
      --color-text-light: #484848;
      --color-accent: #0058a3;
      --color-success: #0a8a00;
      --color-badge: #cc0008;
      --font-sans: system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      max-width: 1440px;
      margin: 0 auto;
      padding: 48px 5%;
    }

    .comp-product-carousel .header {
      margin-bottom: 32px;
    }

    .comp-product-carousel h2 {
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 8px 0;
      line-height: 1.2;
    }

    .comp-product-carousel p.subtitle {
      font-size: 14px;
      color: var(--color-text-light);
      margin: 0;
    }

    .comp-product-carousel .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 24px;
    }

    .comp-product-carousel .product-card {
      display: flex;
      flex-direction: column;
      position: relative;
    }

    .comp-product-carousel .image-wrapper {
      width: 100%;
      aspect-ratio: 1 / 1;
      background-color: #f5f5f5;
      margin-bottom: 16px;
      position: relative;
    }

    .comp-product-carousel .image-wrapper img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      padding: 24px;
    }

    .comp-product-carousel .badge {
      position: absolute;
      top: 16px;
      left: 16px;
      background-color: var(--color-badge);
      color: #fff;
      font-size: 12px;
      font-weight: 700;
      padding: 4px 8px;
    }

    .comp-product-carousel .title {
      font-size: 14px;
      font-weight: 700;
      margin: 0 0 4px 0;
    }

    .comp-product-carousel .desc {
      font-size: 14px;
      color: var(--color-text-light);
      margin: 0 0 12px 0;
      line-height: 1.4;
    }

    .comp-product-carousel .price-row {
      display: flex;
      align-items: flex-start;
      margin-bottom: 8px;
    }

    .comp-product-carousel .price-symbol {
      font-size: 14px;
      font-weight: 700;
      margin-top: 4px;
    }

    .comp-product-carousel .price-whole {
      font-size: 24px;
      font-weight: 700;
      line-height: 1;
    }

    .comp-product-carousel .price-cents {
      font-size: 14px;
      font-weight: 700;
      margin-top: 4px;
    }

    .comp-product-carousel .rating {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-bottom: 12px;
    }

    .comp-product-carousel .star {
      width: 12px;
      height: 12px;
      fill: #111;
    }

    .comp-product-carousel .rating-count {
      font-size: 12px;
      color: var(--color-text-light);
      margin-left: 4px;
    }

    .comp-product-carousel .availability {
      font-size: 12px;
      color: var(--color-text-light);
      margin-bottom: 16px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .comp-product-carousel .status {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .comp-product-carousel .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: var(--color-success);
    }

    .comp-product-carousel .actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: auto;
    }

    .comp-product-carousel .swatches {
      display: flex;
      gap: 4px;
    }

    .comp-product-carousel .swatch {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 1px solid #dfdfdf;
      background-size: cover;
    }

    .comp-product-carousel .btn-cart {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: var(--color-accent);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      border: none;
      cursor: pointer;
    }

    .comp-product-carousel .btn-cart svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
  </style>

  <div class="header">
    <h2>A perfect match for any dining space,<br>from cozy to grand</h2>
    <p class="subtitle">These dining favorites bring people together, whether it's pancakes at</p>
  </div>

  <div class="grid">
    <!-- Product 1 -->
    <div class="product-card">
      <div class="image-wrapper">
        <img src="/images/prod-table-chairs-1.jpg" alt="HÄGERNÄS Table and 4 chairs" />
      </div>
      <h3 class="title">HÄGERNÄS</h3>
      <p class="desc">Table and 4 chairs, pine</p>
      <div class="price-row">
        <span class="price-symbol">$</span>
        <span class="price-whole">259</span>
        <span class="price-cents">99</span>
      </div>
      <div class="rating">
        <svg class="star" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg>
        <svg class="star" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg>
        <svg class="star" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg>
        <svg class="star" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg>
        <svg class="star" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg>
        <span class="rating-count">(449)</span>
      </div>
      <div class="availability">
        <div class="status"><span class="dot"></span> Available for delivery</div>
        <div class="status"><span class="dot"></span> In stock in Stoughton, MA</div>
      </div>
      <div class="actions">
        <div class="swatches">
          <div class="swatch" style="background-color: #d2b48c;"></div>
          <div class="swatch" style="background-color: #8b4513;"></div>
        </div>
        <button class="btn-cart">
          <svg viewBox="0 0 24 24"><path d="M16 18a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2 2 2 0 0 1 2-2zm-9 0a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2 2 2 0 0 1 2-2zm10-14l-1.5 7h-11L3 4H1V2h3.25l.75 3h14z"></path></svg>
        </button>
      </div>
    </div>

    <!-- Product 2 -->
    <div class="product-card">
      <div class="image-wrapper">
        <img src="/images/prod-table-chairs-2.jpg" alt="NORDEN / HÖGVED Table and 2 chairs" />
      </div>
      <h3 class="title">NORDEN / HÖGVED</h3>
      <p class="desc">Table and 2 chairs, birch/birch veneer, 10 1/4/35/59 7/8 "</p>
      <div class="price-row">
        <span class="price-symbol">$</span>
        <span class="price-whole">549</span>
        <span class="price-cents">99</span>
      </div>
      <div class="availability" style="margin-top: 24px;">
        <div class="status"><span class="dot"></span> Available for delivery</div>
        <div class="status"><span class="dot"></span> In stock in Stoughton, MA</div>
      </div>
      <div class="actions">
        <div class="swatches">
          <div class="swatch" style="background-color: #f5deb3;"></div>
          <div class="swatch" style="background-color: #fff;"></div>
        </div>
        <button class="btn-cart">
          <svg viewBox="0 0 24 24"><path d="M16 18a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2 2 2 0 0 1 2-2zm-9 0a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2 2 2 0 0 1 2-2zm10-14l-1.5 7h-11L3 4H1V2h3.25l.75 3h14z"></path></svg>
        </button>
      </div>
    </div>

    <!-- Product 3 -->
    <div class="product-card">
      <div class="image-wrapper">
        <img src="/images/prod-table-chairs-3.jpg" alt="SANDSBERG Table and 4 chairs" />
      </div>
      <h3 class="title">SANDSBERG</h3>
      <p class="desc">Table and 4 chairs, black/black, 43 1/4x26 3/8 "</p>
      <div class="price-row">
        <span class="price-symbol">$</span>
        <span class="price-whole">129</span>
        <span class="price-cents">99</span>
      </div>
      <div class="rating">
        <svg class="star" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg>
        <svg class="star" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg>
        <svg class="star" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg>
        <svg class="star" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg>
        <svg class="star" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg>
        <span class="rating-count">(28)</span>
      </div>
      <div class="availability">
        <div class="status"><span class="dot"></span> Available for delivery</div>
        <div class="status"><span class="dot"></span> In stock in Stoughton, MA</div>
      </div>
      <div class="actions">
        <div class="swatches">
          <div class="swatch" style="background-color: #111;"></div>
          <div class="swatch" style="background-color: #8b4513;"></div>
        </div>
        <button class="btn-cart">
          <svg viewBox="0 0 24 24"><path d="M16 18a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2 2 2 0 0 1 2-2zm-9 0a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2 2 2 0 0 1 2-2zm10-14l-1.5 7h-11L3 4H1V2h3.25l.75 3h14z"></path></svg>
        </button>
      </div>
    </div>

    <!-- Product 4 -->
    <div class="product-card">
      <div class="image-wrapper">
        <img src="/images/prod-table-chairs-4.jpg" alt="LISABO / LISABO Table and 4 chairs" />
      </div>
      <h3 class="title">LISABO / LISABO</h3>
      <p class="desc">Table and 4 chairs, ash veneer/ash, 55 1/8x30 3/4 "</p>
      <div class="price-row">
        <span class="price-symbol">$</span>
        <span class="price-whole">619</span>
        <span class="price-cents">99</span>
      </div>
      <div class="rating">
        <svg class="star" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg>
        <svg class="star" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg>
        <svg class="star" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg>
        <svg class="star" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg>
        <svg class="star" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg>
        <span class="rating-count">(69)</span>
      </div>
      <div class="availability">
        <div class="status"><span class="dot"></span> Available for delivery</div>
        <div class="status"><span class="dot"></span> In stock in Stoughton, MA</div>
      </div>
      <div class="actions">
        <div class="swatches">
          <div class="swatch" style="background-color: #f5deb3;"></div>
          <div class="swatch" style="background-color: #111;"></div>
          <div class="swatch" style="background-color: #fff;"></div>
        </div>
        <button class="btn-cart">
          <svg viewBox="0 0 24 24"><path d="M16 18a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2 2 2 0 0 1 2-2zm-9 0a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2 2 2 0 0 1 2-2zm10-14l-1.5 7h-11L3 4H1V2h3.25l.75 3h14z"></path></svg>
        </button>
      </div>
    </div>
  </div>
</div>
```

### Promo Cards (4 Columns)
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, inspiration
- **Tags:** image-grid, what-is-new
- **Reusability:** high

```html
<div class="comp-promo-cards-4">
  <style>
    .comp-promo-cards-4 {
      --color-text: #111111;
      --font-sans: system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      max-width: 1440px;
      margin: 0 auto;
      padding: 48px 5%;
    }

    .comp-promo-cards-4 h2 {
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 8px 0;
    }

    .comp-promo-cards-4 p.subtitle {
      font-size: 14px;
      color: #484848;
      margin: 0 0 32px 0;
    }

    .comp-promo-cards-4 .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }

    @media (min-width: 600px) {
      .comp-promo-cards-4 .grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (min-width: 1024px) {
      .comp-promo-cards-4 .grid {
        grid-template-columns: repeat(4, 1fr);
      }
    }

    .comp-promo-cards-4 .card {
      display: flex;
      flex-direction: column;
      text-decoration: none;
      color: var(--color-text);
    }

    .comp-promo-cards-4 .image-wrapper {
      width: 100%;
      aspect-ratio: 3 / 4;
      background-color: #f5f5f5;
      margin-bottom: 16px;
      overflow: hidden;
    }

    .comp-promo-cards-4 img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    

---

## Page: Hero.Png

### [Kitchen Services Header]
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** header, utility-nav, horizontal-layout
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-kitchen-services-header">
  <style>
    .comp-kitchen-services-header {
      /* Design Tokens */
      --color-text: #111111;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      --font-size-heading: 24px;
      --font-size-link: 14px;
      --spacing-gap: 48px;
      
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 24px 0;
      font-family: var(--font-family);
      width: 100%;
      box-sizing: border-box;
      background-color: #ffffff;
    }

    .comp-kitchen-services-header__title {
      font-size: var(--font-size-heading);
      font-weight: 700;
      color: var(--color-text);
      margin: 0;
      line-height: 1.5;
      letter-spacing: -0.535714px;
    }

    .comp-kitchen-services-header__nav {
      display: flex;
      align-items: center;
      gap: var(--spacing-gap);
    }

    .comp-kitchen-services-header__link {
      font-size: var(--font-size-link);
      color: var(--color-text);
      text-decoration: none;
      font-weight: 400;
      line-height: 21.994px;
      white-space: nowrap;
      transition: text-decoration 0.2s ease;
    }

    .comp-kitchen-services-header__link:hover,
    .comp-kitchen-services-header__link:focus {
      text-decoration: underline;
      outline: none;
    }

    /* Responsive adjustments */
    @media (max-width: 768px) {
      .comp-kitchen-services-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 24px;
        padding: 24px 16px;
      }
      
      .comp-kitchen-services-header__nav {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
        width: 100%;
      }
      
      .comp-kitchen-services-header__link {
        width: 100%;
        padding: 8px 0;
        border-bottom: 1px solid #dfdfdf;
      }
      
      .comp-kitchen-services-header__link:last-child {
        border-bottom: none;
      }
    }
  </style>
  
  <h1 class="comp-kitchen-services-header__title">Kitchen services</h1>
  
  <nav class="comp-kitchen-services-header__nav" aria-label="Secondary navigation">
    <a href="#" class="comp-kitchen-services-header__link">Buyback & Resell</a>
    <a href="#" class="comp-kitchen-services-header__link">Payment options for businesses</a>
    <a href="#" class="comp-kitchen-services-header__link">Exchanges and returns</a>
  </nav>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #111111`, background `#ffffff`
- Spacing: `padding: 24px 0`, `gap: 48px`
- Typography: `font-size: 24px` (heading), `font-size: 14px` (links), `font-weight: 700` (heading), `font-weight: 400` (links)

---

## Page: Home

```html
<div class="comp-header-hero">
  <style>
    .comp-header-hero {
      --primary: #0a8a00;
      --secondary: #cc0008;
      --accent: #0058a3;
      --text-main: #111111;
      --text-muted: #484848;
      --bg-main: #ffffff;
      --bg-muted: #f5f5f5;
      --bg-card: #dfdfdf;
      --border-color: #dfdfdf;
      --border-dark: #111111;
      --radius-sm: 4px;
      --radius-full: 64px;
      font-family: system-ui, -apple-system, sans-serif;
      color: var(--text-main);
      background: var(--bg-main);
      padding: 16px 24px;
      max-width: 1440px;
      margin: 0 auto;
    }
    .comp-header-hero * {
      box-sizing: border-box;
    }
    .comp-header-hero a {
      color: inherit;
      text-decoration: none;
    }
    
    /* Breadcrumb */
    .breadcrumb {
      font-size: 12px;
      color: var(--text-muted);
      margin-bottom: 24px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .breadcrumb a:hover {
      text-decoration: underline;
    }
    
    /* Banner */
    .info-banner {
      background-color: var(--bg-muted);
      padding: 16px;
      border-radius: var(--radius-sm);
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 40px;
      font-size: 14px;
    }
    .info-banner svg {
      flex-shrink: 0;
      width: 20px;
      height: 20px;
      fill: var(--accent);
      margin-top: 2px;
    }
    .info-banner a {
      text-decoration: underline;
      font-weight: 700;
    }
    
    /* Category Nav */
    .page-title {
      font-size: 40px;
      font-weight: 700;
      margin-bottom: 24px;
      letter-spacing: -1px;
    }
    .category-scroll {
      display: flex;
      gap: 16px;
      overflow-x: auto;
      padding-bottom: 16px;
      margin-bottom: 40px;
      scrollbar-width: none; /* Firefox */
    }
    .category-scroll::-webkit-scrollbar {
      display: none; /* Chrome/Safari */
    }
    .category-card {
      flex: 0 0 auto;
      width: 120px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 12px;
      cursor: pointer;
    }
    .category-card-img {
      width: 120px;
      height: 120px;
      background-color: var(--bg-muted);
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--radius-sm);
      overflow: hidden;
    }
    .category-card-img img {
      width: 80%;
      height: 80%;
      object-fit: contain;
    }
    .category-card-img.icon-only {
      background-color: var(--bg-muted);
    }
    .category-card-img.icon-only svg {
      width: 32px;
      height: 32px;
      fill: var(--text-main);
    }
    .category-card span {
      font-size: 14px;
      font-weight: 700;
      line-height: 1.4;
    }
    .category-card:hover span {
      text-decoration: underline;
    }
    
    /* Hero Section */
    .hero-container {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      background-color: var(--bg-card);
      border-radius: var(--radius-sm);
      overflow: hidden;
      margin-bottom: 16px;
    }
    .hero-container > img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .hero-pills {
      position: absolute;
      top: 24px;
      left: 24px;
      display: flex;
      gap: 8px;
    }
    .hero-pill {
      background: var(--bg-main);
      padding: 6px 12px;
      border-radius: var(--radius-full);
      font-size: 12px;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .hero-controls {
      position: absolute;
      top: 24px;
      right: 24px;
    }
    .icon-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: rgba(17, 17, 17, 0.7);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      border: none;
      cursor: pointer;
    }
    .icon-btn svg {
      fill: currentColor;
      width: 16px;
      height: 16px;
    }
    .hero-price-tag {
      position: absolute;
      bottom: 24px;
      left: 24px;
      color: var(--bg-main);
      text-shadow: 0 1px 4px rgba(0,0,0,0.5);
    }
    .hero-price-tag .system-name {
      font-size: 14px;
      font-weight: 700;
      margin-bottom: 4px;
      text-transform: uppercase;
    }
    .hero-price-tag .price {
      font-size: 40px;
      font-weight: 700;
      letter-spacing: -1px;
    }
    .hero-caption {
      font-size: 12px;
      color: var(--text-muted);
      margin-bottom: 48px;
    }
    
    /* Text CTA */
    .text-cta {
      max-width: 800px;
      margin-bottom: 64px;
    }
    .text-cta h2 {
      font-size: 24px;
      font-weight: 700;
      margin-bottom: 16px;
    }
    .text-cta p {
      font-size: 14px;
      line-height: 1.6;
      margin-bottom: 24px;
    }
    .btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--text-main);
      color: var(--bg-main);
      padding: 0 24px;
      height: 48px;
      border-radius: var(--radius-full);
      font-size: 14px;
      font-weight: 700;
      border: none;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    .btn-primary:hover {
      background-color: #333;
    }

    @media (max-width: 768px) {
      .comp-header-hero { padding: 16px; }
      .hero-container { aspect-ratio: 4 / 3; }
      .hero-price-tag .price { font-size: 32px; }
      .page-title { font-size: 32px; }
    }
  </style>

  <div class="breadcrumb">
    <a href="#">Rooms</a>
    <span>›</span>
    <span>Kitchen</span>
  </div>

  <div class="info-banner">
    <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
    <div>
      Thinking about your dream kitchen? <a href="#">Book an appointment with a kitchen expert or call us at 1-888-888-4532 to get started.</a>
    </div>
  </div>

  <h1 class="page-title">Kitchen</h1>

  <div class="category-scroll">
    <a href="#" class="category-card">
      <div class="category-card-img icon-only">
        <svg viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
      </div>
      <span>Rooms</span>
    </a>
    <a href="#" class="category-card">
      <div class="category-card-img">
        <img src="https://images.unsplash.com/photo-1556910103-1c02745a872f?auto=format&fit=crop&w=120&q=80" alt="Kitchen systems">
      </div>
      <span>Kitchen systems</span>
    </a>
    <a href="#" class="category-card">
      <div class="category-card-img">
        <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=120&q=80" alt="Kitchen cabinets">
      </div>
      <span>Kitchen cabinets</span>
    </a>
    <a href="#" class="category-card">
      <div class="category-card-img">
        <img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=120&q=80" alt="Kitchen countertops">
      </div>
      <span>Kitchen countertops</span>
    </a>
    <a href="#" class="category-card">
      <div class="category-card-img">
        <img src="https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=120&q=80" alt="Kitchen appliances">
      </div>
      <span>Kitchen appliances</span>
    </a>
    <a href="#" class="category-card">
      <div class="category-card-img">
        <img src="https://images.unsplash.com/photo-1590725140246-201d2058b456?auto=format&fit=crop&w=120&q=80" alt="Kitchen cabinet & drawer organization">
      </div>
      <span>Kitchen cabinet &<br>drawer organization</span>
    </a>
    <a href="#" class="category-card">
      <div class="category-card-img">
        <img src="https://images.unsplash.com/photo-1590725140246-201d2058b456?auto=format&fit=crop&w=120&q=80" alt="Kitchen organization & wall storage">
      </div>
      <span>Kitchen organization<br>& wall storage</span>
    </a>
  </div>

  <div class="hero-container">
    <img src="https://images.unsplash.com/photo-1556910103-1c02745a872f?auto=format&fit=crop&w=1440&q=80" alt="Modern kitchen design">
    <div class="hero-pills">
      <div class="hero-pill">I-shape</div>
      <div class="hero-pill">107 ft²</div>
    </div>
    <div class="hero-controls">
      <button class="icon-btn" aria-label="Pause">
        <svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
      </button>
    </div>
    <div class="hero-price-tag">
      <div class="system-name">[Kitchen System]/[Style Name]</div>
      <div class="price">$9,575.98</div>
    </div>
  </div>
  <p class="hero-caption">Price includes total kitchen including kitchen furniture and fittings, countertops and wall panels, lighting, home appliances. Excludes accessories and other room furniture. Book an appointment for a personalized quote.</p>

  <div class="text-cta">
    <h2>Design your dream kitchen</h2>
    <p>Transform your dream kitchen into reality with [Company Name]! Explore our wide selection of materials, colors, finishes and styles to create a space that's uniquely yours.</p>
    <button class="btn-primary">Book a free kitchen appointment</button>
  </div>
</div>
```

```html
<div class="comp-promos-systems">
  <style>
    .comp-promos-systems {
      --primary: #0a8a00;
      --text-main: #111111;
      --text-muted: #484848;
      --bg-main: #ffffff;
      --bg-muted: #f5f5f5;
      --border-color: #dfdfdf;
      font-family: system-ui, -apple-system, sans-serif;
      color: var(--text-main);
      background: var(--bg-main);
      padding: 0 24px 64px;
      max-width: 1440px;
      margin: 0 auto;
    }
    .comp-promos-systems * { box-sizing: border-box; }
    
    /* Accordion Header */
    .accordion-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px 0;
      border-top: 1px solid var(--border-color);
      border-bottom: 1px solid var(--border-color);
      cursor: pointer;
      font-weight: 700;
      font-size: 16px;
    }
    .accordion-header svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
      transition: transform 0.3s;
    }
    .accordion-header.open svg { transform: rotate(180deg); }
    
    /* Promo Grid */
    .promo-content {
      padding: 24px 0;
    }
    .promo-text {
      font-size: 14px;
      margin-bottom: 24px;
    }
    .promo-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      margin-bottom: 48px;
    }
    .promo-card {
      display: flex;
      flex-direction: column;
      gap: 16px;
      cursor: pointer;
    }
    .promo-card img {
      width: 100%;
      aspect-ratio: 4/3;
      object-fit: cover;
    }
    .promo-card-title {
      font-weight: 700;
      font-size: 16px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
    }
    .promo-card-title svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
      flex-shrink: 0;
    }
    .promo-card:hover .promo-card-title { text-decoration: underline; }
    
    /* Accordion List */
    .accordion-list {
      border-top: 1px solid var(--border-color);
      margin-bottom: 64px;
    }
    .accordion-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px 0;
      border-bottom: 1px solid var(--border-color);
      cursor: pointer;
      font-weight: 700;
      font-size: 14px;
    }
    .accordion-item svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .accordion-item:hover { text-decoration: underline; }
    
    /* Systems Grid */
    .section-title {
      font-size: 24px;
      font-weight: 700;
      margin-bottom: 24px;
    }
    .systems-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
    }
    .system-card {
      display: flex;
      flex-direction: column;
      background: var(--bg-muted);
      cursor: pointer;
    }
    .system-card img {
      width: 100%;
      aspect-ratio: 1;
      object-fit: cover;
    }
    .system-card-content {
      padding: 24px;
      display: flex;
      flex-direction: column;
      flex-grow: 1;
    }
    .system-card h3 {
      font-size: 18px;
      font-weight: 700;
      margin: 0 0 8px 0;
    }
    .system-card p {
      font-size: 14px;
      color: var(--text-muted);
      margin: 0 0 24px 0;
      line-height: 1.5;
      flex-grow: 1;
    }
    .icon-btn-outline {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid var(--text-main);
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      align-self: flex-start;
      transition: background 0.2s;
    }
    .icon-btn-outline svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .system-card:hover .icon-btn-outline {
      background: var(--text-main);
      color: var(--bg-main);
    }

    @media (max-width: 1024px) {
      .promo-grid { grid-template-columns: repeat(2, 1fr); }
      .systems-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 768px) {
      .comp-promos-systems { padding: 0 16px 40px; }
      .promo-grid { grid-template-columns: 1fr; }
      .systems-grid { grid-template-columns: 1fr; }
      .system-card img { aspect-ratio: 16/9; }
    }
  </style>

  <div class="accordion-header open">
    <span>Kitchen deals and offers</span>
    <svg viewBox="0 0 24 24"><path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/></svg>
  </div>
  
  <div class="promo-content">
    <p class="promo-text">[Company Name] Summer Sale savings, plus offers on custom countertops and dinnerware thru 7/2.</p>
    <div class="promo-grid">
      <div class="promo-card">
        <img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=400&q=80" alt="Kitchen fronts">
        <div class="promo-card-title">
          Save on select kitchen fronts, countertops & faucets*
          <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
        </div>
      </div>
      <div class="promo-card">
        <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=400&q=80" alt="Custom countertops">
        <div class="promo-card-title">
          15% off select custom countertops*
          <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
        </div>
      </div>
      <div class="promo-card">
        <img src="https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=400&q=80" alt="Dinnerware">
        <div class="promo-card-title">
          20% off select dinnerware*
          <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
        </div>
      </div>
    </div>
  </div>

  <div class="accordion-list">
    <div class="accordion-item">
      <span>Discover your kitchen style</span>
      <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
    </div>
    <div class="accordion-item">
      <span>Find a kitchen color that feels like you</span>
      <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
    </div>
    <div class="accordion-item">
      <span>Kitchen planning services - your vision, our expertise</span>
      <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
    </div>
    <div class="accordion-item">
      <span>Choose financing that fits you</span>
      <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
    </div>
    <div class="accordion-item">
      <span>Order today and install with ease</span>
      <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
    </div>
  </div>

  <h2 class="section-title">Explore our different kitchen systems</h2>
  <div class="systems-grid">
    <div class="system-card">
      <img src="https://images.unsplash.com/photo-1556910103-1c02745a872f?auto=format&fit=crop&w=400&q=80" alt="[Kitchen System] kitchens">
      <div class="system-card-content">
        <h3>[Kitchen System] kitchens</h3>
        <p>Our most flexible kitchen ever—endless choices, built to last, designed to be 100% you.</p>
        <div class="icon-btn-outline">
          <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
        </div>
      </div>
    </div>
    <div class="system-card">
      <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=400&q=80" alt="[Kitchen System] kitchens">
      <div class="system-card-content">
        <h3>[Kitchen System] kitchens</h3>
        <p>A straightforward kitchen with everything included. Simple, affordable, ready to go.</p>
        <div class="icon-btn-outline">
          <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
        </div>
      </div>
    </div>
    <div class="system-card">
      <img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=400&q=80" alt="Kitchenettes">
      <div class="system-card-content">
        <h3>Kitchenettes</h3>
        <p>Smart modular systems that fit your space, style, and everyday life.</p>
        <div class="icon-btn-outline">
          <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
        </div>
      </div>
    </div>
    <div class="system-card">
      <img src="https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=400&q=80" alt="[Kitchen System] kitchens">
      <div class="system-card-content">
        <h3>[Kitchen System] kitchens</h3>
        <p>Open and closed storage solutions that are easy to assemble and customize.</p>
        <div class="icon-btn-outline">
          <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
        </div>
      </div>
    </div>
  </div>
</div>
```

```html
<div class="comp-products-articles">
  <style>
    .comp-products-articles {
      --primary: #0a8a00;
      --secondary: #cc0008;
      --accent: #0058a3;
      --text-main: #111111;
      --text-muted: #484848;
      --bg-main: #ffffff;
      --bg-muted: #f5f5f5;
      --border-color: #dfdfdf;
      --radius-full: 64px;
      font-family: system-ui, -apple-system, sans-serif;
      color: var(--text-main);
      background: var(--bg-main);
      padding: 0 24px 64px;
      max-width: 1440px;
      margin: 0 auto;
    }
    .comp-products-articles * { box-sizing: border-box; }
    
    /* Section Headers */
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-bottom: 24px;
      gap: 16px;
      flex-wrap: wrap;
    }
    .section-title-block h2 {
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 8px 0;
    }
    .section-title-block p {
      font-size: 14px;
      margin: 0;
      color: var(--text-muted);
    }
    .btn-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--border-color);
      background: var(--bg-main);
      color: var(--text-main);
      padding: 0 24px;
      height: 40px;
      border-radius: var(--radius-full);
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      transition: border-color 0.2s;
      white-space: nowrap;
    }
    .btn-outline:hover { border-color: var(--text-main); }
    
    /* Product Carousel */
    .product-carousel {
      display: flex;
      gap: 16px;
      overflow-x: auto;
      padding-bottom: 24px;
      margin-bottom: 48px;
      scrollbar-width: none;
    }
    .product-carousel::-webkit-scrollbar { display: none; }
    
    .product-card {
      flex: 0 0 280px;
      display: flex;
      flex-direction: column;
      position: relative;
    }
    .product-img-wrap {
      position: relative;
      background: var(--bg-muted);
      aspect-ratio: 1;
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .product-img-wrap img {
      width: 80%;
      height: 80%;
      object-fit: contain;
    }
    .badge {
      position: absolute;
      top: 16px;
      left: 16px;
      background: var(--secondary);
      color: white;
      font-size: 12px;
      font-weight: 700;
      padding: 4px 8px;
    }
    .product-info {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .product-title { font-weight: 700; font-size: 14px; }
    .product-desc { font-size: 14px; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .product-price { font-size: 24px; font-weight: 700; margin: 8px 0; display: flex; align-items: flex-start; }
    .product-price span { font-size: 14px; margin-top: 2px; }
    .product-rating { display: flex; align-items: center; gap: 4px; font-size: 12px; color: var(--text-muted); margin-bottom: 8px; }
    .product-rating svg { width: 12px; height: 12px; fill: var(--text-main); }
    
    .product-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 8px;
    }
    .variants { display: flex; gap: 4px; }
    .variant-dot { width: 16px; height: 16px; border-radius: 50%; border: 1px solid var(--border-color); }
    .action-btns { display: flex; gap: 8px; }
    .btn-cart {
      width: 40px; height: 40px; border-radius: 50%; background: var(--accent); color: white;
      display: flex; align-items: center; justify-content: center; border: none; cursor: pointer;
    }
    .btn-cart svg { width: 20px; height: 20px; fill: currentColor; }
    .btn-fav {
      width: 40px; height: 40px; border-radius: 50%; background: transparent; color: var(--text-main);
      display: flex; align-items: center; justify-content: center; border: none; cursor: pointer;
    }
    .btn-fav svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2; }
    
    .availability { font-size: 12px; display: flex; align-items: center; gap: 6px; margin-top: 8px; color: var(--text-muted); }
    .status-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--primary); }
    
    /* Articles Grid */
    .articles-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-bottom: 64px;
    }
    .article-card { cursor: pointer; }
    .article-card img { width: 100%; aspect-ratio: 4/3; object-fit: cover; margin-bottom: 12px; }
    .article-title { font-weight: 700; font-size: 14px; display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
    .article-title svg { width: 20px; height: 20px; fill: currentColor; flex-shrink: 0; }
    .article-card:hover .article-title { text-decoration: underline; }
    
    /* Pills */
    .pills-scroll {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding-bottom: 16px;
      margin-bottom: 24px;
      scrollbar-width: none;
    }
    .pills-scroll::-webkit-scrollbar { display: none; }
    .pill {
      padding: 8px 16px;
      border-radius: var(--radius-full);
      background: var(--bg-muted);
      font-size: 14px;
      font-weight: 700;
      white-space: nowrap;
      cursor: pointer;
      border: 1px solid transparent;
    }
    .

---

## Page: Input-Default-0.Png

### Global Search Input
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** search, input, pill-shape, global-nav
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-global-search-input">
  <style>
    .comp-global-search-input {
      /* Design Tokens */
      --bg-color: #f5f5f5; /* --color-bg-3 */
      --hover-bg-color: #dfdfdf; /* --color-bg-2 */
      --text-color: #484848; /* --color-text-1 */
      --icon-color: #484848; /* Matching text color for consistency */
      --border-radius: 500px; /* Pill shape */
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      --font-size: 16px;
      --padding-y: 14px;
      --padding-x: 24px;
      --icon-size: 24px;
      --gap: 16px;
    }

    .comp-global-search-input__wrapper {
      display: flex;
      align-items: center;
      background-color: var(--bg-color);
      border-radius: var(--border-radius);
      padding: var(--padding-y) var(--padding-x);
      gap: var(--gap);
      width: 100%;
      box-sizing: border-box;
      transition: background-color 0.2s ease;
      cursor: text;
    }

    .comp-global-search-input__wrapper:hover {
      background-color: var(--hover-bg-color);
    }

    .comp-global-search-input__icon {
      width: var(--icon-size);
      height: var(--icon-size);
      color: var(--icon-color);
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .comp-global-search-input__field {
      border: none;
      background: transparent;
      font-family: var(--font-family);
      font-size: var(--font-size);
      color: var(--text-color);
      width: 100%;
      outline: none;
      padding: 0;
      margin: 0;
      line-height: 1.5;
      -webkit-appearance: none;
    }

    .comp-global-search-input__field::placeholder {
      color: var(--text-color);
      opacity: 1;
    }

    /* Focus state for accessibility, though not explicitly shown in static screenshot */
    .comp-global-search-input__wrapper:focus-within {
      background-color: #ffffff;
      box-shadow: 0 0 0 2px #0058a3; /* Using accent color for focus ring */
    }
  </style>
  
  <div class="comp-global-search-input__wrapper">
    <div class="comp-global-search-input__icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6.5"></circle>
        <line x1="21" y1="21" x2="15.5" y2="15.5"></line>
      </svg>
    </div>
    <input 
      type="text" 
      class="comp-global-search-input__field" 
      placeholder="What are you looking for?" 
      aria-label="Search for products, rooms, or ideas"
    >
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #f5f5f5`, `--text-color: #484848`, `--icon-color: #484848`
- Spacing: `padding: 14px 24px`, `gap: 16px`
- Typography: `font-size: 16px`, `font-family: 'Noto IKEA', system-ui, sans-serif`
- Border Radius: `border-radius: 500px` (pill shape)

---

## Page: Input.Png

### Search Input
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** search-bar, input-field, rounded, icon
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-search-input">
  <style>
    .comp-search-input {
      /* Design Tokens */
      --bg-color: #f5f5f5;
      --bg-hover: #dfdfdf;
      --text-color: #484848;
      --font-family: 'Noto IKEA', Arial, sans-serif;
      --font-size: 16px;
      --border-radius: 50px;
      --height: 48px;
      --padding-x: 16px;
      --icon-size: 20px;
      --gap: 12px;

      display: flex;
      align-items: center;
      background-color: var(--bg-color);
      border-radius: var(--border-radius);
      height: var(--height);
      padding: 0 var(--padding-x);
      font-family: var(--font-family);
      color: var(--text-color);
      width: 100%;
      box-sizing: border-box;
      transition: background-color 0.2s ease;
      cursor: text;
    }

    .comp-search-input:hover {
      background-color: var(--bg-hover);
    }

    .comp-search-input svg {
      width: var(--icon-size);
      height: var(--icon-size);
      flex-shrink: 0;
      margin-right: var(--gap);
      color: var(--text-color);
    }

    .comp-search-input input {
      border: none;
      background: transparent;
      font-family: inherit;
      font-size: var(--font-size);
      color: inherit;
      width: 100%;
      outline: none;
      padding: 0;
      margin: 0;
    }

    .comp-search-input input::placeholder {
      color: var(--text-color);
      opacity: 1;
    }
  </style>
  
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
  <input type="text" placeholder="What are you looking for?" aria-label="Search">
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #f5f5f5`, `--text-color: #484848`, `--bg-hover: #dfdfdf`
- Spacing: `--height: 48px`, `--padding-x: 16px`, `--gap: 12px`
- Typography: `--font-size: 16px`, `--font-family: 'Noto IKEA', Arial, sans-serif`
- Border: `--border-radius: 50px`

---

## Page: Mobile-Dark.Png

Here are the reconstructed HTML components for the provided webpage screenshot. Each component is self-contained with scoped CSS, responsive design, and uses the specified design tokens.

### 1. Global Header & Navigation
- **Category:** Global Header
- **Position:** Above fold
- **Conversion Function:** Navigation, Search, Utility
- **Tags:** mobile-responsive, sticky-bar, search-bar, breadcrumbs
- **Reusability:** High

```html
<div class="comp-global-header">
  <style>
    .comp-global-header {
      --bg-dark: #111111;
      --text-light: #ffffff;
      --bg-main: #ffffff;
      --text-main: #111111;
      --text-muted: #484848;
      --bg-search: #f5f5f5;
      --accent-blue: #0058a3;
      --accent-yellow: #ffdb00;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
    }
    .comp-global-header .top-bar {
      background-color: var(--bg-dark);
      color: var(--text-light);
      display: flex;
      justify-content: space-between;
      padding: 8px 16px;
      font-size: 12px;
      font-weight: 700;
    }
    .comp-global-header .top-bar-left,
    .comp-global-header .top-bar-right {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .comp-global-header .top-bar svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
      margin-right: 4px;
      vertical-align: middle;
    }
    .comp-global-header .main-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px;
      background-color: var(--bg-main);
    }
    .comp-global-header .logo {
      background-color: var(--accent-blue);
      color: var(--accent-yellow);
      padding: 4px 12px;
      border-radius: 50px;
      font-weight: 900;
      font-size: 24px;
      letter-spacing: -1px;
      display: inline-block;
    }
    .comp-global-header .nav-actions {
      display: flex;
      gap: 20px;
      align-items: center;
    }
    .comp-global-header .nav-actions svg {
      width: 24px;
      height: 24px;
      fill: none;
      stroke: var(--text-main);
      stroke-width: 2;
    }
    .comp-global-header .search-container {
      padding: 0 16px 16px;
      background-color: var(--bg-main);
    }
    .comp-global-header .search-box {
      display: flex;
      align-items: center;
      background-color: var(--bg-search);
      border-radius: 50px;
      padding: 12px 16px;
    }
    .comp-global-header .search-box input {
      border: none;
      background: transparent;
      flex-grow: 1;
      font-size: 16px;
      color: var(--text-main);
      outline: none;
      padding: 0 12px;
    }
    .comp-global-header .search-box svg {
      width: 20px;
      height: 20px;
      fill: var(--text-main);
    }
    .comp-global-header .breadcrumbs {
      padding: 12px 16px;
      font-size: 12px;
      color: var(--text-muted);
      background-color: var(--bg-main);
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .comp-global-header .breadcrumbs a {
      color: var(--text-muted);
      text-decoration: none;
    }
    .comp-global-header .breadcrumbs svg {
      width: 12px;
      height: 12px;
      fill: var(--text-muted);
    }
  </style>
  
  <div class="top-bar">
    <div class="top-bar-left">
      <span><svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg> EN</span>
    </div>
    <div class="top-bar-right">
      <span><svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8h16v10z"/></svg> 02293</span>
      <span><svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg> Stoughton, MA</span>
    </div>
  </div>

  <div class="main-nav">
    <div class="logo">IKEA</div>
    <div class="nav-actions">
      <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M19 6h-2c0-2.76-2.24-5-5-5S7 3.24 7 6H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-7-3c1.66 0 3 1.34 3 3H9c0-1.66 1.34-3 3-3zm7 17H5V8h14v12z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
    </div>
  </div>

  <div class="search-container">
    <div class="search-box">
      <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      <input type="text" placeholder="What are you looking for?">
      <svg viewBox="0 0 24 24"><path d="M4 4h3l2-2h6l2 2h3c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm8 3c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0 8c-1.65 0-3-1.35-3-3s1.35-3 3-3 3 1.35 3 3-1.35 3-3 3z"/></svg>
    </div>
  </div>

  <div class="breadcrumbs">
    <a href="#">Rooms</a>
    <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
    <span>Kitchen</span>
  </div>
</div>
```

### 2. Page Intro & Cookie Banner
- **Category:** Page Header & Compliance
- **Position:** Top of page content
- **Conversion Function:** Information, Compliance
- **Tags:** notification-banner, cookie-consent, page-title
- **Reusability:** Medium

```html
<div class="comp-page-intro">
  <style>
    .comp-page-intro {
      --bg-main: #ffffff;
      --bg-notify: #f0f7fa;
      --text-main: #111111;
      --text-muted: #484848;
      --border-color: #dfdfdf;
      --btn-bg: #111111;
      --btn-text: #ffffff;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 0 16px 24px;
      background-color: var(--bg-main);
    }
    .comp-page-intro .notification {
      background-color: var(--bg-notify);
      padding: 16px;
      display: flex;
      gap: 12px;
      margin-bottom: 32px;
    }
    .comp-page-intro .notification svg {
      width: 20px;
      height: 20px;
      fill: var(--text-main);
      flex-shrink: 0;
      margin-top: 2px;
    }
    .comp-page-intro .notification p {
      margin: 0;
      font-size: 14px;
      line-height: 1.5;
      color: var(--text-main);
    }
    .comp-page-intro .notification a {
      color: var(--text-main);
      text-decoration: underline;
    }
    .comp-page-intro h1 {
      font-size: 40px;
      font-weight: 700;
      margin: 0 0 24px 0;
      color: var(--text-main);
    }
    .comp-page-intro .cookie-banner {
      font-size: 14px;
      line-height: 1.5;
      color: var(--text-main);
      margin-bottom: 24px;
    }
    .comp-page-intro .cookie-banner a {
      color: var(--text-main);
      font-weight: 700;
      text-decoration: underline;
    }
    .comp-page-intro .btn {
      display: block;
      width: 100%;
      padding: 16px;
      border-radius: 50px;
      font-size: 14px;
      font-weight: 700;
      text-align: center;
      cursor: pointer;
      margin-bottom: 12px;
      border: none;
    }
    .comp-page-intro .btn-outline {
      background-color: transparent;
      color: var(--text-main);
      border: 1px solid var(--border-color);
    }
    .comp-page-intro .btn-solid {
      background-color: var(--btn-bg);
      color: var(--btn-text);
    }
  </style>

  <div class="notification">
    <svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
    <p>Thinking about your dream kitchen? <a href="#">Book an appointment with a kitchen expert or call us at 1-888-888-4532 to get started.</a></p>
  </div>

  <h1>Kitchen</h1>

  <div class="cookie-banner">
    <p>IKEA US and our digital partners use cookies on this site. Some are strictly necessary to run the site and others are used for measuring site usage, enabling personalization and for advertising, marketing, and social media. View our <a href="#">Privacy Policy</a>, <a href="#">California Notice at Collection</a>, and <a href="#">Cookie Policy</a> for more information.</p>
  </div>

  <button class="btn btn-outline">Your privacy choices</button>
  <button class="btn btn-solid">Ok</button>
</div>
```

### 3. Hero Feature & Design CTA
- **Category:** Hero Section
- **Position:** Upper mid page
- **Conversion Function:** Inspiration, Direct Response
- **Tags:** hero-image, price-overlay, cta-button
- **Reusability:** High

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --bg-main: #ffffff;
      --text-main: #111111;
      --text-muted: #484848;
      --btn-bg: #111111;
      --btn-text: #ffffff;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 0 16px 40px;
      background-color: var(--bg-main);
    }
    .comp-hero-section .hero-image-container {
      position: relative;
      width: 100%;
      aspect-ratio: 4/3;
      margin-bottom: 24px;
    }
    .comp-hero-section .hero-image-container img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-hero-section .price-overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      padding: 40px 16px 16px;
      background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%);
      color: #ffffff;
    }
    .comp-hero-section .price-overlay .title {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    .comp-hero-section .price-overlay .price {
      font-size: 28px;
      font-weight: 700;
    }
    .comp-hero-section .intro-text {
      font-size: 14px;
      line-height: 1.5;
      color: var(--text-muted);
      margin-bottom: 40px;
    }
    .comp-hero-section h2 {
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 16px 0;
      color: var(--text-main);
    }
    .comp-hero-section .cta-text {
      font-size: 14px;
      line-height: 1.5;
      color: var(--text-muted);
      margin-bottom: 24px;
    }
    .comp-hero-section .btn {
      display: inline-block;
      background-color: var(--btn-bg);
      color: var(--btn-text);
      padding: 12px 24px;
      border-radius: 50px;
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      text-align: center;
    }
    @media (max-width: 768px) {
      .comp-hero-section .btn {
        display: block;
        width: 100%;
      }
    }
  </style>

  <div class="hero-image-container">
    <img src="/images/kitchen-hero-dark.jpg" alt="Modern kitchen with dark green cabinets and dining area">
    <div class="price-overlay">
      <div class="title">SEKTION/TISTORP</div>
      <div class="price">$9,575.98</div>
    </div>
  </div>

  <p class="intro-text">Price includes total kitchen including kitchen furniture and fittings, countertops and wall panels, lighting, home appliances. Excludes accessories and other room furniture. Book an appointment for a personalized quote.</p>

  <h2>Design your dream kitchen</h2>
  <p class="cta-text">Transform your dream kitchen into reality with IKEA! Explore our wide selection of materials, colors, finishes and styles to create a space that's uniquely yours.</p>
  
  <a href="#" class="btn">Book a free kitchen appointment</a>
</div>
```

### 4. Navigation Accordion & Promos
- **Category:** Navigation & Promos
- **Position:** Mid page
- **Conversion Function:** Discovery, Offers
- **Tags:** accordion, horizontal-scroll, promo-cards
- **Reusability:** High

```html
<div class="comp-navigation-promos">
  <style>
    .comp-navigation-promos {
      --bg-main: #ffffff;
      --text-main: #111111;
      --text-muted: #484848;
      --border-color: #dfdfdf;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 0 16px 40px;
      background-color: var(--bg-main);
    }
    .comp-navigation-promos .accordion-item {
      border-top: 1px solid var(--border-color);
      padding: 24px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
    }
    .comp-navigation-promos .accordion-item:last-of-type {
      border-bottom: 1px solid var(--border-color);
    }
    .comp-navigation-promos .accordion-title {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-main);
    }
    .comp-navigation-promos .accordion-item svg {
      width: 24px;
      height: 24px;
      fill: var(--text-main);
    }
    .comp-navigation-promos .promo-text {
      font-size: 14px;
      color: var(--text-muted);
      margin: 16px 0 24px;
      line-height: 1.5;
    }
    .comp-navigation-promos .promo-carousel {
      display: flex;
      gap: 16px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      padding-bottom: 16px;
      margin: 0 -16px;
      padding-left: 16px;
      padding-right: 16px;
    }
    .comp-navigation-promos .promo-carousel::-webkit-scrollbar {
      display: none;
    }
    .comp-navigation-promos .promo-card {
      flex: 0 0 280px;
      scroll-snap-align: start;
      display: flex;
      flex-direction: column;
    }
    .comp-navigation-promos .promo-card img {
      width: 100%;
      aspect-ratio: 4/3;
      object-fit: cover;
      margin-bottom: 16px;
    }
    .comp-navigation-promos .promo-card-content {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
    }
    .comp-navigation-promos .promo-card h3 {
      font-size: 16px;
      font-weight: 700;
      margin: 0;
      color: var(--text-main);
      line-height: 1.4;
    }
    .comp-navigation-promos .promo-card svg {
      width: 24px;
      height: 24px;
      fill: var(--text-main);
      flex-shrink: 0;
    }
  </style>

  <div class="accordion-item">
    <div class="accordion-title">Kitchen deals and offers</div>
    <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
  </div>
  
  <p class="promo-text">IKEA Summer Sale savings, plus offers on custom countertops and dinnerware thru 7/2.</p>

  <div class="promo-carousel">
    <div class="promo-card">
      <img src="/images/kitchen-fronts-promo.jpg" alt="Dark kitchen cabinets">
      <div class="promo-card-content">
        <h3>Save on select kitchen fronts, countertops & faucets*</h3>
        <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
      </div>
    </div>
    <div class="promo-card">
      <img src="/images/kitchen-countertop-promo.jpg" alt="White kitchen island">
      <div class="promo-card-content">
        <h3>15% off select countertops</h3>
        <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
      </div>
    </div>
  </div>

  <div class="accordion-item">
    <div class="accordion-title">Discover your kitchen style</div>
    <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
  </div>
  <div class="accordion-item">
    <div class="accordion-title">Find a kitchen color that feels like you</div>
    <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
  </div>
  <div class="accordion-item">
    <div class="accordion-title">Kitchen planning services - your vision, our expertise</div>
    <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
  </div>
  <div class="accordion-item">
    <div class="accordion-title">Choose financing that fits you</div>
    <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
  </div>
  <div class="accordion-item">
    <div class="accordion-title">Order today and install with ease</div>
    <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
  </div>
</div>
```

### 5. Featured Kitchen Systems
- **Category:** Featured Content
- **Position:** Mid page
- **Conversion Function:** Education, Discovery
- **Tags:** large-card, image-feature
- **Reusability:** Medium

```html
<div class="comp-featured-system">
  <style>
    .comp-featured-system {
      --bg-main: #ffffff;
      --bg-card: #f5f5f5;
      --text-main: #111111;
      --text-muted: #484848;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 0 16px 40px;
      background-color: var(--bg-main);
    }
    .comp-featured-system h2 {
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 24px 0;
      color: var(--text-main);
      line-height: 1.3;
    }
    .comp-featured-system .system-card {
      background-color: var(--bg-card);
      display: flex;
      flex-direction: column;
    }
    .comp-featured-system .system-card img {
      width: 100%;
      aspect-ratio: 4/3;
      object-fit: cover;
    }
    .comp-featured-system .card-content {
      padding: 32px 24px;
    }
    .comp-featured-system .card-content h3 {
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 12px 0;
      color: var(--text-main);
    }
    .comp-featured-system .card-content p {
      font-size: 14px;
      line-height: 1.5;
      color: var(--text-muted);
      margin: 0 0 24px 0;
    }
    .comp-featured-system .btn-circle {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid var(--text-main);
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      cursor: pointer;
    }
    .comp-featured-system .btn-circle svg {
      width: 20px;
      height: 20px;
      fill: var(--text-main);
    }
  </style>

  <h2>Explore our different kitchen systems</h2>
  
  <div class="system-card">
    <img src="/images/sektion-kitchen-system.jpg" alt="Rustic wood kitchen with island">
    <div class="card-content">
      <h3>SEKTION kitchens</h3>
      <p>Our most flexible kitchen ever—endless choices, built to last, designed to be 100% you.</p>
      <button class="btn-circle">
        <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
      </button>
    </div>
  </div>
</div>
```

### 6. Product Carousel (Dining Sets)
- **Category:** Product Grid
- **Position:** Mid page
- **Conversion Function:** Direct Response, Shopping
- **Tags:** horizontal-scroll, product-cards, add-to-cart
- **Reusability:** High

```html
<div class="comp-product-carousel">
  <style>
    .comp-product-carousel {
      --bg-main: #ffffff;
      --text-main: #111111;
      --text-muted: #484848;
      --accent-blue: #0058a3;
      --status-green: #0a8a00;
      --border-color: #dfdfdf;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 0 16px 40px;
      background-color: var(--bg-main);
    }
    .comp-product-carousel h2 {
      font-size: 21px;
      font-weight: 700;
      margin: 0 0 12px 0;
      color: var(--text-main);
      line-height: 1.3;
    }
    .comp-product-carousel .intro-text {
      font-size: 14px;
      line-height: 1.5;
      color: var(--text-muted);
      margin: 0 0 24px 0;
    }
    .comp-product-carousel .carousel {
      display: flex;
      gap: 16px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      padding-bottom: 16px;
      margin: 0 -16px;
      padding-left: 16px;
      padding-right: 16px;
    }
    .comp-product-carousel .carousel::-webkit-scrollbar {
      display: none;
    }
    .comp-product-carousel .product-card {
      flex: 0 0 240px;
      scroll-snap-align: start;
      display: flex;
      flex-direction: column;
    }
    .comp-product-carousel .product-image {
      width: 100%;
      aspect-ratio: 1;
      object-fit: contain;
      margin-bottom: 12px;
    }
    .comp-product-carousel .product-title {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 4px 0;
    }
    .comp-product-carousel .product-desc {
      font-size: 14px;
      color: var(--text-muted);
      margin: 0 0 8px 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .comp-product-carousel .product-price {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 8px 0;
      display: flex;
      align-items: flex-start;
    }
    .comp-product-carousel .product-price span {
      font-size: 12px;
      margin-top: 4px;
    }
    .comp-product-carousel .product-rating {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      color: var(--text-muted);
      margin-bottom: 16px;
    }
    .comp-product-carousel .product-rating svg {
      width: 12px;
      height: 12px;
      fill: var(--text-main);
    }
    .comp-product-carousel .product-actions {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
    }
    .comp-product-carousel .btn-add {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: var(--accent-blue);
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .comp-product-carousel .btn-add svg {
      width: 20px;
      height: 20px;
      fill: #ffffff;
    }
    .comp-product-carousel .btn-fav {
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 8px;
    }
    .comp-product-carousel .btn-fav svg {
      width: 24px;
      height: 24px;
      fill: none;
      stroke: var(--text-main);
      stroke-width: 2;
    }
    .comp-product-carousel .availability {
      font-size: 12px;
      color: var(--text-muted);
      margin-bottom: 16px;
    }
    .comp-product-carousel .status-item {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 4px;
    }
    .comp-product-carousel .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: var(--status-green);
    }
    .comp-product-carousel .variants {
      font-size: 12px;
      color: var(--text-muted);
    }
    .comp-product-carousel .variant-thumbs {
      display: flex;
      gap: 8px;
      margin-top: 8px;
    }
    .comp-product-carousel .variant-thumbs img {
      width: 40px;
      height: 40px;
      object-fit: contain;
      border: 1px solid transparent;
    }
    .comp-product-carousel .variant-thumbs img.active {
      border-color: var(--text-main);
    }
    .comp-product-carousel .shop-all-link {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px 0;
      border-top: 1px solid var(--border-color);
      border-bottom: 1px solid var(--border-color);
      color: var(--text-main);
      text-decoration: none;
      font-weight: 700;
      font-size: 14px;
      margin-top: 24px;
    }
    .comp-product-carousel .shop-all-link svg {
      width: 20px;
      height: 20px;
      fill: var(--text-main);
    }
  </style>

  <h2>A perfect match for any dining space, from cozy to grand</h2>
  <p class="intro-text">These dining favorites bring people together, whether it's pancakes at sunrise or pasta at midnight.</p>

  <div class="carousel">
    <!-- Product 1 -->
    <div class="product-card">
      <img src="/images/hagernas-dining-set.jpg" alt="Pine dining table and 4 chairs" class="product-image">
      <h3 class="product-title">HÄGERNÄS</h3>
      <p class="product-desc">Table and 4 chairs, pine</p>
      <div class="product-price"><span>$</span>259<span>.99</span></div>
      <div class="product-rating">
        <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        (449)
      </div>
      <div class="product-actions">
        <button class="btn-add"><svg viewBox="0 0 24 24"><path d="M19 6h-2c0-2.76-2.24-5-5-5S7 3.24 7 6H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-7-3c1.66 0 3 1.34 3 3H9c0-1.66 1.34-3 3-3zm7 17H5V8h14v12z"/><path d="M11 14H9v2h2v-2zm4 0h-2v2h2v-2z"/></svg></button>
        <button class="btn-fav"><svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></button>
      </div>
      <div class="availability">
        <div class="status-item"><span class="dot"></span> Available for delivery</div>
        <div class="status-item"><span class="dot"></span> In stock in Stoughton, MA</div>
      </div>
      <div class="variants">
        More options
        <div class="variant-thumbs">
          <img src="/images/hagernas-thumb-1.jpg" alt="Pine" class="active">
          <img src="/images/hagernas-thumb-2.jpg" alt="Dark wood">
        </div>
      </div>
    </div>

    <!-- Product 2 -->
    <div class="product-card">
      <img src="/images/norden-dining-set.jpg" alt="Birch dining table and chairs" class="product-image">
      <h3 class="product-title">NORDEN / RÖNNINGE</h3>
      <p class="product-desc">Table and 2 chairs, birch/birch veneer, 10 1/4...</p>
      <div class="product-price"><span>$</span>549<span>.99</span></div>
      <div class="product-actions" style="margin-top: 32px;">
        <button class="btn-add"><svg viewBox="0 0 24 24"><path d="M19 6h-2c0-2.76-2.24-5-5-5S7 3.24 7 6H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-7-3c1.66 0 3 1.34 3 3H9c0-1.66 1.34-3 3-3zm7 17H5V8h14v12z"/><path d="M11 14H9v2h2v-2zm4 0h-2v2h2v-2z"/></svg></button>
        <button class="btn-fav"><svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></button>
      </div>
      <div class="availability">
        <div class="status-item"><span class="dot"></span> Available for delivery</div>
      </div>
      <div class="variants">
        More options
        <div class="variant-thumbs">
          <img src="/images/norden-thumb-1.jpg" alt="Birch" class="active">
          <img src="/images/norden-thumb-2.jpg" alt="Green">
        </div>
      </div>
    </div>
  </div>

  <a href="#" class="shop-all-link">
    Shop all dining room sets
    <svg viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
  </a>
</div>
```

### 7. What's New Carousel
- **Category:** Content Links
- **Position:** Mid page
- **Conversion Function:** Discovery
- **Tags:** text-carousel, horizontal-scroll
- **Reusability:** Medium

```html
<div class="comp-whats-new">
  <style>
    .comp-whats-new {
      --bg-main: #ffffff;
      --text-main: #111111;
      --text-muted: #484848;
      --border-color: #dfdfdf;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 0 16px 40px;
      background-color: var(--bg-main);
    }
    .comp-whats-new h2 {
      font-size: 21px;
      font-weight: 700;
      margin: 0 0 12px 0;
      color: var(--text-main);
    }
    .comp-whats-new .intro-text {
      font-size: 14px;
      line-height: 1.5;
      color: var(--text-muted);
      margin: 0 0 24px 0;
    }
    .comp-whats-new .carousel {
      display: flex;
      gap: 24px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      padding-bottom: 16px;
      margin: 0 -16px;
      padding-left: 16px;
      padding-right: 16px;
    }
    .comp-whats-new .carousel::-webkit-scrollbar {
      display: none;
    }
    .comp-whats-new .link-card {
      flex: 0 0 260px;
      scroll-snap-align: start;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      text-decoration: none;
      color: var(--text-main);
    }
    .comp-whats-new .link-card h3 {
      font-size: 14px;
      font-weight: 700;
      margin: 0;
      line-height: 1.4;
      padding-right: 16px;
    }
    .comp-whats-new .link-card svg {
      width: 24px;
      height: 24px;
      fill: var(--text-main);
      flex-shrink: 0;
    }
    .comp-whats-new .divider {
      height: 1px;
      background-color: var(--border-color);
      margin-top: 24px;
    }
  </style>

  <h2>What's new in kitchens</h2>
  <p class="intro-text">Get inspired by our latest affordable products and ideas for your dream kitchen.</p

---

## Page: Mobile-Light.Png

```html
<div class="comp-global-header">
  <style>
    .comp-global-header {
      --color-bg-dark: #111111;
      --color-text-light: #ffffff;
      --color-bg-main: #ffffff;
      --color-text-main: #111111;
      --color-text-muted: #484848;
      --color-bg-search: #f5f5f5;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      font-family: var(--font-family);
      width: 100%;
    }
    .comp-global-header * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    /* Top Utility Bar */
    .top-bar {
      background-color: var(--color-bg-dark);
      color: var(--color-text-light);
      display: flex;
      justify-content: space-between;
      padding: 8px 16px;
      font-size: 12px;
      font-weight: 700;
    }
    .top-bar-left, .top-bar-right {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .top-bar-item {
      display: flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
    }
    .top-bar svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    /* Main Navigation */
    .main-nav {
      background-color: var(--color-bg-main);
      padding: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .logo-placeholder {
      background-color: #0058a3;
      color: #ffdb00;
      font-weight: 900;
      font-size: 20px;
      padding: 4px 12px;
      border-radius: 2px;
      letter-spacing: 1px;
      display: inline-block;
    }
    .nav-icons {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .nav-icons svg {
      width: 24px;
      height: 24px;
      fill: none;
      stroke: var(--color-text-main);
      stroke-width: 2;
      cursor: pointer;
    }
    /* Search Bar */
    .search-container {
      padding: 0 16px 16px 16px;
      background-color: var(--color-bg-main);
    }
    .search-box {
      background-color: var(--color-bg-search);
      border-radius: 64px;
      display: flex;
      align-items: center;
      padding: 12px 16px;
      gap: 12px;
    }
    .search-box input {
      border: none;
      background: transparent;
      flex-grow: 1;
      font-size: 16px;
      color: var(--color-text-main);
      outline: none;
    }
    .search-box input::placeholder {
      color: var(--color-text-muted);
    }
    .search-box svg {
      width: 20px;
      height: 20px;
      fill: none;
      stroke: var(--color-text-main);
      stroke-width: 2;
    }
    /* Breadcrumbs */
    .breadcrumbs {
      padding: 8px 16px 16px 16px;
      background-color: var(--color-bg-main);
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: var(--color-text-muted);
    }
    .breadcrumbs span {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .breadcrumbs svg {
      width: 12px;
      height: 12px;
      stroke: currentColor;
      stroke-width: 2;
      fill: none;
    }
    .breadcrumbs .current {
      color: var(--color-text-main);
    }
  </style>

  <div class="top-bar">
    <div class="top-bar-left">
      <div class="top-bar-item">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" fill="none" stroke="currentColor" stroke-width="2"/></svg>
        EN
      </div>
    </div>
    <div class="top-bar-right">
      <div class="top-bar-item">
        <svg viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13" fill="none" stroke="currentColor" stroke-width="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="5.5" cy="18.5" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18.5" cy="18.5" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>
        02293
      </div>
      <div class="top-bar-item">
        <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" stroke-width="2"/><polyline points="9 22 9 12 15 12 15 22" fill="none" stroke="currentColor" stroke-width="2"/></svg>
        Stoughton, MA
      </div>
    </div>
  </div>

  <div class="main-nav">
    <div class="logo-placeholder">IKEA</div>
    <div class="nav-icons">
      <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
      <svg viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
    </div>
  </div>

  <div class="search-container">
    <div class="search-box">
      <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input type="text" placeholder="What are you looking for?">
      <svg viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
    </div>
  </div>

  <div class="breadcrumbs">
    <span>Rooms <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></span>
    <span class="current">Kitchen</span>
  </div>
</div>
```

```html
<div class="comp-notification-banner">
  <style>
    .comp-notification-banner {
      --color-bg: #f5f5f5;
      --color-border: #dfdfdf;
      --color-text: #111111;
      --color-icon: #0058a3;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      font-family: var(--font-family);
      padding: 16px;
      background-color: #ffffff;
    }
    .comp-notification-banner * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .banner-content {
      background-color: var(--color-bg);
      border: 1px solid var(--color-border);
      padding: 16px;
      display: flex;
      gap: 12px;
      align-items: flex-start;
    }
    .banner-icon {
      flex-shrink: 0;
      width: 20px;
      height: 20px;
      stroke: var(--color-icon);
      stroke-width: 2;
      fill: none;
      margin-top: 2px;
    }
    .banner-text {
      font-size: 14px;
      line-height: 1.5;
      color: var(--color-text);
    }
    .banner-text a {
      color: var(--color-text);
      text-decoration: underline;
    }
  </style>

  <div class="banner-content">
    <svg class="banner-icon" viewBox="0 0 24 24"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
    <div class="banner-text">
      <a href="#">Thinking about your dream kitchen? Book an appointment with a kitchen expert or call us at 1-888-888-4532 to get started.</a>
    </div>
  </div>
</div>
```

```html
<div class="comp-page-title-categories">
  <style>
    .comp-page-title-categories {
      --color-text: #111111;
      --color-bg-circle: #f5f5f5;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      font-family: var(--font-family);
      padding: 16px 0 16px 16px;
      background-color: #ffffff;
    }
    .comp-page-title-categories * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    h1 {
      font-size: 40px;
      font-weight: 700;
      color: var(--color-text);
      margin-bottom: 24px;
      line-height: 1.2;
    }
    .category-scroll {
      display: flex;
      gap: 16px;
      overflow-x: auto;
      padding-bottom: 8px;
      scrollbar-width: none; /* Firefox */
    }
    .category-scroll::-webkit-scrollbar {
      display: none; /* Chrome/Safari */
    }
    .category-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }
    .category-circle {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      background-color: var(--color-bg-circle);
      overflow: hidden;
    }
    .category-circle img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  </style>

  <h1>Kitchen</h1>
  <div class="category-scroll">
    <div class="category-item">
      <div class="category-circle">
        <!-- Placeholder for category image -->
      </div>
    </div>
    <div class="category-item">
      <div class="category-circle">
        <img src="/images/category-cabinets.jpg" alt="Kitchen cabinets" onerror="this.style.display='none'">
      </div>
    </div>
    <div class="category-item">
      <div class="category-circle">
        <!-- Placeholder for category image -->
      </div>
    </div>
  </div>
</div>
```

```html
<div class="comp-cookie-consent">
  <style>
    .comp-cookie-consent {
      --color-bg: #ffffff;
      --color-text: #111111;
      --color-btn-bg: #111111;
      --color-btn-text: #ffffff;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      font-family: var(--font-family);
      padding: 24px 16px;
      background-color: var(--color-bg);
    }
    .comp-cookie-consent * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .cookie-text {
      font-size: 14px;
      line-height: 1.5;
      color: var(--color-text);
      margin-bottom: 24px;
    }
    .cookie-text a {
      color: var(--color-text);
      font-weight: 700;
      text-decoration: underline;
    }
    .cookie-buttons {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .btn {
      width: 100%;
      padding: 16px;
      border-radius: 64px;
      border: none;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      text-align: center;
    }
    .btn-primary {
      background-color: var(--color-btn-bg);
      color: var(--color-btn-text);
    }
  </style>

  <div class="cookie-text">
    IKEA US and our digital partners use cookies on this site. Some are strictly necessary to run the site and others are used for measuring site usage, enabling personalization and for advertising, marketing, and social media. View our <a href="#">Privacy Policy</a>, <a href="#">California Notice at Collection</a>, and <a href="#">Cookie Policy</a> for more information.
  </div>
  <div class="cookie-buttons">
    <button class="btn btn-primary">Your privacy choices</button>
    <button class="btn btn-primary">Ok</button>
  </div>
</div>
```

```html
<div class="comp-hero-banner">
  <style>
    .comp-hero-banner {
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      font-family: var(--font-family);
      width: 100%;
      position: relative;
    }
    .comp-hero-banner * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .hero-image-container {
      width: 100%;
      aspect-ratio: 4/3;
      position: relative;
    }
    .hero-image-container img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .hero-overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      padding: 40px 16px 16px 16px;
      background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%);
      color: #ffffff;
    }
    .hero-title {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 4px;
    }
    .hero-price {
      font-size: 28px;
      font-weight: 700;
    }
  </style>

  <div class="hero-image-container">
    <img src="/images/hero-kitchen-sektion.jpg" alt="Modern kitchen with dark cabinets and dining table">
    <div class="hero-overlay">
      <div class="hero-title">SEKTION/TISTORP</div>
      <div class="hero-price">$9,575.98</div>
    </div>
  </div>
</div>
```

```html
<div class="comp-text-cta-section">
  <style>
    .comp-text-cta-section {
      --color-text: #111111;
      --color-btn-bg: #111111;
      --color-btn-text: #ffffff;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      font-family: var(--font-family);
      padding: 24px 16px;
      background-color: #ffffff;
    }
    .comp-text-cta-section * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .intro-text {
      font-size: 14px;
      line-height: 1.5;
      color: var(--color-text);
      margin-bottom: 32px;
    }
    h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--color-text);
      margin-bottom: 16px;
      line-height: 1.3;
    }
    .cta-text {
      font-size: 14px;
      line-height: 1.5;
      color: var(--color-text);
      margin-bottom: 24px;
    }
    .btn-cta {
      display: inline-block;
      background-color: var(--color-btn-bg);
      color: var(--color-btn-text);
      padding: 12px 24px;
      border-radius: 64px;
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      text-align: center;
    }
  </style>

  <div class="intro-text">
    Price includes total kitchen including kitchen furniture and fittings, countertops and wall panels, lighting, home appliances. Excludes accessories and other room furniture. Book an appointment for a personalized quote.
  </div>
  
  <h2>Design your dream kitchen</h2>
  <div class="cta-text">
    Transform your dream kitchen into reality with IKEA! Explore our wide selection of materials, colors, finishes and styles to create a space that's uniquely yours.
  </div>
  
  <a href="#" class="btn-cta">Book a free kitchen appointment</a>
</div>
```

```html
<div class="comp-accordion-deals">
  <style>
    .comp-accordion-deals {
      --color-text: #111111;
      --color-border: #dfdfdf;
      --color-bg-card: #f5f5f5;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      font-family: var(--font-family);
      padding: 0 16px;
      background-color: #ffffff;
    }
    .comp-accordion-deals * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .accordion-item {
      border-bottom: 1px solid var(--color-border);
    }
    .accordion-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px 0;
      cursor: pointer;
    }
    .accordion-title {
      font-size: 16px;
      font-weight: 700;
      color: var(--color-text);
    }
    .accordion-icon {
      width: 24px;
      height: 24px;
      stroke: var(--color-text);
      stroke-width: 2;
      fill: none;
    }
    .accordion-content {
      padding-bottom: 24px;
    }
    .deals-intro {
      font-size: 14px;
      line-height: 1.5;
      margin-bottom: 24px;
      color: var(--color-text);
    }
    .deals-carousel {
      display: flex;
      gap: 16px;
      overflow-x: auto;
      scrollbar-width: none;
      padding-bottom: 16px;
    }
    .deals-carousel::-webkit-scrollbar { display: none; }
    .deal-card {
      width: 240px;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .deal-image {
      width: 100%;
      aspect-ratio: 4/3;
      background-color: var(--color-bg-card);
      object-fit: cover;
    }
    .deal-info {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
    }
    .deal-title {
      font-size: 14px;
      font-weight: 700;
      line-height: 1.4;
      color: var(--color-text);
    }
    .deal-arrow {
      width: 24px;
      height: 24px;
      stroke: var(--color-text);
      stroke-width: 2;
      fill: none;
      flex-shrink: 0;
    }
    /* Scroll indicator line */
    .scroll-indicator {
      width: 100%;
      height: 2px;
      background-color: var(--color-border);
      margin-top: 8px;
      position: relative;
    }
    .scroll-indicator-bar {
      position: absolute;
      left: 0;
      top: 0;
      height: 100%;
      width: 40%;
      background-color: var(--color-text);
    }
  </style>

  <div class="accordion-item">
    <div class="accordion-header">
      <div class="accordion-title">Kitchen deals and offers</div>
      <svg class="accordion-icon" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg>
    </div>
    <div class="accordion-content">
      <div class="deals-intro">
        IKEA Summer Sale savings, plus offers on custom countertops and dinnerware thru 7/2.
      </div>
      <div class="deals-carousel">
        <div class="deal-card">
          <img src="/images/deal-kitchen-fronts.jpg" alt="Dark kitchen cabinets" class="deal-image">
          <div class="deal-info">
            <div class="deal-title">Save on select kitchen fronts, countertops & faucets*</div>
            <svg class="deal-arrow" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </div>
        </div>
        <div class="deal-card">
          <img src="/images/deal-countertops.jpg" alt="White kitchen island" class="deal-image">
          <div class="deal-info">
            <div class="deal-title">15% off select countertops</div>
            <svg class="deal-arrow" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </div>
        </div>
      </div>
      <div class="scroll-indicator"><div class="scroll-indicator-bar"></div></div>
    </div>
  </div>

  <div class="accordion-item">
    <div class="accordion-header">
      <div class="accordion-title">Discover your kitchen style</div>
      <svg class="accordion-icon" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
    </div>
  </div>
  <div class="accordion-item">
    <div class="accordion-header">
      <div class="accordion-title">Find a kitchen color that feels like you</div>
      <svg class="accordion-icon" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
    </div>
  </div>
  <div class="accordion-item">
    <div class="accordion-header">
      <div class="accordion-title">Kitchen planning services - your vision, our expertise</div>
      <svg class="accordion-icon" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
    </div>
  </div>
  <div class="accordion-item">
    <div class="accordion-header">
      <div class="accordion-title">Choose financing that fits you</div>
      <svg class="accordion-icon" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
    </div>
  </div>
  <div class="accordion-item">
    <div class="accordion-header">
      <div class="accordion-title">Order today and install with ease</div>
      <svg class="accordion-icon" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
    </div>
  </div>
</div>
```

```html
<div class="comp-feature-system">
  <style>
    .comp-feature-system {
      --color-text: #111111;
      --color-bg-card: #f5f5f5;
      --color-border: #dfdfdf;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      font-family: var(--font-family);
      padding: 40px 16px 24px 16px;
      background-color: #ffffff;
    }
    .comp-feature-system * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--color-text);
      margin-bottom: 24px;
      line-height: 1.3;
    }
    .system-card {
      display: flex;
      flex-direction: column;
    }
    .system-image {
      width: 100%;
      aspect-ratio: 4/3;
      object-fit: cover;
    }
    .system-content {
      background-color: var(--color-bg-card);
      padding: 32px 24px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .system-title {
      font-size: 24px;
      font-weight: 700;
      color: var(--color-text);
    }
    .system-text {
      font-size: 14px;
      line-height: 1.5;
      color: var(--color-text);
      margin-bottom: 16px;
    }
    .btn-circle {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid var(--color-text);
      background-color: transparent;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .btn-circle svg {
      width: 20px;
      height: 20px;
      stroke: var(--color-text);
      stroke-width: 2;
      fill: none;
    }
    .scroll-indicator {
      width: 100%;
      height: 2px;
      background-color: var(--color-border);
      margin-top: 24px;
      position: relative;
    }
    .scroll-indicator-bar {
      position: absolute;
      left: 0;
      top: 0;
      height: 100%;
      width: 50%;
      background-color: var(--color-text);
    }
  </style>

  <h2>Explore our different kitchen systems</h2>
  
  <div class="system-card">
    <img src="/images/system-sektion.jpg" alt="Light wood kitchen with island" class="system-image">
    <div class="system-content">
      <div class="system-title">SEKTION kitchens</div>
      <div class="system-text">Our most flexible kitchen ever—endless choices, built to last, designed to be 100% you.</div>
      <button class="btn-circle">
        <svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
      </button>
    </div>
  </div>
  <div class="scroll-indicator"><div class="scroll-indicator-bar"></div></div>
</div>
```

```html
<div class="comp-product-carousel-dining">
  <style>
    .comp-product-carousel-dining {
      --color-text: #111111;
      --color-text-muted: #484848;
      --color-primary: #0a8a00;
      --color-accent: #0058a3;
      --color-border: #dfdfdf;
      --font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      font-family: var(--font-family);
      padding: 40px 16px 24px 16px;
      background-color: #ffffff;
    }
    .comp-product-carousel-dining * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--color-text);
      margin-bottom: 16px;
      line-height: 1.3;
    }
    .section-desc {
      font-size: 14px;
      line-height: 1.5;
      color: var(--color-text);
      margin-bottom: 32px;
    }
    .product-carousel {
      display: flex;
      gap: 16px;
      overflow-x: auto;
      scrollbar-width: none;
      padding-bottom: 16px;
    }
    .product-carousel::-webkit-scrollbar { display: none; }
    .product-card {
      width: 240px;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .product-image {
      width: 100%;
      aspect-ratio: 1;
      object-fit: contain;
      margin-bottom: 8px;
    }
    .product-title {
      font-size: 14px;
      font-weight: 700;
      color: var(--color-text);
    }
    .product-desc {
      font-size: 14px;
      color: var(--color-text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .product-price {
      display: flex;
      align-items: flex-start;
      margin-top: 4px;
      margin-bottom: 4px;
    }
    .price-currency {
      font-size: 14px;
      font-weight: 700;
      margin-top: 2px;
    }
    .price-integer {
      font-size: 24px;
      font-weight: 700;
    }
    .price-decimal {
      font-size: 14px;
      font-weight: 700;
      margin-top: 2px;
    }
    .product-rating {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      color: var(--color-text-muted);
      margin-bottom: 8px;
    }
    .stars {
      display: flex;
      color: var(--color-text);
    }
    .stars svg {
      width: 12px;
      height: 12px;
      fill: currentColor;
    }
    .product-actions {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 12px;
    }
    .btn-add-cart {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: var(--color-accent);
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .btn-add-cart svg {
      width: 20px;
      height: 20px;
      stroke: #ffffff;
      stroke-width: 2;
      fill: none;
    }
    .btn-favorite {
      background: none;
      border: none;
      cursor: pointer;
    }
    .btn-favorite svg {
      width: 24px;
      height: 24px;
      stroke: var(--color-text);
      stroke-width: 2;
      fill: none;
    }
    .availability {
      font-size: 12px;
      color: var(--color-text-muted);
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-bottom: 12px;
    }
    .avail-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .dot-green {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: var(--color-primary);
    }
    .more-options {
      font-size: 12px;
      color: var(--color-text-muted);
      margin-bottom: 4px;
    }
    .variant-images {
      display: flex;
      gap: 4px;
    }
    .variant-images img {
      width: 32px;
      height: 32px;
      object-fit: cover;
      border: 1px solid var(--color-border);
    }
    .variant-images img.active {
      border: 1px solid var(--color-text);
    }
    .scroll-indicator {
      width: 100%;
      height: 2px;
      background-color: var(--color-border);
      margin-top: 16px;
      position: relative;
    }
    .scroll-indicator-bar {
      position: absolute;
      left: 0;
      top: 0;
      height: 100%;
      width: 40%;
      background-color: var(--color-text);
    }
  </style>

  <h2>A perfect match for any dining space, from cozy to grand</h2>
  <div class="section-desc">
    These dining favorites bring people together, whether it's pancakes at sunrise or pasta at midnight.
  </div>

  <div class="product-carousel">
    <!-- Product 1 -->
    <div class="product-card">
      <img src="/images/product-hagernas.jpg" alt="Light wood dining table and 4 chairs" class="product-image">
      <div class="product-title">HÄGERNÄS</div>
      <div class="product-desc">Table and 4 chairs, pine</div>
      <div class="product-price">
        <span class="price-currency">$</span>
        <span class="price-integer">259</span>
        <span class="price-decimal">.99</span>
      </div>
      <div class="product-rating">
        <div class="stars">
          <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        </div>
        (449)
      </div>
      <div class="product-actions">
        <button class="btn-add-cart"><svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/><line x1="12" y1="10" x2="12" y2="16"/><line x1="9" y1="13" x2="15" y2="13"/></svg></button>
        <button class="btn-favorite"><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></button>
      </div>
      <div class="availability">
        <div class="avail-item"><div class="dot-green"></div> Available for delivery</div>
        <div class="avail-item"><div class="dot-green"></div> In stock in Stoughton, MA</div>
      </div>
      <div class="more-options">More options</div>
      <div class="variant-images">
        <img src="/images/var-hagernas-1.jpg" alt="Pine" class="active">
        <img src="/images/var-hagernas-2.jpg" alt="Dark wood">
        <img src="/images/var-hagernas-3.jpg" alt="Black">
      </div>
    </div>

    <!-- Product 2 -->
    <div class="product-card">
      <img src="/images/product-norden.jpg" alt="Light wood dining table and 2 chairs" class="product-image">
      <div class="product-title">NORDEN / RÖNNINGE</div>
      <div class="product-desc">Table and 2 chairs, birch veneer, 10 1/4...</div>
      <div class="product-price">
        <span class="price-currency">$</span>
        <span class="price-integer">549</span>
        <span class="price-decimal">.99</span>
      </div>
      <div class="product-actions" style="margin-top: 28px;">
        <button class="btn-add-cart"><svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 

---

## Page: Other

### Utility Header
- **Category:** Utility Bar
- **Position:** above fold
- **Conversion Function:** navigation, trust-building
- **Tags:** top-bar, language-selector, location, promo-banner
- **Reusability:** high

```html
<div class="comp-utility-header">
  <style>
    .comp-utility-header {
      --bg-dark: #111111;
      --text-light: #ffffff;
      --bg-light: #ffffff;
      --text-dark: #111111;
      --border-color: #dfdfdf;
      --link-color: #484848;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
    }
    .comp-utility-header .top-bar {
      background-color: var(--bg-dark);
      color: var(--text-light);
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 24px;
      font-size: 12px;
      font-weight: 700;
    }
    .comp-utility-header .top-bar-left,
    .comp-utility-header .top-bar-right {
      display: flex;
      align-items: center;
      gap: 24px;
    }
    .comp-utility-header .top-bar-item {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }
    .comp-utility-header .top-bar-item svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-utility-header .promo-banner {
      background-color: var(--bg-light);
      border-bottom: 1px solid var(--border-color);
      padding: 16px 24px;
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 14px;
      color: var(--text-dark);
    }
    .comp-utility-header .promo-icon {
      color: #0058a3;
      flex-shrink: 0;
      margin-top: 2px;
    }
    .comp-utility-header .promo-icon svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .comp-utility-header .promo-content p {
      margin: 0 0 4px 0;
      line-height: 1.5;
    }
    .comp-utility-header .promo-content a {
      color: var(--link-color);
      text-decoration: underline;
    }
    @media (max-width: 768px) {
      .comp-utility-header .top-bar {
        padding: 8px 16px;
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
      }
      .comp-utility-header .promo-banner {
        padding: 16px;
      }
    }
  </style>
  
  <div class="top-bar">
    <div class="top-bar-left">
      <div class="top-bar-item">
        <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
        US | English
      </div>
    </div>
    <div class="top-bar-right">
      <div class="top-bar-item">
        <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H4v-4h11v4zm0-5H4V9h11v4zm5 5h-4V9h4v9z"/></svg>
        75201
      </div>
      <div class="top-bar-item">
        <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
        University Park, TX
      </div>
    </div>
  </div>

  <div class="promo-banner">
    <div class="promo-icon">
      <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
    </div>
    <div class="promo-content">
      <p><strong>Save up to 50% at the IKEA Summer Sale</strong><br>
      <a href="#">Shop online and in-store thru 7/2/26</a></p>
      <p><a href="#">See full Terms and Conditions.</a></p>
    </div>
  </div>
</div>
```

### Category Navigation
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** horizontal-scroll, category-pills
- **Reusability:** high

```html
<div class="comp-category-nav">
  <style>
    .comp-category-nav {
      --bg-color: #f5f5f5;
      --text-color: #111111;
      --hover-bg: #dfdfdf;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 24px;
      overflow-x: auto;
      scrollbar-width: none; /* Firefox */
    }
    .comp-category-nav::-webkit-scrollbar {
      display: none; /* Chrome/Safari */
    }
    .comp-category-nav .nav-list {
      display: flex;
      gap: 12px;
      list-style: none;
      margin: 0;
      padding: 0;
      width: max-content;
    }
    .comp-category-nav .nav-item {
      display: flex;
      align-items: center;
      gap: 8px;
      background-color: var(--bg-color);
      padding: 12px 24px;
      border-radius: 64px;
      color: var(--text-color);
      text-decoration: none;
      font-size: 14px;
      font-weight: 700;
      transition: background-color 0.2s ease;
      white-space: nowrap;
    }
    .comp-category-nav .nav-item:hover {
      background-color: var(--hover-bg);
    }
    .comp-category-nav .nav-icon {
      width: 40px;
      height: 40px;
      background-color: #e5e5e5; /* Placeholder for actual image */
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .comp-category-nav .nav-icon img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    @media (max-width: 768px) {
      .comp-category-nav {
        padding: 16px;
      }
    }
  </style>
  
  <div class="nav-list">
    <a href="#" class="nav-item">
      <div class="nav-icon"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.41l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.41zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z"/></svg></div>
      Deals
    </a>
    <a href="#" class="nav-item">
      <div class="nav-icon"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23e5e5e5'/%3E%3C/svg%3E" alt="Storage"></div>
      Storage & organization
    </a>
    <a href="#" class="nav-item">
      <div class="nav-icon"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23e5e5e5'/%3E%3C/svg%3E" alt="Beds"></div>
      Beds & mattresses
    </a>
    <a href="#" class="nav-item">
      <div class="nav-icon"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23e5e5e5'/%3E%3C/svg%3E" alt="Sofas"></div>
      Sofas & armchairs
    </a>
    <a href="#" class="nav-item">
      <div class="nav-icon"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23e5e5e5'/%3E%3C/svg%3E" alt="Rugs"></div>
      Rugs & home textiles
    </a>
    <a href="#" class="nav-item">
      <div class="nav-icon"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23e5e5e5'/%3E%3C/svg%3E" alt="Desks"></div>
      Desks & desk chairs
    </a>
    <a href="#" class="nav-item">
      <div class="nav-icon"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23e5e5e5'/%3E%3C/svg%3E" alt="Kitchen"></div>
      Kitchen, appliances & supplies
    </a>
    <a href="#" class="nav-item">
      <div class="nav-icon"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23e5e5e5'/%3E%3C/svg%3E" alt="Baby"></div>
      Baby & kids
    </a>
  </div>
</div>
```

### Hero Sale Grid
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** direct-response, urgency
- **Tags:** grid-layout, sale-banner, image-cards
- **Reusability:** medium

```html
<div class="comp-hero-sale-grid">
  <style>
    .comp-hero-sale-grid {
      --brand-red: #cc0008;
      --text-light: #ffffff;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 0 24px 24px 24px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      max-width: 1600px;
      margin: 0 auto;
    }
    .comp-hero-sale-grid .main-banner {
      background-color: var(--brand-red);
      color: var(--text-light);
      padding: 48px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      position: relative;
      min-height: 400px;
    }
    .comp-hero-sale-grid .main-banner h1 {
      font-size: 64px;
      font-weight: 700;
      line-height: 1.1;
      margin: 0 0 16px 0;
      letter-spacing: -1px;
    }
    .comp-hero-sale-grid .main-banner h2 {
      font-size: 32px;
      font-weight: 700;
      margin: 0 0 48px 0;
    }
    .comp-hero-sale-grid .main-banner .cta-text {
      font-size: 18px;
      font-weight: 700;
      position: absolute;
      bottom: 24px;
      left: 24px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .comp-hero-sale-grid .pause-btn {
      position: absolute;
      top: 24px;
      right: 24px;
      width: 40px;
      height: 40px;
      background: rgba(0,0,0,0.5);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      cursor: pointer;
    }
    .comp-hero-sale-grid .pause-btn svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-hero-sale-grid .sub-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-template-rows: 1fr 1fr;
      gap: 16px;
    }
    .comp-hero-sale-grid .grid-item {
      position: relative;
      overflow: hidden;
      background-color: #e5e5e5;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      min-height: 200px;
    }
    .comp-hero-sale-grid .grid-item img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-hero-sale-grid .grid-item-content {
      position: relative;
      z-index: 1;
      padding: 24px;
      background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%);
      color: var(--text-light);
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
    .comp-hero-sale-grid .grid-item h3 {
      font-size: 18px;
      font-weight: 700;
      margin: 0;
      line-height: 1.3;
      max-width: 80%;
    }
    .comp-hero-sale-grid .arrow-icon {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
    .comp-hero-sale-grid .disclaimer {
      grid-column: 1 / -1;
      font-size: 12px;
      color: #484848;
      margin-top: 8px;
    }
    @media (max-width: 992px) {
      .comp-hero-sale-grid {
        grid-template-columns: 1fr;
      }
      .comp-hero-sale-grid .main-banner {
        min-height: 300px;
      }
      .comp-hero-sale-grid .main-banner h1 {
        font-size: 48px;
      }
    }
    @media (max-width: 576px) {
      .comp-hero-sale-grid {
        padding: 0 16px 16px 16px;
      }
      .comp-hero-sale-grid .sub-grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
  
  <div class="main-banner">
    <div class="pause-btn">
      <svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
    </div>
    <p style="font-size: 24px; font-weight: 700; margin: 0 0 8px 0;">The IKEA</p>
    <h1>Summer<br>Sale</h1>
    <h2>Up to 50% off<br>select items</h2>
    <div class="cta-text">
      Hurry! Offer valid in store and online ends 7/2
      <svg class="arrow-icon" viewBox="0 0 24 24"><path d="M5 13h11.17l-4.88 4.88c-.39.39-.39 1.03 0 1.42.39.39 1.02.39 1.41 0l6.59-6.59c.39-.39.39-1.02 0-1.41l-6.58-6.6a.996.996 0 1 0-1.41 1.41l4.88 4.88H5c-.55 0-1 .45-1 1s.45 1 1 1z"/></svg>
    </div>
  </div>
  
  <div class="sub-grid">
    <a href="#" class="grid-item">
      <img src="https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=600" alt="Dresser">
      <div class="grid-item-content">
        <h3>Tidy up while prices are down</h3>
        <svg class="arrow-icon" viewBox="0 0 24 24"><path d="M5 13h11.17l-4.88 4.88c-.39.39-.39 1.03 0 1.42.39.39 1.02.39 1.41 0l6.59-6.59c.39-.39.39-1.02 0-1.41l-6.58-6.6a.996.996 0 1 0-1.41 1.41l4.88 4.88H5c-.55 0-1 .45-1 1s.45 1 1 1z"/></svg>
      </div>
    </a>
    <a href="#" class="grid-item">
      <img src="https://images.unsplash.com/photo-1599696848652-f0ff23bc911f?auto=format&fit=crop&q=80&w=600" alt="Outdoor furniture">
      <div class="grid-item-content">
        <h3>Last chance! Outdoor furniture deals end 7/2</h3>
        <svg class="arrow-icon" viewBox="0 0 24 24"><path d="M5 13h11.17l-4.88 4.88c-.39.39-.39 1.03 0 1.42.39.39 1.02.39 1.41 0l6.59-6.59c.39-.39.39-1.02 0-1.41l-6.58-6.6a.996.996 0 1 0-1.41 1.41l4.88 4.88H5c-.55 0-1 .45-1 1s.45 1 1 1z"/></svg>
      </div>
    </a>
    <a href="#" class="grid-item">
      <img src="https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=600" alt="Kids tent">
      <div class="grid-item-content">
        <h3>Big deals for your little ones</h3>
        <svg class="arrow-icon" viewBox="0 0 24 24"><path d="M5 13h11.17l-4.88 4.88c-.39.39-.39 1.03 0 1.42.39.39 1.02.39 1.41 0l6.59-6.59c.39-.39.39-1.02 0-1.41l-6.58-6.6a.996.996 0 1 0-1.41 1.41l4.88 4.88H5c-.55 0-1 .45-1 1s.45 1 1 1z"/></svg>
      </div>
    </a>
    <a href="#" class="grid-item">
      <img src="https://images.unsplash.com/photo-1563805042-7684c8a9e9cb?auto=format&fit=crop&q=80&w=600" alt="Dessert">
      <div class="grid-item-content">
        <h3>40% off dessert with fish ball entrée now thru 7/2</h3>
        <svg class="arrow-icon" viewBox="0 0 24 24"><path d="M5 13h11.17l-4.88 4.88c-.39.39-.39 1.03 0 1.42.39.39 1.02.39 1.41 0l6.59-6.59c.39-.39.39-1.02 0-1.41l-6.58-6.6a.996.996 0 1 0-1.41 1.41l4.88 4.88H5c-.55 0-1 .45-1 1s.45 1 1 1z"/></svg>
      </div>
    </a>
  </div>
  <div class="disclaimer">
    See full Terms and Conditions. Discount applied at checkout. While supplies last.
  </div>
</div>
```

### Promo Banner Solid
- **Category:** Promo Banner
- **Position:** mid page
- **Conversion Function:** direct-response
- **Tags:** solid-color, full-width
- **Reusability:** high

```html
<div class="comp-promo-banner-solid">
  <style>
    .comp-promo-banner-solid {
      --brand-red: #cc0008;
      --text-light: #ffffff;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 0 24px 48px 24px;
      max-width: 1600px;
      margin: 0 auto;
    }
    .comp-promo-banner-solid .banner-content {
      background-color: var(--brand-red);
      color: var(--text-light);
      padding: 48px;
      position: relative;
    }
    .comp-promo-banner-solid h2 {
      font-size: 40px;
      font-weight: 700;
      margin: 0 0 16px 0;
      line-height: 1.2;
    }
    .comp-promo-banner-solid p {
      font-size: 18px;
      margin: 0 0 32px 0;
      max-width: 600px;
      line-height: 1.5;
    }
    .comp-promo-banner-solid .icon-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border: 2px solid var(--text-light);
      border-radius: 50%;
      color: var(--text-light);
      text-decoration: none;
      transition: background-color 0.2s;
    }
    .comp-promo-banner-solid .icon-btn:hover {
      background-color: rgba(255,255,255,0.1);
    }
    .comp-promo-banner-solid .icon-btn svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
    @media (max-width: 768px) {
      .comp-promo-banner-solid {
        padding: 0 16px 32px 16px;
      }
      .comp-promo-banner-solid .banner-content {
        padding: 32px 24px;
      }
      .comp-promo-banner-solid h2 {
        font-size: 32px;
      }
    }
  </style>
  
  <div class="banner-content">
    <h2>Save 10% more<br>in-store only</h2>
    <p>IKEA Family and Business Network members save an additional 10% on Summer Sale items now thru 7/2/26.</p>
    <a href="#" class="icon-btn" aria-label="Learn more">
      <svg viewBox="0 0 24 24"><path d="M5 13h11.17l-4.88 4.88c-.39.39-.39 1.03 0 1.42.39.39 1.02.39 1.41 0l6.59-6.59c.39-.39.39-1.02 0-1.41l-6.58-6.6a.996.996 0 1 0-1.41 1.41l4.88 4.88H5c-.55 0-1 .45-1 1s.45 1 1 1z"/></svg>
    </a>
  </div>
</div>
```

### Local Store Status
- **Category:** Informational
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** local-store, empty-state
- **Reusability:** medium

```html
<div class="comp-local-store-status">
  <style>
    .comp-local-store-status {
      --bg-muted: #f5f5f5;
      --text-main: #111111;
      --text-muted: #484848;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 0 24px 48px 24px;
      max-width: 1600px;
      margin: 0 auto;
    }
    .comp-local-store-status .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }
    .comp-local-store-status h2 {
      font-size: 24px;
      font-weight: 700;
      margin: 0;
      color: var(--text-main);
    }
    .comp-local-store-status h2 u {
      text-decoration-thickness: 2px;
      text-underline-offset: 4px;
    }
    .comp-local-store-status .btn-outline {
      border: 1px solid var(--text-main);
      border-radius: 64px;
      padding: 8px 16px;
      font-size: 12px;
      font-weight: 700;
      color: var(--text-main);
      text-decoration: none;
      display: inline-block;
    }
    .comp-local-store-status .btn-outline:hover {
      background-color: var(--bg-muted);
    }
    .comp-local-store-status .filters {
      display: flex;
      gap: 12px;
      margin-bottom: 24px;
    }
    .comp-local-store-status .filter-btn {
      border: 1px solid var(--text-main);
      border-radius: 64px;
      padding: 8px 16px;
      font-size: 14px;
      font-weight: 700;
      background: transparent;
      cursor: pointer;
    }
    .comp-local-store-status .filter-btn.active {
      background: var(--text-main);
      color: white;
    }
    .comp-local-store-status .status-box {
      background-color: var(--bg-muted);
      padding: 64px 24px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .comp-local-store-status .status-icon {
      width: 120px;
      height: 120px;
      margin-bottom: 24px;
    }
    .comp-local-store-status h3 {
      font-size: 18px;
      font-weight: 700;
      margin: 0 0 8px 0;
      color: var(--text-main);
    }
    .comp-local-store-status p {
      font-size: 14px;
      color: var(--text-muted);
      margin: 0;
      max-width: 400px;
    }
    .comp-local-store-status p a {
      color: var(--text-muted);
      text-decoration: underline;
    }
    @media (max-width: 768px) {
      .comp-local-store-status {
        padding: 0 16px 32px 16px;
      }
      .comp-local-store-status .header {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
      }
    }
  </style>
  
  <div class="header">
    <h2>See what's happening now at <u>IKEA University Park, TX</u></h2>
    <a href="#" class="btn-outline">See all local events</a>
  </div>
  
  <div class="filters">
    <button class="filter-btn active">Store Events</button>
    <button class="filter-btn">As-Is Online</button>
  </div>
  
  <div class="status-box">
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='40' fill='%234caf50'/%3E%3Ccircle cx='35' cy='45' r='8' fill='%23000'/%3E%3Ccircle cx='65' cy='45' r='8' fill='%23000'/%3E%3Cpath d='M40 70 Q50 80 60 70' stroke='%23000' stroke-width='4' fill='none' stroke-linecap='round'/%3E%3C/svg%3E" alt="Alien mascot" class="status-icon">
    <h3>Nothing to see here</h3>
    <p>This store has no upcoming events. Come back later or select <a href="#">another store</a></p>
  </div>
</div>
```

### Feature Split (Soccer)
- **Category:** Feature Banner
- **Position:** mid page
- **Conversion Function:** direct-response
- **Tags:** split-layout, image-text
- **Reusability:** high

```html
<div class="comp-feature-split">
  <style>
    .comp-feature-split {
      --bg-muted: #f5f5f5;
      --text-main: #111111;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 0 24px 48px 24px;
      max-width: 1600px;
      margin: 0 auto;
    }
    .comp-feature-split h2.section-title {
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 24px 0;
      color: var(--text-main);
    }
    .comp-feature-split .split-container {
      display: flex;
      background-color: var(--bg-muted);
      min-height: 400px;
    }
    .comp-feature-split .image-col {
      flex: 1;
      position: relative;
    }
    .comp-feature-split .image-col img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-feature-split .text-col {
      flex: 1;
      padding: 64px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: flex-start;
    }
    .comp-feature-split h3 {
      font-size: 40px;
      font-weight: 700;
      margin: 0 0 16px 0;
      line-height: 1.2;
      color: var(--text-main);
    }
    .comp-feature-split p {
      font-size: 16px;
      margin: 0 0 32px 0;
      line-height: 1.5;
      color: var(--text-main);
      max-width: 400px;
    }
    .comp-feature-split .icon-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border: 1px solid var(--text-main);
      border-radius: 50%;
      color: var(--text-main);
      text-decoration: none;
      transition: background-color 0.2s;
    }
    .comp-feature-split .icon-btn:hover {
      background-color: rgba(0,0,0,0.05);
    }
    .comp-feature-split .icon-btn svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
    @media (max-width: 992px) {
      .comp-feature-split .split-container {
        flex-direction: column;
      }
      .comp-feature-split .image-col {
        min-height: 300px;
      }
      .comp-feature-split .text-col {
        padding: 32px 24px;
      }
      .comp-feature-split h3 {
        font-size: 32px;
      }
    }
  </style>
  
  <h2 class="section-title">Save big before kickoff!</h2>
  <div class="split-container">
    <div class="image-col">
      <img src="https://images.unsplash.com/photo-1558365849-6ebd8b0454b2?auto=format&fit=crop&q=80&w=800" alt="Living room with soccer ball">
    </div>
    <div class="text-col">
      <h3>Soccer watch party goal? Refresh for the win!</h3>
      <p>Get your living room ready quick and under budget before the soccer tournament.</p>
      <a href="#" class="icon-btn" aria-label="Shop now">
        <svg viewBox="0 0 24 24"><path d="M5 13h11.17l-4.88 4.88c-.39.39-.39 1.03 0 1.42.39.39 1.02.39 1.41 0l6.59-6.59c.39-.39.39-1.02 0-1.41l-6.58-6.6a.996.996 0 1 0-1.41 1.41l4.88 4.88H5c-.55 0-1 .45-1 1s.45 1 1 1z"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Collection Hero (PS 2026)
- **Category:** Hero
- **Position:** mid page
- **Conversion Function:** direct-response
- **Tags:** full-width, dark-theme
- **Reusability:** medium

```html
<div class="comp-collection-hero">
  <style>
    .comp-collection-hero {
      --bg-dark: #484848;
      --text-light: #ffffff;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 64px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      overflow: hidden;
      margin-bottom: 48px;
    }
    .comp-collection-hero .content {
      max-width: 500px;
      position: relative;
      z-index: 2;
    }
    .comp-collection-hero h2 {
      font-size: 40px;
      font-weight: 700;
      margin: 0 0 16px 0;
    }
    .comp-collection-hero p {
      font-size: 16px;
      margin: 0 0 32px 0;
      line-height: 1.5;
    }
    .comp-collection-hero .btn-solid {
      background-color: var(--text-light);
      color: #111111;
      padding: 12px 24px;
      border-radius: 64px;
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      display: inline-block;
      transition: background-color 0.2s;
    }
    .comp-collection-hero .btn-solid:hover {
      background-color: #dfdfdf;
    }
    .comp-collection-hero .center-image {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      height: 120%;
      z-index: 1;
      opacity: 0.8;
    }
    .comp-collection-hero .icon-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      background-color: var(--text-light);
      color: #111111;
      border-radius: 50%;
      text-decoration: none;
      position: relative;
      z-index: 2;
    }
    .comp-collection-hero .icon-btn svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
    @media (max-width: 992px) {
      .comp-collection-hero {
        flex-direction: column;
        align-items: flex-start;
        padding: 48px 24px;
      }
      .comp-collection-hero .center-image {
        position: relative;
        top: auto;
        left: auto;
        transform: none;
        height: 20

---

## Page: Other-Default-0.Png

### Icon Arrow Right
- **Category:** Navigation Icon
- **Position:** N/A
- **Conversion Function:** navigation
- **Tags:** icon, arrow, right, svg, ui-element
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-icon-arrow-right">
  <style>
    .comp-icon-arrow-right {
      /* Colors — Neutrals */
      --icon-color: #111111; 
      
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      color: var(--icon-color);
    }
    
    .comp-icon-arrow-right svg {
      width: 100%;
      height: 100%;
      display: block;
    }
  </style>
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M4 12H20M20 12L13 5M20 12L13 19" stroke="currentColor" stroke-width="2.5" stroke-linecap="square" stroke-linejoin="miter"/>
  </svg>
</div>
```

**Design Tokens Used:**
- Colors: `--icon-color: #111111`
- Spacing: `width: 24px`, `height: 24px`
- Typography: N/A

---

## Page: Other-Default-1.Png

### Icon Arrow Right
- **Category:** Icon
- **Position:** anywhere
- **Conversion Function:** navigation
- **Tags:** icon, arrow, right, svg, ui-element
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-icon-arrow-right">
  <style>
    .comp-icon-arrow-right {
      /* Design Tokens */
      --color-icon: #111111; /* --color-neutral-100 */
      
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--color-icon);
    }
    
    .comp-icon-arrow-right svg {
      width: 24px;
      height: 24px;
      display: block;
    }
  </style>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square" stroke-linejoin="miter" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M4 12h16M13 5l7 7-7 7" />
  </svg>
</div>
```

**Design Tokens Used:**
- Colors: `--color-icon: #111111` (mapped from `--color-neutral-100`)
- Spacing: `width: 24px`, `height: 24px` (standard icon sizing)

---

## Page: Other-Default-2.Png

<!-- RECONSTRUCTION FAILED: HTTP 429: {
  "error": {
    "code": 429,
    "message": "You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://ai.google.dev/gemini-api/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. \n* Quota exceeded for metric: generativelanguage.googleapis.com/generate_requests_per_model_per_day, limit: 250, model: gemini-3.1-pro\nPlease retry in 10h45m37.443593703s.",
    "status": "RESOURCE_EXHAUSTED",
 -->

---

## Page: Portfolio

### Header Navigation
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** sticky-bar, top-nav, search-bar, user-menu
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --bg-top: #111111;
      --text-top: #ffffff;
      --bg-main: #ffffff;
      --text-main: #111111;
      --bg-search: #f5f5f5;
      --border-color: #dfdfdf;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      width: 100%;
    }
    
    .comp-header-nav .top-bar {
      background-color: var(--bg-top);
      color: var(--text-top);
      font-size: 12px;
      font-weight: 700;
      padding: 8px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .comp-header-nav .top-bar-left,
    .comp-header-nav .top-bar-right {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    .comp-header-nav .top-bar-item {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }

    .comp-header-nav .top-bar-item svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    .comp-header-nav .main-bar {
      background-color: var(--bg-main);
      padding: 16px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--border-color);
    }

    .comp-header-nav .logo {
      width: 90px;
      height: 36px;
      background-color: #0058a3; /* Brand blue */
      color: #ffdb00; /* Brand yellow */
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 900;
      font-size: 24px;
      letter-spacing: -1px;
      border-radius: 2px;
    }

    .comp-header-nav .nav-links {
      display: flex;
      gap: 24px;
      margin-left: 32px;
    }

    .comp-header-nav .nav-link {
      color: var(--text-main);
      text-decoration: none;
      font-size: 14px;
      font-weight: 700;
    }

    .comp-header-nav .nav-link:hover {
      text-decoration: underline;
    }

    .comp-header-nav .search-container {
      flex: 1;
      max-width: 500px;
      margin: 0 32px;
      position: relative;
    }

    .comp-header-nav .search-input {
      width: 100%;
      background-color: var(--bg-search);
      border: none;
      border-radius: 50px;
      padding: 12px 24px 12px 48px;
      font-size: 14px;
      outline: none;
    }

    .comp-header-nav .search-icon {
      position: absolute;
      left: 16px;
      top: 50%;
      transform: translateY(-50%);
      width: 20px;
      height: 20px;
      fill: #484848;
    }

    .comp-header-nav .camera-icon {
      position: absolute;
      right: 16px;
      top: 50%;
      transform: translateY(-50%);
      width: 20px;
      height: 20px;
      fill: #484848;
      cursor: pointer;
    }

    .comp-header-nav .user-actions {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    .comp-header-nav .action-item {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-main);
      text-decoration: none;
      font-size: 14px;
      font-weight: 700;
    }

    .comp-header-nav .action-icon {
      width: 24px;
      height: 24px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
    }

    .comp-header-nav .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
    }

    @media (max-width: 1024px) {
      .comp-header-nav .nav-links,
      .comp-header-nav .search-container,
      .comp-header-nav .action-item span {
        display: none;
      }
      .comp-header-nav .mobile-menu-btn {
        display: block;
      }
      .comp-header-nav .main-bar {
        padding: 16px;
      }
    }
  </style>

  <div class="top-bar">
    <div class="top-bar-left">
      <div class="top-bar-item">
        <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
        US | English
      </div>
    </div>
    <div class="top-bar-right">
      <div class="top-bar-item">
        <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H4v-4h11v4zm0-5H4V9h11v4zm5 5h-4V9h4v9z"/></svg>
        75201
      </div>
      <div class="top-bar-item">
        <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
        University Park, TX
      </div>
    </div>
  </div>

  <div class="main-bar">
    <button class="mobile-menu-btn">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111"><path d="M3 12h18M3 6h18M3 18h18" stroke-width="2" stroke-linecap="round"/></svg>
    </button>
    
    <div class="logo">[Logo]</div>
    
    <div class="nav-links">
      <a href="#" class="nav-link">Products</a>
      <a href="#" class="nav-link">Rooms</a>
      <a href="#" class="nav-link">Deals</a>
      <a href="#" class="nav-link">Design & ideas</a>
      <a href="#" class="nav-link">Services</a>
    </div>

    <div class="search-container">
      <svg class="search-icon" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      <input type="text" class="search-input" placeholder="What are you looking for?">
      <svg class="camera-icon" viewBox="0 0 24 24"><path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/><circle cx="12" cy="12" r="3"/></svg>
    </div>

    <div class="user-actions">
      <a href="#" class="action-item">
        <svg class="action-icon" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        <span>Hej! Log in or sign up</span>
      </a>
      <a href="#" class="action-item">
        <svg class="action-icon" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
      </a>
      <a href="#" class="action-item">
        <svg class="action-icon" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
      </a>
    </div>
  </div>
</div>
```

### Page Header & Promo
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** education, direct-response
- **Tags:** breadcrumbs, promo-banner, page-title
- **Reusability:** medium

```html
<div class="comp-page-header">
  <style>
    .comp-page-header {
      --text-main: #111111;
      --text-muted: #484848;
      --border-color: #dfdfdf;
      --link-color: #484848;
      --accent-blue: #0058a3;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 24px 5%;
      max-width: 1400px;
      margin: 0 auto;
    }

    .comp-page-header .breadcrumbs {
      display: flex;
      gap: 8px;
      font-size: 12px;
      color: var(--text-muted);
      margin-bottom: 32px;
    }

    .comp-page-header .breadcrumbs a {
      color: var(--link-color);
      text-decoration: none;
    }

    .comp-page-header .breadcrumbs a:hover {
      text-decoration: underline;
    }

    .comp-page-header .promo-box {
      border: 1px solid var(--border-color);
      padding: 24px;
      display: flex;
      gap: 16px;
      align-items: flex-start;
      margin-bottom: 48px;
    }

    .comp-page-header .promo-icon {
      width: 24px;
      height: 24px;
      fill: var(--accent-blue);
      flex-shrink: 0;
    }

    .comp-page-header .promo-content {
      font-size: 14px;
      line-height: 1.5;
      color: var(--text-main);
    }

    .comp-page-header .promo-content a {
      color: var(--text-main);
      text-decoration: underline;
      font-weight: 700;
    }

    .comp-page-header .promo-subtext {
      display: block;
      margin-top: 4px;
      color: var(--text-muted);
      font-size: 12px;
    }

    .comp-page-header h1 {
      font-size: 40px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 16px 0;
      letter-spacing: -1px;
    }

    .comp-page-header .intro-text {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-muted);
      max-width: 800px;
      margin: 0;
    }

    .comp-page-header .intro-text strong {
      color: var(--text-main);
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      .comp-page-header h1 {
        font-size: 28px;
      }
      .comp-page-header .promo-box {
        padding: 16px;
      }
    }
  </style>

  <div class="breadcrumbs">
    <a href="#">Rooms</a> > <a href="#">Kitchen</a> > <span>Gallery</span>
  </div>

  <div class="promo-box">
    <svg class="promo-icon" viewBox="0 0 24 24"><path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z"/></svg>
    <div class="promo-content">
      <a href="#">Save up to 50% at the [Company Name] Summer Sale</a><br>
      Shop online and in-store thru 7/2/26
      <span class="promo-subtext"><a href="#" style="font-weight:400;">See full Terms and Conditions.</a></span>
    </div>
  </div>

  <h1>Kitchen inspiration</h1>
  <p class="intro-text">
    Design your dream kitchen with styles that last—<strong>25-year limited warranty included</strong>. Whether you have a taste for the traditional, love a minimalistic modern style or land somewhere in between, you'll be sure to find something that suits you.
  </p>
</div>
```

### Quick Links Grid
- **Category:** Gallery
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** image-grid, pill-buttons
- **Reusability:** high

```html
<div class="comp-quick-links">
  <style>
    .comp-quick-links {
      --bg-pill: #ffffff;
      --text-pill: #111111;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 0 5% 48px;
      max-width: 1400px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
    }

    .comp-quick-links .card {
      position: relative;
      aspect-ratio: 3/4;
      overflow: hidden;
      cursor: pointer;
    }

    .comp-quick-links .card img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .comp-quick-links .card:hover img {
      transform: scale(1.05);
    }

    .comp-quick-links .pill {
      position: absolute;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      background-color: var(--bg-pill);
      color: var(--text-pill);
      padding: 10px 20px;
      border-radius: 50px;
      font-size: 12px;
      font-weight: 700;
      text-align: center;
      white-space: nowrap;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      transition: background-color 0.2s;
    }

    .comp-quick-links .card:hover .pill {
      background-color: #f5f5f5;
    }

    @media (max-width: 1024px) {
      .comp-quick-links {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 600px) {
      .comp-quick-links {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="card">
    <img src="https://images.unsplash.com/photo-1556910103-1c02745a872f?auto=format&fit=crop&w=600&q=80" alt="Explore kitchen styles">
    <div class="pill">Explore kitchen<br>styles</div>
  </div>
  <div class="card">
    <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80" alt="Explore kitchens by color">
    <div class="pill">Explore kitchens<br>by color</div>
  </div>
  <div class="card">
    <img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80" alt="Explore all kitchen inspiration">
    <div class="pill">Explore all<br>kitchen<br>inspiration</div>
  </div>
  <div class="card">
    <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80" alt="Book a kitchen planning appointment">
    <div class="pill">Book a kitchen<br>planning<br>appointment</div>
  </div>
</div>
```

### Explore by Style
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** image-cards, section-title
- **Reusability:** high

```html
<div class="comp-explore-style">
  <style>
    .comp-explore-style {
      --text-main: #111111;
      --bg-card: #f5f5f5;
      --btn-bg: #111111;
      --btn-color: #ffffff;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 48px 5%;
      max-width: 1400px;
      margin: 0 auto;
    }

    .comp-explore-style h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 32px 0;
    }

    .comp-explore-style .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }

    .comp-explore-style .card {
      background-color: var(--bg-card);
      display: flex;
      flex-direction: column;
      cursor: pointer;
    }

    .comp-explore-style .card img {
      width: 100%;
      aspect-ratio: 4/3;
      object-fit: cover;
    }

    .comp-explore-style .card-content {
      padding: 32px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-grow: 1;
    }

    .comp-explore-style .card h3 {
      font-size: 18px;
      font-weight: 700;
      margin: 0;
      color: var(--text-main);
    }

    .comp-explore-style .arrow-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: var(--btn-bg);
      color: var(--btn-color);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: transform 0.2s;
    }

    .comp-explore-style .card:hover .arrow-btn {
      transform: scale(1.05);
    }

    .comp-explore-style .arrow-btn svg {
      width: 20px;
      height: 20px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    @media (max-width: 1024px) {
      .comp-explore-style .grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 600px) {
      .comp-explore-style .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <h2>Explore by style</h2>
  <div class="grid">
    <div class="card">
      <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80" alt="Shaker kitchens">
      <div class="card-content">
        <h3>Shaker kitchens</h3>
        <div class="arrow-btn">
          <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </div>
    </div>
    <div class="card">
      <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" alt="Modern kitchens">
      <div class="card-content">
        <h3>Modern kitchens</h3>
        <div class="arrow-btn">
          <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </div>
    </div>
    <div class="card">
      <img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80" alt="Traditional kitchens">
      <div class="card-content">
        <h3>Traditional kitchens</h3>
        <div class="arrow-btn">
          <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Explore by Color
- **Category:** Gallery
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** color-swatches, horizontal-scroll
- **Reusability:** medium

```html
<div class="comp-explore-color">
  <style>
    .comp-explore-color {
      --text-main: #111111;
      --bg-pill: #ffffff;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 48px 5%;
      max-width: 1400px;
      margin: 0 auto;
    }

    .comp-explore-color h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 32px 0;
    }

    .comp-explore-color .swatch-container {
      display: flex;
      gap: 16px;
      overflow-x: auto;
      padding-bottom: 16px; /* for scrollbar */
      scrollbar-width: none; /* Firefox */
    }
    .comp-explore-color .swatch-container::-webkit-scrollbar {
      display: none; /* Chrome/Safari */
    }

    .comp-explore-color .swatch {
      flex: 1;
      min-width: 150px;
      aspect-ratio: 3/4;
      position: relative;
      cursor: pointer;
    }

    .comp-explore-color .swatch-bg {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .comp-explore-color .pill {
      position: absolute;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      background-color: var(--bg-pill);
      color: var(--text-main);
      padding: 8px 24px;
      border-radius: 50px;
      font-size: 12px;
      font-weight: 700;
      white-space: nowrap;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
  </style>

  <h2>Explore our kitchens by color</h2>
  <div class="swatch-container">
    <div class="swatch">
      <div class="swatch-bg" style="background-color: #f5f5f5;"></div>
      <div class="pill">White</div>
    </div>
    <div class="swatch">
      <img class="swatch-bg" src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80" alt="Wood texture">
      <div class="pill">Wood & brown</div>
    </div>
    <div class="swatch">
      <div class="swatch-bg" style="background-color: #7a8b7a;"></div>
      <div class="pill">Green</div>
    </div>
    <div class="swatch">
      <div class="swatch-bg" style="background-color: #3b4a5a;"></div>
      <div class="pill">Blue</div>
    </div>
    <div class="swatch">
      <div class="swatch-bg" style="background-color: #e8e3d9;"></div>
      <div class="pill">Cream & beige</div>
    </div>
  </div>
</div>
```

### Explore All Kitchen Inspiration
- **Category:** Gallery
- **Position:** mid page
- **Conversion Function:** inspiration, navigation
- **Tags:** masonry-grid, image-cards
- **Reusability:** high

```html
<div class="comp-explore-all">
  <style>
    .comp-explore-all {
      --text-main: #111111;
      --text-muted: #484848;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
      padding: 48px 5%;
      max-width: 1400px;
      margin: 0 auto;
    }

    .comp-explore-all h2 {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 32px 0;
    }

    .comp-explore-all .grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 40px 24px;
    }

    .comp-explore-all .card {
      display: flex;
      flex-direction: column;
      cursor: pointer;
    }

    .comp-explore-all .card img {
      width: 100%;
      aspect-ratio: 16/10;
      object-fit: cover;
      margin-bottom: 16px;
    }

    .comp-explore-all .card h3 {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-main);
      margin: 0 0 8px 0;
      line-height: 1.4;
    }

    .comp-explore-all .card p {
      font-size: 14px;
      color: var(--text-muted);
      margin: 0 0 16px 0;
      line-height: 1.5;
    }

    .comp-explore-all .arrow-link {
      display: flex;
      align-items: center;
      color: var(--text-main);
      margin-top: auto;
    }

    .comp-explore-all .arrow-link svg {
      width: 20px;
      height: 20px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      transition: transform 0.2s;
    }

    .comp-explore-all .card:hover .arrow-link svg {
      transform: translateX(4px);
    }

    @media (max-width: 768px) {
      .comp-explore-all .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <h2>Explore all kitchen inspiration</h2>
  <div class="grid">
    <!-- Row 1 -->
    <div class="card">
      <img src="https://images.unsplash.com/photo-1556910103-1c02745a872f?auto=format&fit=crop&w=800&q=80" alt="Green kitchen">
      <h3>ASPUDDEN: A small family kitchen where a highchair meets high style</h3>
      <div class="arrow-link"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
    </div>
    <div class="card">
      <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80" alt="White kitchen">
      <h3>ASPUDDEN: Kitchen organization ideas that take calm to a new level</h3>
      <div class="arrow-link"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
    </div>
    
    <!-- Row 2 -->
    <div class="card">
      <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" alt="Large kitchen">
      <h3>BODBYN: Large kitchen layout ideas for many hands and big appetites</h3>
      <div class="arrow-link"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
    </div>
    <div class="card">
      <img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80" alt="Affordable kitchen">
      <h3>KNOXHULT: A truly affordable kitchen – perfect for one, with room for more</h3>
      <div class="arrow-link"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
    </div>

    <!-- Row 3 -->
    <div class="card">
      <img src="https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=800&q=80" alt="Blue kitchen">
      <h3>LERHYTTAN: A custom kitchen design in blue, made for family time</h3>
      <div class="arrow-link"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
    </div>
    <div class="card">
      <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80" alt="Organized family kitchen">
      <h3>SINARP: An organized family kitchen, full of color and cheer</h3>
      <div class="arrow-link"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
    </div>

    <!-- Row 4 -->
    <div class="card">
      <img src="https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80" alt="Traditional kitchen">
      <h3>AXSTAD: A family kitchen in traditional style with mud room & pantry</h3>
      <div class="arrow-link"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
    </div>
    <div class="card">
      <img src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80" alt="Modern style kitchen">
      <h3>VEDDINGE: This modern style kitchen with an island creates a safe hub for family activities</h3>
      <div class="arrow-link"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
    </div>
  </div>
</div>
```

### Feedback & Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, trust-building
- **Tags:** newsletter-signup, site-links, social-icons, legal
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-footer: #f5f5f5;
      --text-main: #111111;
      --text-muted: #484848;
      --btn-bg: #111111;
      --btn-text: #ffffff;
      --border-color: #dfdfdf;
      font-family: 'Noto IKEA', system-ui, -apple-system, sans-serif;
    }

    .comp-footer .feedback-section {
      text-align: center;
      padding: 64px 24px;
      background-color: #ffffff;
    }

    .comp-footer .feedback-text {
      font-size: 14px;
      color: var(--text-main);
      margin-bottom: 16px;
    }

    .comp-footer .feedback-btn {
      background-color: var(--btn-bg);
      color: var(--btn-text);
      border: none;
      border-radius: 50px;
      padding: 12px 32px;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
    }

    .comp-footer .main-footer {
      background-color: var(--bg-footer);
      padding: 64px 5% 32px;
    }

    .comp-footer .footer-grid {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 64px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .comp-footer .join-section h3 {
      font-size: 16px;
      font-weight: 700;
      margin: 0 0 16px 0;
    }

    .comp-footer .join-section p {
      font-size: 14px;
      color: var(--text-muted);
      margin: 0 0 16px 0;
      line-height: 1.5;
    }

    .comp-footer .join-btn {
      background-color: var(--btn-bg);
      color: var(--btn-text);
      border: none;
      border-radius: 50px;
      padding: 10px 24px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      margin-bottom: 32px;
      display: inline-block;
    }

    .comp-footer .links-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
    }

    .comp-footer .link-column h4 {
      font-size: 16px;
      font-weight: 700;
      margin: 0 0 24px 0;
    }

    .comp-footer .link-column ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .comp-footer .link-column li {
      margin-bottom: 16px;
    }

    .comp-footer .link-column a {
      color: var(--text-muted);
      text-decoration: none;
      font-size: 14px;
    }

    .comp-footer .link-column a:hover {
      text-decoration: underline;
    }

    .comp-footer .footer-bottom {
      max-width: 1400px;
      margin: 64px auto 0;
      padding-top: 32px;
      border-top: 1px solid var(--border-color);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 24px;
    }

    .comp-footer .social-icons {
      display: flex;
      gap: 16px;
    }

    .comp-footer .social-icon {
      width: 32px;
      height: 32px;
      border: 1px solid var(--border-color);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-main);
    }

    .comp-footer .social-icon svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    .comp-footer .payment-icons {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .comp-footer .payment-icon {
      height: 24px;
      border: 1px solid var(--border-color);
      border-radius: 4px;
      padding: 2px 6px;
      background: white;
    }

    .comp-footer .legal-bottom {
      width: 100%;
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: var(--text-muted);
      margin-top: 24px;
    }

    .comp-footer .legal-links {
      display: flex;
      gap: 16px;
    }

    .comp-footer .legal-links a {
      color: var(--text-muted);
      text-decoration: none;
    }

    .comp-footer .settings-btn {
      border: 1px solid var(--text-main);
      border-radius: 50px;
      padding: 8px 16px;
      background: transparent;
      font-size: 12px;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }

    @media (max-width: 1024px) {
      .comp-footer .footer-grid {
        grid-template-columns: 1fr;
      }
      .comp-footer .links-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 600px) {
      .comp-footer .links-grid {
        grid-template-columns: 1fr;
      }
      .comp-footer .legal-bottom {
        flex-direction: column;
        gap: 16px;
      }
    }
  </style>

  <div class="feedback-section">
    <div class="feedback-text">Tell us about your experience!</div>
    <button class="feedback-btn">We'd love your feedback</button>
  </div>

  <div class="main-footer">
    <div class="footer-grid">
      <div class="join-section">
        <h3>Join [Company Name] Family</h3>
        <p>Bring your ideas to life with special discounts, inspiration, and lots of good things in store. It's all free.</p>
        <a href="#" style="color: var(--text-muted); font-size: 14px; text-decoration: underline; display: block; margin-bottom: 16px;">See more</a>
        <button class="join-btn">Join or log in</button>

        <h3 style="margin-top: 24px;">Join [Company Name] Business Network</h3>
        <p>Enjoy a number of unique benefits to create a better life at work.</p>
        <a href="#" style="color: var(--text-muted); font-size: 14px; text-decoration: underline; display: block; margin-bottom: 16px;">See more</a>
        <button class="join-btn">Join or log in</button>
      </div>

      <div class="links-grid">
        <div class="link-column">
          <h4>Help</h4>
          <ul>
            <li><a href="#">Customer service</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">My orders</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Product Recalls</a></li>
            <li><a href="#">Return Policy</a></li>
            <li><a href="#">Warranties</a></li>
            <li><a href="#">Feedback</a></li>
          </ul>
        </div>
        <div class="link-column">
          <h4>Shop & Learn</h4>
          <ul>
            <li><a href="#">Find a Location</a></li>
            <li><a href="#">[Company Name] Services</a></li>
            <li><a href="#">[Company Name] Family</a></li>
            <li><a href="#">[Company Name] for Business</a></li>
            <li><a href="#">[Company Name] Planning Tools</a></li>
            <li><a href="#">[Company Name] Brochures</a></li>
            <li><a href="#">Buying guides</a></li>
            <li><a href="#">Payment options</a></li>
            <li><a href="#">Gift Cards</a></li>
          </ul>
        </div>
        <div class="link-column">
          <h4>About [Company Name]</h4>
          <ul>
            <li><a href="#">This is [Company Name]</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Newsroom</a></li>
            <li><a href="#">Life at Home</a></li>
            <li><a href="#">[Company Name] Foundation</a></li>
            <li><a href="#">Safety at Home</a></li>
          </ul>
        </div>
        <div class="link-column">
          <h4>Legal</h4>
          <ul>
            <li><a href="#">Privacy & Security</a></li>
            <li><a href="#">Privacy policy</a></li>
            <li><a href="#">Terms and conditions</a></li>
            <li><a href="#">[Company Name] Children's Product Registration</a></li>
            <li><a href="#">Accessibility</a></li>
          </ul>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="social-icons">
        <a href="#" class="social-icon"><svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3 11h-2v6H9v-6H7v-2h2V9.5C9 7.57 10.57 6 12.5 6H15v2h-2.5c-.28 0-.5.22-.5.5V11h3l-1 2z"/></svg></a>
        <a href="#" class="social-icon"><svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg></a>
        <a href="#" class="social-icon"><svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.5 14c-.28 0-.5-.22-.5-.5v-3.5c0-1.1-.9-2-2-2s-2 .9-2 2v3.5c0 .28-.22.5-.5.5s-.5-.22-.5-.5v-3.5c0-1.66 1.34-3 3-3s3 1.34 3 3v3.5c0 .28-.22.5-.5.5zM8 16c-.28 0-.5-.22-.5-.5v-5c0-.28.22-.5.5-.5s.5.22.5.5v5c0 .28-.22.5-.5.5zm0-

---

## Page: Pricing

<!-- RECONSTRUCTION FAILED: HTTP 429: {
  "error": {
    "code": 429,
    "message": "You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://ai.google.dev/gemini-api/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. \n* Quota exceeded for metric: generativelanguage.googleapis.com/generate_requests_per_model_per_day, limit: 250, model: gemini-3.1-pro\nPlease retry in 10h43m44.458918092s.",
    "status": "RESOURCE_EXHAUSTED",
 -->

---

## Page: Services

<!-- RECONSTRUCTION FAILED: HTTP 429: {
  "error": {
    "code": 429,
    "message": "You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://ai.google.dev/gemini-api/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. \n* Quota exceeded for metric: generativelanguage.googleapis.com/generate_requests_per_model_per_day, limit: 250, model: gemini-3.1-pro\nPlease retry in 10h43m44.025275874s.",
    "status": "RESOURCE_EXHAUSTED",
 -->

---

## Page: Tablet-Dark.Png

<!-- RECONSTRUCTION FAILED: HTTP 429: {
  "error": {
    "code": 429,
    "message": "You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://ai.google.dev/gemini-api/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. \n* Quota exceeded for metric: generativelanguage.googleapis.com/generate_requests_per_model_per_day, limit: 250, model: gemini-3.1-pro\nPlease retry in 10h43m43.550188342s.",
    "status": "RESOURCE_EXHAUSTED",
 -->

---

## Page: Tablet-Light.Png

<!-- RECONSTRUCTION FAILED: HTTP 429: {
  "error": {
    "code": 429,
    "message": "You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://ai.google.dev/gemini-api/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. \n* Quota exceeded for metric: generativelanguage.googleapis.com/generate_requests_per_model_per_day, limit: 250, model: gemini-3.1-pro\nPlease retry in 10h43m43.053572913s.",
    "status": "RESOURCE_EXHAUSTED",
 -->

---

## Page: Wide-Dark.Png

<!-- RECONSTRUCTION FAILED: HTTP 429: {
  "error": {
    "code": 429,
    "message": "You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://ai.google.dev/gemini-api/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. \n* Quota exceeded for metric: generativelanguage.googleapis.com/generate_requests_per_model_per_day, limit: 250, model: gemini-3.1-pro\nPlease retry in 10h43m42.461331495s.",
    "status": "RESOURCE_EXHAUSTED",
 -->

---

## Page: Wide-Light.Png

<!-- RECONSTRUCTION FAILED: HTTP 429: {
  "error": {
    "code": 429,
    "message": "You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://ai.google.dev/gemini-api/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. \n* Quota exceeded for metric: generativelanguage.googleapis.com/generate_requests_per_model_per_day, limit: 250, model: gemini-3.1-pro\nPlease retry in 10h43m41.7734009s.",
    "status": "RESOURCE_EXHAUSTED",
   -->