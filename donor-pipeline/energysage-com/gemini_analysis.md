# Reconstructed assets for energysage-com (39 pages)

## Page: About

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary: #2e46b9;
      --text-main: #222633;
      --bg-color: #ffffff;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg-color);
      border-bottom: 1px solid #eaecf4;
      position: relative;
      z-index: 100;
    }
    .comp-header__container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 80px;
    }
    .comp-header__logo {
      display: flex;
      align-items: center;
      text-decoration: none;
      color: var(--text-main);
      font-weight: 700;
      font-size: 24px;
      gap: 8px;
    }
    .comp-header__logo svg {
      height: 32px;
      width: auto;
    }
    .comp-header__nav {
      display: flex;
      gap: 24px;
      align-items: center;
    }
    .comp-header__link {
      text-decoration: none;
      color: var(--text-main);
      font-size: 14px;
      font-weight: 600;
      transition: color 0.2s;
    }
    .comp-header__link:hover {
      color: var(--primary);
    }
    .comp-header__actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .comp-header__signin {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      color: var(--text-main);
      font-size: 14px;
      font-weight: 600;
    }
    .comp-header__mobile-menu {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px;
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
  <header class="comp-header__container">
    <a href="#" class="comp-header__logo">
      <svg viewBox="0 0 200 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M25 10L10 25L25 40L40 25L25 10Z" fill="#ff9d51"/>
        <path d="M35 20L20 35L35 50L50 35L35 20Z" fill="#2e46b9"/>
        <text x="60" y="32" font-family="Arial" font-size="24" font-weight="bold" fill="#222633">CompanyLogo</text>
      </svg>
    </a>
    <nav class="comp-header__nav">
      <a href="#" class="comp-header__link">Home solar</a>
      <a href="#" class="comp-header__link">Home batteries</a>
      <a href="#" class="comp-header__link">Heat pumps</a>
      <a href="#" class="comp-header__link">EV charging</a>
      <a href="#" class="comp-header__link">More projects</a>
      <a href="#" class="comp-header__link">About us</a>
    </nav>
    <div class="comp-header__actions">
      <a href="#" class="comp-header__signin">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        Sign in
      </a>
    </div>
    <button class="comp-header__mobile-menu" aria-label="Open menu">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#222633" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
    </button>
  </header>
</div>
```

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --primary: #2e46b9;
      --primary-hover: #1d3297;
      --text-main: #222633;
      --text-light: #555555;
      --bg-color: #ddedff;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background: linear-gradient(90deg, #e6f0ff 0%, #cce0ff 100%);
      padding: 64px 20px;
      overflow: hidden;
    }
    .comp-hero__container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 48px;
      align-items: center;
    }
    .comp-hero__content {
      max-width: 540px;
    }
    .comp-hero__title {
      font-size: 48px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 16px 0;
      line-height: 1.1;
    }
    .comp-hero__subtitle {
      font-size: 18px;
      color: var(--text-main);
      margin: 0 0 32px 0;
      line-height: 1.5;
    }
    .comp-hero__form {
      display: flex;
      gap: 12px;
      margin-bottom: 16px;
    }
    .comp-hero__input-wrapper {
      position: relative;
      flex: 1;
    }
    .comp-hero__input-icon {
      position: absolute;
      left: 16px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-light);
    }
    .comp-hero__input {
      width: 100%;
      padding: 16px 16px 16px 48px;
      border: 1px solid #cfd1df;
      border-radius: 4px;
      font-size: 16px;
      font-family: inherit;
      box-sizing: border-box;
    }
    .comp-hero__button {
      background-color: var(--primary);
      color: white;
      border: none;
      border-radius: 4px;
      padding: 16px 32px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.2s;
      white-space: nowrap;
    }
    .comp-hero__button:hover {
      background-color: var(--primary-hover);
    }
    .comp-hero__privacy {
      font-size: 12px;
      color: var(--text-light);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .comp-hero__privacy a {
      color: var(--primary);
      text-decoration: none;
    }
    .comp-hero__image-wrapper {
      position: relative;
      width: 100%;
      padding-bottom: 75%; /* Aspect ratio */
    }
    .comp-hero__image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 8px;
    }
    @media (max-width: 768px) {
      .comp-hero__container {
        grid-template-columns: 1fr;
        gap: 32px;
      }
      .comp-hero__title {
        font-size: 38px;
      }
      .comp-hero__form {
        flex-direction: column;
      }
      .comp-hero__button {
        width: 100%;
      }
    }
  </style>
  <div class="comp-hero">
    <div class="comp-hero__container">
      <div class="comp-hero__content">
        <h1 class="comp-hero__title">Heat pumps</h1>
        <p class="comp-hero__subtitle">Explore heat pumps, the latest in clean heating and cooling technology. Improve your energy efficiency and stay comfortable - all year long.</p>
        <form class="comp-hero__form">
          <div class="comp-hero__input-wrapper">
            <svg class="comp-hero__input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            <input type="text" class="comp-hero__input" placeholder="02108" aria-label="Zip code">
          </div>
          <button type="button" class="comp-hero__button">Shop local offers</button>
        </form>
        <div class="comp-hero__privacy">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          Your information is safe with us. <a href="#">Privacy Policy</a>
        </div>
      </div>
      <div class="comp-hero__image-wrapper">
        <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80" alt="Woman relaxing on a yellow couch in a modern living room with a wall-mounted heat pump" class="comp-hero__image">
      </div>
    </div>
  </div>
</div>
```

```html
<div class="comp-trust-badges">
  <style>
    .comp-trust-badges {
      --text-main: #222633;
      --text-light: #646776;
      --bg-color: #f4f5f7;
      --icon-color: #ff9d51;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg-color);
      padding: 48px 20px;
    }
    .comp-trust-badges__container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 32px;
      text-align: center;
    }
    .comp-trust-badges__item {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-trust-badges__icon-wrapper {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      background-color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 16px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
      color: var(--icon-color);
    }
    .comp-trust-badges__title {
      font-size: 16px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 8px 0;
    }
    .comp-trust-badges__desc {
      font-size: 14px;
      color: var(--text-light);
      margin: 0;
      line-height: 1.5;
    }
    @media (max-width: 768px) {
      .comp-trust-badges__container {
        grid-template-columns: 1fr;
        gap: 40px;
      }
    }
  </style>
  <div class="comp-trust-badges">
    <div class="comp-trust-badges__container">
      <div class="comp-trust-badges__item">
        <div class="comp-trust-badges__icon-wrapper">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>
        </div>
        <h3 class="comp-trust-badges__title">Connect with trusted installers</h3>
        <p class="comp-trust-badges__desc">All of our local installers and contractors are pre-screened and monitored.</p>
      </div>
      <div class="comp-trust-badges__item">
        <div class="comp-trust-badges__icon-wrapper">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path></svg>
        </div>
        <h3 class="comp-trust-badges__title">Enjoy year-round comfort</h3>
        <p class="comp-trust-badges__desc">The latest heat pump models will heat and cool your space.</p>
      </div>
      <div class="comp-trust-badges__item">
        <div class="comp-trust-badges__icon-wrapper">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="3" x2="12" y2="21"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="9" y1="12" x2="15" y2="12"></line><line x1="9" y1="16" x2="15" y2="16"></line></svg>
        </div>
        <h3 class="comp-trust-badges__title">Receive unbiased support</h3>
        <p class="comp-trust-badges__desc">Our expert Energy Advisors will help you make the right decision.</p>
      </div>
    </div>
  </div>
</div>
```

```html
<div class="comp-info-section">
  <style>
    .comp-info-section {
      --primary: #2e46b9;
      --text-main: #222633;
      --text-light: #555555;
      --bg-color: #fdfaf5;
      --border-color: #eaecf4;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg-color);
      padding: 80px 20px;
    }
    .comp-info-section__container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 64px;
      align-items: center;
    }
    .comp-info-section__image-col {
      display: flex;
      justify-content: center;
    }
    .comp-info-section__image {
      max-width: 100%;
      height: auto;
    }
    .comp-info-section__content {
      max-width: 500px;
    }
    .comp-info-section__title {
      font-size: 38px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }
    .comp-info-section__desc {
      font-size: 16px;
      color: var(--text-main);
      line-height: 1.6;
      margin: 0 0 32px 0;
    }
    .comp-info-section__tabs {
      display: flex;
      gap: 24px;
      border-bottom: 1px solid var(--border-color);
      margin-bottom: 24px;
    }
    .comp-info-section__tab {
      padding: 8px 0;
      font-size: 16px;
      font-weight: 600;
      color: var(--text-light);
      cursor: pointer;
      border-bottom: 2px solid transparent;
      margin-bottom: -1px;
    }
    .comp-info-section__tab--active {
      color: var(--text-main);
      border-bottom-color: var(--text-main);
    }
    .comp-info-section__tab-content {
      font-size: 14px;
      color: var(--text-light);
      line-height: 1.6;
    }
    @media (max-width: 768px) {
      .comp-info-section__container {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      .comp-info-section__image-col {
        order: -1;
      }
      .comp-info-section__title {
        font-size: 30px;
      }
    }
  </style>
  <div class="comp-info-section">
    <div class="comp-info-section__container">
      <div class="comp-info-section__image-col">
        <svg width="400" height="300" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="300" fill="#fdfaf5"/>
          <path d="M100 200L200 150L300 200V280L200 330L100 280V200Z" fill="#eaecf4" stroke="#222633" stroke-width="2"/>
          <path d="M200 150L300 200L200 250L100 200L200 150Z" fill="#ffffff" stroke="#222633" stroke-width="2"/>
          <rect x="120" y="210" width="40" height="60" fill="#ffffff" stroke="#222633" stroke-width="2"/>
          <rect x="240" y="230" width="40" height="30" fill="#ff9d51" stroke="#222633" stroke-width="2"/>
          <path d="M320 180L340 140L360 180H320Z" fill="#ffffff" stroke="#222633" stroke-width="2"/>
          <path d="M340 140L350 110L360 140H340Z" fill="#ffffff" stroke="#222633" stroke-width="2"/>
        </svg>
      </div>
      <div class="comp-info-section__content">
        <h2 class="comp-info-section__title">What's a heat pump?</h2>
        <p class="comp-info-section__desc">An air source heat pump is a great way to heat and cool your space (yeah, it does both!). This electric-based technology can work in any home and works more efficiently than traditional HVAC systems.</p>
        <div class="comp-info-section__tabs">
          <div class="comp-info-section__tab comp-info-section__tab--active">Ductless</div>
          <div class="comp-info-section__tab">Ducted</div>
        </div>
        <div class="comp-info-section__tab-content">
          Also known as mini-splits. Heat and cool your whole home or specific rooms with small indoor "heads" or air handling units.
        </div>
      </div>
    </div>
  </div>
</div>
```

```html
<div class="comp-comparison">
  <style>
    .comp-comparison {
      --primary: #2e46b9;
      --text-main: #222633;
      --text-light: #646776;
      --bg-color: #ffffff;
      --border-color: #eaecf4;
      --success: #00a759;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg-color);
      padding: 80px 20px;
    }
    .comp-comparison__container {
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-comparison__title {
      font-size: 38px;
      font-weight: 600;
      color: var(--text-main);
      text-align: center;
      margin: 0 0 48px 0;
    }
    .comp-comparison__table {
      width: 100%;
      border-collapse: collapse;
      border: 1px solid var(--border-color);
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0,0,0,0.02);
    }
    .comp-comparison__th, .comp-comparison__td {
      padding: 24px;
      text-align: left;
      border-bottom: 1px solid var(--border-color);
    }
    .comp-comparison__th {
      background-color: #fcfcfd;
      font-weight: 600;
      color: var(--text-main);
      font-size: 14px;
    }
    .comp-comparison__th:not(:first-child) {
      text-align: center;
      width: 150px;
    }
    .comp-comparison__td:not(:first-child) {
      text-align: center;
    }
    .comp-comparison__row:last-child .comp-comparison__td {
      border-bottom: none;
    }
    .comp-comparison__item-title {
      font-weight: 600;
      font-size: 16px;
      margin: 0 0 8px 0;
      color: var(--text-main);
    }
    .comp-comparison__item-desc {
      font-size: 14px;
      color: var(--text-light);
      margin: 0;
      line-height: 1.5;
    }
    .comp-comparison__icon-check {
      color: var(--success);
    }
    .comp-comparison__icon-dash {
      color: var(--text-light);
    }
    @media (max-width: 768px) {
      .comp-comparison__th, .comp-comparison__td {
        padding: 16px;
      }
      .comp-comparison__th:not(:first-child) {
        width: 80px;
      }
      .comp-comparison__title {
        font-size: 30px;
      }
    }
  </style>
  <div class="comp-comparison">
    <div class="comp-comparison__container">
      <h2 class="comp-comparison__title">Why choose a heat pump</h2>
      <table class="comp-comparison__table">
        <thead>
          <tr>
            <th class="comp-comparison__th"></th>
            <th class="comp-comparison__th">Heat pumps</th>
            <th class="comp-comparison__th">Traditional HVAC</th>
          </tr>
        </thead>
        <tbody>
          <tr class="comp-comparison__row">
            <td class="comp-comparison__td">
              <h4 class="comp-comparison__item-title">Streamlined equipment</h4>
              <p class="comp-comparison__item-desc">Traditional HVAC requires separate systems to heat and cool your home, but a heat pump can do both.</p>
            </td>
            <td class="comp-comparison__td">
              <svg class="comp-comparison__icon-check" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </td>
            <td class="comp-comparison__td">
              <svg class="comp-comparison__icon-dash" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </td>
          </tr>
          <tr class="comp-comparison__row">
            <td class="comp-comparison__td">
              <h4 class="comp-comparison__item-title">Environmentally friendly</h4>
              <p class="comp-comparison__item-desc">Heat pumps rely on electricity and the air from outside your window, using less energy than traditional heating and cooling systems.</p>
            </td>
            <td class="comp-comparison__td">
              <svg class="comp-comparison__icon-check" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </td>
            <td class="comp-comparison__td">
              <svg class="comp-comparison__icon-dash" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </td>
          </tr>
          <tr class="comp-comparison__row">
            <td class="comp-comparison__td">
              <h4 class="comp-comparison__item-title">Incentives</h4>
              <p class="comp-comparison__item-desc">Save on your heat pump purchase with equipment rebates and states and local tax credits and rebates.</p>
            </td>
            <td class="comp-comparison__td">
              <svg class="comp-comparison__icon-check" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </td>
            <td class="comp-comparison__td">
              <svg class="comp-comparison__icon-dash" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </td>
          </tr>
          <tr class="comp-comparison__row">
            <td class="comp-comparison__td">
              <h4 class="comp-comparison__item-title">Savings over time</h4>
              <p class="comp-comparison__item-desc">Heat pumps run more efficiently than traditional HVAC systems. Pair with solar panels to maximize efficiency and savings potential.</p>
            </td>
            <td class="comp-comparison__td">
              <svg class="comp-comparison__icon-check" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </td>
            <td class="comp-comparison__td">
              <svg class="comp-comparison__icon-dash" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
```

```html
<div class="comp-video">
  <style>
    .comp-video {
      --text-main: #222633;
      --text-light: #555555;
      --bg-color: #f4f5f9;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg-color);
      padding: 80px 20px;
      text-align: center;
    }
    .comp-video__container {
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-video__title {
      font-size: 38px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 16px 0;
    }
    .comp-video__subtitle {
      font-size: 16px;
      color: var(--text-light);
      margin: 0 0 40px 0;
      line-height: 1.5;
    }
    .comp-video__wrapper {
      position: relative;
      width: 100%;
      padding-bottom: 56.25%; /* 16:9 Aspect Ratio */
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 12px 24px rgba(0,0,0,0.1);
      background-color: #000;
    }
    .comp-video__thumbnail {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.8;
    }
    .comp-video__play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 80px;
      height: 80px;
      background-color: rgba(255,255,255,0.9);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.2s;
    }
    .comp-video__play-btn:hover {
      transform: translate(-50%, -50%) scale(1.05);
    }
    .comp-video__play-icon {
      width: 32px;
      height: 32px;
      fill: var(--text-main);
      margin-left: 6px; /* optical alignment */
    }
    @media (max-width: 768px) {
      .comp-video__title {
        font-size: 30px;
      }
      .comp-video__play-btn {
        width: 60px;
        height: 60px;
      }
      .comp-video__play-icon {
        width: 24px;
        height: 24px;
      }
    }
  </style>
  <div class="comp-video">
    <div class="comp-video__container">
      <h2 class="comp-video__title">How do heat pumps work?</h2>
      <p class="comp-video__subtitle">There are many common questions homeowners have about heat pumps and we're here to help you answer them.</p>
      <div class="comp-video__wrapper">
        <img src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80" alt="Video thumbnail showing a person explaining heat pumps" class="comp-video__thumbnail">
        <div class="comp-video__play-btn" aria-label="Play video">
          <svg class="comp-video__play-icon" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </div>
      </div>
    </div>
  </div>
</div>
```

```html
<div class="comp-cta-banner">
  <style>
    .comp-cta-banner {
      --primary: #1b1763;
      --secondary: #ff9d51;
      --secondary-hover: #e88b42;
      --text-light: #ffffff;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background-color: var(--primary);
      padding: 48px 20px;
      color: var(--text-light);
    }
    .comp-cta-banner__container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 40px;
    }
    .comp-cta-banner__content {
      flex: 1;
    }
    .comp-cta-banner__title {
      font-size: 30px;
      font-weight: 600;
      margin: 0 0 8px 0;
    }
    .comp-cta-banner__desc {
      font-size: 16px;
      margin: 0;
      opacity: 0.9;
    }
    .comp-cta-banner__form-area {
      flex: 1;
      max-width: 500px;
    }
    .comp-cta-banner__form {
      display: flex;
      gap: 12px;
      margin-bottom: 12px;
    }
    .comp-cta-banner__input-wrapper {
      position: relative;
      flex: 1;
    }
    .comp-cta-banner__input-icon {
      position: absolute;
      left: 16px;
      top: 50%;
      transform: translateY(-50%);
      color: #646776;
    }
    .comp-cta-banner__input {
      width: 100%;
      padding: 16px 16px 16px 48px;
      border: none;
      border-radius: 4px;
      font-size: 16px;
      font-family: inherit;
      box-sizing: border-box;
    }
    .comp-cta-banner__button {
      background-color: var(--secondary);
      color: #222633;
      border: none;
      border-radius: 4px;
      padding: 16px 32px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.2s;
      white-space: nowrap;
    }
    .comp-cta-banner__button:hover {
      background-color: var(--secondary-hover);
    }
    .comp-cta-banner__privacy {
      font-size: 12px;
      opacity: 0.8;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .comp-cta-banner__privacy a {
      color: var(--text-light);
      text-decoration: underline;
    }
    @media (max-width: 992px) {
      .comp-cta-banner__container {
        flex-direction: column;
        align-items: flex-start;
      }
      .comp-cta-banner__form-area {
        width: 100%;
        max-width: none;
      }
    }
    @media (max-width: 576px) {
      .comp-cta-banner__form {
        flex-direction: column;
      }
      .comp-cta-banner__button {
        width: 100%;
      }
    }
  </style>
  <div class="comp-cta-banner">
    <div class="comp-cta-banner__container">
      <div class="comp-cta-banner__content">
        <h2 class="comp-cta-banner__title">Check availability in your area</h2>
        <p class="comp-cta-banner__desc">Our installer network is growing every day. Explore options in your state.</p>
      </div>
      <div class="comp-cta-banner__form-area">
        <form class="comp-cta-banner__form">
          <div class="comp-cta-banner__input-wrapper">
            <svg class="comp-cta-banner__input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            <input type="text" class="comp-cta-banner__input" placeholder="02108" aria-label="Zip code">
          </div>
          <button type="button" class="comp-cta-banner__button">Explore options</button>
        </form>
        <div class="comp-cta-banner__privacy">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          Your information is safe with us. <a href="#">Privacy Policy</a>
        </div>
      </div>
    </div>
  </div>
</div>
```

```html
<div class="comp-steps">
  <style>
    .comp-steps {
      --text-main: #222633;
      --text-light: #555555;
      --bg-color: #fdfaf5;
      --icon-color: #ff9d51;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg-color);
      padding: 80px 20px;
      text-align: center;
    }
    .comp-steps__container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-steps__header {
      margin-bottom: 64px;
    }
    .comp-steps__title {
      font-size: 38px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 16px 0;
    }
    .comp-steps__subtitle {
      font-size: 16px;
      color: var(--text-light);
      margin: 0;
    }
    .comp-steps__grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 48px;
    }
    .comp-steps__item {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-steps__icon-wrapper {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      background-color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 24px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
      color: var(--icon-color);
    }
    .comp-steps__item-title {
      font-size: 20px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 12px 0;
    }
    .comp-steps__item-desc {
      font-size: 14px;
      color: var(--text-light);
      margin: 0;
      line-height: 1.6;
    }
    @media (max-width: 768px) {
      .comp-steps__grid {
        grid-template-columns: 1fr;
        gap: 48px;
      }
      .comp-steps__title {
        font-size: 30px;
      }
    }
  </style>
  <div class="comp-steps">
    <div class="comp-steps__container">
      <div class="comp-steps__header">
        <h2 class="comp-steps__title">Join the clean heating & cooling movement with a heat pump</h2>
        <p class="comp-steps__subtitle">Hint... with CompanyName, it's a lot easier than you think.</p>
      </div>
      <div class="comp-steps__grid">
        <div class="comp-steps__item">
          <div class="comp-steps__icon-wrapper">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          </div>
          <h3 class="comp-steps__item-title">Answer a few questions</h3>
          <p class="comp-steps__item-desc">In minutes, your query will be sent to pre-screened and trustworthy installers in your area. Your contact information will stay private.</p>
        </div>
        <div class="comp-steps__item">
          <div class="comp-steps__icon-wrapper">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
          </div>
          <h3 class="comp-steps__item-title">Schedule free consultations</h3>
          <p class="comp-steps__item-desc">Experienced local installers will build customized quotes based on your home specifications.</p>
        </div>
        <div class="comp-steps__item">
          <div class="comp-steps__icon-wrapper">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
          </div>
          <h3 class="comp-steps__item-title">Compare and save</h3>
          <p class="comp-steps__item-desc">Our Energy Advisors can help you make the right decision for your needs.</p>
        </div>
      </div>
    </div>
  </div>
</div>
```

```html
<div class="comp-featured-article">
  <style>
    .comp-featured-article {
      --primary: #2e46b9;
      --text-main: #222633;
      --text-light: #555555;
      --bg-color: #f0f5ff;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg-color);
      padding: 80px 20px;
    }
    .comp-featured-article__container {
      max-width: 1000px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 64px;
      align-items: start;
    }
    .comp-featured-article__label {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--text-light);
      margin: 0 0 16px 0;
      display: block;
    }
    .comp-featured-article__title {
      font-size: 38px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 16px 0;
      line-height: 1.2;
    }
    .comp-featured-article__meta {
      font-size: 14px;
      color: var(--text-light);
      margin: 0 0 24px 0;
    }
    .comp-featured-article__excerpt {
      font-size: 16px;
      color: var(--text-main);
      line-height: 1.6;
      margin: 0 0 24px 0;
    }
    .comp-featured-article__link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--primary);
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
    }
    .comp-featured-article__link:hover {
      text-decoration: underline;
    }
    .comp-featured-article__author-box {
      background-color: white;
      padding: 24px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }
    .comp-featured-article__author {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 16px;
    }
    .comp-featured-article__avatar {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background-color: #eaecf4;
      object-fit: cover;
    }
    .comp-featured-article__author-info {
      font-size: 14px;
    }
    .comp-featured-article__author-name {
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 4px 0;
    }
    .comp-featured-article__author-title {
      color: var(--text-light);
      margin: 0;
    }
    .comp-featured-article__guidelines {
      display: flex;
      gap: 12px;
      font-size: 12px;
      color: var(--text-light);
      line-height: 1.5;
      background-color: #f8f9fa;
      padding: 16px;
      border-radius: 4px;
    }
    .comp-featured-article__guidelines a {
      color: var(--primary);
      text-decoration: none;
    }
    @media (max-width: 768px) {
      .comp-featured-article__container {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      .comp-featured-article__title {
        font-size: 30px;
      }
    }
  </style>
  <div class="comp-featured-article">
    <div class="comp-featured-article__container">
      <div class="comp-featured-article__content">
        <span class="comp-featured-article__label">LEARN MORE</span>
        <h2 class="comp-featured-article__title">Heat pumps: The clean technology changing home comfort</h2>
        <p class="comp-featured-article__meta">Updated Dec 12, 2025 • 11 min read</p>
        <p class="comp-featured-article__excerpt">Upgrading your home's HVAC system? Consider a heat pump. Sometimes called mini-splits, the world is moving toward these electric-powered, super-efficient, all-in-one heating and cooling systems.</p>
        <a href="#" class="comp-featured-article__link">
          Continue reading
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </a>
      </div>
      <div class="comp-featured-article__author-box">
        <div class="comp-featured-article__author">
          <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=100&h=100&q=80" alt="Author avatar" class="comp-featured-article__avatar">
          <div class="comp-featured-article__author-info">
            <p class="comp-featured-article__author-name">Written by: John Doe</p>
            <p class="comp-featured-article__author-title">Senior Research Analyst</p>
          </div>
        </div>
        <div class="comp-featured-article__guidelines">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0; color: var(--primary);"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>
          <div>At CompanyName, our <a href="#">editorial guidelines</a> are designed to empower you with accurate and unbiased information.</div>
        </div>
      </div>
    </div>
  </div>
</div>
```

```html
<div class="comp-blog-grid">
  <style>
    .comp-blog-grid {
      --primary: #2e46b9;
      --text-main: #222633;
      --text-light: #646776;
      --bg-color: #ffffff;
      --border-color: #eaecf4;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      font-family: var(--font-sans);
      background-color: var(--bg-color);
      padding: 80px 20px;
    }
    .comp-blog-grid__container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-blog-grid__header {
      margin-bottom: 48px;
    }
    .comp-blog-grid__title {
      font-size: 38px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 8px 0;
    }
    .comp-blog-grid__subtitle {
      font-size: 16px;
      color: var(--text-light);
      margin: 0;
    }
    .comp-blog-grid__layout {
      display: grid;
      grid-template-columns: 1fr

---

## Page: Blog

```html
<div class="comp-article-hero">
  <style>
    .comp-article-hero {
      --primary: #2e46b9;
      --text-main: #222633;
      --text-light: #646776;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      color: var(--text-main);
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 24px 24px;
    }

    .comp-article-hero .breadcrumbs {
      font-size: 14px;
      color: var(--primary);
      margin-bottom: 24px;
    }

    .comp-article-hero .breadcrumbs a {
      color: var(--primary);
      text-decoration: none;
    }

    .comp-article-hero .breadcrumbs a:hover {
      text-decoration: underline;
    }

    .comp-article-hero .breadcrumbs span {
      color: var(--text-light);
      margin: 0 8px;
    }

    .comp-article-hero h1 {
      font-size: 48px;
      font-weight: 500;
      line-height: 1.15;
      margin: 0 0 32px 0;
      color: var(--text-main);
      max-width: 900px;
    }

    .comp-article-hero .meta-container {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 48px;
      border-bottom: 1px solid #dfe1eb;
      padding-bottom: 32px;
    }

    .comp-article-hero .subtitle-col {
      flex: 1;
      max-width: 600px;
    }

    .comp-article-hero .subtitle {
      font-size: 20px;
      line-height: 1.5;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }

    .comp-article-hero .social-icons {
      display: flex;
      gap: 12px;
    }

    .comp-article-hero .social-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background-color: #eaecf4;
      color: var(--text-light);
      text-decoration: none;
      transition: background-color 0.2s;
    }

    .comp-article-hero .social-icon:hover {
      background-color: #dfe1eb;
    }

    .comp-article-hero .social-icon svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    .comp-article-hero .author-col {
      text-align: right;
      font-size: 14px;
      color: var(--text-main);
      line-height: 1.6;
    }

    .comp-article-hero .author-col p {
      margin: 0 0 4px 0;
    }

    .comp-article-hero .author-col a {
      color: var(--primary);
      text-decoration: none;
    }

    .comp-article-hero .author-col a:hover {
      text-decoration: underline;
    }

    .comp-article-hero .meta-date {
      color: var(--text-light);
      margin-top: 8px !important;
    }

    @media (max-width: 768px) {
      .comp-article-hero {
        padding: 24px 16px 16px;
      }
      
      .comp-article-hero h1 {
        font-size: 32px;
        margin-bottom: 24px;
      }

      .comp-article-hero .meta-container {
        flex-direction: column;
        gap: 24px;
      }

      .comp-article-hero .author-col {
        text-align: left;
      }
      
      .comp-article-hero .social-icons {
        order: 3;
        margin-top: 16px;
      }
      
      .comp-article-hero .subtitle-col {
        display: flex;
        flex-direction: column;
      }
    }
  </style>

  <div class="breadcrumbs">
    <a href="#">Home</a> <span>/</span> <a href="#">News</a>
  </div>
  
  <h1>Americans are rushing to install solar and batteries—here's why you should, too</h1>
  
  <div class="meta-container">
    <div class="subtitle-col">
      <p class="subtitle">Demand for home solar systems with battery storage surged 21% in 23 days on EnergySage, highlighting a fast-changing mindset among homeowners as global energy risks rise.</p>
      <div class="social-icons">
        <a href="#" class="social-icon" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
        </a>
        <a href="#" class="social-icon" aria-label="Facebook">
          <svg viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
        </a>
        <a href="#" class="social-icon" aria-label="Pinterest">
          <svg viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12 0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.627 0 12-5.373 12-12 0-6.627-5.373-12-12-12z"/></svg>
        </a>
        <a href="#" class="social-icon" aria-label="Twitter">
          <svg viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
        </a>
        <a href="#" class="social-icon" aria-label="Copy Link">
          <svg viewBox="0 0 24 24"><path d="M10.59 13.41c.41.39 1.04.39 1.45 0s.39-1.04 0-1.45c-1.55-1.55-4.07-1.55-5.62 0l-3.54 3.54c-1.55 1.55-1.55 4.07 0 5.62s4.07 1.55 5.62 0l1.41-1.41c.39-.39.39-1.04 0-1.45s-1.04-.39-1.45 0l-1.41 1.41c-.78.78-2.05.78-2.83 0s-.78-2.05 0-2.83l3.54-3.54c.78-.78 2.05-.78 2.83 0zm11.29-11.29c-1.55-1.55-4.07-1.55-5.62 0l-3.54 3.54c-1.55 1.55-1.55 4.07 0 5.62s4.07 1.55 5.62 0l1.41-1.41c.39-.39.39-1.04 0-1.45s-1.04-.39-1.45 0l-1.41 1.41c-.78.78-2.05.78-2.83 0s-.78-2.05 0-2.83l3.54-3.54c.78-.78 2.05-.78 2.83 0z"/></svg>
        </a>
      </div>
    </div>
    <div class="author-col">
      <p>Written by: <a href="#">Casey McDevitt</a></p>
      <p>Edited by: <a href="#">Emily Walker</a></p>
      <p class="meta-date">Updated Apr 13, 2026 &nbsp;&nbsp; 3 min read</p>
    </div>
  </div>
</div>
```

```html
<div class="comp-article-main">
  <style>
    .comp-article-main {
      --primary: #2e46b9;
      --text-main: #222633;
      --text-light: #646776;
      --border: #dfe1eb;
      --bg-light: #f8f9fa;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      color: var(--text-main);
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 24px;
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 64px;
    }

    /* Sidebar Styles */
    .comp-article-main .sidebar {
      position: sticky;
      top: 40px;
      align-self: start;
    }

    .comp-article-main .trust-link {
      display: block;
      font-size: 16px;
      font-weight: 600;
      color: var(--text-main);
      text-decoration: none;
      margin-bottom: 32px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--border);
    }

    .comp-article-main .toc-widget {
      /* Table of contents container */
    }

    .comp-article-main .toc-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 16px;
      cursor: pointer;
    }

    .comp-article-main .toc-header svg {
      width: 16px;
      height: 16px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .comp-article-main .toc-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .comp-article-main .toc-list li {
      margin-bottom: 16px;
    }

    .comp-article-main .toc-list a {
      font-size: 14px;
      line-height: 1.5;
      color: var(--primary);
      text-decoration: none;
      display: block;
    }

    .comp-article-main .toc-list a:hover {
      text-decoration: underline;
    }

    /* Main Content Styles */
    .comp-article-main .content-area {
      max-width: 800px;
    }

    .comp-article-main .featured-image-container {
      margin-bottom: 32px;
    }

    .comp-article-main .featured-image {
      width: 100%;
      height: auto;
      border-radius: 12px;
      display: block;
    }

    .comp-article-main .image-caption {
      font-size: 14px;
      color: var(--text-light);
      margin-top: 8px;
    }

    .comp-article-main p {
      font-size: 18px;
      line-height: 1.6;
      margin-bottom: 24px;
    }

    .comp-article-main a {
      color: var(--primary);
      text-decoration: none;
    }

    .comp-article-main a:hover {
      text-decoration: underline;
    }

    .comp-article-main h2 {
      font-size: 30px;
      font-weight: 600;
      line-height: 1.3;
      margin: 48px 0 24px 0;
    }

    .comp-article-main h3 {
      font-size: 24px;
      font-weight: 600;
      line-height: 1.3;
      margin: 32px 0 16px 0;
    }

    /* Inline Lead Widget */
    .comp-article-main .inline-widget {
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 32px;
      margin: 40px 0;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 32px;
      align-items: center;
      box-shadow: 0 4px 12px rgba(0,0,0,0.02);
    }

    .comp-article-main .inline-widget h4 {
      font-size: 24px;
      font-weight: 600;
      line-height: 1.3;
      margin: 0;
    }

    .comp-article-main .widget-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .comp-article-main .input-group {
      position: relative;
    }

    .comp-article-main .input-group svg {
      position: absolute;
      left: 16px;
      top: 50%;
      transform: translateY(-50%);
      width: 20px;
      height: 20px;
      fill: none;
      stroke: var(--text-light);
      stroke-width: 2;
    }

    .comp-article-main .input-group input {
      width: 100%;
      padding: 14px 16px 14px 48px;
      border: 1px solid var(--text-light);
      border-radius: 8px;
      font-size: 16px;
      font-family: var(--font-sans);
      box-sizing: border-box;
    }

    .comp-article-main .widget-btn {
      background-color: var(--primary);
      color: white;
      border: none;
      border-radius: 8px;
      padding: 14px 24px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      width: 100%;
      font-family: var(--font-sans);
      transition: background-color 0.2s;
    }

    .comp-article-main .widget-btn:hover {
      background-color: #1d3297;
    }

    .comp-article-main .privacy-note {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: var(--text-light);
    }

    .comp-article-main .privacy-note svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }

    /* Key Takeaways */
    .comp-article-main .key-takeaways {
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 32px;
      margin: 40px 0;
    }

    .comp-article-main .key-takeaways-label {
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      color: var(--primary);
      margin-bottom: 16px;
    }

    .comp-article-main .key-takeaways ul {
      margin: 0;
      padding-left: 20px;
    }

    .comp-article-main .key-takeaways li {
      font-size: 16px;
      line-height: 1.6;
      margin-bottom: 12px;
    }
    .comp-article-main .key-takeaways li:last-child {
      margin-bottom: 0;
    }

    /* Callout Box */
    .comp-article-main .callout-box {
      border: 1px solid var(--primary);
      border-radius: 8px;
      padding: 16px 24px;
      margin: 32px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      text-decoration: none;
      transition: background-color 0.2s;
    }

    .comp-article-main .callout-box:hover {
      background-color: #f4f5f9;
    }

    .comp-article-main .callout-text {
      color: var(--primary);
      font-size: 16px;
      font-weight: 500;
    }

    .comp-article-main .callout-box svg {
      width: 20px;
      height: 20px;
      fill: none;
      stroke: var(--primary);
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    /* Bottom Actions */
    .comp-article-main .bottom-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 64px;
      padding-top: 32px;
      border-top: 1px solid var(--border);
    }

    .comp-article-main .back-to-top {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--primary);
      text-decoration: none;
      font-weight: 500;
    }

    .comp-article-main .back-to-top svg {
      width: 16px;
      height: 16px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .comp-article-main .share-socials {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .comp-article-main .share-socials span {
      font-weight: 600;
      margin-right: 8px;
    }

    .comp-article-main .share-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background-color: var(--text-light);
      color: white;
      text-decoration: none;
      transition: background-color 0.2s;
    }

    .comp-article-main .share-icon:hover {
      background-color: var(--text-main);
    }

    .comp-article-main .share-icon svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    @media (max-width: 992px) {
      .comp-article-main {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      .comp-article-main .sidebar {
        position: static;
        order: -1; /* Move sidebar to top on mobile */
      }
      .comp-article-main .trust-link {
        display: none; /* Often hidden on mobile to save space, or moved */
      }
      .comp-article-main .toc-widget {
        border: 1px solid var(--border);
        border-radius: 8px;
        padding: 16px;
      }
      .comp-article-main .toc-list {
        display: none; /* Collapsed by default on mobile */
      }
      .comp-article-main .inline-widget {
        grid-template-columns: 1fr;
        gap: 24px;
        padding: 24px;
      }
    }
  </style>

  <aside class="sidebar">
    <a href="#" class="trust-link">Why trust EnergySage?</a>
    <div class="toc-widget">
      <div class="toc-header">
        Table of contents
        <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>
      </div>
      <ul class="toc-list">
        <li><a href="#">Looming energy crisis sparks demand jump for solar and storage</a></li>
        <li><a href="#">The conflict in Iran isn't the only thing driving people to go solar</a></li>
        <li><a href="#">Solar-plus-storage is a form of energy independence</a></li>
      </ul>
    </div>
  </aside>

  <main class="content-area">
    <div class="featured-image-container">
      <img src="https://images.unsplash.com/photo-1508514177221-188b1c77eca2?auto=format&fit=crop&q=80&w=1200" alt="Modern house with solar panels and battery storage" class="featured-image" />
      <p class="image-caption">EnergySage</p>
    </div>

    <p>Americans aren't just going solar; they're hedging against geopolitical and utility uncertainty.</p>
    <p>According to new EnergySage data, quote requests for <a href="#">solar paired with battery storage</a> jumped 21% in just 23 days, a sharp reversal after demand cooled earlier this year when <a href="#">federal tax credits expired</a>.</p>
    <p>That kind of spike doesn't happen in a vacuum. It's a response to a growing sense that the energy system—both in the U.S. and globally—is becoming less predictable. Between geopolitical tensions (<a href="#">namely with Iran</a>), rising electricity demand, grid reliability concerns, and more frequent extreme weather events, homeowners are increasingly seeing solar-plus-storage—residential energy systems that pair solar panels with battery energy storage—as less of a "nice-to-have" upgrade and more of a practical way to control their energy costs and keep the lights on.</p>
    <p>For a growing number of homeowners, waiting to enhance their <a href="#">energy independence</a> is starting to feel like the bigger risk. Americans aren't just window-shopping for solar anymore—they're acting on it, and quickly.</p>

    <div class="inline-widget">
      <h4>Find out what solar + batteries cost in your area in 2026</h4>
      <div class="widget-form">
        <div class="input-group">
          <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
          <input type="text" placeholder="ZIP code" />
        </div>
        <button class="widget-btn">See local offers</button>
        <div class="privacy-note">
          <svg viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>
          <span>Your information is safe with us. <a href="#">Privacy Policy</a></span>
        </div>
      </div>
    </div>

    <div class="key-takeaways">
      <div class="key-takeaways-label">Key Takeaways</div>
      <ul>
        <li>Demand for solar-plus-storage is rising quickly—even without incentives—signaling homeowners are acting on urgency, not just savings.</li>
        <li>Growing energy risks, from geopolitical tensions to extreme weather events to rising AI electricity demand, are already pushing prices higher and straining the grid.</li>
        <li>Solar-plus-storage gives homeowners more control by reducing reliance on the grid, lowering exposure to volatile energy costs, and providing backup power during outages.</li>
      </ul>
    </div>

    <h2>Looming energy crisis sparks demand jump for solar and storage</h2>
    <p>Demand for solar-plus-storage systems increased 21% in March 2026 on EnergySage—a meaningful jump in just a few weeks. What stands out even more is the timing: Interest had softened earlier this year after federal tax credits expired at the end of 2025.</p>
    <p>So what changed?</p>
    <p>Part of the answer lies in rising geopolitical tension—particularly the escalating conflict involving Iran. A key flashpoint is the Strait of Hormuz, a narrow shipping route that carries roughly a fifth of the world's oil supply. Following recent U.S. strikes, Iran moved to restrict passage through the strait, tightening global supply and pushing oil and gas prices higher almost immediately.</p>
    <p>That kind of volatility <a href="#">shows up in utility bills</a>, fuel costs, and broader economic uncertainty. Fossil fuels, which still power most homes, are tied to global supply chains and geopolitical dynamics. When those systems get disrupted, prices follow. And homeowners are paying closer attention to the risks baked into the current energy system.</p>
    <p>Installing solar alone can lower electricity bills, but <a href="#">adding a battery</a> is what protects homeowners when the grid fails. Solar-plus-storage systems insulate homeowners from the volatility of geopolitically dependent fossil fuels. Instead of being fully exposed to market swings through utility bills, they can generate and store their own electricity, cutting reliance on the grid and bringing more predictability to an otherwise volatile energy system.</p>

    <a href="#" class="callout-box">
      <span class="callout-text">Retrofit batteries: How to add storage to your solar panel system</span>
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>

    <h2>The conflict in Iran isn't the only thing driving people to go solar</h2>
    <p>Geopolitics might be the spark, but it's not the whole story. Several longer-term trends are pushing homeowners in the same direction.</p>
    
    <h3>Extreme weather events</h3>
    <p>Between wildfires, hurricanes, and winter storms, outages are becoming <a href="#">more common and more disruptive</a>. These events not only threaten power reliability but also <a href="#">drive up electricity prices</a> as utility companies scramble to reinforce damaged infrastructure and meet demand. While solar panels can reduce your bill, they won't power your home during an outage without a battery.</p>

    <h3>Utility rate hikes</h3>
    <p>Electricity demand is rising rapidly, and a major driver is the explosion of <a href="#">data centers and AI infrastructure</a>. These facilities require massive, always-on power, and that surge in demand is putting new strain on the grid—while also pushing electricity prices higher. As utilities invest to keep up and manage tighter supply, those costs are increasingly being passed on to customers through higher rates.</p>

    <h3>Aging grid infrastructure</h3>
    <p>Much of the U.S. grid was built decades ago and wasn't designed for today's electricity demand levels. As homes, businesses, and new technologies draw more power, utilities face mounting pressure to upgrade aging equipment. That strain can drive higher rates as maintenance and expansion <a href="#">costs are passed on to customers</a>—and can also increase the risk of outages. For homeowners, this makes solar paired with battery storage more appealing, offering both cost protection and reliable power when the grid is stretched.</p>

    <h2>Solar-plus-storage is a form of energy independence</h2>
    <p>All of this is changing how people think about energy. Solar used to be mostly about savings. Now, when you pair it with a battery, it becomes a way to take control. You can store excess power, use it when electricity is most expensive, and keep your home running when the grid goes down.</p>
    <p>More homeowners are realizing that solar-plus-storage isn't just a clean energy upgrade—it's a hedge, a backup plan, and a long-term play for stability in a system that's starting to feel anything but stable.</p>

    <div class="inline-widget">
      <h4>Find out what solar + batteries cost in your area in 2026</h4>
      <div class="widget-form">
        <div class="input-group">
          <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
          <input type="text" placeholder="ZIP code" />
        </div>
        <button class="widget-btn">See local offers</button>
        <div class="privacy-note">
          <svg viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>
          <span>Your information is safe with us. <a href="#">Privacy Policy</a></span>
        </div>
      </div>
    </div>

    <div class="bottom-actions">
      <a href="#" class="back-to-top">
        <svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
        Back to the top
      </a>
      <div class="share-socials">
        <span>Share on social:</span>
        <a href="#" class="share-icon" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.11

---

## Page: Button-Default-0.Png

### Service Category Button
- **Category:** Service Card
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** service-card, large-tap-target, category-selection
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-service-category-button">
  <style>
    .comp-service-category-button {
      /* Design Tokens */
      --color-text-primary: #1b1763; /* Matches --color-text-3 from tokens */
      --color-bg-surface: #f4f7fb; /* Exact color sampled from screenshot */
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --font-size-heading: 30px; /* Matches h2 scale from tokens */
      --font-weight-semibold: 600;
      --radius-md: 8px;
    }

    .comp-service-category-button .category-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      min-width: 240px;
      min-height: 200px;
      background-color: var(--color-bg-surface);
      border: none;
      border-radius: var(--radius-md);
      cursor: pointer;
      padding: 32px;
      text-decoration: none;
      transition: background-color 0.2s ease, transform 0.1s ease;
    }

    .comp-service-category-button .category-btn:hover {
      background-color: #e9edf5; /* Slightly darker shade for hover state */
    }
    
    .comp-service-category-button .category-btn:active {
      transform: scale(0.98);
    }

    .comp-service-category-button .category-label {
      color: var(--color-text-primary);
      font-family: var(--font-sans);
      font-size: var(--font-size-heading);
      font-weight: var(--font-weight-semibold);
      line-height: 1.2;
      text-align: center;
      margin: 0;
      letter-spacing: -0.02em;
    }

    /* Responsive adjustments */
    @media (max-width: 768px) {
      .comp-service-category-button .category-btn {
        min-height: 160px;
        min-width: 100%;
      }
      .comp-service-category-button .category-label {
        font-size: 24px; /* Scale down slightly on smaller screens */
      }
    }
  </style>
  
  <button class="category-btn" type="button">
    <span class="category-label">Home solar</span>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text-primary: #1b1763` (Text), `--color-bg-surface: #f4f7fb` (Background)
- Typography: `font-family: 'Plus Jakarta Sans'`, `font-size: 30px`, `font-weight: 600`
- Border Radius: `8px` (Standard medium radius)

---

## Page: Button-Default-1.Png

### [Category Label]
- **Category:** Navigation
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** label, category, text-block
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-category-label">
  <style>
    .comp-category-label {
      /* Design Tokens */
      --color-text: #1b1763; /* Dark Navy from tokens */
      --color-bg: #f4f7fb; /* Light grayish-blue background */
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      
      /* Component Styles */
      background-color: var(--color-bg);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 48px 64px; /* Generous padding to match the screenshot's spatial proportions */
      box-sizing: border-box;
      width: 100%;
      max-width: 400px; /* Constrain width for demonstration */
    }
    
    .comp-category-label .label-text {
      color: var(--color-text);
      font-family: var(--font-sans);
      font-size: 32px; /* Based on typography scale */
      font-weight: 700; /* Bold weight */
      line-height: 1.2;
      margin: 0;
      letter-spacing: -0.5px; /* Slight negative tracking for large bold text */
      text-align: center;
    }

    /* Responsive adjustments */
    @media (max-width: 768px) {
      .comp-category-label {
        padding: 32px 24px;
      }
      .comp-category-label .label-text {
        font-size: 28px;
      }
    }
  </style>
  
  <h2 class="label-text">Home batteries</h2>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #1b1763`, `--color-bg: #f4f7fb`
- Spacing: `padding: 48px 64px`
- Typography: `font-size: 32px`, `font-weight: 700`, `font-family: 'Plus Jakarta Sans'`

---

## Page: Button-Default-2.Png

### Category Button
- **Category:** Button
- **Position:** standalone
- **Conversion Function:** navigation
- **Tags:** button, category-link, default-state
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-category-button">
  <style>
    .comp-category-button {
      /* Design Tokens */
      --bg-color: #f4f7fb; /* Approximated light blue/grey background from image */
      --text-color: #1b1763; /* Exact match to --color-text-3 */
      --font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --radius: 8px; /* Standard button radius from tokens */
      
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--bg-color);
      padding: 24px 48px;
      border-radius: var(--radius);
      cursor: pointer;
      border: none;
      text-decoration: none;
      transition: background-color 0.2s ease;
    }
    
    .comp-category-button:hover {
      background-color: #e2e8f0;
    }

    .comp-category-button .btn-text {
      color: var(--text-color);
      font-family: var(--font-family);
      font-size: 30px; /* Matched to --font-size-30 */
      font-weight: 700;
      line-height: 1.2;
      margin: 0;
      letter-spacing: -0.5px;
    }

    @media (max-width: 768px) {
      .comp-category-button {
        padding: 16px 32px;
      }
      .comp-category-button .btn-text {
        font-size: 24px;
      }
    }
  </style>
  
  <button class="comp-category-button" type="button">
    <span class="btn-text">Heat pumps</span>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #f4f7fb` (approximate), `--text-color: #1b1763` (from `--color-text-3`)
- Typography: `--font-family: 'Plus Jakarta Sans'`, `font-size: 30px` (from `--font-size-30`), `font-weight: 700`
- Spacing: `padding: 24px 48px`
- Border Radius: `border-radius: 8px` (from `--radius-md`)

---

## Page: Button-Default-Lg-0.Png

### Button Default Large
- **Category:** Call to Action
- **Position:** Any
- **Conversion Function:** direct-response
- **Tags:** button, cta, primary-action, large-button
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-default-lg">
  <style>
    .comp-button-default-lg {
      /* Design Tokens */
      --color-button-bg: #ff9d51; /* Secondary brand color */
      --color-button-text: #1b1763; /* Primary dark color */
      --color-container-bg: #222633; /* Dark background for contrast matching screenshot */
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --radius-button: 24px;
      
      /* Presentation container to match screenshot context */
      background-color: var(--color-container-bg);
      padding: 24px;
      display: inline-flex;
      justify-content: center;
      align-items: center;
    }

    .comp-button-default-lg .es-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--color-button-bg);
      color: var(--color-button-text);
      font-family: var(--font-sans);
      font-size: 20px;
      font-weight: 600;
      line-height: 28px;
      padding: 14px 32px;
      border-radius: var(--radius-button);
      text-decoration: none;
      border: none;
      cursor: pointer;
      transition: opacity 0.2s ease, transform 0.1s ease;
      text-align: center;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .comp-button-default-lg .es-btn:hover {
      opacity: 0.9;
    }

    .comp-button-default-lg .es-btn:active {
      transform: scale(0.98);
    }
  </style>
  
  <button class="es-btn" type="button">
    Shop local offers
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--color-button-bg: #ff9d51`, `--color-button-text: #1b1763`, `--color-container-bg: #222633`
- Spacing: `padding: 14px 32px`
- Typography: `font-size: 20px`, `font-weight: 600`, `line-height: 28px`, `font-family: 'Plus Jakarta Sans'`
- Borders: `border-radius: 24px`

---

## Page: Button-Default-Md-0.Png

### Primary CTA Button
- **Category:** Direct-Response
- **Position:** mid page
- **Conversion Function:** direct-response, education
- **Tags:** button, cta, ev-charging
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-primary-cta-button">
  <style>
    .comp-primary-cta-button {
      /* Design Tokens */
      --color-primary: #2e46b9;
      --color-secondary: #ff9d51;
      --color-text-dark: #1b1763;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --radius-lg: 16px;
      --font-size-18: 18px;
      
      /* Contextual background matching the screenshot's tight crop */
      background-color: var(--color-primary);
      padding: 12px;
      display: inline-flex;
      justify-content: center;
      align-items: center;
    }

    .comp-primary-cta-button .btn {
      background-color: var(--color-secondary);
      color: var(--color-text-dark);
      font-family: var(--font-sans);
      font-size: var(--font-size-18);
      font-weight: 600;
      padding: 16px 32px;
      border-radius: var(--radius-lg);
      text-decoration: none;
      border: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      line-height: 1.2;
      transition: transform 0.2s ease, opacity 0.2s ease;
      white-space: nowrap;
    }

    .comp-primary-cta-button .btn:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }
    
    @media (max-width: 768px) {
      .comp-primary-cta-button .btn {
        padding: 14px 24px;
        font-size: 16px;
      }
    }
  </style>
  <a href="#" class="btn">Learn more about EV charging</a>
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary: #2e46b9`, `--color-secondary: #ff9d51`, `--color-text-dark: #1b1763`
- Spacing: `padding: 16px 32px`
- Typography: `font-size: 18px`, `font-weight: 600`, `font-family: 'Plus Jakarta Sans'`
- Borders: `border-radius: 16px`

---

## Page: Button-Default-Md-1.Png

### Primary CTA Button
- **Category:** Direct-Response
- **Position:** Any
- **Conversion Function:** lead-gen
- **Tags:** button, cta, primary-action, solid-button
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-primary-cta-button">
  <style>
    .comp-primary-cta-button {
      /* Design Tokens */
      --color-bg-context: #2e46b9; /* Primary brand color used as background context */
      --color-btn-bg: #ff9d51; /* Secondary brand color */
      --color-btn-text: #1b1763; /* Dark text color */
      --font-sans: 'Plus Jakarta Sans', sans-serif;
      --radius-lg: 16px; /* Approximated from visual */
      
      /* Container styling to match the screenshot's context */
      background-color: var(--color-bg-context);
      padding: 24px 48px;
      display: inline-flex;
      justify-content: center;
      align-items: center;
    }

    .comp-primary-cta-button .btn {
      background-color: var(--color-btn-bg);
      color: var(--color-btn-text);
      font-family: var(--font-sans);
      font-size: 22px;
      font-weight: 700;
      line-height: 1.2;
      padding: 16px 40px;
      border: none;
      border-radius: var(--radius-lg);
      cursor: pointer;
      text-align: center;
      text-decoration: none;
      display: inline-block;
      transition: opacity 0.2s ease, transform 0.1s ease;
    }

    .comp-primary-cta-button .btn:hover {
      opacity: 0.95;
    }
    
    .comp-primary-cta-button .btn:active {
      transform: scale(0.98);
    }
  </style>
  
  <button class="btn">Get started</button>
  
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary: #2e46b9` (context background), `--color-secondary: #ff9d51` (button background), `--color-text-3: #1b1763` (button text)
- Typography: `font-family: 'Plus Jakarta Sans'`, `font-size: 22px`, `font-weight: 700`
- Border Radius: `--radius-lg: 16px`

---

## Page: Button-Default-Md-2.Png

### Primary Call to Action Button
- **Category:** Direct-Response
- **Position:** flexible
- **Conversion Function:** lead-gen
- **Tags:** button, cta, primary-action, high-contrast
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-primary-cta-button">
  <style>
    .comp-primary-cta-button {
      /* Design Tokens */
      --btn-bg-color: #ff9d51; /* Secondary brand color */
      --btn-text-color: #1b1763; /* Primary dark blue */
      --font-family-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --btn-border-radius: 24px;
      
      /* Presentation wrapper to match the screenshot's dark starry background */
      background-color: #1b1763;
      background-image: 
        radial-gradient(circle at 20% 30%, rgba(255,255,255,0.15) 1px, transparent 1.5px),
        radial-gradient(circle at 80% 70%, rgba(255,255,255,0.15) 1.5px, transparent 2px),
        radial-gradient(circle at 50% 10%, rgba(255,255,255,0.1) 1px, transparent 1.5px);
      background-size: 100px 100px;
      padding: 48px;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .comp-primary-cta-button .btn-primary {
      background-color: var(--btn-bg-color);
      color: var(--btn-text-color);
      font-family: var(--font-family-sans);
      font-size: 24px;
      font-weight: 700;
      text-decoration: none;
      padding: 18px 48px;
      border-radius: var(--btn-border-radius);
      border: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      line-height: 1.2;
      letter-spacing: -0.01em;
      transition: transform 0.2s ease, filter 0.2s ease;
      box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 12px;
    }

    .comp-primary-cta-button .btn-primary:hover {
      filter: brightness(1.05);
      transform: translateY(-2px);
      box-shadow: rgba(0, 0, 0, 0.15) 0px 6px 16px;
    }
    
    .comp-primary-cta-button .btn-primary:active {
      transform: translateY(0);
      box-shadow: rgba(0, 0, 0, 0.1) 0px 2px 8px;
    }

    @media (max-width: 768px) {
      .comp-primary-cta-button {
        padding: 32px 20px;
      }
      .comp-primary-cta-button .btn-primary {
        font-size: 20px;
        padding: 16px 40px;
        width: 100%;
        max-width: 300px;
      }
    }
  </style>
  
  <a href="#" class="btn-primary">Get started</a>
</div>
```

**Design Tokens Used:**
- Colors: `--btn-bg-color: #ff9d51`, `--btn-text-color: #1b1763`, wrapper background `#1b1763`
- Spacing: padding `18px 48px`
- Typography: font-family `Plus Jakarta Sans`, font-size `24px`, font-weight `700`
- Border Radius: `24px`

---

## Page: Button-Outline-Md-0.Png

### Back Navigation Button
- **Category:** Navigation UI Element
- **Position:** Typically top-left of a container, modal, or page header
- **Conversion Function:** navigation, user-flow-control
- **Tags:** icon-button, circular-button, back-arrow, micro-interaction
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-back-navigation-button">
  <style>
    .comp-back-navigation-button {
      /* Design Tokens */
      --color-primary: #2e46b9;
      --color-accent: #eaecf4;
      --color-accent-hover: #dfe1eb;
      --btn-size: 48px;
      --icon-size: 24px;
      
      display: inline-block;
    }

    .comp-back-navigation-button .back-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--btn-size);
      height: var(--btn-size);
      border-radius: 50%;
      background-color: var(--color-accent);
      color: var(--color-primary);
      border: none;
      cursor: pointer;
      padding: 0;
      transition: background-color 0.2s ease, transform 0.1s ease;
      outline: none;
      -webkit-tap-highlight-color: transparent;
    }

    .comp-back-navigation-button .back-btn:hover {
      background-color: var(--color-accent-hover);
    }

    .comp-back-navigation-button .back-btn:active {
      transform: scale(0.95);
    }

    .comp-back-navigation-button .back-btn:focus-visible {
      box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px var(--color-primary);
    }

    .comp-back-navigation-button .back-btn svg {
      width: var(--icon-size);
      height: var(--icon-size);
      display: block;
    }
  </style>
  
  <button class="back-btn" aria-label="Go back">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 12H4M4 12L10 18M4 12L10 6" />
    </svg>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary: #2e46b9` (Icon color), `--color-accent: #eaecf4` (Button background), `--color-neutral-700: #dfe1eb` (Hover state background)
- Spacing/Sizing: `48px` (Button diameter), `24px` (Icon size)
- Border Radius: `50%` (Circular shape)

---

## Page: Button-Outline-Md-1.Png

### Circular Arrow Button
- **Category:** Navigation
- **Position:** any
- **Conversion Function:** navigation
- **Tags:** button, icon, arrow, circular, navigation
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-circular-arrow-button">
  <style>
    .comp-circular-arrow-button {
      display: inline-block;
    }
    
    .comp-circular-arrow-button__btn {
      /* Design Tokens */
      --bg-color: #eaecf4; /* Accent color */
      --icon-color: #2e46b9; /* Primary color */
      --size: 48px;
      
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--size);
      height: var(--size);
      background-color: var(--bg-color);
      color: var(--icon-color);
      border-radius: 50%;
      border: none;
      cursor: pointer;
      padding: 0;
      outline: none;
      transition: opacity 0.2s ease, transform 0.1s ease;
    }
    
    .comp-circular-arrow-button__btn:hover {
      opacity: 0.9;
    }
    
    .comp-circular-arrow-button__btn:active {
      transform: scale(0.96);
    }
    
    .comp-circular-arrow-button__btn svg {
      width: 24px;
      height: 24px;
      display: block;
    }
  </style>
  
  <button class="comp-circular-arrow-button__btn" aria-label="Next">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #eaecf4`, `--icon-color: #2e46b9`
- Spacing/Sizing: `width: 48px`, `height: 48px`
- Border Radius: `50%` (circular)

---

## Page: Button-Primary-Md-0.Png

### Primary CTA Button
- **Category:** Call to Action
- **Position:** Any
- **Conversion Function:** lead-gen
- **Tags:** button, primary, cta, direct-response
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-primary-cta-button">
  <style>
    .comp-primary-cta-button {
      /* Design Tokens */
      --color-primary: #2e46b9;
      --color-text-inverse: #ffffff;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --font-size-button: 18px;
      --font-weight-button: 700;
      --line-height-button: 24px;
      --radius-lg: 16px;
      --spacing-y: 16px;
      --spacing-x: 32px;
      
      display: inline-block;
    }
    
    .comp-primary-cta-button .btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--color-primary);
      color: var(--color-text-inverse);
      font-family: var(--font-sans);
      font-size: var(--font-size-button);
      font-weight: var(--font-weight-button);
      line-height: var(--line-height-button);
      padding: var(--spacing-y) var(--spacing-x);
      border-radius: var(--radius-lg);
      border: none;
      cursor: pointer;
      text-decoration: none;
      text-align: center;
      transition: opacity 0.2s ease, transform 0.1s ease;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    
    .comp-primary-cta-button .btn-primary:hover {
      opacity: 0.95;
    }
    
    .comp-primary-cta-button .btn-primary:active {
      transform: scale(0.98);
    }
  </style>
  
  <a href="#" class="btn-primary" role="button">Get your free estimate</a>
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary: #2e46b9`, `--color-text-inverse: #ffffff`
- Spacing: `padding: 16px 32px`
- Typography: `font-family: 'Plus Jakarta Sans'`, `font-size: 18px`, `font-weight: 700`
- Borders: `border-radius: 16px`

---

## Page: Button-Primary-Md-1.Png

### Button Primary Medium
- **Category:** Button
- **Position:** N/A
- **Conversion Function:** direct-response
- **Tags:** button, cta, primary, icon-right
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-button-primary-md">
  <style>
    .comp-button-primary-md {
      /* Using a visual match for the background as it appears to be a specific contextual color or overlay not explicitly defined in the core palette */
      --btn-bg: #524b43; 
      --btn-text: #ffffff;
      --font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --font-size: 24px;
      --font-weight: 600;
      --padding-y: 14px;
      --padding-x: 28px;
      --gap: 12px;
      --radius: 4px; /* Estimated radius as corners are cropped in source */
      
      display: inline-block;
    }

    .comp-button-primary-md .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--gap);
      background-color: var(--btn-bg);
      color: var(--btn-text);
      font-family: var(--font-family);
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      padding: var(--padding-y) var(--padding-x);
      border: none;
      border-radius: var(--radius);
      cursor: pointer;
      text-decoration: none;
      line-height: 1;
      transition: opacity 0.2s ease;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .comp-button-primary-md .btn:hover {
      opacity: 0.9;
    }

    .comp-button-primary-md .btn svg {
      width: 1.1em;
      height: 1.1em;
      display: block;
      margin-top: 2px; /* Slight optical alignment adjustment */
    }
  </style>
  <button class="btn" type="button">
    Get started
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: Custom visual match `#524b43` (background), `--color-neutral-200: #ffffff` (text)
- Typography: `--font-sans: 'Plus Jakarta Sans'`, `--font-size-24: 24px`, weight 600
- Spacing: Custom padding to match visual proportions

---

## Page: Button-Primary-Md-2.Png

### Get Started CTA
- **Category:** Direct Response
- **Position:** Any
- **Conversion Function:** lead-gen, direct-response
- **Tags:** button, cta, primary-action, dark-theme
- **Reusability:** high

**Reconstructed HTML:**

```html
<div class="comp-get-started-cta">
  <style>
    .comp-get-started-cta {
      /* Design Tokens */
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --color-text: #ffffff;
      --color-bg: #222633; /* Using neutral-50 for the dark background context */
      
      /* Component Container (added for visibility of white text) */
      background-color: var(--color-bg);
      padding: 24px 48px;
      display: inline-flex;
      justify-content: center;
      align-items: center;
      border-radius: 4px; /* Slight rounding for the container if used as a standalone block */
    }

    .comp-get-started-cta .cta-link {
      display: inline-flex;
      align-items: center;
      gap: 16px;
      color: var(--color-text);
      font-family: var(--font-sans);
      text-decoration: none;
      transition: opacity 0.2s ease, transform 0.2s ease;
      cursor: pointer;
    }

    .comp-get-started-cta .cta-link:hover {
      opacity: 0.9;
      transform: translateX(4px); /* Subtle interaction cue */
    }

    .comp-get-started-cta .cta-text {
      font-size: 24px;
      font-weight: 600;
      line-height: 28px;
      letter-spacing: -0.2px; /* Slight tightening for bold display text */
    }

    .comp-get-started-cta .cta-icon {
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .comp-get-started-cta .cta-icon svg {
      width: 100%;
      height: 100%;
      display: block;
    }

    /* Responsive adjustments */
    @media (max-width: 768px) {
      .comp-get-started-cta {
        padding: 16px 32px;
      }
      .comp-get-started-cta .cta-text {
        font-size: 20px;
        line-height: 24px;
      }
      .comp-get-started-cta .cta-icon {
        width: 24px;
        height: 24px;
      }
    }
  </style>
  
  <a href="#" class="cta-link" aria-label="Get started with our services">
    <span class="cta-text">Get started</span>
    <span class="cta-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 12H21M21 12L14 5M21 12L14 19" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </span>
  </a>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #ffffff`, `--color-bg: #222633`
- Typography: `--font-sans: 'Plus Jakarta Sans'`, `font-size: 24px`, `font-weight: 600`
- Spacing: `gap: 16px`

---

## Page: Card-Default-0.Png

```html
<div class="comp-service-carousel">
  <!--
    Category: Service Carousel
    Position: mid page
    Conversion Function: navigation, education, direct-response
    Tags: carousel, service-cards, horizontal-scroll, image-cards
    Reusability: high
  -->
  <style>
    .comp-service-carousel {
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --color-white: #ffffff;
      --color-primary: #2e46b9;
      --color-primary-hover: #23358c;
      --radius-lg: 16px;
      --radius-md: 8px;
      --spacing-20: 20px;
      
      width: 100%;
      overflow: hidden;
      background-color: #ffffff;
      font-family: var(--font-sans);
      padding: 40px 0;
      display: flex;
      justify-content: center;
      box-sizing: border-box;
    }

    .comp-service-carousel * {
      box-sizing: border-box;
    }

    .comp-service-carousel .carousel-track {
      display: flex;
      gap: var(--spacing-20);
      height: 560px;
      /* Center the track to match the cropped screenshot look */
      margin: 0 auto;
    }

    .comp-service-carousel .card {
      position: relative;
      border-radius: var(--radius-lg);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      text-decoration: none;
      color: var(--color-white);
      flex-shrink: 0;
      background-color: #222633; /* Fallback */
    }

    .comp-service-carousel .card-bg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-size: cover;
      background-position: center;
      z-index: 1;
      transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
    }

    .comp-service-carousel .card:hover .card-bg {
      transform: scale(1.04);
    }

    /* Dark gradient overlay for text readability */
    .comp-service-carousel .card::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 75%;
      background: linear-gradient(180deg, rgba(14, 19, 17, 0) 0%, rgba(14, 19, 17, 0.85) 100%);
      z-index: 2;
      pointer-events: none;
    }

    .comp-service-carousel .card-content {
      position: relative;
      z-index: 3;
    }

    /* Standard Card Styles */
    .comp-service-carousel .standard-card {
      width: 280px;
    }

    .comp-service-carousel .standard-card .card-content {
      padding: 32px 24px;
    }

    .comp-service-carousel .standard-card h3 {
      font-size: 32px;
      font-weight: 600;
      line-height: 1.15;
      margin: 0 0 12px 0;
      letter-spacing: -0.5px;
    }

    .comp-service-carousel .standard-card .link {
      font-size: 16px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: gap 0.2s ease;
    }

    .comp-service-carousel .standard-card:hover .link {
      gap: 12px;
    }

    /* Featured Card Styles */
    .comp-service-carousel .featured-card {
      width: 560px;
    }

    .comp-service-carousel .featured-card .card-content {
      padding: 40px 32px;
    }

    .comp-service-carousel .featured-card h2 {
      font-size: 44px;
      font-weight: 700;
      line-height: 1.1;
      margin: 0 0 16px 0;
      letter-spacing: -1px;
    }

    .comp-service-carousel .featured-card p {
      font-size: 18px;
      font-weight: 400;
      line-height: 1.4;
      margin: 0 0 32px 0;
      opacity: 0.95;
      max-width: 420px;
    }

    .comp-service-carousel .btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      background-color: var(--color-primary);
      color: var(--color-white);
      padding: 14px 24px;
      border-radius: var(--radius-md);
      font-size: 16px;
      font-weight: 600;
      text-decoration: none;
      transition: background-color 0.2s ease, transform 0.2s ease;
      border: none;
      cursor: pointer;
      width: fit-content;
    }

    .comp-service-carousel .btn-primary:hover {
      background-color: var(--color-primary-hover);
    }

    .comp-service-carousel .arrow-icon {
      width: 20px;
      height: 20px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    /* Responsive adjustments */
    @media (max-width: 1400px) {
      .comp-service-carousel {
        justify-content: flex-start;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        padding: 40px 20px;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none; /* Firefox */
      }
      .comp-service-carousel::-webkit-scrollbar {
        display: none; /* Chrome/Safari */
      }
      .comp-service-carousel .carousel-track {
        margin: 0;
      }
      .comp-service-carousel .card {
        scroll-snap-align: center;
      }
    }
    
    @media (max-width: 768px) {
      .comp-service-carousel .carousel-track {
        height: 480px;
      }
      .comp-service-carousel .featured-card {
        width: 85vw;
      }
      .comp-service-carousel .standard-card {
        width: 75vw;
      }
      .comp-service-carousel .featured-card h2 {
        font-size: 36px;
      }
      .comp-service-carousel .featured-card p {
        font-size: 16px;
      }
    }
  </style>

  <div class="carousel-track">
    <!-- Card 1: Heating + Cooling -->
    <a href="#" class="card standard-card">
      <div class="card-bg" style="background-image: url('https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600');" aria-label="Interior with modern chair and AC unit"></div>
      <div class="card-content">
        <h3>Heating +<br>cooling</h3>
        <span class="link">
          Get started 
          <svg class="arrow-icon" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </span>
      </div>
    </a>
    
    <!-- Card 2: Electricity Plans -->
    <a href="#" class="card standard-card">
      <div class="card-bg" style="background-image: url('https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600');" aria-label="Father and son smiling together"></div>
      <div class="card-content">
        <h3>Electricity<br>plans</h3>
        <span class="link">
          Get started 
          <svg class="arrow-icon" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </span>
      </div>
    </a>
    
    <!-- Card 3: Solar (Featured) -->
    <div class="card featured-card">
      <div class="card-bg" style="background-image: url('https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=1200');" aria-label="Modern house exterior with solar panels on the roof"></div>
      <div class="card-content">
        <h2>Lower your electric<br>bills for decades.</h2>
        <p>Compare solar quotes and see long-term<br>savings for your home.</p>
        <a href="#" class="btn-primary">
          Get started 
          <svg class="arrow-icon" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>
    </div>
    
    <!-- Card 4: Home Battery -->
    <a href="#" class="card standard-card">
      <div class="card-bg" style="background-image: url('https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&q=80&w=600');" aria-label="Home battery system mounted on an exterior wall"></div>
      <div class="card-content">
        <h3>Home<br>battery</h3>
        <span class="link">
          Get started 
          <svg class="arrow-icon" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </span>
      </div>
    </a>
    
    <!-- Card 5: EV Charging -->
    <a href="#" class="card standard-card">
      <div class="card-bg" style="background-image: url('https://images.unsplash.com/photo-1605152276897-4f618f831968?auto=format&fit=crop&q=80&w=600');" aria-label="Electric vehicle charging in a modern garage"></div>
      <div class="card-content">
        <h3>EV<br>charging</h3>
        <span class="link">
          Get started 
          <svg class="arrow-icon" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </span>
      </div>
    </a>
  </div>
</div>
```

---

## Page: Card-Default-1.Png

```html
<div class="comp-review-carousel">
  <style>
    .comp-review-carousel {
      /* Design Tokens */
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      --color-bg-start: #5564a5; /* Approximated from visual gradient */
      --color-bg-end: #23285a;   /* Approximated from visual gradient */
      --color-white: #ffffff;
      --color-text-dark: #222633;
      --color-text-muted: #646776;
      --color-star: #ff9d51;
      --radius-card: 8px;
      --shadow-card: 0 4px 12px rgba(0, 0, 0, 0.05);
      
      background: linear-gradient(90deg, var(--color-bg-start) 0%, var(--color-bg-end) 100%);
      padding: 48px 24px;
      font-family: var(--font-sans);
      color: var(--color-white);
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      box-sizing: border-box;
      width: 100%;
      overflow: hidden;
    }

    .comp-review-carousel * {
      box-sizing: border-box;
    }

    .comp-review-carousel .carousel-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 32px;
      font-size: 18px;
    }

    .comp-review-carousel .carousel-header .rating-text {
      font-weight: 700;
      font-size: 20px;
    }

    .comp-review-carousel .stars {
      display: flex;
      gap: 4px;
      color: var(--color-star);
    }

    .comp-review-carousel .stars svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    .comp-review-carousel .carousel-header .review-count {
      font-weight: 400;
    }

    .comp-review-carousel .carousel-header .review-count strong {
      font-weight: 700;
    }

    .comp-review-carousel .carousel-body {
      display: flex;
      align-items: center;
      width: 100%;
      max-width: 1400px;
      gap: 24px;
    }

    .comp-review-carousel .nav-arrow {
      background: none;
      border: none;
      color: var(--color-white);
      cursor: pointer;
      padding: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.2s ease;
      flex-shrink: 0;
      opacity: 0.8;
    }

    .comp-review-carousel .nav-arrow:hover {
      opacity: 1;
    }

    .comp-review-carousel .nav-arrow svg {
      width: 32px;
      height: 32px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .comp-review-carousel .cards-container {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
      width: 100%;
    }

    .comp-review-carousel .review-card {
      background: var(--color-white);
      border-radius: var(--radius-card);
      padding: 24px;
      color: var(--color-text-dark);
      display: flex;
      flex-direction: column;
      box-shadow: var(--shadow-card);
      min-height: 280px;
    }

    .comp-review-carousel .card-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 8px;
    }

    .comp-review-carousel .reviewer-name {
      font-weight: 700;
      font-size: 18px;
    }

    .comp-review-carousel .card-header .stars svg {
      width: 14px;
      height: 14px;
    }

    .comp-review-carousel .verified-badge {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      color: var(--color-text-dark);
      margin-bottom: 20px;
      font-weight: 500;
    }

    .comp-review-carousel .verified-badge svg {
      width: 16px;
      height: 16px;
      fill: var(--color-text-dark);
    }

    .comp-review-carousel .review-text {
      font-size: 16px;
      line-height: 1.5;
      margin: 0 0 24px 0;
      flex-grow: 1;
      color: var(--color-text-dark);
    }

    .comp-review-carousel .review-date {
      font-size: 14px;
      color: var(--color-text-muted);
      text-align: right;
      margin-top: auto;
    }

    .comp-review-carousel .carousel-footer {
      width: 100%;
      max-width: 1400px;
      display: flex;
      justify-content: flex-end;
      margin-top: 24px;
      padding-right: 56px; /* Align roughly with the right arrow */
    }

    .comp-review-carousel .reviews-logo {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 0.5px;
    }

    .comp-review-carousel .reviews-logo svg {
      width: 24px;
      height: 24px;
    }

    /* Responsive Adjustments */
    @media (max-width: 1200px) {
      .comp-review-carousel .cards-container {
        grid-template-columns: repeat(3, 1fr);
      }
      .comp-review-carousel .review-card:nth-child(4) {
        display: none;
      }
    }

    @media (max-width: 900px) {
      .comp-review-carousel .cards-container {
        grid-template-columns: repeat(2, 1fr);
      }
      .comp-review-carousel .review-card:nth-child(3) {
        display: none;
      }
    }

    @media (max-width: 600px) {
      .comp-review-carousel .cards-container {
        grid-template-columns: 1fr;
      }
      .comp-review-carousel .review-card:nth-child(2) {
        display: none;
      }
      .comp-review-carousel .carousel-header {
        flex-direction: column;
        text-align: center;
        gap: 8px;
      }
      .comp-review-carousel .carousel-footer {
        justify-content: center;
        padding-right: 0;
      }
      .comp-review-carousel .nav-arrow {
        display: none; /* Hide arrows on very small screens, assume swipe */
      }
    }
  </style>

  <div class="carousel-header">
    <span class="rating-text">Excellent</span>
    <div class="stars">
      <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
    </div>
    <span class="review-count"><strong>4.74</strong> based on <strong>736</strong> reviews</span>
  </div>

  <div class="carousel-body">
    <button class="nav-arrow prev" aria-label="Previous reviews">
      <svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
    </button>
    
    <div class="cards-container">
      <!-- Card 1 -->
      <div class="review-card">
        <div class="card-header">
          <span class="reviewer-name">Peter.</span>
          <div class="stars">
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          </div>
        </div>
        <div class="verified-badge">
          <svg viewBox="0 0 24 24"><path d="M12 2l2.4 2.4 3.4-.7.7 3.4 2.4 2.4-2.4 2.4-.7 3.4-3.4-.7L12 22l-2.4-2.4-3.4.7-.7-3.4-2.4-2.4 2.4-2.4.7-3.4 3.4.7L12 2zm-2 10.5l-2.5-2.5-1.4 1.4 3.9 3.9 7.5-7.5-1.4-1.4-6.1 6.1z"/></svg>
          <span>Verified Customer</span>
        </div>
        <p class="review-text">It is a very easy way to get a variety of quotes for your energy needs. Low pressure way to look at different configurations. Would highl...</p>
        <div class="review-date">9 months ago</div>
      </div>

      <!-- Card 2 -->
      <div class="review-card">
        <div class="card-header">
          <span class="reviewer-name">Julie.</span>
          <div class="stars">
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          </div>
        </div>
        <div class="verified-badge">
          <svg viewBox="0 0 24 24"><path d="M12 2l2.4 2.4 3.4-.7.7 3.4 2.4 2.4-2.4 2.4-.7 3.4-3.4-.7L12 22l-2.4-2.4-3.4.7-.7-3.4-2.4-2.4 2.4-2.4.7-3.4 3.4.7L12 2zm-2 10.5l-2.5-2.5-1.4 1.4 3.9 3.9 7.5-7.5-1.4-1.4-6.1 6.1z"/></svg>
          <span>Verified Customer</span>
        </div>
        <p class="review-text">Great resourcew for helping figure out a reliable vendor to work with in our area :)</p>
        <div class="review-date">9 months ago</div>
      </div>

      <!-- Card 3 -->
      <div class="review-card">
        <div class="card-header">
          <span class="reviewer-name">Norine.</span>
          <div class="stars">
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          </div>
        </div>
        <div class="verified-badge">
          <svg viewBox="0 0 24 24"><path d="M12 2l2.4 2.4 3.4-.7.7 3.4 2.4 2.4-2.4 2.4-.7 3.4-3.4-.7L12 22l-2.4-2.4-3.4.7-.7-3.4-2.4-2.4 2.4-2.4.7-3.4 3.4.7L12 2zm-2 10.5l-2.5-2.5-1.4 1.4 3.9 3.9 7.5-7.5-1.4-1.4-6.1 6.1z"/></svg>
          <span>Verified Customer</span>
        </div>
        <p class="review-text">Wow! What a great idea to have a neutral, knowledgeable advisor. The people at [Company Name] are quick to respond and look a...</p>
        <div class="review-date">9 months ago</div>
      </div>

      <!-- Card 4 -->
      <div class="review-card">
        <div class="card-header">
          <span class="reviewer-name">Joshua S.</span>
          <div class="stars">
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          </div>
        </div>
        <div class="verified-badge">
          <svg viewBox="0 0 24 24"><path d="M12 2l2.4 2.4 3.4-.7.7 3.4 2.4 2.4-2.4 2.4-.7 3.4-3.4-.7L12 22l-2.4-2.4-3.4.7-.7-3.4-2.4-2.4 2.4-2.4.7-3.4 3.4.7L12 2zm-2 10.5l-2.5-2.5-1.4 1.4 3.9 3.9 7.5-7.5-1.4-1.4-6.1 6.1z"/></svg>
          <span>Verified Customer</span>
        </div>
        <p class="review-text">Excellent service. The reviews of service providers and equipment are very helpful, the live consultants do a good job of going...</p>
        <div class="review-date">10 months ago</div>
      </div>
    </div>

    <button class="nav-arrow next" aria-label="Next reviews">
      <svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
    </button>
  </div>

  <div class="carousel-footer">
    <div class="reviews-logo">
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="12" fill="#00d1b2" />
        <path d="M12 4l2.5 5 5.5.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.8z" fill="#ffffff"/>
      </svg>
      REVIEWS.io
    </div>
  </div>
</div>
```

---

## Page: Card-Default-2.Png

### Brand Logo
- **Category:** Brand Identity
- **Position:** standalone
- **Conversion Function:** trust-building
- **Tags:** logo, brand, typography, primary-color
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-brand-logo">
  <style>
    .comp-brand-logo {
      /* Design Tokens */
      --color-primary: #2e46b9;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --bg-color: #ffffff;
      
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--bg-color);
      padding: 20px 40px; /* Added padding for presentation */
    }

    .comp-brand-logo__text {
      font-family: var(--font-sans);
      font-size: 64px; /* Scaled up for visibility, matching the cropped nature of the source */
      font-weight: 800; /* Heaviest weight to match the thick letterforms */
      color: var(--color-primary);
      text-transform: uppercase;
      letter-spacing: 2px;
      line-height: 1;
      margin: 0;
      /* Note: The original logo uses custom letterforms (e.g., the rounded inner 'N'). 
         This text-based approach provides a high-fidelity typographic approximation 
         using the brand's primary font family and color tokens. */
    }

    @media (max-width: 768px) {
      .comp-brand-logo__text {
        font-size: 48px; /* Responsive scaling */
      }
      .comp-brand-logo {
        padding: 16px 24px;
      }
    }
  </style>
  
  <div class="comp-brand-logo__text">
    INTUIT
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary: #2e46b9`, `--bg-color: #ffffff`
- Typography: `--font-sans: 'Plus Jakarta Sans'`, `font-size: 64px`, `font-weight: 800`
- Spacing: `padding: 20px 40px`

---

## Page: Card-Default-Sm-0.Png

### [Card Image Asset]
- **Category:** Image Asset
- **Position:** Any
- **Conversion Function:** visual-interest
- **Tags:** image, card-header, rounded-corners, solar-panels
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-card-image-asset">
  <style>
    .comp-card-image-asset {
      /* Design Tokens */
      --bg-color: #ffffff;
      --radius-lg: 16px;
      
      /* Canvas styling to match the screenshot's white space */
      background-color: var(--bg-color);
      width: 100%;
      min-height: 400px;
      padding-top: 40px;
      display: flex;
      justify-content: flex-end; /* Aligns the image to the right edge */
      box-sizing: border-box;
    }

    .comp-card-image-asset .image-frame {
      width: 85%; /* Proportional width based on screenshot */
      max-width: 1000px;
      height: 160px; /* Fixed height to maintain the wide aspect ratio */
      
      /* Specific border radius application */
      border-top-left-radius: var(--radius-lg);
      border-bottom-left-radius: var(--radius-lg);
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
      
      overflow: hidden;
      position: relative;
    }

    .comp-card-image-asset img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 60%; /* Focuses on the panels and grass */
      display: block;
    }
    
    @media (max-width: 768px) {
      .comp-card-image-asset .image-frame {
        width: 95%;
        height: 120px;
      }
    }
  </style>
  
  <div class="image-frame">
    <!-- Using a representative placeholder image for ground-mounted solar panels -->
    <img src="https://images.unsplash.com/photo-1508514177221-188b1c77eca4?auto=format&fit=crop&q=80&w=1200" alt="Ground-mounted solar panels installed on a green lawn" />
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #ffffff`
- Border Radius: `--radius-lg: 16px`
- Spacing: `padding-top: 40px`

---

## Page: Card-Default-Sm-1.Png

### Card Image Fragment
- **Category:** Image Component
- **Position:** Any
- **Conversion Function:** visual-interest
- **Tags:** image, rounded-corner, ground-mount-solar
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-card-image-fragment">
  <style>
    .comp-card-image-fragment {
      /* Design Tokens */
      --bg-color: #ffffff;
      --radius-custom: 24px; /* Estimated from visual to match the pronounced curve */
      
      /* Component Styles */
      background-color: var(--bg-color);
      display: flex;
      justify-content: flex-end; /* Aligns the image to the top right as seen in the source crop */
      align-items: flex-start;
      width: 100%;
      padding: 0;
      margin: 0;
    }

    .comp-card-image-fragment img {
      display: block;
      max-width: 100%;
      height: auto;
      /* Apply the specific rounded corner seen in the image */
      border-bottom-left-radius: var(--radius-custom);
      object-fit: cover;
    }
  </style>
  
  <!-- Image placeholder representing the solar panels on grass -->
  <img src="/images/ground-solar-panels.jpg" alt="Close up of black ground-mounted solar panels on a green grassy lawn" />
</div>
```

**Design Tokens Used:**
- Colors: `--bg-color: #ffffff` (implied by the surrounding whitespace in the crop)
- Border Radius: Custom `24px` used to match the specific visual curve of the bottom-left corner, as it appears larger than the standard `16px` token but smaller than the `46px` pill token.

---

## Page: Card-Default-Sm-2.Png

### Partner Logo Card
- **Category:** Trust Badge
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** partner-logo, trust-badge, card
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-partner-logo-card">
  <style>
    .comp-partner-logo-card {
      /* Design Tokens */
      --bg-color: #ffffff;
      --border-color: #ddedff;
      --radius: 16px;
      --logo-color: #000000;

      /* Component Styles */
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: var(--bg-color);
      border: 2px solid var(--border-color);
      border-radius: var(--radius);
      width: 100%;
      max-width: 340px;
      aspect-ratio: 1.8 / 1; /* Matches the approximate proportions of the card */
      padding: 32px;
      box-sizing: border-box;
      margin: 0 auto;
    }

    .comp-partner-logo-card svg {
      width: 100%;
      height: 100%;
      max-height: 90px;
      display: block;
    }

    @media (max-width: 576px) {
      .comp-partner-logo-card {
        max-width: 280px;
        padding: 24px;
      }
    }
  </style>
  
  <svg viewBox="0 0 320 100" xmlns="http://www.w3.org/2000/svg" aria-label="CBS Logo" role="img">
    <g transform="translate(0, 10)">
      <!-- Outer eye shape -->
      <path d="M 0 40 C 25 -5, 65 -5, 90 40 C 65 85, 25 85, 0 40 Z" fill="var(--logo-color)" />
      <!-- Inner eye cutout -->
      <path d="M 15 40 C 32 10, 58 10, 75 40 C 58 70, 32 70, 15 40 Z" fill="var(--bg-color)" />
      <!-- Pupil -->
      <circle cx="45" cy="40" r="18" fill="var(--logo-color)" />
    </g>
    <!-- CBS Text -->
    <text x="100" y="85" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif" font-weight="900" font-size="90" fill="var(--logo-color)" letter-spacing="-2">CBS</text>
  </svg>
</div>
```

---

## Page: Card.Png

### Service CTA Card
- **Category:** Service Card
- **Position:** mid page
- **Conversion Function:** lead-gen, direct-response
- **Tags:** service-card, cta, icon-card
- **Reusability:** high

```html
<div class="comp-service-cta-card">
  <style>
    .comp-service-cta-card {
      --primary: #2e46b9;
      --text-main: #222633;
      --bg-card: #ffffff;
      --bg-icon: #ddedff;
      --border-color: #dfe1eb;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --radius-card: 12px;
      --radius-icon: 8px;
      
      font-family: var(--font-sans);
      background-color: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-card);
      padding: 24px;
      display: flex;
      align-items: flex-start;
      gap: 16px;
      max-width: 360px;
      box-sizing: border-box;
      box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 1px, rgba(0, 0, 0, 0.05) 0px 4px 12px 0px;
    }

    .comp-service-cta-card__icon-wrapper {
      background-color: var(--bg-icon);
      border-radius: var(--radius-icon);
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .comp-service-cta-card__icon {
      width: 24px;
      height: 24px;
      fill: none;
      stroke: var(--primary);
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .comp-service-cta-card__content {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .comp-service-cta-card__title-link {
      font-size: 18px;
      font-weight: 600;
      line-height: 1.4;
      color: var(--primary);
      text-decoration: none;
      display: inline;
    }

    .comp-service-cta-card__arrow {
      width: 20px;
      height: 20px;
      vertical-align: middle;
      margin-left: 4px;
      margin-top: -2px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      transition: transform 0.2s ease;
      display: inline-block;
    }

    .comp-service-cta-card__title-link:hover .comp-service-cta-card__arrow {
      transform: translateX(4px);
    }

    .comp-service-cta-card__description {
      font-size: 14px;
      color: var(--text-main);
      line-height: 1.6;
      margin: 0;
      font-weight: 400;
    }

    @media (max-width: 480px) {
      .comp-service-cta-card {
        max-width: 100%;
        padding: 20px;
      }
    }
  </style>
  
  <div class="comp-service-cta-card__icon-wrapper">
    <svg class="comp-service-cta-card__icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 21h12" />
      <path d="M5 21V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v16" />
      <path d="M9 9l-1.5 3.5h3L9 16" />
      <path d="M11 8h3a2 2 0 0 1 2 2v2" />
      <path d="M15 12v4a1 1 0 0 0 2 0v-4h-2z" />
    </svg>
  </div>
  
  <div class="comp-service-cta-card__content">
    <a href="#" class="comp-service-cta-card__title-link">
      Get a quote for installing an EV charger at home
      <svg class="comp-service-cta-card__arrow" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 12h14" />
        <path d="M12 5l7 7-7 7" />
      </svg>
    </a>
    <p class="comp-service-cta-card__description">
      We partner with [Partner Name], the leader in home EV charger installations, to get you a personalized estimate.
    </p>
  </div>
</div>
```

---

## Page: Contact

### [Header Navigation]
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** mobile-responsive, sticky-bar
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #2e46b9;
      --secondary: #ff9d51;
      --text-main: #222633;
      --bg-main: #ffffff;
      --bg-btn: #f4f6f8;
      --border-color: #dfe1eb;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-main);
      width: 100%;
    }
    .comp-header-nav * {
      box-sizing: border-box;
    }
    .header-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 32px;
      border-bottom: 1px solid var(--border-color);
    }
    .header-logo {
      display: flex;
      align-items: center;
      text-decoration: none;
    }
    .header-nav-btns {
      display: flex;
      gap: 16px;
    }
    .nav-btn {
      background-color: var(--bg-btn);
      color: var(--text-main);
      text-decoration: none;
      padding: 10px 20px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      transition: background-color 0.2s;
    }
    .nav-btn:hover {
      background-color: #e2e6ea;
    }
    .header-actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .user-icon {
      color: var(--text-main);
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      text-decoration: none;
    }
    .user-icon svg {
      width: 20px;
      height: 20px;
    }
    .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      color: var(--text-main);
      cursor: pointer;
      padding: 8px;
    }
    .mobile-menu-btn svg {
      width: 24px;
      height: 24px;
    }
    .header-bottom {
      display: flex;
      justify-content: center;
      gap: 40px;
      padding: 16px 32px;
      border-bottom: 1px solid var(--border-color);
    }
    .header-bottom a {
      color: var(--text-main);
      text-decoration: none;
      font-size: 14px;
      font-weight: 400;
    }
    .header-bottom a:hover {
      color: var(--primary);
    }

    @media (max-width: 992px) {
      .header-top {
        padding: 16px 20px;
        position: relative;
        justify-content: space-between;
      }
      .header-nav-btns, .header-bottom {
        display: none;
      }
      .mobile-menu-btn {
        display: block;
      }
      .header-logo {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
      }
    }
  </style>

  <div class="header-top">
    <button class="mobile-menu-btn" aria-label="Open menu">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
    </button>
    
    <a href="#" class="header-logo">
      <svg viewBox="0 0 180 32" width="180" height="32">
        <path d="M16 0 L0 16 L10 16 L4 32 L26 10 L16 10 Z" fill="#ff9d51"/>
        <text x="36" y="24" font-family="'Plus Jakarta Sans', sans-serif" font-size="22" font-weight="600" fill="#1b1763">[Company Name]</text>
      </svg>
    </a>

    <div class="header-nav-btns">
      <a href="#" class="nav-btn">Tips & guides</a>
      <a href="#" class="nav-btn">Solar calculator</a>
      <a href="#" class="nav-btn">About us</a>
    </div>

    <div class="header-actions">
      <a href="#" class="user-icon" aria-label="User profile">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
      </a>
    </div>
  </div>

  <div class="header-bottom">
    <a href="#">Home solar</a>
    <a href="#">Community solar</a>
    <a href="#">Heating & cooling</a>
    <a href="#">Backup power</a>
    <a href="#">EV charging</a>
    <a href="#">For your business</a>
  </div>
</div>
```

### [Contact Content]
- **Category:** Contact Form
- **Position:** mid page
- **Conversion Function:** direct-response
- **Tags:** contact-info, social-links, mobile-responsive
- **Reusability:** medium

```html
<div class="comp-contact-content">
  <style>
    .comp-contact-content {
      --primary: #2e46b9;
      --text-main: #222633;
      --bg-box: #eaecf4;
      --border-color: #dfe1eb;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      color: var(--text-main);
      padding: 64px 24px;
      background-color: #ffffff;
    }
    .comp-contact-content * {
      box-sizing: border-box;
    }
    .contact-container {
      max-width: 1100px;
      margin: 0 auto;
    }
    .contact-title {
      font-size: 48px;
      font-weight: 500;
      margin: 0 0 48px 0;
      padding-bottom: 24px;
      border-bottom: 1px solid var(--border-color);
    }
    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 400px;
      gap: 64px;
    }
    .contact-left h2 {
      font-size: 30px;
      font-weight: 600;
      margin: 0 0 24px 0;
    }
    .contact-left p {
      font-size: 16px;
      line-height: 1.6;
      margin: 0 0 16px 0;
    }
    .contact-left a {
      color: var(--primary);
      text-decoration: none;
    }
    .contact-left a:hover {
      text-decoration: underline;
    }
    .contact-right .connect-box {
      background-color: var(--bg-box);
      padding: 40px;
      border-radius: 8px;
    }
    .connect-box h3 {
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 32px 0;
      text-align: center;
    }
    .social-link {
      display: flex;
      align-items: center;
      color: var(--primary);
      text-decoration: none;
      font-size: 16px;
      font-weight: 400;
      margin-bottom: 24px;
    }
    .social-link:hover {
      text-decoration: underline;
    }
    .icon-circle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      background-color: var(--text-main);
      color: #ffffff;
      border-radius: 50%;
      margin-right: 16px;
      flex-shrink: 0;
    }
    .icon-circle svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .connect-box h4 {
      font-size: 16px;
      font-weight: 600;
      margin: 40px 0 12px 0;
    }
    .connect-box p {
      font-size: 16px;
      margin: 0;
    }

    @media (max-width: 992px) {
      .contact-grid {
        grid-template-columns: 1fr;
        gap: 48px;
      }
      .contact-right .connect-box {
        max-width: 100%;
      }
    }
    @media (max-width: 768px) {
      .comp-contact-content {
        padding: 40px 20px;
      }
      .contact-title {
        font-size: 38px;
        margin-bottom: 32px;
      }
      .contact-left h2 {
        font-size: 24px;
      }
    }
  </style>

  <div class="contact-container">
    <h1 class="contact-title">Contact Us</h1>
    
    <div class="contact-grid">
      <div class="contact-left">
        <h2>Have a burning question?</h2>
        <p><a href="#">Please reach out to our customer support team for assistance</a></p>
        <p>For media questions, please visit the <a href="#">press page</a>.</p>
      </div>
      
      <div class="contact-right">
        <div class="connect-box">
          <h3>Connect with us</h3>
          
          <a href="#" class="social-link">
            <span class="icon-circle">
              <svg viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </span>
            Find us on Facebook
          </a>
          
          <a href="#" class="social-link">
            <span class="icon-circle">
              <svg viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </span>
            Connect with us on LinkedIn
          </a>

          <h4>Mail our global headquarters:</h4>
          <p>3 Center Plaza Boston, MA 02108</p>
        </div>
      </div>
    </div>
  </div>
</div>
```

### [Footer]
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, trust-building
- **Tags:** dark-theme, social-links, legal-links, mobile-responsive
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-top: #1b1763;
      --bg-mid: #162676;
      --bg-bot: #2e46b9;
      --bg-doe: #eaecf4;
      --text-light: #ffffff;
      --text-dark: #222633;
      --border-light: rgba(255, 255, 255, 0.2);
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      color: var(--text-light);
    }
    .comp-footer * {
      box-sizing: border-box;
    }
    .footer-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 64px 32px;
    }
    
    /* Top Section */
    .footer-top {
      background-color: var(--bg-top);
    }
    .top-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 64px;
      align-items: center;
    }
    .top-left h2 {
      font-size: 38px;
      font-weight: 600;
      line-height: 1.2;
      margin: 0;
    }
    .top-right p {
      font-size: 16px;
      line-height: 1.6;
      margin: 0;
    }

    /* Mid Section */
    .footer-mid {
      background-color: var(--bg-mid);
    }
    .mid-grid {
      display: grid;
      grid-template-columns: 300px 1fr;
      gap: 64px;
    }
    .mid-brand .footer-logo {
      margin-bottom: 32px;
    }
    .social-icons {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }
    .social-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      background-color: var(--text-light);
      color: var(--bg-mid);
      border-radius: 50%;
      text-decoration: none;
      transition: opacity 0.2s;
    }
    .social-icon:hover {
      opacity: 0.8;
    }
    .social-icon svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .mid-links {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 32px;
    }
    .link-col h4 {
      font-size: 16px;
      font-weight: 600;
      margin: 0 0 24px 0;
    }
    .link-col ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .link-col li {
      margin-bottom: 16px;
    }
    .link-col a {
      color: var(--text-light);
      text-decoration: none;
      font-size: 14px;
    }
    .link-col a:hover {
      text-decoration: underline;
    }

    /* Bottom Section */
    .footer-bot {
      background-color: var(--bg-bot);
      padding: 48px 32px;
    }
    .bot-content {
      padding: 0;
      max-width: 1200px;
      margin: 0 auto;
    }
    .legal-text, .copyright {
      font-size: 14px;
      line-height: 1.6;
      margin: 0 0 16px 0;
      color: rgba(255, 255, 255, 0.9);
    }
    .bot-links {
      display: flex;
      flex-wrap: wrap;
      gap: 32px;
      margin-top: 40px;
      padding-top: 32px;
      border-top: 1px solid var(--border-light);
    }
    .bot-links a {
      color: var(--text-light);
      text-decoration: none;
      font-size: 14px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .bot-links a:hover {
      text-decoration: underline;
    }

    /* DOE Section */
    .footer-doe {
      background-color: var(--bg-doe);
      color: var(--text-dark);
      padding: 24px 32px;
    }
    .doe-content {
      padding: 0;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 24px;
    }
    .doe-content p {
      font-size: 14px;
      margin: 0;
    }

    @media (max-width: 992px) {
      .top-grid {
        grid-template-columns: 1fr;
        gap: 24px;
      }
      .mid-grid {
        grid-template-columns: 1fr;
        gap: 48px;
      }
      .mid-links {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 768px) {
      .footer-container {
        padding: 48px 20px;
      }
      .footer-bot, .footer-doe {
        padding-left: 20px;
        padding-right: 20px;
      }
      .top-left h2 {
        font-size: 30px;
      }
      .mid-links {
        grid-template-columns: 1fr;
      }
      .bot-links {
        flex-direction: column;
        gap: 16px;
      }
      .doe-content {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
      }
    }
  </style>

  <div class="footer-top">
    <div class="footer-container top-grid">
      <div class="top-left">
        <h2>Make an impact.<br>It's never been easier.</h2>
      </div>
      <div class="top-right">
        <p>We developed our one-of-a-kind marketplace with funding from the U.S. Department of Energy to make clean home energy solutions affordable and accessible to all.</p>
      </div>
    </div>
  </div>

  <div class="footer-mid">
    <div class="footer-container mid-grid">
      <div class="mid-brand">
        <div class="footer-logo">
          <svg viewBox="0 0 180 32" width="180" height="32">
            <path d="M16 0 L0 16 L10 16 L4 32 L26 10 L16 10 Z" fill="#ff9d51"/>
            <text x="36" y="24" font-family="'Plus Jakarta Sans', sans-serif" font-size="22" font-weight="600" fill="#ffffff">[Company Name]</text>
          </svg>
        </div>
        <div class="social-icons">
          <a href="#" class="social-icon" aria-label="Facebook">
            <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
          </a>
          <a href="#" class="social-icon" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
          <a href="#" class="social-icon" aria-label="Instagram">
            <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </a>
          <a href="#" class="social-icon" aria-label="YouTube">
            <svg viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
          </a>
          <a href="#" class="social-icon" aria-label="Podcast">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2"></circle><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"></path></svg>
          </a>
          <a href="#" class="social-icon" aria-label="Twitter">
            <svg viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
          </a>
        </div>
      </div>
      
      <div class="mid-links">
        <div class="link-col">
          <h4>Our offerings</h4>
          <ul>
            <li><a href="#">Home solar</a></li>
            <li><a href="#">Community solar</a></li>
            <li><a href="#">Heating & cooling</a></li>
            <li><a href="#">Backup power</a></li>
            <li><a href="#">EV charging</a></li>
            <li><a href="#">For your business</a></li>
            <li><a href="#">Other energy options</a></li>
          </ul>
        </div>
        <div class="link-col">
          <h4>Resources</h4>
          <ul>
            <li><a href="#">Solar calculator</a></li>
            <li><a href="#">Solar rebates</a></li>
            <li><a href="#">News</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Home solar guide</a></li>
            <li><a href="#">Market intel</a></li>
            <li><a href="#">Newsletter</a></li>
          </ul>
        </div>
        <div class="link-col">
          <h4>About us</h4>
          <ul>
            <li><a href="#">Mission & values</a></li>
            <li><a href="#">How it works</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Contact us</a></li>
            <li><a href="#">Editorial guidelines</a></li>
            <li><a href="#">Testimonials</a></li>
          </ul>
        </div>
        <div class="link-col">
          <h4>Work with us</h4>
          <ul>
            <li><a href="#">Solar & HVAC installers</a></li>
            <li><a href="#">Corporate partnerships</a></li>
            <li><a href="#">Community programs</a></li>
            <li><a href="#">Utility programs</a></li>
            <li><a href="#">Others</a></li>
          </ul>
        </div>
      </div>
    </div>
  </div>

  <div class="footer-bot">
    <div class="bot-content">
      <p class="legal-text">[COMPANY NAME] is a registered trademark and the [Company Name] logo is a trademark of [Company Name], Inc. Other trademarks are the property of either [Company Name], Inc. or our licensors and are used with permission.</p>
      <p class="copyright">© Copyright 2009–2025 [Company Name], Inc. All rights reserved.</p>
      
      <div class="bot-links">
        <a href="#">Terms of use</a>
        <a href="#">Privacy policy</a>
        <a href="#">Messaging terms and conditions</a>
        <a href="#">Non-discrimination policy</a>
        <a href="#">
          <svg viewBox="0 0 24 12" width="24" height="12">
            <rect width="24" height="12" rx="6" fill="#ffffff"/>
            <circle cx="6" cy="6" r="4" fill="#2e46b9"/>
            <path d="M4 6l1

---

## Page: Desktop-Dark.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary: #2e46b9;
      --text-dark: #222633;
      --bg: #ffffff;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      padding: 20px 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #eaecf4;
      position: relative;
      z-index: 100;
    }
    .comp-header-logo {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 24px;
      font-weight: 700;
      color: var(--text-dark);
      text-decoration: none;
    }
    .comp-header-logo svg {
      height: 32px;
      width: auto;
    }
    .comp-header-nav {
      display: flex;
      gap: 24px;
    }
    .comp-header-nav a {
      text-decoration: none;
      color: var(--text-dark);
      font-size: 14px;
      font-weight: 600;
      transition: color 0.2s;
    }
    .comp-header-nav a:hover {
      color: var(--primary);
    }
    .comp-header-actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .comp-header-signin {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      color: var(--primary);
      font-size: 14px;
      font-weight: 600;
    }
    @media (max-width: 992px) {
      .comp-header-nav { display: none; }
      .comp-header { padding: 16px 20px; }
    }
  </style>
  <a href="#" class="comp-header-logo">
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 10L90 90H10L50 10Z" fill="#ff9d51"/>
      <path d="M50 30L75 80H25L50 30Z" fill="#2e46b9"/>
    </svg>
    [Company]
  </a>
  <nav class="comp-header-nav">
    <a href="#">Home solar</a>
    <a href="#">Home batteries</a>
    <a href="#">Heat pumps</a>
    <a href="#">EV charging</a>
    <a href="#">More projects</a>
    <a href="#">About us</a>
  </nav>
  <div class="comp-header-actions">
    <a href="#" class="comp-header-signin">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
      Sign in
    </a>
  </div>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen
- **Tags:** split-layout, form, trust-markers
- **Reusability:** high

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --primary: #2e46b9;
      --text-dark: #222633;
      --text-light: #646776;
      --bg: #ffffff;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      position: relative;
      min-height: 600px;
      display: flex;
      align-items: center;
      background-color: #e0e0e0; /* Fallback */
      overflow: hidden;
    }
    .comp-hero-bg-image {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      width: 100%;
      background-image: url('https://images.unsplash.com/photo-1508599589920-14cfa1c1fe4d?auto=format&fit=crop&q=80&w=2000');
      background-size: cover;
      background-position: center right;
      z-index: 1;
    }
    .comp-hero-bg-shape {
      position: absolute;
      top: 0;
      left: 0;
      bottom: 0;
      width: 65%;
      background-color: var(--bg);
      clip-path: polygon(0 0, 100% 0, 75% 100%, 0 100%);
      z-index: 2;
    }
    .comp-hero-content {
      position: relative;
      z-index: 3;
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 60px 40px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .comp-hero-text-wrap {
      max-width: 500px;
    }
    .comp-hero h1 {
      font-size: 48px;
      font-weight: 700;
      line-height: 1.1;
      color: var(--text-dark);
      margin: 0 0 20px 0;
    }
    .comp-hero h1 span {
      color: var(--primary);
      display: block;
    }
    .comp-hero p {
      font-size: 16px;
      line-height: 1.5;
      color: var(--text-dark);
      margin: 0 0 30px 0;
    }
    .comp-hero-form {
      display: flex;
      gap: 12px;
      margin-bottom: 20px;
    }
    .comp-hero-input {
      flex: 1;
      padding: 14px 16px;
      border: 1px solid #cfd1df;
      border-radius: 8px;
      font-size: 16px;
      font-family: inherit;
    }
    .comp-hero-btn {
      background-color: var(--primary);
      color: #ffffff;
      border: none;
      border-radius: 8px;
      padding: 14px 24px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.2s;
      white-space: nowrap;
    }
    .comp-hero-btn:hover {
      background-color: #1d3297;
    }
    .comp-hero-trust {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }
    .comp-hero-trust-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      color: var(--text-light);
    }
    .comp-hero-trust-item svg {
      width: 14px;
      height: 14px;
      color: #ff9d51;
    }
    @media (max-width: 992px) {
      .comp-hero-bg-shape { width: 85%; clip-path: polygon(0 0, 100% 0, 85% 100%, 0 100%); }
    }
    @media (max-width: 768px) {
      .comp-hero-bg-shape { width: 100%; clip-path: none; background: rgba(255,255,255,0.9); }
      .comp-hero-content { padding: 40px 20px; }
      .comp-hero h1 { font-size: 38px; }
      .comp-hero-form { flex-direction: column; }
      .comp-hero-btn { width: 100%; }
    }
  </style>
  <div class="comp-hero-bg-image"></div>
  <div class="comp-hero-bg-shape"></div>
  <div class="comp-hero-content">
    <div class="comp-hero-text-wrap">
      <h1>Power your home.<br><span>Save more doing it.</span></h1>
      <p>Solar, EV charging, batteries, electricity plans, and heat pumps all in one place. Compare quotes, get expert installation, and start saving.</p>
      <form class="comp-hero-form" onsubmit="event.preventDefault();">
        <input type="text" class="comp-hero-input" placeholder="Enter ZIP or address">
        <button type="submit" class="comp-hero-btn">Get your free estimate</button>
      </form>
      <div class="comp-hero-trust">
        <div class="comp-hero-trust-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          No commitment
        </div>
        <div class="comp-hero-trust-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          No spam
        </div>
        <div class="comp-hero-trust-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          Takes 2 minutes
        </div>
      </div>
    </div>
  </div>
</div>
```

### Trust Bar
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** stats, grid
- **Reusability:** high

```html
<div class="comp-trust-bar">
  <style>
    .comp-trust-bar {
      --bg: #eaecf4;
      --text-dark: #222633;
      --primary: #2e46b9;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      padding: 40px 20px;
      display: flex;
      justify-content: center;
    }
    .comp-trust-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 40px;
      max-width: 1200px;
      width: 100%;
    }
    .comp-trust-item {
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-trust-line {
      width: 24px;
      height: 2px;
      background-color: var(--primary);
      margin-bottom: 16px;
    }
    .comp-trust-title {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 4px 0;
    }
    .comp-trust-desc {
      font-size: 13px;
      color: #555555;
      margin: 0;
      line-height: 1.4;
    }
    @media (max-width: 768px) {
      .comp-trust-grid { grid-template-columns: repeat(2, 1fr); gap: 30px; }
    }
    @media (max-width: 480px) {
      .comp-trust-grid { grid-template-columns: 1fr; }
    }
  </style>
  <div class="comp-trust-grid">
    <div class="comp-trust-item">
      <div class="comp-trust-line"></div>
      <h4 class="comp-trust-title">Homeowners helped</h4>
      <p class="comp-trust-desc">across all 50 states and D.C.</p>
    </div>
    <div class="comp-trust-item">
      <div class="comp-trust-line"></div>
      <h4 class="comp-trust-title">Avg. solar savings</h4>
      <p class="comp-trust-desc">by comparing [Company] quotes</p>
    </div>
    <div class="comp-trust-item">
      <div class="comp-trust-line"></div>
      <h4 class="comp-trust-title">Customer rating</h4>
      <p class="comp-trust-desc">from 1,700+ reviews</p>
    </div>
    <div class="comp-trust-item">
      <div class="comp-trust-line"></div>
      <h4 class="comp-trust-title">Home energy marketplace</h4>
      <p class="comp-trust-desc">in the U.S.</p>
    </div>
  </div>
</div>
```

### Service Carousel
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** carousel, image-cards
- **Reusability:** medium

```html
<div class="comp-services">
  <style>
    .comp-services {
      --text-dark: #222633;
      --primary: #2e46b9;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      padding: 80px 20px;
      max-width: 1400px;
      margin: 0 auto;
      overflow: hidden;
    }
    .comp-services-header {
      text-align: center;
      margin-bottom: 40px;
    }
    .comp-services-header h2 {
      font-size: 38px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0;
    }
    .comp-services-carousel {
      display: flex;
      gap: 20px;
      overflow-x: auto;
      padding-bottom: 20px;
      scrollbar-width: none; /* Firefox */
    }
    .comp-services-carousel::-webkit-scrollbar {
      display: none; /* Chrome/Safari */
    }
    .comp-service-card {
      flex: 0 0 280px;
      height: 400px;
      border-radius: 12px;
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 24px;
      text-decoration: none;
      background-color: #ccc;
      background-size: cover;
      background-position: center;
    }
    .comp-service-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(0,0,0,0.8) 100%);
      z-index: 1;
    }
    .comp-service-card-content {
      position: relative;
      z-index: 2;
      color: #ffffff;
    }
    .comp-service-card h3 {
      font-size: 24px;
      font-weight: 700;
      margin: 0 0 8px 0;
      line-height: 1.2;
    }
    .comp-service-card p {
      font-size: 14px;
      margin: 0 0 16px 0;
      opacity: 0.9;
      display: none; /* Hidden on most cards in screenshot until hover or specific ones */
    }
    .comp-service-card.has-desc p {
      display: block;
    }
    .comp-service-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(255,255,255,0.2);
      backdrop-filter: blur(4px);
      border: 1px solid rgba(255,255,255,0.4);
      color: #ffffff;
      padding: 8px 16px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      transition: background 0.2s;
    }
    .comp-service-card:hover .comp-service-btn {
      background: var(--primary);
      border-color: var(--primary);
    }
    .comp-service-btn.solid {
      background: var(--primary);
      border-color: var(--primary);
    }
    .comp-services-nav {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 12px;
      margin-top: 20px;
    }
    .comp-services-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: #cfd1df;
      cursor: pointer;
    }
    .comp-services-dot.active {
      background-color: var(--primary);
    }
    .comp-services-arrow {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 1px solid #cfd1df;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--primary);
      cursor: pointer;
      background: transparent;
    }
    @media (max-width: 768px) {
      .comp-services-header h2 { font-size: 30px; }
      .comp-service-card { flex: 0 0 240px; height: 340px; }
    }
  </style>
  <div class="comp-services-header">
    <h2>Power your home, your way</h2>
  </div>
  <div class="comp-services-carousel">
    <a href="#" class="comp-service-card" style="background-image: url('https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600');">
      <div class="comp-service-card-content">
        <h3>Heating +<br>cooling</h3>
        <div class="comp-service-btn">Get started &rarr;</div>
      </div>
    </a>
    <a href="#" class="comp-service-card" style="background-image: url('https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600');">
      <div class="comp-service-card-content">
        <h3>Electricity<br>plans</h3>
        <div class="comp-service-btn">Get started &rarr;</div>
      </div>
    </a>
    <a href="#" class="comp-service-card" style="background-image: url('https://images.unsplash.com/photo-1508599589920-14cfa1c1fe4d?auto=format&fit=crop&q=80&w=600');">
      <div class="comp-service-card-content">
        <h3>Solar</h3>
        <div class="comp-service-btn">Get started &rarr;</div>
      </div>
    </a>
    <a href="#" class="comp-service-card" style="background-image: url('https://images.unsplash.com/photo-1620288627223-53302f4e8c74?auto=format&fit=crop&q=80&w=600');">
      <div class="comp-service-card-content">
        <h3>Home<br>battery</h3>
        <div class="comp-service-btn">Get started &rarr;</div>
      </div>
    </a>
    <a href="#" class="comp-service-card has-desc" style="background-image: url('https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=600'); flex: 0 0 320px;">
      <div class="comp-service-card-content">
        <h3>Charge at home.<br>Skip the hassle.</h3>
        <p>Install a safe, reliable EV charger—handled end to end.</p>
        <div class="comp-service-btn solid">Get started &rarr;</div>
      </div>
    </a>
  </div>
  <div class="comp-services-nav">
    <button class="comp-services-arrow">&larr;</button>
    <div class="comp-services-dot active"></div>
    <div class="comp-services-dot"></div>
    <div class="comp-services-dot"></div>
    <div class="comp-services-dot"></div>
    <button class="comp-services-arrow">&rarr;</button>
  </div>
</div>
```

### Feature Section: Solar
- **Category:** Feature Block
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** text-image, video-thumbnail
- **Reusability:** high

```html
<div class="comp-feature-solar">
  <style>
    .comp-feature-solar {
      --text-dark: #222633;
      --text-light: #555555;
      --primary: #2e46b9;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      padding: 80px 20px;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 60px;
    }
    .comp-feature-solar-content {
      flex: 1;
    }
    .comp-feature-solar h2 {
      font-size: 38px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 20px 0;
      line-height: 1.2;
    }
    .comp-feature-solar p {
      font-size: 16px;
      color: var(--text-light);
      line-height: 1.6;
      margin: 0 0 30px 0;
    }
    .comp-feature-solar-btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      text-decoration: none;
      padding: 14px 24px;
      border-radius: 8px;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.2s;
    }
    .comp-feature-solar-btn:hover {
      background-color: #1d3297;
    }
    .comp-feature-solar-media {
      flex: 1;
      position: relative;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 20px 40px rgba(0,0,0,0.1);
    }
    .comp-feature-solar-media img {
      width: 100%;
      height: auto;
      display: block;
    }
    .comp-play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background: rgba(0,0,0,0.6);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 0.2s;
    }
    .comp-play-btn:hover {
      background: rgba(0,0,0,0.8);
    }
    .comp-play-btn svg {
      width: 24px;
      height: 24px;
      fill: #ffffff;
      margin-left: 4px;
    }
    @media (max-width: 992px) {
      .comp-feature-solar { flex-direction: column; gap: 40px; }
      .comp-feature-solar-content { text-align: center; }
    }
  </style>
  <div class="comp-feature-solar-content">
    <h2>Simplify your solar shopping experience</h2>
    <p>[Company] is the nation's most trusted solar marketplace—connecting homeowners with pre-screened, certified installers. Compare quotes, explore financing options, and choose the right solar installer in your area.</p>
    <a href="#" class="comp-feature-solar-btn">Learn more about solar</a>
  </div>
  <div class="comp-feature-solar-media">
    <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800" alt="Solar shopping interface">
    <div class="comp-play-btn">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </div>
  </div>
</div>
```

### Feature Section: EV
- **Category:** Feature Block
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** text-image, dark-theme, video-thumbnail
- **Reusability:** high

```html
<div class="comp-feature-ev">
  <style>
    .comp-feature-ev-wrapper {
      background-color: #1b1763;
      padding: 80px 20px;
    }
    .comp-feature-ev {
      --text-light: #ffffff;
      --text-muted: #c8dfff;
      --secondary: #ff9d51;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 60px;
      flex-direction: row-reverse;
    }
    .comp-feature-ev-content {
      flex: 1;
    }
    .comp-feature-ev h2 {
      font-size: 38px;
      font-weight: 700;
      color: var(--text-light);
      margin: 0 0 20px 0;
      line-height: 1.2;
    }
    .comp-feature-ev p {
      font-size: 16px;
      color: var(--text-muted);
      line-height: 1.6;
      margin: 0 0 30px 0;
    }
    .comp-feature-ev-btn {
      display: inline-block;
      background-color: var(--secondary);
      color: #222633;
      text-decoration: none;
      padding: 14px 24px;
      border-radius: 8px;
      font-weight: 600;
      font-size: 16px;
      transition: opacity 0.2s;
    }
    .comp-feature-ev-btn:hover {
      opacity: 0.9;
    }
    .comp-feature-ev-media {
      flex: 1;
      position: relative;
      border-radius: 16px;
      overflow: hidden;
    }
    .comp-feature-ev-media img {
      width: 100%;
      height: auto;
      display: block;
    }
    .comp-play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background: rgba(0,0,0,0.6);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .comp-play-btn svg {
      width: 24px;
      height: 24px;
      fill: #ffffff;
      margin-left: 4px;
    }
    @media (max-width: 992px) {
      .comp-feature-ev { flex-direction: column; gap: 40px; }
      .comp-feature-ev-content { text-align: center; }
    }
  </style>
  <div class="comp-feature-ev-wrapper">
    <div class="comp-feature-ev">
      <div class="comp-feature-ev-content">
        <h2>Charge your EV—faster, safer, smarter—at home</h2>
        <p>[Company] partners with Qmerit—North America's #1 EV Installer and the trusted EV charger installer for leading automakers like BMW, Ford, Audi, and more. Licensed, insured, and vetted electricians deliver expert service you can trust. Discover why [Company] and over 770,000 homeowners trust Qmerit.</p>
        <a href="#" class="comp-feature-ev-btn">Learn more about EV charging</a>
      </div>
      <div class="comp-feature-ev-media">
        <img src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800" alt="EV Charging">
        <div class="comp-play-btn">
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Feature Section: Heat Pumps
- **Category:** Feature Block
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** text-image, video-thumbnail
- **Reusability:** high

```html
<div class="comp-feature-hp">
  <style>
    .comp-feature-hp {
      --text-dark: #222633;
      --text-light: #555555;
      --primary: #2e46b9;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      padding: 80px 20px;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 60px;
    }
    .comp-feature-hp-content {
      flex: 1;
    }
    .comp-feature-hp h2 {
      font-size: 38px;
      font-weight: 700;
      color: var(--text-dark);
      margin: 0 0 20px 0;
      line-height: 1.2;
    }
    .comp-feature-hp p {
      font-size: 16px;
      color: var(--text-light);
      line-height: 1.6;
      margin: 0 0 30px 0;
    }
    .comp-feature-hp-btn {
      display: inline-block;
      background-color: var(--primary);
      color: #ffffff;
      text-decoration: none;
      padding: 14px 24px;
      border-radius: 8px;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.2s;
    }
    .comp-feature-hp-btn:hover {
      background-color: #1d3297;
    }
    .comp-feature-hp-media {
      flex: 1;
      position: relative;
      border-radius: 16px;
      overflow: hidden;
    }
    .comp-feature-hp-media img {
      width: 100%;
      height: auto;
      display: block;
    }
    .comp-play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background: rgba(0,0,0,0.6);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .comp-play-btn svg {
      width: 24px;
      height: 24px;
      fill: #ffffff;
      margin-left: 4px;
    }
    @media (max-width: 992px) {
      .comp-feature-hp { flex-direction: column; gap: 40px; }
      .comp-feature-hp-content { text-align: center; }
    }
  </style>
  <div class="comp-feature-hp">
    <div class="comp-feature-hp-content">
      <h2>Switch to energy-efficient heat pumps</h2>
      <p>Heat and cool your home with high-efficiency heat pumps to slash your energy bills and stay comfortable all year. [Company] connects homeowners with pre-screened, certified heat pump installers so you can easily compare your options and confidently make the switch.</p>
      <a href="#" class="comp-feature-hp-btn">Learn more about heat pumps</a>
    </div>
    <div class="comp-feature-hp-media">
      <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800" alt="Heat pump installation">
      <div class="comp-play-btn">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
      </div>
    </div>
  </div>
</div>
```

### Reviews Section
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** dark-theme, carousel, star-rating
- **Reusability:** high

```html
<div class="comp-reviews">
  <style>
    .comp-reviews-wrapper {
      background-color: #1b1763;
      padding: 80px 20px;
      text-align: center;
    }
    .comp-reviews {
      --text-light: #ffffff;
      --secondary: #ff9d51;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-reviews h2 {
      font-size: 38px;
      font-weight: 700;
      color: var(--text-light);
      margin: 0 0 16px 0;
    }
    .comp-reviews-summary {
      color: var(--text-light);
      font-size: 16px;
      margin-bottom: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    .comp-stars {
      color: var(--secondary);
      display: flex;
      gap: 2px;
    }
    .comp-stars svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-reviews-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
      margin-bottom: 40px;
      text-align: left;
    }
    .comp-review-card {
      background: #ffffff;
      border-radius: 8px;
      padding: 24px;
      display: flex;
      flex-direction: column;
    }
    .comp-review-header {
      margin-bottom: 12px;
    }
    .comp-review-name {
      font-weight: 700;
      color: #222633;
      font-size: 16px;
      margin: 0 0 4px 0;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .comp-review-verified {
      font-size: 12px;
      color: #646776;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .comp-review-verified svg {
      width: 12px;
      height: 12px;
      fill: #00a759;
    }
    .comp-review-text {
      font-size: 14px;
      color: #555555;
      line-height: 1.5;
      flex: 1;
      margin: 0 0 16px 0;
    }
    .comp-review-date {
      font-size: 12px;
      color: #878999;
      text-align: right;
    }
    .comp-reviews-btn {
      display: inline-block;
      background-color: var(--secondary);
      color: #222633;
      text-decoration: none;
      padding: 14px 32px;
      border-radius: 8px;
      font-weight: 600;
      font-size: 16px;
      transition: opacity 0.2s;
    }
    .comp-reviews-btn:hover {
      opacity: 0.9;
    }
    .comp-reviews-logo {
      margin-top: 20px;
      display: flex;
      justify-content: flex-end;
      opacity: 0.7;
    }
    .comp-reviews-logo img {
      height: 20px;
    }
    @media (max-width: 992px) {
      .comp-reviews-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 600px) {
      .comp-reviews-grid { grid-template-columns: 1fr; }
    }
  </style>
  <div class="comp-reviews-wrapper">
    <div class="comp-reviews">
      <h2>An unmatched customer experience</h2>
      <div class="comp-reviews-summary">
        Excellent
        <div class="comp-stars">
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        </div>
        4.74 based on 736 reviews
      </div>
      
      <div class="comp-reviews-grid">
        <div class="comp-review-card">
          <div class="comp-review-header">
            <h4 class="comp-review-name">Peter. <div class="comp-stars"><svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg></div></h4>
            <div class="comp-review-verified"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg> Verified Customer</div>
          </div>
          <p class="comp-review-text">It is a very easy way to get a variety of quotes for your energy needs. Low pressure way to look at different configurations. Would highl...</p>
          <div class="comp-review-date">9 months ago</div>
        </div>
        <div class="comp-review-card">
          <div class="comp-review-header">
            <h4 class="comp-review-name">Julie. <div class="comp-stars"><svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg></div></h4>
            <div class="comp-review-verified"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg> Verified Customer</div>
          </div>
          <p class="comp-review-text">Great resourcew for helping figure out a reliable vendor to work with in our area :)</p>
          <div class="comp-review-date">9 months ago</div>
        </div>
        <div class="comp-review-card">
          <div class="comp-review-header">
            <h4 class="comp-review-name">Norine. <div class="comp-stars"><svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg></div></h4>
            <div class="comp-review-verified"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg> Verified Customer</div>
          </div>
          <p class="comp-review-text">Wow! What a great idea to have a neutral, knowledgeable advisor. The people at [Company] are quick to respond and look a...</p>
          <div class="comp-review-date">9 months ago</div>
        </div>
        <div class="comp-review-card">
          <div class="comp-review-header">
            <h4 class="comp-review-name">Joshua S. <div class="comp-stars"><svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg></div></h4>
            <div class="comp-review-verified"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg> Verified Customer</div>
          </div>
          <p class="comp-review-text">Excellent service. The reviews of service providers and equipment are very helpful, the live consultants do a good job of going...</p>
          <div class="comp-review-date">10 months ago</div>
        </div>
      </div>
      
      <a href="#" class="comp-reviews-btn">Get started</a>
      
      <div class="comp-reviews-logo">
        <span style="color:white; font-size: 12px; display:flex; align-items:center; gap:4px;"><svg viewBox="0 0 24 24" width="16" height="16" fill="white"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> REVIEWS.io</span>
      </div>
    </div>
  </div>
</div>
```

### Guides Section
- **Category:** Blog Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** articles, grid
- **Reusability:** medium

```html
<div class="comp-guides">
  <style>
    .comp-guides {
      --text-dark: #222633;
      --primary: #2e46b9;
      --text-light: #646776;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      padding: 80px 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-guides h2 {
      font-size: 38px;
      font-weight: 700;
      color: var(--text-dark);
      text-align: center;
      margin: 0 0 60px 0;
    }
    .comp-guides-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 40px;
    }
    .comp-guide-featured {
      display: flex;
      flex-direction: column;
    }
    .comp-guide-category {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      color: var(--text-dark);
      margin-bottom: 8px;
      letter-spacing: 0.5px;
    }
    .comp-guide-title {
      font-size: 24px;
      font-weight: 600;
      color: var(--primary);
      text-decoration: none;
      margin-bottom: 12px;
      line-height: 1.3;
    }
    .comp-guide-title:hover {
      text-decoration: underline;
    }
    .comp-guide-meta {
      font-size: 12px;
      color: var(--text-light);
      margin-bottom: 20px;
    }
    .comp-guide-

---

## Page: Desktop-Light.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary: #2e46b9;
      --text-main: #222633;
      --bg: #ffffff;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      border-bottom: 1px solid #eaecf4;
      padding: 16px 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .comp-header__logo {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      color: var(--text-main);
      font-weight: 700;
      font-size: 24px;
    }
    .comp-header__logo svg {
      height: 32px;
      width: auto;
    }
    .comp-header__nav {
      display: flex;
      gap: 24px;
    }
    .comp-header__nav-link {
      text-decoration: none;
      color: var(--text-main);
      font-size: 14px;
      font-weight: 600;
      transition: color 0.2s;
    }
    .comp-header__nav-link:hover {
      color: var(--primary);
    }
    .comp-header__actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .comp-header__signin {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      color: var(--primary);
      font-size: 14px;
      font-weight: 600;
    }
    .comp-header__signin svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    @media (max-width: 992px) {
      .comp-header__nav {
        display: none;
      }
      .comp-header {
        padding: 16px 20px;
      }
    }
  </style>
  <a href="#" class="comp-header__logo">
    <svg viewBox="0 0 200 50" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 10 L30 30 L10 30 Z" fill="#ff9d51" />
      <path d="M25 20 L35 40 L15 40 Z" fill="#2e46b9" />
      <text x="45" y="35" font-family="Arial" font-size="24" font-weight="bold" fill="#222633">CompanyLogo</text>
    </svg>
  </a>
  <nav class="comp-header__nav">
    <a href="#" class="comp-header__nav-link">Home solar</a>
    <a href="#" class="comp-header__nav-link">Home batteries</a>
    <a href="#" class="comp-header__nav-link">Heat pumps</a>
    <a href="#" class="comp-header__nav-link">EV charging</a>
    <a href="#" class="comp-header__nav-link">More projects</a>
    <a href="#" class="comp-header__nav-link">About us</a>
  </nav>
  <div class="comp-header__actions">
    <a href="#" class="comp-header__signin">
      <svg viewBox="0 0 24 24">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
      </svg>
      Sign in
    </a>
  </div>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** grid-layout, image-cards, carousel
- **Reusability:** high

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --primary: #2e46b9;
      --text-main: #222633;
      --text-light: #ffffff;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      padding: 64px 40px;
      max-width: 1400px;
      margin: 0 auto;
      text-align: center;
    }
    .comp-hero__title {
      font-size: 48px;
      font-weight: 500;
      color: var(--text-main);
      margin-bottom: 40px;
      line-height: 1.2;
    }
    .comp-hero__grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr) 2.5fr;
      gap: 16px;
      margin-bottom: 32px;
    }
    .comp-hero__card {
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      height: 400px;
      text-align: left;
      text-decoration: none;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 24px;
      color: var(--text-light);
    }
    .comp-hero__card img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 1;
    }
    .comp-hero__card::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 60%);
      z-index: 2;
    }
    .comp-hero__card-content {
      position: relative;
      z-index: 3;
    }
    .comp-hero__card-title {
      font-size: 24px;
      font-weight: 600;
      margin-bottom: 8px;
      line-height: 1.2;
    }
    .comp-hero__card-subtitle {
      font-size: 16px;
      margin-bottom: 16px;
      opacity: 0.9;
    }
    .comp-hero__card-link {
      font-size: 14px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .comp-hero__card-link svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-hero__card--large .comp-hero__card-title {
      font-size: 32px;
    }
    .comp-hero__card--large .comp-hero__btn {
      display: inline-block;
      background-color: var(--primary);
      color: white;
      padding: 12px 24px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 14px;
      margin-top: 16px;
      transition: background-color 0.2s;
    }
    .comp-hero__card--large .comp-hero__btn:hover {
      background-color: #1d3297;
    }
    .comp-hero__controls {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 16px;
    }
    .comp-hero__arrow {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 1px solid #dfe1eb;
      display: flex;
      align-items: center;
      justify-content: center;
      background: white;
      cursor: pointer;
      color: var(--primary);
    }
    .comp-hero__arrow svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-hero__dots {
      display: flex;
      gap: 8px;
    }
    .comp-hero__dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background-color: #dfe1eb;
    }
    .comp-hero__dot--active {
      background-color: var(--primary);
    }
    @media (max-width: 1024px) {
      .comp-hero__grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .comp-hero__card--large {
        grid-column: span 2;
      }
    }
    @media (max-width: 768px) {
      .comp-hero__grid {
        grid-template-columns: 1fr;
      }
      .comp-hero__card--large {
        grid-column: span 1;
      }
      .comp-hero__title {
        font-size: 32px;
      }
    }
  </style>
  <h1 class="comp-hero__title">Power your home, your way</h1>
  <div class="comp-hero__grid">
    <a href="#" class="comp-hero__card">
      <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=400&q=80" alt="Heating and cooling">
      <div class="comp-hero__card-content">
        <h3 class="comp-hero__card-title">Heating +<br>cooling</h3>
        <div class="comp-hero__card-link">Get started <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
      </div>
    </a>
    <a href="#" class="comp-hero__card">
      <img src="https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=400&q=80" alt="Electricity plans">
      <div class="comp-hero__card-content">
        <h3 class="comp-hero__card-title">Electricity<br>plans</h3>
        <div class="comp-hero__card-link">Get started <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
      </div>
    </a>
    <a href="#" class="comp-hero__card">
      <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=400&q=80" alt="Solar">
      <div class="comp-hero__card-content">
        <h3 class="comp-hero__card-title">Solar</h3>
        <div class="comp-hero__card-link">Get started <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
      </div>
    </a>
    <a href="#" class="comp-hero__card">
      <img src="https://images.unsplash.com/photo-1620283085439-39620a1e21c4?auto=format&fit=crop&w=400&q=80" alt="Home battery">
      <div class="comp-hero__card-content">
        <h3 class="comp-hero__card-title">Home<br>battery</h3>
        <div class="comp-hero__card-link">Get started <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>
      </div>
    </a>
    <div class="comp-hero__card comp-hero__card--large">
      <img src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80" alt="EV Charging">
      <div class="comp-hero__card-content">
        <h3 class="comp-hero__card-title">Charge at home.<br>Skip the hassle.</h3>
        <p class="comp-hero__card-subtitle">Install a safe, reliable EV charger—handled end to end.</p>
        <a href="#" class="comp-hero__btn">Get started <svg viewBox="0 0 24 24" style="width:14px;height:14px;display:inline-block;vertical-align:middle;margin-left:4px;"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></a>
      </div>
    </div>
  </div>
  <div class="comp-hero__controls">
    <button class="comp-hero__arrow">
      <svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    </button>
    <div class="comp-hero__dots">
      <div class="comp-hero__dot comp-hero__dot--active"></div>
      <div class="comp-hero__dot"></div>
      <div class="comp-hero__dot"></div>
      <div class="comp-hero__dot"></div>
    </div>
    <button class="comp-hero__arrow">
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    </button>
  </div>
</div>
```

### Feature Section 1 (Solar)
- **Category:** Feature Section
- **Position:** mid page
- **Conversion Function:** education, direct-response
- **Tags:** text-image-split, video-thumbnail
- **Reusability:** high

```html
<div class="comp-feature-light">
  <style>
    .comp-feature-light {
      --primary: #2e46b9;
      --text-main: #222633;
      --text-muted: #555555;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      padding: 80px 40px;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 64px;
    }
    .comp-feature-light__content {
      flex: 1;
    }
    .comp-feature-light__title {
      font-size: 38px;
      font-weight: 400;
      color: var(--text-main);
      margin-bottom: 24px;
      line-height: 1.2;
    }
    .comp-feature-light__text {
      font-size: 16px;
      color: var(--text-muted);
      line-height: 1.6;
      margin-bottom: 32px;
    }
    .comp-feature-light__btn {
      display: inline-block;
      background-color: var(--primary);
      color: white;
      padding: 14px 28px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 14.4px;
      transition: background-color 0.2s;
    }
    .comp-feature-light__btn:hover {
      background-color: #1d3297;
    }
    .comp-feature-light__media {
      flex: 1;
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 12px 24px rgba(0,0,0,0.1);
    }
    .comp-feature-light__media img {
      width: 100%;
      height: auto;
      display: block;
    }
    .comp-feature-light__play {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background-color: rgba(34, 38, 51, 0.8);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.2s;
    }
    .comp-feature-light__play:hover {
      transform: translate(-50%, -50%) scale(1.05);
    }
    .comp-feature-light__play svg {
      width: 24px;
      height: 24px;
      fill: white;
      margin-left: 4px;
    }
    @media (max-width: 992px) {
      .comp-feature-light {
        flex-direction: column;
        text-align: center;
        padding: 60px 20px;
        gap: 40px;
      }
    }
  </style>
  <div class="comp-feature-light__content">
    <h2 class="comp-feature-light__title">Simplify your solar shopping experience</h2>
    <p class="comp-feature-light__text">CompanyName is the nation's most trusted solar marketplace—connecting homeowners with pre-screened, certified installers. Compare quotes, explore financing options, and choose the right solar installer in your area.</p>
    <a href="#" class="comp-feature-light__btn">Learn more about solar</a>
  </div>
  <div class="comp-feature-light__media">
    <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80" alt="Solar shopping experience">
    <div class="comp-feature-light__play">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </div>
  </div>
</div>
```

### Feature Section 2 (EV Charging)
- **Category:** Feature Section
- **Position:** mid page
- **Conversion Function:** education, direct-response
- **Tags:** text-image-split, dark-theme, video-thumbnail
- **Reusability:** high

```html
<div class="comp-feature-dark">
  <style>
    .comp-feature-dark {
      --bg-dark: #1b1763;
      --secondary: #ff9d51;
      --text-light: #ffffff;
      --text-muted: #c8dfff;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-dark);
      padding: 80px 40px;
    }
    .comp-feature-dark__container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 64px;
      flex-direction: row-reverse;
    }
    .comp-feature-dark__content {
      flex: 1;
      color: var(--text-light);
    }
    .comp-feature-dark__title {
      font-size: 38px;
      font-weight: 400;
      margin-bottom: 24px;
      line-height: 1.2;
    }
    .comp-feature-dark__text {
      font-size: 16px;
      color: var(--text-muted);
      line-height: 1.6;
      margin-bottom: 32px;
    }
    .comp-feature-dark__btn {
      display: inline-block;
      background-color: var(--secondary);
      color: #222633;
      padding: 14px 28px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 14.4px;
      transition: opacity 0.2s;
    }
    .comp-feature-dark__btn:hover {
      opacity: 0.9;
    }
    .comp-feature-dark__media {
      flex: 1;
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 12px 24px rgba(0,0,0,0.3);
    }
    .comp-feature-dark__media img {
      width: 100%;
      height: auto;
      display: block;
    }
    .comp-feature-dark__play {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background-color: rgba(34, 38, 51, 0.8);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.2s;
    }
    .comp-feature-dark__play:hover {
      transform: translate(-50%, -50%) scale(1.05);
    }
    .comp-feature-dark__play svg {
      width: 24px;
      height: 24px;
      fill: white;
      margin-left: 4px;
    }
    @media (max-width: 992px) {
      .comp-feature-dark__container {
        flex-direction: column;
        text-align: center;
        gap: 40px;
      }
      .comp-feature-dark {
        padding: 60px 20px;
      }
    }
  </style>
  <div class="comp-feature-dark__container">
    <div class="comp-feature-dark__content">
      <h2 class="comp-feature-dark__title">Charge your EV—faster, safer, smarter—at home</h2>
      <p class="comp-feature-dark__text">CompanyName partners with Qmerit—North America's #1 EV Installer and the trusted EV charger installer for leading automakers like BMW, Ford, Audi, and more. Licensed, insured, and vetted electricians deliver expert service you can trust. Discover why CompanyName and over 770,000 homeowners trust Qmerit.</p>
      <a href="#" class="comp-feature-dark__btn">Learn more about EV charging</a>
    </div>
    <div class="comp-feature-dark__media">
      <img src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80" alt="EV Charging installation">
      <div class="comp-feature-dark__play">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
      </div>
    </div>
  </div>
</div>
```

### Feature Section 3 (Heat Pumps)
- **Category:** Feature Section
- **Position:** mid page
- **Conversion Function:** education, direct-response
- **Tags:** text-image-split, video-thumbnail
- **Reusability:** high

```html
<div class="comp-feature-light-2">
  <style>
    .comp-feature-light-2 {
      --primary: #2e46b9;
      --text-main: #222633;
      --text-muted: #555555;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      padding: 80px 40px;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 64px;
    }
    .comp-feature-light-2__content {
      flex: 1;
    }
    .comp-feature-light-2__title {
      font-size: 38px;
      font-weight: 400;
      color: var(--text-main);
      margin-bottom: 24px;
      line-height: 1.2;
    }
    .comp-feature-light-2__text {
      font-size: 16px;
      color: var(--text-muted);
      line-height: 1.6;
      margin-bottom: 32px;
    }
    .comp-feature-light-2__btn {
      display: inline-block;
      background-color: var(--primary);
      color: white;
      padding: 14px 28px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 14.4px;
      transition: background-color 0.2s;
    }
    .comp-feature-light-2__btn:hover {
      background-color: #1d3297;
    }
    .comp-feature-light-2__media {
      flex: 1;
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 12px 24px rgba(0,0,0,0.1);
    }
    .comp-feature-light-2__media img {
      width: 100%;
      height: auto;
      display: block;
    }
    .comp-feature-light-2__play {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background-color: rgba(34, 38, 51, 0.8);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.2s;
    }
    .comp-feature-light-2__play:hover {
      transform: translate(-50%, -50%) scale(1.05);
    }
    .comp-feature-light-2__play svg {
      width: 24px;
      height: 24px;
      fill: white;
      margin-left: 4px;
    }
    @media (max-width: 992px) {
      .comp-feature-light-2 {
        flex-direction: column;
        text-align: center;
        padding: 60px 20px;
        gap: 40px;
      }
    }
  </style>
  <div class="comp-feature-light-2__content">
    <h2 class="comp-feature-light-2__title">Switch to energy-efficient heat pumps</h2>
    <p class="comp-feature-light-2__text">Heat and cool your home with high-efficiency heat pumps to slash your energy bills and stay comfortable all year. CompanyName connects homeowners with pre-screened, certified heat pump installers so you can easily compare your options and confidently make the switch.</p>
    <a href="#" class="comp-feature-light-2__btn">Learn more about heat pumps</a>
  </div>
  <div class="comp-feature-light-2__media">
    <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=800&q=80" alt="Heat pump installation">
    <div class="comp-feature-light-2__play">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </div>
  </div>
</div>
```

### Reviews Section
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof, trust-building
- **Tags:** dark-theme, carousel, star-rating
- **Reusability:** high

```html
<div class="comp-reviews">
  <style>
    .comp-reviews {
      --bg-dark: #1b1763;
      --secondary: #ff9d51;
      --star: #ff9133;
      --text-light: #ffffff;
      --text-dark: #222633;
      --text-muted: #646776;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-dark);
      padding: 80px 40px;
      text-align: center;
    }
    .comp-reviews__title {
      font-size: 38px;
      font-weight: 400;
      color: var(--text-light);
      margin-bottom: 16px;
    }
    .comp-reviews__rating {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: var(--text-light);
      font-size: 16px;
      margin-bottom: 48px;
    }
    .comp-reviews__stars {
      display: flex;
      gap: 2px;
      color: var(--star);
    }
    .comp-reviews__stars svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-reviews__carousel {
      display: flex;
      gap: 24px;
      max-width: 1200px;
      margin: 0 auto 48px;
      overflow-x: auto;
      padding-bottom: 16px;
      scrollbar-width: none; /* Firefox */
    }
    .comp-reviews__carousel::-webkit-scrollbar {
      display: none; /* Chrome/Safari */
    }
    .comp-reviews__card {
      background: white;
      border-radius: 8px;
      padding: 24px;
      text-align: left;
      min-width: 280px;
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .comp-reviews__card-header {
      margin-bottom: 12px;
    }
    .comp-reviews__card-name {
      font-weight: 600;
      color: var(--text-dark);
      font-size: 16px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .comp-reviews__verified {
      font-size: 12px;
      color: var(--text-muted);
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 4px;
    }
    .comp-reviews__verified svg {
      width: 12px;
      height: 12px;
      fill: #00a759;
    }
    .comp-reviews__card-text {
      font-size: 14px;
      color: var(--text-dark);
      line-height: 1.6;
      flex-grow: 1;
      margin-bottom: 16px;
    }
    .comp-reviews__card-date {
      font-size: 12px;
      color: var(--text-muted);
      text-align: right;
    }
    .comp-reviews__btn {
      display: inline-block;
      background-color: var(--secondary);
      color: var(--text-dark);
      padding: 14px 32px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      font-size: 14.4px;
      transition: opacity 0.2s;
    }
    .comp-reviews__btn:hover {
      opacity: 0.9;
    }
    .comp-reviews__logo {
      margin-top: 24px;
      display: flex;
      justify-content: flex-end;
      max-width: 1200px;
      margin-left: auto;
      margin-right: auto;
      color: white;
      font-size: 14px;
      align-items: center;
      gap: 4px;
    }
    @media (max-width: 768px) {
      .comp-reviews {
        padding: 60px 20px;
      }
      .comp-reviews__title {
        font-size: 30px;
      }
    }
  </style>
  <h2 class="comp-reviews__title">An unmatched customer experience</h2>
  <div class="comp-reviews__rating">
    <strong>Excellent</strong>
    <div class="comp-reviews__stars">
      <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
    </div>
    <span><strong>4.74</strong> based on <strong>736</strong> reviews</span>
  </div>
  
  <div class="comp-reviews__carousel">
    <div class="comp-reviews__card">
      <div class="comp-reviews__card-header">
        <div class="comp-reviews__card-name">Peter. 
          <div class="comp-reviews__stars" style="width: 60px;">
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
          </div>
        </div>
        <div class="comp-reviews__verified">
          <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
          Verified Customer
        </div>
      </div>
      <p class="comp-reviews__card-text">It is a very easy way to get a variety of quotes for your energy needs. Low pressure way to look at different configurations. Would highl...</p>
      <div class="comp-reviews__card-date">9 months ago</div>
    </div>
    
    <div class="comp-reviews__card">
      <div class="comp-reviews__card-header">
        <div class="comp-reviews__card-name">Julie. 
          <div class="comp-reviews__stars" style="width: 60px;">
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
          </div>
        </div>
        <div class="comp-reviews__verified">
          <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
          Verified Customer
        </div>
      </div>
      <p class="comp-reviews__card-text">Great resource for helping figure out a reliable vendor to work with in our area :)</p>
      <div class="comp-reviews__card-date">9 months ago</div>
    </div>

    <div class="comp-reviews__card">
      <div class="comp-reviews__card-header">
        <div class="comp-reviews__card-name">Norine. 
          <div class="comp-reviews__stars" style="width: 60px;">
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
          </div>
        </div>
        <div class="comp-reviews__verified">
          <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
          Verified Customer
        </div>
      </div>
      <p class="comp-reviews__card-text">Wow! What a great idea to have a neutral, knowledgeable advisor. The people at CompanyName are quick to respond and look a...</p>
      <div class="comp-reviews__card-date">9 months ago</div>
    </div>

    <div class="comp-reviews__card">
      <div class="comp-reviews__card-header">
        <div class="comp-reviews__card-name">Joshua S. 
          <div class="comp-reviews__stars" style="width: 60px;">
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
          </div>
        </div>
        <div class="comp-reviews__verified">
          <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
          Verified Customer
        </div>
      </div>
      <p class="comp-reviews__card-text">Excellent service. The reviews of service providers and equipment are very helpful, the live consultants do a good job of going...</p>
      <div class="comp-reviews__card-date">10 months ago</div>
    </div>
  </div>
  
  <a href="#" class="comp-reviews__btn">Get started</a>
  
  <div class="comp-reviews__logo">
    <svg viewBox="0 0 24 24" style="width: 16px; height: 16px; fill: white;"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
    REVIEWS.io
  </div>
</div>
```

### Articles Section
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** blog-preview, grid-layout
- **Reusability:** high

```html
<div class="comp-articles">
  <style>
    .comp-articles {
      --primary: #2e46b9;
      --text-main: #222633;
      --text-muted: #646776;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      padding: 80px 40px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-articles__title {
      font-size: 38px;
      font-weight: 400;
      color: var(--text-main);
      text-align: center;
      margin-bottom: 48px;
    }
    .comp-articles__grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 48px;
    }
    .comp-articles__featured {
      display: flex;
      flex-direction: column;
    }
    .comp-articles__category {
      font-size: 13px;
      font-weight: 700;
      color: var(--primary);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 8px;
    }
    .comp-articles__featured-title {
      font-size: 24px;
      font-weight: 600;
      color: var(--primary);
      text-decoration: none;
      margin-bottom: 8px;
      line-height: 1.3;
    }
    .comp-articles__meta {
      font-size: 14px;
      color: var(--text-muted);
      margin-bottom: 16px;


---

## Page: Full-Page.Png

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --bg: #f8f9fa;
      --text-main: #222633;
      --text-muted: #646776;
      --primary: #2e46b9;
      --white: #ffffff;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      display: flex;
      flex-direction: column;
      background-color: var(--bg);
    }
    @media (min-width: 768px) {
      .comp-hero {
        flex-direction: row;
        align-items: center;
        min-height: 600px;
      }
    }
    .comp-hero-content {
      padding: 40px 20px;
      flex: 1;
      max-width: 600px;
      margin: 0 auto;
    }
    @media (min-width: 768px) {
      .comp-hero-content {
        padding: 80px 40px 80px 80px;
        margin: 0;
      }
    }
    .comp-hero h1 {
      font-size: 38px;
      line-height: 1.2;
      color: var(--text-main);
      margin: 0 0 20px 0;
      font-weight: 700;
    }
    @media (min-width: 768px) {
      .comp-hero h1 {
        font-size: 54px;
      }
    }
    .comp-hero p {
      font-size: 18px;
      line-height: 1.5;
      color: var(--text-main);
      margin: 0 0 30px 0;
    }
    .comp-hero-form {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-bottom: 20px;
    }
    @media (min-width: 576px) {
      .comp-hero-form {
        flex-direction: row;
      }
    }
    .comp-hero-input {
      padding: 15px 20px;
      border: 1px solid #dfe1eb;
      border-radius: 8px;
      font-size: 16px;
      flex: 1;
    }
    .comp-hero-btn {
      padding: 15px 30px;
      background-color:

---

## Page: Input-Default-0.Png

### Location Input Field
- **Category:** Form Element
- **Position:** mid page
- **Conversion Function:** lead-gen, navigation
- **Tags:** input-field, location-search, form-element, responsive
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-location-input">
  <style>
    .comp-location-input {
      /* Design Tokens */
      --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      --color-border: #222633; /* Dark gray border */
      --color-text-placeholder: #323543; /* Dark slate gray text */
      --color-bg: #ffffff;
      --color-focus: #2e46b9; /* Primary blue for focus state */
      
      --radius-md: 8px;
      --spacing-y: 16px;
      --spacing-x: 20px;
      --font-size-20: 20px;
      
      display: block;
      font-family: var(--font-sans);
      width: 100%;
      max-width: 400px; /* Constrain width for typical usage */
    }
    
    .comp-location-input__field {
      width: 100%;
      padding: var(--spacing-y) var(--spacing-x);
      font-size: var(--font-size-20);
      font-family: inherit;
      color: var(--color-text-placeholder);
      background-color: var(--color-bg);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      box-sizing: border-box;
      outline: none;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
      -webkit-appearance: none;
      appearance: none;
    }
    
    .comp-location-input__field::placeholder {
      color: var(--color-text-placeholder);
      opacity: 1; /* Ensure placeholder color is solid */
    }
    
    .comp-location-input__field:focus {
      border-color: var(--color-focus);
      box-shadow: 0 0 0 1px var(--color-focus);
    }
    
    @media (max-width: 768px) {
      .comp-location-input {
        max-width: 100%; /* Full width on mobile */
      }
      .comp-location-input__field {
        font-size: 18px; /* Slightly smaller text on mobile */
        padding: 14px 16px;
      }
    }
  </style>
  
  <input 
    type="text" 
    class="comp-location-input__field" 
    placeholder="Enter ZIP or address" 
    aria-label="Enter ZIP or address"
  >
</div>
```

---

## Page: Input-Default-1.Png

### ZIP Code Input Field
- **Category:** Input Field
- **Position:** mid page
- **Conversion Function:** lead-gen
- **Tags:** input, form, location, zip-code, large-input
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-zip-code-input">
  <style>
    .comp-zip-code-input {
      /* Design Tokens */
      --color-border: #222633; /* Neutral 50 */
      --color-bg: #ffffff; /* Background 0 */
      --color-text-placeholder: #646776; /* Neutral 500 */
      --color-icon: #222633; /* Neutral 50 */
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --radius-md: 8px;
      
      /* Component Variables */
      --input-padding-y: 18px;
      --input-padding-x: 24px;
      --icon-size: 32px;
      --gap: 20px;
      --border-width: 3px;
      
      display: block;
      width: 100%;
      max-width: 480px; /* Arbitrary max-width for demonstration */
    }

    .comp-zip-code-input .input-container {
      display: flex;
      align-items: center;
      background-color: var(--color-bg);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius-md);
      padding: var(--input-padding-y) var(--input-padding-x);
      gap: var(--gap);
      transition: border-color 0.2s ease;
    }

    .comp-zip-code-input .icon {
      width: var(--icon-size);
      height: var(--icon-size);
      color: var(--color-icon);
      flex-shrink: 0;
    }

    .comp-zip-code-input input {
      border: none;
      background: transparent;
      font-family: var(--font-sans);
      font-size: 24px;
      font-weight: 400;
      color: var(--color-border); /* Text color when typing */
      width: 100%;
      outline: none;
      padding: 0;
      margin: 0;
      line-height: 1.2;
    }

    .comp-zip-code-input input::placeholder {
      color: var(--color-text-placeholder);
      opacity: 1;
    }

    /* Optional: Focus state for better usability, though not explicitly in screenshot */
    .comp-zip-code-input .input-container:focus-within {
      border-color: #2e46b9; /* Primary brand color */
    }

    @media (max-width: 768px) {
      .comp-zip-code-input .input-container {
        padding: 14px 20px;
        gap: 16px;
      }
      .comp-zip-code-input .icon {
        width: 28px;
        height: 28px;
      }
      .comp-zip-code-input input {
        font-size: 20px;
      }
    }
  </style>
  
  <div class="input-container">
    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3"></circle>
    </svg>
    <input type="text" placeholder="ZIP code" aria-label="Enter your ZIP code" />
  </div>
</div>
```

---

## Page: Input.Png

### Location Search Input
- **Category:** Search Input
- **Position:** Unknown (likely hero or header)
- **Conversion Function:** lead-gen, navigation
- **Tags:** input, search, location, form-element
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-location-search-input">
  <style>
    .comp-location-search-input {
      /* Design Tokens & Visual Approximations */
      --font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --text-color: #2e46b9; /* Matches --color-primary token */
      --bg-color: #c6c6c6; /* Visual match for the specific gray background */
      --border-color: #000000; /* Visual match for the distinct right edge */
      
      display: inline-flex;
      align-items: center;
      background-color: var(--bg-color);
      border-radius: 4px 0 0 4px; /* Slight rounding on the left side */
      border-right: 2px solid var(--border-color); /* Distinct dark edge indicating connection to another element */
      overflow: hidden;
    }

    .comp-location-search-input input {
      background: transparent;
      border: none;
      padding: 14px 16px;
      font-family: var(--font-family);
      font-size: 16px;
      color: var(--text-color);
      outline: none;
      width: 220px; /* Approximate width based on the visible text */
    }

    .comp-location-search-input input::placeholder {
      color: var(--text-color);
      opacity: 0.9; /* Keeps the placeholder text relatively solid as seen in the image */
    }
    
    /* Basic responsive handling if it were to be placed in a smaller container */
    @media (max-width: 400px) {
      .comp-location-search-input input {
        width: 100%;
      }
    }
  </style>
  
  <input type="text" placeholder="Enter ZIP or address" aria-label="Enter ZIP or address">
</div>
```

**Design Tokens Used:**
- Colors: `--text-color: #2e46b9` (Primary Blue), `--bg-color: #c6c6c6` (Visual Match), `--border-color: #000000`
- Typography: `font-family: 'Plus Jakarta Sans'`, `font-size: 16px`
- Spacing: `padding: 14px 16px`
- Border Radius: `4px 0 0 4px` (Approximated from visual)

---

## Page: Mobile-Dark.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --bg: #ffffff;
      --icon-color: #ff9d51;
      --border-color: #eaecf4;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      background-color: var(--bg);
      border-bottom: 1px solid var(--border-color);
      padding: 16px 20px;
      display: flex;
      align-items: center;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .comp-header__menu-btn {
      background: none;
      border: none;
      padding: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-left: -8px;
    }
    .comp-header__menu-icon {
      width: 24px;
      height: 24px;
      fill: #222633;
    }
    .comp-header__logo-container {
      flex-grow: 1;
      display: flex;
      justify-content: center;
      padding-right: 24px; /* offset for menu btn to center logo */
    }
    .comp-header__logo {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 700;
      font-size: 20px;
      color: #1b1763;
      text-decoration: none;
    }
    .comp-header__logo-icon {
      width: 24px;
      height: 24px;
      fill: var(--icon-color);
    }
  </style>
  <button class="comp-header__menu-btn" aria-label="Open navigation menu">
    <svg class="comp-header__menu-icon" viewBox="0 0 24 24">
      <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
    </svg>
  </button>
  <div class="comp-header__logo-container">
    <a href="#" class="comp-header__logo">
      <svg class="comp-header__logo-icon" viewBox="0 0 24 24">
        <path d="M12 2L2 22h20L12 2zm0 4.5l6.5 13h-13L12 6.5z"/>
        <path d="M12 10l-3 6h6l-3-6z" fill="#ff9d51"/>
      </svg>
      [Company Name]
    </a>
  </div>
</div>
```

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --bg: #ffffff;
      --text-dark: #222633;
      --text-light: #ffffff;
      --primary: #2e46b9;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      background-color: var(--bg);
      padding: 40px 20px 24px;
      text-align: center;
    }
    .comp-hero__title {
      font-size: 30px;
      font-weight: 600;
      color: var(--text-dark);
      line-height: 1.2;
      margin: 0 0 32px 0;
    }
    .comp-hero__carousel {
      display: flex;
      gap: 16px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      padding-bottom: 16px;
      margin: 0 -20px;
      padding-left: 20px;
      padding-right: 20px;
      scrollbar-width: none; /* Firefox */
    }
    .comp-hero__carousel::-webkit-scrollbar {
      display: none; /* Chrome/Safari */
    }
    .comp-hero__card {
      flex: 0 0 90%;
      scroll-snap-align: center;
      position: relative;
      border-radius: 16px;
      overflow: hidden;
      aspect-ratio: 3/4;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      text-align: left;
      background-color: #e0e0e0; /* fallback */
    }
    .comp-hero__card-img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 1;
    }
    .comp-hero__card-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to bottom, rgba(0,0,0,0) 30%, rgba(0,0,0,0.8) 100%);
      z-index: 2;
    }
    .comp-hero__card-content {
      position: relative;
      z-index: 3;
      padding: 24px;
    }
    .comp-hero__card-title {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-light);
      margin: 0 0 12px 0;
      line-height: 1.2;
    }
    .comp-hero__card-desc {
      font-size: 16px;
      color: var(--text-light);
      margin: 0 0 24px 0;
      line-height: 1.4;
    }
    .comp-hero__btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--primary);
      color: var(--text-light);
      font-weight: 600;
      font-size: 16px;
      padding: 14px 24px;
      border-radius: 50px;
      text-decoration: none;
      width: 100%;
      border: none;
      cursor: pointer;
    }
    .comp-hero__btn svg {
      margin-left: 8px;
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-hero__pagination {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 16px;
      margin-top: 16px;
    }
    .comp-hero__nav-btn {
      background: #eaecf4;
      border: none;
      border-radius: 50%;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--primary);
    }
    .comp-hero__nav-btn svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
    .comp-hero__dots {
      display: flex;
      gap: 6px;
    }
    .comp-hero__dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background-color: #c8dfff;
    }
    .comp-hero__dot--active {
      background-color: var(--primary);
    }
  </style>
  <h1 class="comp-hero__title">Power your home, your way</h1>
  <div class="comp-hero__carousel">
    <!-- Partial previous card hint -->
    <div class="comp-hero__card" style="flex: 0 0 10%; opacity: 0.5;">
      <img src="/images/hero-solar-partial.jpg" alt="" class="comp-hero__card-img" style="object-position: right;">
    </div>
    
    <!-- Main visible card -->
    <div class="comp-hero__card">
      <img src="/images/hero-battery.jpg" alt="Home battery system on a wall" class="comp-hero__card-img">
      <div class="comp-hero__card-overlay"></div>
      <div class="comp-hero__card-content">
        <h2 class="comp-hero__card-title">Backup power for when it matters most.</h2>
        <p class="comp-hero__card-desc">Store energy and keep your home running during outages.</p>
        <a href="#" class="comp-hero__btn">
          Get started
          <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
        </a>
      </div>
    </div>
    
    <!-- Partial next card hint -->
    <div class="comp-hero__card" style="flex: 0 0 10%; opacity: 0.5;">
      <img src="/images/hero-ev-partial.jpg" alt="" class="comp-hero__card-img" style="object-position: left;">
    </div>
  </div>
  
  <div class="comp-hero__pagination">
    <button class="comp-hero__nav-btn" aria-label="Previous">
      <svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    </button>
    <div class="comp-hero__dots">
      <div class="comp-hero__dot"></div>
      <div class="comp-hero__dot comp-hero__dot--active"></div>
      <div class="comp-hero__dot"></div>
      <div class="comp-hero__dot"></div>
      <div class="comp-hero__dot"></div>
    </div>
    <button class="comp-hero__nav-btn" aria-label="Next">
      <svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    </button>
  </div>
</div>
```

```html
<div class="comp-service-solar">
  <style>
    .comp-service-solar {
      --bg: #ffffff;
      --text-dark: #222633;
      --primary: #2e46b9;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      background-color: var(--bg);
      padding: 48px 20px;
    }
    .comp-service-solar__title {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 16px 0;
      line-height: 1.3;
    }
    .comp-service-solar__desc {
      font-size: 16px;
      color: var(--text-dark);
      line-height: 1.5;
      margin: 0 0 24px 0;
    }
    .comp-service-solar__video-wrapper {
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      margin-bottom: 24px;
      aspect-ratio: 16/9;
      background-color: #eaecf4;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    .comp-service-solar__video-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-service-solar__play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background-color: rgba(34, 38, 51, 0.7);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border: none;
    }
    .comp-service-solar__play-icon {
      width: 24px;
      height: 24px;
      fill: #ffffff;
      margin-left: 4px; /* optical alignment */
    }
    .comp-service-solar__btn {
      display: block;
      width: 100%;
      text-align: center;
      background-color: var(--primary);
      color: #ffffff;
      font-weight: 600;
      font-size: 16px;
      padding: 16px 24px;
      border-radius: 50px;
      text-decoration: none;
      border: none;
    }
  </style>
  <h2 class="comp-service-solar__title">Simplify your solar shopping experience</h2>
  <p class="comp-service-solar__desc">[Company Name] is the nation's most trusted solar marketplace—connecting homeowners with pre-screened, certified installers. Compare quotes, explore financing options, and choose the right solar installer in your area.</p>
  
  <div class="comp-service-solar__video-wrapper">
    <img src="/images/video-thumb-solar.jpg" alt="Woman looking at solar quotes on laptop" class="comp-service-solar__video-img">
    <button class="comp-service-solar__play-btn" aria-label="Play video">
      <svg class="comp-service-solar__play-icon" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </button>
  </div>
  
  <a href="#" class="comp-service-solar__btn">Learn more about solar</a>
</div>
```

```html
<div class="comp-service-ev">
  <style>
    .comp-service-ev {
      --bg: #1b1763;
      --text-light: #ffffff;
      --secondary: #ff9d51;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      background-color: var(--bg);
      padding: 48px 20px;
      color: var(--text-light);
    }
    .comp-service-ev__title {
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 16px 0;
      line-height: 1.3;
    }
    .comp-service-ev__desc {
      font-size: 16px;
      line-height: 1.5;
      margin: 0 0 24px 0;
    }
    .comp-service-ev__video-wrapper {
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      margin-bottom: 24px;
      aspect-ratio: 16/9;
      background-color: #222633;
    }
    .comp-service-ev__video-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-service-ev__play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background-color: rgba(34, 38, 51, 0.7);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border: none;
    }
    .comp-service-ev__play-icon {
      width: 24px;
      height: 24px;
      fill: #ffffff;
      margin-left: 4px;
    }
    .comp-service-ev__btn {
      display: block;
      width: 100%;
      text-align: center;
      background-color: var(--secondary);
      color: #222633;
      font-weight: 600;
      font-size: 16px;
      padding: 16px 24px;
      border-radius: 50px;
      text-decoration: none;
      border: none;
    }
  </style>
  <h2 class="comp-service-ev__title">Charge your EV—faster, safer, smarter—at home</h2>
  <p class="comp-service-ev__desc">[Company Name] partners with [Partner Name]—North America's #1 EV Installer and the trusted EV charger installer for leading automakers like BMW, Ford, Audi, and more. Licensed, insured, and vetted electricians deliver expert service you can trust. Discover why [Company Name] and over 770,000 homeowners trust [Partner Name].</p>
  
  <div class="comp-service-ev__video-wrapper">
    <img src="/images/video-thumb-ev.jpg" alt="Person plugging in EV charger" class="comp-service-ev__video-img">
    <button class="comp-service-ev__play-btn" aria-label="Play video">
      <svg class="comp-service-ev__play-icon" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </button>
  </div>
  
  <a href="#" class="comp-service-ev__btn">Learn more about EV charging</a>
</div>
```

```html
<div class="comp-service-heatpump">
  <style>
    .comp-service-heatpump {
      --bg: #ffffff;
      --text-dark: #222633;
      --primary: #2e46b9;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      background-color: var(--bg);
      padding: 48px 20px;
    }
    .comp-service-heatpump__title {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 16px 0;
      line-height: 1.3;
    }
    .comp-service-heatpump__desc {
      font-size: 16px;
      color: var(--text-dark);
      line-height: 1.5;
      margin: 0 0 24px 0;
    }
    .comp-service-heatpump__video-wrapper {
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      margin-bottom: 24px;
      aspect-ratio: 16/9;
      background-color: #eaecf4;
    }
    .comp-service-heatpump__video-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-service-heatpump__play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background-color: rgba(34, 38, 51, 0.7);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border: none;
    }
    .comp-service-heatpump__play-icon {
      width: 24px;
      height: 24px;
      fill: #ffffff;
      margin-left: 4px;
    }
    .comp-service-heatpump__btn {
      display: block;
      width: 100%;
      text-align: center;
      background-color: var(--primary);
      color: #ffffff;
      font-weight: 600;
      font-size: 16px;
      padding: 16px 24px;
      border-radius: 50px;
      text-decoration: none;
      border: none;
    }
  </style>
  <h2 class="comp-service-heatpump__title">Switch to energy-efficient heat pumps</h2>
  <p class="comp-service-heatpump__desc">Heat and cool your home with high-efficiency heat pumps to slash your energy bills and stay comfortable all year. [Company Name] connects homeowners with pre-screened, certified heat pump installers so you can easily compare your options and confidently make the switch.</p>
  
  <div class="comp-service-heatpump__video-wrapper">
    <img src="/images/video-thumb-heatpump.jpg" alt="Woman relaxing on couch with heat pump on wall" class="comp-service-heatpump__video-img">
    <button class="comp-service-heatpump__play-btn" aria-label="Play video">
      <svg class="comp-service-heatpump__play-icon" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </button>
  </div>
  
  <a href="#" class="comp-service-heatpump__btn">Learn more about heat pumps</a>
</div>
```

```html
<div class="comp-reviews">
  <style>
    .comp-reviews {
      --bg: #1b1763;
      --text-light: #ffffff;
      --text-dark: #222633;
      --secondary: #ff9d51;
      --card-bg: #ffffff;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      background-color: var(--bg);
      padding: 48px 20px;
      text-align: center;
      color: var(--text-light);
    }
    .comp-reviews__title {
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 24px 0;
      line-height: 1.3;
    }
    .comp-reviews__rating-summary {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      margin-bottom: 32px;
    }
    .comp-reviews__rating-top {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 20px;
      font-weight: 600;
    }
    .comp-reviews__stars {
      display: flex;
      gap: 4px;
      color: var(--secondary);
    }
    .comp-reviews__star-icon {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .comp-reviews__rating-text {
      font-size: 16px;
      font-weight: 400;
    }
    .comp-reviews__rating-text strong {
      font-weight: 700;
    }
    .comp-reviews__carousel-container {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 24px;
    }
    .comp-reviews__nav-btn {
      background: none;
      border: none;
      color: var(--text-light);
      padding: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-reviews__nav-icon {
      width: 24px;
      height: 24px;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      fill: none;
    }
    .comp-reviews__card {
      background-color: var(--card-bg);
      color: var(--text-dark);
      border-radius: 12px;
      padding: 24px;
      text-align: left;
      flex-grow: 1;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    .comp-reviews__card-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 4px;
    }
    .comp-reviews__author {
      font-weight: 600;
      font-size: 16px;
    }
    .comp-reviews__card-stars {
      display: flex;
      gap: 2px;
      color: var(--secondary);
    }
    .comp-reviews__card-stars svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }
    .comp-reviews__verified {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      color: #646776;
      margin-bottom: 16px;
    }
    .comp-reviews__verified-icon {
      width: 14px;
      height: 14px;
      fill: #222633;
    }
    .comp-reviews__text {
      font-size: 14px;
      line-height: 1.5;
      margin: 0 0 16px 0;
    }
    .comp-reviews__date {
      font-size: 12px;
      color: #646776;
      text-align: right;
    }
    .comp-reviews__logo {
      margin-bottom: 32px;
      display: flex;
      justify-content: center;
    }
    .comp-reviews__logo img {
      height: 24px;
    }
    .comp-reviews__btn {
      display: block;
      width: 100%;
      background-color: var(--secondary);
      color: #222633;
      font-weight: 600;
      font-size: 16px;
      padding: 16px 24px;
      border-radius: 50px;
      text-decoration: none;
      border: none;
    }
  </style>
  <h2 class="comp-reviews__title">An unmatched customer experience</h2>
  
  <div class="comp-reviews__rating-summary">
    <div class="comp-reviews__rating-top">
      Excellent
      <div class="comp-reviews__stars">
        <svg class="comp-reviews__star-icon" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        <svg class="comp-reviews__star-icon" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        <svg class="comp-reviews__star-icon" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        <svg class="comp-reviews__star-icon" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        <svg class="comp-reviews__star-icon" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      </div>
    </div>
    <div class="comp-reviews__rating-text">
      <strong>4.74</strong> based on <strong>736</strong> reviews
    </div>
  </div>

  <div class="comp-reviews__carousel-container">
    <button class="comp-reviews__nav-btn" aria-label="Previous review">
      <svg class="comp-reviews__nav-icon" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
    </button>
    
    <div class="comp-reviews__card">
      <div class="comp-reviews__card-header">
        <span class="comp-reviews__author">Peter.</span>
        <div class="comp-reviews__card-stars">
          <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        </div>
      </div>
      <div class="comp-reviews__verified">
        <svg class="comp-reviews__verified-icon" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
        Verified Customer
      </div>
      <p class="comp-reviews__text">It is a very easy way to get a variety of quotes for your energy needs. Low pressure way to look at different configurations. Would high...</p>
      <div class="comp-reviews__date">9 months ago</div>
    </div>

    <button class="comp-reviews__nav-btn" aria-label="Next review">
      <svg class="comp-reviews__nav-icon" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
    </button>
  </div>

  <div class="comp-reviews__logo">
    <!-- Placeholder for REVIEWS.io logo -->
    <svg height="24" viewBox="0 0 150 30" fill="#ffffff">
      <text x="0" y="20" font-family="sans-serif" font-size="18" font-weight="bold">★ REVIEWS.io</text>
    </svg>
  </div>

  <a href="#" class="comp-reviews__btn">Get started</a>
</div>
```

```html
<div class="comp-guides">
  <style>
    .comp-guides {
      --bg: #ffffff;
      --text-dark: #222633;
      --primary: #2e46b9;
      --border: #eaecf4;
      --text-muted: #646776;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      background-color: var(--bg);
      padding: 48px 20px;
    }
    .comp-guides__title {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 32px 0;
      line-height: 1.3;
      text-align: center;
    }
    .comp-guides__list {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin-bottom: 32px;
    }
    .comp-guides__card {
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    }
    .comp-guides__card-category {
      font-size: 12px;
      font-weight: 700;
      color: var(--text-dark);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .comp-guides__card-title {
      font-size: 18px;
      font-weight: 600;
      color: var(--primary);
      margin: 0;
      line-height: 1.4;
    }
    .comp-guides__card-meta {
      font-size: 14px;
      color: var(--text-muted);
      line-height: 1.5;
    }
    .comp-guides__card-img-wrapper {
      margin-top: 8px;
      border-radius: 8px;
      overflow: hidden;
      aspect-ratio: 16/9;
    }
    .comp-guides__card-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-guides__explore-link {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: var(--primary);
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
    }
    .comp-guides__explore-link svg {
      width: 20px;
      height: 20px;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      fill: none;
    }
  </style>
  <h2 class="comp-guides__title">Home electrification guides from our expert researchers</h2>
  
  <div class="comp-guides__list">
    <!-- Card 1 -->
    <div class="comp-guides__card">
      <div class="comp-guides__card-category">NEWS</div>
      <h3 class="comp-guides__card-title">Americans are rushing to install solar and batteries—here's why you should, too</h3>
      <div class="comp-guides__card-meta">
        Written by: Casey McDevitt | Apr 13, 2026<br>
        3 min read
      </div>
    </div>

    <!-- Card 2 -->
    <div class="comp-guides__card">
      <div class="comp-guides__card-category">BACKUP POWER</div>
      <h3 class="comp-guides__card-title">Best solar batteries for your home in 2026</h3>
      <div class="comp-guides__card-meta">
        Written by: Emily Walker, Casey McDevitt | Apr 29, 2026<br>
        8 min read
      </div>
      <div class="comp-guides__card-img-wrapper">
        <img src="/images/guide-battery.jpg" alt="Solar batteries installed on exterior wall" class="comp-guides__card-img">
      </div>
    </div>

    <!-- Card 3 -->
    <div class="comp-guides__card">
      <div class="comp-guides__card-category">NEWS</div>
      <h3 class="comp-guides__card-title">Gas prices jumped 30%. EV drivers barely noticed.</h3>
      <div class="comp-guides__card-meta">
        Written by: Casey McDevitt | Apr 21, 2026<br>
        3 min read
      </div>
    </div>

    <!-- Card 4 -->
    <div class="comp-guides__card">
      <div class="comp-guides__card-category">HOME SOLAR</div>
      <h3 class="comp-guides__card-title">Solar panel cost in 2026: It may be lower than you think</h3>
      <div class="comp-guides__card-meta">
        Written by: Emily Walker | Apr 21, 2026<br>
        7 min read
      </div>
    </div>

    <!-- Card 5 -->
    <div class="comp-guides__card">
      <div class="comp-guides__card-category">HEAT PUMPS</div>
      <h3 class="comp-guides__card-title">How to maintain your heat pump</h3>
      <div class="comp-guides__card-meta">
        Written by: Casey McDevitt, Alicia Maggard | Mar 20, 2026<br>
        5 min read
      </div>
    </div>
  </div>

  <a href="#" class="comp-guides__explore-link">
    Explore clean energy news
    <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
  </a>
</div>
```

```html
<div class="comp-local-offers">
  <style>
    .comp-local-offers {
      --bg: #1b1763;
      --text-light: #ffffff;
      --secondary: #ff9d51;
      --input-bg: #ffffff;
      --text-dark: #222633;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      background-color: var(--bg);
      padding: 48px 20px;
      border-radius: 16px;
      margin: 0 20px; /* To match the inset look in the screenshot */
      color: var(--text-light);
      text-align: center;
    }
    .comp-local-offers__title {
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 24px 0;
      line-height: 1.3;
    }
    .comp-local-offers__form {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin-bottom: 16px;
    }
    .comp-local-offers__input-group {
      position: relative;
      display: flex;
      align-items: center;
    }
    .comp-local-offers__input-icon {
      position: absolute;
      left: 16px;
      width: 20px;
      height: 20px;
      fill: none;
      stroke: var(--text-dark);
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .comp-local-offers__input {
      width: 100%;
      padding: 16px 16px 16px 48px;
      border-radius: 8px;
      border: none;
      font-size: 16px;
      color: var(--text-dark);
      background-color: var(--input-bg);
      font-family: inherit;
    }
    .comp-local-offers__btn {
      width: 100%;
      background-color: var(--secondary);
      color: var(--text-dark);
      font-weight: 600;
      font-size: 16px;
      padding: 16px 24px;
      border-radius: 50px;
      border: none;
      cursor: pointer;
    }
    .comp-local-offers__privacy {
      display: flex;
      align-items: flex-start;
      justify-content: center;
      gap: 8px;
      font-size: 14px;
      color: #eaecf4;
      text-align: left;
    }
    .comp-local-offers__privacy-icon {
      width: 16px;
      height: 16px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      flex-shrink: 0;
      margin-top: 2px;
    }
  </style>
  <h2 class="comp-local-offers__title">Start saving with clean home energy</h2>
  
  <form class="comp-local-offers__form">
    <div class="comp-local-offers__input-group">
      <svg class="comp-local-offers__input-icon" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
      <input type="text" class="comp-local-offers__input" placeholder="02108" aria-label="Zip code">
    </div>
    <button type="button" class="comp-local-offers__btn">Shop local offers</button>
  </form>
  
  <div class="comp-local-offers__privacy">
    <svg class="comp-local-offers__privacy-icon" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
    <span>Your information is safe with us.<br>Privacy policy</span>
  </div>
</div>
```

```html
<div class="comp-featured-stats">
  <style>
    .comp-featured-stats {
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      margin-top: 48px;
    }
    /* Top Section: Light Blue */
    .comp-featured-stats__top {
      background-color: #ddedff;
      padding: 48px 20px;
      text-align: center;
    }
    .comp-featured-stats__title-dark {
      font-size: 24px;
      font-weight: 600;
      color: #1b1763;
      margin: 0 0 32px 0;
    }
    .comp-featured-stats__logos {
      display: flex;
      gap: 16px;
      justify-content: center;
    }
    .comp-featured-stats__logo-box {
      background-color: #ffffff;
      border-radius: 8px;
      width: 140px;
      height: 60px;
    }

    /* Middle Section: Medium Blue/Gray */
    .comp-featured-stats__mid {
      background-color: #878999; /* Approximating the mid-tone */
      padding: 48px 20px;
      text-align: center;
      color: #ffffff;
    }
    .comp-featured-stats__mid-title {
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 24px 0;
      line-height: 1.3;
    }
    .comp-featured-stats__mid-title span {
      color: #a7c9ff; /* Light blue highlight */
    }
    .comp-featured-stats__btn {
      display: inline-block;
      width: 100%;
      background-color: #ff9d51;
      color: #222633;
      font-weight: 600;
      font-size: 16px;
      padding: 16px 24px;
      border-radius: 50px;
      text-decoration: none;
      border: none;
    }

    /* Bottom Section: Dark Blue */
    .comp-featured-stats__bottom {
      background-color: #1b1763;
      padding: 48px 20px;
    }
    .comp-featured-stats__bottom-title {
      font-size: 24px;
      font-weight: 600;
      color: #ffffff;
      margin: 0 0 32px 0;
      text-align: center;
    }
    .comp-featured-stats__card {
      background-color: #ffffff;
      border-radius: 12px;
      padding: 32px 24px;
    }
    .comp-featured-stats__list {
      display: flex;
      flex-direction: column;
      gap: 24px;
      margin-bottom: 32px;
    }
    .comp-featured-stats__item {
      padding-left: 16px;
      border-left: 2px solid #00a759; /* Green accent */
    }
    .comp-featured-stats__stat-val {
      font-size: 20px;
      font-weight: 600;
      color: #222633;
      margin: 0 0 4px 0;
    }
    .comp-featured-stats__stat-desc {
      font-size: 14px;
      color: #646776;
      margin: 0;
    }
    .comp-featured-stats__disclaimer {
      font-size: 12px;
      color: #646776;
      margin-bottom: 24px;
      line-height: 1.4;
    }
    .comp-featured-stats__link {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #2e46b9;
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
    }
    .comp-featured-stats__link svg {
      width: 20px;
      height: 20px;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      fill: none;
    }
  </style>

  <div class="comp-featured-stats__top">
    <h2 class="comp-featured-stats__title-dark">As featured in</h2>
    <div class="comp-featured-stats__logos">
      <div class="comp-featured-stats__logo-box"></div>
      <div class="comp-featured-stats__logo-box"></div>
    </div>
  </div>

  <div class="comp-featured-stats__mid">
    <h2 class="comp-featured-stats__mid-title">Over <span>60,000</span> homeowners have electrified their homes with [Company Name]</h2>
    <a href="#" class="comp-featured-stats__btn">Get started</a>
  </div>

  <div class="comp-featured-stats__bottom">
    <h2 class="comp-featured-stats__bottom-title">Building our clean energy future</h2>
    <div class="comp-featured-stats__card">
      <div class="comp-featured-stats__list">
        <div class="comp-featured-stats__item">
          <h3 class="comp-featured-stats__stat-val">763 GWh</h3>
          <p class="

---

## Page: Mobile-Light.Png

### [Header Navigation]
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** mobile-responsive, sticky-bar, hamburger-menu
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --bg-color: #ffffff;
      --icon-color: #222633;
      --border-color: #eaecf4;
      background-color: var(--bg-color);
      border-bottom: 1px solid var(--border-color);
      padding: 16px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: system-ui, -apple-system, sans-serif;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .comp-header-nav .menu-btn {
      background: none;
      border: none;
      padding: 8px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .comp-header-nav .menu-btn span {
      display: block;
      width: 24px;
      height: 2px;
      background-color: var(--icon-color);
      border-radius: 2px;
    }
    .comp-header-nav .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      color: #222633;
      font-weight: 700;
      font-size: 20px;
      letter-spacing: -0.5px;
    }
    .comp-header-nav .logo svg {
      width: 24px;
      height: 24px;
    }
    .comp-header-nav .spacer {
      width: 40px; /* To balance the flex layout with the hamburger */
    }
  </style>
  
  <button class="menu-btn" aria-label="Open menu">
    <span></span>
    <span></span>
    <span></span>
  </button>
  
  <a href="#" class="logo">
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L2 12H9V22L19 12H12V2Z" fill="#ff9d51"/>
      <path d="M12 2L2 12H9V22L19 12H12V2Z" fill="url(#paint0_linear)"/>
      <defs>
        <linearGradient id="paint0_linear" x1="2" y1="12" x2="19" y2="12" gradientUnits="userSpaceOnUse">
          <stop stop-color="#ff9133"/>
          <stop offset="1" stop-color="#ffbf21"/>
        </linearGradient>
      </defs>
    </svg>
    [Company Name]
  </a>
  
  <div class="spacer"></div>
</div>
```

### [Hero Section]
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen
- **Tags:** mobile-responsive, form, trust-badges, image-callouts
- **Reusability:** medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --primary: #2e46b9;
      --text-main: #222633;
      --text-light: #646776;
      --bg-color: #ffffff;
      --border-color: #646776;
      --accent-orange: #ff9d51;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding-bottom: 40px;
    }
    .comp-hero-section .hero-image-container {
      position: relative;
      width: 100%;
      height: 280px;
      background-color: #e0e0e0;
      overflow: hidden;
    }
    .comp-hero-section .hero-image-container img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-hero-section .callout {
      position: absolute;
      background: linear-gradient(90deg, rgb(255, 145, 51), rgb(255, 191, 33));
      color: #000;
      padding: 6px 10px;
      border-radius: 4px;
      font-size: 10px;
      font-weight: 600;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
      display: flex;
      flex-direction: column;
      line-height: 1.2;
    }
    .comp-hero-section .callout::after {
      content: '';
      position: absolute;
      bottom: -6px;
      left: 20px;
      border-width: 6px 6px 0;
      border-style: solid;
      border-color: rgb(255, 160, 40) transparent transparent transparent;
    }
    .comp-hero-section .callout span {
      font-size: 8px;
      font-weight: 400;
    }
    .comp-hero-section .callout-1 { top: 20px; left: 20px; }
    .comp-hero-section .callout-2 { top: 40px; right: 20px; }
    .comp-hero-section .callout-3 { bottom: 40px; left: 40px; }
    
    .comp-hero-section .content {
      padding: 24px 20px;
    }
    .comp-hero-section h1 {
      font-size: 38px;
      font-weight: 500;
      line-height: 1.1;
      color: var(--text-main);
      margin: 0 0 16px 0;
    }
    .comp-hero-section h1 span {
      color: var(--primary);
      display: block;
    }
    .comp-hero-section p {
      font-size: 16px;
      line-height: 1.5;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }
    .comp-hero-section .form-group {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 20px;
    }
    .comp-hero-section input {
      width: 100%;
      padding: 16px;
      font-size: 16px;
      border: 1px solid var(--border-color);
      border-radius: 8px;
      box-sizing: border-box;
    }
    .comp-hero-section button {
      width: 100%;
      padding: 16px;
      font-size: 16px;
      font-weight: 600;
      color: #ffffff;
      background-color: var(--primary);
      border: none;
      border-radius: 8px;
      cursor: pointer;
      text-align: center;
    }
    .comp-hero-section .trust-marks {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    .comp-hero-section .trust-mark {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: var(--text-main);
    }
    .comp-hero-section .trust-mark svg {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
    }
  </style>
  
  <div class="hero-image-container">
    <img src="https://placehold.co/800x600/e0e0e0/a0a0a0?text=House+Exterior" alt="House exterior with solar panels">
    <div class="callout callout-1">
      SOLAR
      <span>$2,419<br>est. savings per year</span>
    </div>
    <div class="callout callout-2">
      HOME BATTERY
      <span>52 hours<br>est. outages avoided yearly</span>
    </div>
    <div class="callout callout-3">
      EV CHARGER
      <span>$1,189<br>est. savings per year</span>
    </div>
  </div>
  
  <div class="content">
    <h1>Power your home.<br><span>Save more doing it.</span></h1>
    <p>Solar, EV charging, batteries, electricity plans, and heat pumps all in one place. Compare quotes, get expert installation, and start saving.</p>
    
    <div class="form-group">
      <input type="text" placeholder="Enter ZIP or address" aria-label="Enter ZIP or address">
      <button type="button">Get your free estimate</button>
    </div>
    
    <div class="trust-marks">
      <div class="trust-mark">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 6L9 17L4 12" stroke="#ff9d51" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        No commitment
      </div>
      <div class="trust-mark">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 6L9 17L4 12" stroke="#ff9d51" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        No spam
      </div>
      <div class="trust-mark">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 6L9 17L4 12" stroke="#ff9d51" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        Takes 2 minutes
      </div>
    </div>
  </div>
</div>
```

### [Stats Grid]
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** mobile-responsive, statistics, grid
- **Reusability:** high

```html
<div class="comp-stats-grid">
  <style>
    .comp-stats-grid {
      --bg-color: #ddedff;
      --primary: #2e46b9;
      --text-main: #222633;
      --text-dark: #1b1763;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 40px 20px;
      margin: 0 20px;
      border-radius: 12px;
    }
    .comp-stats-grid .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 32px;
      text-align: center;
    }
    .comp-stats-grid .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    .comp-stats-grid .stat-value {
      font-size: 48px;
      font-weight: 400;
      color: var(--text-dark);
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
    }
    .comp-stats-grid .stat-value svg {
      width: 32px;
      height: 32px;
      fill: var(--text-dark);
    }
    .comp-stats-grid .stat-label {
      font-size: 14px;
      line-height: 1.4;
      color: var(--text-main);
      max-width: 200px;
    }
    @media (min-width: 480px) {
      .comp-stats-grid .grid {
        grid-template-columns: 1fr 1fr;
      }
    }
  </style>
  
  <div class="grid">
    <div class="stat-item">
      <div class="stat-value">957K+</div>
      <div class="stat-label">Homeowners helped across all 50 states and D.C.</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">$10,000</div>
      <div class="stat-label">Avg. solar savings by comparing [Company Name] quotes</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">
        4.8
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
      </div>
      <div class="stat-label">Customer rating from 1,700+ reviews</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">#1</div>
      <div class="stat-label">Home energy marketplace in the U.S.</div>
    </div>
  </div>
</div>
```

### [Service Carousel]
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** mobile-responsive, carousel, cards
- **Reusability:** medium

```html
<div class="comp-service-carousel">
  <style>
    .comp-service-carousel {
      --text-main: #222633;
      --primary: #2e46b9;
      --bg-light: #eaecf4;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 40px 0;
      overflow: hidden;
    }
    .comp-service-carousel h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-main);
      text-align: center;
      margin: 0 0 24px 0;
      padding: 0 20px;
    }
    .comp-service-carousel .carousel-container {
      display: flex;
      gap: 16px;
      padding: 0 20px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scrollbar-width: none; /* Firefox */
    }
    .comp-service-carousel .carousel-container::-webkit-scrollbar {
      display: none; /* Chrome/Safari */
    }
    .comp-service-carousel .card {
      flex: 0 0 85%;
      scroll-snap-align: center;
      position: relative;
      border-radius: 16px;
      overflow: hidden;
      height: 400px;
      background-color: #333;
    }
    .comp-service-carousel .card img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .comp-service-carousel .card-overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 40px 24px 24px;
      background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.6) 50%, transparent 100%);
      color: #ffffff;
    }
    .comp-service-carousel .card h3 {
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 12px 0;
      line-height: 1.2;
    }
    .comp-service-carousel .card p {
      font-size: 14px;
      line-height: 1.5;
      margin: 0 0 20px 0;
      opacity: 0.9;
    }
    .comp-service-carousel .card button {
      background-color: var(--primary);
      color: #ffffff;
      border: none;
      padding: 12px 24px;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .comp-service-carousel .controls {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 16px;
      margin-top: 24px;
    }
    .comp-service-carousel .arrow-btn {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background-color: var(--bg-light);
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--primary);
    }
    .comp-service-carousel .dots {
      display: flex;
      gap: 6px;
    }
    .comp-service-carousel .dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background-color: #c8dfff;
    }
    .comp-service-carousel .dot.active {
      background-color: var(--primary);
    }
  </style>
  
  <h2>Power your home, your way</h2>
  
  <div class="carousel-container">
    <!-- Partial previous card -->
    <div class="card" style="flex: 0 0 10%; opacity: 0.5;">
      <img src="https://placehold.co/400x600/555/333" alt="Previous">
    </div>
    
    <!-- Active card -->
    <div class="card">
      <img src="https://placehold.co/600x800/a0a0a0/ffffff?text=Modern+Home" alt="Modern home exterior">
      <div class="card-overlay">
        <h3>Lower your electric bills for decades.</h3>
        <p>Compare solar quotes and see long-term savings for your home.</p>
        <button>Get started <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg></button>
      </div>
    </div>
    
    <!-- Partial next card -->
    <div class="card" style="flex: 0 0 10%; opacity: 0.5;">
      <img src="https://placehold.co/400x600/555/333" alt="Next">
    </div>
  </div>
  
  <div class="controls">
    <button class="arrow-btn" aria-label="Previous">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
    </button>
    <div class="dots">
      <div class="dot active"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
    </div>
    <button class="arrow-btn" aria-label="Next">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </button>
  </div>
</div>
```

### [Feature Block - Solar]
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** mobile-responsive, video-thumbnail, text-block
- **Reusability:** high

```html
<div class="comp-feature-solar">
  <style>
    .comp-feature-solar {
      --text-main: #222633;
      --primary: #2e46b9;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 40px 20px;
      background-color: #ffffff;
    }
    .comp-feature-solar h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 16px 0;
      line-height: 1.2;
    }
    .comp-feature-solar p {
      font-size: 16px;
      line-height: 1.5;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }
    .comp-feature-solar .video-thumb {
      position: relative;
      width: 100%;
      border-radius: 12px;
      overflow: hidden;
      margin-bottom: 24px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    .comp-feature-solar .video-thumb img {
      width: 100%;
      display: block;
    }
    .comp-feature-solar .play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background-color: rgba(34, 38, 51, 0.8);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .comp-feature-solar .play-btn svg {
      width: 24px;
      height: 24px;
      fill: #ffffff;
      margin-left: 4px;
    }
    .comp-feature-solar button.cta {
      width: 100%;
      background-color: var(--primary);
      color: #ffffff;
      border: none;
      padding: 16px;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
    }
  </style>
  
  <h2>Simplify your solar shopping experience</h2>
  <p>[Company Name] is the nation's most trusted solar marketplace—connecting homeowners with pre-screened, certified installers. Compare quotes, explore financing options, and choose the right solar installer in your area.</p>
  
  <div class="video-thumb">
    <img src="https://placehold.co/800x450/e0e0e0/a0a0a0?text=Solar+Dashboard+Video" alt="Video thumbnail showing solar dashboard">
    <div class="play-btn">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </div>
  </div>
  
  <button class="cta">Learn more about solar</button>
</div>
```

### [Feature Block - EV (Dark)]
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** mobile-responsive, dark-theme, video-thumbnail
- **Reusability:** high

```html
<div class="comp-feature-ev">
  <style>
    .comp-feature-ev {
      --bg-dark: #1b1763;
      --text-light: #ffffff;
      --secondary: #ff9d51;
      --text-dark: #222633;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 40px 20px;
      background-color: var(--bg-dark);
      color: var(--text-light);
    }
    .comp-feature-ev h2 {
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 16px 0;
      line-height: 1.2;
    }
    .comp-feature-ev p {
      font-size: 16px;
      line-height: 1.5;
      margin: 0 0 24px 0;
      opacity: 0.9;
    }
    .comp-feature-ev .video-thumb {
      position: relative;
      width: 100%;
      border-radius: 12px;
      overflow: hidden;
      margin-bottom: 24px;
    }
    .comp-feature-ev .video-thumb img {
      width: 100%;
      display: block;
    }
    .comp-feature-ev .play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background-color: rgba(34, 38, 51, 0.8);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .comp-feature-ev .play-btn svg {
      width: 24px;
      height: 24px;
      fill: #ffffff;
      margin-left: 4px;
    }
    .comp-feature-ev button.cta {
      width: 100%;
      background-color: var(--secondary);
      color: var(--text-dark);
      border: none;
      padding: 16px;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
    }
  </style>
  
  <h2>Charge your EV—faster, safer, smarter—at home</h2>
  <p>[Company Name] partners with [Partner Name]—North America's #1 EV Installer and the trusted EV charger installer for leading automakers like BMW, Ford, Audi, and more. Licensed, insured, and vetted electricians deliver expert service you can trust. Discover why [Company Name] and over 770,000 homeowners trust [Partner Name].</p>
  
  <div class="video-thumb">
    <img src="https://placehold.co/800x450/555/333?text=EV+Charging+Video" alt="Video thumbnail showing EV charging">
    <div class="play-btn">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </div>
  </div>
  
  <button class="cta">Learn more about EV charging</button>
</div>
```

### [Feature Block - Heat Pumps]
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** mobile-responsive, video-thumbnail
- **Reusability:** high

```html
<div class="comp-feature-heatpumps">
  <style>
    .comp-feature-heatpumps {
      --text-main: #222633;
      --primary: #2e46b9;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 40px 20px;
      background-color: #ffffff;
    }
    .comp-feature-heatpumps h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 16px 0;
      line-height: 1.2;
    }
    .comp-feature-heatpumps p {
      font-size: 16px;
      line-height: 1.5;
      color: var(--text-main);
      margin: 0 0 24px 0;
    }
    .comp-feature-heatpumps .video-thumb {
      position: relative;
      width: 100%;
      border-radius: 12px;
      overflow: hidden;
      margin-bottom: 24px;
    }
    .comp-feature-heatpumps .video-thumb img {
      width: 100%;
      display: block;
    }
    .comp-feature-heatpumps .play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background-color: rgba(34, 38, 51, 0.8);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .comp-feature-heatpumps .play-btn svg {
      width: 24px;
      height: 24px;
      fill: #ffffff;
      margin-left: 4px;
    }
    .comp-feature-heatpumps button.cta {
      width: 100%;
      background-color: var(--primary);
      color: #ffffff;
      border: none;
      padding: 16px;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
    }
  </style>
  
  <h2>Switch to energy-efficient heat pumps</h2>
  <p>Heat and cool your home with high-efficiency heat pumps to slash your energy bills and stay comfortable all year. [Company Name] connects homeowners with pre-screened, certified heat pump installers so you can easily compare your options and confidently make the switch.</p>
  
  <div class="video-thumb">
    <img src="https://placehold.co/800x450/e0e0e0/a0a0a0?text=Heat+Pump+Video" alt="Video thumbnail showing person relaxing with heat pump">
    <div class="play-btn">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </div>
  </div>
  
  <button class="cta">Learn more about heat pumps</button>
</div>
```

### [Testimonials Section]
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** mobile-responsive, dark-theme, reviews
- **Reusability:** medium

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-dark: #1b1763;
      --text-light: #ffffff;
      --text-dark: #222633;
      --secondary: #ff9d51;
      --star-color: #ff9d51;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 40px 20px;
      background-color: var(--bg-dark);
      color: var(--text-light);
      text-align: center;
    }
    .comp-testimonials h2 {
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 24px 0;
      line-height: 1.2;
    }
    .comp-testimonials .overall-rating {
      margin-bottom: 32px;
    }
    .comp-testimonials .overall-rating .stars {
      color: var(--star-color);
      font-size: 20px;
      margin: 0 8px;
    }
    .comp-testimonials .overall-rating p {
      font-size: 14px;
      margin: 8px 0 0 0;
      opacity: 0.9;
    }
    .comp-testimonials .review-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 24px;
    }
    .comp-testimonials .arrow-btn {
      background: none;
      border: none;
      color: #ffffff;
      cursor: pointer;
      padding: 8px;
      display: flex;
    }
    .comp-testimonials .review-card {
      background-color: #ffffff;
      color: var(--text-dark);
      padding: 24px;
      border-radius: 12px;
      text-align: left;
      flex: 1;
    }
    .comp-testimonials .review-header {
      margin-bottom: 12px;
    }
    .comp-testimonials .reviewer-name {
      font-weight: 600;
      font-size: 16px;
      margin-right: 8px;
    }
    .comp-testimonials .review-stars {
      color: var(--star-color);
      font-size: 14px;
    }
    .comp-testimonials .verified {
      font-size: 12px;
      color: #646776;
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 4px;
    }
    .comp-testimonials .review-text {
      font-size: 14px;
      line-height: 1.5;
      margin: 0 0 16px 0;
    }
    .comp-testimonials .review-date {
      font-size: 12px;
      color: #646776;
      text-align: right;
    }
    .comp-testimonials .reviews-logo {
      margin-bottom: 32px;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 4px;
      font-size: 14px;
      font-weight: 600;
    }
    .comp-testimonials button.cta {
      width: 100%;
      background-color: var(--secondary);
      color: var(--text-dark);
      border: none;
      padding: 16px;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
    }
  </style>
  
  <h2>An unmatched customer experience</h2>
  
  <div class="overall-rating">
    <div>
      <span style="font-size: 18px; font-weight: 600;">Excellent</span>
      <span class="stars">★★★★★</span>
    </div>
    <p><strong>4.74</strong> based on <strong>736</strong> reviews</p>
  </div>
  
  <div class="review-container">
    <button class="arrow-btn" aria-label="Previous review">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
    </button>
    
    <div class="review-card">
      <div class="review-header">
        <span class="reviewer-name">Peter.</span>
        <span class="review-stars">★★★★★</span>
        <div class="verified">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>
          Verified Customer
        </div>
      </div>
      <p class="review-text">It is a very easy way to get a variety of quotes for your energy needs. Low pressure way to look at different configurations. Would high...</p>
      <div class="review-date">9 months ago</div>
    </div>
    
    <button class="arrow-btn" aria-label="Next review">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>
    </button>
  </div>
  
  <div class="reviews-logo">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
    REVIEWS.io
  </div>
  
  <button class="cta">Get started</button>
</div>
```

### [Blog/Guides List]
- **Category:** Service Grid
- **Position:** below fold
- **Conversion Function:** education
- **Tags:** mobile-responsive, list, articles
- **Reusability:** medium

```html
<div class="comp-guides-list">
  <style>
    .comp-guides-list {
      --text-main: #222633;
      --text-light: #646776;
      --primary: #2e46b9;
      --border-color: #eaecf4;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 40px 20px;
      background-color: #ffffff;
    }
    .comp-guides-list h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 24px 0;
      line-height: 1.2;
    }
    .comp-guides-list .card {
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 16px;
    }
    .comp-guides-list .category {
      font-size: 12px;
      font-weight: 700;
      color: var(--text-main);
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-bottom: 8px;
    }
    .comp-guides-list .title {
      font-size: 18px;
      font-weight: 600;
      color: var(--primary);
      margin: 0 0 12px 0;
      line-height: 1.3;
    }
    .comp-guides-list .meta {
      font-size: 14px;
      color: var(--text-light);
      margin-bottom: 16px;
      line-height: 1.5;
    }
    .comp-guides-list .meta span {
      color: var(--primary);
    }
    .comp-guides-list .card img {
      width: 100%;
      height: 160px;
      object-fit: cover;
      border-radius: 8px;
    }
    .comp-guides-list .explore-link {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: var(--primary);
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
      margin-top: 24px;
    }
  </style>
  
  <h2>Home electrification guides from our expert researchers</h2>
  
  <div class="card">
    <div class="category">NEWS</div>
    <h3 class="title">Americans are rushing to install solar and batteries—here's why you should, too</h3>
    <div class="meta">Written by: <span>Casey McDevitt</span> | Apr 13, 2026<br>3 min read</div>
    <img src="https://placehold.co/600x300/e0e0e0/a0a0a0?text=Solar+Panels+on+Roof" alt="Solar panels on a modern house roof">
  </div>
  
  <div class="card">
    <div class="category">BACKUP POWER</div>
    <h3 class="title">Best solar batteries for your home in 2026</h3>
    <div class="meta">Written by: <span>Emily Walker, Casey McDevitt</span> | Apr 29, 2026<br>8 min read</div>
  </div>
  
  <div class="card">
    <div class="category">NEWS</div>
    <h3 class="title">Gas prices jumped 30%. EV drivers barely noticed.</h3>
    <div class="meta">Written by: <span>Casey McDevitt</span> | Apr 21, 2026<br>3 min read</div>
  </div>
  
  <div class="card">
    <div class="category">HOME SOLAR</div>
    <h3 class="title">Solar panel cost in 2026: It may be lower than you think</h3>
    <div class="meta">Written by: <span>Emily Walker</span> | Apr 21, 2026<br>7 min read</div>
  </div>
  
  <div class="card">
    <div class="category">HEAT PUMPS</div>
    <h3 class="title">How to maintain your heat pump</h3>
    <div class="meta">Written by: <span>Casey McDevitt, Alicia Maggard</span> | Mar 20, 2026<br>5 min read</div>
  </div>
  
  <a href="#" class="explore-link">
    Explore clean energy news
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
  </a>
</div>
```

### [Bottom CTA Block]
- **Category:** Contact Form
- **Position:** below fold
- **Conversion Function:** lead-gen
- **Tags:** mobile-responsive, dark-theme, form
- **Reusability:** high

```html
<div class="comp-bottom-cta">
  <style>
    .comp-bottom-cta {
      --bg-dark: #1b1763;
      --text-light: #ffffff;
      --secondary: #ff9d51;
      --text-dark: #222633;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 40px 20px;
      background-color: var(--bg-dark);
      color: var(--text-light);
      text-align: center;
      margin: 20px;
      border-radius: 12px;
    }
    .comp-bottom-cta h2 {
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 24px 0;
      line-height: 1.3;
    }
    .comp-bottom-cta .input-wrapper {
      position: relative;
      margin-bottom: 16px;
    }
    .comp-bottom-cta .input-wrapper svg {
      position: absolute;
      left: 16px;
      top: 50%;
      transform: translateY(-50%);
      color: #646776;
    }
    .comp-bottom-cta input {
      width: 100%;
      padding: 16px 16px 16px 48px;
      font-size: 16px;
      border: none;
      border-radius: 8px;
      box-sizing: border-box;
    }
    .comp-bottom-cta button {
      width: 100%;
      background-color: var(--secondary);
      color: var(--text-dark);
      border: none;
      padding: 16px;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      margin-bottom: 16px;
    }
    .comp-bottom-cta .privacy {
      font-size: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      opacity: 0.9;
    }
  </style>
  
  <h2>Start saving with<br>clean home energy</h2>
  
  <div class="input-wrapper">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
    <input type="text" placeholder="ZIP code" aria-label="ZIP code">
  </div>
  
  <button>Shop local offers</button>
  
  <div class="privacy">
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
    Your information is safe with us. Privacy policy
  </div>
</div>
```

### [Featured In]
- **Category:** Trust Badge Bar
- **Position:** below fold
- **Conversion Function:** trust-building
- **Tags:** mobile-responsive, logos
- **Reusability:** medium

```html
<div class="comp-featured-in">
  <style>
    .comp-featured-in {
      --bg-light: #ddedff;
      --text-dark: #1b1763;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 60px 20px;
      background-color: var(--bg-light);
      text-align: center;
    }
    .comp-featured-in h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 32px 0;
    }
    .comp-featured-in .logo-grid {
      display: flex;
      justify-content: center;
      gap: 20px;
    }
    .comp-featured-in .logo-box {
      width: 140px;
      height: 80px;
      background-color: #ffffff;
      border-radius: 8px;
    }
  </style>
  
  <h2>As featured in</h2>
  <div class="logo-grid">
    <div class="logo-box"></div>
    <div class="logo-box"></div>
  </div>
</div>
```

### [Impact Stats Block]
- **Category:** Service Grid
- **Position:** below fold
- **Conversion Function:** trust-building
- **Tags:** mobile-responsive, statistics, split-background
- **Reusability:** low

```html
<div class="comp-impact-block">
  <style>
    .comp-impact-block {
      --bg-top: #878999;
      --bg-bottom: #1b1763;
      --text-light: #ffffff;
      --text-dark: #222633;
      --secondary: #ff9d51;
      --primary: #2e46b9;
      --accent-green: #00a759;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .comp-impact-block .top-section {
      background-color: var(--bg-top);
      padding: 60px 20px;
      text-align: center;
      color: var(--text-light);
    }
    .comp-impact-block .top-section h2 {
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 24px 0;
      line-height: 1.3;
    }
    .comp-impact-block .top-section h2 span {
      color: #c8dfff; /* Lighter blue/gray for emphasis */


---

## Page: Pricing

```html
<div class="comp-article-full">
  <style>
    .comp-article-full {
      --primary: #2e46b9;
      --secondary: #ff9d51;
      --text-dark: #222633;
      --text-light: #646776;
      --bg-dark: #1b1763;
      --bg-light: #ddedff;
      --border-color: #dfe1eb;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-sans);
      color: var(--text-dark);
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 20px;
      line-height: 1.6;
    }

    .comp-article-full * {
      box-sizing: border-box;
    }

    /* Header Styles */
    .article-header {
      margin-bottom: 40px;
    }
    .breadcrumbs {
      font-size: 14px;
      color: var(--primary);
      margin-bottom: 16px;
    }
    .breadcrumbs a {
      color: var(--primary);
      text-decoration: none;
    }
    .breadcrumbs span {
      color: var(--text-light);
      margin: 0 8px;
    }
    .article-title {
      font-size: 48px;
      font-weight: 500;
      line-height: 1.1;
      margin: 0 0 16px 0;
      color: var(--text-dark);
    }
    .article-subtitle {
      font-size: 24px;
      font-weight: 400;
      color: var(--text-dark);
      margin: 0 0 32px 0;
      line-height: 1.4;
    }
    .article-meta-container {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 24px;
      margin-bottom: 32px;
    }
    .article-meta-left {
      font-size: 14px;
      color: var(--text-light);
    }
    .article-meta-left p {
      margin: 0 0 4px 0;
    }
    .article-meta-left a {
      color: var(--primary);
      text-decoration: none;
    }
    .article-meta-right {
      font-size: 14px;
      color: var(--text-light);
      text-align: right;
    }
    .social-share {
      display: flex;
      gap: 12px;
      margin-top: 16px;
    }
    .social-icon {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background-color: var(--text-light);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      transition: opacity 0.2s;
    }
    .social-icon:hover {
      opacity: 0.8;
    }
    .social-icon svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    /* Grid Layout */
    .article-grid {
      display: grid;
      grid-template-columns: 250px 1fr;
      gap: 60px;
    }

    /* Sidebar Styles */
    .article-sidebar {
      position: sticky;
      top: 24px;
      align-self: start;
    }
    .sidebar-trust {
      font-size: 16px;
      font-weight: 600;
      color: var(--text-dark);
      text-decoration: none;
      display: block;
      margin-bottom: 32px;
    }
    .toc-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 16px;
      font-weight: 600;
      padding: 16px 0;
      border-top: 1px solid var(--border-color);
      border-bottom: 1px solid var(--border-color);
      margin-bottom: 16px;
      cursor: pointer;
    }
    .toc-header svg {
      width: 16px;
      height: 16px;
      fill: var(--text-dark);
    }
    .toc-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .toc-list li {
      position: relative;
      padding-left: 16px;
      margin-bottom: 16px;
    }
    .toc-list li::before {
      content: '';
      position: absolute;
      left: 0;
      top: 8px;
      width: 6px;
      height: 6px;
      background-color: var(--primary);
      border-radius: 50%;
    }
    .toc-list a {
      color: var(--primary);
      text-decoration: none;
      font-size: 14px;
      line-height: 1.4;
      display: block;
    }
    .toc-list a:hover {
      text-decoration: underline;
    }

    /* Main Content Styles */
    .article-body img {
      width: 100%;
      height: auto;
      border-radius: 8px;
      margin-bottom: 16px;
      display: block;
    }
    .image-caption {
      font-size: 14px;
      color: var(--text-light);
      margin-bottom: 32px;
      font-style: italic;
    }
    .article-body p {
      font-size: 16px;
      margin: 0 0 24px 0;
      color: var(--text-dark);
    }
    .article-body a {
      color: var(--primary);
      text-decoration: none;
    }
    .article-body a:hover {
      text-decoration: underline;
    }
    .article-body h2 {
      font-size: 30px;
      font-weight: 600;
      margin: 48px 0 24px 0;
      line-height: 1.2;
    }

    /* Inline CTA */
    .inline-cta {
      background-color: var(--bg-dark);
      border-radius: 8px;
      padding: 32px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 40px 0;
      gap: 32px;
    }
    .inline-cta-content {
      flex: 1;
    }
    .inline-cta-title {
      color: white;
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 12px 0;
    }
    .inline-cta-text {
      color: white;
      font-size: 16px;
      margin: 0;
      opacity: 0.9;
    }
    .inline-cta-btn {
      background-color: var(--secondary);
      color: var(--text-dark);
      padding: 14px 28px;
      border-radius: 4px;
      font-weight: 600;
      text-decoration: none;
      white-space: nowrap;
      display: inline-block;
      text-align: center;
    }
    .inline-cta-btn:hover {
      opacity: 0.9;
    }

    /* Table Styles */
    .article-table-wrapper {
      overflow-x: auto;
      margin: 32px 0;
      border: 1px solid var(--border-color);
      border-radius: 8px;
    }
    .article-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 14px;
    }
    .article-table th {
      background-color: var(--bg-light);
      padding: 16px;
      font-weight: 600;
      color: var(--text-dark);
    }
    .article-table td {
      padding: 16px;
      border-bottom: 1px solid var(--border-color);
    }
    .article-table tr:last-child td {
      border-bottom: none;
    }
    .table-caption {
      font-size: 14px;
      color: var(--text-light);
      margin-top: 16px;
      font-style: italic;
    }

    /* Article Footer */
    .article-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 32px;
      border-top: 1px solid var(--border-color);
      margin-top: 48px;
    }
    .back-to-top {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--primary);
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
    }
    .back-to-top svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .footer-share {
      display: flex;
      align-items: center;
      gap: 16px;
      font-weight: 600;
      font-size: 16px;
    }

    /* Responsive */
    @media (max-width: 992px) {
      .article-grid {
        display: flex;
        flex-direction: column;
        gap: 40px;
      }
      .article-sidebar {
        position: static;
        order: -1; /* Moves sidebar above content on mobile */
      }
      .article-title {
        font-size: 38px;
      }
      .article-meta-container {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
      }
      .article-meta-right {
        text-align: left;
      }
      .social-share {
        margin-top: 0;
      }
      .inline-cta {
        flex-direction: column;
        text-align: center;
      }
      .inline-cta-btn {
        width: 100%;
      }
      .article-footer {
        flex-direction: column;
        gap: 24px;
        align-items: flex-start;
      }
    }
  </style>

  <header class="article-header">
    <div class="breadcrumbs">
      <a href="#">Home</a> <span>/</span> <a href="#">News</a>
    </div>
    <h1 class="article-title">Gas prices jumped 30%. EV drivers barely noticed.</h1>
    <p class="article-subtitle">Demand for EV chargers increased 37% in just 23 days as drivers looked to avoid skyrocketing gas prices.</p>
    
    <div class="article-meta-container">
      <div class="article-meta-left">
        <p>Written by: <a href="#">Casey McDevitt</a></p>
        <p>Edited by: <a href="#">Emily Walker</a></p>
      </div>
      <div class="article-meta-right">
        <p>Updated Apr 21, 2026 &nbsp;&nbsp; 3 min read</p>
        <div class="social-share">
          <a href="#" class="social-icon" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-1.85 0-2.59 1.02-3 1.66v-1.42h-2.76v8.32h2.76v-4.63c0-.25.05-.49.12-.67.19-.49.63-1 1.38-1 .97 0 1.36.74 1.36 1.82v4.48h2.76M7.06 18.5h-2.76v-8.32h2.76v8.32m-1.38-9.45a1.6 1.6 0 0 1-1.6-1.6 1.6 1.6 0 0 1 1.6-1.6 1.6 1.6 0 0 1 1.6 1.6 1.6 1.6 0 0 1-1.6 1.6z"/></svg>
          </a>
          <a href="#" class="social-icon" aria-label="Facebook">
            <svg viewBox="0 0 24 24"><path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z"/></svg>
          </a>
          <a href="#" class="social-icon" aria-label="Copy Link">
            <svg viewBox="0 0 24 24"><path d="M10.59 13.41c.41.39 1.04.39 1.45 0s.39-1.04 0-1.45l-1.58-1.58a2.05 2.05 0 0 1 0-2.89l3.17-3.17a2.05 2.05 0 0 1 2.89 0 2.05 2.05 0 0 1 0 2.89l-1.58 1.58c-.41.39-.41 1.04 0 1.45s1.04.39 1.45 0l1.58-1.58a4.1 4.1 0 0 0 0-5.79 4.1 4.1 0 0 0-5.79 0l-3.17 3.17a4.1 4.1 0 0 0 0 5.79l1.58 1.58zm3.82-2.82c-.41-.39-1.04-.39-1.45 0s-.39 1.04 0 1.45l1.58 1.58a2.05 2.05 0 0 1 0 2.89l-3.17 3.17a2.05 2.05 0 0 1-2.89 0 2.05 2.05 0 0 1 0-2.89l1.58-1.58c.41-.39.41-1.04 0-1.45s-1.04-.39-1.45 0l-1.58 1.58a4.1 4.1 0 0 0 0 5.79 4.1 4.1 0 0 0 5.79 0l3.17-3.17a4.1 4.1 0 0 0 0-5.79l-1.58-1.58z"/></svg>
          </a>
          <a href="#" class="social-icon" aria-label

---

## Page: Privacy

<!-- RECONSTRUCTION FAILED: HTTP 400: {
  "error": {
    "code": 400,
    "message": "Unable to process input image. Please retry or report in https://developers.generativeai.google/guide/troubleshooting",
    "status": "INVALID_ARGUMENT"
  }
}
 -->

---

## Page: Reviews

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen
- **Tags:** mobile-responsive, form-input, video-thumbnail
- **Reusability:** low

```html
<div class="comp-hero-stories">
  <style>
    .comp-hero-stories {
      --primary: #2e46b9;
      --text-main: #222633;
      --text-muted: #646776;
      --bg-color: #ffffff;
      --border-color: #dfe1eb;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 64px 20px;
      color: var(--text-main);
    }
    .comp-hero-stories__container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 48px;
    }
    .comp-hero-stories__content {
      flex: 1;
    }
    .comp-hero-stories__title {
      font-size: 48px;
      font-weight: 500;
      line-height: 1.1;
      margin-bottom: 24px;
      color: var(--text-main);
    }
    .comp-hero-stories__desc {
      font-size: 18px;
      line-height: 1.5;
      margin-bottom: 32px;
      color: var(--text-main);
    }
    .comp-hero-stories__form {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin-bottom: 16px;
    }
    .comp-hero-stories__input-group {
      position: relative;
      display: flex;
      align-items: center;
    }
    .comp-hero-stories__input-icon {
      position: absolute;
      left: 16px;
      width: 20px;
      height: 20px;
      fill: var(--text-muted);
    }
    .comp-hero-stories__input {
      width: 100%;
      padding: 16px 16px 16px 48px;
      border: 1px solid var(--border-color);
      border-radius: 8px;
      font-size: 16px;
      outline: none;
    }
    .comp-hero-stories__input:focus {
      border-color: var(--primary);
    }
    .comp-hero-stories__button {
      background-color: var(--primary);
      color: #ffffff;
      border: none;
      border-radius: 8px;
      padding: 16px 32px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      text-align: center;
      transition: background-color 0.2s;
    }
    .comp-hero-stories__button:hover {
      background-color: #1d3297;
    }
    .comp-hero-stories__security {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: var(--text-muted);
    }
    .comp-hero-stories__security svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }
    .comp-hero-stories__security a {
      color: var(--primary);
      text-decoration: none;
    }
    .comp-hero-stories__media {
      flex: 1;
      position: relative;
      border-radius: 16px;
      overflow: hidden;
    }
    .comp-hero-stories__image {
      width: 100%;
      height: auto;
      display: block;
      object-fit: cover;
      aspect-ratio: 16/9;
    }
    .comp-hero-stories__play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background-color: rgba(34, 38, 51, 0.8);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    .comp-hero-stories__play-btn:hover {
      background-color: rgba(34, 38, 51, 1);
    }
    .comp-hero-stories__play-btn svg {
      width: 24px;
      height: 24px;
      fill: #ffffff;
      margin-left: 4px;
    }
    .comp-hero-stories__media-text {
      position: absolute;
      bottom: 24px;
      left: 24px;
      color: #ffffff;
      font-size: 32px;
      font-weight: 700;
      line-height: 1.1;
      max-width: 200px;
    }

    @media (min-width: 768px) {
      .comp-hero-stories__container {
        flex-direction: row;
        align-items: center;
      }
      .comp-hero-stories__form {
        flex-direction: row;
      }
      .comp-hero-stories__input-group {
        flex: 1;
      }
      .comp-hero-stories__button {
        width: auto;
      }
    }
  </style>
  <div class="comp-hero-stories__container">
    <div class="comp-hero-stories__content">
      <h1 class="comp-hero-stories__title">Homeowner happiness stories</h1>
      <p class="comp-hero-stories__desc">[Company Name] has empowered over 60,000 homeowners to confidently electrify their homes. But don't just take our word for it—hear directly from those who've trusted [Company Name] to guide them along the way.</p>
      <div class="comp-hero-stories__form">
        <div class="comp-hero-stories__input-group">
          <svg class="comp-hero-stories__input-icon" viewBox="0 0 24 24">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
          <input type="text" class="comp-hero-stories__input" placeholder="02108" aria-label="Zip code">
        </div>
        <button class="comp-hero-stories__button">Start your journey</button>
      </div>
      <div class="comp-hero-stories__security">
        <svg viewBox="0 0 24 24">
          <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
        </svg>
        <span>Your information is safe with us. <a href="#">Privacy Policy</a></span>
      </div>
    </div>
    <div class="comp-hero-stories__media">
      <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800" alt="Happy homeowner" class="comp-hero-stories__image">
      <div class="comp-hero-stories__media-text">HOMEOWNER HAPPINESS STORIES</div>
      <div class="comp-hero-stories__play-btn" aria-label="Play video">
        <svg viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z"/>
        </svg>
      </div>
    </div>
  </div>
</div>
```

### Testimonial Quote Section
- **Category:** Social Proof
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** full-width, quote
- **Reusability:** high

```html
<div class="comp-testimonial-quote">
  <style>
    .comp-testimonial-quote {
      --bg-color: #ddedff;
      --text-main: #222633;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 80px 20px;
      text-align: center;
    }
    .comp-testimonial-quote__container {
      max-width: 900px;
      margin: 0 auto;
    }
    .comp-testimonial-quote__text {
      font-size: 30px;
      font-weight: 500;
      line-height: 1.4;
      color: var(--text-main);
      margin-bottom: 32px;
    }
    .comp-testimonial-quote__author {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-main);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 4px;
    }
    .comp-testimonial-quote__location {
      font-size: 16px;
      color: var(--text-main);
    }
    @media (min-width: 768px) {
      .comp-testimonial-quote__text {
        font-size: 38px;
      }
    }
  </style>
  <div class="comp-testimonial-quote__container">
    <h2 class="comp-testimonial-quote__text">"[Company Name] took the stress out of deciding what our solar needs were... I was confident that all the choices were from reputable companies who could deliver what we needed."</h2>
    <div class="comp-testimonial-quote__author">SUSAN P.</div>
    <div class="comp-testimonial-quote__location">Phoenix, Arizona</div>
  </div>
</div>
```

### Story Feature Section
- **Category:** Case Study
- **Position:** mid page
- **Conversion Function:** education, social-proof
- **Tags:** alternating-layout, image-text
- **Reusability:** high

```html
<div class="comp-story-feature">
  <style>
    .comp-story-feature {
      --primary: #2e46b9;
      --text-main: #222633;
      --text-muted: #646776;
      --bg-color: #ffffff;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 80px 20px;
    }
    .comp-story-feature--alt-bg {
      background-color: #f8f9fa;
    }
    .comp-story-feature__container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 48px;
      align-items: center;
    }
    .comp-story-feature__image-wrapper {
      flex: 1;
      width: 100%;
      border-radius: 16px;
      overflow: hidden;
    }
    .comp-story-feature__image {
      width: 100%;
      height: auto;
      display: block;
      object-fit: cover;
      aspect-ratio: 4/3;
    }
    .comp-story-feature__content {
      flex: 1;
    }
    .comp-story-feature__label {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-main);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 16px;
    }
    .comp-story-feature__title {
      font-size: 32px;
      font-weight: 600;
      line-height: 1.2;
      color: var(--text-main);
      margin-bottom: 24px;
    }
    .comp-story-feature__desc {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-main);
      margin-bottom: 24px;
    }
    .comp-story-feature__list-title {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 16px;
    }
    .comp-story-feature__list {
      list-style: none;
      padding: 0;
      margin: 0 0 32px 0;
    }
    .comp-story-feature__list li {
      position: relative;
      padding-left: 24px;
      margin-bottom: 12px;
      font-size: 16px;
      color: var(--text-main);
      line-height: 1.5;
    }
    .comp-story-feature__list li::before {
      content: "";
      position: absolute;
      left: 0;
      top: 8px;
      width: 6px;
      height: 6px;
      background-color: var(--text-main);
      border-radius: 50%;
    }
    .comp-story-feature__button {
      display: inline-block;
      padding: 12px 24px;
      border: 1px solid var(--primary);
      color: var(--primary);
      background: transparent;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
    }
    .comp-story-feature__button:hover {
      background-color: var(--primary);
      color: #ffffff;
    }

    @media (min-width: 992px) {
      .comp-story-feature__container {
        flex-direction: row;
        gap: 80px;
      }
      .comp-story-feature--reverse .comp-story-feature__container {
        flex-direction: row-reverse;
      }
      .comp-story-feature__title {
        font-size: 38px;
      }
    }
  </style>
  
  <!-- Instance 1 -->
  <div class="comp-story-feature__container">
    <div class="comp-story-feature__image-wrapper">
      <img src="https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?auto=format&fit=crop&q=80&w=800" alt="Homeowner with solar panels" class="comp-story-feature__image">
    </div>
    <div class="comp-story-feature__content">
      <div class="comp-story-feature__label">SOLAR</div>
      <h2 class="comp-story-feature__title">The local difference: How this installer turned Devin's high energy use into lower energy bills</h2>
      <p class="comp-story-feature__desc">After watching family members get burned by a solar company that went under, Devin turned to [Company Name] to find a local team he could trust.</p>
      <div class="comp-story-feature__list-title">Project spotlight:</div>
      <ul class="comp-story-feature__list">
        <li><strong>Installation:</strong> November 2025</li>
        <li><strong>Location:</strong> San Diego, CA</li>
        <li><strong>Property type:</strong> Residential, single-family</li>
        <li><strong>Gross cost:</strong> $33,000</li>
        <li><strong>System coverage:</strong> 90-100% of electricity usage</li>
        <li><strong>Own or lease:</strong> Own</li>
      </ul>
      <a href="#" class="comp-story-feature__button">Read Devin's story</a>
    </div>
  </div>
</div>
```

### Blog Grid Section
- **Category:** Content Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** grid-layout, articles
- **Reusability:** medium

```html
<div class="comp-blog-grid">
  <style>
    .comp-blog-grid {
      --primary: #2e46b9;
      --text-main: #222633;
      --text-muted: #646776;
      --bg-color: #f8f9fa;
      --border-color: #dfe1eb;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 80px 20px;
    }
    .comp-blog-grid__container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-blog-grid__header {
      text-align: center;
      margin-bottom: 48px;
    }
    .comp-blog-grid__title {
      font-size: 38px;
      font-weight: 500;
      color: var(--text-main);
    }
    .comp-blog-grid__layout {
      display: grid;
      grid-template-columns: 1fr;
      gap: 32px;
    }
    .comp-blog-grid__featured {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .comp-blog-grid__featured-title {
      font-size: 24px;
      font-weight: 600;
      color: var(--primary);
      text-decoration: none;
      line-height: 1.3;
    }
    .comp-blog-grid__meta {
      font-size: 14px;
      color: var(--text-muted);
    }
    .comp-blog-grid__meta a {
      color: var(--primary);
      text-decoration: none;
    }
    .comp-blog-grid__featured-img {
      width: 100%;
      border-radius: 12px;
      object-fit: cover;
      aspect-ratio: 16/9;
    }
    .comp-blog-grid__list {
      display: flex;
      flex-direction: column;
    }
    .comp-blog-grid__list-item {
      padding: 24px 0;
      border-bottom: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .comp-blog-grid__list-item:first-child {
      padding-top: 0;
    }
    .comp-blog-grid__list-item:last-child {
      border-bottom: none;
    }
    .comp-blog-grid__list-title {
      font-size: 18px;
      font-weight: 600;
      color: var(--primary);
      text-decoration: none;
      line-height: 1.4;
    }

    @media (min-width: 992px) {
      .comp-blog-grid__layout {
        grid-template-columns: 1fr 1fr;
        gap: 64px;
      }
      .comp-blog-grid__featured-title {
        font-size: 32px;
      }
    }
  </style>
  <div class="comp-blog-grid__container">
    <div class="comp-blog-grid__header">
      <h2 class="comp-blog-grid__title">Real stories from real customers</h2>
    </div>
    <div class="comp-blog-grid__layout">
      <div class="comp-blog-grid__featured">
        <a href="#" class="comp-blog-grid__featured-title">"Perfect timing"—climate influencer beats solar tax credit deadline</a>
        <div class="comp-blog-grid__meta">
          Written by: <a href="#">Emily Walker</a> | Aug 6, 2025<br>
          5 min read
        </div>
        <img src="https://images.unsplash.com/photo-1508514177221-188b1c77eca2?auto=format&fit=crop&q=80&w=800" alt="Going Solar" class="comp-blog-grid__featured-img">
      </div>
      <div class="comp-blog-grid__list">
        <div class="comp-blog-grid__list-item">
          <a href="#" class="comp-blog-grid__list-title">One Homeowner's four-year odyssey to solar success</a>
          <div class="comp-blog-grid__meta">
            Written by: <a href="#">Sylvia Daly</a> | Aug 29, 2025<br>
            5 min read
          </div>
        </div>
        <div class="comp-blog-grid__list-item">
          <a href="#" class="comp-blog-grid__list-title">A second chance at solar</a>
          <div class="comp-blog-grid__meta">
            Written by: <a href="#">Casey McDevitt</a> | Jan 9, 2025<br>
            5 min read
          </div>
        </div>
        <div class="comp-blog-grid__list-item">
          <a href="#" class="comp-blog-grid__list-title">Selecting a solar installer amid a sea of proposals</a>
          <div class="comp-blog-grid__meta">
            Written by: <a href="#">Sylvia Daly</a> | Oct 29, 2024<br>
            5 min read
          </div>
        </div>
        <div class="comp-blog-grid__list-item">
          <a href="#" class="comp-blog-grid__list-title">Navigating the solar Wild West</a>
          <div class="comp-blog-grid__meta">
            Written by: <a href="#">Sylvia Daly</a> | Sep 6, 2024<br>
            5 min read
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

### CTA Banner Section
- **Category:** Call to Action
- **Position:** mid page
- **Conversion Function:** direct-response
- **Tags:** dark-theme, banner
- **Reusability:** high

```html
<div class="comp-cta-banner">
  <style>
    .comp-cta-banner {
      --bg-color: #1b1763;
      --text-color: #ffffff;
      --border-color: #ffffff;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 48px 20px;
    }
    .comp-cta-banner__container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 24px;
    }
    .comp-cta-banner__content {
      flex: 1;
    }
    .comp-cta-banner__title {
      font-size: 30px;
      font-weight: 600;
      color: var(--text-color);
      margin-bottom: 12px;
    }
    .comp-cta-banner__desc {
      font-size: 16px;
      color: var(--text-color);
      line-height: 1.5;
    }
    .comp-cta-banner__button {
      display: inline-block;
      padding: 12px 32px;
      border: 1px solid var(--border-color);
      color: var(--text-color);
      background: transparent;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      text-decoration: none;
      transition: background-color 0.2s, color 0.2s;
      white-space: nowrap;
    }
    .comp-cta-banner__button:hover {
      background-color: var(--text-color);
      color: var(--bg-color);
    }

    @media (min-width: 768px) {
      .comp-cta-banner__container {
        flex-direction: row;
        text-align: left;
        justify-content: space-between;
      }
    }
  </style>
  <div class="comp-cta-banner__container">
    <div class="comp-cta-banner__content">
      <h2 class="comp-cta-banner__title">Want to share your story?</h2>
      <p class="comp-cta-banner__desc">We love to hear from our customers. Simply contact us and we'll get in touch!</p>
    </div>
    <a href="#" class="comp-cta-banner__button">Contact us</a>
  </div>
</div>
```

### Reviews Carousel Section
- **Category:** Review Widget
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** carousel, cards, ratings
- **Reusability:** medium

```html
<div class="comp-reviews-carousel">
  <style>
    .comp-reviews-carousel {
      --text-main: #222633;
      --text-muted: #646776;
      --star-color: #ff9d51;
      --border-color: #dfe1eb;
      --bg-color: #ffffff;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 80px 20px;
      overflow: hidden;
    }
    .comp-reviews-carousel__container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-reviews-carousel__header {
      margin-bottom: 40px;
    }
    .comp-reviews-carousel__label {
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--text-muted);
      margin-bottom: 8px;
    }
    .comp-reviews-carousel__title {
      font-size: 32px;
      font-weight: 600;
      color: var(--text-main);
      margin-bottom: 16px;
    }
    .comp-reviews-carousel__desc {
      font-size: 16px;
      color: var(--text-muted);
    }
    .comp-reviews-carousel__wrapper {
      position: relative;
      display: flex;
      align-items: center;
    }
    .comp-reviews-carousel__track {
      display: flex;
      gap: 24px;
      overflow-x: auto;
      padding: 16px 4px;
      scroll-snap-type: x mandatory;
      scrollbar-width: none; /* Firefox */
    }
    .comp-reviews-carousel__track::-webkit-scrollbar {
      display: none; /* Chrome */
    }
    .comp-reviews-carousel__card {
      flex: 0 0 300px;
      background: #ffffff;
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 24px;
      scroll-snap-align: start;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
      display: flex;
      flex-direction: column;
    }
    .comp-reviews-carousel__card-header {
      margin-bottom: 16px;
    }
    .comp-reviews-carousel__name-stars {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 4px;
    }
    .comp-reviews-carousel__name {
      font-weight: 600;
      font-size: 16px;
      color: var(--text-main);
    }
    .comp-reviews-carousel__stars {
      display: flex;
      color: var(--star-color);
    }
    .comp-reviews-carousel__stars svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }
    .comp-reviews-carousel__verified {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      color: var(--text-muted);
    }
    .comp-reviews-carousel__verified svg {
      width: 12px;
      height: 12px;
      fill: #00a759;
    }
    .comp-reviews-carousel__text {
      font-size: 14px;
      line-height: 1.5;
      color: var(--text-main);
      margin-bottom: 16px;
      flex-grow: 1;
    }
    .comp-reviews-carousel__date {
      font-size: 12px;
      color: var(--text-muted);
      text-align: right;
    }
    .comp-reviews-carousel__nav-btn {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 40px;
      height: 40px;
      background: #ffffff;
      border: 1px solid var(--border-color);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      z-index: 2;
    }
    .comp-reviews-carousel__nav-btn--prev {
      left: -20px;
    }
    .comp-reviews-carousel__nav-btn--next {
      right: -20px;
    }
    .comp-reviews-carousel__nav-btn svg {
      width: 24px;
      height: 24px;
      fill: var(--text-main);
    }
    .comp-reviews-carousel__logo {
      text-align: right;
      margin-top: 24px;
      font-weight: 700;
      font-size: 16px;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 4px;
    }
    .comp-reviews-carousel__logo svg {
      width: 20px;
      height: 20px;
    }

    @media (max-width: 768px) {
      .comp-reviews-carousel__nav-btn {
        display: none;
      }
    }
  </style>
  <div class="comp-reviews-carousel__container">
    <div class="comp-reviews-carousel__header">
      <div class="comp-reviews-carousel__label">CUSTOMER REVIEWS</div>
      <h2 class="comp-reviews-carousel__title">See why customers love [Company Name]</h2>
      <p class="comp-reviews-carousel__desc">Helping customers make informed decisions since 2009.</p>
    </div>
    <div class="comp-reviews-carousel__wrapper">
      <button class="comp-reviews-carousel__nav-btn comp-reviews-carousel__nav-btn--prev" aria-label="Previous">
        <svg viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
      </button>
      <div class="comp-reviews-carousel__track">
        <!-- Card 1 -->
        <div class="comp-reviews-carousel__card">
          <div class="comp-reviews-carousel__card-header">
            <div class="comp-reviews-carousel__name-stars">
              <span class="comp-reviews-carousel__name">Peter.</span>
              <div class="comp-reviews-carousel__stars">
                <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              </div>
            </div>
            <div class="comp-reviews-carousel__verified">
              <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              Verified Customer
            </div>
          </div>
          <div class="comp-reviews-carousel__text">It is a very easy way to get a variety of quotes for your energy needs. Low pressure way to look at different configurations. Would highl...</div>
          <div class="comp-reviews-carousel__date">9 months ago</div>
        </div>
        <!-- Card 2 -->
        <div class="comp-reviews-carousel__card">
          <div class="comp-reviews-carousel__card-header">
            <div class="comp-reviews-carousel__name-stars">
              <span class="comp-reviews-carousel__name">Julie.</span>
              <div class="comp-reviews-carousel__stars">
                <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              </div>
            </div>
            <div class="comp-reviews-carousel__verified">
              <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              Verified Customer
            </div>
          </div>
          <div class="comp-reviews-carousel__text">Great resourcew for helping figure out a reliable vendor to work with in our area :)</div>
          <div class="comp-reviews-carousel__date">9 months ago</div>
        </div>
        <!-- Card 3 -->
        <div class="comp-reviews-carousel__card">
          <div class="comp-reviews-carousel__card-header">
            <div class="comp-reviews-carousel__name-stars">
              <span class="comp-reviews-carousel__name">Norine.</span>
              <div class="comp-reviews-carousel__stars">
                <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              </div>
            </div>
            <div class="comp-reviews-carousel__verified">
              <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              Verified Customer
            </div>
          </div>
          <div class="comp-reviews-carousel__text">Wow! What a great idea to have a neutral, knowledgeable advisor. The people at [Company Name] are quick to respond and look ...</div>
          <div class="comp-reviews-carousel__date">9 months ago</div>
        </div>
      </div>
      <button class="comp-reviews-carousel__nav-btn comp-reviews-carousel__nav-btn--next" aria-label="Next">
        <svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
      </button>
    </div>
    <div class="comp-reviews-carousel__logo">
      <svg viewBox="0 0 24 24"><path d="M12 2L2 22h20L12 2zm0 3.8l7.2 14.2H4.8L12 5.8z"/></svg> REVIEWS.io
    </div>
  </div>
</div>
```

### Impact Stats Section
- **Category:** Trust-Building
- **Position:** mid page
- **Conversion Function:** credibility
- **Tags:** stats-grid, split-background
- **Reusability:** low

```html
<div class="comp-impact-stats">
  <style>
    .comp-impact-stats {
      --bg-top: #1b1763;
      --bg-bottom: #ddedff;
      --text-light: #ffffff;
      --text-dark: #222633;
      --primary: #2e46b9;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      position: relative;
    }
    .comp-impact-stats__bg-top {
      background-color: var(--bg-top);
      padding: 80px 20px 160px 20px;
    }
    .comp-impact-stats__bg-bottom {
      background-color: var(--bg-bottom);
      padding: 160px 20px 80px 20px;
      margin-top: -120px; /* Overlap */
    }
    .comp-impact-stats__container {
      max-width: 1200px;
      margin: 0 auto;
      position: relative;
      z-index: 2;
    }
    .comp-impact-stats__title {
      font-size: 38px;
      font-weight: 500;
      color: var(--text-light);
      margin-bottom: 48px;
      text-align: center;
    }
    .comp-impact-stats__card {
      background: #ffffff;
      border-radius: 16px;
      padding: 48px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
      margin-bottom: -80px; /* Pull down into bottom section */
    }
    .comp-impact-stats__grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 40px;
      margin-bottom: 32px;
    }
    .comp-impact-stats__stat {
      border-left: 4px solid var(--primary);
      padding-left: 24px;
    }
    .comp-impact-stats__number {
      font-size: 38px;
      font-weight: 500;
      color: var(--text-dark);
      margin-bottom: 8px;
      line-height: 1.1;
    }
    .comp-impact-stats__label {
      font-size: 16px;
      color: #646776;
    }
    .comp-impact-stats__disclaimer {
      font-size: 12px;
      color: #878999;
      margin-bottom: 24px;
    }
    .comp-impact-stats__link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--primary);
      font-weight: 600;
      text-decoration: none;
      font-size: 16px;
    }
    .comp-impact-stats__link svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .comp-impact-stats__image-wrapper {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      position: relative;
      z-index: 2;
      margin-top: 40px;
    }
    .comp-impact-stats__image {
      width: 100%;
      height: auto;
      border-radius: 16px;
      display: block;
      object-fit: cover;
      aspect-ratio: 21/9;
    }

    @media (min-width: 768px) {
      .comp-impact-stats__title {
        text-align: left;
      }
      .comp-impact-stats__grid {
        grid-template-columns: 1fr 1fr;
        gap: 64px 40px;
      }
    }
  </style>
  <div class="comp-impact-stats__bg-top">
    <div class="comp-impact-stats__container">
      <h2 class="comp-impact-stats__title">Building our clean energy future</h2>
      <div class="comp-impact-stats__card">
        <div class="comp-impact-stats__grid">
          <div class="comp-impact-stats__stat">
            <div class="comp-impact-stats__number">763 GWh</div>
            <div class="comp-impact-stats__label">Of electricity produced every year</div>
          </div>
          <div class="comp-impact-stats__stat">
            <div class="comp-impact-stats__number">24 million+</div>
            <div class="comp-impact-stats__label">Equivalent number of trees planted*</div>
          </div>
          <div class="comp-impact-stats__stat">
            <div class="comp-impact-stats__number">3 million+</div>
            <div class="comp-impact-stats__label">Equivalent gas cars removed*</div>
          </div>
          <div class="comp-impact-stats__stat">
            <div class="comp-impact-stats__number">13 million+</div>
            <div class="comp-impact-stats__label">Tons of offset CO2 emissions*</div>
          </div>
        </div>
        <div class="comp-impact-stats__disclaimer">*based on 25-year environmental offset estimates</div>
        <a href="#" class="comp-impact-stats__link">
          Our mission and values
          <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
        </a>
      </div>
    </div>
  </div>
  <div class="comp-impact-stats__bg-bottom">
    <div class="comp-impact-stats__image-wrapper">
      <img src="https://images.unsplash.com/photo-1509391366360-1f95096ebfc4?auto=format&fit=crop&q=80&w=1200" alt="Solar farm with mountains" class="comp-impact-stats__image">
    </div>
  </div>
</div>
```

### Educational Grid Section
- **Category:** Navigation
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** grid, cards
- **Reusability:** medium

```html
<div class="comp-educational-grid">
  <style>
    .comp-educational-grid {
      --primary: #2e46b9;
      --text-main: #222633;
      --text-muted: #646776;
      --bg-color: #ffffff;
      --border-color: #dfe1eb;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 80px 20px;
    }
    .comp-educational-grid__container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-educational-grid__title {
      font-size: 38px;
      font-weight: 500;
      color: var(--text-main);
      text-align: center;
      margin-bottom: 48px;
    }
    .comp-educational-grid__layout {
      display: grid;
      grid-template-columns: 1fr;
      gap: 32px;
    }
    .comp-educational-grid__card {
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 32px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      text-decoration: none;
      transition: box-shadow 0.2s;
    }
    .comp-educational-grid__card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }
    .comp-educational-grid__card--featured {
      background-color: #f8f9fa;
      border: none;
      padding: 0;
      overflow: hidden;
    }
    .comp-educational-grid__card--featured .comp-educational-grid__card-content {
      padding: 32px;
      flex: 1;
    }
    .comp-educational-grid__card--featured img {
      width: 100%;
      height: 200px;
      object-fit: cover;
    }
    .comp-educational-grid__label {
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--text-main);
    }
    .comp-educational-grid__card-title {
      font-size: 20px;
      font-weight: 600;
      color: var(--primary);
      line-height: 1.3;
    }
    .comp-educational-grid__meta {
      font-size: 14px;
      color: var(--text-muted);
      margin-top: auto;
    }

    @media (min-width: 768px) {
      .comp-educational-grid__layout {
        grid-template-columns: 1fr 1fr;
      }
      .comp-educational-grid__card--featured {
        grid-column: 1 / -1;
        display: flex;
        flex-direction: row;
      }
      .comp-educational-grid__card--featured img {
        width: 50%;
        height: auto;
      }
    }
    @media (min-width: 992px) {
      .comp-educational-grid__layout {
        grid-template-columns: 1fr 1fr;
      }
      .comp-educational-grid__card--featured {
        grid-column: 1 / 2;
        grid-row: 1 / 4;
        flex-direction: column;
      }
      .comp-

---

## Page: Tablet-Dark.Png

### [Header Navigation]
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** mobile-responsive, sticky-bar, hamburger-menu
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --bg-color: #ffffff;
      --text-color: #222633;
      --border-color: #eaecf4;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      background-color: var(--bg-color);
      border-bottom: 1px solid var(--border-color);
      padding: 16px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .comp-header-nav .menu-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .comp-header-nav .menu-btn span {
      display: block;
      width: 20px;
      height: 2px;
      background-color: var(--text-color);
      border-radius: 2px;
    }
    .comp-header-nav .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      color: var(--text-color);
      font-weight: 700;
      font-size: 20px;
      margin-right: auto;
      margin-left: 16px;
    }
    .comp-header-nav .logo svg {
      height: 24px;
      width: auto;
    }
    .comp-header-nav .logo-text {
      color: #1b1763;
      font-size: 22px;
      letter-spacing: -0.5px;
    }
    .comp-header-nav .logo-icon {
      color: #ff9d51;
    }
  </style>
  <button class="menu-btn" aria-label="Open menu">
    <span></span>
    <span></span>
    <span></span>
  </button>
  <a href="/" class="logo">
    <svg class="logo-icon" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L2 12h7v10l10-10h-7L12 2z"/>
    </svg>
    <span class="logo-text">energysage</span>
  </a>
</div>
```

### [Hero Section]
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen
- **Tags:** zip-code-form, value-prop, trust-badges
- **Reusability:** medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --primary: #2e46b9;
      --text-dark: #222633;
      --text-light: #646776;
      --bg-gradient: linear-gradient(180deg, #eef5ff 0%, #ffffff 100%);
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      background: var(--bg-gradient);
      padding: 48px 24px;
      display: flex;
      flex-direction: column;
      gap: 40px;
    }
    @media (min-width: 768px) {
      .comp-hero-section {
        flex-direction: row;
        align-items: center;
        padding: 64px 48px;
      }
      .comp-hero-section .content, .comp-hero-section .visual {
        flex: 1;
      }
    }
    .comp-hero-section .content {
      max-width: 500px;
    }
    .comp-hero-section h1 {
      font-size: 38px;
      line-height: 1.2;
      color: var(--text-dark);
      margin: 0 0 16px 0;
      font-weight: 500;
    }
    .comp-hero-section h1 strong {
      font-weight: 700;
      color: var(--primary);
      display: block;
    }
    .comp-hero-section p {
      font-size: 16px;
      line-height: 1.5;
      color: var(--text-dark);
      margin: 0 0 32px 0;
    }
    .comp-hero-section .form-group {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin-bottom: 24px;
    }
    .comp-hero-section input[type="text"] {
      padding: 16px;
      border: 1px solid #c8dfff;
      border-radius: 8px;
      font-size: 16px;
      width: 100%;
      box-sizing: border-box;
    }
    .comp-hero-section button {
      background-color: var(--primary);
      color: #ffffff;
      border: none;
      border-radius: 8px;
      padding: 16px 24px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      width: 100%;
      transition: background-color 0.2s;
    }
    .comp-hero-section button:hover {
      background-color: #1d3297;
    }
    .comp-hero-section .benefits {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      font-size: 14px;
      color: var(--text-light);
    }
    .comp-hero-section .benefit-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .comp-hero-section .benefit-item svg {
      width: 16px;
      height: 16px;
      color: #ff9d51;
    }
    .comp-hero-section .visual {
      position: relative;
    }
    .comp-hero-section .visual img {
      width: 100%;
      height: auto;
      border-radius: 16px;
      display: block;
    }
    .comp-hero-section .tag {
      position: absolute;
      background: rgba(255, 255, 255, 0.9);
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 600;
      color: var(--text-dark);
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      display: flex;
      flex-direction: column;
      border-left: 4px solid #ff9d51;
    }
    .comp-hero-section .tag span {
      font-size: 10px;
      font-weight: 400;
      color: var(--text-light);
    }
    .comp-hero-section .tag-solar { top: 10%; left: 10%; }
    .comp-hero-section .tag-battery { top: 30%; right: 5%; }
    .comp-hero-section .tag-ev { bottom: 20%; left: 20%; }
  </style>
  <div class="content">
    <h1>Power your home. <strong>Save more doing it.</strong></h1>
    <p>Solar, EV charging, batteries, electricity plans, and heat pumps all in one place. Compare quotes, get expert installation, and start saving.</p>
    <div class="form-group">
      <input type="text" placeholder="Enter ZIP or address" aria-label="ZIP code">
      <button>Get your free estimate</button>
    </div>
    <div class="benefits">
      <div class="benefit-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>
        No commitment
      </div>
      <div class="benefit-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>
        No spam
      </div>
      <div class="benefit-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>
        Takes 2 minutes
      </div>
    </div>
  </div>
  <div class="visual">
    <img src="/images/hero-house-solar.jpg" alt="House with solar panels, battery, and EV charger">
    <div class="tag tag-solar">SOLAR <span>$2,419 est. savings per year</span></div>
    <div class="tag tag-battery">HOME BATTERY <span>52 hours est. outages avoided/year</span></div>
    <div class="tag tag-ev">EV CHARGER <span>$1,189 est. savings per year</span></div>
  </div>
</div>
```

### [Stats Bar]
- **Category:** Trust Badge Bar
- **Position:** below fold
- **Conversion Function:** trust-building
- **Tags:** statistics, social-proof
- **Reusability:** high

```html
<div class="comp-stats-bar">
  <style>
    .comp-stats-bar {
      --bg-color: #eaecf4;
      --text-dark: #1b1763;
      --text-light: #222633;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      background-color: var(--bg-color);
      padding: 40px 24px;
      display: grid;
      grid-template-columns: 1fr;
      gap: 32px;
      text-align: center;
    }
    @media (min-width: 768px) {
      .comp-stats-bar {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    .comp-stats-bar .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    .comp-stats-bar .stat-value {
      font-size: 38px;
      font-weight: 400;
      color: var(--text-dark);
      line-height: 1;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .comp-stats-bar .stat-value svg {
      width: 24px;
      height: 24px;
      fill: var(--text-dark);
    }
    .comp-stats-bar .stat-label {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-light);
    }
    .comp-stats-bar .stat-subtext {
      font-size: 12px;
      color: #646776;
    }
  </style>
  <div class="stat-item">
    <div class="stat-value">957K+</div>
    <div class="stat-label">Homeowners helped</div>
    <div class="stat-subtext">across all 50 states and D.C.</div>
  </div>
  <div class="stat-item">
    <div class="stat-value">$10,000</div>
    <div class="stat-label">Avg. solar savings</div>
    <div class="stat-subtext">by comparing EnergySage quotes</div>
  </div>
  <div class="stat-item">
    <div class="stat-value">4.8 <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg></div>
    <div class="stat-label">Customer rating</div>
    <div class="stat-subtext">from 1,700+ reviews</div>
  </div>
  <div class="stat-item">
    <div class="stat-value">#1</div>
    <div class="stat-label">Home energy marketplace</div>
    <div class="stat-subtext">in the U.S.</div>
  </div>
</div>
```

### [Feature Carousel]
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** carousel, image-card
- **Reusability:** medium

```html
<div class="comp-feature-carousel">
  <style>
    .comp-feature-carousel {
      --primary: #2e46b9;
      --text-dark: #222633;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      padding: 64px 24px;
      background: #ffffff;
      text-align: center;
    }
    .comp-feature-carousel h2 {
      font-size: 30px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 40px 0;
    }
    .comp-feature-carousel .card-container {
      position: relative;
      border-radius: 16px;
      overflow: hidden;
      max-width: 900px;
      margin: 0 auto;
      text-align: left;
    }
    .comp-feature-carousel .card-image {
      width: 100%;
      height: 400px;
      object-fit: cover;
      display: block;
    }
    .comp-feature-carousel .card-overlay {
      position: absolute;
      top: 0;
      left: 0;
      bottom: 0;
      width: 100%;
      background: linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0) 100%);
      padding: 48px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      box-sizing: border-box;
    }
    @media (min-width: 768px) {
      .comp-feature-carousel .card-overlay {
        width: 60%;
      }
    }
    .comp-feature-carousel .card-overlay h3 {
      font-size: 38px;
      font-weight: 400;
      color: #ffffff;
      margin: 0 0 16px 0;
      line-height: 1.2;
    }
    .comp-feature-carousel .card-overlay p {
      font-size: 16px;
      color: #ffffff;
      margin: 0 0 32px 0;
      opacity: 0.9;
    }
    .comp-feature-carousel .btn {
      background-color: var(--primary);
      color: #ffffff;
      border: none;
      border-radius: 8px;
      padding: 12px 24px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      width: fit-content;
      text-decoration: none;
    }
    .comp-feature-carousel .controls {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      margin-top: 32px;
    }
    .comp-feature-carousel .control-btn {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 1px solid #c8dfff;
      background: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--primary);
    }
    .comp-feature-carousel .dots {
      display: flex;
      gap: 8px;
    }
    .comp-feature-carousel .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #dfe1eb;
    }
    .comp-feature-carousel .dot.active {
      background: var(--primary);
    }
  </style>
  <h2>Power your home, your way</h2>
  <div class="card-container">
    <img src="/images/backup-power-home.jpg" alt="Home interior with backup power system" class="card-image">
    <div class="card-overlay">
      <h3>Backup power<br>for when it<br>matters most.</h3>
      <p>Store energy and keep your home running during outages.</p>
      <a href="#" class="btn">Get started <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
    </div>
  </div>
  <div class="controls">
    <button class="control-btn" aria-label="Previous"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button>
    <div class="dots">
      <div class="dot active"></div>
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
    </div>
    <button class="control-btn" aria-label="Next"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></button>
  </div>
</div>
```

### [Feature Section - Solar]
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** video-thumbnail, text-image-split
- **Reusability:** high

```html
<div class="comp-feature-solar">
  <style>
    .comp-feature-solar {
      --primary: #2e46b9;
      --text-dark: #222633;
      --text-light: #555555;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      padding: 64px 24px;
      background: #ffffff;
      display: flex;
      flex-direction: column;
      gap: 32px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-feature-solar .content {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .comp-feature-solar h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0;
    }
    .comp-feature-solar p {
      font-size: 16px;
      line-height: 1.5;
      color: var(--text-light);
      margin: 0;
    }
    .comp-feature-solar .visual {
      position: relative;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 12px 24px rgba(0,0,0,0.1);
    }
    .comp-feature-solar .visual img {
      width: 100%;
      height: auto;
      display: block;
    }
    .comp-feature-solar .play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background: rgba(0,0,0,0.6);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border: none;
    }
    .comp-feature-solar .play-btn svg {
      width: 24px;
      height: 24px;
      fill: #ffffff;
      margin-left: 4px;
    }
    .comp-feature-solar .btn {
      background-color: var(--primary);
      color: #ffffff;
      border: none;
      border-radius: 8px;
      padding: 12px 24px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      width: fit-content;
      text-decoration: none;
      margin-top: 16px;
    }
  </style>
  <div class="content">
    <h2>Simplify your solar shopping experience</h2>
    <p>EnergySage is the nation's most trusted solar marketplace—connecting homeowners with pre-screened, certified installers. Compare quotes, explore financing options, and choose the right solar installer in your area.</p>
  </div>
  <div class="visual">
    <img src="/images/solar-shopping-video-thumb.jpg" alt="Woman smiling with solar quote interface">
    <button class="play-btn" aria-label="Play video">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </button>
  </div>
  <a href="#" class="btn">Learn more about solar</a>
</div>
```

### [Feature Section - EV Charging]
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** dark-theme, video-thumbnail
- **Reusability:** high

```html
<div class="comp-feature-ev">
  <style>
    .comp-feature-ev {
      --bg-dark: #222633;
      --text-light: #ffffff;
      --text-muted: #dfe1eb;
      --secondary: #ff9d51;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      padding: 64px 24px;
      background: var(--bg-dark);
      display: flex;
      flex-direction: column;
      gap: 32px;
    }
    .comp-feature-ev .container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 32px;
    }
    .comp-feature-ev .content {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .comp-feature-ev h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-light);
      margin: 0;
    }
    .comp-feature-ev p {
      font-size: 16px;
      line-height: 1.5;
      color: var(--text-muted);
      margin: 0;
    }
    .comp-feature-ev .visual {
      position: relative;
      border-radius: 16px;
      overflow: hidden;
    }
    .comp-feature-ev .visual img {
      width: 100%;
      height: auto;
      display: block;
    }
    .comp-feature-ev .play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background: rgba(0,0,0,0.6);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border: none;
    }
    .comp-feature-ev .play-btn svg {
      width: 24px;
      height: 24px;
      fill: #ffffff;
      margin-left: 4px;
    }
    .comp-feature-ev .btn {
      background-color: var(--secondary);
      color: #222633;
      border: none;
      border-radius: 8px;
      padding: 12px 24px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      width: fit-content;
      text-decoration: none;
      margin-top: 16px;
    }
  </style>
  <div class="container">
    <div class="content">
      <h2>Charge your EV—faster, safer, smarter—at home</h2>
      <p>EnergySage partners with Qmerit—North America's #1 EV installer and the trusted EV charger installer for leading automakers like BMW, Ford, Audi, and more. Licensed, insured, and vetted electricians deliver expert service you can trust. Discover why EnergySage and over 770,000 homeowners trust Qmerit.</p>
    </div>
    <div class="visual">
      <img src="/images/ev-charging-video-thumb.jpg" alt="Person plugging in EV charger">
      <button class="play-btn" aria-label="Play video">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
      </button>
    </div>
    <a href="#" class="btn">Learn more about EV charging</a>
  </div>
</div>
```

### [Feature Section - Heat Pumps]
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** video-thumbnail
- **Reusability:** high

```html
<div class="comp-feature-heatpumps">
  <style>
    .comp-feature-heatpumps {
      --primary: #2e46b9;
      --text-dark: #222633;
      --text-light: #555555;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      padding: 64px 24px;
      background: #ffffff;
      display: flex;
      flex-direction: column;
      gap: 32px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-feature-heatpumps .content {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .comp-feature-heatpumps h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0;
    }
    .comp-feature-heatpumps p {
      font-size: 16px;
      line-height: 1.5;
      color: var(--text-light);
      margin: 0;
    }
    .comp-feature-heatpumps .visual {
      position: relative;
      border-radius: 16px;
      overflow: hidden;
    }
    .comp-feature-heatpumps .visual img {
      width: 100%;
      height: auto;
      display: block;
    }
    .comp-feature-heatpumps .play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background: rgba(0,0,0,0.6);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border: none;
    }
    .comp-feature-heatpumps .play-btn svg {
      width: 24px;
      height: 24px;
      fill: #ffffff;
      margin-left: 4px;
    }
    .comp-feature-heatpumps .btn {
      background-color: var(--primary);
      color: #ffffff;
      border: none;
      border-radius: 8px;
      padding: 12px 24px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      width: fit-content;
      text-decoration: none;
      margin-top: 16px;
    }
  </style>
  <div class="content">
    <h2>Switch to energy-efficient heat pumps</h2>
    <p>Heat and cool your home with high-efficiency heat pumps to slash your energy bills and stay comfortable all year. EnergySage connects homeowners with pre-screened, certified heat pump installers so you can easily compare your options and confidently make the switch.</p>
  </div>
  <div class="visual">
    <img src="/images/heat-pump-video-thumb.jpg" alt="Woman relaxing on couch with heat pump remote">
    <button class="play-btn" aria-label="Play video">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </button>
  </div>
  <a href="#" class="btn">Learn more about heat pumps</a>
</div>
```

### [Reviews Section]
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** dark-theme, star-rating
- **Reusability:** high

```html
<div class="comp-reviews-section">
  <style>
    .comp-reviews-section {
      --bg-dark: #222633;
      --text-light: #ffffff;
      --secondary: #ff9d51;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      padding: 64px 24px;
      background: var(--bg-dark);
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 32px;
    }
    .comp-reviews-section h2 {
      font-size: 30px;
      font-weight: 600;
      color: var(--text-light);
      margin: 0 0 16px 0;
    }
    .comp-reviews-section .rating-summary {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: var(--text-light);
      font-size: 18px;
    }
    .comp-reviews-section .stars {
      color: #ff9d51;
      display: flex;
      gap: 2px;
    }
    .comp-reviews-section .stars svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .comp-reviews-section .review-carousel {
      display: flex;
      align-items: center;
      gap: 16px;
      width: 100%;
      max-width: 800px;
    }
    .comp-reviews-section .nav-arrow {
      background: none;
      border: none;
      color: var(--text-light);
      cursor: pointer;
      padding: 8px;
    }
    .comp-reviews-section .nav-arrow svg {
      width: 24px;
      height: 24px;
    }
    .comp-reviews-section .review-card {
      background: #ffffff;
      border-radius: 12px;
      padding: 32px;
      text-align: left;
      flex: 1;
      color: #222633;
    }
    .comp-reviews-section .review-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 8px;
    }
    .comp-reviews-section .reviewer-name {
      font-weight: 600;
      font-size: 18px;
    }
    .comp-reviews-section .verified {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      color: #646776;
      margin-bottom: 16px;
    }
    .comp-reviews-section .verified svg {
      width: 14px;
      height: 14px;
      fill: #00a759;
    }
    .comp-reviews-section .review-text {
      font-size: 16px;
      line-height: 1.5;
      margin-bottom: 24px;
    }
    .comp-reviews-section .review-date {
      font-size: 12px;
      color: #646776;
      text-align: right;
    }
    .comp-reviews-section .reviews-logo {
      display: flex;
      justify-content: flex-end;
      width: 100%;
      max-width: 800px;
      color: #ffffff;
      font-size: 14px;
      align-items: center;
      gap: 4px;
    }
    .comp-reviews-section .btn {
      background-color: var(--secondary);
      color: #222633;
      border: none;
      border-radius: 8px;
      padding: 12px 32px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      margin-top: 16px;
    }
  </style>
  <div>
    <h2>An unmatched customer experience</h2>
    <div class="rating-summary">
      Excellent 
      <div class="stars">
        <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      </div>
      4.74 based on 736 reviews
    </div>
  </div>
  
  <div class="review-carousel">
    <button class="nav-arrow" aria-label="Previous review"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg></button>
    <div class="review-card">
      <div class="review-header">
        <span class="reviewer-name">Peter.</span>
        <div class="stars">
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        </div>
      </div>
      <div class="verified">
        <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
        Verified Customer
      </div>
      <div class="review-text">
        It is a very easy way to get a variety of quotes for your energy needs. Low pressure way to look at different configurations. Would highly recommend to people that are interested in solar.
      </div>
      <div class="review-date">9 months ago</div>
    </div>
    <button class="nav-arrow" aria-label="Next review"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></button>
  </div>
  
  <div class="reviews-logo">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
    REVIEWS.io
  </div>
  
  <a href="#" class="btn">Get started</a>
</div>
```

### [Guides Section]
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** blog-cards, grid-layout
- **Reusability:** medium

```html
<div class="comp-guides-section">
  <style>
    .comp-guides-section {
      --primary: #2e46b9;
      --text-dark: #222633;
      --text-light: #646776;
      --border-color: #eaecf4;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      padding: 64px 24px;
      background: #ffffff;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-guides-section h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 32px 0;
      text-align: center;
    }
    .comp-guides-section .grid {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .comp-guides-section .card {
      border: 1px solid var(--border-color);
      border-radius: 12px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .comp-guides-section .card-content {
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .comp-guides-section .category {
      font-size: 12px;
      font-weight: 700;
      color: var(--text-dark);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .comp-guides-section .card-title {
      font-size: 18px;
      font-weight: 600;
      color: var(--primary);
      text-decoration: none;
      line-height: 1.4;
    }
    .comp-guides-section .card-title:hover {
      text-decoration: underline;
    }
    .comp-guides-section .meta {
      font-size: 14px;
      color: var(--text-light);
      margin-top: 8px;
    }
    .comp-guides-section .card-image {
      width: 100%;
      height: 200px;
      object-fit: cover;
    }
    .comp-guides-section .explore-link {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: var(--primary);
      font-weight: 600;
      text-decoration: none;
      margin-top: 32px;
    }
  </style>
  <h2>Home electrification guides from our expert researchers</h2>
  <div class="grid">
    <div class="card">
      <div class="card-content">
        <span class="category">NEWS</span>
        <a href="#" class="card-title">Americans are rushing to install solar and batteries—here's why you should, too</a>
        <div class="meta">Written by: Casey McDevitt | Apr 13, 2026<br>3 min read</div>
      </div>
      <img src="/images/solar-battery-home.jpg" alt="Modern home with solar panels and battery storage" class="card-image">
    </div>
    <div class="card">
      <div class="card-content">
        <span class="category">BACKUP POWER</span>
        <a href="#" class="card-title">Best solar batteries for your home in 2026</a>
        <div class="meta">Written by: Emily Walker, Casey McDevitt | Apr 29, 2026<br>8 min read</div>
      </div>
    </div>
    <div class="card">
      <div class="card-content">
        <span class="category">NEWS</span>
        <a href="#" class="card-title">Gas prices jumped 30%. EV drivers barely noticed.</a>
        <div class="meta">Written by: Casey McDevitt | Apr 21, 2026<br>3 min read</div>
      </div>
    </div>
    <div class="card">
      <div class="card-content">
        <span class="category">HOME SOLAR</span>
        <a href="#" class="card-title">Solar panel cost in 2026: It may be lower than you think</a>
        <div class="meta">Written by: Emily Walker | Apr 21, 2026<br>7 min read</div>
      </div>
    </div>
    <div class="card">
      <div class="card-content">
        <span class="category">HEAT PUMPS</span>
        <a href="#" class="card-title">How to maintain your heat pump</a>
        <div class="meta">Written by: Casey McDevitt, Alicia Maggard | Mar 20, 2026<br>5 min read</div>
      </div>
    </div>
  </div>
  <a href="#" class="explore-link">Explore clean energy news <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
</div>
```

### [Bottom CTA Section]
- **Category:** Direct Response
- **Position:** below fold
- **Conversion Function:** lead-gen
- **Tags:** dark-theme, zip-code-form
- **Reusability:** high

```html
<div class="comp-bottom-cta">
  <style>
    .comp-bottom-cta {
      --bg-dark: #1b1763;
      --secondary: #ff9d51;
      --text-light: #ffffff;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      padding: 64px 24px;
      background: var(--bg-dark);
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 24px;
    }
    .comp-bottom-cta h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-light);
      margin: 0;
      line-height: 1.3;
    }
    .comp-bottom-cta .form-group {
      width: 100%;
      max-width: 400px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .comp-bottom-cta .input-wrapper {
      position: relative;
    }
    .comp-bottom-cta .input-wrapper svg {
      position: absolute;
      left: 16px;
      top: 50%;
      transform: translateY(-50%);
      width: 20px;
      height: 20px;
      color: #646776;
    }
    .comp-bottom-cta input[type="text"] {
      width: 100%;
      padding: 16px 16px 16px 48px;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      box-sizing: border-box;
    }
    .comp-bottom-cta button {
      background-color: var(--secondary);
      color: #222633;
      border: none;
      border-radius: 8px;
      padding: 16px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      width: 100%;
    }
    .comp-bottom-cta .privacy {
      font-size: 12px;
      color: #c8dfff;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    .comp-bottom-cta .privacy svg {
      width: 14px;
      height: 14px;
    }
    .comp-bottom-cta .privacy a {
      color: #ffffff;
      text-decoration: underline;
    }
  </style>
  <h2>Start saving with<br>clean home energy</h2>
  <div class="form-group">
    <div class="input-wrapper">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
      <input type="text" placeholder="ZIP code" aria-label="ZIP code">
    </div>
    <button>Shop local offers</button>
  </div>
  <div class="privacy">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
    Your information is safe with us. <a href="#">Privacy policy</a>
  </div>
</div>
```

### [Featured In Section]
- **Category:** Trust Badge Bar
- **Position:** below fold
- **Conversion Function:** trust-building
- **Tags:** logo-grid
- **Reusability:** medium

```html
<div class="comp-featured-in">
  <style>
    .comp-featured-in {
      --bg-color: #ddedff;
      --text-dark: #1b1763;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      padding: 64px 24px;
      background: var(--bg-color);
      text-align: center;
    }
    .comp-featured-in h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 32px 0;
    }
    .comp-featured-in .logo-grid {
      display: flex;
      flex-direction: column;
      gap: 16px;
      align-items: center;
    }
    @media (min-width: 768px) {
      .comp-featured-in .logo-grid {
        flex-direction: row;
        justify-content: center;
        gap: 24px;
      }
    }
    .comp-featured-in .logo-box {
      background: #ffffff;
      border-radius: 8px;
      width: 100%;
      max-width: 200px;
      height: 80px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  </style>
  <h2>As featured in</h2>
  <div class="logo-grid">
    <div class="logo-box"></div>
    <div class="logo-box"></div>
    <div class="logo-box"></div>
  </div>
</div>
```

### [Milestone CTA Section]
- **Category:** Direct Response
- **Position:** below fold
- **Conversion Function:** social-proof
- **Tags:** solid-background
- **Reusability:** low

```html
<div class="comp-milestone-cta">
  <style>
    .comp-milestone-cta {
      --bg-color: #878999;
      --text-light: #ffffff;
      --secondary: #ff9d51;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      padding: 80px 24px;
      background: var(--bg-color);
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 24px;
    }
    .comp-milestone-cta h2 {
      font-size: 24px;
      font-weight: 500;
      color: var(--text-light);
      margin: 0;
      line-height: 1.4;
      max-width: 600px;
    }
    .comp-milestone-cta h2 strong {
      color: #c8dfff;
      font-weight: 500;
    }
    .comp-milestone-cta button {
      background-color: var(--secondary);
      color: #222633;
      border: none;
      border-radius: 8px;
      padding: 12px 32px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
    }
  </style>
  <h2>Over <strong>60,000</strong> homeowners have electrified their homes with EnergySage</h2>
  <button>Get started</button>
</div>
```

### [Impact Stats Section]
- **Category:** Trust Badge Bar
- **Position:** below fold
- **Conversion Function:** trust-building
- **Tags:** dark-theme, statistics-card
- **Reusability:** medium

```html
<div class="comp-impact-stats">
  <style>
    .comp-impact-stats {
      --bg-dark: #1b1763;
      --text-light: #ffffff;
      --text-dark: #222633;
      --primary: #2e46b9;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      padding: 64px 24px;
      background: var(--bg-dark);
    }
    .comp-impact-stats .container {
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-impact-stats h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-light);
      margin: 0 0 32px 0;
      text-align: center;
    }
    .comp-impact-stats .card {
      background: #ffffff;
      border-radius: 16px;
      padding: 32px;
    }
    .comp-impact-stats .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
      margin-bottom: 24px;
    }
    @

---

## Page: Tablet-Light.Png

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** mobile-responsive, sticky-bar, logo
- **Reusability:** high

```html
<div class="comp-header">
  <style>
    .comp-header {
      --bg-color: #ffffff;
      --border-color: #eaecf4;
      --icon-color: #222633;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      border-bottom: 1px solid var(--border-color);
      padding: 16px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .comp-header .menu-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .comp-header .menu-btn span {
      display: block;
      width: 20px;
      height: 2px;
      background-color: var(--icon-color);
    }
    .comp-header .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      color: #ff9133; /* Brand orange */
      font-weight: 700;
      font-size: 20px;
      letter-spacing: -0.5px;
    }
    .comp-header .logo svg {
      width: 24px;
      height: 24px;
    }
    .comp-header .logo-text {
      color: #222633;
    }
    .comp-header .spacer {
      width: 36px; /* Balance the flex layout */
    }
  </style>
  <button class="menu-btn" aria-label="Open menu">
    <span></span>
    <span></span>
    <span></span>
  </button>
  <a href="#" class="logo">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L2 12h7v8l10-10h-7V2z"/>
    </svg>
    <span>[Company]<span class="logo-text">Name</span></span>
  </a>
  <div class="spacer"></div>
</div>
```

### Hero Carousel Section
- **Category:** Hero Carousel
- **Position:** above fold
- **Conversion Function:** direct-response, education
- **Tags:** carousel, cards, cta-button
- **Reusability:** medium

```html
<div class="comp-hero-carousel">
  <style>
    .comp-hero-carousel {
      --text-main: #222633;
      --text-light: #ffffff;
      --primary-btn: #2e46b9;
      --bg-color: #ffffff;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 40px 0 24px;
      text-align: center;
      overflow: hidden;
    }
    .comp-hero-carousel h1 {
      font-size: 30px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 32px;
      padding: 0 24px;
    }
    .comp-hero-carousel .carousel-container {
      display: flex;
      gap: 16px;
      padding: 0 24px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scrollbar-width: none; /* Firefox */
    }
    .comp-hero-carousel .carousel-container::-webkit-scrollbar {
      display: none; /* Chrome/Safari */
    }
    .comp-hero-carousel .card {
      flex: 0 0 85%;
      max-width: 400px;
      height: 480px;
      border-radius: 16px;
      position: relative;
      scroll-snap-align: center;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      text-align: left;
      background-color: #e0e0e0; /* Fallback */
    }
    .comp-hero-carousel .card-bg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 1;
    }
    .comp-hero-carousel .card-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(0,0,0,0.8) 100%);
      z-index: 2;
    }
    .comp-hero-carousel .card-content {
      position: relative;
      z-index: 3;
      padding: 32px;
      color: var(--text-light);
    }
    .comp-hero-carousel .card h2 {
      font-size: 32px;
      font-weight: 600;
      line-height: 1.2;
      margin: 0 0 12px;
    }
    .comp-hero-carousel .card p {
      font-size: 16px;
      line-height: 1.5;
      margin: 0 0 24px;
      opacity: 0.9;
    }
    .comp-hero-carousel .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background-color: var(--primary-btn);
      color: var(--text-light);
      padding: 12px 24px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.2s;
    }
    .comp-hero-carousel .pagination {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 12px;
      margin-top: 24px;
    }
    .comp-hero-carousel .dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background-color: #c8dfff;
    }
    .comp-hero-carousel .dot.active {
      background-color: var(--primary-btn);
    }
    .comp-hero-carousel .nav-arrow {
      background: none;
      border: none;
      color: var(--primary-btn);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 4px;
    }
    .comp-hero-carousel .nav-arrow svg {
      width: 20px;
      height: 20px;
    }
  </style>
  
  <h1>Power your home, your way</h1>
  
  <div class="carousel-container">
    <!-- Partial Card (Left) -->
    <div class="card" style="flex: 0 0 10%;">
      <img src="/images/placeholder-solar.jpg" alt="Solar" class="card-bg" style="object-position: right;">
      <div class="card-overlay"></div>
    </div>
    
    <!-- Main Active Card -->
    <div class="card">
      <img src="/images/placeholder-battery.jpg" alt="Backup power" class="card-bg">
      <div class="card-overlay"></div>
      <div class="card-content">
        <h2>Backup power<br>for when it<br>matters most.</h2>
        <p>Store energy and keep your home running during outages.</p>
        <a href="#" class="btn">
          Get started
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>
    </div>
    
    <!-- Partial Card (Right) -->
    <div class="card" style="flex: 0 0 10%;">
      <img src="/images/placeholder-heatpump.jpg" alt="Heat pump" class="card-bg" style="object-position: left;">
      <div class="card-overlay"></div>
    </div>
  </div>
  
  <div class="pagination">
    <button class="nav-arrow" aria-label="Previous">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
    </button>
    <div class="dot active"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <div class="dot"></div>
    <button class="nav-arrow" aria-label="Next">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
    </button>
  </div>
</div>
```

### Feature Section: Solar Shopping
- **Category:** Service Feature
- **Position:** mid page
- **Conversion Function:** education, direct-response
- **Tags:** video-thumbnail, text-block, cta-button
- **Reusability:** high

```html
<div class="comp-feature-solar">
  <style>
    .comp-feature-solar {
      --text-main: #222633;
      --text-muted: #555555;
      --primary-btn: #2e46b9;
      --bg-color: #ffffff;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 48px 24px;
    }
    .comp-feature-solar h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 16px;
      line-height: 1.3;
    }
    .comp-feature-solar p {
      font-size: 16px;
      color: var(--text-muted);
      line-height: 1.6;
      margin: 0 0 32px;
    }
    .comp-feature-solar .video-thumb {
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      margin-bottom: 32px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    .comp-feature-solar .video-thumb img {
      width: 100%;
      display: block;
      aspect-ratio: 16/9;
      object-fit: cover;
    }
    .comp-feature-solar .play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background-color: rgba(34, 38, 51, 0.8);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .comp-feature-solar .play-btn svg {
      width: 24px;
      height: 24px;
      fill: #ffffff;
      margin-left: 4px;
    }
    .comp-feature-solar .btn {
      display: inline-block;
      background-color: var(--primary-btn);
      color: #ffffff;
      padding: 14px 28px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      text-align: center;
    }
  </style>
  
  <h2>Simplify your solar shopping experience</h2>
  <p>[Company Name] is the nation's most trusted solar marketplace—connecting homeowners with pre-screened, certified installers. Compare quotes, explore financing options, and choose the right solar installer in your area.</p>
  
  <div class="video-thumb">
    <img src="/images/placeholder-solar-ui.jpg" alt="Solar shopping interface">
    <div class="play-btn">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </div>
  </div>
  
  <a href="#" class="btn">Learn more about solar</a>
</div>
```

### Feature Section: EV Charging
- **Category:** Service Feature
- **Position:** mid page
- **Conversion Function:** education, direct-response
- **Tags:** dark-theme, video-thumbnail, text-block, cta-button
- **Reusability:** high

```html
<div class="comp-feature-ev">
  <style>
    .comp-feature-ev {
      --text-light: #ffffff;
      --text-muted: #dfe1eb;
      --secondary-btn: #ff9d51;
      --bg-dark: #1b1763;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-dark);
      padding: 48px 24px;
      color: var(--text-light);
    }
    .comp-feature-ev h2 {
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 16px;
      line-height: 1.3;
    }
    .comp-feature-ev p {
      font-size: 16px;
      color: var(--text-muted);
      line-height: 1.6;
      margin: 0 0 32px;
    }
    .comp-feature-ev .video-thumb {
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      margin-bottom: 32px;
    }
    .comp-feature-ev .video-thumb img {
      width: 100%;
      display: block;
      aspect-ratio: 16/9;
      object-fit: cover;
    }
    .comp-feature-ev .play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background-color: rgba(34, 38, 51, 0.8);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .comp-feature-ev .play-btn svg {
      width: 24px;
      height: 24px;
      fill: #ffffff;
      margin-left: 4px;
    }
    .comp-feature-ev .btn {
      display: inline-block;
      background-color: var(--secondary-btn);
      color: #222633;
      padding: 14px 28px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      text-align: center;
    }
  </style>
  
  <h2>Charge your EV—faster, safer, smarter—at home</h2>
  <p>[Company Name] partners with [Partner Name]—North America's #1 EV installer and the trusted EV charger installer for leading automakers like BMW, Ford, Audi, and more. Licensed, insured, and vetted electricians deliver expert service you can trust. Discover why [Company Name] and over 770,000 homeowners trust [Partner Name].</p>
  
  <div class="video-thumb">
    <img src="/images/placeholder-ev-charging.jpg" alt="EV Charging installation">
    <div class="play-btn">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </div>
  </div>
  
  <a href="#" class="btn">Learn more about EV charging</a>
</div>
```

### Feature Section: Heat Pumps
- **Category:** Service Feature
- **Position:** mid page
- **Conversion Function:** education, direct-response
- **Tags:** video-thumbnail, text-block, cta-button
- **Reusability:** high

```html
<div class="comp-feature-heat-pumps">
  <style>
    .comp-feature-heat-pumps {
      --text-main: #222633;
      --text-muted: #555555;
      --primary-btn: #2e46b9;
      --bg-color: #ffffff;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 48px 24px;
    }
    .comp-feature-heat-pumps h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 16px;
      line-height: 1.3;
    }
    .comp-feature-heat-pumps p {
      font-size: 16px;
      color: var(--text-muted);
      line-height: 1.6;
      margin: 0 0 32px;
    }
    .comp-feature-heat-pumps .video-thumb {
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      margin-bottom: 32px;
    }
    .comp-feature-heat-pumps .video-thumb img {
      width: 100%;
      display: block;
      aspect-ratio: 16/9;
      object-fit: cover;
    }
    .comp-feature-heat-pumps .play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background-color: rgba(34, 38, 51, 0.8);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .comp-feature-heat-pumps .play-btn svg {
      width: 24px;
      height: 24px;
      fill: #ffffff;
      margin-left: 4px;
    }
    .comp-feature-heat-pumps .btn {
      display: inline-block;
      background-color: var(--primary-btn);
      color: #ffffff;
      padding: 14px 28px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      text-align: center;
    }
  </style>
  
  <h2>Switch to energy-efficient heat pumps</h2>
  <p>Heat and cool your home with high-efficiency heat pumps to slash your energy bills and stay comfortable all year. [Company Name] connects homeowners with pre-screened, certified heat pump installers so you can easily compare your options and confidently make the switch.</p>
  
  <div class="video-thumb">
    <img src="/images/placeholder-heat-pump-living.jpg" alt="Woman relaxing with heat pump">
    <div class="play-btn">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </div>
  </div>
  
  <a href="#" class="btn">Learn more about heat pumps</a>
</div>
```

### Reviews Section
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof, trust-building
- **Tags:** dark-theme, review-card, star-rating
- **Reusability:** medium

```html
<div class="comp-reviews">
  <style>
    .comp-reviews {
      --bg-dark: #2e3b84; /* Adjusted to match screenshot's lighter dark blue */
      --text-light: #ffffff;
      --text-main: #222633;
      --text-muted: #646776;
      --star-color: #ff9d51;
      --btn-color: #ff9d51;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-dark);
      padding: 48px 24px;
      color: var(--text-light);
      text-align: center;
    }
    .comp-reviews h2 {
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 16px;
    }
    .comp-reviews .overall-rating {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-size: 18px;
      margin-bottom: 32px;
    }
    .comp-reviews .stars {
      color: var(--star-color);
      letter-spacing: 2px;
    }
    .comp-reviews .rating-number {
      font-weight: 700;
    }
    .comp-reviews .carousel-wrapper {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 24px;
    }
    .comp-reviews .nav-arrow {
      background: none;
      border: none;
      color: var(--text-light);
      cursor: pointer;
      padding: 8px;
    }
    .comp-reviews .nav-arrow svg {
      width: 24px;
      height: 24px;
    }
    .comp-reviews .review-card {
      background-color: #ffffff;
      color: var(--text-main);
      border-radius: 12px;
      padding: 24px;
      text-align: left;
      flex: 1;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    .comp-reviews .reviewer-info {
      margin-bottom: 12px;
    }
    .comp-reviews .reviewer-name {
      font-weight: 700;
      font-size: 16px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .comp-reviews .reviewer-name .stars {
      font-size: 14px;
      letter-spacing: 1px;
    }
    .comp-reviews .verified {
      font-size: 12px;
      color: var(--text-muted);
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 4px;
    }
    .comp-reviews .verified svg {
      width: 12px;
      height: 12px;
      fill: #00a759;
    }
    .comp-reviews .review-text {
      font-size: 14px;
      line-height: 1.6;
      margin: 0 0 16px;
    }
    .comp-reviews .review-date {
      font-size: 12px;
      color: var(--text-muted);
      text-align: right;
    }
    .comp-reviews .reviews-logo {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 32px;
      opacity: 0.9;
    }
    .comp-reviews .btn {
      display: inline-block;
      background-color: var(--btn-color);
      color: var(--text-main);
      padding: 14px 32px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
    }
  </style>
  
  <h2>An unmatched customer experience</h2>
  <div class="overall-rating">
    <span>Excellent</span>
    <span class="stars">★★★★★</span>
    <span class="rating-number">4.74</span>
    <span>based on <strong>736</strong> reviews</span>
  </div>
  
  <div class="carousel-wrapper">
    <button class="nav-arrow" aria-label="Previous review">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
    </button>
    
    <div class="review-card">
      <div class="reviewer-info">
        <div class="reviewer-name">
          Peter. <span class="stars">★★★★★</span>
        </div>
        <div class="verified">
          <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
          Verified Customer
        </div>
      </div>
      <p class="review-text">It is a very easy way to get a variety of quotes for your energy needs. Low pressure way to look at different configurations. Would highly recommend to people that are interested in solar.</p>
      <div class="review-date">9 months ago</div>
    </div>
    
    <button class="nav-arrow" aria-label="Next review">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
    </button>
  </div>
  
  <div class="reviews-logo">
    <!-- Placeholder for REVIEWS.io logo -->
    <span style="font-weight: 700; display: flex; align-items: center; gap: 4px;">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 22h20L12 2zm0 4l6 14H6l6-14z"/></svg>
      REVIEWS.io
    </span>
  </div>
  
  <a href="#" class="btn">Get started</a>
</div>
```

### Electrification Guides Section
- **Category:** Content Hub
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** article-list, featured-image
- **Reusability:** medium

```html
<div class="comp-guides">
  <style>
    .comp-guides {
      --text-main: #222633;
      --text-muted: #646776;
      --link-color: #2e46b9;
      --border-color: #eaecf4;
      --bg-color: #ffffff;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 48px 24px;
    }
    .comp-guides h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 32px;
      text-align: center;
    }
    .comp-guides .article-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .comp-guides .article-card {
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .comp-guides .category {
      font-size: 12px;
      font-weight: 700;
      color: var(--text-main);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .comp-guides .article-title {
      font-size: 18px;
      font-weight: 600;
      color: var(--link-color);
      line-height: 1.4;
      text-decoration: none;
    }
    .comp-guides .article-title:hover {
      text-decoration: underline;
    }
    .comp-guides .meta {
      font-size: 12px;
      color: var(--text-muted);
    }
    .comp-guides .featured-image {
      width: 100%;
      border-radius: 8px;
      margin-top: 12px;
      aspect-ratio: 16/9;
      object-fit: cover;
    }
    .comp-guides .explore-link {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: var(--link-color);
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
      margin-top: 32px;
    }
    .comp-guides .explore-link svg {
      width: 16px;
      height: 16px;
    }
  </style>
  
  <h2>Home electrification guides from our expert researchers</h2>
  
  <div class="article-list">
    <!-- Featured Article -->
    <div class="article-card">
      <span class="category">NEWS</span>
      <a href="#" class="article-title">Americans are rushing to install solar and batteries—here's why you should, too</a>
      <div class="meta">Written by: [Author Name] | Apr 13, 2026<br>3 min read</div>
      <img src="/images/placeholder-solar-battery-home.jpg" alt="Modern home with solar and battery" class="featured-image">
    </div>
    
    <!-- List Articles -->
    <div class="article-card">
      <span class="category">BACKUP POWER</span>
      <a href="#" class="article-title">Best solar batteries for your home in 2026</a>
      <div class="meta">Written by: [Author Name], [Author Name] | Apr 29, 2026<br>8 min read</div>
    </div>
    
    <div class="article-card">
      <span class="category">NEWS</span>
      <a href="#" class="article-title">Gas prices jumped 30%. EV drivers barely noticed.</a>
      <div class="meta">Written by: [Author Name] | Apr 21, 2026<br>3 min read</div>
    </div>
    
    <div class="article-card">
      <span class="category">HOME SOLAR</span>
      <a href="#" class="article-title">Solar panel cost in 2026: It may be lower than you think</a>
      <div class="meta">Written by: [Author Name] | Apr 21, 2026<br>7 min read</div>
    </div>
    
    <div class="article-card">
      <span class="category">HEAT PUMPS</span>
      <a href="#" class="article-title">How to maintain your heat pump</a>
      <div class="meta">Written by: [Author Name], [Author Name] | Mar 20, 2026<br>5 min read</div>
    </div>
  </div>
  
  <a href="#" class="explore-link">
    Explore clean energy news
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
  </a>
</div>
```

### Zip Code CTA Section
- **Category:** Lead-Gen Form
- **Position:** lower mid page
- **Conversion Function:** lead-gen, direct-response
- **Tags:** dark-theme, form-input, local-seo
- **Reusability:** high

```html
<div class="comp-zip-cta">
  <style>
    .comp-zip-cta {
      --bg-dark: #1b1763;
      --text-light: #ffffff;
      --btn-color: #ff9d51;
      --input-bg: #ffffff;
      --text-main: #222633;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-dark);
      padding: 48px 24px;
      text-align: center;
      color: var(--text-light);
      margin: 0 24px; /* To match the inset look in the screenshot */
      border-radius: 12px;
    }
    .comp-zip-cta h2 {
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 24px;
      line-height: 1.3;
    }
    .comp-zip-cta .form-group {
      display: flex;
      flex-direction: column;
      gap: 16px;
      max-width: 400px;
      margin: 0 auto;
    }
    .comp-zip-cta .input-wrapper {
      position: relative;
      display: flex;
      align-items: center;
    }
    .comp-zip-cta .input-wrapper svg {
      position: absolute;
      left: 16px;
      width: 20px;
      height: 20px;
      color: #646776;
    }
    .comp-zip-cta input[type="text"] {
      width: 100%;
      padding: 16px 16px 16px 48px;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      color: var(--text-main);
      font-family: inherit;
      box-sizing: border-box;
    }
    .comp-zip-cta .btn {
      background-color: var(--btn-color);
      color: var(--text-main);
      border: none;
      padding: 16px;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      font-family: inherit;
      width: 100%;
    }
    .comp-zip-cta .privacy-note {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-size: 12px;
      margin-top: 16px;
      opacity: 0.9;
    }
    .comp-zip-cta .privacy-note svg {
      width: 14px;
      height: 14px;
    }
    .comp-zip-cta .privacy-note a {
      color: var(--text-light);
      text-decoration: underline;
    }
  </style>
  
  <h2>Start saving with<br>clean home energy</h2>
  
  <div class="form-group">
    <div class="input-wrapper">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
      <input type="text" placeholder="02108" aria-label="Zip code">
    </div>
    <button class="btn">Shop local offers</button>
  </div>
  
  <div class="privacy-note">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
    <span>Your information is safe with us. <a href="#">Privacy policy</a></span>
  </div>
</div>
```

### Featured In Section
- **Category:** Trust Badge Bar
- **Position:** lower mid page
- **Conversion Function:** credibility, trust-building
- **Tags:** logos, light-theme
- **Reusability:** high

```html
<div class="comp-featured-in">
  <style>
    .comp-featured-in {
      --bg-color: #ddedff;
      --text-main: #1b1763;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 48px 24px;
      text-align: center;
      margin-top: 24px;
    }
    .comp-featured-in h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 32px;
    }
    .comp-featured-in .logo-grid {
      display: flex;
      justify-content: center;
      gap: 16px;
      flex-wrap: wrap;
    }
    .comp-featured-in .logo-box {
      background-color: #ffffff;
      border-radius: 8px;
      width: 140px;
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }
  </style>
  
  <h2>As featured in</h2>
  
  <div class="logo-grid">
    <div class="logo-box"></div>
    <div class="logo-box"></div>
    <div class="logo-box"></div>
  </div>
</div>
```

### Impact Stats CTA Section
- **Category:** Call to Action
- **Position:** lower mid page
- **Conversion Function:** social-proof, direct-response
- **Tags:** stats, cta-button
- **Reusability:** medium

```html
<div class="comp-impact-stats">
  <style>
    .comp-impact-stats {
      --bg-color: #878999;
      --text-light: #ffffff;
      --highlight-color: #a7c9ff;
      --btn-color: #ff9d51;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 64px 24px;
      text-align: center;
      color: var(--text-light);
    }
    .comp-impact-stats h2 {
      font-size: 28px;
      font-weight: 600;
      line-height: 1.3;
      margin: 0 0 32px;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
    }
    .comp-impact-stats .highlight {
      color: var(--highlight-color);
    }
    .comp-impact-stats .btn {
      display: inline-block;
      background-color: var(--btn-color);
      color: #222633;
      padding: 14px 32px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
    }
  </style>
  
  <h2>Over <span class="highlight">60,000</span> homeowners have electrified their homes with [Company Name]</h2>
  
  <a href="#" class="btn">Get started</a>
</div>
```

### Clean Energy Future Section
- **Category:** Stats Grid
- **Position:** lower mid page
- **Conversion Function:** credibility, education
- **Tags:** dark-theme, grid, stats
- **Reusability:** medium

```html
<div class="comp-clean-energy-future">
  <style>
    .comp-clean-energy-future {
      --bg-dark: #2e3b84; /* Matching the reviews section dark blue */
      --text-light: #ffffff;
      --text-main: #222633;
      --text-muted: #555555;
      --link-color: #2e46b9;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-dark);
      padding: 48px 24px;
      color: var(--text-light);
    }
    .comp-clean-energy-future h2 {
      font-size: 20px;
      font-weight: 600;
      margin: 0 0 24px;
    }
    .comp-clean-energy-future .stats-card {
      background-color: #ffffff;
      border-radius: 12px;
      padding: 32px 24px;
      color: var(--text-main);
    }
    .comp-clean-energy-future .stats-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
      margin-bottom: 24px;
    }
    @media (min-width: 600px) {
      .comp-clean-energy-future .stats-grid {
        grid-template-columns: 1fr 1fr;
        gap: 32px;
      }
      .comp-clean-energy-future .stat-item:nth-child(odd) {
        border-right: 1px solid #eaecf4;
        padding-right: 16px;
      }
    }
    .comp-clean-energy-future .stat-item {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .comp-clean-energy-future .stat-value {
      font-size: 24px;
      font-weight: 600;
    }
    .comp-clean-energy-future .stat-label {
      font-size: 14px;
      color: var(--text-muted);
      line-height: 1.4;
    }
    .comp-clean-energy-future .disclaimer {
      font-size: 12px;
      color: var(--text-muted);
      margin-bottom: 24px;
      font-style: italic;
    }
    .comp-clean-energy-future .link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--link-color);
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
    }
    .comp-clean-energy-future .link svg {
      width: 16px;
      height: 16px;
    }
  </style>
  
  <h2>Building our clean energy future</h2>
  
  <div class="stats-card">
    <div class="stats-grid">
      <div class="stat-item">
        <span class="stat-value">763 GWh</span>
        <span class="stat-label">Of electricity produced every year</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">24 million+</span>
        <span class="stat-label">Equivalent number of trees planted*</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">3 million+</span>
        <span class="stat-label">Equivalent gas cars removed *</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">13 million+</span>
        <span class="stat-label">Tons of offset CO2 emissions*</span>
      </div>
    </div>
    
    <div class="disclaimer">*based on 25-year environmental offset estimates</div>
    
    <a href="#" class="link">
      Our mission and values
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>
  </div>
</div>
```

### Trusted By Section
- **Category:** Trust Badge Grid
- **Position:** lower mid page
- **Conversion Function:** credibility, trust-building
- **Tags:** logos, grid
- **Reusability:** high

```html
<div class="comp-trusted-by">
  <style>
    .comp-trusted-by {
      --bg-color: #ffffff;
      --text-main: #222633;
      --text-muted: #555555;
      --primary-btn: #2e46b9;
      --border-color: #eaecf4;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 48px 24px;
    }
    .comp-trusted-by h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 16px;
    }
    .comp-trusted-by p {
      font-size: 16px;
      color: var(--text-muted);
      line-height: 1.6;
      margin: 0 0 24px;
    }
    .comp-trusted-by .btn {
      display: inline-block;
      background-color: var(--primary-btn);
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      margin-bottom: 40px;
    }
    .comp-trusted-by .logo-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
    }
    .comp-trusted-by .logo-box {
      border: 1px solid var(--border-color);
      border-radius: 8px;
      aspect-ratio: 3/2;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  </style>
  
  <h2>Trusted by</h2>
  <p>We partner with visionary organizations, including top utilities, trade organizations, government entities, and corporations, to make clean energy solutions available to their constituents.</p>
  
  <a href="#" class="btn">Partner with us</a>
  
  <div class="logo-grid">
    <div class="logo-box"></div>
    <div class="logo-box"></div>
    <div class="logo-box"></div>
    <div class="logo-box"></div>
    <div class="logo-box"></div>
    <div class="logo-box"></div>
    <div class="logo-box"></div>
    <div class="logo-box"></div>
    <div class="logo-box"></div>
  </div>
</div>
```

### Footer Section
- **Category:** Footer
- **Position:** bottom
- **Conversion Function:** navigation, credibility
- **Tags:** dark-theme, links, social-icons
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-dark: #1b1763;
      --text-light: #ffffff;
      --text-muted: #a7c9ff; /* Light blue for secondary text */
      --border-color: rgba(255,255,255,0.1);
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 48px 24px 24px;
    }
    .comp-footer .top-section {
      margin-bottom: 48px;
    }
    .comp-footer h2 {
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 16px;
      line-height: 1.3;
    }
    .comp-footer p {
      font-size: 14px;
      line-height: 1.6;
      color: var(--text-light);
      opacity: 0.9;
    }
    .comp-footer .links-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 32px 16px;
      margin-bottom: 48px;
    }
    @media (min-width: 600px) {
      .comp-footer .links-grid {
        grid-template-columns: repeat(4, 1fr);
      }
    }
    .comp-footer .link-col h3 {
      font-size: 14px;
      font-weight: 700;
      margin: 0 0 16px;
    }
    .comp-footer .link-col ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .comp-footer .link-col a {
      color: var(--text-light);
      text-decoration: none;
      font-size: 14px;
      opacity: 0.9;
    }
    .comp-footer .link-col a:hover {
      text-decoration: underline;
    }
    .comp-footer .brand-social {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 24px;
      margin-bottom: 32px;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 32px;
    }
    .comp-footer .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #ff9133;
      font-weight: 700;
      font-size: 24px;
      letter-spacing: -0.5px;
    }
    .comp-footer .logo svg {
      width: 28px;
      height: 28px;
    }
    .comp-footer .logo-text {
      color: #ffffff;
    }
    .comp-footer .social-icons {
      display: flex;
      gap: 16px;
    }
    .comp-footer .social-icons a {
      color: var(--text-light);
      background-color: rgba(255,255,255,0.1);
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .comp-footer .social-icons svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }
    .comp-footer .legal {
      font-size: 12px;
      color: var(--text-muted);
      line-height: 1.5;
      margin-bottom: 24px;
    }
    .comp-footer .legal-links {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      font-size: 12px;
      margin-bottom: 24px;
    }
    .comp-footer .legal-links a {
      color: var(--text-muted);
      text-decoration: none;
    }
    .comp-footer .privacy-choices {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-light);
      font-size: 12px;
      text-decoration: none;
      margin-bottom: 24px;
    }
    .comp-footer .privacy-choices svg {
      width: 24px;
      height: 12px;
    }
    .comp-footer .doe-badge {
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 12px;
      color: var(--text-main);
      background-color: #e6f0ff; /* Light blue background for the badge area */
      padding: 16px;
      margin: 0 -24px -24px; /* Extend to edges */
    }
    .comp-footer .doe-badge img {
      height: 24px;
      width: auto;
      align-self: flex-start;
    }
  </style>
  
  <div class="top-section">
    <h2>Make an impact.<br>It's never been easier.</h2>
    <p>We developed our one-of-a-kind marketplace with funding from the U.S. Department of Energy to make clean home energy solutions affordable and accessible to all.</p>
  </div>
  
  <div class="links-grid">
    <div class="link-col">
      <h3>Our offerings</h3>
      <ul>
        <li><a href="#">Home solar</a></li>
        <li><a href="#">Home batteries</a></li>
        <li><a href="#">Heat pumps</a></li>
        <li><a href="#">EV charging</a></li>
        <li><a href="#">Electricity plans</a></li>
        <li><a href="#">Find an electrician</a></li>
      </ul>
    </div>
    <div class="link-col">
      <h3>Resources</h3>
      <ul>
        <li><a href="#">Market intel</a></li>
        <li><a href="#">News</a></li>
        <li><a href="#">Testimonials</a></li>
        <li><a href="#">Newsletter</a></li>
        <li><a href="#">Plugged In YouTube show</a></li>
      </ul>
    </div>
    <div class="link-col">
      <h3>About us</h3>
      <ul>
        <li><a href="#">About us</a></li>
        <li><a href="#">Our Energy Advisors</a></li>
        <li><a href="#">Press</a></li>
        <li><a href="#">Careers</a></li>
        <li><a href="#">Contact us</a></li>
        <li><a href="#">Our editorial team</a></li>
      </ul>
    </div>
    <div class="link-col">
      <h3>Work with us</h3>
      <ul>
        <li><a href="#">Solar & HVAC installers</a></li>
        <li><a href="#">Corporate partners</a></li>
        <li><a href="#">Community programs</a></li>
        <li><a href="#">Utility programs</a></li>
      </ul>
    </div>
  </div>
  
  <div class="brand-social">
    <div class="logo">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M1

---

## Page: Team

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --primary: #2e46b9;
      --secondary: #ff9d51;
      --text-main: #222633;
      --bg: #ffffff;
      --border: #eaecf4;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background: var(--bg);
      border-bottom: 1px solid var(--border);
      padding: 16px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .comp-header-nav-left {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .comp-header-nav-menu-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px;
      color: var(--text-main);
      display: flex;
    }
    .comp-header-nav-logo {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 700;
      font-size: 22px;
      color: var(--primary);
      text-decoration: none;
    }
    .comp-header-nav-links {
      display: none;
    }
    .comp-header-nav-actions {
      display: none;
    }
    
    @media (min-width: 992px) {
      .comp-header-nav-menu-btn { 
        display: none; 
      }
      .comp-header-nav-links {
        display: flex;
        gap: 24px;
      }
      .comp-header-nav-links a {
        text-decoration: none;
        color: var(--text-main);
        font-weight: 600;
        font-size: 14px;
        transition: color 0.2s;
      }
      .comp-header-nav-links a:hover {
        color: var(--primary);
      }
      .comp-header-nav-actions {
        display: flex;
        align-items: center;
      }
      .comp-header-nav-actions a {
        text-decoration: none;
        color: var(--text-main);
        font-weight: 600;
        font-size: 14px;
        display: flex;
        align-items: center;
        gap: 6px;
      }
    }
  </style>
  
  <div class="comp-header-nav-left">
    <button class="comp-header-nav-menu-btn" aria-label="Open menu">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
    </button>
    <a href="#" class="comp-header-nav-logo">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--secondary)"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
      [Company Name]
    </a>
  </div>
  
  <nav class="comp-header-nav-links">
    <a href="#">Home solar</a>
    <a href="#">Home batteries</a>
    <a href="#">Heat pumps</a>
    <a href="#">EV charging</a>
    <a href="#">More projects</a>
    <a href="#">About us</a>
  </nav>
  
  <div class="comp-header-nav-actions">
    <a href="#">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
      Sign in
    </a>
  </div>
</div>
```

```html
<div class="comp-editorial-hero">
  <style>
    .comp-editorial-hero {
      --primary: #2e46b9;
      --text-main: #222633;
      --text-light: #646776;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      padding: 40px 24px;
      max-width: 760px;
      margin: 0 auto;
    }
    .comp-editorial-hero-breadcrumb {
      font-size: 14px;
      color: var(--primary);
      text-decoration: none;
      margin-bottom: 24px;
      display: inline-block;
    }
    .comp-editorial-hero-breadcrumb:hover {
      text-decoration: underline;
    }
    .comp-editorial-hero h1 {
      font-size: 38px;
      font-weight: 500;
      color: var(--text-main);
      margin: 0 0 24px 0;
      line-height: 1.2;
    }
    .comp-editorial-hero p {
      font-size: 16px;
      color: var(--text-main);
      line-height: 1.6;
      margin: 0 0 16px 0;
    }
    .comp-editorial-hero-link {
      font-size: 16px;
      color: var(--primary);
      text-decoration: none;
      font-weight: 500;
      display: inline-block;
      margin-top: 8px;
    }
    .comp-editorial-hero-link:hover {
      text-decoration: underline;
    }
    @media (min-width: 768px) {
      .comp-editorial-hero {
        padding: 64px 24px;
        text-align: center;
      }
      .comp-editorial-hero h1 {
        font-size: 48px;
      }
    }
  </style>
  
  <a href="#" class="comp-editorial-hero-breadcrumb">Home</a>
  <h1>[Company Name] Editorial Team</h1>
  <p>We are clean energy experts, technical writers and journalists dedicated to helping you explore clean energy solutions with deeply-researched, accurate, and unbiased content.</p>
  <p>We make the complex approachable. We make the often-opaque clean energy industry transparent. We help you feel confident making the best choices for you.</p>
  <a href="#" class="comp-editorial-hero-link">[Company Name] Editorial Guidelines</a>
</div>
```

```html
<div class="comp-team-grid">
  <style>
    .comp-team-grid {
      --text-main: #222633;
      --text-light: #646776;
      --bg-avatar: #eaecf4;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      padding: 40px 24px;
      max-width: 1000px;
      margin: 0 auto;
    }
    .comp-team-grid h2 {
      font-size: 30px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 40px 0;
      text-align: center;
    }
    .comp-team-grid-container {
      display: grid;
      grid-template-columns: 1fr;
      gap: 40px;
    }
    .comp-team-member {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 20px;
    }
    .comp-team-member-avatar {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      object-fit: cover;
      background-color: var(--bg-avatar);
    }
    .comp-team-member-info {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .comp-team-member-name {
      font-size: 18px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0;
    }
    .comp-team-member-title {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 8px 0;
    }
    .comp-team-member-bio {
      font-size: 14px;
      color: var(--text-light);
      line-height: 1.6;
      margin: 0;
    }
    
    @media (min-width: 768px) {
      .comp-team-grid h2 {
        text-align: left;
      }
      .comp-team-grid-container {
        grid-template-columns: repeat(2, 1fr);
        gap: 48px 40px;
      }
      .comp-team-member {
        flex-direction: row;
        align-items: flex-start;
        text-align: left;
        gap: 24px;
      }
      .comp-team-member-avatar {
        flex-shrink: 0;
      }
    }
  </style>
  
  <h2>Our experts</h2>
  <div class="comp-team-grid-container">
    <div class="comp-team-member">
      <img src="/images/team-1.jpg" alt="Naman Trivedi" class="comp-team-member-avatar">
      <div class="comp-team-member-info">
        <h3 class="comp-team-member-name">Naman Trivedi</h3>
        <p class="comp-team-member-title">CEO of [Company Name]</p>
        <p class="comp-team-member-bio">Naman is the CEO of [Company Name] and the VP of Home Energy at [Partner Company]. He leads strategy and growth of the U.S. home energy...</p>
      </div>
    </div>
    
    <div class="comp-team-member">
      <img src="/images/team-2.jpg" alt="Emily Walker" class="comp-team-member-avatar">
      <div class="comp-team-member-info">
        <h3 class="comp-team-member-name">Emily Walker</h3>
        <p class="comp-team-member-title">Director of Content & Insights</p>
        <p class="comp-team-member-bio">With over five years of experience in environmental science and clean energy, Emily is an expert in solar, battery, and energy...</p>
      </div>
    </div>
    
    <div class="comp-team-member">
      <img src="/images/team-3.jpg" alt="Kristina Zagame" class="comp-team-member-avatar">
      <div class="comp-team-member-info">
        <h3 class="comp-team-member-name">Kristina Zagame</h3>
        <p class="comp-team-member-title">Senior Writer</p>
        <p class="comp-team-member-bio">Kristina is a multimedia journalist passionate about renewable energy and sustainability. She aims to simplify data and information so...</p>
      </div>
    </div>
    
    <div class="comp-team-member">
      <img src="/images/team-4.jpg" alt="Casey McDevitt" class="comp-team-member-avatar">
      <div class="comp-team-member-info">
        <h3 class="comp-team-member-name">Casey McDevitt</h3>
        <p class="comp-team-member-title">Contributing Writer</p>
        <p class="comp-team-member-bio">Casey is an [Company Name] writer and research analyst covering solar, energy storage, and EV charging. With expertise in residential solar and...</p>
      </div>
    </div>
    
    <div class="comp-team-member">
      <img src="/images/team-5.jpg" alt="Erik Holvik" class="comp-team-member-avatar">
      <div class="comp-team-member-info">
        <h3 class="comp-team-member-name">Erik Holvik</h3>
        <p class="comp-team-member-title">Director of Corporate Development and Strategy</p>
        <p class="comp-team-member-bio">Erik is the Director of Corporate Development and Strategy. He has been with [Company Name] for over 4 years, bringing experience from the trav...</p>
      </div>
    </div>
    
    <div class="comp-team-member">
      <img src="/images/team-6.jpg" alt="Vikram Aggarwal" class="comp-team-member-avatar">
      <div class="comp-team-member-info">
        <h3 class="comp-team-member-name">Vikram Aggarwal</h3>
        <p class="comp-team-member-title">[Company Name] Founder & former CEO</p>
        <p class="comp-team-member-bio">Vikram is the founder of [Company Name] and an authority on all things clean energy and solar. His thought leadership has been featured in...</p>
      </div>
    </div>
  </div>
</div>
```

```html
<div class="comp-resources-grid">
  <style>
    .comp-resources-grid {
      --text-main: #222633;
      --text-light: #646776;
      --border-color: #eaecf4;
      --shadow: rgba(0, 0, 0, 0) 0px 0px 0px 1px, rgb(241, 243, 251) 0px 4px 12px 0px;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      padding: 64px 24px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-resources-grid h2 {
      font-size: 30px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 32px 0;
    }
    .comp-resources-grid-container {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }
    .comp-resource-card {
      border: 1px solid var(--border-color);
      border-radius: 12px;
      overflow: hidden;
      box-shadow: var(--shadow);
      display: flex;
      flex-direction: column;
      text-decoration: none;
      color: inherit;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      background: #ffffff;
    }
    .comp-resource-card:hover {
      transform: translateY(-4px);
      box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 1px, rgb(200, 223, 255) 0px 5px 10px 0px;
    }
    .comp-resource-card-img {
      height: 180px;
      background-color: #f0f0f0;
      display: flex;
      align-items: center;
      justify-content: center;
      background-size: cover;
      background-position: center;
    }
    /* Placeholder colors matching the screenshot illustrations */
    .comp-resource-card:nth-child(1) .comp-resource-card-img { background-color: #0077b6; }
    .comp-resource-card:nth-child(2) .comp-resource-card-img { background-color: #90e0ef; }
    .comp-resource-card:nth-child(3) .comp-resource-card-img { background-color: #1b1763; }
    
    .comp-resource-card-content {
      padding: 24px;
      flex-grow: 1;
    }
    .comp-resource-card-title {
      font-size: 20px;
      font-weight: 600;
      color: var(--text-main);
      margin: 0 0 12px 0;
    }
    .comp-resource-card-desc {
      font-size: 14px;
      color: var(--text-light);
      margin: 0;
      line-height: 1.5;
    }
    
    @media (min-width: 768px) {
      .comp-resources-grid-container {
        grid-template-columns: repeat(3, 1fr);
      }
    }
  </style>
  
  <h2>Other resources</h2>
  <div class="comp-resources-grid-container">
    <a href="#" class="comp-resource-card">
      <div class="comp-resource-card-img" style="background-image: url('/images/resource-1-bg.jpg');"></div>
      <div class="comp-resource-card-content">
        <h3 class="comp-resource-card-title">Editorial guidelines</h3>
        <p class="comp-resource-card-desc">Committed to providing you with accurate and objective info.</p>
      </div>
    </a>
    
    <a href="#" class="comp-resource-card">
      <div class="comp-resource-card-img" style="background-image: url('/images/resource-2-bg.jpg');"></div>
      <div class="comp-resource-card-content">
        <h3 class="comp-resource-card-title">About us</h3>
        <p class="comp-resource-card-desc">Why [Company Name]?</p>
      </div>
    </a>
    
    <a href="#" class="comp-resource-card">
      <div class="comp-resource-card-img" style="background-image: url('/images/resource-3-bg.jpg');"></div>
      <div class="comp-resource-card-content">
        <h3 class="comp-resource-card-title">Market intel</h3>
        <p class="comp-resource-card-desc">Committed to providing you with accurate and objective info.</p>
      </div>
    </a>
  </div>
</div>
```

```html
<div class="comp-footer-cta">
  <style>
    .comp-footer-cta {
      --bg-color: #1b1763;
      --text-color: #ffffff;
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      color: var(--text-color);
      padding: 48px 24px;
    }
    .comp-footer-cta-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .comp-footer-cta-title {
      font-size: 24px;
      font-weight: 600;
      margin: 0;
      line-height: 1.3;
    }
    .comp-footer-cta-text {
      font-size: 16px;
      line-height: 1.5;
      margin: 0;
      opacity: 0.9;
    }
    
    @media (min-width: 768px) {
      .comp-footer-cta-container {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 64px;
      }
      .comp-footer-cta-title {
        flex: 1;
        font-size: 30px;
      }
      .comp-footer-cta-text {
        flex: 1;
      }
    }
  </style>
  
  <div class="comp-footer-cta-container">
    <h2 class="comp-footer-cta-title">Make an impact.<br>It's never been easier.</h2>
    <p class="comp-footer-cta-text">We developed our one-of-a-kind marketplace with funding from the U.S. Department of Energy to make clean home energy solutions affordable and accessible to all.</p>
  </div>
</div>
```

```html
<div class="comp-main-footer">
  <style>
    .comp-main-footer {
      --bg-color: #162676;
      --bg-bottom: #1d3297;
      --text-color: #ffffff;
      --text-muted: rgba(255, 255, 255, 0.7);
      --border-color: rgba(255, 255, 255, 0.1);
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      color: var(--text-color);
    }
    .comp-main-footer-top {
      padding: 64px 24px;
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr;
      gap: 48px;
    }
    .comp-main-footer-brand {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .comp-main-footer-logo {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 24px;
      font-weight: 700;
      color: #ffffff;
      text-decoration: none;
    }
    .comp-main-footer-socials {
      display: flex;
      gap: 16px;
    }
    .comp-main-footer-socials a {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.1);
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
    }
    .comp-main-footer-socials a:hover {
      background: rgba(255, 255, 255, 0.2);
    }
    
    .comp-main-footer-links-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 40px 24px;
    }
    .comp-main-footer-col h4 {
      font-size: 16px;
      font-weight: 600;
      margin: 0 0 20px 0;
    }
    .comp-main-footer-col ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .comp-main-footer-col a {
      color: var(--text-color);
      text-decoration: none;
      font-size: 14px;
      opacity: 0.9;
    }
    .comp-main-footer-col a:hover {
      text-decoration: underline;
    }
    
    .comp-main-footer-bottom {
      background-color: var(--bg-bottom);
      padding: 40px 24px;
    }
    .comp

---

## Page: Terms

<!-- RECONSTRUCTION FAILED: HTTP 400: {
  "error": {
    "code": 400,
    "message": "Unable to process input image. Please retry or report in https://developers.generativeai.google/guide/troubleshooting",
    "status": "INVALID_ARGUMENT"
  }
}
 -->

---

## Page: Wide-Dark.Png

### Header
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** desktop-nav, logo, sign-in
- **Reusability:** high

```html
<div class="comp-header">
  <style>
    .comp-header {
      --primary: #2e46b9;
      --text-dark: #222633;
      --bg-color: #eef5ff;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 20px 0;
      border-bottom: 1px solid rgba(0,0,0,0.05);
    }
    .comp-header .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .comp-header .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 24px;
      font-weight: 700;
      color: var(--text-dark);
      text-decoration: none;
    }
    .comp-header .logo svg {
      width: 32px;
      height: 32px;
      fill: var(--primary);
    }
    .comp-header .nav-links {
      display: flex;
      gap: 24px;
    }
    .comp-header .nav-links a {
      text-decoration: none;
      color: var(--text-dark);
      font-size: 14px;
      font-weight: 500;
      transition: color 0.2s;
    }
    .comp-header .nav-links a:hover {
      color: var(--primary);
    }
    .comp-header .actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .comp-header .sign-in {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      color: var(--text-dark);
      font-size: 14px;
      font-weight: 500;
    }
    .comp-header .sign-in svg {
      width: 18px;
      height: 18px;
    }
    @media (max-width: 992px) {
      .comp-header .nav-links { display: none; }
    }
  </style>
  <header>
    <div class="container">
      <a href="#" class="logo">
        <svg viewBox="0 0 24 24"><path d="M12 2L2 22h20L12 2zm0 4.5l7.5 13.5h-15L12 6.5z"/><path d="M12 10l-3 5h6l-3-5z" fill="#ff9d51"/></svg>
        [Company Name]
      </a>
      <nav class="nav-links">
        <a href="#">Home solar</a>
        <a href="#">Home batteries</a>
        <a href="#">Heat pumps</a>
        <a href="#">EV charging</a>
        <a href="#">More projects</a>
        <a href="#">About us</a>
      </nav>
      <div class="actions">
        <a href="#" class="sign-in">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>
          Sign in
        </a>
      </div>
    </div>
  </header>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen
- **Tags:** zip-code-form, value-prop, background-image
- **Reusability:** high

```html
<div class="comp-hero">
  <style>
    .comp-hero {
      --primary: #2e46b9;
      --text-dark: #222633;
      --bg-color: #eef5ff;
      font-family: system-ui, -apple-system, sans-serif;
      position: relative;
      background: linear-gradient(90deg, var(--bg-color) 0%, var(--bg-color) 50%, transparent 100%), url('https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1920&q=80') center right / cover no-repeat;
      padding: 80px 0 120px;
      min-height: 600px;
      display: flex;
      align-items: center;
    }
    .comp-hero .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      width: 100%;
    }
    .comp-hero .content {
      max-width: 500px;
    }
    .comp-hero h1 {
      font-size: 54px;
      font-weight: 700;
      line-height: 1.1;
      color: var(--text-dark);
      margin: 0 0 20px 0;
    }
    .comp-hero h1 span {
      color: var(--primary);
      display: block;
    }
    .comp-hero p {
      font-size: 18px;
      line-height: 1.5;
      color: #555;
      margin: 0 0 32px 0;
    }
    .comp-hero .form-group {
      display: flex;
      gap: 12px;
      margin-bottom: 16px;
    }
    .comp-hero input {
      flex: 1;
      padding: 16px 20px;
      border: 1px solid #ccc;
      border-radius: 4px;
      font-size: 16px;
    }
    .comp-hero button {
      background-color: var(--primary);
      color: white;
      border: none;
      padding: 16px 32px;
      border-radius: 4px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    .comp-hero button:hover {
      background-color: #1d3297;
    }
    .comp-hero .trust-marks {
      display: flex;
      gap: 16px;
      font-size: 13px;
      color: #666;
    }
    .comp-hero .trust-mark {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .comp-hero .trust-mark svg {
      width: 14px;
      height: 14px;
      fill: #00a759;
    }
    @media (max-width: 768px) {
      .comp-hero {
        background: var(--bg-color);
        padding: 60px 0;
      }
      .comp-hero h1 { font-size: 40px; }
      .comp-hero .form-group { flex-direction: column; }
      .comp-hero .trust-marks { flex-wrap: wrap; }
    }
  </style>
  <div class="container">
    <div class="content">
      <h1>Power your home.<br><span>Save more doing it.</span></h1>
      <p>Solar, EV charging, batteries, electricity plans, and heat pumps all in one place. Compare quotes, get expert installation, and start saving.</p>
      <div class="form-group">
        <input type="text" placeholder="Enter ZIP or address">
        <button>Get your free estimate</button>
      </div>
      <div class="trust-marks">
        <div class="trust-mark">
          <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          No commitment
        </div>
        <div class="trust-mark">
          <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          No spam
        </div>
        <div class="trust-mark">
          <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          Takes 2 minutes
        </div>
      </div>
    </div>
  </div>
</div>
```

### Stats Bar
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** statistics, credibility
- **Reusability:** high

```html
<div class="comp-stats-bar">
  <style>
    .comp-stats-bar {
      --bg-color: #f8f9fa;
      --text-dark: #222633;
      --text-light: #646776;
      font-family: system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      padding: 40px 0;
      border-bottom: 1px solid #eaeaea;
    }
    .comp-stats-bar .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
      text-align: center;
    }
    .comp-stats-bar .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-stats-bar .stat-value {
      font-size: 38px;
      font-weight: 400;
      color: var(--text-dark);
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .comp-stats-bar .stat-value svg {
      width: 24px;
      height: 24px;
      fill: #1b1763;
    }
    .comp-stats-bar .stat-label {
      font-size: 14px;
      color: var(--text-dark);
      font-weight: 600;
      margin-bottom: 4px;
    }
    .comp-stats-bar .stat-sublabel {
      font-size: 12px;
      color: var(--text-light);
    }
    @media (max-width: 768px) {
      .comp-stats-bar .container {
        grid-template-columns: repeat(2, 1fr);
        gap: 40px 20px;
      }
    }
  </style>
  <div class="container">
    <div class="stat-item">
      <div class="stat-value">181 K+</div>
      <div class="stat-label">Homeowners helped</div>
      <div class="stat-sublabel">across all 50 states and D.C.</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">$1,889</div>
      <div class="stat-label">Avg. solar savings</div>
      <div class="stat-sublabel">by comparing [Company Name] quotes</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">4.9<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg></div>
      <div class="stat-label">Customer rating</div>
      <div class="stat-sublabel">from 1,700+ reviews</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">#20</div>
      <div class="stat-label">Home energy marketplace</div>
      <div class="stat-sublabel">in the U.S.</div>
    </div>
  </div>
</div>
```

### Service Carousel
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** carousel, image-cards, services
- **Reusability:** medium

```html
<div class="comp-service-carousel">
  <style>
    .comp-service-carousel {
      --primary: #2e46b9;
      --text-dark: #222633;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 80px 0;
      background: #fff;
      overflow: hidden;
    }
    .comp-service-carousel h2 {
      text-align: center;
      font-size: 38px;
      font-weight: 600;
      color: var(--text-dark);
      margin-bottom: 40px;
    }
    .comp-service-carousel .carousel-track {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 20px;
      padding: 0 20px;
      max-width: 1400px;
      margin: 0 auto;
    }
    .comp-service-carousel .card {
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      flex: 0 0 220px;
      height: 320px;
      background-size: cover;
      background-position: center;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 24px;
      color: white;
      text-decoration: none;
    }
    .comp-service-carousel .card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 60%);
      z-index: 1;
    }
    .comp-service-carousel .card > * {
      position: relative;
      z-index: 2;
    }
    .comp-service-carousel .card.featured {
      flex: 0 0 380px;
      height: 420px;
    }
    .comp-service-carousel .card h3 {
      font-size: 20px;
      font-weight: 600;
      margin: 0 0 8px 0;
      line-height: 1.2;
    }
    .comp-service-carousel .card.featured h3 {
      font-size: 28px;
    }
    .comp-service-carousel .card p {
      font-size: 14px;
      margin: 0 0 16px 0;
      opacity: 0.9;
      display: none;
    }
    .comp-service-carousel .card.featured p {
      display: block;
    }
    .comp-service-carousel .card .link {
      font-size: 14px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .comp-service-carousel .card.featured .btn {
      background: var(--primary);
      color: white;
      padding: 12px 24px;
      border-radius: 4px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      width: fit-content;
      text-decoration: none;
      font-weight: 600;
    }
    .comp-service-carousel .controls {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-top: 32px;
    }
    .comp-service-carousel .dot {
      width: 8px; height: 8px;
      border-radius: 50%;
      background: #ccc;
    }
    .comp-service-carousel .dot.active {
      background: var(--primary);
    }
    @media (max-width: 1024px) {
      .comp-service-carousel .carousel-track {
        justify-content: flex-start;
        overflow-x: auto;
        padding-bottom: 20px;
      }
    }
  </style>
  <h2>Power your home, your way</h2>
  <div class="carousel-track">
    <a href="#" class="card" style="background-image: url('https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=400&q=80');">
      <h3>Heating +<br>cooling</h3>
      <div class="link">Get started &rarr;</div>
    </a>
    <a href="#" class="card" style="background-image: url('https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=400&q=80');">
      <h3>Electricity<br>plans</h3>
      <div class="link">Get started &rarr;</div>
    </a>
    <div class="card featured" style="background-image: url('https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80');">
      <h3>Lower your electric<br>bills for decades.</h3>
      <p>Compare solar quotes and see long-term savings for your home.</p>
      <a href="#" class="btn">Get started &rarr;</a>
    </div>
    <a href="#" class="card" style="background-image: url('https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=400&q=80');">
      <h3>Home<br>battery</h3>
      <div class="link">Get started &rarr;</div>
    </a>
    <a href="#" class="card" style="background-image: url('https://images.unsplash.com/photo-1593941707882-a5bba14938cb?auto=format&fit=crop&w=400&q=80');">
      <h3>EV<br>charging</h3>
      <div class="link">Get started &rarr;</div>
    </a>
  </div>
  <div class="controls">
    <div class="dot"></div>
    <div class="dot active"></div>
    <div class="dot"></div>
  </div>
</div>
```

### Feature Section 1 (Solar)
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** text-image-split, video-thumbnail
- **Reusability:** high

```html
<div class="comp-feature-solar">
  <style>
    .comp-feature-solar {
      --primary: #2e46b9;
      --text-dark: #222633;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 80px 0;
      background: #fff;
    }
    .comp-feature-solar .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }
    .comp-feature-solar h2 {
      font-size: 38px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 20px 0;
      line-height: 1.2;
    }
    .comp-feature-solar p {
      font-size: 16px;
      line-height: 1.6;
      color: #555;
      margin: 0 0 32px 0;
    }
    .comp-feature-solar .btn {
      display: inline-block;
      background: var(--primary);
      color: white;
      padding: 16px 32px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 600;
      transition: background 0.2s;
    }
    .comp-feature-solar .btn:hover {
      background: #1d3297;
    }
    .comp-feature-solar .image-wrapper {
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 20px 40px rgba(0,0,0,0.1);
    }
    .comp-feature-solar .image-wrapper img {
      width: 100%;
      display: block;
    }
    .comp-feature-solar .play-btn {
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      width: 64px; height: 64px;
      background: rgba(0,0,0,0.6);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 0.2s;
    }
    .comp-feature-solar .play-btn:hover {
      background: rgba(0,0,0,0.8);
    }
    .comp-feature-solar .play-btn svg {
      width: 24px; height: 24px;
      fill: white;
      margin-left: 4px;
    }
    @media (max-width: 768px) {
      .comp-feature-solar .container {
        grid-template-columns: 1fr;
        gap: 40px;
      }
    }
  </style>
  <div class="container">
    <div class="content">
      <h2>Simplify your solar shopping experience</h2>
      <p>[Company Name] is the nation's most trusted solar marketplace—connecting homeowners with pre-screened, certified installers. Compare quotes, explore financing options, and choose the right solar installer in your area.</p>
      <a href="#" class="btn">Learn more about solar</a>
    </div>
    <div class="image-wrapper">
      <img src="https://images.unsplash.com/photo-1508514177221-188b1c77eca2?auto=format&fit=crop&w=800&q=80" alt="Person looking at laptop">
      <div class="play-btn">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
      </div>
    </div>
  </div>
</div>
```

### Feature Section 2 (EV)
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** dark-theme, text-image-split, video-thumbnail
- **Reusability:** high

```html
<div class="comp-feature-ev">
  <style>
    .comp-feature-ev {
      --bg-dark: #1b1763;
      --secondary: #ff9d51;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 80px 0;
      background: var(--bg-dark);
      color: white;
    }
    .comp-feature-ev .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }
    .comp-feature-ev h2 {
      font-size: 38px;
      font-weight: 600;
      margin: 0 0 20px 0;
      line-height: 1.2;
    }
    .comp-feature-ev p {
      font-size: 16px;
      line-height: 1.6;
      color: #eaecf4;
      margin: 0 0 32px 0;
    }
    .comp-feature-ev .btn {
      display: inline-block;
      background: var(--secondary);
      color: #222633;
      padding: 16px 32px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 600;
      transition: opacity 0.2s;
    }
    .comp-feature-ev .btn:hover {
      opacity: 0.9;
    }
    .comp-feature-ev .image-wrapper {
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      order: -1; /* Image on left */
    }
    .comp-feature-ev .image-wrapper img {
      width: 100%;
      display: block;
    }
    .comp-feature-ev .play-btn {
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      width: 64px; height: 64px;
      background: rgba(0,0,0,0.6);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .comp-feature-ev .play-btn svg {
      width: 24px; height: 24px;
      fill: white;
      margin-left: 4px;
    }
    @media (max-width: 768px) {
      .comp-feature-ev .container {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      .comp-feature-ev .image-wrapper { order: 0; }
    }
  </style>
  <div class="container">
    <div class="content">
      <h2>Charge your EV—faster, safer, smarter—at home</h2>
      <p>[Company Name] partners with Qmerit—North America's #1 EV installer and the trusted EV charger installer for leading automakers like BMW, Ford, Audi, and more. Licensed, insured, and vetted electricians deliver expert service you can trust. Discover why [Company Name] and over 770,000 homeowners trust Qmerit.</p>
      <a href="#" class="btn">Learn more about EV charging</a>
    </div>
    <div class="image-wrapper">
      <img src="https://images.unsplash.com/photo-1593941707882-a5bba14938cb?auto=format&fit=crop&w=800&q=80" alt="EV Charging">
      <div class="play-btn">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
      </div>
    </div>
  </div>
</div>
```

### Feature Section 3 (Heat Pumps)
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** text-image-split, video-thumbnail
- **Reusability:** high

```html
<div class="comp-feature-heat">
  <style>
    .comp-feature-heat {
      --primary: #2e46b9;
      --text-dark: #222633;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 80px 0;
      background: #fff;
    }
    .comp-feature-heat .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }
    .comp-feature-heat h2 {
      font-size: 38px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 20px 0;
      line-height: 1.2;
    }
    .comp-feature-heat p {
      font-size: 16px;
      line-height: 1.6;
      color: #555;
      margin: 0 0 32px 0;
    }
    .comp-feature-heat .btn {
      display: inline-block;
      background: var(--primary);
      color: white;
      padding: 16px 32px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 600;
    }
    .comp-feature-heat .image-wrapper {
      position: relative;
      border-radius: 12px;
      overflow: hidden;
    }
    .comp-feature-heat .image-wrapper img {
      width: 100%;
      display: block;
    }
    .comp-feature-heat .play-btn {
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      width: 64px; height: 64px;
      background: rgba(0,0,0,0.6);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .comp-feature-heat .play-btn svg {
      width: 24px; height: 24px;
      fill: white;
      margin-left: 4px;
    }
    @media (max-width: 768px) {
      .comp-feature-heat .container {
        grid-template-columns: 1fr;
        gap: 40px;
      }
    }
  </style>
  <div class="container">
    <div class="content">
      <h2>Switch to energy-efficient heat pumps</h2>
      <p>Heat and cool your home with high-efficiency heat pumps to slash your energy bills and stay comfortable all year. [Company Name] connects homeowners with pre-screened, certified heat pump installers so you can easily compare your options and confidently make the switch.</p>
      <a href="#" class="btn">Learn more about heat pumps</a>
    </div>
    <div class="image-wrapper">
      <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=800&q=80" alt="Woman adjusting thermostat">
      <div class="play-btn">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
      </div>
    </div>
  </div>
</div>
```

### Reviews Section
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** dark-theme, testimonials, star-rating
- **Reusability:** high

```html
<div class="comp-reviews">
  <style>
    .comp-reviews {
      --bg-dark: #1b1763;
      --secondary: #ff9d51;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 80px 0;
      background: var(--bg-dark);
      color: white;
      text-align: center;
    }
    .comp-reviews h2 {
      font-size: 38px;
      font-weight: 600;
      margin: 0 0 16px 0;
    }
    .comp-reviews .subtitle {
      font-size: 16px;
      margin-bottom: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    .comp-reviews .stars {
      display: flex;
      gap: 2px;
    }
    .comp-reviews .stars svg {
      width: 16px; height: 16px;
      fill: var(--secondary);
    }
    .comp-reviews .carousel {
      display: flex;
      gap: 20px;
      overflow-x: auto;
      padding: 0 20px 20px;
      max-width: 1200px;
      margin: 0 auto 40px;
      text-align: left;
    }
    .comp-reviews .card {
      background: white;
      color: #222633;
      padding: 24px;
      border-radius: 8px;
      flex: 0 0 300px;
      display: flex;
      flex-direction: column;
    }
    .comp-reviews .card-header {
      margin-bottom: 12px;
    }
    .comp-reviews .name {
      font-weight: 700;
      font-size: 14px;
      margin-bottom: 4px;
    }
    .comp-reviews .verified {
      font-size: 12px;
      color: #00a759;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .comp-reviews .verified svg {
      width: 12px; height: 12px; fill: currentColor;
    }
    .comp-reviews .text {
      font-size: 14px;
      line-height: 1.5;
      color: #555;
      flex-grow: 1;
      margin-bottom: 16px;
    }
    .comp-reviews .date {
      font-size: 12px;
      color: #888;
      text-align: right;
    }
    .comp-reviews .btn {
      display: inline-block;
      background: var(--secondary);
      color: #222633;
      padding: 16px 32px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 600;
      margin-bottom: 20px;
    }
    .comp-reviews .logo {
      font-size: 14px;
      opacity: 0.8;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
    }
  </style>
  <div class="container">
    <h2>An unmatched customer experience</h2>
    <div class="subtitle">
      Excellent 
      <div class="stars">
        <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      </div>
      4.74 based on 736 reviews
    </div>
    
    <div class="carousel">
      <div class="card">
        <div class="card-header">
          <div class="name">Peter. <span style="color:#ff9d51">★★★★★</span></div>
          <div class="verified"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg> Verified Customer</div>
        </div>
        <div class="text">It is a very easy way to get a variety of quotes for your energy needs. Low pressure way to look at different configurations. Would highly recommend to people that are...</div>
        <div class="date">9 months ago</div>
      </div>
      <div class="card">
        <div class="card-header">
          <div class="name">Julie. <span style="color:#ff9d51">★★★★★</span></div>
          <div class="verified"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg> Verified Customer</div>
        </div>
        <div class="text">Great resource for helping figure out a reliable vendor to work with in our area :)</div>
        <div class="date">9 months ago</div>
      </div>
      <div class="card">
        <div class="card-header">
          <div class="name">Norine. <span style="color:#ff9d51">★★★★★</span></div>
          <div class="verified"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg> Verified Customer</div>
        </div>
        <div class="text">Wow! What a great idea to have a neutral, knowledgeable advisor. The people at [Company Name] are quick to respond and look at the details of the proposals you receive. This impartial...</div>
        <div class="date">9 months ago</div>
      </div>
      <div class="card">
        <div class="card-header">
          <div class="name">Joshua S. <span style="color:#ff9d51">★★★★★</span></div>
          <div class="verified"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg> Verified Customer</div>
        </div>
        <div class="text">Excellent service. The reviews of service providers and equipment are very helpful, the live consultants do a good job of going through the quotes, the website is amazing, just a great...</div>
        <div class="date">10 months ago</div>
      </div>
    </div>
    
    <a href="#" class="btn">Get started</a>
    <div class="logo">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/></svg>
      REVIEWS.io
    </div>
  </div>
</div>
```

### Guides Section
- **Category:** Blog Grid
- **Position:** below fold
- **Conversion Function:** education
- **Tags:** articles, resources
- **Reusability:** medium

```html
<div class="comp-guides">
  <style>
    .comp-guides {
      --primary: #2e46b9;
      --text-dark: #222633;
      font-family: system-ui, -apple-system, sans-serif;
      padding: 80px 0;
      background: #fff;
    }
    .comp-guides .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }
    .comp-guides h2 {
      text-align: center;
      font-size: 38px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 40px 0;
    }
    .comp-guides .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 40px;
    }
    .comp-guides .category {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      color: var(--primary);
      letter-spacing: 1px;
      margin-bottom: 8px;
    }
    .comp-guides .meta {
      font-size: 12px;
      color: #666;
      margin-top: 8px;
    }
    .comp-guides .featured-article h3 {
      font-size: 24px;
      font-weight: 600;
      color: var(--primary);
      margin: 0 0 12px 0;
      line-height: 1.3;
    }
    .comp-guides .featured-article img {
      width: 100%;
      border-radius: 8px;
      margin-top: 20px;
      display: block;
    }
    .comp-guides .article-list {
      display: flex;
      flex-direction: column;
      gap: 32px;
    }
    .comp-guides .article-item h3 {
      font-size: 18px;
      font-weight: 600;
      color: var(--primary);
      margin: 0 0 8px 0;
      line-height: 1.3;
    }
    .comp-guides .explore-link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--primary);
      font-weight: 600;
      text-decoration: none;
      margin-top: 20px;
    }
    @media (max-width: 768px) {
      .comp-guides .grid { grid-template-columns: 1fr; }
    }
  </style>
  <div class="container">
    <h2>Home electrification guides from our expert researchers</h2>
    <div class="grid">
      <div class="featured-article">
        <div class="category">NEWS</div>
        <h3>Americans are rushing to install solar and batteries—here's why you should, too</h3>
        <div class="meta">Written by: Casey McDevitt | Apr 13, 2026<br>3 min read</div>
        <img src="https://images.unsplash.com/photo-1508514177221-188b1c77eca2?auto=format&fit=crop&w=800&q=80" alt="Solar panels on modern house">
      </div>
      <div class="article-list">
        <div class="article-item">
          <div class="category">BACKUP POWER</div>
          <h3>Best solar batteries for your home in 2026</h3>
          <div

---

## Page: Wide-Light.Png

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** desktop-nav, logo, sign-in
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --bg-color: #ffffff;
      --text-color: #222633;
      --hover-color: #2e46b9;
      --font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      font-family: var(--font-family);
      padding: 20px 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #eaecf4;
    }
    
    .comp-header-nav .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 24px;
      font-weight: 700;
      color: #ff9d51;
      text-decoration: none;
    }
    
    .comp-header-nav .logo svg {
      width: 32px;
      height: 32px;
    }
    
    .comp-header-nav .logo-text {
      color: #222633;
    }
    
    .comp-header-nav .nav-links {
      display: flex;
      gap: 32px;
      align-items: center;
    }
    
    .comp-header-nav .nav-link {
      color: var(--text-color);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      transition: color 0.2s;
    }
    
    .comp-header-nav .nav-link:hover {
      color: var(--hover-color);
    }
    
    .comp-header-nav .actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    
    .comp-header-nav .sign-in {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-color);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
    }
    
    .comp-header-nav .sign-in svg {
      width: 20px;
      height: 20px;
    }

    @media (max-width: 992px) {
      .comp-header-nav .nav-links {
        display: none;
      }
    }
  </style>
  
  <a href="#" class="logo">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 22h20L12 2zm0 3.5l7.5 15h-15L12 5.5z"/></svg>
    <span class="logo-text">CompanyLogo</span>
  </a>
  
  <div class="nav-links">
    <a href="#" class="nav-link">Home solar</a>
    <a href="#" class="nav-link">Home batteries</a>
    <a href="#" class="nav-link">Heat pumps</a>
    <a href="#" class="nav-link">EV charging</a>
    <a href="#" class="nav-link">More projects</a>
    <a href="#" class="nav-link">About us</a>
  </div>
  
  <div class="actions">
    <a href="#" class="sign-in">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>
      Sign in
    </a>
  </div>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** lead-gen
- **Tags:** zip-code-form, value-prop, trust-markers
- **Reusability:** high

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --primary: #2e46b9;
      --text-dark: #222633;
      --text-light: #646776;
      --bg-gradient: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
      --font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-family);
      background: var(--bg-gradient);
      display: flex;
      min-height: 600px;
      position: relative;
      overflow: hidden;
    }
    
    .comp-hero-section .content-wrapper {
      flex: 1;
      padding: 80px 40px 80px 10%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      max-width: 600px;
      z-index: 2;
    }
    
    .comp-hero-section h1 {
      font-size: 54px;
      line-height: 1.1;
      color: var(--text-dark);
      margin: 0 0 24px 0;
      font-weight: 400;
    }
    
    .comp-hero-section h1 strong {
      font-weight: 700;
      display: block;
    }
    
    .comp-hero-section p.subtitle {
      font-size: 18px;
      line-height: 1.5;
      color: var(--text-light);
      margin: 0 0 40px 0;
    }
    
    .comp-hero-section .form-group {
      display: flex;
      gap: 12px;
      margin-bottom: 24px;
    }
    
    .comp-hero-section input[type="text"] {
      flex: 1;
      padding: 16px 20px;
      border: 1px solid #dfe1eb;
      border-radius: 8px;
      font-size: 16px;
      outline: none;
    }
    
    .comp-hero-section button {
      background-color: var(--primary);
      color: white;
      border: none;
      border-radius: 8px;
      padding: 16px 32px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    
    .comp-hero-section button:hover {
      background-color: #1d3297;
    }
    
    .comp-hero-section .trust-markers {
      display: flex;
      gap: 24px;
      font-size: 14px;
      color: var(--text-light);
    }
    
    .comp-hero-section .trust-marker {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    
    .comp-hero-section .trust-marker svg {
      width: 16px;
      height: 16px;
      color: #00a759;
    }
    
    .comp-hero-section .image-wrapper {
      flex: 1;
      position: relative;
    }
    
    .comp-hero-section .image-wrapper img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: left center;
      clip-path: polygon(10% 0, 100% 0, 100% 100%, 0 100%);
    }

    .comp-hero-section .price-tag {
      position: absolute;
      top: 40px;
      left: 20%;
      background-color: #ff9d51;
      color: #222633;
      padding: 12px 24px;
      border-radius: 8px;
      font-weight: 700;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    
    .comp-hero-section .price-tag span {
      display: block;
      font-size: 12px;
      font-weight: 400;
    }

    @media (max-width: 992px) {
      .comp-hero-section {
        flex-direction: column;
      }
      .comp-hero-section .content-wrapper {
        padding: 60px 20px;
        max-width: 100%;
      }
      .comp-hero-section .image-wrapper {
        min-height: 400px;
      }
      .comp-hero-section .image-wrapper img {
        clip-path: none;
      }
      .comp-hero-section h1 {
        font-size: 40px;
      }
      .comp-hero-section .form-group {
        flex-direction: column;
      }
    }
  </style>
  
  <div class="content-wrapper">
    <h1>Power your home.<br><strong>Save more doing it.</strong></h1>
    <p class="subtitle">Solar, EV charging, batteries, electricity plans, and heat pumps all in one place. Compare quotes, get expert installation, and start saving.</p>
    
    <div class="form-group">
      <input type="text" placeholder="Enter ZIP or address">
      <button>Get your free estimate</button>
    </div>
    
    <div class="trust-markers">
      <div class="trust-marker">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
        No commitment
      </div>
      <div class="trust-marker">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
        No spam
      </div>
      <div class="trust-marker">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
        Takes 2 minutes
      </div>
    </div>
  </div>
  
  <div class="image-wrapper">
    <div class="price-tag">
      SOLAR
      <div style="font-size: 24px;">$2,419</div>
      <span>est. savings per year</span>
    </div>
    <img src="https://images.unsplash.com/photo-1508514177221-188b1c77eca2?auto=format&fit=crop&q=80&w=1200" alt="House with solar panels">
  </div>
</div>
```

### Stats Bar
- **Category:** Trust Badge Bar
- **Position:** below fold
- **Conversion Function:** social-proof
- **Tags:** statistics, metrics
- **Reusability:** medium

```html
<div class="comp-stats-bar">
  <style>
    .comp-stats-bar {
      --text-dark: #222633;
      --text-light: #646776;
      --border-color: #eaecf4;
      --font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-family);
      display: flex;
      justify-content: center;
      padding: 40px 20px;
      background: #ffffff;
      border-bottom: 1px solid var(--border-color);
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .comp-stats-bar .stat-item {
      flex: 1;
      text-align: center;
      padding: 0 20px;
      border-right: 1px solid var(--border-color);
    }
    
    .comp-stats-bar .stat-item:last-child {
      border-right: none;
    }
    
    .comp-stats-bar .stat-value {
      font-size: 38px;
      font-weight: 400;
      color: var(--text-dark);
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
    }
    
    .comp-stats-bar .stat-value svg {
      width: 24px;
      height: 24px;
      color: #2e46b9;
    }
    
    .comp-stats-bar .stat-label {
      font-size: 14px;
      color: var(--text-light);
      line-height: 1.4;
    }
    
    .comp-stats-bar .stat-label strong {
      color: var(--text-dark);
      display: block;
      font-weight: 600;
    }

    @media (max-width: 768px) {
      .comp-stats-bar {
        flex-wrap: wrap;
        gap: 32px 0;
      }
      .comp-stats-bar .stat-item {
        flex: 0 0 50%;
        border-right: none;
      }
      .comp-stats-bar .stat-item:nth-child(odd) {
        border-right: 1px solid var(--border-color);
      }
    }
  </style>
  
  <div class="stat-item">
    <div class="stat-value">79 K+</div>
    <div class="stat-label"><strong>Homeowners helped</strong>across all 50 states and D.C.</div>
  </div>
  
  <div class="stat-item">
    <div class="stat-value">$826</div>
    <div class="stat-label"><strong>Avg. solar savings</strong>by comparing quotes</div>
  </div>
  
  <div class="stat-item">
    <div class="stat-value">
      0.4
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
    </div>
    <div class="stat-label"><strong>Customer rating</strong>from 1,700+ reviews</div>
  </div>
  
  <div class="stat-item">
    <div class="stat-value">#23</div>
    <div class="stat-label"><strong>Home energy marketplace</strong>in the U.S.</div>
  </div>
</div>
```

### Service Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** image-cards, services
- **Reusability:** high

```html
<div class="comp-service-grid">
  <style>
    .comp-service-grid {
      --text-dark: #222633;
      --font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-family);
      padding: 80px 20px;
      max-width: 1200px;
      margin: 0 auto;
      text-align: center;
    }
    
    .comp-service-grid h2 {
      font-size: 38px;
      font-weight: 600;
      color: var(--text-dark);
      margin-bottom: 48px;
    }
    
    .comp-service-grid .grid-container {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
    }
    
    .comp-service-grid .card {
      position: relative;
      border-radius: 16px;
      overflow: hidden;
      height: 400px;
      text-align: left;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 32px 24px;
      text-decoration: none;
      color: white;
    }
    
    .comp-service-grid .card img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 1;
      transition: transform 0.3s ease;
    }
    
    .comp-service-grid .card:hover img {
      transform: scale(1.05);
    }
    
    .comp-service-grid .card::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 70%;
      background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%);
      z-index: 2;
    }
    
    .comp-service-grid .card-content {
      position: relative;
      z-index: 3;
    }
    
    .comp-service-grid .card h3 {
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 8px 0;
      line-height: 1.2;
    }
    
    .comp-service-grid .card p {
      font-size: 14px;
      margin: 0 0 16px 0;
      opacity: 0.9;
      display: none; /* Hidden on smaller cards by default */
    }
    
    .comp-service-grid .card.featured {
      grid-column: span 2;
    }
    
    .comp-service-grid .card.featured p {
      display: block;
    }
    
    .comp-service-grid .get-started {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      font-weight: 600;
    }
    
    .comp-service-grid .card.featured .get-started {
      background: #2e46b9;
      padding: 12px 24px;
      border-radius: 8px;
      margin-top: 8px;
    }

    @media (max-width: 992px) {
      .comp-service-grid .grid-container {
        grid-template-columns: repeat(2, 1fr);
      }
      .comp-service-grid .card.featured {
        grid-column: span 2;
      }
    }
    
    @media (max-width: 576px) {
      .comp-service-grid .grid-container {
        grid-template-columns: 1fr;
      }
      .comp-service-grid .card.featured {
        grid-column: span 1;
      }
    }
  </style>
  
  <h2>Power your home, your way</h2>
  
  <div class="grid-container">
    <a href="#" class="card">
      <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=600" alt="Heating and cooling">
      <div class="card-content">
        <h3>Heating +<br>cooling</h3>
        <div class="get-started">Get started &rarr;</div>
      </div>
    </a>
    
    <a href="#" class="card">
      <img src="https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&q=80&w=600" alt="Electricity plans">
      <div class="card-content">
        <h3>Electricity<br>plans</h3>
        <div class="get-started">Get started &rarr;</div>
      </div>
    </a>
    
    <a href="#" class="card featured">
      <img src="https://images.unsplash.com/photo-1508514177221-188b1c77eca2?auto=format&fit=crop&q=80&w=800" alt="Solar panels on house">
      <div class="card-content">
        <h3>Lower your electric<br>bills for decades.</h3>
        <p>Compare solar quotes and see long-term savings for your home.</p>
        <div class="get-started">Get started &rarr;</div>
      </div>
    </a>
    
    <a href="#" class="card">
      <img src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=600" alt="EV charging">
      <div class="card-content">
        <h3>EV<br>charging</h3>
        <div class="get-started">Get started &rarr;</div>
      </div>
    </a>
  </div>
</div>
```

### Feature Section (Light)
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** text-image-split, video-thumbnail
- **Reusability:** high

```html
<div class="comp-feature-light">
  <style>
    .comp-feature-light {
      --primary: #2e46b9;
      --text-dark: #222633;
      --text-light: #646776;
      --font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-family);
      padding: 80px 20px;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 64px;
    }
    
    .comp-feature-light .content {
      flex: 1;
    }
    
    .comp-feature-light h2 {
      font-size: 38px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 24px 0;
      line-height: 1.2;
    }
    
    .comp-feature-light p {
      font-size: 18px;
      color: var(--text-light);
      line-height: 1.6;
      margin: 0 0 32px 0;
    }
    
    .comp-feature-light .btn {
      display: inline-block;
      background-color: var(--primary);
      color: white;
      padding: 16px 32px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      transition: background-color 0.2s;
    }
    
    .comp-feature-light .btn:hover {
      background-color: #1d3297;
    }
    
    .comp-feature-light .media {
      flex: 1;
      position: relative;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 20px 40px rgba(0,0,0,0.1);
    }
    
    .comp-feature-light .media img {
      width: 100%;
      height: auto;
      display: block;
    }
    
    .comp-feature-light .play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background: rgba(0,0,0,0.6);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      cursor: pointer;
      transition: background 0.2s;
    }
    
    .comp-feature-light .play-btn:hover {
      background: rgba(0,0,0,0.8);
    }
    
    .comp-feature-light .play-btn svg {
      width: 24px;
      height: 24px;
      margin-left: 4px;
    }

    @media (max-width: 992px) {
      .comp-feature-light {
        flex-direction: column;
        text-align: center;
        gap: 40px;
      }
    }
  </style>
  
  <div class="content">
    <h2>Simplify your solar shopping experience</h2>
    <p>CompanyName is the nation's most trusted solar marketplace—connecting homeowners with pre-screened, certified installers. Compare quotes, explore financing options, and choose the right solar installer in your area.</p>
    <a href="#" class="btn">Learn more about solar</a>
  </div>
  
  <div class="media">
    <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800" alt="Solar shopping dashboard">
    <div class="play-btn">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
    </div>
  </div>
</div>
```

### Feature Section (Dark)
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** dark-theme, text-image-split
- **Reusability:** high

```html
<div class="comp-feature-dark">
  <style>
    .comp-feature-dark {
      --bg-color: #1b1763;
      --text-color: #ffffff;
      --btn-color: #ff9d51;
      --font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      font-family: var(--font-family);
      padding: 80px 20px;
    }
    
    .comp-feature-dark .container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 64px;
      flex-direction: row-reverse;
    }
    
    .comp-feature-dark .content {
      flex: 1;
      color: var(--text-color);
    }
    
    .comp-feature-dark h2 {
      font-size: 38px;
      font-weight: 600;
      margin: 0 0 24px 0;
      line-height: 1.2;
    }
    
    .comp-feature-dark p {
      font-size: 18px;
      line-height: 1.6;
      margin: 0 0 32px 0;
      opacity: 0.9;
    }
    
    .comp-feature-dark .btn {
      display: inline-block;
      background-color: var(--btn-color);
      color: #222633;
      padding: 16px 32px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      transition: opacity 0.2s;
    }
    
    .comp-feature-dark .btn:hover {
      opacity: 0.9;
    }
    
    .comp-feature-dark .media {
      flex: 1;
      position: relative;
      border-radius: 16px;
      overflow: hidden;
    }
    
    .comp-feature-dark .media img {
      width: 100%;
      height: auto;
      display: block;
    }
    
    .comp-feature-dark .play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background: rgba(0,0,0,0.6);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      cursor: pointer;
    }
    
    .comp-feature-dark .play-btn svg {
      width: 24px;
      height: 24px;
      margin-left: 4px;
    }

    @media (max-width: 992px) {
      .comp-feature-dark .container {
        flex-direction: column;
        text-align: center;
        gap: 40px;
      }
    }
  </style>
  
  <div class="container">
    <div class="content">
      <h2>Charge your EV—faster, safer, smarter—at home</h2>
      <p>CompanyName partners with Qmerit—North America's #1 EV installer and the trusted EV charger installer for leading automakers like BMW, Ford, Audi, and more. Licensed, insured, and vetted electricians deliver expert service you can trust. Discover why CompanyName and over 770,000 homeowners trust Qmerit.</p>
      <a href="#" class="btn">Learn more about EV charging</a>
    </div>
    
    <div class="media">
      <img src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800" alt="EV Charging at home">
      <div class="play-btn">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
      </div>
    </div>
  </div>
</div>
```

### Feature Section (Heat Pumps)
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** text-image-split
- **Reusability:** high

```html
<div class="comp-feature-heat">
  <style>
    .comp-feature-heat {
      --primary: #2e46b9;
      --text-dark: #222633;
      --text-light: #646776;
      --font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-family);
      padding: 80px 20px;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 64px;
    }
    
    .comp-feature-heat .content {
      flex: 1;
    }
    
    .comp-feature-heat h2 {
      font-size: 38px;
      font-weight: 600;
      color: var(--text-dark);
      margin: 0 0 24px 0;
      line-height: 1.2;
    }
    
    .comp-feature-heat p {
      font-size: 18px;
      color: var(--text-light);
      line-height: 1.6;
      margin: 0 0 32px 0;
    }
    
    .comp-feature-heat .btn {
      display: inline-block;
      background-color: var(--primary);
      color: white;
      padding: 16px 32px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
    }
    
    .comp-feature-heat .media {
      flex: 1;
      position: relative;
      border-radius: 16px;
      overflow: hidden;
    }
    
    .comp-feature-heat .media img {
      width: 100%;
      height: auto;
      display: block;
    }
    
    .comp-feature-heat .play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 64px;
      height: 64px;
      background: rgba(0,0,0,0.6);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      cursor: pointer;
    }
    
    .comp-feature-heat .play-btn svg {
      width: 24px;
      height: 24px;
      margin-left: 4px;
    }

    @media (max-width: 992px) {
      .comp-feature-heat {
        flex-direction: column;
        text-align: center;
        gap: 40px;
      }
    }
  </style>
  
  <div class="content">
    <h2>Switch to energy-efficient heat pumps</h2>
    <p>Heat and cool your home with high-efficiency heat pumps to slash your energy bills and stay comfortable all year. CompanyName connects homeowners with pre-screened, certified heat pump installers so you can easily compare your options and confidently make the switch.</p>
    <a href="#" class="btn">Learn more about heat pumps</a>
  </div>
  
  <div class="media">
    <img src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=800" alt="Person using heat pump remote">
    <div class="play-btn">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
    </div>
  </div>
</div>
```

### Testimonials Carousel
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** dark-theme, reviews, stars
- **Reusability:** high

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-color: #1b1763;
      --text-color: #ffffff;
      --card-bg: #ffffff;
      --card-text: #222633;
      --star-color: #ff9d51;
      --font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      font-family: var(--font-family);
      padding: 80px 20px;
      text-align: center;
    }
    
    .comp-testimonials h2 {
      font-size: 38px;
      font-weight: 600;
      color: var(--text-color);
      margin: 0 0 16px 0;
    }
    
    .comp-testimonials .rating-summary {
      color: var(--text-color);
      font-size: 16px;
      margin-bottom: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    
    .comp-testimonials .stars {
      color: var(--star-color);
      display: flex;
      gap: 2px;
    }
    
    .comp-testimonials .stars svg {
      width: 16px;
      height: 16px;
    }
    
    .comp-testimonials .carousel {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
      position: relative;
    }
    
    .comp-testimonials .card {
      background: var(--card-bg);
      border-radius: 12px;
      padding: 24px;
      text-align: left;
      color: var(--card-text);
      display: flex;
      flex-direction: column;
    }
    
    .comp-testimonials .card-header {
      margin-bottom: 16px;
    }
    
    .comp-testimonials .reviewer-name {
      font-weight: 700;
      font-size: 16px;
      margin-bottom: 4px;
    }
    
    .comp-testimonials .verified {
      font-size: 12px;
      color: #00a759;
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 4px;
    }
    
    .comp-testimonials .verified svg {
      width: 12px;
      height: 12px;
    }
    
    .comp-testimonials .review-text {
      font-size: 14px;
      line-height: 1.6;
      flex: 1;
      color: #555555;
    }
    
    .comp-testimonials .review-date {
      font-size: 12px;
      color: #878999;
      margin-top: 16px;
      text-align: right;
    }
    
    .comp-testimonials .btn {
      display: inline-block;
      background-color: #ff9d51;
      color: #222633;
      padding: 16px 32px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      margin-top: 48px;
    }

    @media (max-width: 992px) {
      .comp-testimonials .carousel {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    
    @media (max-width: 576px) {
      .comp-testimonials .carousel {
        grid-template-columns: 1fr;
      }
    }
  </style>
  
  <h2>An unmatched customer experience</h2>
  <div class="rating-summary">
    Excellent 
    <div class="stars">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
    </div>
    4.74 based on 736 reviews
  </div>
  
  <div class="carousel">
    <div class="card">
      <div class="card-header">
        <div class="reviewer-name">Peter.</div>
        <div class="stars">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        </div>
        <div class="verified"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg> Verified Customer</div>
      </div>
      <div class="review-text">It is a very easy way to get a variety of quotes for your energy needs. Low pressure way to look at different configurations. Would highly recommend to people that are...</div>
      <div class="review-date">9 months ago</div>
    </div>
    
    <div class="card">
      <div class="card-header">
        <div class="reviewer-name">Julie.</div>
        <div class="stars">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        </div>
        <div class="verified"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg> Verified Customer</div>
      </div>
      <div class="review-text">Great resource for helping figure out a reliable vendor to work with in our area :)</div>
      <div class="review-date">9 months ago</div>
    </div>
    
    <div class="card">
      <div class="card-header">
        <div class="reviewer-name">Norine.</div>
        <div class="stars">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        </div>
        <div class="verified"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg> Verified Customer</div>
      </div>
      <div class="review-text">Wow! What a great idea to have a neutral, knowledgeable advisor. The people at CompanyName are quick to respond and look at the details of the proposals you receive. This impartial...</div>
      <div class="review-date">9 months ago</div>
    </div>
    
    <div class="card">
      <div class="card-header">
        <div class="reviewer-name">Joshua S.</div>
        <div class="stars">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        </div>
        <div class="verified"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg> Verified Customer</div>
      </div>
      <div class="review-text">Excellent service. The reviews of service providers and equipment are very helpful, the live consultants do a good job of going through the quotes, the website is amazing, just a great...</div>
      <div class="review-date">10 months ago</div>
    </div>
  </div>
  
  <a href="#" class="btn">Get started</a>
</div>
```

### Guides Section
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** blog-posts, articles
- **Reusability:** medium

```html
<div class="comp-guides">
  <style>
    .comp-guides {
      --text-dark: #222633;
      --text-light: #646776;
      --primary: #2e46b9;
      --font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      
      font-family: var(--font-family);
      padding: 80px 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .comp-guides h2 {
      font-size: 38px;
      font-weight: 600;
      color: var(--text-dark);
      text-align: center;
      margin: 0 0 48px 0;
    }
    
    .comp-guides .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 48px;
    }
    
    .comp-guides .featured-article img {
      width: 100