# Reconstructed assets for fenceworks-com (21 pages)

## Page: About

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** mobile-responsive, tap-to-call, sticky-bar
- **Reusability:** high

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary: #b10b1c;
      --text-dark: #000000;
      --text-main: #585858;
      --bg-white: #ffffff;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-white);
      padding: 15px 5%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
      position: relative;
      z-index: 100;
    }
    .comp-header__logo {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: var(--text-dark);
      font-weight: 900;
      font-size: 24px;
      letter-spacing: -0.5px;
    }
    .comp-header__logo-icon {
      width: 40px;
      height: 40px;
      background: var(--bg-white);
      border: 2px solid var(--primary);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--primary);
      font-size: 14px;
    }
    .comp-header__nav {
      display: flex;
      gap: 30px;
    }
    .comp-header__nav a {
      text-decoration: none;
      color: var(--text-main);
      font-size: 16px;
      font-weight: 400;
      transition: color 0.2s;
    }
    .comp-header__nav a:hover {
      color: var(--primary);
    }
    .comp-header__nav-item--has-dropdown {
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .comp-header__actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-header__phone {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      color: var(--text-main);
      font-size: 16px;
      font-weight: 500;
    }
    .comp-header__phone svg {
      width: 18px;
      height: 18px;
      color: var(--primary);
    }
    .comp-header__btn {
      background-color: var(--primary);
      color: var(--bg-white);
      text-decoration: none;
      padding: 12px 24px;
      border-radius: 50px;
      font-weight: 500;
      font-size: 15px;
      transition: background-color 0.2s;
    }
    .comp-header__btn:hover {
      background-color: #8a0815;
    }
    .comp-header__mobile-menu {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
    }
    .comp-header__mobile-menu svg {
      width: 28px;
      height: 28px;
      stroke: var(--text-dark);
    }
    @media (max-width: 992px) {
      .comp-header__nav, .comp-header__actions {
        display: none;
      }
      .comp-header__mobile-menu {
        display: block;
      }
    }
  </style>
  
  <a href="#" class="comp-header__logo">
    <div class="comp-header__logo-icon">TN</div>
    [COMPANY NAME]
  </a>

  <nav class="comp-header__nav">
    <a href="#">About Us</a>
    <a href="#" class="comp-header__nav-item--has-dropdown">
      Service Styles
      <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 1L5 5L9 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </a>
    <a href="#">Maintenance Services</a>
    <a href="#">Projects</a>
  </nav>

  <div class="comp-header__actions">
    <a href="tel:5551234567" class="comp-header__phone">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
      </svg>
      (555) 123-4567
    </a>
    <a href="#" class="comp-header__btn">Contact Us</a>
  </div>

  <button class="comp-header__mobile-menu" aria-label="Open Menu">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="3" y1="12" x2="21" y2="12"></line>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>
  </button>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen, education
- **Tags:** mobile-responsive, split-layout
- **Reusability:** high

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --text-dark: #000000;
      --text-main: #585858;
      --bg-white: #ffffff;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-white);
      padding: 80px 5%;
      display: flex;
      align-items: center;
      gap: 60px;
      max-width: 1400px;
      margin: 0 auto;
    }
    .comp-hero__content {
      flex: 1;
      max-width: 600px;
    }
    .comp-hero__title {
      font-size: 60px;
      font-weight: 300;
      line-height: 1.2;
      color: var(--text-dark);
      margin: 0 0 24px 0;
    }
    .comp-hero__text {
      font-size: 18px;
      line-height: 1.6;
      color: var(--text-main);
      margin: 0;
    }
    .comp-hero__image-wrapper {
      flex: 1;
      display: flex;
      justify-content: flex-end;
    }
    .comp-hero__image {
      width: 100%;
      max-width: 600px;
      height: auto;
      aspect-ratio: 4/3;
      object-fit: cover;
      border-radius: 150px 0 150px 0;
      box-shadow: 0 20px 40px rgba(0,0,0,0.1);
    }
    @media (max-width: 992px) {
      .comp-hero {
        flex-direction: column;
        padding: 60px 5%;
        text-align: center;
        gap: 40px;
      }
      .comp-hero__title {
        font-size: 40px;
      }
      .comp-hero__image-wrapper {
        justify-content: center;
      }
      .comp-hero__image {
        border-radius: 100px 0 100px 0;
      }
    }
  </style>
  
  <div class="comp-hero__content">
    <h1 class="comp-hero__title">Exceptional Service Solutions in [State]</h1>
    <p class="comp-hero__text">At [Company Name] of [Region], we pride ourselves on being the service expertise highlighted in [Region]. With a combined 20 years of experience, our team of trusted professionals delivers personalized solutions tailored to each client's unique needs and vision.</p>
  </div>
  
  <div class="comp-hero__image-wrapper">
    <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800" alt="High quality wooden privacy fence installation" class="comp-hero__image">
  </div>
</div>
```

### Trust Features Grid
- **Category:** Trust Badge Bar, Service Grid
- **Position:** mid page
- **Conversion Function:** trust-building, credibility
- **Tags:** mobile-responsive, icon-grid
- **Reusability:** high

```html
<div class="comp-features">
  <style>
    .comp-features {
      --bg-light: #f2f2f2;
      --bg-white: #ffffff;
      --text-dark: #000000;
      --text-main: #585858;
      --accent: #094d74;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-light);
      padding: 80px 5%;
    }
    .comp-features__container {
      max-width: 1400px;
      margin: 0 auto;
    }
    .comp-features__title {
      text-align: center;
      font-size: 40px;
      font-weight: 300;
      color: var(--text-dark);
      margin: 0 0 60px 0;
    }
    .comp-features__grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 30px;
    }
    .comp-features__card {
      background: var(--bg-white);
      padding: 40px 30px;
      border-radius: 8px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
      text-align: left;
    }
    .comp-features__icon {
      width: 50px;
      height: 50px;
      color: var(--accent);
      margin-bottom: 20px;
    }
    .comp-features__card-title {
      font-size: 24px;
      font-weight: 300;
      color: var(--text-dark);
      margin: 0 0 15px 0;
      line-height: 1.3;
    }
    .comp-features__card-text {
      font-size: 15px;
      line-height: 1.6;
      color: var(--text-main);
      margin: 0;
    }
    @media (max-width: 1024px) {
      .comp-features__grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 600px) {
      .comp-features__grid {
        grid-template-columns: 1fr;
      }
      .comp-features__title {
        font-size: 32px;
        margin-bottom: 40px;
      }
    }
  </style>

  <div class="comp-features__container">
    <h2 class="comp-features__title">What Makes Us the Trusted Choice</h2>
    
    <div class="comp-features__grid">
      <div class="comp-features__card">
        <svg class="comp-features__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 2v4"></path>
          <path d="M12 18v4"></path>
          <path d="M4.93 4.93l2.83 2.83"></path>
          <path d="M16.24 16.24l2.83 2.83"></path>
          <path d="M2 12h4"></path>
          <path d="M18 12h4"></path>
          <path d="M4.93 19.07l2.83-2.83"></path>
          <path d="M16.24 7.76l2.83-2.83"></path>
        </svg>
        <h3 class="comp-features__card-title">Custom-First Approach</h3>
        <p class="comp-features__card-text">We tailor every project to meet your specific needs, whether it's privacy, security, aesthetics—or all three.</p>
      </div>

      <div class="comp-features__card">
        <svg class="comp-features__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="10" r="3"></circle>
          <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7z"></path>
          <path d="M12 2v2"></path>
          <path d="M12 20v2"></path>
          <path d="M2 12h2"></path>
          <path d="M20 12h2"></path>
        </svg>
        <h3 class="comp-features__card-title">Local Expertise</h3>
        <p class="comp-features__card-text">We know [Region]—its weather, terrain, and communities—which means we build solutions that are made to last here.</p>
      </div>

      <div class="comp-features__card">
        <svg class="comp-features__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          <line x1="19" y1="8" x2="23" y2="8"></line>
          <line x1="19" y1="12" x2="23" y2="12"></line>
          <line x1="19" y1="16" x2="23" y2="16"></line>
        </svg>
        <h3 class="comp-features__card-title">Skilled Professionals</h3>
        <p class="comp-features__card-text">Our team is experienced, reliable, and passionate about what we do. Your satisfaction is our success.</p>
      </div>

      <div class="comp-features__card">
        <svg class="comp-features__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          <path d="M12 14l3 3 4-4"></path>
        </svg>
        <h3 class="comp-features__card-title">Relationship-Focused</h3>
        <p class="comp-features__card-text">We take pride in the relationships we've built with home and business owners throughout [State].</p>
      </div>
    </div>
  </div>
</div>
```

### Testimonials Section
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** mobile-responsive, review-widget
- **Reusability:** medium

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-white: #ffffff;
      --text-dark: #000000;
      --text-main: #585858;
      --border-color: #f0f0f0;
      --star-color: #fcb900;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-white);
      padding: 80px 5%;
    }
    .comp-testimonials__container {
      max-width: 1400px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 60px;
      align-items: center;
    }
    .comp-testimonials__content {
      max-width: 400px;
    }
    .comp-testimonials__title {
      font-size: 40px;
      font-weight: 300;
      line-height: 1.2;
      color: var(--text-dark);
      margin: 0 0 20px 0;
    }
    .comp-testimonials__text {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-main);
      margin: 0;
    }
    .comp-testimonials__carousel {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
    }
    .comp-testimonials__card {
      border: 1px solid var(--border-color);
      padding: 30px;
      border-radius: 4px;
      position: relative;
      background: var(--bg-white);
    }
    .comp-testimonials__quote-icon {
      position: absolute;
      top: 30px;
      right: 30px;
      width: 24px;
      height: 24px;
      color: #dddddd;
    }
    .comp-testimonials__author {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 5px 0;
    }
    .comp-testimonials__stars {
      display: flex;
      gap: 2px;
      margin-bottom: 5px;
    }
    .comp-testimonials__stars svg {
      width: 12px;
      height: 12px;
      fill: var(--star-color);
    }
    .comp-testimonials__label {
      font-size: 12px;
      color: var(--text-main);
      margin: 0 0 15px 0;
    }
    .comp-testimonials__review {
      font-size: 15px;
      line-height: 1.6;
      color: var(--text-main);
      margin: 0;
    }
    .comp-testimonials__dots {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-top: 30px;
      grid-column: 1 / -1;
    }
    .comp-testimonials__dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: #dddddd;
      cursor: pointer;
    }
    .comp-testimonials__dot.active {
      background-color: var(--text-main);
    }
    @media (max-width: 992px) {
      .comp-testimonials__container {
        grid-template-columns: 1fr;
        text-align: center;
      }
      .comp-testimonials__content {
        max-width: 100%;
        margin: 0 auto;
      }
    }
    @media (max-width: 600px) {
      .comp-testimonials__carousel {
        grid-template-columns: 1fr;
      }
      .comp-testimonials__card:nth-child(2) {
        display: none; /* Hide second card on mobile to simulate carousel */
      }
    }
  </style>

  <div class="comp-testimonials__container">
    <div class="comp-testimonials__content">
      <h2 class="comp-testimonials__title">Our Clients' Satisfaction Speaks Volumes</h2>
      <p class="comp-testimonials__text">Read their reviews to see why [Company Name] is the preferred choice for quality and service in [Region]. Since our founding, we've been the go-to choice for residential services.</p>
    </div>

    <div class="comp-testimonials__carousel">
      <div class="comp-testimonials__card">
        <svg class="comp-testimonials__quote-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
        <h4 class="comp-testimonials__author">Robert S</h4>
        <div class="comp-testimonials__stars">
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        </div>
        <p class="comp-testimonials__label">Customer</p>
        <p class="comp-testimonials__review">Clint, Derek and the crew did an excellent job for us, and communicate well to say the least. We would and will definitely ask for their services again when needed.</p>
      </div>

      <div class="comp-testimonials__card">
        <svg class="comp-testimonials__quote-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
        <h4 class="comp-testimonials__author">Todd H</h4>
        <div class="comp-testimonials__stars">
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        </div>
        <p class="comp-testimonials__label">Customer</p>
        <p class="comp-testimonials__review">[Company Name] is great at communication--from estimate to completion of work. Fair pricing and excellent work.</p>
      </div>

      <div class="comp-testimonials__dots">
        <div class="comp-testimonials__dot"></div>
        <div class="comp-testimonials__dot active"></div>
        <div class="comp-testimonials__dot"></div>
        <div class="comp-testimonials__dot"></div>
      </div>
    </div>
  </div>
</div>
```

### CTA Project Section
- **Category:** Direct-Response CTA
- **Position:** mid page
- **Conversion Function:** lead-gen
- **Tags:** mobile-responsive, split-layout
- **Reusability:** high

```html
<div class="comp-cta-project">
  <style>
    .comp-cta-project {
      --bg-white: #ffffff;
      --text-dark: #000000;
      --text-main: #585858;
      --primary: #b10b1c;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-white);
      padding: 80px 5%;
    }
    .comp-cta-project__container {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 80px;
    }
    .comp-cta-project__image-wrapper {
      flex: 1;
    }
    .comp-cta-project__image {
      width: 100%;
      height: auto;
      aspect-ratio: 1/1;
      object-fit: cover;
      border-radius: 150px 0 150px 0;
      box-shadow: 0 20px 40px rgba(0,0,0,0.1);
    }
    .comp-cta-project__content {
      flex: 1;
      max-width: 500px;
    }
    .comp-cta-project__title {
      font-size: 40px;
      font-weight: 300;
      line-height: 1.2;
      color: var(--text-dark);
      margin: 0 0 20px 0;
    }
    .comp-cta-project__text {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-main);
      margin: 0 0 30px 0;
    }
    .comp-cta-project__btn {
      display: inline-block;
      background-color: var(--primary);
      color: var(--bg-white);
      text-decoration: none;
      padding: 15px 30px;
      border-radius: 50px;
      font-weight: 500;
      font-size: 16px;
      transition: background-color 0.2s;
    }
    .comp-cta-project__btn:hover {
      background-color: #8a0815;
    }
    @media (max-width: 992px) {
      .comp-cta-project__container {
        flex-direction: column-reverse;
        text-align: center;
        gap: 40px;
      }
      .comp-cta-project__content {
        max-width: 100%;
      }
      .comp-cta-project__image {
        border-radius: 100px 0 100px 0;
        max-width: 600px;
      }
    }
  </style>

  <div class="comp-cta-project__container">
    <div class="comp-cta-project__image-wrapper">
      <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800" alt="Completed residential project with gate" class="comp-cta-project__image">
    </div>
    
    <div class="comp-cta-project__content">
      <h2 class="comp-cta-project__title">Start Your Project</h2>
      <p class="comp-cta-project__text">We offer personalized service and top-quality materials can make for your property. Begin your project with our trusted team today and discover how we can bring your vision to life.</p>
      <a href="#" class="comp-cta-project__btn">Schedule a Consultation</a>
    </div>
  </div>
</div>
```

### Service Area Hub
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** local-seo, education
- **Tags:** mobile-responsive, accordion, map-visual
- **Reusability:** medium

```html
<div class="comp-service-area">
  <style>
    .comp-service-area {
      --bg-light: #f2f2f2;
      --bg-white: #ffffff;
      --text-dark: #000000;
      --text-main: #585858;
      --accent: #094d74;
      --border-color: #585858;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-light);
      padding: 80px 5%;
    }
    .comp-service-area__container {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      align-items: flex-start;
      gap: 60px;
    }
    .comp-service-area__map {
      flex: 1;
      display: flex;
      justify-content: center;
    }
    .comp-service-area__map img {
      width: 100%;
      max-width: 600px;
      height: auto;
      filter: drop-shadow(0 10px 20px rgba(0,0,0,0.1));
    }
    .comp-service-area__content {
      flex: 1;
      max-width: 600px;
    }
    .comp-service-area__subtitle {
      font-size: 24px;
      font-weight: 300;
      color: var(--text-dark);
      margin: 0 0 10px 0;
    }
    .comp-service-area__title {
      font-size: 60px;
      font-weight: 300;
      line-height: 1.1;
      color: var(--text-dark);
      margin: 0 0 20px 0;
    }
    .comp-service-area__text {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-main);
      margin: 0 0 40px 0;
    }
    .comp-service-area__accordion {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }
    .comp-service-area__item {
      background: var(--bg-white);
      border: 2px solid var(--border-color);
      border-radius: 4px;
    }
    .comp-service-area__summary {
      padding: 15px 20px;
      font-size: 16px;
      font-weight: 600;
      color: var(--accent);
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
      list-style: none;
    }
    .comp-service-area__summary::-webkit-details-marker {
      display: none;
    }
    .comp-service-area__icon {
      width: 20px;
      height: 20px;
      stroke: var(--accent);
      transition: transform 0.3s;
    }
    .comp-service-area__item[open] .comp-service-area__icon {
      transform: rotate(45deg);
    }
    .comp-service-area__details {
      padding: 0 20px 20px;
      color: var(--text-main);
      font-size: 15px;
      line-height: 1.5;
    }
    @media (max-width: 992px) {
      .comp-service-area__container {
        flex-direction: column;
        align-items: center;
      }
      .comp-service-area__title {
        font-size: 40px;
      }
      .comp-service-area__content {
        width: 100%;
      }
    }
  </style>

  <div class="comp-service-area__container">
    <div class="comp-service-area__map">
      <!-- Placeholder for the custom map graphic -->
      <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 100%; max-width: 500px;">
        <path d="M100 100 L400 50 L450 300 L300 450 L50 350 Z" fill="#002a5c" stroke="#ffffff" stroke-width="4"/>
        <path d="M100 100 L250 250 L50 350 Z" fill="#094d74" stroke="#ffffff" stroke-width="2"/>
        <path d="M250 250 L450 300 L300 450 Z" fill="#094d74" stroke="#ffffff" stroke-width="2"/>
        <text x="120" y="200" fill="white" font-size="14" font-family="sans-serif">County A</text>
        <text x="320" y="350" fill="white" font-size="14" font-family="sans-serif">County B</text>
      </svg>
    </div>

    <div class="comp-service-area__content">
      <h3 class="comp-service-area__subtitle">Proudly Serving Areas Around</h3>
      <h2 class="comp-service-area__title">[Region]</h2>
      <p class="comp-service-area__text">We're proud to be the leading provider in the region. Based in [City], we cater to a wide range of residential clients throughout [Region].</p>

      <div class="comp-service-area__accordion">
        <details class="comp-service-area__item">
          <summary class="comp-service-area__summary">
            Southern [County Name] County
            <svg class="comp-service-area__icon" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </summary>
          <div class="comp-service-area__details">Providing top-tier services to residents in the southern district.</div>
        </details>
        
        <details class="comp-service-area__item">
          <summary class="comp-service-area__summary">
            All of [County Name] County
            <svg class="comp-service-area__icon" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </summary>
          <div class="comp-service-area__details">Comprehensive coverage across the entire county area.</div>
        </details>

        <details class="comp-service-area__item">
          <summary class="comp-service-area__summary">
            All of [County Name] County
            <svg class="comp-service-area__icon" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </summary>
          <div class="comp-service-area__details">Dedicated teams ready to serve your local neighborhood.</div>
        </details>

        <details class="comp-service-area__item">
          <summary class="comp-service-area__summary">
            Parts of [County Name] County
            <svg class="comp-service-area__icon" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </summary>
          <div class="comp-service-area__details">Contact us to verify service availability in your specific zip code.</div>
        </details>

        <details class="comp-service-area__item">
          <summary class="comp-service-area__summary">
            Northern [County Name] County
            <svg class="comp-service-area__icon" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </summary>
          <div class="comp-service-area__details">Specialized services tailored for northern communities.</div>
        </details>

        <details class="comp-service-area__item">
          <summary class="comp-service-area__summary">
            Parts of [County Name] County
            <svg class="comp-service-area__icon" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </summary>
          <div class="comp-service-area__details">Reach out to our team for a consultation in this area.</div>
        </details>
      </div>
    </div>
  </div>
</div>
```

### FAQ Accordion
- **Category:** FAQ Accordion
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** mobile-responsive, accordion
- **Reusability:** high

```html
<div class="comp-faq">
  <style>
    .comp-faq {
      --bg-white: #ffffff;
      --text-dark: #000000;
      --accent: #094d74;
      --text-light: #ffffff;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-white);
      padding: 80px 5%;
    }
    .comp-faq__container {
      max-width: 1000px;
      margin: 0 auto;
    }
    .comp-faq__title {
      text-align: center;
      font-size: 40px;
      font-weight: 300;
      color: var(--text-dark);
      margin: 0 0 50px 0;
    }
    .comp-faq__list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .comp-faq__item {
      background: var(--accent);
      border-radius: 4px;
      overflow: hidden;
    }
    .comp-faq__summary {
      padding: 20px;
      font-size: 16px;
      font-weight: 400;
      color: var(--text-light);
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
      list-style: none;
    }
    .comp-faq__summary::-webkit-details-marker {
      display: none;
    }
    .comp-faq__icon {
      width: 20px;
      height: 20px;
      stroke: var(--text-light);
      transition: transform 0.3s;
      flex-shrink: 0;
      margin-left: 15px;
    }
    .comp-faq__item[open] .comp-faq__icon {
      transform: rotate(45deg);
    }
    .comp-faq__details {
      padding: 0 20px 20px;
      color: rgba(255,255,255,0.9);
      font-size: 15px;

---

## Page: Button-Default-0.Png

### Primary CTA Button
- **Category:** Button
- **Position:** N/A (Standalone Component)
- **Conversion Function:** direct-response, lead-gen
- **Tags:** cta, primary-button, pill-shape, contact
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-primary-cta-button">
  <style>
    .comp-primary-cta-button {
      /* Design Tokens */
      --color-primary: #b10b1c;
      --color-text: #ffffff;
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      --font-size: 24px;
      --radius-full: 50px;
      
      display: inline-block;
    }

    .comp-primary-cta-button .cta-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--color-primary);
      color: var(--color-text);
      font-family: var(--font-body);
      font-size: var(--font-size);
      font-weight: 400;
      text-decoration: none;
      padding: 18px 45px;
      border-radius: var(--radius-full);
      border: none;
      cursor: pointer;
      line-height: 1.2;
      transition: opacity 0.2s ease, transform 0.1s ease;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .comp-primary-cta-button .cta-button:hover {
      opacity: 0.9;
    }
    
    .comp-primary-cta-button .cta-button:active {
      transform: scale(0.98);
    }
  </style>
  
  <a href="/contact" class="cta-button">Contact Us</a>
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary: #b10b1c`, `--color-text: #ffffff`
- Spacing: `padding: 18px 45px`
- Typography: `font-size: 24px`, `font-weight: 400`, `font-family: 'Figtree', sans-serif`
- Borders: `border-radius: 50px`

---

## Page: Button-Default-1.Png

### Primary CTA Button
- **Category:** Button
- **Position:** anywhere
- **Conversion Function:** direct-response
- **Tags:** button, cta, primary, pill-shape
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-primary-cta-button">
  <style>
    .comp-primary-cta-button {
      /* Design Tokens */
      --color-primary: #b10b1c;
      --color-text: #ffffff;
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      --radius-full: 100px; /* Ensures perfect pill shape */
      --font-size: 24px;
      
      display: inline-block;
    }
    
    .comp-primary-cta-button .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--color-primary);
      color: var(--color-text);
      font-family: var(--font-body);
      font-size: var(--font-size);
      font-weight: 400;
      padding: 18px 48px;
      border-radius: var(--radius-full);
      text-decoration: none;
      border: none;
      cursor: pointer;
      line-height: 1.2;
      transition: opacity 0.2s ease, transform 0.1s ease;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-align: center;
      box-sizing: border-box;
    }
    
    .comp-primary-cta-button .btn:hover {
      opacity: 0.9;
    }
    
    .comp-primary-cta-button .btn:active {
      transform: scale(0.98);
    }

    @media (max-width: 768px) {
      .comp-primary-cta-button .btn {
        font-size: 20px;
        padding: 16px 40px;
      }
    }
  </style>
  <a href="#contact" class="btn">Contact Us</a>
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary: #b10b1c`, `--color-text: #ffffff`
- Spacing: `padding: 18px 48px`
- Typography: `font-size: 24px`, `font-weight: 400`, `font-family: 'Figtree'`
- Borders: `border-radius: 100px`

---

## Page: Button-Default-2.Png

### Primary CTA Button
- **Category:** Call to Action
- **Position:** Any
- **Conversion Function:** direct-response, lead-gen
- **Tags:** button, cta, primary, pill-shape
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-primary-cta-button">
  <style>
    .comp-primary-cta-button {
      /* Design Tokens */
      --color-primary: #b10b1c;
      --color-text-white: #ffffff;
      --color-hover: #000000; /* Derived from fl-accent-hover token */
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      --radius-full: 100px; /* Ensures perfect pill shape */
      --font-size-30: 30px;
      
      display: inline-block;
    }

    .comp-primary-cta-button .cta-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--color-primary);
      color: var(--color-text-white);
      font-family: var(--font-body);
      font-size: var(--font-size-30);
      font-weight: 400;
      text-decoration: none;
      padding: 24px 64px; /* Generous padding to match the screenshot's proportions */
      border-radius: var(--radius-full);
      border: none;
      cursor: pointer;
      transition: background-color 0.2s ease-in-out, transform 0.1s ease-in-out;
      line-height: 1;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      box-shadow: rgba(0, 0, 0, 0.08) 0px 0px 4px 0px; /* Subtle shadow from tokens */
    }

    .comp-primary-cta-button .cta-btn:hover {
      background-color: var(--color-hover);
    }

    .comp-primary-cta-button .cta-btn:active {
      transform: scale(0.98);
    }

    /* Responsive adjustments for smaller screens */
    @media (max-width: 768px) {
      .comp-primary-cta-button .cta-btn {
        font-size: 24px;
        padding: 18px 48px;
      }
    }
  </style>
  
  <a href="/contact" class="cta-btn">Contact Us</a>
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary: #b10b1c`, `--color-text-white: #ffffff`, `--color-hover: #000000`
- Spacing: `padding: 24px 64px`
- Typography: `--font-size-30: 30px`, `font-weight: 400`, `--font-body: 'Figtree'`
- Borders: `--radius-full: 100px`
- Shadows: `box-shadow: rgba(0, 0, 0, 0.08) 0px 0px 4px 0px`

---

## Page: Contact

### Header Navigation
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** mobile-responsive, sticky-bar, tap-to-call
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #b10b1c;
      --text-dark: #000000;
      --text-gray: #585858;
      --bg-white: #ffffff;
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-white);
      font-family: var(--font-body);
      border-bottom: 1px solid #e6e6e6;
      position: relative;
      z-index: 100;
    }

    .comp-header-nav .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .comp-header-nav .logo {
      display: flex;
      align-items: center;
      text-decoration: none;
      font-weight: 900;
      font-size: 24px;
      color: var(--text-dark);
      letter-spacing: -0.5px;
    }

    .comp-header-nav .logo img {
      height: 40px;
      margin-right: 10px;
    }

    .comp-header-nav .nav-links {
      display: flex;
      gap: 30px;
      align-items: center;
    }

    .comp-header-nav .nav-links a {
      text-decoration: none;
      color: var(--text-gray);
      font-size: 16px;
      font-weight: 400;
      transition: color 0.3s ease;
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .comp-header-nav .nav-links a:hover {
      color: var(--primary);
    }

    .comp-header-nav .nav-links a svg {
      width: 12px;
      height: 12px;
      fill: currentColor;
    }

    .comp-header-nav .contact-group {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .comp-header-nav .phone-link {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      color: var(--text-gray);
      font-size: 16px;
      font-weight: 600;
    }

    .comp-header-nav .phone-link svg {
      width: 18px;
      height: 18px;
      fill: var(--primary);
    }

    .comp-header-nav .cta-btn {
      background-color: var(--primary);
      color: var(--bg-white);
      text-decoration: none;
      padding: 12px 24px;
      border-radius: 50px;
      font-weight: 600;
      font-size: 15px;
      transition: background-color 0.3s ease;
    }

    .comp-header-nav .cta-btn:hover {
      background-color: #8a0815;
    }

    .comp-header-nav .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
    }

    .comp-header-nav .mobile-menu-btn svg {
      width: 28px;
      height: 28px;
      fill: var(--text-dark);
    }

    @media (max-width: 1024px) {
      .comp-header-nav .nav-links,
      .comp-header-nav .contact-group {
        display: none;
      }
      .comp-header-nav .mobile-menu-btn {
        display: block;
      }
    }
  </style>

  <div class="container">
    <a href="#" class="logo">
      <!-- Placeholder for logo -->
      <svg viewBox="0 0 200 50" width="200" height="50" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="50" fill="#f0f0f0"/>
        <text x="100" y="30" font-family="sans-serif" font-size="20" font-weight="bold" fill="#333" text-anchor="middle">[Company Logo]</text>
      </svg>
    </a>

    <nav class="nav-links">
      <a href="#">About Us</a>
      <a href="#">Fence Styles 
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </a>
      <a href="#">Staining Services</a>
      <a href="#">Projects</a>
    </nav>

    <div class="contact-group">
      <a href="tel:5551234567" class="phone-link">
        <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
        (555) 123-4567
      </a>
      <a href="#" class="cta-btn">Contact Us</a>
    </div>

    <button class="mobile-menu-btn" aria-label="Open Menu">
      <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
    </button>
  </div>
</div>
```

### Contact Hero Section
- **Category:** Contact Form
- **Position:** above fold
- **Conversion Function:** lead-gen, direct-response
- **Tags:** form, contact-info, social-proof
- **Reusability:** medium

```html
<div class="comp-contact-hero">
  <style>
    .comp-contact-hero {
      --primary: #b10b1c;
      --text-dark: #000000;
      --text-gray: #585858;
      --text-accent: #094d74;
      --bg-white: #ffffff;
      --bg-form: #f5f5f5;
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      --font-heading: 'Montserrat', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-white);
      font-family: var(--font-body);
      padding: 80px 20px;
    }

    .comp-contact-hero .container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: start;
    }

    .comp-contact-hero .content-col h1 {
      font-family: var(--font-heading);
      font-size: 60px;
      font-weight: 300;
      line-height: 1.1;
      color: var(--text-dark);
      margin: 0 0 20px 0;
    }

    .comp-contact-hero .content-col p {
      font-size: 18px;
      line-height: 1.6;
      color: var(--text-gray);
      margin: 0 0 40px 0;
    }

    .comp-contact-hero .contact-info {
      display: flex;
      flex-direction: column;
      gap: 20px;
      margin-bottom: 40px;
    }

    .comp-contact-hero .info-item {
      display: flex;
      align-items: flex-start;
      gap: 15px;
    }

    .comp-contact-hero .info-item svg {
      width: 24px;
      height: 24px;
      fill: var(--text-accent);
      flex-shrink: 0;
      margin-top: 2px;
    }

    .comp-contact-hero .info-text {
      font-size: 16px;
      color: var(--text-gray);
      line-height: 1.5;
    }

    .comp-contact-hero .info-text strong {
      color: var(--text-dark);
      font-weight: 600;
    }

    .comp-contact-hero .social-links {
      display: flex;
      gap: 15px;
    }

    .comp-contact-hero .social-links a {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: 4px;
      background-color: var(--primary);
      color: var(--bg-white);
      text-decoration: none;
      transition: opacity 0.3s ease;
    }

    .comp-contact-hero .social-links a:hover {
      opacity: 0.8;
    }

    .comp-contact-hero .social-links svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    .comp-contact-hero .form-col {
      background-color: var(--bg-form);
      padding: 40px;
      border-radius: 20px;
    }

    .comp-contact-hero .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }

    .comp-contact-hero .form-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .comp-contact-hero .form-group.full-width {
      grid-column: 1 / -1;
    }

    .comp-contact-hero label {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-gray);
    }

    .comp-contact-hero label span {
      color: var(--primary);
    }

    .comp-contact-hero input[type="text"],
    .comp-contact-hero input[type="email"],
    .comp-contact-hero input[type="tel"],
    .comp-contact-hero select {
      width: 100%;
      height: 48px;
      padding: 0 20px;
      border: 1px solid #dddddd;
      border-radius: 25px;
      font-family: var(--font-body);
      font-size: 16px;
      color: var(--text-dark);
      background-color: var(--bg-white);
      box-sizing: border-box;
    }

    .comp-contact-hero select {
      appearance: none;
      background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23585858' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
      background-repeat: no-repeat;
      background-position: right 15px center;
      background-size: 16px;
    }

    .comp-contact-hero textarea {
      width: 100%;
      height: 120px;
      padding: 15px 20px;
      border: 1px solid #dddddd;
      border-radius: 20px;
      font-family: var(--font-body);
      font-size: 16px;
      color: var(--text-dark);
      background-color: var(--bg-white);
      resize: vertical;
      box-sizing: border-box;
    }

    .comp-contact-hero .submit-btn {
      width: 100%;
      background-color: var(--primary);
      color: var(--bg-white);
      border: none;
      border-radius: 25px;
      padding: 15px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.3s ease;
      margin-top: 10px;
    }

    .comp-contact-hero .submit-btn:hover {
      background-color: #8a0815;
    }

    @media (max-width: 992px) {
      .comp-contact-hero .container {
        grid-template-columns: 1fr;
      }
      .comp-contact-hero .content-col h1 {
        font-size: 40px;
      }
    }

    @media (max-width: 600px) {
      .comp-contact-hero .form-grid {
        grid-template-columns: 1fr;
      }
      .comp-contact-hero .form-col {
        padding: 25px 15px;
      }
    }
  </style>

  <div class="container">
    <div class="content-col">
      <h1>Connect With Our Fencing Experts</h1>
      <p>When you reach fencing experts at [Company Name], you're connecting with a dedicated team committed to providing unmatched, personalized fencing solutions. Contact us today for a scheduled fence consult, and let's bring your vision to life.</p>
      
      <div class="contact-info">
        <div class="info-item">
          <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
          <div class="info-text">
            1234 Main St.<br>
            Anytown, ST 12345
          </div>
        </div>
        <div class="info-item">
          <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
          <div class="info-text">
            (555) 123-4567
          </div>
        </div>
        <div class="info-item">
          <svg viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
          <div class="info-text">
            <strong>Mon - Fri:</strong> 8:30 AM - 4:30 PM<br>
            <strong>Sat & Sun:</strong> Closed
          </div>
        </div>
      </div>

      <div class="social-links">
        <a href="#" aria-label="Facebook">
          <svg viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/></svg>
        </a>
        <a href="#" aria-label="Instagram">
          <svg viewBox="0 0 24 24"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>
        </a>
      </div>
    </div>

    <div class="form-col">
      <form class="form-grid">
        <div class="form-group">
          <label>First Name <span>*</span></label>
          <input type="text" required>
        </div>
        <div class="form-group">
          <label>Last Name <span>*</span></label>
          <input type="text" required>
        </div>
        
        <div class="form-group">
          <label>Email <span>*</span></label>
          <input type="email" required>
        </div>
        <div class="form-group">
          <label>Phone <span>*</span></label>
          <input type="tel" required>
        </div>

        <div class="form-group full-width">
          <label>Address <span>*</span></label>
          <input type="text" required>
        </div>

        <div class="form-group full-width">
          <label style="font-weight: 400; font-size: 12px;">Street Address</label>
        </div>

        <div class="form-group">
          <input type="text">
          <label style="font-weight: 400; font-size: 12px; margin-top: 4px;">City</label>
        </div>
        <div class="form-group">
          <input type="text">
          <label style="font-weight: 400; font-size: 12px; margin-top: 4px;">ZIP Code</label>
        </div>

        <div class="form-group full-width">
          <label>What kind of project are we doing? <span>*</span></label>
          <select required>
            <option>New Fence Project</option>
            <option>Fence Repair</option>
            <option>Staining</option>
          </select>
        </div>

        <div class="form-group full-width">
          <label>Message</label>
          <textarea></textarea>
        </div>

        <div class="form-group full-width">
          <button type="submit" class="submit-btn">Get Your Free Consultation</button>
        </div>
      </form>
    </div>
  </div>
</div>
```

### Service Areas Section
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** local-seo, education
- **Tags:** map-graphic, accordion, service-areas
- **Reusability:** high

```html
<div class="comp-service-areas">
  <style>
    .comp-service-areas {
      --primary: #b10b1c;
      --text-dark: #000000;
      --text-gray: #585858;
      --text-blue: #0c2d73;
      --bg-light: #f2f2f2;
      --bg-white: #ffffff;
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      --font-heading: 'Montserrat', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-light);
      font-family: var(--font-body);
      padding: 80px 20px;
    }

    .comp-service-areas .container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }

    .comp-service-areas .map-col img {
      width: 100%;
      height: auto;
      display: block;
    }

    .comp-service-areas .content-col {
      background-color: var(--bg-white);
      padding: 60px;
      border-radius: 10px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.05);
    }

    .comp-service-areas h2 {
      font-family: var(--font-heading);
      font-size: 30px;
      font-weight: 300;
      color: var(--text-dark);
      margin: 0 0 20px 0;
      line-height: 1.2;
    }

    .comp-service-areas h2 span {
      display: block;
      font-size: 60px;
      margin-top: 10px;
    }

    .comp-service-areas p {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-gray);
      margin: 0 0 40px 0;
    }

    .comp-service-areas .accordion {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .comp-service-areas .accordion-item {
      border: 2px solid var(--text-gray);
      border-radius: 8px;
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
      background-color: var(--bg-white);
      transition: border-color 0.3s ease;
    }

    .comp-service-areas .accordion-item:hover {
      border-color: var(--text-blue);
    }

    .comp-service-areas .accordion-title {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-blue);
    }

    .comp-service-areas .accordion-icon {
      color: var(--text-blue);
      font-size: 24px;
      font-weight: 300;
      line-height: 1;
    }

    @media (max-width: 992px) {
      .comp-service-areas .container {
        grid-template-columns: 1fr;
      }
      .comp-service-areas .content-col {
        padding: 40px 20px;
      }
      .comp-service-areas h2 span {
        font-size: 48px;
      }
    }
  </style>

  <div class="container">
    <div class="map-col">
      <!-- Placeholder for the map graphic -->
      <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800&h=800" alt="Service Area Map" style="border-radius: 20px; object-fit: cover; aspect-ratio: 1/1;">
    </div>
    
    <div class="content-col">
      <h2>Proudly Serving Areas Around <span>Central Tennessee</span></h2>
      <p>We're proud to be the leading fencing provider in the region. Based in [City], we cater to a wide range of residential clients throughout Middle Tennessee.</p>
      
      <div class="accordion">
        <div class="accordion-item">
          <span class="accordion-title">Southern Cheatham County</span>
          <span class="accordion-icon">+</span>
        </div>
        <div class="accordion-item">
          <span class="accordion-title">All of Davidson County</span>
          <span class="accordion-icon">+</span>
        </div>
        <div class="accordion-item">
          <span class="accordion-title">All of Williamson County</span>
          <span class="accordion-icon">+</span>
        </div>
        <div class="accordion-item">
          <span class="accordion-title">Parts of Rutherford County</span>
          <span class="accordion-icon">+</span>
        </div>
        <div class="accordion-item">
          <span class="accordion-title">Northern Maury County</span>
          <span class="accordion-icon">+</span>
        </div>
        <div class="accordion-item">
          <span class="accordion-title">Parts of Wilson County</span>
          <span class="accordion-icon">+</span>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Footer & CTA Section
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** direct-response, navigation, trust-building
- **Tags:** cta-banner, map-embed, footer-links
- **Reusability:** high

```html
<div class="comp-footer-cta">
  <style>
    .comp-footer-cta {
      --primary: #b10b1c;
      --secondary: #002a5c;
      --text-dark: #000000;
      --text-gray: #585858;
      --text-light: #ffffff;
      --bg-light: #f9f9f9;
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      --font-heading: 'Montserrat', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-body);
    }

    /* Top CTA Banner */
    .comp-footer-cta .cta-banner {
      background-color: var(--bg-light);
      /* Fallback texture pattern */
      background-image: repeating-linear-gradient(45deg, #f0f0f0 25%, transparent 25%, transparent 75%, #f0f0f0 75%, #f0f0f0), repeating-linear-gradient(45deg, #f0f0f0 25%, #f9f9f9 25%, #f9f9f9 75%, #f0f0f0 75%, #f0f0f0);
      background-position: 0 0, 10px 10px;
      background-size: 20px 20px;
      padding: 80px 20px;
      text-align: center;
    }

    .comp-footer-cta .cta-banner h2 {
      font-family: var(--font-heading);
      font-size: 40px;
      font-weight: 300;
      color: var(--text-dark);
      margin: 0 0 20px 0;
    }

    .comp-footer-cta .cta-banner p {
      font-size: 18px;
      color: var(--text-gray);
      max-width: 800px;
      margin: 0 auto 30px auto;
      line-height: 1.6;
    }

    .comp-footer-cta .cta-btn {
      display: inline-block;
      background-color: var(--primary);
      color: var(--text-light);
      text-decoration: none;
      padding: 15px 35px;
      border-radius: 50px;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.3s ease;
    }

    .comp-footer-cta .cta-btn:hover {
      background-color: #8a0815;
    }

    /* Map Section */
    .comp-footer-cta .map-container {
      width: 100%;
      height: 350px;
      background-color: #e5e3df;
      position: relative;
    }
    
    .comp-footer-cta .map-container img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    /* Main Footer */
    .comp-footer-cta .main-footer {
      background-color: var(--secondary);
      color: var(--text-light);
      padding: 80px 20px 40px 20px;
    }

    .comp-footer-cta .footer-grid {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr;
      gap: 40px;
      margin-bottom: 60px;
    }

    .comp-footer-cta .footer-col h3 {
      font-size: 18px;
      font-weight: 600;
      margin: 0 0 20px 0;
    }

    .comp-footer-cta .social-icons {
      display: flex;
      gap: 15px;
      margin-bottom: 30px;
    }

    .comp-footer-cta .social-icons a {
      color: var(--primary);
      transition: opacity 0.3s ease;
    }

    .comp-footer-cta .social-icons a:hover {
      opacity: 0.8;
    }

    .comp-footer-cta .social-icons svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }

    .comp-footer-cta .contact-list {
      list-style: none;
      padding: 0;
      margin: 0 0 30px 0;
    }

    .comp-footer-cta .contact-list li {
      display: flex;
      align-items: flex-start;
      gap: 15px;
      margin-bottom: 15px;
      font-size: 15px;
      line-height: 1.5;
    }

    .comp-footer-cta .contact-list svg {
      width: 20px;
      height: 20px;
      fill: var(--text-light);
      opacity: 0.7;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .comp-footer-cta .contact-list strong {
      font-weight: 600;
    }

    .comp-footer-cta .footer-links {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .comp-footer-cta .footer-links li {
      margin-bottom: 15px;
    }

    .comp-footer-cta .footer-links a {
      color: var(--text-light);
      text-decoration: none;
      font-size: 15px;
      transition: color 0.3s ease;
    }

    .comp-footer-cta .footer-links a:hover {
      color: var(--primary);
    }

    .comp-footer-cta .footer-links a.active {
      color: var(--primary);
    }

    .comp-footer-cta .footer-bottom {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
      border-top: 1px solid rgba(255,255,255,0.1);
      padding-top: 40px;
    }

    .comp-footer-cta .footer-logo img {
      height: 40px;
    }

    .comp-footer-cta .copyright-bar {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      color: rgba(255,255,255,0.6);
      background-color: #e6e6e6;
      color: var(--text-gray);
      padding: 15px 20px;
      margin: 40px -20px -40px -20px;
    }

    .comp-footer-cta .design-credit {
      background-color: #333;
      color: #fff;
      padding: 5px 10px;
      border-radius: 4px;
      font-weight: bold;
      font-size: 10px;
      text-decoration: none;
    }

    @media (max-width: 992px) {
      .comp-footer-cta .footer-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    @media (max-width: 768px) {
      .comp-footer-cta .cta-banner h2 {
        font-size: 32px;
      }
      .comp-footer-cta .footer-grid {
        grid-template-columns: 1fr;
      }
      .comp-footer-cta .copyright-bar {
        flex-direction: column;
        gap: 10px;
        text-align: center;
      }
    }
  </style>

  <div class="cta-banner">
    <h2>Let's Build Something That Lasts</h2>
    <p>Discover the difference that quality and personalized service can make. We offer a variety of fencing options to suit your needs. Contact us for a quote.</p>
    <a href="#" class="cta-btn">Request a Quote</a>
  </div>

  <div class="map-container">
    <!-- Placeholder for Google Map -->
    <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1920&h=400" alt="Location Map">
  </div>

  <footer class="main-footer">
    <div class="footer-grid">
      <div class="footer-col">
        <div class="social-icons">
          <a href="#" aria-label="Facebook">
            <svg viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/></svg>
          </a>
          <a href="#" aria-label="Instagram">
            <svg viewBox="0 0 24 24"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>
          </a>
        </div>
        
        <ul class="contact-list">
          <li>
            <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
            <span>1234 Main St.<br>Anytown, ST 12345</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
            <span>(555) 123-4567</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
            <span><strong>Mon - Fri:</strong> 8:30 AM - 4:30 PM<br><strong>Sat & Sun:</strong> Closed</span>
          </li>
        </ul>
        
        <a href="#" class="cta-btn">Contact Us</a>
      </div>

      <div class="footer-col">
        <ul class="footer-links">
          <li><a href="#">Wood Privacy</a></li>
          <li><a href="#">Wood Picket & Farm Rail Fences</a></li>
          <li><a href="#">Vinyl Fence</a></li>
          <li><a href="#">Aluminum Ornamental Fences</a></li>
          <li><a href="#">Chainlink Fence</a></li>
          <li><a href="#">Custom Fencing</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <ul class="footer-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Staining Services</a></li>
          <li><a href="#">Projects</a></li>
          <li><a href="#" class="active">Contact</a></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="footer-logo">
        <!-- Placeholder for logo -->
        <svg viewBox="0 0 200 50" width="200" height="50" xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="50" fill="transparent"/>
          <text x="100" y="30" font-family="sans-serif" font-size="20" font-weight="bold" fill="#fff" text-anchor="middle">[Company Logo]</text>
        </svg>
      </div>
      
      <div class="copyright-bar">
        <span>© 2026, [Company Name]. All Rights Reserved.</span>
        <a href="#" class="design-credit">WEB DESIGN SERVICES</a>
      </div>
    </div>
  </footer>
</div>
```

---

## Page: Desktop-Dark.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary: #b10b1c;
      --text-main: #585858;
      --text-dark: #000000;
      --bg: #ffffff;
      --accent: #094d74;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      padding: 15px 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
      position: relative;
      z-index: 100;
    }
    .comp-header-logo {
      display: flex;
      align-items: center;
      text-decoration: none;
    }
    .comp-header-logo img {
      height: 45px;
      width: auto;
    }
    .comp-header-nav {
      display: flex;
      gap: 35px;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .comp-header-nav a {
      text-decoration: none;
      color: var(--text-main);
      font-size: 16px;
      font-weight: 400;
      transition: color 0.3s ease;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .comp-header-nav a:hover {
      color: var(--primary);
    }
    .comp-header-nav svg {
      width: 10px;
      height: 10px;
      stroke: currentColor;
    }
    .comp-header-actions {
      display: flex;
      align-items: center;
      gap: 25px;
    }
    .comp-header-phone {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-main);
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: color 0.3s ease;
    }
    .comp-header-phone:hover {
      color: var(--primary);
    }
    .comp-header-phone svg {
      width: 18px;
      height: 18px;
      fill: var(--accent);
    }
    .comp-header-btn {
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 28px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 15px;
      transition: background-color 0.3s ease, transform 0.2s ease;
    }
    .comp-header-btn:hover {
      background-color: #8a0815;
      transform: translateY(-1px);
    }
    @media (max-width: 1024px) {
      .comp-header-nav {
        display: none;
      }
    }
    @media (max-width: 768px) {
      .comp-header {
        padding: 15px 20px;
      }
      .comp-header-phone {
        display: none;
      }
    }
  </style>
  <a href="#" class="comp-header-logo">
    <svg viewBox="0 0 200 50" width="200" height="50" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="50" fill="#f5f5f5" rx="4"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="18" fill="#333">COMPANY LOGO</text>
    </svg>
  </a>
  <ul class="comp-header-nav">
    <li><a href="#">About Us</a></li>
    <li>
      <a href="#">Fence Styles 
        <svg viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 1L5 5L9 1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </a>
    </li>
    <li><a href="#">Staining Services</a></li>
    <li><a href="#">Projects</a></li>
  </ul>
  <div class="comp-header-actions">
    <a href="tel:5551234567" class="comp-header-phone">
      <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
      (555) 123-4567
    </a>
    <a href="#" class="comp-header-btn">Contact Us</a>
  </div>
</div>
```

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --text-light: #ffffff;
      position: relative;
      min-height: 700px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      background-color: #222;
      background-image: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000');
      background-size: cover;
      background-position: center;
      padding: 120px 20px;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
    }
    .comp-hero-content {
      max-width: 900px;
      position: relative;
      z-index: 2;
      padding-bottom: 60px; /* Space for the jagged edge */
    }
    .comp-hero h1 {
      font-family: 'Montserrat', sans-serif;
      font-size: 60px;
      font-weight: 300;
      color: var(--text-light);
      line-height: 1.2;
      margin-bottom: 25px;
      text-shadow: 0 2px 10px rgba(0,0,0,0.3);
    }
    .comp-hero p {
      font-size: 20px;
      color: var(--text-light);
      margin-bottom: 45px;
      line-height: 1.6;
      text-shadow: 0 1px 5px rgba(0,0,0,0.3);
      max-width: 800px;
      margin-left: auto;
      margin-right: auto;
    }
    .comp-hero-btn {
      display: inline-block;
      background-color: #ffffff;
      color: #000000;
      padding: 16px 36px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.3s ease, transform 0.2s ease;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    }
    .comp-hero-btn:hover {
      background-color: #f5f5f5;
      transform: translateY(-2px);
    }
    .comp-hero-jagged {
      position: absolute;
      bottom: -1px;
      left: 0;
      width: 100%;
      height: 45px;
      background-image: url('data:image/svg+xml;utf8,<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"><polygon points="0,40 0,20 20,0 40,20 40,40" fill="%23ffffff"/></svg>');
      background-size: 40px 100%;
      background-repeat: repeat-x;
      z-index: 10;
    }
    @media (max-width: 768px) {
      .comp-hero {
        min-height: 500px;
        padding: 80px 20px;
      }
      .comp-hero h1 {
        font-size: 42px;
      }
      .comp-hero p {
        font-size: 18px;
      }
      .comp-hero-jagged {
        height: 30px;
        background-size: 30px 100%;
      }
    }
  </style>
  <div class="comp-hero-content">
    <h1>Quality Fences, Exceptional Service</h1>
    <p>Innovative Designs With Top-Quality Materials to Create Functional and Aesthetically Pleasing Fences</p>
    <a href="#" class="comp-hero-btn">Schedule a Free Consultation</a>
  </div>
  <div class="comp-hero-jagged"></div>
</div>
```

```html
<div class="comp-feature-block">
  <style>
    .comp-feature-block {
      --primary: #b10b1c;
      --text-main: #585858;
      --text-dark: #000000;
      background-color: #ffffff;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      position: relative;
    }
    .comp-feature-spacer {
      height: 500px;
      width: 100%;
      background-color: #ffffff;
      background-image: radial-gradient(circle at 50% 0%, rgba(0,0,0,0.02) 0%, transparent 60%);
    }
    .comp-feature-image {
      width: 100%;
      height: 600px;
      background-image: url('https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000');
      background-size: cover;
      background-position: center;
    }
    .comp-feature-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 120px 40px;
      display: flex;
      justify-content: flex-end;
    }
    .comp-feature-text-box {
      max-width: 480px;
    }
    .comp-feature-text-box h2 {
      font-family: 'Montserrat', sans-serif;
      font-size: 40px;
      font-weight: 300;
      color: var(--text-dark);
      line-height: 1.2;
      margin-bottom: 25px;
    }
    .comp-feature-text-box p {
      font-size: 18px;
      color: var(--text-main);
      line-height: 1.6;
      margin-bottom: 35px;
    }
    .comp-feature-btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 14px 32px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.3s ease, transform 0.2s ease;
    }
    .comp-feature-btn:hover {
      background-color: #8a0815;
      transform: translateY(-2px);
    }
    @media (max-width: 992px) {
      .comp-feature-spacer { height: 300px; }
      .comp-feature-image { height: 400px; }
      .comp-feature-content {
        justify-content: center;
        text-align: center;
        padding: 80px 20px;
      }
    }
    @media (max-width: 768px) {
      .comp-feature-spacer { height: 150px; }
      .comp-feature-image { height: 300px; }
      .comp-feature-text-box h2 { font-size: 32px; }
    }
  </style>
  <div class="comp-feature-spacer"></div>
  <div class="comp-feature-image"></div>
  <div class="comp-feature-content">
    <div class="comp-feature-text-box">
      <h2>Options for Privacy, Pets, and Farms</h2>
      <p>We offer a wide variety of durable and stylish fencing options to suit your needs. Browse our style gallery to get an idea of what we can do.</p>
      <a href="#" class="comp-feature-btn">Privacy Fence Styles</a>
    </div>
  </div>
</div>
```

```html
<div class="comp-cta">
  <style>
    .comp-cta {
      --primary: #b10b1c;
      --bg-color: #f2f2f2;
      --text-main: #585858;
      --text-dark: #000000;
      background-color: var(--bg-color);
      padding: 100px 20px;
      text-align: center;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
    }
    .comp-cta-container {
      max-width: 700px;
      margin: 0 auto;
    }
    .comp-cta h2 {
      font-family: 'Montserrat', sans-serif;
      font-size: 40px;
      font-weight: 300;
      color: var(--text-dark);
      margin-bottom: 20px;
      line-height: 1.2;
    }
    .comp-cta p {
      font-size: 18px;
      color: var(--text-main);
      line-height: 1.6;
      margin-bottom: 35px;
    }
    .comp-cta-btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 14px 36px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.3s ease, transform 0.2s ease;
    }
    .comp-cta-btn:hover {
      background-color: #8a0815;
      transform: translateY(-2px);
    }
    @media (max-width: 768px) {
      .comp-cta { padding: 70px 20px; }
      .comp-cta h2 { font-size: 32px; }
    }
  </style>
  <div class="comp-cta-container">
    <h2>Let’s Build Something That Lasts</h2>
    <p>Discover the difference that quality and personalized service can make. We offer a variety of fencing options to suit your needs. Contact us for a quote.</p>
    <a href="#" class="comp-cta-btn">Request a Quote</a>
  </div>
</div>
```

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-dark: #002a5c;
      --text-light: #ffffff;
      --primary: #b10b1c;
      --accent: #094d74;
      --text-muted: #a0b0c0;
      background-color: var(--bg-dark);
      color: var(--text-light);
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      position: relative;
      margin-top: 50px;
    }
    .comp-footer-wave {
      position: absolute;
      top: -49px;
      left: 0;
      width: 100%;
      height: 50px;
      background-image: url('data:image/svg+xml;utf8,<svg viewBox="0 0 1440 50" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"><path d="M0,50 L0,25 C360,50 1080,0 1440,25 L1440,50 Z" fill="%23002a5c"/></svg>');
      background-size: 100% 100%;
    }
    .comp-footer-top {
      padding: 80px 40px 60px;
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1.2fr 1fr 1fr;
      gap: 60px;
    }
    .comp-footer-col {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .comp-footer-socials {
      display: flex;
      gap: 12px;
      margin-bottom: 5px;
    }
    .comp-footer-socials a {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      background-color: var(--primary);
      color: white;
      border-radius: 4px;
      text-decoration: none;
      transition: background-color 0.3s ease;
    }
    .comp-footer-socials a:hover {
      background-color: #8a0815;
    }
    .comp-footer-socials svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-footer-contact-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 15px;
      line-height: 1.6;
    }
    .comp-footer-contact-item svg {
      width: 18px;
      height: 18px;
      fill: var(--accent);
      flex-shrink: 0;
      margin-top: 3px;
    }
    .comp-footer-btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 28px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 15px;
      margin-top: 10px;
      align-self: flex-start;
      transition: background-color 0.3s ease;
    }
    .comp-footer-btn:hover {
      background-color: #8a0815;
    }
    .comp-footer-nav {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 15px;
    }
    .comp-footer-nav a {
      color: var(--text-light);
      text-decoration: none;
      font-size: 15px;
      transition: color 0.3s ease;
    }
    .comp-footer-nav a:hover {
      color: var(--primary);
    }
    .comp-footer-col.middle {
      border-left: 2px solid var(--primary);
      padding-left: 60px;
    }
    .comp-footer-bottom {
      background-color: #e6e6e6;

---

## Page: Desktop-Light.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --text-main: #585858;
      --text-hover: #b10b1c;
      --btn-bg: #b10b1c;
      --btn-text: #ffffff;
      --bg-color: #ffffff;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 15px 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
      position: relative;
      z-index: 100;
    }
    .comp-header .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      font-family: 'Montserrat', sans-serif;
      font-weight: 900;
      font-size: 24px;
      color: #002a5c;
      text-decoration: none;
      text-transform: uppercase;
    }
    .comp-header .logo svg {
      height: 40px;
      width: auto;
    }
    .comp-header .logo span {
      color: #b10b1c;
    }
    .comp-header .nav-links {
      display: flex;
      list-style: none;
      margin: 0;
      padding: 0;
      gap: 30px;
    }
    .comp-header .nav-links li a {
      text-decoration: none;
      color: var(--text-main);
      font-size: 16px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 5px;
      transition: color 0.3s;
    }
    .comp-header .nav-links li a:hover {
      color: var(--text-hover);
    }
    .comp-header .nav-links li a svg {
      width: 12px;
      height: 12px;
    }
    .comp-header .contact-area {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-header .phone {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-main);
      font-weight: 600;
      text-decoration: none;
      font-size: 16px;
    }
    .comp-header .phone svg {
      width: 18px;
      height: 18px;
      color: #094d74;
    }
    .comp-header .btn-contact {
      background-color: var(--btn-bg);
      color: var(--btn-text);
      padding: 10px 24px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 15px;
      transition: background-color 0.3s;
    }
    .comp-header .btn-contact:hover {
      background-color: #8a0815;
    }
    @media (max-width: 1024px) {
      .comp-header .nav-links { display: none; }
      .comp-header .phone { display: none; }
      .comp-header { padding: 15px 20px; }
    }
  </style>
  <a href="#" class="logo">
    <svg viewBox="0 0 100 40" width="100" height="40">
      <circle cx="20" cy="20" r="15" fill="#002a5c" />
      <path d="M10,20 L20,10 L30,20 L20,30 Z" fill="#b10b1c" />
    </svg>
    [Company]<span>Name</span>
  </a>
  <ul class="nav-links">
    <li><a href="#">About Us</a></li>
    <li><a href="#">Fence Styles <svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg></a></li>
    <li><a href="#">Staining Services</a></li>
    <li><a href="#">Projects</a></li>
  </ul>
  <div class="contact-area">
    <a href="tel:5551234567" class="phone">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
      [Phone Number]
    </a>
    <a href="#" class="btn-contact">Contact Us</a>
  </div>
</div>
```

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --text-light: #ffffff;
      --btn-bg: #ffffff;
      --btn-text: #000000;
      position: relative;
      height: 600px;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #333;
      background-image: url('https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80');
      background-size: cover;
      background-position: center;
      font-family: 'Figtree', system-ui, sans-serif;
    }
    .comp-hero::before {
      content: '';
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.4);
    }
    .comp-hero .content {
      position: relative;
      z-index: 1;
      text-align: center;
      color: var(--text-light);
      max-width: 800px;
      padding: 0 20px;
    }
    .comp-hero h1 {
      font-family: 'Montserrat', sans-serif;
      font-size: 60px;
      font-weight: 300;
      line-height: 1.2;
      margin: 0 0 20px 0;
    }
    .comp-hero p {
      font-size: 20px;
      font-weight: 400;
      line-height: 1.5;
      margin: 0 0 40px 0;
    }
    .comp-hero .btn-primary {
      display: inline-block;
      background-color: var(--btn-bg);
      color: var(--btn-text);
      padding: 15px 35px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .comp-hero .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    }
    .comp-hero .picket-edge {
      position: absolute;
      bottom: -1px;
      left: 0;
      width: 100%;
      height: 40px;
      background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="30" height="40" viewBox="0 0 30 40"><path d="M0,40 L0,10 L15,0 L30,10 L30,40 Z" fill="%23ffffff"/></svg>');
      background-size: 30px 40px;
      background-repeat: repeat-x;
      background-position: bottom left;
      z-index: 2;
    }
    @media (max-width: 768px) {
      .comp-hero h1 { font-size: 40px; }
      .comp-hero p { font-size: 16px; }
      .comp-hero { height: 500px; }
    }
  </style>
  <div class="content">
    <h1>Quality Fences, Exceptional Service</h1>
    <p>Innovative Designs With Top-Quality Materials to Create Functional and Aesthetically Pleasing Fences</p>
    <a href="#" class="btn-primary">Schedule a Free Consultation</a>
  </div>
  <div class="picket-edge"></div>
</div>
```

```html
<div class="comp-middle-section">
  <style>
    .comp-middle-section {
      background-color: #ffffff;
      position: relative;
    }
    .comp-middle-section .spacer {
      height: 350px;
      width: 100%;
      background-color: #ffffff;
      background-image: radial-gradient(circle at 50% 50%, rgba(0,0,0,0.03) 0%, transparent 60%);
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-middle-section .image-container {
      width: 100%;
      height: 500px;
      background-image: url('https://images.unsplash.com/

---

## Page: Fenceworks-Com-Logo.Png

### Brand Logo
- **Category:** Brand Asset
- **Position:** Global (Header/Footer)
- **Conversion Function:** Trust-building, Brand Recognition
- **Tags:** logo, svg, vector, brand-identity
- **Reusability:** High

**Reconstructed HTML:**

```html
<div class="comp-brand-logo">
  <style>
    .comp-brand-logo {
      --primary: #b10b1c;
      --secondary: #002a5c;
      --neutral-black: #000000;
      --neutral-white: #ffffff;
      
      display: inline-flex;
      align-items: center;
      justify-content: center;
      max-width: 100%;
      /* Padding added for safe area, remove if placing in a tight header */
      padding: 1rem; 
    }
    
    .comp-brand-logo svg {
      width: 100%;
      max-width: 850px;
      height: auto;
      display: block;
    }
  </style>

  <svg viewBox="0 0 1020 130" xmlns="http://www.w3.org/2000/svg" aria-label="Company Logo" role="img">
    <defs>
      <linearGradient id="logo-bg-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#d5d5d5" />
        <stop offset="100%" stop-color="#ffffff" />
      </linearGradient>
      <style>
        .fw-text {
          font-family: 'Rockwell', 'Alfa Slab One', 'Georgia', serif;
          font-weight: 900;
          font-size: 115px;
          fill: var(--primary);
          stroke: var(--neutral-black);
          stroke-width: 5px;
          stroke-linejoin: miter;
          stroke-miterlimit: 2;
          letter-spacing: -1px;
        }
        .fw-shadow {
          font-family: 'Rockwell', 'Alfa Slab One', 'Georgia', serif;
          font-weight: 900;
          font-size: 115px;
          fill: var(--neutral-black);
          letter-spacing: -1px;
        }
        .tn-text {
          font-family: 'Arial', 'Helvetica', sans-serif;
          font-weight: 900;
          font-size: 78px;
          fill: var(--secondary);
          letter-spacing: -4px;
        }
      </style>
    </defs>

    <!-- Left Graphic Icon -->
    <g transform="translate(10, 10)">
      <!-- Arch Background -->
      <path d="M 0 110 A 110 110 0 0 1 220 110 Z" fill="url(#logo-bg-grad)" />
      <!-- Arch Border -->
      <path d="M 0 110 A 110 110 0 0 1 220 110" fill="none" stroke="var(--secondary)" stroke-width="5" />
      
      <!-- Red Fence Graphic -->
      <g fill="var(--primary)">
        <!-- Left side pickets -->
        <polygon points="20,110 20,90 23.5,85 27,90 27,110" />
        <polygon points="32,110 32,82 35.5,77 39,82 39,110" />
        <polygon points="44,110 44,74 47.5,69 51,74 51,110" />
        <polygon points="56,110 56,66 59.5,61 63,66 63,110" />
        <!-- Left side rails -->
        <rect x="15" y="95" width="53" height="4" />
        <rect x="15" y="105" width="53" height="4" />

        <!-- Right side pickets -->
        <polygon points="157,110 157,66 160.5,61 164,66 164,110" />
        <polygon points="169,110 169,74 172.5,69 176,74 176,110" />
        <polygon points="181,110 181,82 184.5,77 188,82 188,110" />
        <polygon points="193,110 193,90 196.5,85 200,90 200,110" />
        <!-- Right side rails -->
        <rect x="152" y="95" width="53" height="4" />
        <rect x="152" y="105" width="53" height="4" />
      </g>

      <!-- State Initials -->
      <text x="66" y="108" class="tn-text">TN</text>
    </g>

    <!-- Right Wordmark -->
    <g transform="translate(245, 110)">
      <!-- Shadow layer (offset down and right) -->
      <text x="7" y="7" class="fw-shadow">FENCEWORKS</text>
      <!-- Main text layer with stroke -->
      <text x="0" y="0" class="fw-text">FENCEWORKS</text>
    </g>
  </svg>
</div>
```

---

## Page: Full-Page.Png

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #b10b1c;
      --text-dark: #000000;
      --text-light: #585858;
      --bg-color: #ffffff;
      --font-body: system-ui, -apple-system, sans-serif;
      font-family: var(--font-body);
      background-color: var(--bg-color);
      padding: 15px 5%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      position: relative;
      z-index: 100;
    }
    .comp-header-nav .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 24px;
      font-weight: 900;
      color: var(--text-dark);
      text-decoration: none;
    }
    .comp-header-nav .logo-icon {
      width: 40px;
      height: 40px;
      background-color: var(--primary);
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      color: white;
      font-size: 14px;
    }
    .comp-header-nav .nav-links {
      display: flex;
      gap: 30px;
      align-items: center;
    }
    .comp-header-nav .nav-link {
      color: var(--text-light);
      text-decoration: none;
      font-size: 16px;
      font-weight: 400;
      display: flex;
      align-items: center;
      gap: 5px;
      transition: color 0.3s;
    }
    .comp-header-nav .nav-link:hover {
      color: var(--primary);
    }
    .comp-header-nav .dropdown-icon {
      width: 10px;
      height: 10px;
      fill: currentColor;
    }
    .comp-header-nav .contact-info {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-header-nav .phone {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-light);
      text-decoration: none;
      font-size: 16px;
      font-weight: 600;
    }
    .comp-header-nav .phone-icon {
      width: 16px;
      height: 16px;
      fill: var(--primary);
    }
    .comp-header-nav .btn-primary {
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 50px;
      text-decoration: none;
      font-size: 16px;
      font-weight: 600;
      transition: background-color 0.3s;
    }
    .comp-header-nav .btn-primary:hover {
      background-color: #8a0815;
    }
    .comp-header-nav .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      color: var(--text-dark);
    }
    @media (max-width: 1024px) {
      .comp-header-nav .nav-links,
      .comp-header-nav .contact-info {
        display: none;
      }
      .comp-header-nav .mobile-menu-btn {
        display: block;
      }
    }
  </style>
  
  <a href="#" class="logo">
    <div class="logo-icon">LOGO</div>
    <span>COMPANY NAME</span>
  </a>

  <nav class="nav-links">
    <a href="#" class="nav-link">About Us</a>
    <a href="#" class="nav-link">
      Fence Styles
      <svg class="dropdown-icon" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
    </a>
    <a href="#" class="nav-link">Staining Services</a>
    <a href="#" class="nav-link">Projects</a>
  </nav>

  <div class="contact-info">
    <a href="tel:5551234567" class="phone">
      <svg class="phone-icon" viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
      (555) 123-4567
    </a>
    <a href="#" class="btn-primary">Contact Us</a>
  </div>

  <button class="mobile-menu-btn">☰</button>
</div>
```

```html
<div class="comp-hero-picket">
  <style>
    .comp-hero-picket {
      --font-heading: system-ui, -apple-system, sans-serif;
      --font-body: system-ui, -apple-system, sans-serif;
      position: relative;
      width: 100%;
      min-height: 80vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #333;
      overflow: hidden;
    }
    .comp-hero-picket .bg-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.7; /* Simulating overlay */
    }
    .comp-hero-picket .overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.4);
    }
    .comp-hero-picket .content {
      position: relative;
      z-index: 10;
      text-align: center;
      color: #ffffff;
      max-width: 900px;
      padding: 0 20px;
      margin-bottom: 60px; /* Space for the picket border */
    }
    .comp-hero-picket h1 {
      font-family: var(--font-heading);
      font-size: 60px;
      font-weight: 300;
      line-height: 1.2;
      margin-bottom: 20px;
    }
    .comp-hero-picket p {
      font-family: var(--font-body);
      font-size: 20px;
      font-weight: 400;
      line-height: 1.5;
      margin-bottom: 40px;
      max-width: 800px;
      margin-left: auto;
      margin-right: auto;
    }
    .comp-hero-picket .btn-white {
      display: inline-block;
      background-color: #ffffff;
      color: #000000;
      padding: 16px 32px;
      border-radius: 50px;
      text-decoration: none;
      font-family: var(--font-body);
      font-size: 18px;
      font-weight: 600;
      transition: background-color 0.3s, transform 0.2s;
    }
    .comp-hero-picket .btn-white:hover {
      background-color: #f0f0f0;
      transform: translateY(-2px);
    }
    .comp-hero-picket .picket-border {
      position: absolute;
      bottom: -1px; /* Prevent sub-pixel gaps */
      left: 0;
      width: 100%;
      height: 40px;
      z-index: 20;
    }
    @media (max-width: 768px) {
      .comp-hero-picket h1 {
        font-size: 40px;
      }
      .comp-hero-picket p {
        font-size: 16px;
      }
      .comp-hero-picket .btn-white {
        padding: 14px 28px;
        font-size: 16px;
      }
    }
  </style>

  <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000" alt="High quality wooden fence" class="bg-image" />
  <div class="overlay"></div>
  
  <div class="content">
    <h1>Quality Fences, Exceptional Service</h1>
    <p>Innovative Designs With Top-Quality Materials to Create Functional and Aesthetically Pleasing Fences</p>
    <a href="#" class="btn-white">Schedule a Free Consultation</a>
  </div>

  <svg class="picket-border" width="100%" height="40" preserveAspectRatio="none">
    <defs>
      <pattern id="picket-pattern" x="0" y="0" width="30" height="40" patternUnits="userSpaceOnUse">
        <polygon points="2,40 2,10 15,0 28,10 28,40" fill="#ffffff" />
      </pattern>
    </defs>
    <rect x="0" y="0" width="100%" height="40" fill="url(#picket-pattern)" />
  </svg>
</div>
```

```html
<div class="comp-spacer-large">
  <style>
    .comp-spacer-large {
      width: 100%;
      height: 300px; /* Represents the large white gap in the design */
      background-color: #ffffff;
    }
    @media (max-width: 768px) {
      .comp-spacer-large {
        height: 100px;
      }
    }
  </style>
  <!-- Empty spacer to match the visual rhythm of the original page -->
</div>
```

```html
<div class="comp-image-banner-full">
  <style>
    .comp-image-banner-full {
      width: 100%;
      height: 500px;
      background-image: url('https://images.unsplash.com/photo-1515260268569-9271009adfdb?auto=format&fit=crop&q=80&w=2000');
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
    }
    @media (max-width: 768px) {
      .comp-image-banner-full {
        height: 300px;
      }
    }
  </style>
  <!-- Full width image banner -->
</div>
```

```html
<div class="comp-text-content-right">
  <style>
    .comp-text-content-right {
      --primary: #b10b1c;
      --text-dark: #000000;
      --text-light: #585858;
      --font-heading: system-ui, -apple-system, sans-serif;
      --font-body: system-ui, -apple-system, sans-serif;
      background-color: #ffffff;
      padding: 100px 5%;
      display: flex;
      justify-content: flex-end;
    }
    .comp-text-content-right .container {
      max-width: 1200px;
      width: 100%;
      display: flex;
      justify-content: flex-end;
    }
    .comp-text-content-right .content-box {
      max-width: 500px;
    }
    .comp-text-content-right h2 {
      font-family: var(--font-heading);
      font-size: 40px;
      font-weight: 300;
      color: var(--text-dark);
      line-height: 1.2;
      margin-bottom: 20px;
    }
    .comp-text-content-right p {
      font-family: var(--font-body);
      font-size: 18px;
      color: var(--text-light);
      line-height: 1.6;
      margin-bottom: 30px;
    }
    .comp-text-content-right .btn-primary {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 15px 30px;
      border-radius: 50px;
      text-decoration: none;
      font-family: var(--font-body);
      font-size: 16px;
      font-weight: 600;
      transition: background-color 0.3s;
    }
    .comp-text-content-right .btn-primary:hover {
      background-color: #8a0815;
    }
    @media (max-width: 900px) {
      .comp-text-content-right {
        justify-content: center;
        padding: 60px 5%;
      }
      .comp-text-content-right .container {
        justify-content: center;
      }
      .comp-text-content-right .content-box {
        text-align: center;
      }
    }
  </style>

  <div class="container">
    <div class="content-box">
      <h2>Options for Privacy, Pets, and Farms</h2>
      <p>We offer a wide variety of durable and stylish fencing options to suit your needs. Browse our style gallery to get an idea of what we can do.</p>
      <a href="#" class="btn-primary">Privacy Fence Styles</a>
    </div>
  </div>
</div>
```

```html
<div class="comp-cta-banner-light">
  <style>
    .comp-cta-banner-light {
      --primary: #b10b1c;
      --bg-color: #f2f2f2;
      --text-dark: #000000;
      --text-light: #585858;
      --font-heading: system-ui, -apple-system, sans-serif;
      --font-body: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 80px 20px;
      text-align: center;
    }
    .comp-cta-banner-light .container {
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-cta-banner-light h2 {
      font-family: var(--font-heading);
      font-size: 40px;
      font-weight: 300;
      color: var(--text-dark);
      margin-bottom: 20px;
      line-height: 1.2;
    }
    .comp-cta-banner-light p {
      font-family: var(--font-body);
      font-size: 18px;
      color: var(--text-light);
      line-height: 1.6;
      margin-bottom: 30px;
    }
    .comp-cta-banner-light .btn-primary {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 15px 35px;
      border-radius: 50px;
      text-decoration: none;
      font-family: var(--font-body);
      font-size: 16px;
      font-weight: 600;
      transition: background-color 0.3s;
    }
    .comp-cta-banner-light .btn-primary:hover {
      background-color: #8a0815;
    }
    @media (max-width: 768px) {
      .comp-cta-banner-light {
        padding: 60px 20px;
      }
      .comp-cta-banner-light h2 {
        font-size: 32px;
      }
    }
  </style>

  <div class="container">
    <h2>Let's Build Something That Lasts</h2>
    <p>Discover the difference that quality and personalized service can make. We offer a variety of fencing options to suit your needs. Contact us for a quote.</p>
    <a href="#" class="btn-primary">Request a Quote</a>
  </div>
</div>
```

```html
<div class="comp-footer-wave">
  <style>
    .comp-footer-wave {
      --primary: #b10b1c;
      --bg-dark: #002a5c;
      --bg-wave-light: #094d74;
      --bg-bottom: #e6e6e6;
      --text-light: #ffffff;
      --text-muted: #afafaf;
      --text-dark: #585858;
      --font-body: system-ui, -apple-system, sans-serif;
      font-family: var(--font-body);
      position: relative;
      background-color: var(--bg-dark);
      color: var(--text-light);
    }
    .comp-footer-wave .wave-container {
      width: 100%;
      line-height: 0;
      background-color: #f2f2f2; /* Matches CTA background above */
    }
    .comp-footer-wave .wave-svg {
      display: block;
      width: 100%;
      height: auto;
    }
    .comp-footer-wave .footer-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 60px 5%;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 40px;
    }
    .comp-footer-wave .col-info {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .comp-footer-wave .social-icons {
      display: flex;
      gap: 10px;
    }
    .comp-footer-wave .social-icon {
      width: 36px;
      height: 36px;
      background-color: var(--primary);
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 4px;
      color: white;
      text-decoration: none;
    }
    .comp-footer-wave .social-icon svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .comp-footer-wave .contact-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 15px;
    }
    .comp-footer-wave .contact-item {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      font-size: 15px;
      line-height: 1.4;
    }
    .comp-footer-wave .contact-icon {
      width: 18px;
      height: 18px;
      fill: var(--primary);
      flex-shrink: 0;
      margin-top: 2px;
    }
    .comp-footer-wave .btn-primary {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 50px;
      text-decoration: none;
      font-size: 15px;
      font-weight: 600;
      text-align: center;
      width: fit-content;
      margin-top: 10px;
    }
    .comp-footer-wave .col-links {
      border-left: 2px solid var(--primary);
      padding-left: 30px;
    }
    .comp-footer-wave .link-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 15px;
    }
    .comp-footer-wave .link-item a {
      color: var(--text-light);
      text-decoration: none;
      font-size: 15px;
      transition: color 0.3s;
    }
    .comp-footer-wave .link-item a:hover {
      color: var(--primary);
    }
    .comp-footer-wave .link-item.active a {
      color: var(--primary);
    }
    .comp-footer-wave .footer-bottom {
      background-color: var(--bg-bottom);
      padding: 20px 5%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: var(--text-dark);
      font-size: 14px;
    }
    .comp-footer-wave .badge {
      background-color: #333;
      color: white;
      padding: 5px 10px;
      border-radius: 4px;
      font-size: 10px;
      font-weight: bold;
      letter-spacing: 1px;
    }
    @media (max-width: 900px) {
      .comp-footer-wave .footer-content {
        grid-template-columns: 1fr;
        gap: 50px;
      }
      .comp-footer-wave .col-links {
        border-left: none;
        padding-left: 0;
        border-top: 2px solid var(--primary);
        padding-top: 30px;
      }
      .comp-footer-wave .footer-bottom {
        flex-direction: column;
        gap: 15px;
        text-align: center;
      }
    }
  </style>

  <div class="wave-container">
    <svg class="wave-svg" viewBox="0 0 1440 120" preserveAspectRatio="none">
      <path fill="var(--bg-wave-light)" fill-opacity="0.5" d="M0,60 C320,120 420,0 720,60 C1020,120 1120,0 1440,60 L1440,120 L0,120 Z"></path>
      <path fill="var(--bg-dark)" d="M0,80 C320,140 420,20 720,80 C1020,140 1120,20 1440,80 L1440,120 L0,120 Z"></path>
    </svg>
  </div>

  <div class="footer-content">
    <div class="col-info">
      <div class="social-icons">
        <a href="#" class="social-icon">
          <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
        </a>
        <a href="#" class="social-icon">
          <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
        </a>
      </div>
      <ul class="contact-list">
        <li class="contact-item">
          <svg class="contact-icon" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>1234 Main St,<br>Cityville, ST 12345</span>
        </li>
        <li class="contact-item">
          <svg class="contact-icon" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
          <span>(555) 123-4567</span>
        </li>
        <li class="contact-item">
          <svg class="contact-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <span><strong>Mon - Fri:</strong> 8:30 AM - 4:30 PM<br><strong>Sat & Sun:</strong> Closed</span>
        </li>
      </ul>
      <a href="#" class="btn-primary">Contact Us</a>
    </div>

    <div class="col-links">
      <ul class="link-list">
        <li class="link-item"><a href="#">Wood Privacy</a></li>
        <li class="link-item"><a href="#">Wood Picket & Farm Rail Fences</a></li>
        <li class="link-item"><a href="#">Vinyl Fence</a></li>
        <li class="link-item"><a href="#">Aluminum Ornamental Fences</a></li>
        <li class="link-item"><a href="#">Chainlink Fence</a></li>
        <li class="link-item"><a href="#">Custom Fencing</a></li>
      </ul>
    </div>

    <div class="col-links">
      <ul class="link-list">
        <li class="link-item active"><a href="#">Home</a></li>
        <li class="link-item"><a href="#">About Us</a></li>
        <li class="link-item"><a href="#">Staining Services</a></li>
        <li class="link-item"><a href="#">Projects</a></li>
        <li class="link-item"><a href="#">Contact</a></li>
      </ul>
    </div>
  </div>

  <div class="footer-bottom">
    <div>© 2026, Company Name of Cityville. All Rights Reserved.</div>
    <div class="badge">WEB DESIGN PARTNER</div>
  </div>
</div>
```

---

## Page: Home

```html
<div class="comp-header">
  <style>
    .comp-header {
      --bg: #ffffff;
      --text: #585858;
      --text-dark: #000000;
      --primary: #b10b1c;
      --accent: #094d74;
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      font-family: var(--font-body);
      background-color: var(--bg);
      color: var(--text);
      border-bottom: 1px solid #e6e6e6;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .comp-header-container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .comp-header-logo {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: var(--text-dark);
      font-weight: 900;
      font-size: 24px;
      font-family: 'Montserrat', system-ui, sans-serif;
      letter-spacing: -0.5px;
    }
    .comp-header-logo svg {
      height: 40px;
      width: auto;
    }
    .comp-header-nav {
      display: none;
    }
    .comp-header-actions {
      display: none;
    }
    .comp-header-mobile-toggle {
      display: block;
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
    }
    .comp-header-mobile-toggle svg {
      width: 30px;
      height: 30px;
      fill: var(--text-dark);
    }
    
    @media (min-width: 1024px) {
      .comp-header-mobile-toggle {
        display: none;
      }
      .comp-header-nav {
        display: flex;
        gap: 30px;
        align-items: center;
      }
      .comp-header-nav a {
        text-decoration: none;
        color: var(--text);
        font-size: 16px;
        font-weight: 400;
        transition: color 0.3s;
        display: flex;
        align-items:

---

## Page: Mobile-Dark.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --bg: #ffffff;
      --text: #000000;
      --primary: #b10b1c;
      --secondary: #002a5c;
      background-color: var(--bg);
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
    }
    .comp-header .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 22px;
      font-weight: 900;
      color: var(--primary);
      text-transform: uppercase;
      letter-spacing: -0.5px;
    }
    .comp-header .logo span {
      color: var(--text);
    }
    .comp-header .logo-icon {
      width: 36px;
      height: 36px;
      background: radial-gradient(circle, #fff 25%, var(--secondary) 26%, var(--secondary) 45%, var(--primary) 46%);
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      color: white;
      font-size: 11px;
      font-weight: bold;
      letter-spacing: 0;
    }
    .comp-header .menu-toggle {
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-header .menu-toggle svg {
      width: 28px;
      height: 28px;
      fill: var(--text);
    }
  </style>
  <div class="logo">
    <div class="logo-icon">TN</div>
    <div>FENCE<span>WORKS</span></div>
  </div>
  <button class="menu-toggle" aria-label="Open Menu">
    <svg viewBox="0 0 24 24">
      <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
    </svg>
  </button>
</div>
```

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --bg: #094d74;
      --text: #ffffff;
      --btn-bg: #ffffff;
      --btn-text: #000000;
      background-color: var(--bg);
      color: var(--text);
      padding: 50px 20px 60px;
      text-align: left;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
    }
    .comp-hero h1 {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-size: 36px;
      font-weight: 300;
      line-height: 1.2;
      margin: 0 0 20px 0;
      letter-spacing: -0.5px;
    }
    .comp-hero p {
      font-size: 18px;
      line-height: 1.6;
      margin: 0 0 30px 0;
      font-weight: 400;
    }
    .comp-hero .btn {
      display: inline-block;
      background-color: var(--btn-bg);
      color: var(--btn-text);
      padding: 14px 28px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 400;
      font-size: 16px;
      text-align: center;
      transition: opacity 0.2s ease;
    }
    .comp-hero .btn:hover {
      opacity: 0.9;
    }
  </style>
  <h1>Quality Fences,<br>Exceptional Service</h1>
  <p>Innovative Designs With Top-Quality Materials to Create Functional and Aesthetically Pleasing Fences</p>
  <a href="#" class="btn">Schedule a Free Consultation</a>
</div>
```

```html
<div class="comp-image-gallery">
  <style>
    .comp-image-gallery {
      --bg: #ffffff;
      background-color: var(--bg);
      padding: 50px 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 15px;
    }
    .comp-image-gallery .img-wrapper {
      position: relative;
      overflow: hidden;
    }
    .comp-image-gallery .img-left {
      width: 45%;
      aspect-ratio: 3/4;
      border-radius: 100px 0 100px 0;
      margin-top: -60px; /* Creates the staggered effect */
    }
    .comp-image-gallery .img-right {
      width: 55%;
      aspect-ratio: 3/4;
      border-radius: 100px 0 100px 0;
    }
    .comp-image-gallery img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  </style>
  <div class="img-wrapper img-left">
    <img src="https://images.unsplash.com/photo-1584479898061-15742e14f50d?auto=format&fit=crop&q=80&w=400&h=533" alt="Farm style fence with gate" style="background-color: #e0e0e0;">
  </div>
  <div class="img-wrapper img-right">
    <img src="https://images.unsplash.com/photo-1605810730811-4da9d6090f04?auto=format&fit=crop&q=80&w=500&h=667" alt="Wooden privacy fence" style="background-color: #d0d0d0;">
  </div>
</div>
```

```html
<div class="comp-full-image">
  <style>
    .comp-full-image {
      width: 100%;
      height: 350px;
      background-image: url('https://images.unsplash.com/photo-1595054225540-843180424599?auto=format&fit=crop&q=80&w=1000');
      background-size: cover;
      background-position: center;
      background-color: #585858;
    }
  </style>
</div>
```

```html
<div class="comp-content">
  <style>
    .comp-content {
      --bg: #ffffff;
      --text: #585858;
      --heading: #000000;
      --primary: #b10b1c;
      background-color: var(--bg);
      padding: 60px 20px;
      text-align: left;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
    }
    .comp-content h2 {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-size: 32px;
      font-weight: 300;
      color: var(--heading);
      line-height: 1.2;
      margin: 0 0 20px 0;
    }
    .comp-content p {
      font-size: 16px;
      color: var(--text);
      line-height: 1.6;
      margin: 0 0 30px 0;
    }
    .comp-content .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 14px 28px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 400;
      font-size: 16px;
      text-align: center;
      transition: background-color 0.2s ease;
    }
    .comp-content .btn:hover {
      background-color: #8f0916;
    }
  </style>
  <h2>Options for Privacy, Pets, and Farms</h2>
  <p>We offer a wide variety of durable and stylish fencing options to suit your needs. Browse our style gallery to get an idea of what we can do.</p>
  <a href="#" class="btn">Privacy Fence Styles</a>
</div>
```

```html
<div class="comp-cta">
  <style>
    .comp-cta {
      --bg: #f5f5f5;
      --text: #585858;
      --heading: #000000;
      --primary: #b10b1c;
      background-color: var(--bg);
      /* Subtle vertical line pattern to simulate light wood texture */
      background-image: repeating-linear-gradient(90deg, rgba(0,0,0,0.01) 0px, rgba(0,0,0,0.01) 1px, transparent 1px, transparent 15px);
      padding: 70px 20px;
      text-align: center;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
    }
    .comp-cta h2 {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-size: 30px;
      font-weight: 300;
      color: var(--heading);
      line-height: 1.3;
      margin: 0 0 20px 0;
    }
    .comp-cta p {
      font-size: 16px;
      color: var(--text);
      line-height: 1.6;
      margin: 0 auto 30px auto;
      max-width: 500px;
    }
    .comp-cta .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 14px 32px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 400;
      font-size: 16px;
      transition: background-color 0.2s ease;
    }
    .comp-cta .btn:hover {
      background-color: #8f0916;
    }
  </style>
  <h2>Let's Build Something That Lasts</h2>
  <p>Discover the difference that quality and personalized service can make. We offer a variety of fencing options to suit your needs. Contact us for a quote.</p>
  <a href="#" class="btn">Request a Quote</a>
</div>
```

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg: #002a5c;
      --text: #ffffff;
      --primary: #b10b1c;
      --accent: #094d74;
      --bottom-bg: #e6e6e6;
      --bottom-text: #585858;
      background-color: var(--bg);
      color: var(--text);
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      position: relative;
      padding-top: 50px;
    }
    .comp-footer .wave-container {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      overflow: hidden;
      line-height: 0;
      transform: translateY(-99%);
    }
    .comp-footer .wave-container svg {
      position: relative;
      display: block;
      width: calc(100% + 1.3px);
      height: 60px;
    }
    .comp-footer .wave-container .shape-fill {
      fill: var(--bg);
    }
    .comp-footer .wave-container .shape-fill-2 {
      fill: var(--accent);
      opacity: 0.6;
    }
    .comp-footer-content {
      padding: 30px 20px 40px;
    }
    .comp-footer .social-icons {
      display: flex;
      gap: 15px;
      margin-bottom: 30px;
    }
    .comp-footer .social-icons svg {
      width: 28px;
      height: 28px;
      fill: var(--primary);
    }
    .comp-footer .contact-info {
      list-style: none;
      padding: 0;
      margin: 0 0 30px 0;
    }
    .comp-footer .contact-info li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 15px;
      font-size: 16px;
      line-height: 1.5;
    }
    .comp-footer .contact-info svg {
      width: 20px;
      height: 20px;
      fill: var(--accent);
      flex-shrink: 0;
      margin-top: 2px;
    }
    .comp-footer .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 30px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 400;
      font-size: 16px;
      margin-bottom: 40px;
    }
    .comp-footer .nav-links {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .comp-footer .nav-links li {
      margin-bottom: 15px;
    }
    .comp-footer .nav-links a {
      color: var(--text);
      text-decoration: none;
      font-size: 16px;
    }
    .comp-footer .nav-links a.active {
      color: var(--primary);
    }
    .comp-footer .bottom-bar {
      background-color: var(--bottom-bg);
      color: var(--bottom-text);
      padding: 25px 20px;
      text-align: center;
      font-size: 14px;
      line-height: 1.5;
    }
    .comp-footer .badge {
      margin-top: 15px;
      display: inline-block;
      background-color: #2b2b2b;
      color: #ffffff;
      padding: 6px 12px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: bold;
      letter-spacing: 0.5px;
    }
  </style>
  
  <div class="wave-container">
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" class="shape-fill-2"></path>
        <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" class="shape-fill-2" opacity="0.8"></path>
        <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" class="shape-fill"></path>
    </svg>
  </div>

  <div class="comp-footer-content">
    <div class="social-icons">
      <a href="#" aria-label="Facebook">
        <svg viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
      </a>
      <a href="#" aria-label="Instagram">
        <svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.0

---

## Page: Mobile-Light.Png

### [Header Navigation]
- **Category:** Sticky Mobile Bar
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** mobile-responsive, sticky-bar, hamburger-menu, brand-identity
- **Reusability:** high

```html
<div class="comp-header-mobile">
  <style>
    .comp-header-mobile {
      --bg-color: #ffffff;
      --text-color: #000000;
      --primary-color: #b10b1c;
      --secondary-color: #002a5c;
      background-color: var(--bg-color);
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      position: relative;
      z-index: 100;
    }
    .comp-header-mobile .logo-container {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
    }
    .comp-header-mobile .logo-mark {
      width: 40px;
      height: 30px;
    }
    .comp-header-mobile .logo-text {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-weight: 900;
      font-size: 22px;
      color: var(--primary-color);
      text-transform: uppercase;
      letter-spacing: -0.5px;
      display: flex;
      align-items: center;
    }
    .comp-header-mobile .logo-text span {
      color: var(--text-color);
    }
    .comp-header-mobile .menu-toggle {
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-header-mobile .menu-toggle svg {
      width: 28px;
      height: 28px;
      fill: var(--text-color);
    }
  </style>
  <a href="#" class="logo-container" aria-label="Home">
    <svg class="logo-mark" viewBox="0 0 40 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="15" cy="15" r="13" stroke="#002a5c" stroke-width="1.5"/>
      <path d="M6 15C6 10.0294 10.0294 6 15 6C19.9706 6 24 10.0294 24 15" stroke="#b10b1c" stroke-width="2"/>
      <text x="15" y="19" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#002a5c" text-anchor="middle">TN</text>
      <path d="M28 10 L32 20 L36 10" stroke="#b10b1c" stroke-width="2" fill="none" stroke-linejoin="round"/>
      <path d="M30 15 L34 15" stroke="#b10b1c" stroke-width="2" fill="none"/>
    </svg>
    <div class="logo-text">FENCE<span>WORKS</span></div>
  </a>
  <button class="menu-toggle" aria-label="Toggle navigation menu">
    <svg viewBox="0 0 24 24">
      <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
    </svg>
  </button>
</div>
```

### [Hero Section]
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen, direct-response
- **Tags:** dark-theme, clear-value-proposition, primary-cta
- **Reusability:** high

```html
<div class="comp-hero-mobile">
  <style>
    .comp-hero-mobile {
      --bg-color: #002a5c;
      --text-color: #ffffff;
      --btn-bg: #ffffff;
      --btn-text: #000000;
      background-color: var(--bg-color);
      color: var(--text-color);
      padding: 50px 25px 60px 25px;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      text-align: left;
    }
    .comp-hero-mobile h1 {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-size: 40px;
      font-weight: 300;
      line-height: 1.15;
      margin: 0 0 20px 0;
      letter-spacing: -0.5px;
    }
    .comp-hero-mobile p {
      font-size: 18px;
      line-height: 1.6;
      margin: 0 0 35px 0;
      font-weight: 400;
      opacity: 0.95;
    }
    .comp-hero-mobile .cta-btn {
      display: inline-block;
      background-color: var(--btn-bg);
      color: var(--btn-text);
      padding: 16px 32px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 400;
      font-size: 16px;
      text-align: center;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
  </style>
  <h1>Quality Fences,<br>Exceptional Service</h1>
  <p>Innovative Designs With Top-Quality Materials to Create Functional and Aesthetically Pleasing Fences</p>
  <a href="#" class="cta-btn">Schedule a Free Consultation</a>
</div>
```

### [Shaped Image Gallery]
- **Category:** Before/After Gallery
- **Position:** mid page
- **Conversion Function:** visual-proof
- **Tags:** custom-shapes, image-grid, visual-interest
- **Reusability:** medium

```html
<div class="comp-shaped-gallery">
  <style>
    .comp-shaped-gallery {
      --bg-color: #ffffff;
      background-color: var(--bg-color);
      padding: 40px 20px;
      display: flex;
      gap: 15px;
      align-items: flex-start;
    }
    .comp-shaped-gallery .img-wrapper {
      flex: 1;
      overflow: hidden;
      position: relative;
    }
    .comp-shaped-gallery .img-left {
      border-radius: 100px 0 100px 100px;
      height: 220px;
      margin-top: 20px;
    }
    .comp-shaped-gallery .img-right {
      border-radius: 100px 100px 100px 0;
      height: 320px;
    }
    .comp-shaped-gallery img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  </style>
  <div class="img-wrapper img-left">
    <img src="/images/gallery-farm-fence.jpg" alt="White wooden farm fence with a gate and flag">
  </div>
  <div class="img-wrapper img-right">
    <img src="/images/gallery-privacy-fence.jpg" alt="Tall wooden privacy fence in a residential yard">
  </div>
</div>
```

### [Full Width Feature Image]
- **Category:** Visual Break
- **Position:** mid page
- **Conversion Function:** visual-interest
- **Tags:** full-width-image, texture
- **Reusability:** low

```html
<div class="comp-full-width-image">
  <style>
    .comp-full-width-image {
      width: 100%;
      height: 350px;
      background-color: #f2f2f2;
      overflow: hidden;
    }
    .comp-full-width-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  </style>
  <img src="/images/feature-picket-fence.jpg" alt="Classic wooden picket fence detail">
</div>
```

### [Service Options Content]
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, navigation
- **Tags:** text-content, secondary-cta
- **Reusability:** high

```html
<div class="comp-service-options">
  <style>
    .comp-service-options {
      --bg-color: #ffffff;
      --heading-color: #000000;
      --text-color: #585858;
      --btn-bg: #b10b1c;
      --btn-text: #ffffff;
      background-color: var(--bg-color);
      padding: 60px 25px;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
    }
    .comp-service-options h2 {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-size: 35px;
      font-weight: 300;
      color: var(--heading-color);
      line-height: 1.2;
      margin: 0 0 20px 0;
      letter-spacing: -0.5px;
    }
    .comp-service-options p {
      font-size: 18px;
      line-height: 1.6;
      color: var(--text-color);
      margin: 0 0 35px 0;
    }
    .comp-service-options .cta-btn {
      display: inline-block;
      background-color: var(--btn-bg);
      color: var(--btn-text);
      padding: 16px 32px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 400;
      font-size: 16px;
      text-align: center;
    }
  </style>
  <h2>Options for Privacy, Pets, and Farms</h2>
  <p>We offer a wide variety of durable and stylish fencing options to suit your needs. Browse our style gallery to get an idea of what we can do.</p>
  <a href="#" class="cta-btn">Privacy Fence Styles</a>
</div>
```

### [Textured Call to Action]
- **Category:** Direct Response
- **Position:** below fold
- **Conversion Function:** lead-gen
- **Tags:** textured-background, centered-content, primary-cta
- **Reusability:** high

```html
<div class="comp-textured-cta">
  <style>
    .comp-textured-cta {
      --bg-base: #f5f5f5;
      --heading-color: #000000;
      --text-color: #585858;
      --btn-bg: #b10b1c;
      --btn-text: #ffffff;
      background-color: var(--bg-base);
      /* Subtle vertical line pattern to simulate light wood texture */
      background-image: repeating-linear-gradient(
        to right,
        transparent,
        transparent 15px,
        rgba(0, 0, 0, 0.03) 15px,
        rgba(0, 0, 0, 0.03) 16px
      );
      padding: 70px 25px;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      text-align: center;
    }
    .comp-textured-cta h2 {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-size: 30px;
      font-weight: 300;
      color: var(--heading-color);
      line-height: 1.3;
      margin: 0 0 20px 0;
    }
    .comp-textured-cta p {
      font-size: 18px;
      line-height: 1.6;
      color: var(--text-color);
      margin: 0 auto 35px auto;
      max-width: 500px;
    }
    .comp-textured-cta .cta-btn {
      display: inline-block;
      background-color: var(--btn-bg);
      color: var(--btn-text);
      padding: 16px 35px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 400;
      font-size: 16px;
    }
  </style>
  <h2>Let's Build Something That Lasts</h2>
  <p>Discover the difference that quality and personalized service can make. We offer a variety of fencing options to suit your needs. Contact us for a quote.</p>
  <a href="#" class="cta-btn">Request a Quote</a>
</div>
```

### [Comprehensive Footer]
- **Category:** Footer
- **Position:** bottom
- **Conversion Function:** navigation, trust-building, contact-info
- **Tags:** dark-theme, social-links, contact-details, site-map, copyright
- **Reusability:** high

```html
<div class="comp-site-footer">
  <style>
    .comp-site-footer {
      --bg-color: #002a5c;
      --text-color: #ffffff;
      --primary-accent: #b10b1c;
      --icon-accent: #094d74;
      --bottom-bg: #e6e6e6;
      --bottom-text: #585858;
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      position: relative;
    }
    .comp-site-footer .wave-divider {
      position: absolute;
      top: -1px; /* Prevent gap */
      left: 0;
      width: 100%;
      height: 60px;
      overflow: hidden;
      line-height: 0;
    }
    .comp-site-footer .wave-divider svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    .comp-site-footer .footer-inner {
      padding: 80px 25px 50px 25px;
    }
    .comp-site-footer .social-row {
      display: flex;
      gap: 15px;
      margin-bottom: 35px;
    }
    .comp-site-footer .social-link {
      color: var(--primary-accent);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-site-footer .social-link svg {
      width: 32px;
      height: 32px;
      fill: currentColor;
    }
    .comp-site-footer .contact-list {
      display: flex;
      flex-direction: column;
      gap: 20px;
      margin-bottom: 35px;
    }
    .comp-site-footer .contact-item {
      display: flex;
      align-items: flex-start;
      gap: 15px;
      font-size: 16px;
      line-height: 1.5;
    }
    .comp-site-footer .contact-item svg {
      width: 22px;
      height: 22px;
      fill: var(--icon-accent);
      flex-shrink: 0;
      margin-top: 2px;
    }
    .comp-site-footer .contact-item strong {
      font-weight: 600;
    }
    .comp-site-footer .contact-btn {
      display: inline-block;
      background-color: var(--primary-accent);
      color: #ffffff;
      padding: 14px 28px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 400;
      font-size: 16px;
      margin-bottom: 45px;
    }
    .comp-site-footer .nav-menu {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    .comp-site-footer .nav-menu a {
      color: var(--text-color);
      text-decoration: none;
      font-size: 16px;
    }
    .comp-site-footer .nav-menu a.active {
      color: var(--primary-accent);
    }
    .comp-site-footer .footer-legal {
      background-color: var(--bottom-bg);
      color: var(--bottom-text);
      padding: 25px 20px;
      text-align: center;
      font-size: 14px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 15px;
    }
    .comp-site-footer .footer-legal p {
      margin: 0;
      line-height: 1.5;
    }
    .comp-site-footer .designer-badge {
      display: inline-block;
      background-color: #333333;
      color: #ffffff;
      padding: 6px 12px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }
  </style>
  
  <div class="wave-divider">
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
      <path d="M0,0 V46.29 C150,80 300,100 600,60 C900,20 1050,40 1200,80 V0 Z" fill="#f5f5f5" opacity="0.5"></path>
      <path d="M0,0 V15.81 C150,50 300,70 600,30 C900,-10 1050,10 1200,50 V0 Z" fill="#f5f5f5"></path>
    </svg>
  </div>

  <div class="footer-inner">
    <div class="social-row">
      <a href="#" class="social-link" aria-label="Facebook">
        <svg viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
      </a>
      <a href="#" class="social-link" aria-label="Instagram">
        <svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
      </a>
    </div>

    <div class="contact-list">
      <div class="contact-item">
        <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
        <div>
          3412 Cobble St.<br>
          Nashville, TN 37211
        </div>
      </div>
      <div class="contact-item">
        <svg viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
        <div>
          (615) 422-6100
        </div>
      </div>
      <div class="contact-item">
        <svg viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
        <div>
          <strong>Mon - Fri:</strong> 8:30 AM - 4:30 PM<br>
          <strong>Sat & Sun:</strong> Closed
        </div>
      </div>
    </div>

    <a href="#" class="contact-btn">Contact Us</a>

    <nav class="nav-menu">
      <a href="#" class="active">Home</a>
      <a href="#">About Us</a>
      <a href="#">Fence Styles</a>
      <a href="#">Wood Privacy</a>
      <a href="#">Wood Picket & Farm Rail Fences</a>
      <a href="#">Vinyl Fence</a>
      <a href="#">Chainlink Fence</a>
      <a href="#">Custom Fencing</a>
      <a href="#">Staining Services</a>
      <a href="#">Projects</a>
    </nav>
  </div>

  <div class="footer-legal">
    <p>© 2026, Fenceworks of Middle TN. All Rights Reserved.</p>
    <div class="designer-badge">GODADDY DESIGN SERVICES</div>
  </div>
</div>
```

---

## Page: Nav.Png

### Vertical Navigation Menu
- **Category:** Navigation
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** vertical-menu, dark-theme, navigation-links, sidebar-menu
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-vertical-nav-menu">
  <style>
    .comp-vertical-nav-menu {
      /* Design Tokens */
      --color-bg: #002a5c;
      --color-text: #ffffff;
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      --font-size-link: 20px;
      --spacing-vertical-gap: 28px;
      --spacing-horizontal-pad: 30px;
      --spacing-container-pad: 40px;

      background-color: var(--color-bg);
      font-family: var(--font-body);
      padding: var(--spacing-container-pad) 0;
      width: 100%;
      box-sizing: border-box;
      /* Assuming this might be a sidebar or mobile menu panel */
      min-height: 100%; 
    }

    .comp-vertical-nav-menu nav {
      width: 100%;
    }

    .comp-vertical-nav-menu ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: var(--spacing-vertical-gap);
    }

    .comp-vertical-nav-menu li {
      margin: 0;
      padding: 0;
    }

    .comp-vertical-nav-menu a {
      text-decoration: none;
      color: var(--color-text);
      font-size: var(--font-size-link);
      font-weight: 400;
      display: block;
      padding: 0 var(--spacing-horizontal-pad);
      line-height: 1.2;
      transition: opacity 0.2s ease, padding-left 0.2s ease;
    }

    .comp-vertical-nav-menu a:hover,
    .comp-vertical-nav-menu a:focus {
      opacity: 0.8;
      outline: none;
      /* Optional subtle interaction */
      padding-left: calc(var(--spacing-horizontal-pad) + 4px); 
    }

    @media (max-width: 768px) {
      .comp-vertical-nav-menu {
        --font-size-link: 18px;
        --spacing-vertical-gap: 24px;
        --spacing-horizontal-pad: 20px;
        --spacing-container-pad: 30px;
      }
    }
  </style>
  
  <nav aria-label="Service Categories Navigation">
    <ul>
      <li><a href="#">Wood Privacy</a></li>
      <li><a href="#">Wood Picket & Farm Rail Fences</a></li>
      <li><a href="#">Vinyl Fence</a></li>
      <li><a href="#">Aluminum Ornamental Fences</a></li>
      <li><a href="#">Chainlink Fence</a></li>
      <li><a href="#">Custom Fencing</a></li>
    </ul>
  </nav>
</div>
```

**Design Tokens Used:**
- Colors: `--color-bg: #002a5c` (Secondary), `--color-text: #ffffff` (Neutral 100)
- Spacing: `padding: 40px 0`, `gap: 28px`, `padding: 0 30px`
- Typography: `font-family: 'Figtree'`, `font-size: 20px`, `font-weight: 400`

---

## Page: Other

```html
<div class="comp-header">
  <style>
    .comp-header {
      --bg: #ffffff;
      --text: #000000;
      --primary: #b10b1c;
      --secondary: #002a5c;
      background-color: var(--bg);
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #eee;
      font-family: system-ui, -apple-system, sans-serif;
      position: relative;
      z-index: 100;
    }
    .comp-header .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 900;
      font-size: 22px;
      color: var(--primary);
      text-transform: uppercase;
      letter-spacing: -0.5px;
      text-decoration: none;
    }
    .comp-header .logo span { 
      color: var(--text); 
    }
    .comp-header .logo-mark {
      width: 36px;
      height: 36px;
      border: 2px solid var(--primary);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      color: var(--secondary);
    }
    .comp-header .menu-toggle {
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-header .menu-toggle svg {
      width: 28px;
      height: 28px;
      fill: var(--text);
    }
  </style>
  <a href="#" class="logo">
    <div class="logo-mark">TN</div>
    FENCE<span>WORKS</span>
  </a>
  <button class="menu-toggle" aria-label="Open Menu">
    <svg viewBox="0 0 24 24">
      <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
    </svg>
  </button>
</div>
```

```html
<div class="comp-hero-mobile">
  <style>
    .comp-hero-mobile {
      --bg: #094d74;
      --text: #ffffff;
      --btn-bg: #ffffff;
      --btn-text: #000000;
      background-color: var(--bg);
      color: var(--text);
      padding: 50px 20px 60px;
      text-align: left;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
    }
    .comp-hero-mobile h1 {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-size: 36px;
      font-weight: 300;
      line-height: 1.2;
      margin: 0 0 20px 0;
    }
    .comp-hero-mobile p {
      font-size: 18px;
      line-height: 1.5;
      margin: 0 0 30px 0;
      font-weight: 400;
    }
    .comp-hero-mobile .btn {
      display: inline-block;
      background-color: var(--btn-bg);
      color: var(--btn-text);
      padding: 14px 28px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      text-align: center;
    }
  </style>
  <h1>Quality Fences, Exceptional Service</h1>
  <p>Innovative Designs With Top-Quality Materials to Create Functional and Aesthetically Pleasing Fences</p>
  <a href="#" class="btn">Schedule a Free Consultation</a>
</div>
```

```html
<div class="comp-features">
  <style>
    .comp-features {
      --primary: #b10b1c;
      --text-dark: #000000;
      --text-gray: #585858;
      --accent: #094d74;
      --bg: #ffffff;
      padding: 60px 20px;
      background-color: var(--bg);
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
    }
    .comp-features .image-grid {
      display: flex;
      gap: 15px;
      margin-bottom: 40px;
      align-items: flex-start;
    }
    .comp-features .img-col:first-child {
      flex: 0.45;
      margin-top: 40px;
    }
    .comp-features .img-col:last-child {
      flex: 0.55;
    }
    .comp-features img {
      width: 100%;
      height: auto;
      object-fit: cover;
      border-radius: 100px 0 100px 0;
      display: block;
    }
    .comp-features h2 {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-size: 32px;
      font-weight: 300;
      color: var(--text-dark);
      margin: 0 0 20px 0;
      line-height: 1.2;
    }
    .comp-features p.intro {
      font-size: 16px;
      color: var(--text-gray);
      line-height: 1.6;
      margin: 0 0 40px 0;
    }
    .comp-features .feature-item {
      display: flex;
      gap: 20px;
      margin-bottom: 30px;
      align-items: flex-start;
    }
    .comp-features .feature-icon {
      flex-shrink: 0;
      width: 45px;
      height: 45px;
      color: var(--accent);
    }
    .comp-features .feature-icon svg {
      width: 100%;
      height: 100%;
      fill: currentColor;
    }
    .comp-features .feature-text h3 {
      font-size: 20px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 8px 0;
    }
    .comp-features .feature-text p {
      font-size: 15px;
      color: var(--text-gray);
      margin: 0;
      line-height: 1.5;
    }
    .comp-features .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 15px 30px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      margin-top: 10px;
    }
  </style>
  <div class="image-grid">
    <div class="img-col">
      <img src="/images/fence-farm.jpg" alt="Farm style fence" style="aspect-ratio: 3/4;" />
    </div>
    <div class="img-col">
      <img src="/images/fence-wood.jpg" alt="Wood privacy fence" style="aspect-ratio: 3/4;" />
    </div>
  </div>
  <h2>Tailored Fence Solutions</h2>
  <p class="intro">At [Company Name] of [City], we believe a fence should be more than just a boundary—it should reflect your style, enhance your property, and deliver peace of mind.</p>
  
  <div class="feature-item">
    <div class="feature-icon">
      <svg viewBox="0 0 24 24"><path d="M12 2L8 6h3v5H6V8L2 12l4 4v-3h5v5H8l4 4 4-4h-3v-5h5v3l4-4-4-4v3h-5V6h3L12 2z"/></svg>
    </div>
    <div class="feature-text">
      <h3>Personalized Approach</h3>
      <p>Tailored to your specific vision.</p>
    </div>
  </div>

  <div class="feature-item">
    <div class="feature-icon">
      <svg viewBox="0 0 24 24"><path d="M22.7 14.3L21.7 15.3 19.4 13 20.4 12C21 11.4 22 11.4 22.7 12 23.3 12.6 23.3 13.6 22.7 14.3ZM18.7 13.7L19.7 14.7 10.4 24 6 24 6 19.6 15.3 10.3 16.3 11.3 7.4 20.2 8.8 21.6 18.7 11.7 17.3 10.3 18.7 8.9 21.1 11.3 18.7 13.7ZM2 4H14V6H2V4ZM2 8H10V10H2V8ZM2 12H6V14H2V12Z"/></svg>
    </div>
    <div class="feature-text">
      <h3>Superior Craftsmanship</h3>
      <p>Exceptional craftsmanship on every project.</p>
    </div>
  </div>

  <div class="feature-item">
    <div class="feature-icon">
      <svg viewBox="0 0 24 24"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2M12 5.82L10.18 9.5L6.14 10.09L9.09 12.95L8.36 16.95L12 15.04L15.64 16.95L14.91 12.95L17.86 10.09L13.82 9.5L12 5.82Z"/></svg>
    </div>
    <div class="feature-text">
      <h3>Customer Satisfaction</h3>
      <p>Commitment to exceeding expectations.</p>
    </div>
  </div>

  <a href="#" class="btn">Learn More About Us</a>
</div>
```

```html
<div class="comp-trust">
  <style>
    .comp-trust {
      --primary: #b10b1c;
      --text-dark: #000000;
      --text-gray: #585858;
      --bg: #f5f5f5;
      padding: 60px 20px;
      background-color: var(--bg);
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
    }
    .comp-trust img {
      width: 100%;
      height: auto;
      object-fit: cover;
      border-radius: 100px 0 100px 0;
      margin-bottom: 30px;
      display: block;
    }
    .comp-trust h2 {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-size: 32px;
      font-weight: 300;
      color: var(--text-dark);
      margin: 0 0 20px 0;
      line-height: 1.2;
    }
    .comp-trust p {
      font-size: 16px;
      color: var(--text-gray);
      line-height: 1.6;
      margin: 0 0 30px 0;
    }
    .comp-trust .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 15px 30px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
    }
  </style>
  <img src="/images/worker-installing-fence.jpg" alt="Worker installing a metal fence" />
  <h2>Building Trust, One Fence at a Time</h2>
  <p>With over 20 years of combined experience and a strong local presence in Central Tennessee for the past 3 years, our team blends innovative design, premium materials, and skilled craftsmanship to deliver fences that are both functional and beautiful.</p>
  <a href="#" class="btn">Browse Fence Styles</a>
</div>
```

```html
<div class="comp-stand-out">
  <style>
    .comp-stand-out {
      --bg-overlay: rgba(0, 0, 0, 0.65);
      --text: #ffffff;
      --btn-bg: #ffffff;
      --btn-text: #000000;
      position: relative;
      padding: 80px 20px;
      text-align: center;
      color: var(--text);
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      background-image: url('/images/wood-fence-background.jpg');
      background-size: cover;
      background-position: center;
    }
    .comp-stand-out::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background-color: var(--bg-overlay);
      z-index: 1;
    }
    .comp-stand-out .content {
      position: relative;
      z-index: 2;
    }
    .comp-stand-out h2 {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-size: 32px;
      font-weight: 300;
      margin: 0 0 20px 0;
      line-height: 1.2;
    }
    .comp-stand-out p {
      font-size: 16px;
      line-height: 1.6;
      margin: 0 0 30px 0;
    }
    .comp-stand-out .btn {
      display: inline-block;
      background-color: var(--btn-bg);
      color: var(--btn-text);
      padding: 15px 30px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
    }
  </style>
  <div class="content">
    <h2>Why Our Fences Stand Out</h2>
    <p>Choosing [Company Name] of [City] means choosing excellence. As a custom fence builder in [City], we specialize in crafting fencing solutions that are as unique as the homes and businesses we serve.</p>
    <a href="#" class="btn">Browse Our Work</a>
  </div>
</div>
```

```html
<div class="comp-options">
  <style>
    .comp-options {
      --primary: #b10b1c;
      --text-dark: #000000;
      --text-gray: #585858;
      --bg: #ffffff;
      padding: 60px 20px;
      background-color: var(--bg);
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
    }
    .comp-options img {
      width: 100%;
      height: auto;
      object-fit: cover;
      border-radius: 100px 0 100px 0;
      margin-bottom: 30px;
      display: block;
    }
    .comp-options h2 {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-size: 32px;
      font-weight: 300;
      color: var(--text-dark);
      margin: 0 0 20px 0;
      line-height: 1.2;
    }
    .comp-options p {
      font-size: 16px;
      color: var(--text-gray);
      line-height: 1.6;
      margin: 0 0 30px 0;
    }
    .comp-options .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 15px 30px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
    }
  </style>
  <img src="/images/wood-privacy-fence-yard.jpg" alt="Wood privacy fence in a backyard" />
  <h2>Options for Privacy, Pets, and Farms</h2>
  <p>We offer a wide variety of durable and stylish fencing options to suit your needs. Browse our style gallery to get an idea of what we can do.</p>
  <a href="#" class="btn">Privacy Fence Styles</a>
</div>
```

```html
<div class="comp-cta-map">
  <style>
    .comp-cta-map {
      --primary: #b10b1c;
      --text-dark: #000000;
      --text-gray: #585858;
      --bg: #f9f9f9;
      background-color: var(--bg);
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      text-align: center;
      background-image: url('data:image/svg+xml;utf8,<svg width="20" height="20" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="20" fill="%23f9f9f9"/><path d="M0 10h20M10 0v20" stroke="%23f0f0f0" stroke-width="1"/></svg>');
    }
    .comp-cta-map .content {
      padding: 60px 20px;
    }
    .comp-cta-map h2 {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-size: 32px;
      font-weight: 300;
      color: var(--text-dark);
      margin: 0 0 20px 0;
      line-height: 1.2;
    }
    .comp-cta-map p {
      font-size: 16px;
      color: var(--text-gray);
      line-height: 1.6;
      margin: 0 0 30px 0;
    }
    .comp-cta-map .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 15px 30px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
    }
    .comp-cta-map .map-container {
      width: 100%;
      height: 350px;
      background-color: #e5e3df;
      position: relative;
    }
    .comp-cta-map .map-container img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  </style>
  <div class="content">
    <h2>Let's Build Something That Lasts</h2>
    <p>Discover the difference that quality and personalized service can make. We offer a variety of fencing options to suit your needs. Contact us for a quote.</p>
    <a href="#" class="btn">Request a Quote</a>
  </div>
  <div class="map-container">
    <img src="/images/google-map-embed.jpg" alt="Map showing service area in Central Tennessee" />
  </div>
</div>
```

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg: #002a5c;
      --text: #ffffff;
      --primary: #b10b1c;
      --accent: #094d74;
      --bottom-bg: #e6e6e6;
      --bottom-text: #585858;
      background-color: var(--bg);
      color: var(--text);
      padding: 50px 20px 0;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
    }
    .comp-footer .socials {
      display: flex;
      gap: 15px;
      margin-bottom: 30px;
    }
    .comp-footer .socials a {
      color: var(--primary);
      width: 28px;
      height: 28px;
      display: block;
    }
    .comp-footer .socials svg {
      width: 100%;
      height: 100%;
      fill: currentColor;
    }
    .comp-footer .contact-info {
      margin-bottom: 30px;
    }
    .comp-footer .contact-item {
      display: flex;
      gap: 15px;
      margin-bottom: 15px;
      align-items: flex-start;
      font-size: 16px;
      line-height: 1.5;
    }
    .comp-footer .contact-icon {
      color: var(--accent);
      width: 20px;
      height: 20px;
      flex-shrink: 0;
      margin-top: 2px;
    }
    .comp-footer .contact-icon svg {
      width: 100%;
      height: 100%;
      fill: currentColor;
    }
    .comp-footer .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 14px 30px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      margin-bottom: 40px;
    }
    .comp-footer .links-grid {
      display: flex;
      flex-direction: column;
      gap: 15px;
      margin-bottom: 40px;
    }
    .comp-footer .links-grid a {
      color: var(--text);
      text-decoration: none;
      font-size: 16px;
    }
    .comp-footer .links-grid a.active {
      color: var(--primary);
    }
    .comp-footer .bottom-bar {
      background-color: var(--bottom-bg);
      color: var(--bottom-text);
      padding: 30px 20px;
      text-align: center;
      margin: 0 -20px;
      font-size: 14px;
    }
    .comp-footer .bottom-logo {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-weight: 900;
      font-size: 22px;
      color: var(--primary);
      text-transform: uppercase;
      margin-bottom: 15px;
      letter-spacing: -0.5px;
    }
    .comp-footer .bottom-logo span { color: #000; }
    .comp-footer .bottom-logo .logo-mark {
      width: 36px;
      height: 36px;
      border: 2px solid var(--primary);
      border-

---

## Page: Portfolio

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** mobile-responsive, sticky-bar, tap-to-call
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #b10b1c;
      --secondary: #002a5c;
      --accent: #094d74;
      --text-main: #585858;
      --text-dark: #000000;
      --bg-white: #ffffff;
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      --font-heading: 'Montserrat', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-white);
      font-family: var(--font-body);
      border-bottom: 1px solid #e6e6e6;
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .comp-header-nav .header-container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .comp-header-nav .logo-area {
      display: flex;
      align-items: center;
      text-decoration: none;
    }

    .comp-header-nav .logo-image {
      height: 40px;
      width: auto;
    }

    .comp-header-nav .nav-links {
      display: none;
    }

    .comp-header-nav .contact-area {
      display: none;
    }

    .comp-header-nav .mobile-menu-btn {
      display: block;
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

    @media (min-width: 1024px) {
      .comp-header-nav .mobile-menu-btn {
        display: none;
      }

      .comp-header-nav .nav-links {
        display: flex;
        gap: 30px;
        align-items: center;
      }

      .comp-header-nav .nav-link {
        text-decoration: none;
        color: var(--text-main);
        font-size: 16px;
        font-weight: 400;
        transition: color 0.3s ease;
        display: flex;
        align-items: center;
        gap: 5px;
      }

      .comp-header-nav .nav-link:hover,
      .comp-header-nav .nav-link.active {
        color: var(--accent);
      }

      .comp-header-nav .nav-link svg {
        width: 12px;
        height: 12px;
        fill: currentColor;
      }

      .comp-header-nav .contact-area {
        display: flex;
        align-items: center;
        gap: 20px;
      }

      .comp-header-nav .phone-link {
        text-decoration: none;
        color: var(--text-main);
        font-size: 16px;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .comp-header-nav .phone-link svg {
        width: 16px;
        height: 16px;
        fill: var(--accent);
      }

      .comp-header-nav .btn-primary {
        background-color: var(--primary);
        color: var(--bg-white);
        text-decoration: none;
        padding: 12px 24px;
        border-radius: 50px;
        font-weight: 600;
        font-size: 15px;
        transition: background-color 0.3s ease;
      }

      .comp-header-nav .btn-primary:hover {
        background-color: #8c0815;
      }
    }
  </style>

  <header class="header-container">
    <a href="#" class="logo-area">
      <img src="/images/logo-placeholder.png" alt="[Company Name] Logo" class="logo-image" style="background-color: #f2f2f2; padding: 5px; border-radius: 4px;">
    </a>

    <nav class="nav-links">
      <a href="#" class="nav-link">About Us</a>
      <a href="#" class="nav-link">
        Fence Styles
        <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
      </a>
      <a href="#" class="nav-link">Staining Services</a>
      <a href="#" class="nav-link active">Projects</a>
    </nav>

    <div class="contact-area">
      <a href="tel:[Phone]" class="phone-link">
        <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
        [Phone]
      </a>
      <a href="#" class="btn-primary">Contact Us</a>
    </div>

    <button class="mobile-menu-btn" aria-label="Toggle Menu">
      <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
    </button>
  </header>
</div>
```

### Portfolio Grid Section
- **Category:** Before/After Gallery
- **Position:** mid page
- **Conversion Function:** social-proof, credibility
- **Tags:** project-gallery, filterable-grid, image-cards
- **Reusability:** high

```html
<div class="comp-portfolio-grid-section">
  <style>
    .comp-portfolio-grid-section {
      --primary: #b10b1c;
      --accent: #094d74;
      --text-main: #585858;
      --text-dark: #000000;
      --bg-light: #f2f2f2;
      --bg-white: #ffffff;
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      --font-heading: 'Montserrat', system-ui, -apple-system, sans-serif;
      
      padding: 60px 20px;
      background-color: var(--bg-white);
      font-family: var(--font-body);
    }

    .comp-portfolio-grid-section .container {
      max-width: 1280px;
      margin: 0 auto;
    }

    .comp-portfolio-grid-section .section-header {
      text-align: center;
      margin-bottom: 40px;
    }

    .comp-portfolio-grid-section .section-title {
      font-family: var(--font-heading);
      font-size: 40px;
      font-weight: 300;
      color: var(--text-dark);
      line-height: 1.2;
      margin: 0 0 30px 0;
    }

    .comp-portfolio-grid-section .filters {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
      margin-bottom: 40px;
    }

    .comp-portfolio-grid-section .filter-btn {
      background-color: var(--bg-light);
      color: var(--text-main);
      border: none;
      padding: 10px 20px;
      font-size: 15px;
      cursor: pointer;
      transition: all 0.3s ease;
      font-family: var(--font-body);
    }

    .comp-portfolio-grid-section .filter-btn.active {
      background-color: var(--accent);
      color: var(--bg-white);
    }

    .comp-portfolio-grid-section .filter-btn:hover:not(.active) {
      background-color: #e6e6e6;
    }

    .comp-portfolio-grid-section .project-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }

    @media (min-width: 768px) {
      .comp-portfolio-grid-section .project-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (min-width: 1024px) {
      .comp-portfolio-grid-section .project-grid {
        grid-template-columns: repeat(4, 1fr);
      }
    }

    .comp-portfolio-grid-section .project-card {
      position: relative;
      aspect-ratio: 3/4;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding: 30px;
      color: var(--bg-white);
      text-decoration: none;
      background-color: #333; /* Fallback */
    }

    .comp-portfolio-grid-section .project-card img.bg-img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 1;
      transition: transform 0.5s ease;
    }

    .comp-portfolio-grid-section .project-card:hover img.bg-img {
      transform: scale(1.05);
    }

    .comp-portfolio-grid-section .project-card::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      z-index: 2;
    }

    .comp-portfolio-grid-section .card-content {
      position: relative;
      z-index: 3;
      display: flex;
      flex-direction: column;
      height: 100%;
      justify-content: space-between;
    }

    .comp-portfolio-grid-section .card-title {
      font-family: var(--font-heading);
      font-size: 22px;
      font-weight: 300;
      margin: 0 0 15px 0;
      line-height: 1.3;
    }

    .comp-portfolio-grid-section .card-desc {
      font-size: 15px;
      line-height: 1.6;
      margin: 0 0 20px 0;
      flex-grow: 1;
      display: flex;
      align-items: center;
    }

    .comp-portfolio-grid-section .read-more {
      font-size: 15px;
      text-transform: uppercase;
      letter-spacing: 1px;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      margin-top: auto;
    }

    .comp-portfolio-grid-section .read-more::after {
      content: '→';
      font-size: 18px;
    }
  </style>

  <section class="container">
    <div class="section-header">
      <h1 class="section-title">Explore Finished Projects<br>of All Kinds</h1>
      
      <div class="filters">
        <button class="filter-btn active">All Projects</button>
        <button class="filter-btn">Metal Fences</button>
        <button class="filter-btn">Mixed Material Fences</button>
        <button class="filter-btn">Vinyl Fences</button>
        <button class="filter-btn">Wood Fences</button>
      </div>
    </div>

    <div class="project-grid">
      <!-- Card 1 -->
      <a href="#" class="project-card">
        <img src="/images/project-vinyl-1.jpg" alt="White vinyl privacy fence" class="bg-img" style="background-color: #5a6b5d;">
        <div class="card-content">
          <h3 class="card-title">6' tall white vinyl privacy fence in [City]</h3>
          <p class="card-desc">Beautiful 6' tall Tuscaloosa white vinyl privacy fence we just finished up in the Sawgrass ...</p>
          <span class="read-more">Read More</span>
        </div>
      </a>

      <!-- Card 2 -->
      <a href="#" class="project-card">
        <img src="/images/project-wood-gate.jpg" alt="Wood driveway gate" class="bg-img" style="background-color: #7a7a7a;">
        <div class="card-content">
          <h3 class="card-title">Wood driveway gate in [City]</h3>
          <p class="card-desc">Here's one of our latest driveway gates! We built this double gate in the Stacy ...</p>
          <span class="read-more">Read More</span>
        </div>
      </a>

      <!-- Card 3 -->
      <a href="#" class="project-card">
        <img src="/images/project-vinyl-2.jpg" alt="White vinyl privacy fence" class="bg-img" style="background-color: #6b7a6b;">
        <div class="card-content">
          <h3 class="card-title">6' tall white vinyl privacy fence</h3>
          <p class="card-desc">These customers in [City] are now the envy of the neighborhood with their beautiful new ...</p>
          <span class="read-more">Read More</span>
        </div>
      </a>

      <!-- Card 4 -->
      <a href="#" class="project-card">
        <img src="/images/project-custom.jpg" alt="Custom horizontal deck board fence" class="bg-img" style="background-color: #5c5c5c;">
        <div class="card-content">
          <h3 class="card-title">Custom project spotlight!</h3>
          <p class="card-desc">We're not sure who is more excited about this gorgeous horizontal deck board fence that ...</p>
          <span class="read-more">Read More</span>
        </div>
      </a>

      <!-- Card 5 -->
      <a href="#" class="project-card">
        <img src="/images/project-metal-frame.jpg" alt="Metal gate frame" class="bg-img" style="background-color: #8a8a8a;">
        <div class="card-content">
          <h3 class="card-title">What are 'metal frames', exactly?</h3>
          <p class="card-desc">We offer metal gate frames as an add-on for all of our wooden gates. Today ...</p>
          <span class="read-more">Read More</span>
        </div>
      </a>

      <!-- Card 6 -->
      <a href="#" class="project-card">
        <img src="/images/project-patio.jpg" alt="Black metal fence enclosing patio" class="bg-img" style="background-color: #4a4a4a;">
        <div class="card-content">
          <h3 class="card-title">Close in your back porch or patio!</h3>
          <p class="card-desc">We did this small job in [City] to help a customer enclose her outdoor patio. ...</p>
          <span class="read-more">Read More</span>
        </div>
      </a>
    </div>
  </section>
</div>
```

### Call to Action Section
- **Category:** Call to Action
- **Position:** below fold
- **Conversion Function:** lead-gen
- **Tags:** direct-response
- **Reusability:** high

```html
<div class="comp-cta-section">
  <style>
    .comp-cta-section {
      --primary: #b10b1c;
      --text-main: #585858;
      --text-dark: #000000;
      --bg-light: #f9f9f9; /* Using a very light gray to simulate the subtle texture */
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      --font-heading: 'Montserrat', system-ui, -apple-system, sans-serif;
      
      padding: 80px 20px;
      background-color: var(--bg-light);
      text-align: center;
      font-family: var(--font-body);
      /* Adding a subtle linear gradient to mimic the slight texture variation */
      background-image: linear-gradient(to bottom, #f5f5f5, #f0f0f0);
    }

    .comp-cta-section .container {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-cta-section h2 {
      font-family: var(--font-heading);
      font-size: 35px;
      font-weight: 300;
      color: var(--text-dark);
      margin: 0 0 20px 0;
      line-height: 1.2;
    }

    .comp-cta-section p {
      font-size: 18px;
      color: var(--text-main);
      line-height: 1.6;
      margin: 0 0 30px 0;
    }

    .comp-cta-section .btn-primary {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      text-decoration: none;
      padding: 15px 35px;
      border-radius: 50px;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.3s ease;
    }

    .comp-cta-section .btn-primary:hover {
      background-color: #8c0815;
    }

    @media (max-width: 768px) {
      .comp-cta-section {
        padding: 60px 20px;
      }
      .comp-cta-section h2 {
        font-size: 28px;
      }
      .comp-cta-section p {
        font-size: 16px;
      }
    }
  </style>

  <section class="container">
    <h2>Let's Build Something That Lasts</h2>
    <p>Discover the difference that quality and personalized service can make. We offer a variety of fencing options to suit your needs. Contact us for a quote.</p>
    <a href="#" class="btn-primary">Request a Quote</a>
  </section>
</div>
```

### Map Section
- **Category:** Location Map
- **Position:** below fold
- **Conversion Function:** local-seo, trust-building
- **Tags:** full-width
- **Reusability:** medium

```html
<div class="comp-map-section">
  <style>
    .comp-map-section {
      width: 100%;
      height: 400px;
      background-color: #e5e3df; /* Google maps default bg color */
      position: relative;
      overflow: hidden;
    }

    .comp-map-section img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }
    
    @media (max-width: 768px) {
      .comp-map-section {
        height: 300px;
      }
    }
  </style>

  <!-- Using a placeholder image that represents a map -->
  <img src="/images/map-placeholder.jpg" alt="Service Area Map" style="background: url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" viewBox=\"0 0 100 100\" preserveAspectRatio=\"none\"><rect width=\"100\" height=\"100\" fill=\"%23e5e3df\"/><path d=\"M0,50 Q25,30 50,50 T100,50\" stroke=\"%23ffffff\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"50\" cy=\"50\" r=\"3\" fill=\"%23ea4335\"/></svg>') center/cover;">
</div>
```

### Footer Section
- **Category:** Footer
- **Position:** bottom
- **Conversion Function:** navigation, direct-response
- **Tags:** dark-theme, multi-column
- **Reusability:** high

```html
<div class="comp-footer-section">
  <style>
    .comp-footer-section {
      --primary: #b10b1c;
      --secondary: #002a5c;
      --text-light: #ffffff;
      --bg-subfooter: #f2f2f2;
      --text-subfooter: #585858;
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-body);
    }

    .comp-footer-section .main-footer {
      background-color: var(--secondary);
      color: var(--text-light);
      padding: 60px 20px;
    }

    .comp-footer-section .container {
      max-width: 1280px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr;
      gap: 40px;
    }

    @media (min-width: 768px) {
      .comp-footer-section .container {
        grid-template-columns: 1fr 1fr 1fr;
        gap: 60px;
      }
    }

    .comp-footer-section .footer-col {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .comp-footer-section .social-icons {
      display: flex;
      gap: 15px;
      margin-bottom: 10px;
    }

    .comp-footer-section .social-icons a {
      color: var(--primary);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .comp-footer-section .social-icons svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }

    .comp-footer-section .contact-info {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .comp-footer-section .info-item {
      display: flex;
      align-items: flex-start;
      gap: 15px;
      font-size: 15px;
      line-height: 1.5;
    }

    .comp-footer-section .info-item svg {
      width: 20px;
      height: 20px;
      fill: var(--accent); /* Using a darker blue/accent for icons if needed, but screenshot shows them as a muted color, let's use a slightly transparent white or accent */
      fill: #094d74;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .comp-footer-section .btn-primary {
      display: inline-block;
      background-color: var(--primary);
      color: var(--text-light);
      text-decoration: none;
      padding: 12px 30px;
      border-radius: 50px;
      font-weight: 600;
      font-size: 15px;
      text-align: center;
      width: fit-content;
      margin-top: 10px;
      transition: background-color 0.3s ease;
    }

    .comp-footer-section .btn-primary:hover {
      background-color: #8c0815;
    }

    .comp-footer-section .footer-links {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .comp-footer-section .footer-links a {
      color: var(--text-light);
      text-decoration: none;
      font-size: 15px;
      transition: opacity 0.3s ease;
    }
    
    .comp-footer-section .footer-links a.highlight {
      color: var(--primary);
    }

    .comp-footer-section .footer-links a:hover {
      opacity: 0.8;
    }

    .comp-footer-section .sub-footer {
      background-color: var(--bg-subfooter);
      padding: 30px 20px;
      text-align: center;
    }

    .comp-footer-section .sub-footer-container {
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
    }

    @media (min-width: 768px) {
      .comp-footer-section .sub-footer-container {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
      }
    }

    .comp-footer-section .footer-logo {
      height: 30px;
      width: auto;
    }

    .comp-footer-section .copyright {
      color: var(--text-subfooter);
      font-size: 14px;
    }

    .comp-footer-section .designer-logo {
      height: 25px;
      width: auto;
      opacity: 0.7;
    }
  </style>

  <footer class="main-footer">
    <div class="container">
      <!-- Column 1 -->
      <div class="footer-col">
        <div class="social-icons">
          <a href="#" aria-label="Facebook">
            <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
          </a>
          <a href="#" aria-label="Instagram">
            <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </a>
        </div>
        
        <div class="contact-info">
          <div class="info-item">
            <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <div>
              3412 Cobble St.<br>
              [City], TN 37211
            </div>
          </div>
          <div class="info-item">
            <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
            <div>[Phone]</div>
          </div>
          <div class="info-item">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <div>
              <strong>Mon - Fri:</strong> 8:30 AM - 4:30 PM<br>
              <strong>Sat & Sun:</strong> Closed
            </div>
          </div>
        </div>

        <a href="#" class="btn-primary">Contact Us</a>
      </div>

      <!-- Column 2 -->
      <div class="footer-col">
        <ul class="footer-links">
          <li><a href="#">Wood Privacy</a></li>
          <li><a href="#">Wood Picket & Farm Rail Fences</a></li>
          <li><a href="#">Vinyl Fence</a></li>
          <li><a href="#">Aluminum Ornamental Fences</a></li>
          <li><a href="#">Chainlink Fence</a></li>
          <li><a href="#">Custom Fencing</a></li>
        </ul>
      </div>

      <!-- Column 3 -->
      <div class="footer-col">
        <ul class="footer-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Staining Services</a></li>
          <li><a href="#" class="highlight">Projects</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </div>
    </div>
  </footer>

  <div class="sub-footer">
    <div class="sub-footer-container">
      <div class="copyright">
        © 2026, [Company Name] of Middle TN. All Rights Reserved.
      </div>
      <img src="/images/logo-placeholder.png" alt="[Company Name] Logo" class="footer-logo" style="background-color: #fff; padding: 2px; border-radius: 2px;">
      <img src="/images/godaddy-logo-placeholder.png" alt="Website Design Services" class="designer-logo" style="background-color: #333; padding: 5px;">
    </div>
  </div>
</div>
```

---

## Page: Privacy

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #b10b1c;
      --text-dark: #000000;
      --text-light: #585858;
      --bg-white: #ffffff;
      --border-color: #e6e6e6;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      background: var(--bg-white);
      border-bottom: 1px solid var(--border-color);
      padding: 15px 5%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
      z-index: 100;
    }
    .comp-header-nav .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-weight: 900;
      font-size: 24px;
      color: var(--text-dark);
      text-decoration: none;
    }
    .comp-header-nav .logo svg {
      height: 40px;
      width: auto;
    }
    .comp-header-nav .nav-links {
      display: flex;
      gap: 30px;
    }
    .comp-header-nav .nav-links a {
      text-decoration: none;
      color: var(--text-light);
      font-size: 16px;
      font-weight: 400;
      transition: color 0.3s;
    }
    .comp-header-nav .nav-links a:hover {
      color: var(--primary);
    }
    .comp-header-nav .nav-links a.active {
      color: var(--primary);
    }
    .comp-header-nav .right-actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-header-nav .phone {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-light);
      text-decoration: none;
      font-size: 16px;
      font-weight: 600;
    }
    .comp-header-nav .phone svg {
      width: 18px;
      height: 18px;
      fill: var(--text-light);
    }
    .comp-header-nav .btn-contact {
      background-color: var(--primary);
      color: #ffffff;
      padding: 10px 24px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.3s;
    }
    .comp-header-nav .btn-contact:hover {
      background-color: #8a0815;
    }
    .comp-header-nav .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
    }
    .comp-header-nav .mobile-menu-btn svg {
      width: 24px;
      height: 24px;
      fill: var(--text-dark);
    }
    @media (max-width: 1024px) {
      .comp-header-nav .nav-links,
      .comp-header-nav .right-actions {
        display: none;
      }
      .comp-header-nav .mobile-menu-btn {
        display: block;
      }
    }
  </style>
  <a href="#" class="logo">
    <svg viewBox="0 0 150 40" width="150" height="40">
      <rect width="150" height="40" fill="#f2f2f2" rx="4"/>
      <text x="75" y="25" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#b10b1c">FENCE PROS</text>
    </svg>
  </a>
  <nav class="nav-links">
    <a href="#">About Us</a>
    <a href="#" class="active">Fence Styles ▾</a>
    <a href="#">Staining Services</a>
    <a href="#">Projects</a>
  </nav>
  <div class="right-actions">
    <a href="tel:5551234567" class="phone">
      <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
      (555) 123-4567
    </a>
    <a href="#" class="btn-contact">Contact Us</a>
  </div>
  <button class="mobile-menu-btn" aria-label="Open Menu">
    <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
  </button>
</div>
```

```html
<div class="comp-hero-banner">
  <style>
    .comp-hero-banner {
      --bg-color: #002a5c;
      --text-color: #ffffff;
      display: flex;
      height: 200px;
      width: 100%;
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
    }
    .comp-hero-banner .text-container {
      flex: 1;
      background-color: var(--bg-color);
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding-right: 5%;
    }
    .comp-hero-banner h1 {
      color: var(--text-color);
      font-size: 40px;
      font-weight: 300;
      margin: 0;
      letter-spacing: 1px;
    }
    .comp-hero-banner .image-container {
      flex: 1;
      background-image: url('https://images.unsplash.com/photo-1584472282946-e8f315243b7f?auto=format&fit=crop&w=1200&q=80');
      background-size: cover;
      background-position: center;
    }
    @media (max-width: 768px) {
      .comp-hero-banner {
        flex-direction: column;
        height: auto;
      }
      .comp-hero-banner .text-container {
        justify-content: center;
        padding: 40px 20px;
        text-align: center;
      }
      .comp-hero-banner .image-container {
        height: 200px;
        width: 100%;
      }
    }
  </style>
  <div class="text-container">
    <h1>Wood Privacy</h1>
  </div>
  <div class="image-container"></div>
</div>
```

```html
<div class="comp-intro-text">
  <style>
    .comp-intro-text {
      --bg-color: #f2f2f2;
      --text-dark: #000000;
      --text-light: #585858;
      background-color: var(--bg-color);
      padding: 80px 20px;
      text-align: center;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
    }
    .comp-intro-text .container {
      max-width: 1000px;
      margin: 0 auto;
    }
    .comp-intro-text h2 {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-size: 40px;
      font-weight: 300;
      color: var(--text-dark);
      margin-top: 0;
      margin-bottom: 20px;
    }
    .comp-intro-text p {
      font-size: 18px;
      line-height: 1.6;
      color: var(--text-light);
      margin: 0;
    }
    @media (max-width: 768px) {
      .comp-intro-text {
        padding: 50px 20px;
      }
      .comp-intro-text h2 {
        font-size: 32px;
      }
      .comp-intro-text p {
        font-size: 16px;
      }
    }
  </style>
  <div class="container">
    <h2>Fences Built to Last</h2>
    <p>At [Company Name], Enhance your home's privacy and security with our customizable wood privacy fences, available in a variety of styles to complement your outdoor space. Explore a wide range of wood privacy fence styles, available in pressure-treated pine or cedar, each offering unique design options like hidden or exposed posts, varying picket spacing, and customizable tops, ensuring both durability and aesthetic appeal. Most of the styles above are also available in the 4' Picket section.</p>
  </div>
</div>
```

```html
<div class="comp-gallery-grid">
  <style>
    .comp-gallery-grid {
      --text-dark: #000000;
      background-color: #ffffff;
      padding: 80px 5%;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
    }
    .comp-gallery-grid h2 {
      text-align: center;
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-size: 40px;
      font-weight: 300;
      color: var(--text-dark);
      margin-top: 0;
      margin-bottom: 50px;
    }
    .comp-gallery-grid .grid-3-col {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      margin-bottom: 20px;
    }
    .comp-gallery-grid .grid-2-col {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
      margin-bottom: 20px;
    }
    .comp-gallery-grid .gallery-item {
      position: relative;
      overflow: hidden;
      aspect-ratio: 3/4;
      background-color: #eee;
    }
    .comp-gallery-grid .grid-2-col .gallery-item {
      aspect-ratio: 4/3;
    }
    .comp-gallery-grid .gallery-item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.3s ease;
    }
    .comp-gallery-grid .gallery-item:hover img {
      transform: scale(1.05);
    }
    .comp-gallery-grid .gallery-item .overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.15);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      text-align: center;
      pointer-events: none;
    }
    .comp-gallery-grid .gallery-item h3 {
      color: #ffffff;
      font-size: 24px;
      font-weight: 400;
      margin: 0;
      text-shadow: 2px 2px 6px rgba(0,0,0,0.8);
    }
    @media (max-width: 1024px) {
      .comp-gallery-grid .grid-3-col,
      .comp-gallery-grid .grid-2-col {
        grid-template-columns: repeat(2, 1fr);
      }
      .comp-gallery-grid .gallery-item,
      .comp-gallery-grid .grid-2-col .gallery-item {
        aspect-ratio: 1/1;
      }
    }
    @media (max-width: 768px) {
      .comp-gallery-grid .grid-3-col,
      .comp-gallery-grid .grid-2-col {
        grid-template-columns: 1fr;
      }
      .comp-gallery-grid h2 {
        font-size: 32px;
      }
      .comp-gallery-grid .gallery-item,
      .comp-gallery-grid .grid-2-col .gallery-item {
        aspect-ratio: 4/3;
      }
    }
  </style>
  <h2>Wood Privacy Options</h2>
  
  <div class="grid-3-col">
    <div class="gallery-item">
      <img src="https://images.unsplash.com/photo-1584472282946-e8f315243b7f?auto=format&fit=crop&w=600&q=80" alt="Dog Ear Privacy Fence">
      <div class="overlay">
        <h3>Dog Ear Privacy Fence</h3>
      </div>
    </div>
    <div class="gallery-item">
      <img src="https://images.unsplash.com/photo-1584472282946-e8f315243b7f?auto=format&fit=crop&w=600&q=80" alt="Cap Top Privacy Fence with Hidden Posts">
      <div class="overlay">
        <h3>Cap Top Privacy Fence<br>with Hidden Posts</h3>
      </div>
    </div>
    <div class="gallery-item">
      <img src="https://images.unsplash.com/photo-1584472282946-e8f315243b7f?auto=format&fit=crop&w=600&q=80" alt="Cap Top Privacy Fence with Exposed Posts">
      <div class="overlay">
        <h3>Cap Top Privacy Fence<br>with Exposed Posts</h3>
      </div>
    </div>
    <div class="gallery-item">
      <img src="https://images.unsplash.com/photo-1584472282946-e8f315243b7f?auto=format&fit=crop&w=600&q=80" alt="Deck Board Privacy">
      <div class="overlay">
        <h3>Deck Board Privacy</h3>
      </div>
    </div>
    <div class="gallery-item">
      <img src="https://images.unsplash.com/photo-1584472282946-e8f315243b7f?auto=format&fit=crop&w=600&q=80" alt="Scalloped Privacy Fence">
      <div class="overlay">
        <h3>Scalloped Privacy Fence</h3>
      </div>
    </div>
    <div class="gallery-item">
      <img src="https://images.unsplash.com/photo-1584472282946-e8f315243b7f?auto=format&fit=crop&w=600&q=80" alt="Arched Privacy Fence">
      <div class="overlay">
        <h3>Arched Privacy Fence</h3>
      </div>
    </div>
  </div>

  <div class="grid-2-col">
    <div class="gallery-item">
      <img src="https://images.unsplash.com/photo-1584472282946-e8f315243b7f?auto=format&fit=crop&w=800&q=80" alt="Shadow-Box Fence">
      <div class="overlay">
        <h3>Shadow-Box Fence</h3>
      </div>
    </div>
    <div class="gallery-item">
      <img src="https://images.unsplash.com/photo-1584472282946-e8f315243b7f?auto=format&fit=crop&w=800&q=80" alt="Board on Board Fence">

---

## Page: Services

```html
<div class="comp-header">
  <style>
    .comp-header {
      --bg: #ffffff;
      --text: #585858;
      --text-hover: #b10b1c;
      --primary: #b10b1c;
      --accent: #094d74;
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      font-family: var(--font-body);
      background: var(--bg);
      border-bottom: 1px solid #e6e6e6;
      position: sticky;
      top: 0;
      z-index: 100;
      width: 100%;
    }
    .comp-header-inner {
      max-width: 1280px;
      margin: 0 auto;
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .comp-header-logo {
      display: flex;
      align-items: center;
    }
    .comp-header-logo img {
      height: 40px;
      width: auto;
    }
    .comp-header-nav {
      display: flex;
      gap: 30px;
      align-items: center;
    }
    .comp-header-nav a {
      text-decoration: none;
      color: var(--text);
      font-size: 18px;
      font-weight: 400;
      transition: color 0.3s;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .comp-header-nav a:hover, .comp-header-nav a.active {
      color: var(--accent);
    }
    .comp-header-nav a svg {
      width: 12px;
      height: 12px;
      fill: currentColor;
    }
    .comp-header-actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }
    .comp-header-phone {
      text-decoration: none;
      color: var(--text);
      font-size: 18px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .comp-header-phone svg {
      width: 18px;
      height: 18px;
      fill: var(--accent);
    }
    .comp-header-btn {
      background: var(--primary);
      color: #ffffff;
      padding: 10px 24px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: background 0.3s;
    }
    .comp-header-btn:hover {
      background: #8a0815;
    }
    .comp-header-mobile-toggle {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
    }
    .comp-header-mobile-toggle svg {
      width: 24px;
      height: 24px;
      fill: var(--text);
    }
    @media (max-width: 1024px) {
      .comp-header-nav, .comp-header-actions {
        display: none;
      }
      .comp-header-mobile-toggle {
        display: block;
      }
    }
  </style>
  <div class="comp-header-inner">
    <a href="#" class="comp-header-logo">
      <img src="/images/logo-placeholder.png" alt="[Company Name] Logo">
    </a>
    <nav class="comp-header-nav">
      <a href="#">About Us</a>
      <a href="#">Fence Styles <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg></a>
      <a href="#" class="active">Staining Services</a>
      <a href="#">Projects</a>
    </nav>
    <div class="comp-header-actions">
      <a href="tel:[Phone]" class="comp-header-phone">
        <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
        [Phone]
      </a>
      <a href="#" class="comp-header-btn">Contact Us</a>
    </div>
    <button class="comp-header-mobile-toggle" aria-label="Toggle Menu">
      <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
    </button>
  </div>
</div>
```

```html
<div class="comp-staining-hero">
  <style>
    .comp-staining-hero {
      --bg: #ffffff;
      --form-bg: #f5f5f5;
      --text-main: #585858;
      --text-heading: #000000;
      --primary: #b10b1c;
      --secondary: #002a5c;
      --border-color: #dddddd;
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      --font-heading: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-family: var(--font-body);
      background: var(--bg);
      color: var(--text-main);
      padding: 60px 20px;
    }
    .comp-staining-hero-inner {
      max-width: 1280px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
    }
    .hero-left-col {
      padding-right: 20px;
    }
    .partner-logo {
      max-width: 250px;
      margin-bottom: 30px;
      display: block;
    }
    .hero-left-col h1 {
      font-family: var(--font-heading);
      font-size: 40px;
      font-weight: 300;
      color: var(--text-heading);
      margin-bottom: 20px;
      line-height: 1.2;
    }
    .hero-left-col p {
      font-size: 18px;
      line-height: 1.6;
      margin-bottom: 20px;
    }
    .contact-info-block {
      margin-bottom: 40px;
    }
    .contact-info-block h3 {
      font-size: 24px;
      font-weight: 300;
      color: var(--text-main);
      margin-bottom: 5px;
    }
    .contact-info-block .phone-large {
      font-size: 24px;
      color: var(--text-heading);
      display: block;
    }
    .hero-left-col h2 {
      font-family: var(--font-heading);
      font-size: 30px;
      font-weight: 300;
      color: var(--text-heading);
      margin-bottom: 20px;
    }
    .hero-left-col h4 {
      font-size: 18px;
      font-weight: 600;
      color: var(--text-heading);
      margin-bottom: 10px;
    }
    
    /* Accordion Styles */
    .accordion-container {
      margin-top: 30px;
    }
    .accordion-item {
      margin-bottom: 15px;
    }
    .accordion-item details {
      border: 2px solid var(--secondary);
      border-radius: 8px;
      overflow: hidden;
    }
    .accordion-item summary {
      padding: 15px 20px;
      font-size: 18px;
      font-weight: 600;
      color: var(--secondary);
      background: #ffffff;
      cursor: pointer;
      list-style: none;
      display: flex;
      justify-content: space-between;
      align-items: center;
      transition: all 0.3s;
    }
    .accordion-item summary::-webkit-details-marker {
      display: none;
    }
    .accordion-item summary::after {
      content: '+';
      font-size: 24px;
      font-weight: 300;
    }
    .accordion-item details[open] summary {
      background: var(--secondary);
      color: #ffffff;
    }
    .accordion-item details[open] summary::after {
      content: '−';
    }
    .accordion-content {
      padding: 20px;
      background: #ffffff;
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-main);
    }

    /* Form Styles */
    .staining-form-container {
      background: var(--form-bg);
      padding: 40px;
      border-radius: 12px;
    }
    .form-group {
      margin-bottom: 20px;
    }
    .form-row {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
    }
    .form-col {
      flex: 1;
    }
    .staining-form-container label {
      display: block;
      font-size: 14px;
      font-weight: 600;
      color: var(--text-main);
      margin-bottom: 8px;
    }
    .required {
      color: var(--primary);
    }
    .staining-form-container input[type="text"],
    .staining-form-container input[type="email"],
    .staining-form-container input[type="tel"],
    .staining-form-container select,
    .staining-form-container textarea {
      width: 100%;
      padding: 12px 15px;
      border: 1px solid var(--border-color);
      border-radius: 25px;
      font-family: var(--font-body);
      font-size: 16px;
      background: #ffffff;
      box-sizing: border-box;
      color: var(--text-main);
    }
    .staining-form-container select {
      appearance: none;
      background-image: url('data:image/svg+xml;utf8,<svg fill="%23585858" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M7 10l5 5 5-5z"/><path d="M0 0h24v24H0z" fill="none"/></svg>');
      background-repeat: no-repeat;
      background-position-x: 98%;
      background-position-y: 50%;
    }
    .staining-form-container textarea {
      border-radius: 15px;
      resize: vertical;
      min-height: 120px;
    }
    .sub-label {
      font-size: 12px;
      color: #888;
      margin-top: 4px;
      display: block;
    }
    .disclaimer-box {
      margin-top: 30px;
      margin-bottom: 20px;
    }
    .disclaimer-box h4 {
      font-size: 20px;
      font-weight: 300;
      color: var(--text-main);
      margin-bottom: 10px;
    }
    .disclaimer-box p {
      font-size: 14px;
      line-height: 1.5;
      color: var(--text-main);
      margin-bottom: 0;
    }
    .disclaimer-box a {
      color: var(--secondary);
      text-decoration: none;
    }
    .submit-btn {
      background: var(--primary);
      color: #ffffff;
      border: none;
      padding: 15px 30px;
      font-size: 18px;
      font-weight: 600;
      border-radius: 30px;
      cursor: pointer;
      width: 100%;
      transition: background 0.3s;
    }
    .submit-btn:hover {
      background: #8a0815;
    }

    @media (max-width: 992px) {
      .comp-staining-hero-inner {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      .hero-left-col {
        padding-right: 0;
      }
      .form-row {
        flex-direction: column;
        gap: 0;
      }
      .form-col {
        margin-bottom: 20px;
      }
      .form-col:last-child {
        margin-bottom: 0;
      }
    }
  </style>
  <div class="comp-staining-hero-inner">
    <div class="hero-left-col">
      <img src="/images/partner-logo.png" alt="[Partner Company] Logo" class="partner-logo">
      
      <h1>Staining Your New Fence?</h1>
      <p>[Company Name] of [City] does not offer staining service, but proudly recommends [Partner Company].</p>
      
      <div class="contact-info-block">
        <h3>Contact [Partner Company]:</h3>
        <span class="phone-large">[Phone]</span>
      </div>

      <h2>Why Stain and Seal Your Fence?</h2>
      <h4>Protecting Your Investment with Long-Lasting Beauty</h4>
      <p>A quality fence is a significant investment in your home's privacy, security, and curb appeal. To ensure it stays strong, vibrant, and weather-resistant for years to come, <strong>professional staining and sealing is essential.</strong> That's why we proudly partner with <strong>[Partner Company]</strong>, [City]'s premier staining and sealing experts, to provide the finishing touch your fence deserves.</p>

      <div class="accordion-container">
        <div class="accordion-item">
          <details open>
            <summary>UV Protection</summary>
            <div class="accordion-content">
              Unprotected wood quickly fades and turns gray under the sun. Staining shields the surface from UV rays, preserving color and tone.
            </div>
          </details>
        </div>
        <div class="accordion-item">
          <details>
            <summary>Moisture Resistance</summary>
            <div class="accordion-content">
              Content for moisture resistance goes here.
            </div>
          </details>
        </div>
        <div class="accordion-item">
          <details>
            <summary>Mold & Mildew Prevention</summary>
            <div class="accordion-content">
              Content for mold and mildew prevention goes here.
            </div>
          </details>
        </div>
        <div class="accordion-item">
          <details>
            <summary>Enhanced Appearance</summary>
            <div class="accordion-content">
              Content for enhanced appearance goes here.
            </div>
          </details>
        </div>
        <div class="accordion-item">
          <details>
            <summary>Lower Maintenance, Longer Life</summary>
            <div class="accordion-content">
              Content for lower maintenance goes here.
            </div>
          </details>
        </div>
      </div>
    </div>

    <div class="hero-right-col">
      <div class="staining-form-container">
        <form action="#" method="POST">
          <div class="form-group">
            <label>Full Name <span class="required">*</span></label>
            <div class="form-row">
              <div class="form-col">
                <input type="text" name="first_name" required>
                <span class="sub-label">First Name</span>
              </div>
              <div class="form-col">
                <input type="text" name="last_name" required>
                <span class="sub-label">Last Name</span>
              </div>
            </div>
          </div>

          <div class="form-row">
            <div class="form-col">
              <label>Phone <span class="required">*</span></label>
              <input type="tel" name="phone" required>
            </div>
            <div class="form-col">
              <label>Email <span class="required">*</span></label>
              <input type="email" name="email" required>
            </div>
          </div>

          <div class="form-group">
            <label>Street Address</label>
            <input type="text" name="street_address" style="margin-bottom: 5px;">
            <span class="sub-label" style="margin-bottom: 15px;">Street Address</span>
            
            <div class="form-row">
              <div class="form-col">
                <input type="text" name="city">
                <span class="sub-label">City</span>
              </div>
              <div class="form-col">
                <input type="text" name="state">
                <span class="sub-label">State / Province / Region</span>
              </div>
            </div>
            
            <div class="form-row" style="margin-top: 15px;">
              <div class="form-col">
                <input type="text" name="zip">
                <span class="sub-label">ZIP / Postal Code</span>
              </div>
              <div class="form-col">
                <select name="country">
                  <option value="US">United States</option>
                </select>
                <span class="sub-label">Country</span>
              </div>
            </div>
          </div>

          <div class="form-group">
            <label>Service Type <span class="required">*</span></label>
            <select name="service_type" required>
              <option value="Powerwashing" selected>Powerwashing</option>
              <option value="Staining">Staining</option>
              <option value="Sealing">Sealing</option>
            </select>
          </div>

          <div class="form-group">
            <label>Message</label>
            <textarea name="message"></textarea>
          </div>

          <div class="disclaimer-box">
            <h4>Outside Contractor Disclaimer</h4>
            <p>By submitting this form, you acknowledge and agree that the information provided will be shared with other contractors who may contact you directly regarding your inquiry. If you have any issues or concerns with their services, please address them directly with the respective contractor. For any additional assistance or to report any problems, you can contact Hudson at <a href="mailto:[Email]">[Email]</a>.</p>
          </div>

          <button type="submit" class="submit-btn">Submit</button>
        </form>
      </div>
    </div>
  </div>
</div>
```

```html
<div class="comp-staining-info">
  <style>
    .comp-staining-info {
      --bg: #ffffff;
      --text-main: #585858;
      --text-heading: #000000;
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      --font-heading: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-family: var(--font-body);
      background: var(--bg);
      color: var(--text-main);
      padding: 60px 20px;
    }
    .comp-staining-info-inner {
      max-width: 1280px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }
    .info-image img {
      width: 100%;
      height: auto;
      border-radius: 8px;
      display: block;
      box-shadow: rgba(0, 0, 0, 0.08) 0px 0px 4px 0px;
    }
    .info-content h2 {
      font-family: var(--font-heading);
      font-size: 35px;
      font-weight: 300;
      color: var(--text-heading);
      margin-bottom: 20px;
      line-height: 1.3;
    }
    .info-content p {
      font-size: 18px;
      line-height: 1.6;
      margin-bottom: 20px;
    }
    @media (max-width: 992px) {
      .comp-staining-info-inner {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      .info-image {
        order: -1;
      }
    }
  </style>
  <div class="comp-staining-info-inner">
    <div class="info-image">
      <img src="/images/stained-fence-yard.jpg" alt="Newly stained wooden privacy fence in a residential neighborhood">
    </div>
    <div class="info-content">
      <h2>[Company Name] uses pressure treated wood for our pine and cedar fences.</h2>
      <p>Pressure treated wood needs time to dry out before staining. If stain is applied before the wood dries out, it will not penetrate the wood properly, reducing it's ability to protect it. Dry out times vary based on current weather conditions, but you can expect around 60 days before the moisture levels fully go down.</p>
      <p>We're proud to serve the Franklin, Brentwood, and Greater Nashville areas with Southern values: honesty, craftsmanship, and doing the job right the first time.</p>
    </div>
  </div>
</div>
```

```html
<div class="comp-cta-banner">
  <style>
    .comp-cta-banner {
      --bg: #f2f2f2;
      --text-main: #585858;
      --text-heading: #000000;
      --primary: #b10b1c;
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      --font-heading: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-family: var(--font-body);
      background-color: var(--bg);
      background-image: linear-gradient(rgba(242, 242, 242, 0.85), rgba(242, 242, 242, 0.85)), url('data:image/svg+xml;utf8,<svg width="200" height="200" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="%23f2f2f2"/><path d="M10 0v200M30 0v200M50 0v200M70 0v200M90 0v200M110 0v200M130 0v200M150 0v200M170 0v200M190 0v200" stroke="%23e6e6e6" stroke-width="1"/></svg>');
      background-size: cover;
      background-position: center;
      padding: 80px 20px;
      text-align: center;
    }
    .comp-cta-banner-inner {
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-cta-banner h2 {
      font-family: var(--font-heading);
      font-size: 40px;
      font-weight: 300;
      color: var(--text-heading);
      margin-bottom: 15px;
    }
    .comp-cta-banner p {
      font-size: 18px;
      color: var(--text-main);
      margin-bottom: 30px;
      line-height: 1.6;
    }
    .comp-cta-banner .btn {
      display: inline-block;
      background: var(--primary);
      color: #ffffff;
      padding: 15px 35px;
      border-radius: 30px;
      text-decoration: none;
      font-size: 18px;
      font-weight: 600;
      transition: background 0.3s;
    }
    .comp-cta-banner .btn:hover {
      background: #8a0815;
    }
    @media (max-width: 768px) {
      .comp-cta-banner {
        padding: 60px 20px;
      }
      .comp-cta-banner h2 {
        font-size: 32px;
      }
    }
  </style>
  <div class="comp-cta-banner-inner">
    <h2>Let's Build Something That Lasts</h2>
    <p>Discover the difference that quality and personalized service can make. We offer a variety of fencing options to suit your needs. Contact us for a quote.</p>
    <a href="#" class="btn">Request a Quote</a>
  </div>
</div>
```

```html
<div class="comp-map-section">
  <style>
    .comp-map-section {
      width: 100%;
      height: 400px;
      background: #e6e6e6;
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-map-section img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  </style>
  <img src="/images/service-area-map.jpg" alt="Map showing [Company Name] service area in [City]">
</div>
```

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg: #002a5c;
      --text: #ffffff;
      --primary: #b10b1c;
      --font-body: 'Figtree', system-ui, -apple-system, sans-serif;
      font-family: var(--font-body);
      background: var(--bg);
      color: var(--text);
      padding-top: 60px;
    }
    .comp-footer-inner {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 20px 40px;
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr;
      gap: 40px;
    }
    .footer-socials {
      display: flex;
      gap: 15px;
      margin-bottom: 30px;
    }
    .footer-socials a {
      color: var(--primary);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.3s;
    }
    .footer-socials a:hover {
      opacity: 0.8;
    }
    .footer-socials svg {
      width: 28px;
      height: 28px;
      fill: currentColor;
    }
    .footer-contact-item {
      display: flex;
      align-items: flex-start;
      gap: 15px;
      margin-bottom: 15px;
      font-size: 16px;
      line-height: 1.6;
    }
    .footer-contact-item svg {
      width: 20px;
      height: 20px;
      fill: var(--text);
      flex-shrink: 0;
      margin-top: 3px;
      opacity: 0.7;
    }
    .footer-btn {
      display: inline-block;
      background: var(--primary);
      color: #ffffff;
      padding: 12px 30px;
      border-radius: 30px;
      text-decoration: none;
      font-weight: 600;
      margin-top: 20px;
      transition: background 0.3s;
    }
    .footer-btn:hover {
      background: #8a0815;
    }
    
    .footer-links {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .footer-links li {
      margin-bottom: 15px;
    }
    .footer-links a {
      color: var(--text);
      text-decoration: none;
      font-size: 16px;
      transition: color 0.3s;
    }
    .footer-links a:hover {
      color: #cccccc;
    }
    .footer-links a.active {
      color: var(--primary);
    }

    .footer-bottom {
      background: #e6e6e6;
      color: #585858;
      padding: 20px;
      font-size: 14px;
    }
    .footer-bottom-inner {
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 15px;
    }
    .footer-bottom-logo img {
      height: 30px;
      width: auto;
    }
    .footer-bottom-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
    }
    .footer-godaddy {
      background: #333;
      color: #fff;
      padding: 5px 10px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: bold;
      display: flex;
      align-items: center;
      gap: 5px;
      text-decoration: none;
    }
    @media (max-width: 768px) {
      .comp-footer-inner {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      .footer-bottom-content {
        flex-direction: column;
        gap: 15px;
        text-align: center;
      }
    }
  </style>
  <div class="comp-footer-inner">
    <div class="footer-col">
      <div class="footer-socials">
        <a href="#" aria-label="Facebook">
          <svg viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.312h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
        </a>
        <a href="#" aria-label="Instagram">
          <svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.

---

## Page: Tablet-Dark.Png

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #b10b1c;
      --bg: #ffffff;
      --text: #000000;
      background-color: var(--bg);
      border-top: 4px solid var(--primary);
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }
    .comp-header-nav .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 900;
      font-size: 22px;
      color: var(--text);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      text-decoration: none;
    }
    .comp-header-nav .logo-icon {
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-header-nav .logo-icon svg {
      height: 28px;
      width: auto;
    }
    .comp-header-nav .hamburger {
      width: 28px;
      height: 20px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      cursor: pointer;
    }
    .comp-header-nav .hamburger span {
      display: block;
      height: 3px;
      width: 100%;
      background-color: var(--text);
      border-radius: 2px;
    }
  </style>
  <a href="#" class="logo">
    <div class="logo-icon">
      <!-- Approximated logo icon -->
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="45" stroke="#094d74" stroke-width="4"/>
        <path d="M30 70 L30 40 L50 20 L70 40 L70 70" stroke="#b10b1c" stroke-width="6" stroke-linejoin="round"/>
        <path d="M40 70 L40 50 L60 50 L60 70" stroke="#b10b1c" stroke-width="6" stroke-linejoin="round"/>
      </svg>
    </div>
    <span>FENCEWORKS</span>
  </a>
  <div class="hamburger" aria-label="Menu">
    <span></span>
    <span></span>
    <span></span>
  </div>
</div>
```

```html
<div class="comp-hero-banner">
  <style>
    .comp-hero-banner {
      --bg: #094d74;
      --text: #ffffff;
      --btn-bg: #ffffff;
      --btn-text: #000000;
      background-color: var(--bg);
      color: var(--text);
      padding: 50px 30px;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      text-align: left;
    }
    .comp-hero-banner h1 {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-size: 40px;
      font-weight: 300;
      line-height: 1.2;
      margin: 0 0 20px 0;
    }
    .comp-hero-banner p {
      font-size: 18px;
      line-height: 1.5;
      margin: 0 0 30px 0;
      max-width: 90%;
    }
    .comp-hero-banner .btn {
      display: inline-block;
      background-color: var(--btn-bg);
      color: var(--btn-text);
      padding: 14px 28px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 400;
      font-size: 16px;
      transition: opacity 0.2s;
    }
    .comp-hero-banner .btn:hover {
      opacity: 0.9;
    }
    @media (min-width: 768px) {
      .comp-hero-banner {
        padding: 60px 40px;
      }
      .comp-hero-banner h1 {
        font-size: 48px;
      }
      .comp-hero-banner p {
        font-size: 20px;
        max-width: 80%;
      }
    }
  </style>
  <h1>Quality Fences, Exceptional Service</h1>
  <p>Innovative Designs With Top-Quality Materials to Create Functional and Aesthetically Pleasing Fences</p>
  <a href="#" class="btn">Schedule a Free Consultation</a>
</div>
```

```html
<div class="comp-gallery-asymmetric">
  <style>
    .comp-gallery-asymmetric {
      background-color: #ffffff;
      padding: 60px 20px 80px 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 20px;
      overflow: hidden;
    }
    .comp-gallery-asymmetric .img-wrapper {
      position: relative;
      overflow: hidden;
    }
    .comp-gallery-asymmetric .img-left {
      width: 45%;
      max-width: 350px;
      aspect-ratio: 3/4;
      border-radius: 120px 0 120px 0;
      transform: translateY(30px);
    }
    .comp-gallery-asymmetric .img-right {
      width: 50%;
      max-width: 400px;
      aspect-ratio: 3/4;
      border-radius: 150px 0 150px 0;
      transform: translateY(-20px);
    }
    .comp-gallery-asymmetric img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    @media (max-width: 600px) {
      .comp-gallery-asymmetric {
        flex-direction: column;
        gap: 40px;
        padding: 40px 20px;
      }
      .comp-gallery-asymmetric .img-left,
      .comp-gallery-asymmetric .img-right {
        width: 85%;
        transform: none;
        border-radius: 80px 0 80px 0;
      }
    }
  </style>
  <div class="img-wrapper img-left">
    <img src="https://images.unsplash.com/photo-1595054225807-677134372575?auto=format&fit=crop&q=80&w=600" alt="White picket fence with gate">
  </div>
  <div class="img-wrapper img-right">
    <img src="https://images.unsplash.com/photo-1516888693095-f0e05366ce61?auto=format&fit=crop&q=80&w=600" alt="Tall wooden privacy fence">
  </div>
</div>
```

```html
<div class="comp-spacer-block">
  <style>
    .comp-spacer-block {
      background-color: #f2f2f2;
      height: 350px;
      width: 100%;
    }
    @media (max-width: 768px) {
      .comp-spacer-block {
        height: 250px;
      }
    }
  </style>
</div>
```

```html
<div class="comp-image-fullwidth">
  <style>
    .comp-image-fullwidth {
      width: 100%;
      height: 300px;
      background-image: url('https://images.unsplash.com/photo-1584286595398-a59f21d313f5?auto=format&fit=crop&q=80&w=1600');
      background-size: cover;
      background-position: center;
    }
    @media (max-width: 768px) {
      .comp-image-fullwidth {
        height: 200px;
      }
    }
  </style>
</div>
```

```html
<div class="comp-content-cta">
  <style>
    .comp-content-cta {
      background-color: #ffffff;
      padding: 60px 30px;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      color: #585858;
    }
    .comp-content-cta h2 {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-size: 35px;
      font-weight: 300;
      color: #000000;
      margin: 0 0 20px 0;
      line-height: 1.2;
    }
    .comp-content-cta p {
      font-size: 18px;
      line-height: 1.6;
      margin: 0 0 30px 0;
      max-width: 900px;
    }
    .comp-content-cta .btn {
      display: inline-block;
      background-color: #b10b1c;
      color: #ffffff;
      padding: 14px 28px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 400;
      font-size: 16px;
      transition: background-color 0.2s;
    }
    .comp-content-cta .btn:hover {
      background-color: #8a0815;
    }
    @media (min-width: 768px) {
      .comp-content-cta {
        padding: 80px 40px;
      }
    }
  </style>
  <h2>Options for Privacy, Pets, and Farms</h2>
  <p>We offer a wide variety of durable and stylish fencing options to suit your needs. Browse our style gallery to get an idea of what we can do.</p>
  <a href="#" class="btn">Privacy Fence Styles</a>
</div>
```

```html
<div class="comp-texture-cta">
  <style>
    .comp-texture-cta {
      background-color: #f9f9f9;
      /* Simulating the subtle vertical wood grain texture */
      background-image: repeating-linear-gradient(
        90deg,
        rgba(0,0,0,0.02) 0px,
        rgba(0,0,0,0.02) 1px,
        transparent 1px,
        transparent 20px
      );
      padding: 80px 30px;
      text-align: center;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      color: #585858;
    }
    .comp-texture-cta h2 {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      font-size: 35px;
      font-weight: 300;
      color: #000000;
      margin: 0 0 20px 0;
      line-height: 1.2;
    }
    .comp-texture-cta p {
      font-size: 18px;
      line-height: 1.6;
      margin: 0 auto 30px auto;
      max-width: 750px;
    }
    .comp-texture-cta .btn {
      display: inline-block;
      background-color: #b10b1c;
      color: #ffffff;
      padding: 14px 32px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 400;
      font-size: 16px;
      transition: background-color 0.2s;
    }
    .comp-texture-cta .btn:hover {
      background-color: #8a0815;
    }
  </style>
  <h2>Let's Build Something That Lasts</h2>
  <p>Discover the difference that quality and personalized service can make. We offer a variety of fencing options to suit your needs. Contact us for a quote.</p>
  <a href="#" class="btn">Request a Quote</a>
</div>
```

```html
<div class="comp-footer-complex">
  <style>
    .comp-footer-complex {
      --bg-dark: #002a5c;
      --bg-accent: #094d74;
      --primary: #b10b1c;
      --text: #ffffff;
      --text-muted: #585858;
      --bg-light: #e6e6e6;
      background-color: var(--bg-dark);
      color: var(--text);
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      position: relative;
      margin-top: 60px; /* Space for the wave to overlap slightly if needed, but keeping it contained */
    }
    
    .comp-footer-complex .wave-container {
      position: absolute;
      top: -50px;
      left: 0;
      width: 100%;
      height: 51px;
      overflow: hidden;
      line-height: 0;
    }
    
    .comp-footer-complex .wave-container svg {
      display: block;
      width: calc(100% + 1.3px);
      height: 100%;
    }

    .comp-footer-complex .content-wrapper {
      padding: 40px 30px;
      display: flex;
      flex-direction: column;
      gap: 40px;
    }

    .comp-footer-complex .social-icons {
      display: flex;
      gap: 15px;
    }
    .comp-footer-complex .social-icons a {
      color: var(--primary);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.2s;
    }
    .comp-footer-complex .social-icons a:hover {
      opacity: 0.8;
    }
    .comp-footer-complex .social-icons svg {
      width: 28px;
      height: 28px;
    }

    .comp-footer-complex .contact-info {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .comp-footer-complex .contact-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 16px;
      line-height: 1.5;
    }
    .comp-footer-complex .contact-item svg {
      width: 20px;
      height: 20px;
      color: var(--bg-accent);
      flex-shrink: 0;
      margin-top: 2px;
    }
    .comp-footer-complex .contact-item strong {
      font-weight: 600;
    }

    .comp-footer-complex .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 28px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 400;
      font-size: 16px;
      align-self: flex-start;
      margin-top: 10px;
      transition: background-color 0.2s;
    }
    .comp-footer-complex .btn:hover {
      background-color: #8a0815;
    }

    .comp-footer-complex .nav-links {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }
    .comp-footer-complex .nav-links a {
      color: var(--text);
      text-decoration: none;
      font-size: 16px;
      transition: color 0.2s;
    }
    .comp-footer-complex .nav-links a:hover {
      color: var(--bg-accent);
    }
    .comp-footer-complex .nav-links a.active {
      color: var(--primary);
    }

    .comp-footer-complex .sub-footer {
      background-color: var(--bg-light);
      color: var(--text-muted);
      padding: 25px 20px;
      text-align: center;
      font-size: 14px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 15px;
    }
    .comp-footer-complex .godaddy-badge {
      background-color: #333333;
      color: #ffffff;
      padding: 6px 12px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.5px;
      display: inline-flex;
      align-items: center;
      text-transform: uppercase;
    }

    @media (min-width: 768px) {
      .comp-footer-complex .content-wrapper {
        padding: 60px 40px;
      }
    }
  </style>
  
  <div class="wave-container">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
      <path d="M0,0V46.29c47.79,22.2,103.59,32.15,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" fill="var(--bg-accent)" opacity=".5"></path>
      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="var(--bg-dark)"></path>
    </svg>
  </div>

  <div class="content-wrapper">
    <div class="social-icons">
      <a href="#" aria-label="Facebook">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
      </a>
      <a href="#" aria-label="Instagram">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
      </a>
    </div>

    <div class="contact-info">
      <div class="contact-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
        <div>
          3412 Cobble St.<br>
          Nashville, TN 37211
        </div>
      </div>
      <div class="contact-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
        <div>(615) 422-6100</div>
      </div>
      <div class="contact-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
        <div>
          <strong>Mon - Fri:</strong> 8:30 AM - 4:30 PM<br>
          <strong>Sat & Sun:</strong> Closed
        </div>
      </div>
      <a href="#" class="btn">Contact Us</a>
    </div>

    <div class="nav-links">
      <a href="#" class="active">Home</a>
      <a href="#">About Us</a>
      <a href="#">Fence Styles</a>
      <a href="#">Wood Privacy</a>
      <a href="#">Wood Picket & Farm Rail Fences</a>
      <a href="#">Vinyl Fence</a>
      <a href="#">Chainlink Fence</a>
      <a href="#">Custom Fencing</a>
      <a href="#">Staining Services</a>
      <a href="#">Projects</a>
    </div>
  </div>

  <div class="sub-footer">
    <div>© 2026, FENCEWORKS of Middle TN. All Rights Reserved.</div>
    <div class="godaddy-badge">
      GODADDY DESIGN SERVICES
    </div>
  </div>
</div>
```

---

## Page: Tablet-Light.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --bg: #ffffff;
      --text: #000000;
      --primary: #b10b1c;
      background-color: var(--bg);
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      position: relative;
      z-index: 10;
    }
    .comp-header .logo {
      font-weight: 900;
      font-size: 22px;
      color: var(--text);
      text-decoration: none;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      gap: 8px;
      letter-spacing: 0.5px;
    }
    .comp-header .logo-icon {
      width: 32px;
      height: 32px;
      background: var(--primary);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      font-size: 12px;
      font-weight: bold;
    }
    .comp-header .logo-text span {
      color: var(--primary);
    }
    .comp-header .menu-toggle {
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-header .menu-toggle svg {
      width: 28px;
      height: 28px;
      fill: var(--text);
    }
  </style>
  <a href="#" class="logo">
    <div class="logo-icon">TN</div>
    <div class="logo-text">FENCE<span>WORKS</span></div>
  </a>
  <button class="menu-toggle" aria-label="Open Menu">
    <svg viewBox="0 0 24 24">
      <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
    </svg>
  </button>
</div>
```

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --bg: #094d74;
      --text: #ffffff;
      --btn-bg: #ffffff;
      --btn-text: #000000;
      background-color: var(--bg);
      color: var(--text);
      padding: 60px 30px;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      text-align: left;
    }
    .comp-hero h1 {
      font-family: 'Montserrat', system-ui, sans-serif;
      font-size: 40px;
      font-weight: 300;
      line-height: 1.2;
      margin: 0 0 20px 0;
    }
    .comp-hero p {
      font-size: 18px;
      line-height: 1.6;
      margin: 0 0 30px 0;
      max-width: 800px;
    }
    .comp-hero .btn {
      display: inline-block;
      background-color: var(--btn-bg);
      color: var(--btn-text);
      padding: 15px 30px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.3s;
    }
    .comp-hero .btn:hover {
      background-color: #f0f0f0;
    }
  </style>
  <h1>Quality Fences, Exceptional Service</h1>
  <p>Innovative Designs With Top-Quality Materials to Create Functional and Aesthetically Pleasing Fences</p>
  <a href="#" class="btn">Schedule a Free Consultation</a>
</div>
```

```html
<div class="comp-image-gallery">
  <style>
    .comp-image-gallery {
      --bg: #ffffff;
      background-color: var(--bg);
      padding: 60px 20px;
      display: flex;
      justify-content: center;
      align-items: flex-start;
      gap: 20px;
      overflow: hidden;
    }
    .comp-image-gallery .img-wrapper {
      position: relative;
      width: 45%;
      max-width: 350px;
    }
    .comp-image-gallery .img-wrapper.left {
      margin-top: 40px;
    }
    .comp-image-gallery img {
      width: 100%;
      height: auto;
      object-fit: cover;
      display: block;
    }
    .comp-image-gallery .img-left {
      border-radius: 100px 100px 0 100px;
      aspect-ratio: 3/4;
    }
    .comp-image-gallery .img-right {
      border-radius: 100px 100px 100px 0;
      aspect-ratio: 3/4;
    }
    @media (max-width: 600px) {
      .comp-image-gallery {
        flex-direction: column;
        align-items: center;
      }
      .comp-image-gallery .img-wrapper {
        width: 80%;
      }
      .comp-image-gallery .img-wrapper.left {
        margin-top: 0;
      }
    }
  </style>
  <div class="img-wrapper left">
    <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600&h=800" alt="White vinyl fence in a yard" class="img-left">
  </div>
  <div class="img-wrapper right">
    <img src="https://images.unsplash.com/photo-1605810731666-116124b8398c?auto=format&fit=crop&q=80&w=600&h=800" alt="Wooden privacy fence" class="img-right">
  </div>
</div>
```

```html
<div class="comp-spacer">
  <style>
    .comp-spacer {
      background-color: #f2f2f2;
      height: 400px;
      width: 100%;
    }
    @media (max-width: 768px) {
      .comp-spacer {
        height: 300px;
      }
    }
  </style>
</div>
```

```html
<div class="comp-divider-image">
  <style>
    .comp-divider-image {
      width: 100%;
      height: 250px;
      overflow: hidden;
    }
    .comp-divider-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      display: block;
    }
  </style>
  <img src="https://images.unsplash.com/photo-1595054225439-014389b0222a?auto=format&fit=crop&q=80&w=1200&h=400" alt="Wooden picket fence">
</div>
```

```html
<div class="comp-options">
  <style>
    .comp-options {
      --bg: #ffffff;
      --text: #585858;
      --heading: #000000;
      --primary: #b10b1c;
      background-color: var(--bg);
      padding: 80px 30px;
      text-align: left;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
    }
    .comp-options .container {
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-options h2 {
      font-family: 'Montserrat', system-ui, sans-serif;
      font-size: 35px;
      font-weight: 300;
      color: var(--heading);
      margin: 0 0 20px 0;
      line-height: 1.2;
    }
    .comp-options p {
      font-size: 18px;
      color: var(--text);
      line-height: 1.6;
      margin: 0 0 30px 0;
    }
    .comp-options .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 15px 30px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.3s;
    }
    .comp-options .btn:hover {
      background-color: #8a0815;
    }
  </style>
  <div class="container">
    <h2>Options for Privacy, Pets, and Farms</h2>
    <p>We offer a wide variety of durable and stylish fencing options to suit your needs. Browse our style gallery to get an idea of what we can do.</p>
    <a href="#" class="btn">Privacy Fence Styles</a>
  </div>
</div>
```

```html
<div class="comp-cta">
  <style>
    .comp-cta {
      --text: #585858;
      --heading: #000000;
      --primary: #b10b1c;
      background: linear-gradient(rgba(255,255,255,0.85), rgba(255,255,255,0.85)), url('https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1200') center/cover;
      background-color: #f5f5f5;
      padding: 80px 30px;
      text-align: center;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
    }
    .comp-cta .container {
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-cta h2 {
      font-family: 'Montserrat', system-ui, sans-serif;
      font-size: 35px;
      font-weight: 300;
      color: var(--heading);
      margin: 0 0 20px 0;
      line-height: 1.2;
    }
    .comp-cta p {
      font-size: 18px;
      color: var(--text);
      line-height: 1.6;
      margin: 0 auto 30px auto;
      max-width: 700px;
    }
    .comp-cta .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 15px 30px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.3s;
    }
    .comp-cta .btn:hover {
      background-color: #8a0815;
    }
  </style>
  <div class="container">
    <h2>Let's Build Something That Lasts</h2>
    <p>Discover the difference that quality and personalized service can make. We offer a variety of fencing options to suit your needs. Contact us for a quote.</p>
    <a href="#" class="btn">Request a Quote</a>
  </div>
</div>
```

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg: #002a5c;
      --text: #ffffff;
      --primary: #b10b1c;
      --bottom-bg: #e6e6e6;
      --bottom-text: #585858;
      background-color: var(--bg);
      color: var(--text);
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      position: relative;
      padding-top: 60px;
    }
    .comp-footer .wave-top {
      position: absolute;
      top: -40px;
      left: 0;
      width: 100%;
      height: 41px;
      overflow: hidden;
      line-height: 0;
    }
    .comp-footer .wave-top svg {
      display: block;
      width: calc(100% + 1.3px);
      height: 40px;
      transform: rotateY(180deg);
    }
    .comp-footer .wave-top .shape-fill {
      fill: var(--bg);
    }
    
    .comp-footer .container {
      padding: 0 30px 40px 30px;
      display: flex;
      flex-direction: column;
      gap: 40px;
    }
    
    .comp-footer .social-icons {
      display: flex;
      gap: 15px;
      margin-bottom: 20px;
    }
    .comp-footer .social-icons a {
      color: var(--primary);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-footer .social-icons svg {
      width: 28px;
      height: 28px;
      fill: currentColor;
    }
    
    .comp-footer .contact-info {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .comp-footer .contact-item {
      display: flex;
      align-items: flex-start;
      gap: 15px;
      font-size: 16px;
      line-height: 1.5;
    }
    .comp-footer .contact-item svg {
      width: 20px;
      height: 20px;
      fill: var(--text);
      flex-shrink: 0;
      margin-top: 2px;
      opacity: 0.8;
    }
    
    .comp-footer .btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 25px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      margin-top: 10px;
      align-self: flex-start;
    }
    
    .comp-footer .nav-links {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }
    .comp-footer .nav-links a {
      color: var(--text);
      text-decoration: none;
      font-size: 16px;
    }
    .comp-footer .nav-links a.active {
      color: var(--primary);
    }
    
    .comp-footer .bottom-bar {
      background-color: var(--bottom-bg);
      color: var(--bottom-text);
      padding: 20px;
      text-align: center;
      font-size: 14px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
    }
    .comp-footer .godaddy-badge {
      background-color: #333;
      color: #fff;
      padding: 5px 10px;
      border-radius: 4px;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 1px;
      display: inline-block;
    }
  </style>
  
  <div class="wave-top">
    <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C73.85,31.79,149.71,67.6,227.4,77.89,258.89,82.06,290.52,78.29,321.39,56.44Z" class="shape-fill"></path>
    </svg>
  </div>

  <div class="container">
    <div class="contact-section">
      <div class="social-icons">
        <a href="#" aria-label="Facebook">
          <svg viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
        </a>
        <a href="#" aria-label="Instagram">
          <svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
        </a>
      </div>
      
      <div class="contact-info">
        <div class="contact-item">
          <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
          <div>
            3412 Cobble St.<br>
            Nashville, TN 37211
          </div>
        </div>
        <div class="contact-item">
          <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.

---

## Page: Wide-Dark.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary: #b10b1c;
      --text-main: #585858;
      --text-dark: #000000;
      --bg: #ffffff;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px 40px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
      position: relative;
      z-index: 100;
    }
    .comp-header .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 900;
      font-size: 24px;
      color: var(--text-dark);
      text-transform: uppercase;
      letter-spacing: -0.5px;
      text-decoration: none;
    }
    .comp-header .logo svg {
      height: 36px;
      width: auto;
    }
    .comp-header .nav-links {
      display: flex;
      gap: 35px;
      align-items: center;
    }
    .comp-header .nav-links a {
      text-decoration: none;
      color: var(--text-main);
      font-size: 16px;
      font-weight: 400;
      display: flex;
      align-items: center;
      gap: 6px;
      transition: color 0.2s;
    }
    .comp-header .nav-links a:hover {
      color: var(--primary);
    }
    .comp-header .contact-area {
      display: flex;
      align-items: center;
      gap: 25px;
    }
    .comp-header .phone {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-main);
      font-weight: 600;
      text-decoration: none;
      font-size: 16px;
      transition: color 0.2s;
    }
    .comp-header .phone:hover {
      color: var(--primary);
    }
    .comp-header .phone svg {
      width: 18px;
      height: 18px;
      fill: var(--primary);
    }
    .comp-header .btn {
      background-color: var(--primary);
      color: #ffffff;
      padding: 12px 28px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 15px;
      transition: background-color 0.3s;
    }
    .comp-header .btn:hover {
      background-color: #8a0815;
    }
    .comp-header .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 5px;
    }
    .comp-header .mobile-menu-btn svg {
      width: 28px;
      height: 28px;
      fill: var(--text-dark);
    }
    @media (max-width: 1024px) {
      .comp-header { padding: 15px 20px; }
      .comp-header .nav-links { gap: 20px; }
    }
    @media (max-width: 850px) {
      .comp-header .nav-links, .comp-header .contact-area { display: none; }
      .comp-header .mobile-menu-btn { display: block; }
    }
  </style>
  <a href="#" class="logo">
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M10,90 L10,30 L50,10 L90,30 L90,90 Z" fill="none" stroke="#002a5c" stroke-width="8" stroke-linejoin="round"/>
      <path d="M30,90 L30,50 L70,50 L70,90" fill="none" stroke="#b10b1c" stroke-width="8" stroke-linejoin="round"/>
    </svg>
    FENCE PROS
  </a>
  <nav class="nav-links">
    <a href="#">About Us</a>
    <a href="#">Fence Styles <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
    <a href="#">Staining Services</a>
    <a href="#">Projects</a>
  </nav>
  <div class="contact-area">
    <a href="tel:5551234567" class="phone">
      <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
      (555) 123-4567
    </a>
    <a href="#" class="btn">Contact Us</a>
  </div>
  <button class="mobile-menu-btn" aria-label="Open Menu">
    <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
  </button>
</div>
```

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --primary: #b10b1c;
      --text-light: #ffffff;
      --text-dark: #000000;
      font-family: system-ui, -apple-system, sans-serif;
      position: relative;
      height: 650px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: var(--text-light);
      background-color: #222;
      background-image: url('https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000');
      background-size: cover;
      background-position: center;
    }
    .comp-hero::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0, 0, 0, 0.4);
    }
    .comp-hero .content {
      position: relative;
      z-index: 10;
      max-width: 900px;
      padding: 0 20px;
      margin-top: -40px; /* Adjust vertical center slightly */
    }
    .comp-hero h1 {
      font-size: 60px;
      font-weight: 300;
      line-height: 1.2;
      margin-bottom: 25px;
      text-shadow: 0 2px 10px rgba(0,0,0,0.3);
    }
    .comp-hero p {
      font-size: 20px;
      font-weight: 400;
      line-height: 1.5;
      margin-bottom: 40px;
      text-shadow: 0 1px 5px rgba(0,0,0,0.3);
      max-width: 700px;
      margin-left: auto;
      margin-right: auto;
    }
    .comp-hero .btn {
      background-color: var(--text-light);
      color: var(--text-dark);
      padding: 16px 36px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.3s, color 0.3s;
      display: inline-block;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    }
    .comp-hero .btn:hover {
      background-color: var(--primary);
      color: var(--text-light);
    }
    .comp-hero .picket-divider {
      position: absolute;
      bottom: -1px;
      left: 0;
      width: 100%;
      height: 50px;
      background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 50" preserveAspectRatio="none"><path d="M4,50 L4,15 L20,0 L36,15 L36,50 Z" fill="%23ffffff"/></svg>');
      background-size: 40px 50px;
      background-repeat: repeat-x;
      background-position: bottom left;
      z-index: 20;
    }
    @media (max-width: 768px) {
      .comp-hero { height: 500px; }
      .comp-hero h1 { font-size: 40px; }
      .comp-hero p { font-size: 16px; }
      .comp-hero .picket-divider { height: 35px; background-size: 30px 35px; }
    }
  </style>
  <div class="content">
    <h1>Quality Fences, Exceptional Service</h1>
    <p>Innovative Designs With Top-Quality Materials to Create Functional and Aesthetically Pleasing Fences</p>
    <a href="#" class="btn">Schedule a Free Consultation</a>
  </div>
  <div class="picket-divider"></div>
</div>
```

```html
<div class="comp-spacer-textured">
  <style>
    .comp-spacer-textured {
      width: 100%;
      display: flex;
      flex-direction: column;
      position: relative;
    }
    .comp-spacer-textured .top-white {
      background-color: #ffffff;
      height: 350px;
      width: 100%;
    }
    .comp-spacer-textured .divider {
      width: 100%;
      height: 80px;
      

---

## Page: Wide-Light.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary: #b10b1c;
      --text-main: #585858;
      --text-dark: #000000;
      --accent: #094d74;
      --bg: #ffffff;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      padding: 15px 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
      position: relative;
      z-index: 100;
    }
    .comp-header-logo {
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: 'Montserrat', sans-serif;
      font-weight: 900;
      font-size: 24px;
      text-decoration: none;
      letter-spacing: -0.5px;
    }
    .comp-header-logo svg {
      height: 36px;
      width: auto;
    }
    .comp-header-logo .brand-red { color: var(--primary); }
    .comp-header-logo .brand-black { color: var(--text-dark); }
    
    .comp-header-nav {
      display: flex;
      gap: 32px;
      align-items: center;
    }
    .comp-header-nav a {
      text-decoration: none;
      color: var(--text-main);
      font-size: 16px;
      font-weight: 400;
      transition: color 0.2s ease;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .comp-header-nav a:hover {
      color: var(--primary);
    }
    .comp-header-nav a svg {
      width: 10px;
      height: 10px;
      fill: currentColor;
      margin-top: 2px;
    }
    
    .comp-header-actions {
      display: flex;
      align-items: center;
      gap: 24px;
    }
    .comp-header-phone {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--accent);
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: color 0.2s ease;
    }
    .comp-header-phone:hover {
      color: var(--primary);
    }
    .comp-header-phone svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-header-btn {
      background-color: var(--primary);
      color: #ffffff;
      text-decoration: none;
      padding: 12px 28px;
      border-radius: 50px;
      font-weight: 600;
      font-size: 15px;
      transition: background-color 0.3s ease;
    }
    .comp-header-btn:hover {
      background-color: #8a0815;
    }

    @media (max-width: 1024px) {
      .comp-header-nav { display: none; }
    }
    @media (max-width: 768px) {
      .comp-header { padding: 15px 20px; }
      .comp-header-phone { display: none; }
      .comp-header-logo span { display: none; } /* Show only icon on small mobile */
    }
  </style>
  
  <a href="#" class="comp-header-logo">
    <svg viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg">
      <path d="M10,40 C10,20 30,10 50,10 C70,10 90,20 90,40" fill="none" stroke="#094d74" stroke-width="6" stroke-linecap="round"/>
      <path d="M25,40 L25,25 M40,40 L40,18 M60,40 L60,18 M75,40 L75,25" stroke="#b10b1c" stroke-width="5" stroke-linecap="round"/>
      <rect x="15" y="40" width="70" height="4" fill="#094d74"/>
    </svg>
    <div><span class="brand-red">FENCE</span><span class="brand-black">WORKS</span></div>
  </a>

  <nav class="comp-header-nav">
    <a href="#">About Us</a>
    <a href="#">Fence Styles 
      <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
    </a>
    <a href="#">Staining Services</a>
    <a href="#">Projects</a>
  </nav>

  <div class="comp-header-actions">
    <a href="tel:5551234567" class="comp-header-phone">
      <svg viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
      (555) 123-4567
    </a>
    <a href="#" class="comp-header-btn">Contact Us</a>
  </div>
</div>
```

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --primary: #b10b1c;
      --bg-overlay: rgba(0, 0, 0, 0.35);
      position: relative;
      height: 650px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: #ffffff;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      background-image: url('https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1920');
      background-size: cover;
      background-position: center 30%;
    }
    .comp-hero::before {
      content: '';
      position: absolute;
      inset: 0;
      background: var(--bg-overlay);
    }
    .comp-hero-content {
      position: relative;
      z-index: 10;
      max-width: 850px;
      padding: 0 20px;
      margin-top: -40px; /* Adjust for visual center above the picket fence */
    }
    .comp-hero h1 {
      font-family: 'Montserrat', sans-serif;
      font-size: 60px;
      font-weight: 300;
      line-height: 1.2;
      margin: 0 0 20px 0;
      letter-spacing: -0.5px;
    }
    .comp-hero p {
      font-size: 18px;
      font-weight: 400;
      line-height: 1.6;
      margin: 0 auto 35px auto;
      max-width: 700px;
    }
    .comp-hero-btn {
      display: inline-block;
      background-color: #ffffff;
      color: #000000;
      text-decoration: none;
      padding: 16px 32px;
      border-radius: 50px;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.3s ease, color 0.3s ease;
    }
    .comp-hero-btn:hover {
      background-color: var(--primary);
      color: #ffffff;
    }
    
    /* Picket Fence Bottom Divider */
    .comp-hero-picket {
      position: absolute;
      bottom: -1px; /* Prevent sub-pixel gap */
      left: 0;
      width: 100%;
      height: 50px;
      /* SVG pattern for a white picket fence pointing up */
      background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 60" preserveAspectRatio="none"><path d="M4,60 L4,20 L20,0 L36,20 L36,60 Z" fill="%23ffffff"/></svg>');
      background-size: 40px 100%;
      background-repeat: repeat-x;
      background-position: bottom left;
      z-index: 20;
    }

    @media (max-width: 768px) {
      .comp-hero { height: 500px; }
      .comp-hero h1 { font-size: 40px; }
      .comp-hero p { font-size: 16px; }
      .comp-hero-picket { height: 35px; background-size: 30px 100%; }
    }
  </style>
  
  <div class="comp-hero-content">
    <h1>Quality Fences, Exceptional<br>Service</h1>
    <p>Innovative Designs With Top-Quality Materials to Create Functional and Aesthetically Pleasing Fences</p>
    <a href="#" class="comp-hero-btn">Schedule a Free Consultation</a>
  </div>
  
  <div class="comp-hero-picket"></div>
</div>
```

```html
<div class="comp-mid-section">
  <style>
    .comp-mid-section {
      --primary: #b10b1c;
      --text-main: #585858;
      --text-dark: #000000;
      background-color: #ffffff;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      position: relative;
    }
    
    /* Large white space with subtle texture hint */
    .comp-mid-spacer {
      height: 250px;
      width: 100%;
      background: #ffffff;
      position: relative;
      overflow: hidden;
    }
    /* Simulating the subtle transition texture seen in the screenshot */
    .comp-mid-spacer::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 100px;
      background: linear-gradient(to top, rgba(245,245,245,0.8) 0%, rgba(255,255,255,0) 100%);
      mask-image: url('data:image/svg+xml;utf8,<svg viewBox="0 0 100 20" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><path d="M0,20 Q25,0 50,15 T100,20 L100,20 L0,20 Z" fill="black"/></svg>');
      mask-size: 200% 100%;
      opacity: 0.3;
    }

    .comp-mid-image {
      width: 100%;
      height: 450px;
      background-image: url('https://images.unsplash.com/photo-1516888693095-f0e05431581e?auto=format&fit=crop&q=80&w=1920');
      background-size: cover;
      background-position: center;
    }

    .comp-mid-content-wrapper {
      max-width: 1200px;
      margin: 0 auto;
      padding: 120px 20px;
      display: flex;
      justify-content: flex-end; /* Align content to the right */
    }

    .comp-mid-text-block {
      max-width: 550px;
    }

    .comp-mid-text-block h2 {
      font-family: 'Montserrat', sans-serif;
      font-size: 40px;
      font-weight: 300;
      color: var(--text-dark);
      line-height: 1.2;
      margin: 0 0 20px 0;
      letter-spacing: -0.5px;
    }

    .comp-mid-text-block p {
      font-size: 16px;
      color: var(--text-main);
      line-height: 1.7;
      margin: 0 0 30px 0;
    }

    .comp-mid-btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      text-decoration: none;
      padding: 14px 32px;
      border-radius: 50px;
      font-weight: 600;
      font-size: 15px;
      transition: background-color 0.3s ease;
    }

    .comp-mid-btn:hover {
      background-color: #8a0815;
    }

    @media (max-width: 768px) {
      .comp-mid-spacer { height: 120px; }
      .comp-mid-image { height: 300px; }
      .comp-mid-content-wrapper { justify-content: flex-start; padding: 80px 20px; }
      .comp-mid-text-block h2 { font-size: 32px; }
    }
  </style>

  <div class="comp-mid-spacer"></div>
  
  <div class="comp-mid-image" aria-label="Wooden picket fence"></div>
  
  <div class="comp-mid-content-wrapper">
    <div class="comp-mid-text-block">
      <h2>Options for Privacy,<br>Pets, and Farms</h2>
      <p>We offer a wide variety of durable and stylish fencing options to suit your needs. Browse our style gallery to get an idea of what we can do.</p>
      <a href="#" class="comp-mid-btn">Privacy Fence Styles</a>
    </div>
  </div>
</div>
```

```html
<div class="comp-bottom-cta">
  <style>
    .comp-bottom-cta {
      --primary: #b10b1c;
      --bg: #f2f2f2;
      --text-dark: #000000;
      --text-main: #585858;
      background-color: var(--bg);
      padding: 100px 20px;
      text-align: center;
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
    }
    .comp-bottom-cta h2 {
      font-family: 'Montserrat', sans-serif;
      font-size: 40px;
      font-weight: 300;
      color: var(--text-dark);
      margin: 0 0 15px 0;
      letter-spacing: -0.5px;
    }
    .comp-bottom-cta p {
      font-size: 16px;
      color: var(--text-main);
      max-width: 650px;
      margin: 0 auto 35px auto;
      line-height: 1.6;
    }
    .comp-bottom-cta-btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      text-decoration: none;
      padding: 14px 36px;
      border-radius: 50px;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.3s ease;
    }
    .comp-bottom-cta-btn:hover {
      background-color: #8a0815;
    }
    @media (max-width: 768px) {
      .comp-bottom-cta { padding: 70px 20px; }
      .comp-bottom-cta h2 { font-size: 32px; }
    }
  </style>
  
  <h2>Let's Build Something That Lasts</h2>
  <p>Discover the difference that quality and personalized service can make. We offer a variety of fencing options to suit your needs. Contact us for a quote.</p>
  <a href="#" class="comp-bottom-cta-btn">Request a Quote</a>
</div>
```

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg: #002a5c;
      --primary: #b10b1c;
      --text-light: #ffffff;
      --text-muted: #afafaf;
      --bottom-bg: #e6e6e6;
      --bottom-text: #585858;
      background-color: var(--bg);
      color: var(--text-light);
      font-family: 'Figtree', system-ui, -apple-system, sans-serif;
      position: relative;
      padding-top: 80px;
    }
    
    /* Subtle top wave effect */
    .comp-footer::before {
      content: '';
      position: absolute;
      top: -15px;
      left: 0;
      width: 100%;
      height: 16px;
      background-image: url('data:image/svg+xml;utf8,<svg viewBox="0 0 1440 16" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><path d="M0,16 Q720,0 1440,16 Z" fill="%23002a5c"/></svg>');
      background-size: 100% 100%;
    }

    .comp-footer-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px 80px 20px;
      display: grid;
      grid-template-columns: 1.2fr 1fr 1fr;
      gap: 50px;
    }

    .comp-footer-col {
      display: flex;
      flex-direction: column;
    }

    /* Red vertical dividers for columns 2 and 3 */
    .comp-footer-col:not(:first-child) {
      border-left: 2px solid var(--primary);
      padding-left: 50px;
    }

    .comp-footer-socials {
      display: flex;
      gap: 12px;
      margin-bottom: 25px;
    }
    .comp-footer-socials a {
      color: var(--primary);
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 1px solid var(--primary);
      transition: all 0.3s ease;
    }
    .comp-footer-socials a:hover {
      background: var(--primary);
      color: #ffffff;
    }
    .comp-footer-socials svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }

    .comp-footer-info {
      list-style: none;
      padding: 0;
      margin: 0 0 25px 0;
    }
    .comp-footer-info li {
      display: flex;
      gap: 12px;
      margin-bottom: 16px;
      font-size: 14px;
      line-height: 1.5;
      color: var(--text-light);
    }
    .comp-footer-info svg {
      width: 16px;
      height: 16px;
      fill: var(--primary);
      flex-shrink: 0;
      margin-top: 3px;
    }

    .comp-footer-btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      text-decoration: none;
      padding: 12px 28px;
      border-radius: 50px;
      font-weight: 600;
      font-size: 14px;
      transition: background-color 0.3s ease;
      align-self: flex-start;
    }
    .comp-footer-btn:hover {
      background-color: #8a0815;
    }

    .comp-footer-links {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .comp-footer-links li {
      margin-bottom: 16px;
    }
    .comp-footer-links a {
      color: var(--text-light);
      text-decoration: none;
      font-size: 14px;
      transition: color 0.3s ease;
    }
    .comp-footer-links a:hover {
      color: var(--primary);
    }
    .comp-footer-links .highlight {
      color: var(--primary);
    }

    .comp-footer-bottom {
      background-color: var(--bottom-bg);
      color: var(--bottom-text);
      padding: 15px 20px;
      font-size: 12px;
    }
    .comp-footer-bottom-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .comp-footer-badge {
      background: #333333;
      color: #ffffff;
      padding: 6px 12px;
      border-radius: 4px;
      font-size: 10px;
      font-weight: bold;
      text-decoration: none;
      letter-spacing: 0.5px;
    }

    @media (max-width: 900px) {
      .comp-footer-container { 
        grid-template-columns: 1fr 1fr; 
        gap: 40px;
      }
      .comp-footer-col:nth-child(3) {
        grid-column: 1 / -1;
        border-left: none;
        padding-left: 0;
      }
    }
    @media (max-width: 600px) {
      .comp-footer-container { 
        grid-template-columns: 1fr; 
        gap: 40px; 
      }
      .comp-footer-col:not(:first-child) {
        border-left: none;
        padding-left: 0;
      }
      .comp-footer-bottom-inner { 
        flex-direction: column; 
        gap: 12px; 
        text-align: center; 
      }
    }
  </style>

  <div class="comp-footer-container">
    
    <div class="comp-footer-col">
      <div class="comp-footer-socials">
        <a href="#" aria-label="Facebook">
          <svg viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
        </a>
        <a href="#" aria-label="Instagram">
          <svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.64