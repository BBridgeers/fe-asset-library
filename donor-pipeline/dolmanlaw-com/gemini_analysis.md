# Reconstructed assets for dolmanlaw-com (24 pages)

## Page: About

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** hero-image, breadcrumbs, cta-button
- **Reusability:** high

```html
<div class="comp-about-hero">
  <style>
    .comp-about-hero {
      --primary: #c22c24;
      --text-light: #ffffff;
      --font-heading: 'Cinzel', 'Times New Roman', serif;
      --font-body: 'Montserrat', system-ui, sans-serif;
      
      position: relative;
      width: 100%;
      height: 500px;
      background-image: linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.3) 50%, rgba(0, 0, 0, 0.1) 100%), url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2000');
      background-size: cover;
      background-position: center;
      display: flex;
      align-items: flex-end;
      font-family: var(--font-body);
    }

    .comp-about-hero .container {
      width: 100%;
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 24px 40px 24px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      flex-wrap: wrap;
      gap: 24px;
    }

    .comp-about-hero .title-group {
      color: var(--text-light);
    }

    .comp-about-hero h1 {
      font-family: var(--font-heading);
      font-size: clamp(36px, 5vw, 64px);
      font-weight: 300;
      line-height: 1.1;
      margin: 0 0 16px 0;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    .comp-about-hero .breadcrumbs {
      font-size: 14px;
      font-weight: 300;
      opacity: 0.9;
    }

    .comp-about-hero .breadcrumbs a {
      color: var(--text-light);
      text-decoration: none;
    }

    .comp-about-hero .breadcrumbs a:hover {
      text-decoration: underline;
    }

    .comp-about-hero .btn-primary {
      display: inline-flex;
      align-items: center;
      background-color: var(--primary);
      color: var(--text-light);
      text-decoration: none;
      padding: 16px 32px;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      transition: background-color 0.3s ease;
    }

    .comp-about-hero .btn-primary:hover {
      background-color: #a0201a;
    }

    .comp-about-hero .btn-primary svg {
      margin-left: 12px;
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    @media (max-width: 768px) {
      .comp-about-hero {
        height: 400px;
      }
      .comp-about-hero .container {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  </style>

  <div class="container">
    <div class="title-group">
      <h1>ABOUT [COMPANY NAME]</h1>
      <div class="breadcrumbs">
        <a href="#">Home</a> &gt; About [Company Name]
      </div>
    </div>
    <div class="cta-group">
      <a href="#" class="btn-primary">
        BOOK A FREE CONSULTATION
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Founder Story Section
- **Category:** Content Section
- **Position:** mid page
- **Conversion Function:** trust-building, education
- **Tags:** two-column, founder-story, portrait-image
- **Reusability:** medium

```html
<div class="comp-founder-story">
  <style>
    .comp-founder-story {
      --primary: #c22c24;
      --text-dark: #212529;
      --text-gray: #666666;
      --font-heading: 'Cinzel', 'Times New Roman', serif;
      --font-body: 'Montserrat', system-ui, sans-serif;
      
      background-color: #ffffff;
      padding: 100px 24px;
      font-family: var(--font-body);
      color: var(--text-dark);
    }

    .comp-founder-story .container {
      max-width: 1280px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 80px;
    }

    .comp-founder-story h2 {
      font-family: var(--font-heading);
      font-size: clamp(28px, 3vw, 36px);
      font-weight: 400;
      line-height: 1.3;
      margin: 0 0 40px 0;
      color: #152738;
    }

    .comp-founder-story p {
      font-size: 16px;
      line-height: 1.8;
      margin: 0 0 24px 0;
      color: var(--text-gray);
      font-weight: 300;
    }

    .comp-founder-story p strong {
      font-weight: 600;
      color: var(--text-dark);
    }

    .comp-founder-story .decorative-line {
      width: 120px;
      height: 1px;
      background-color: var(--primary);
      margin: 40px 0 40px -40px;
    }

    .comp-founder-story .image-wrapper {
      margin-bottom: 40px;
    }

    .comp-founder-story .image-wrapper img {
      width: 100%;
      height: auto;
      display: block;
      object-fit: cover;
    }

    .comp-founder-story .right-content h3 {
      font-family: var(--font-heading);
      font-size: 24px;
      font-weight: 400;
      line-height: 1.4;
      margin: 0 0 24px 0;
      color: #152738;
    }

    @media (max-width: 992px) {
      .comp-founder-story .container {
        grid-template-columns: 1fr;
        gap: 60px;
      }
      .comp-founder-story .decorative-line {
        margin-left: 0;
      }
    }
  </style>

  <div class="container">
    <div class="left-column">
      <h2>IT'S SUNDAY MORNING, I'M 14, AND WHEN WE ARRIVE, THEY ARE LOADING MY DAD INTO AN AMBULANCE.</h2>
      
      <p>He was delivering newspapers to help make ends meet when a car driven by an older woman plowed into my father's.</p>
      
      <p>Dad hired a lawyer when he was out of the hospital. But he hired one who advertised in the Penny Saver.</p>
      
      <p>The guy was a volume shop who never litigated cases, so he passed my dad's case to another lawyer with a litigation firm. The minute this lawyer came to our house, I, a 14-year-old boy, could see his lack of confidence. I thought to myself, 'If this guy graduated law school, anybody can.'</p>
      
      <p>The amount of money they got for my father was a joke.</p>
      
      <p>I felt awful when I saw my father's deep disappointment and the measly amount, and a thought raced through my mind, <strong>'One day, I'm going to be a lawyer.'</strong></p>
      
      <p>It was a big dream considering my upbringing.</p>
      
      <p>I'm from New York. I'm a latchkey kid. Mom did clerical work. Dad did odd jobs and started training me to box when I was six years old. Money was tight, but we had "three hots and a cot."</p>
      
      <p>Growing up, I had a giant chip on my shoulder. I inherited my father's Napoleonic complex. Kids picked on me because I was small, and my dad taught me to respond like an idiot; he expected me to beat up bullies. In college, I learned what trauma behavior is; there are many moments I wish I could redo.</p>
      
      <div class="decorative-line"></div>
      
      <p>After college, I did a brief stint in Los Angeles as a production assistant. I worked on the Donnie & Marie Show and the movie, Suicide Kings. But quickly, my desire to be a lawyer won out.</p>
      
      <p>After law school, my first job was a baptism by fire. I was an associate for a prominent trial lawyer, and it put me in front of judges regularly, litigating, doing depositions, and trying cases. And in my first three years, I did five jury trials. (Unheard of).</p>
    </div>
    
    <div class="right-column">
      <div class="image-wrapper">
        <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" alt="Portrait of the founder">
      </div>
      <div class="right-content">
        <h3>AND THEN I SPOTTED MY MISSION AND MY NICHE...</h3>
        <p>Now that I was a legal professional, I could see what my dad didn't know when he hired a lawyer. A lot of personal injury law firms are huge advertisers. They're "settlement mills" that get their clients pennies on the dollar. They're not going to take their client's case to trial if necessary. They stick to their path of least resistance. And, they rarely let you speak with your lawyer. They force you to talk to legal assistants. It's poor client treatment.</p>
        <p>The same awful treatment my dad received.</p>
        <p>I also learned insurance companies are bullies. And from my childhood, I know all about bullies.</p>
      </div>
    </div>
  </div>
</div>
```

### Firm History Section
- **Category:** Content Section
- **Position:** mid page
- **Conversion Function:** trust-building, credibility
- **Tags:** two-column, team-image, light-background
- **Reusability:** medium

```html
<div class="comp-firm-history">
  <style>
    .comp-firm-history {
      --bg-light: #f4f4f5;
      --text-dark: #212529;
      --text-gray: #666666;
      --font-heading: 'Cinzel', 'Times New Roman', serif;
      --font-body: 'Montserrat', system-ui, sans-serif;
      
      background-color: var(--bg-light);
      padding: 100px 24px;
      font-family: var(--font-body);
      color: var(--text-dark);
    }

    .comp-firm-history .container {
      max-width: 1280px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 80px;
      align-items: start;
    }

    .comp-firm-history .image-wrapper img {
      width: 100%;
      height: auto;
      display: block;
      object-fit: cover;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .comp-firm-history h2 {
      font-family: var(--font-heading);
      font-size: clamp(28px, 3vw, 36px);
      font-weight: 400;
      line-height: 1.3;
      margin: 0 0 32px 0;
      color: #152738;
    }

    .comp-firm-history h3 {
      font-family: var(--font-heading);
      font-size: 24px;
      font-weight: 400;
      line-height: 1.4;
      margin: 40px 0 24px 0;
      color: #152738;
    }

    .comp-firm-history p {
      font-size: 16px;
      line-height: 1.8;
      margin: 0 0 24px 0;
      color: var(--text-gray);
      font-weight: 300;
    }

    @media (max-width: 992px) {
      .comp-firm-history .container {
        grid-template-columns: 1fr;
        gap: 60px;
      }
      .comp-firm-history .image-wrapper {
        order: -1;
      }
    }
  </style>

  <div class="container">
    <div class="left-column image-wrapper">
      <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=1000" alt="Legal team in office">
    </div>
    
    <div class="right-column">
      <h2>SO, IN 2004, I STARTED MY OWN PRACTICE, TAILORED TO TAKE ON THE INSURANCE BULLIES AND MAXIMIZE MY CLIENTS' COMPENSATION.</h2>
      
      <p>Today, 17 years later, insurance companies know who we are. They don't mess with us. We have a reputation for keeping insurance carriers honest. They know our firm will aggressively litigate our cases and take them to trial if it benefits our client.</p>
      
      <p>(Just like the bullies I faced on the playgrounds, insurance bullies pick on all the Lawyers, except the ones that are willing to go to trial.)</p>
      
      <h3>THAT'S MY STORY.</h3>
      
      <p>And I have a mantra. (It's personal).</p>
      
      <p>"We will be the firm I would personally choose if one of my loved ones or I were in a serious car accident."</p>
      
      <p>On my watch, you will not be treated the awful way they treated my father.</p>
    </div>
  </div>
</div>
```

### Call to Action Banner
- **Category:** Call to Action
- **Position:** below fold
- **Conversion Function:** lead-gen, direct-response
- **Tags:** full-width, red-background, cta-button, phone-number
- **Reusability:** high

```html
<div class="comp-cta-banner">
  <style>
    .comp-cta-banner {
      --primary: #c22c24;
      --text-light: #ffffff;
      --text-dark: #000000;
      --font-heading: 'Cinzel', 'Times New Roman', serif;
      --font-body: 'Montserrat', system-ui, sans-serif;
      
      background-color: var(--primary);
      padding: 80px 24px;
      text-align: left;
      font-family: var(--font-body);
      color: var(--text-light);
    }

    .comp-cta-banner .container {
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .comp-cta-banner h2 {
      font-family: var(--font-heading);
      font-size: clamp(32px, 4vw, 45px);
      font-weight: 400;
      line-height: 1.2;
      margin: 0 0 40px 0;
      letter-spacing: 1px;
    }

    .comp-cta-banner .btn-white {
      display: inline-block;
      background-color: var(--text-light);
      color: var(--text-dark);
      text-decoration: none;
      padding: 18px 40px;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-bottom: 24px;
      transition: background-color 0.3s ease;
    }

    .comp-cta-banner .btn-white:hover {
      background-color: #f0f0f0;
    }

    .comp-cta-banner .phone-text {
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    @media (max-width: 768px) {
      .comp-cta-banner {
        padding: 60px 24px;
        text-align: center;
      }
      .comp-cta-banner .container {
        align-items: center;
      }
    }
  </style>

  <div class="container">
    <h2>BOOK YOUR FREE CONSULTATION OR CALL TODAY!</h2>
    <a href="#" class="btn-white">BOOK YOUR FREE CONSULTATION</a>
    <div class="phone-text">OR CALL US ON 833-552-7274</div>
  </div>
</div>
```

### Dark Footer
- **Category:** Footer
- **Position:** bottom
- **Conversion Function:** navigation, credibility
- **Tags:** dark-theme, social-icons, legal-links
- **Reusability:** high

```html
<div class="comp-footer-dark">
  <style>
    .comp-footer-dark {
      --bg-dark: #081421;
      --text-light: #ffffff;
      --text-muted: #a1a5aa;
      --font-heading: 'Cinzel', 'Times New Roman', serif;
      --font-body: 'Montserrat', system-ui, sans-serif;
      
      background-color: var(--bg-dark);
      padding: 100px 24px 60px 24px;
      font-family: var(--font-body);
      color: var(--text-light);
    }

    .comp-footer-dark .container {
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .comp-footer-dark .brand-title {
      font-family: var(--font-heading);
      font-size: clamp(32px, 4vw, 48px);
      font-weight: 300;
      line-height: 1.2;
      margin: 0 0 80px 0;
      max-width: 600px;
      letter-spacing: 1px;
    }

    .comp-footer-dark .contact-info {
      font-size: 16px;
      font-weight: 300;
      margin-bottom: 40px;
    }

    .comp-footer-dark .contact-info strong {
      font-weight: 600;
    }

    .comp-footer-dark .social-links {
      display: flex;
      gap: 24px;
      margin-bottom: 40px;
    }

    .comp-footer-dark .social-links a {
      color: var(--text-light);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.3s ease;
    }

    .comp-footer-dark .social-links a:hover {
      opacity: 0.7;
    }

    .comp-footer-dark .social-links svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    .comp-footer-dark .legal-bottom {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 16px;
      font-size: 12px;
      color: var(--text-muted);
      font-weight: 300;
    }

    .comp-footer-dark .legal-links {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      align-items: center;
    }

    .comp-footer-dark .legal-links a {
      color: var(--text-muted);
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .comp-footer-dark .legal-links a:hover {
      color: var(--text-light);
    }

    .comp-footer-dark .separator {
      width: 1px;
      height: 12px;
      background-color: var(--text-muted);
      opacity: 0.5;
    }

    @media (max-width: 768px) {
      .comp-footer-dark {
        padding: 60px 24px 40px 24px;
      }
      .comp-footer-dark .brand-title {
        margin-bottom: 40px;
      }
    }
  </style>

  <div class="container">
    <div class="brand-title">
      [COMPANY NAME] GROUP<br>
      ACCIDENT INJURY<br>
      LAWYERS, PA
    </div>
    
    <div class="contact-info">
      <strong>P:</strong> 833-552-7274
    </div>
    
    <div class="social-links">
      <a href="#" aria-label="TikTok"><svg viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg></a>
      <a href="#" aria-label="X"><svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
      <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
      <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg></a>
      <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
      <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg></a>
      <a href="#" aria-label="Pinterest"><svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.63 7.9 6.44 9.34-.09-.79-.17-2 .04-2.87.19-.8 1.22-5.18 1.22-5.18s-.31-.62-.31-1.54c0-1.44.84-2.52 1.88-2.52.88 0 1.31.66 1.31 1.45 0 .89-.57 2.22-.86 3.45-.24 1.03.52 1.87 1.53 1.87 1.84 0 3.25-1.94 3.25-4.74 0-2.48-1.78-4.22-4.33-4.22-2.96 0-4.7 2.22-4.7 4.51 0 .89.34 1.85.77 2.37.08.1.09.19.07.28-.07.28-.22.9-.25 1.02-.04.14-.14.17-.29.1-1.08-.5-1.76-2.07-1.76-3.34 0-2.72 1.98-5.22 5.7-5.22 2.99 0 5.31 2.13 5.31 4.98 0 2.97-1.87 5.36-4.47 5.36-.87 0-1.69-.45-1.97-.99l-.54 2.05c-.19.74-.71 1.66-1.06 2.22A9.95 9.95 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg></a>
    </div>
    
    <div class="legal-bottom">
      <div>© 2026 [Company Name] Group Accident Injury Lawyers, PA. © All Rights Reserved.</div>
      <div class="legal-links">
        <a href="#">Disclaimer</a>
        <div class="separator"></div>
        <a href="#">Privacy Policy</a>
        <div class="separator"></div>
        <a href="#">Your Privacy Choices</a>
        <div class="separator"></div>
        <a href="#">Sitemap</a>
      </div>
    </div>
  </div>
</div>
```

---

## Page: Blog

### Article Hero Section
- **Category:** Hero, Article Header
- **Position:** above fold
- **Conversion Function:** education, trust-building
- **Tags:** article-header, breadcrumbs, author-info, featured-image
- **Reusability:** medium

```html
<div class="comp-article-hero">
  <style>
    .comp-article-hero {
      --bg-red: #c22c24;
      --text-light: #ffffff;
      --text-muted: rgba(255, 255, 255, 0.7);
      --font-heading: 'Montserrat', sans-serif;
      --font-body: 'Arial', sans-serif;
      --spacing-md: 24px;
      --spacing-lg: 48px;
      
      background-color: var(--bg-red);
      color: var(--text-light);
      font-family: var(--font-body);
      padding: 60px 20px 0;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .comp-article-hero__container {
      max-width: 1200px;
      width: 100%;
    }

    .comp-article-hero__meta {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 16px;
      color: var(--text-muted);
    }

    .comp-article-hero__title {
      font-family: var(--font-heading);
      font-size: 48px;
      font-weight: 300;
      line-height: 1.2;
      margin: 0 0 24px 0;
      text-transform: uppercase;
    }

    .comp-article-hero__author {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 40px;
      font-size: 14px;
    }

    .comp-article-hero__author-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: #eee;
      object-fit: cover;
    }

    .comp-article-hero__author-text a {
      color: var(--text-light);
      text-decoration: underline;
      font-weight: bold;
    }

    .comp-article-hero__breadcrumbs {
      font-size: 12px;
      color: var(--text-muted);
      margin-bottom: 40px;
    }

    .comp-article-hero__breadcrumbs a {
      color: var(--text-muted);
      text-decoration: none;
    }

    .comp-article-hero__image-wrapper {
      width: 100%;
      max-width: 1000px;
      margin: 0 auto;
      transform: translateY(40px);
    }

    .comp-article-hero__image {
      width: 100%;
      height: auto;
      display: block;
      box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    }

    @media (max-width: 768px) {
      .comp-article-hero__title {
        font-size: 32px;
      }
      .comp-article-hero__image-wrapper {
        transform: translateY(20px);
      }
    }
  </style>

  <div class="comp-article-hero__container">
    <div class="comp-article-hero__meta">March 15, 2026</div>
    <h1 class="comp-article-hero__title">Product Liability Lawsuit – Settlement & Claims (June 2026)</h1>
    
    <div class="comp-article-hero__author">
      <img src="/images/author-avatar.jpg" alt="Author" class="comp-article-hero__author-avatar" />
      <div class="comp-article-hero__author-text">
        Legally reviewed by <a href="#">Matthew Doe, Esq.</a><br>
        <span style="color: var(--text-muted)">National Trial Attorney - Founding Partner, Law Group</span>
      </div>
    </div>

    <div class="comp-article-hero__breadcrumbs">
      <a href="#">Home</a> » <a href="#">Dangerous Drugs</a> » Product Liability Lawsuit – Settlement & Claims (June 2026)
    </div>
  </div>

  <div class="comp-article-hero__image-wrapper">
    <img src="/images/hero-featured-product.jpg" alt="Featured Product Image" class="comp-article-hero__image" />
  </div>
</div>
```

### Table of Contents
- **Category:** Navigation, Table of Contents
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** toc, anchor-links, gray-box
- **Reusability:** high

```html
<div class="comp-table-of-contents">
  <style>
    .comp-table-of-contents {
      --bg-light: #f4f4f5;
      --text-main: #000000;
      --text-link: #4169e1;
      --font-heading: 'Montserrat', sans-serif;
      --font-body: 'Arial', sans-serif;
      
      background-color: var(--bg-light);
      padding: 30px;
      margin: 40px 0;
      font-family: var(--font-body);
      border-radius: 4px;
    }

    .comp-table-of-contents__title {
      font-family: var(--font-heading);
      font-size: 24px;
      font-weight: 500;
      color: var(--text-link);
      margin: 0 0 20px 0;
      text-transform: uppercase;
    }

    .comp-table-of-contents__list {
      list-style-type: disc;
      padding-left: 20px;
      margin: 0;
    }

    .comp-table-of-contents__list li {
      margin-bottom: 10px;
      line-height: 1.4;
    }

    .comp-table-of-contents__list a {
      color: var(--text-link);
      text-decoration: none;
      font-size: 15px;
    }

    .comp-table-of-contents__list a:hover {
      text-decoration: underline;
    }

    .comp-table-of-contents__sublist {
      list-style-type: circle;
      padding-left: 20px;
      margin-top: 10px;
      margin-bottom: 10px;
    }
  </style>

  <h3 class="comp-table-of-contents__title">Table of Contents</h3>
  <ul class="comp-table-of-contents__list">
    <li><a href="#">What is the Product Lawsuit?</a></li>
    <li><a href="#">How Did the Product Lawsuit Begin?</a></li>
    <li><a href="#">Product Lawsuit Updates – December 2025</a>
      <ul class="comp-table-of-contents__sublist">
        <li><a href="#">March 20, 2026 – New Lawsuits Filed in State Courts</a></li>
        <li><a href="#">February 26, 2026 – Judge Refuses to Dismiss Lawsuit</a></li>
        <li><a href="#">December 1, 2025 – Appellate Court Considers Dismissal</a></li>
      </ul>
    </li>
    <li><a href="#">Health Issues Associated with Product Usage</a></li>
    <li><a href="#">Since Product is Linked to Issues – Do You Have a Claim?</a></li>
    <li><a href="#">Why Choose Our Law Group to be Your Attorneys?</a></li>
    <li><a href="#">Projected Settlement Amounts: How Much Can I Recover?</a></li>
  </ul>
</div>
```

### Accordion Timeline (Lawsuit Updates)
- **Category:** FAQ Accordion, Timeline
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** accordion, timeline, updates, collapsible
- **Reusability:** high

```html
<div class="comp-accordion-timeline">
  <style>
    .comp-accordion-timeline {
      --text-main: #000000;
      --border-color: #e0e0e0;
      --font-heading: 'Montserrat', sans-serif;
      --font-body: 'Times New Roman', serif;
      
      font-family: var(--font-body);
      margin: 40px 0;
    }

    .comp-accordion-timeline__header {
      font-family: var(--font-heading);
      font-size: 30px;
      font-weight: 300;
      text-transform: uppercase;
      margin-bottom: 20px;
      color: var(--text-main);
    }

    .comp-accordion-timeline__intro {
      font-size: 16px;
      line-height: 1.6;
      margin-bottom: 30px;
      color: #333;
    }

    .comp-accordion-timeline__item {
      border-bottom: 1px solid var(--border-color);
    }

    .comp-accordion-timeline__item:first-of-type {
      border-top: 1px solid var(--border-color);
    }

    .comp-accordion-timeline__trigger {
      width: 100%;
      text-align: left;
      background: none;
      border: none;
      padding: 20px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
      font-family: var(--font-heading);
      font-size: 18px;
      font-weight: 500;
      color: var(--text-main);
      text-transform: uppercase;
    }

    .comp-accordion-timeline__icon {
      width: 24px;
      height: 24px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      transition: transform 0.3s ease;
    }

    .comp-accordion-timeline__item.is-open .comp-accordion-timeline__icon {
      transform: rotate(180deg);
    }

    .comp-accordion-timeline__content {
      display: none;
      padding: 0 0 20px 0;
      font-size: 16px;
      line-height: 1.6;
      color: #444;
    }

    .comp-accordion-timeline__item.is-open .comp-accordion-timeline__content {
      display: block;
    }
  </style>

  <h2 class="comp-accordion-timeline__header">Product Lawsuit Updates – December 2025</h2>
  <p class="comp-accordion-timeline__intro">
    Our law firm is closely monitoring the ongoing litigation. Below is a timeline of significant events and updates regarding the consolidated lawsuits. We will continue to update this section as new information becomes available.
  </p>

  <div class="comp-accordion-timeline__list">
    <!-- Open Item -->
    <div class="comp-accordion-timeline__item is-open">
      <button class="comp-accordion-timeline__trigger">
        March 20, 2026 – New Lawsuits Filed in State Courts
        <svg class="comp-accordion-timeline__icon" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </button>
      <div class="comp-accordion-timeline__content">
        <p>Recent filings indicate a shift in strategy as plaintiffs begin filing claims in state courts across Pennsylvania, Florida, and Illinois, bypassing the federal MDL for strategic reasons.</p>
      </div>
    </div>

    <!-- Closed Items -->
    <div class="comp-accordion-timeline__item">
      <button class="comp-accordion-timeline__trigger">
        February 26, 2026 – Judge Refuses to Dismiss Lawsuit Filed by Attorney General
        <svg class="comp-accordion-timeline__icon" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </button>
      <div class="comp-accordion-timeline__content"></div>
    </div>

    <div class="comp-accordion-timeline__item">
      <button class="comp-accordion-timeline__trigger">
        December 1, 2025 – Appellate Court Considers the Lower Court's Dismissal
        <svg class="comp-accordion-timeline__icon" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </button>
      <div class="comp-accordion-timeline__content"></div>
    </div>
    
    <div class="comp-accordion-timeline__item">
      <button class="comp-accordion-timeline__trigger">
        November 1, 2025 – A Glimmer of Hope for the Plaintiffs
        <svg class="comp-accordion-timeline__icon" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </button>
      <div class="comp-accordion-timeline__content"></div>
    </div>
  </div>
</div>
```

### Sidebar Navigation Block
- **Category:** Sidebar, Navigation
- **Position:** right sidebar
- **Conversion Function:** navigation, local-seo
- **Tags:** sidebar-widget, links-list, location-links
- **Reusability:** high

```html
<div class="comp-sidebar-nav">
  <style>
    .comp-sidebar-nav {
      --text-main: #000000;
      --text-link: #333333;
      --font-heading: 'Cinzel', serif;
      --font-body: 'Arial', sans-serif;
      
      margin-bottom: 40px;
      font-family: var(--font-body);
    }

    .comp-sidebar-nav__title {
      font-family: var(--font-heading);
      font-size: 18px;
      font-weight: 600;
      text-transform: uppercase;
      color: var(--text-main);
      margin: 0 0 15px 0;
      letter-spacing: 1px;
    }

    .comp-sidebar-nav__list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .comp-sidebar-nav__list li {
      margin-bottom: 12px;
    }

    .comp-sidebar-nav__list a {
      color: var(--text-link);
      text-decoration: none;
      font-size: 14px;
      transition: color 0.2s ease;
    }

    .comp-sidebar-nav__list a:hover {
      color: #000;
      text-decoration: underline;
    }
  </style>

  <h3 class="comp-sidebar-nav__title">Florida Personal Injury</h3>
  <ul class="comp-sidebar-nav__list">
    <li><a href="#">Florida Personal Injury Lawyer</a></li>
    <li><a href="#">Clearwater Personal Injury Lawyer</a></li>
    <li><a href="#">Tampa Personal Injury Lawyer</a></li>
    <li><a href="#">Boca Raton Personal Injury Lawyer</a></li>
  </ul>
</div>
```

### Sidebar Dark FAQ Block
- **Category:** Sidebar, FAQ Accordion
- **Position:** right sidebar
- **Conversion Function:** education, trust-building
- **Tags:** dark-theme, sidebar-widget, faq
- **Reusability:** medium

```html
<div class="comp-sidebar-dark-faq">
  <style>
    .comp-sidebar-dark-faq {
      --bg-dark: #081421;
      --text-light: #ffffff;
      --text-muted: #a1a5aa;
      --font-heading: 'Montserrat', sans-serif;
      --font-body: 'Arial', sans-serif;
      
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 30px 20px;
      font-family: var(--font-body);
      text-align: center;
    }

    .comp-sidebar-dark-faq__title {
      font-family: var(--font-heading);
      font-size: 20px;
      font-weight: 400;
      text-transform: uppercase;
      margin: 0 0 20px 0;
      letter-spacing: 2px;
    }

    .comp-sidebar-dark-faq__item {
      text-align: left;
      border-top: 1px solid rgba(255,255,255,0.1);
      padding: 15px 0;
    }

    .comp-sidebar-dark-faq__question {
      font-size: 14px;
      font-weight: bold;
      margin-bottom: 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
    }

    .comp-sidebar-dark-faq__question::after {
      content: '-';
      font-size: 18px;
    }

    .comp-sidebar-dark-faq__answer {
      font-size: 13px;
      line-height: 1.5;
      color: var(--text-muted);
    }

    .comp-sidebar-dark-faq__read-more {
      display: inline-block;
      margin-top: 10px;
      color: var(--text-light);
      text-decoration: none;
      font-size: 12px;
      font-weight: bold;
      text-transform: uppercase;
    }

    .comp-sidebar-dark-faq__item-closed .comp-sidebar-dark-faq__question::after {
      content: '+';
    }
    .comp-sidebar-dark-faq__item-closed .comp-sidebar-dark-faq__answer,
    .comp-sidebar-dark-faq__item-closed .comp-sidebar-dark-faq__read-more {
      display: none;
    }
  </style>

  <h3 class="comp-sidebar-dark-faq__title">FAQS</h3>
  
  <div class="comp-sidebar-dark-faq__item">
    <div class="comp-sidebar-dark-faq__question">#1 - What Does A Personal Injury Lawyer Do?</div>
    <div class="comp-sidebar-dark-faq__answer">
      When you are seriously injured in an accident, you may need to hire a personal injury lawyer to handle your claim, but exactly what does a personal injury lawyer do? Most people know that if you are hurt in a car accident, personal injury law firms can help you recover compensation for your injuries. However, most [...]
    </div>
    <a href="#" class="comp-sidebar-dark-faq__read-more">Read More →</a>
  </div>

  <div class="comp-sidebar-dark-faq__item comp-sidebar-dark-faq__item-closed">
    <div class="comp-sidebar-dark-faq__question">#2 - What Does A Wrongful Death Lawyer Do?</div>
    <div class="comp-sidebar-dark-faq__answer"></div>
  </div>
</div>
```

### Inline Content CTA
- **Category:** Call to Action, Content Block
- **Position:** mid page
- **Conversion Function:** lead-gen, direct-response
- **Tags:** inline-cta, image-right, contact-us
- **Reusability:** medium

```html
<div class="comp-inline-cta">
  <style>
    .comp-inline-cta {
      --text-main: #000000;
      --font-heading: 'Montserrat', sans-serif;
      --font-body: 'Times New Roman', serif;
      
      margin: 50px 0;
      font-family: var(--font-body);
      display: flex;
      flex-direction: column;
      gap: 30px;
    }

    @media (min-width: 768px) {
      .comp-inline-cta {
        flex-direction: row;
        align-items: flex-start;
      }
    }

    .comp-inline-cta__content {
      flex: 1;
    }

    .comp-inline-cta__title {
      font-family: var(--font-heading);
      font-size: 30px;
      font-weight: 300;
      text-transform: uppercase;
      color: var(--text-main);
      margin: 0 0 20px 0;
      line-height: 1.2;
    }

    .comp-inline-cta__text {
      font-size: 16px;
      line-height: 1.6;
      margin-bottom: 20px;
      color: #333;
    }

    .comp-inline-cta__image-wrapper {
      flex: 0 0 300px;
    }

    .comp-inline-cta__image {
      width: 100%;
      height: auto;
      border-radius: 4px;
      box-shadow: 0 4px 10px rgba(0,0,0,0.1);
    }
  </style>

  <div class="comp-inline-cta__content">
    <h2 class="comp-inline-cta__title">Contact Our Law Group For Help With Your Claim</h2>
    <p class="comp-inline-cta__text">
      If you or a loved one has been affected, you may be entitled to significant compensation. The legal process can be complex and overwhelming, but you don't have to face it alone. Our experienced attorneys are here to guide you every step of the way, ensuring your rights are protected and fighting for the maximum settlement you deserve.
    </p>
    <p class="comp-inline-cta__text">
      We handle these cases on a contingency fee basis, meaning you pay nothing upfront and we only get paid if we win your case. Don't wait to seek justice.
    </p>
  </div>
  <div class="comp-inline-cta__image-wrapper">
    <img src="/images/hands-holding-phone.jpg" alt="Hands holding a smartphone" class="comp-inline-cta__image" />
  </div>
</div>
```

### Red Banner CTA
- **Category:** Call to Action, Banner
- **Position:** mid page, below content
- **Conversion Function:** lead-gen, urgency
- **Tags:** full-width-banner, red-theme, consultation-button
- **Reusability:** high

```html
<div class="comp-red-banner-cta">
  <style>
    .comp-red-banner-cta {
      --bg-red: #c22c24;
      --text-light: #ffffff;
      --font-heading: 'Montserrat', sans-serif;
      
      background-color: var(--bg-red);
      padding: 40px 20px;
      text-align: center;
      margin: 40px 0;
    }

    .comp-red-banner-cta__title {
      font-family: var(--font-heading);
      font-size: 32px;
      font-weight: 400;
      color: var(--text-light);
      text-transform: uppercase;
      margin: 0 0 30px 0;
      letter-spacing: 1px;
    }

    .comp-red-banner-cta__button {
      display: inline-block;
      background-color: var(--text-light);
      color: var(--bg-red);
      font-family: var(--font-heading);
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      text-decoration: none;
      padding: 15px 40px;
      border-radius: 2px;
      letter-spacing: 1px;
      transition: background-color 0.3s, color 0.3s;
    }

    .comp-red-banner-cta__button:hover {
      background-color: #f0f0f0;
    }
  </style>

  <h2 class="comp-red-banner-cta__title">Schedule A Free Consultation</h2>
  <a href="#" class="comp-red-banner-cta__button">Book A Free Consultation</a>
</div>
```

### Author Bio Box
- **Category:** Trust Badge, Author Info
- **Position:** bottom of article
- **Conversion Function:** credibility, trust-building
- **Tags:** author-bio, dark-theme, avatar
- **Reusability:** medium

```html
<div class="comp-author-bio">
  <style>
    .comp-author-bio {
      --bg-darker: #152738;
      --text-light: #ffffff;
      --text-muted: #a1a5aa;
      --font-heading: 'Montserrat', sans-serif;
      --font-body: 'Arial', sans-serif;
      
      background-color: var(--bg-darker);
      color: var(--text-light);
      padding: 40px;
      font-family: var(--font-body);
      display: flex;
      flex-direction: column;
      gap: 30px;
      margin: 40px 0;
    }

    @media (min-width: 768px) {
      .comp-author-bio {
        flex-direction: row;
        align-items: center;
      }
    }

    .comp-author-bio__image-wrapper {
      flex: 0 0 150px;
      display: flex;
      justify-content: center;
    }

    .comp-author-bio__image {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      object-fit: cover;
      border: 3px solid rgba(255,255,255,0.1);
    }

    .comp-author-bio__content {
      flex: 1;
    }

    .comp-author-bio__name {
      font-family: var(--font-heading);
      font-size: 24px;
      font-weight: 500;
      margin: 0 0 5px 0;
      text-transform: uppercase;
    }

    .comp-author-bio__title {
      font-size: 14px;
      color: var(--text-muted);
      margin: 0 0 15px 0;
      font-style: italic;
    }

    .comp-author-bio__text {
      font-size: 14px;
      line-height: 1.6;
      margin: 0;
      color: #d1d5db;
    }
  </style>

  <div class="comp-author-bio__image-wrapper">
    <img src="/images/author-large.jpg" alt="Matthew Doe, Esq." class="comp-author-bio__image" />
  </div>
  <div class="comp-author-bio__content">
    <h3 class="comp-author-bio__name">Matthew Doe, Esq.</h3>
    <p class="comp-author-bio__title">Founding Partner - Law Group Accident Injury Lawyers, PA<br>National Civil Trial Attorney</p>
    <p class="comp-author-bio__text">
      Matthew Doe is a Florida civil trial attorney with more than two decades of experience representing individuals in serious injury and wrongful death matters. Known for his aggressive representation, strategic litigation, and a deep understanding of complex claims, he has recovered millions for his clients. He is recognized by Super Lawyers, Multi-Million Dollar Advocates Forum, and is a lifetime member of both the Million Dollar and Multi-Million Dollar Advocates Forums.
    </p>
  </div>
</div>
```

### Footer Split (Form & FAQs)
- **Category:** Footer, Contact Form, FAQ
- **Position:** above footer
- **Conversion Function:** lead-gen, education
- **Tags:** split-layout, contact-form, dark-faq, red-theme
- **Reusability:** low (specific to this page layout)

```html
<div class="comp-footer-split">
  <style>
    .comp-footer-split {
      --bg-red: #c22c24;
      --bg-dark: #081421;
      --text-light: #ffffff;
      --font-heading: 'Montserrat', sans-serif;
      --font-body: 'Arial', sans-serif;
      
      display: flex;
      flex-direction: column;
      width: 100%;
    }

    @media (min-width: 992px) {
      .comp-footer-split {
        flex-direction: row;
      }
    }

    /* Left Side: Form */
    .comp-footer-split__form-section {
      background-color: var(--bg-red);
      color: var(--text-light);
      padding: 60px 40px;
      flex: 1;
      font-family: var(--font-body);
    }

    .comp-footer-split__title {
      font-family: var(--font-heading);
      font-size: 32px;
      font-weight: 300;
      text-transform: uppercase;
      margin: 0 0 30px 0;
    }

    .comp-footer-split__form {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .comp-footer-split__input-group {
      display: flex;
      gap: 15px;
    }
    
    @media (max-width: 600px) {
      .comp-footer-split__input-group {
        flex-direction: column;
      }
    }

    .comp-footer-split__input,
    .comp-footer-split__textarea {
      width: 100%;
      padding: 12px 15px;
      background: transparent;
      border: 1px solid rgba(255,255,255,0.5);
      color: var(--text-light);
      font-family: var(--font-body);
      font-size: 14px;
    }

    .comp-footer-split__input::placeholder,
    .comp-footer-split__textarea::placeholder {
      color: rgba(255,255,255,0.7);
    }

    .comp-footer-split__textarea {
      min-height: 100px;
      resize: vertical;
    }

    .comp-footer-split__disclaimer {
      font-size: 11px;
      color: rgba(255,255,255,0.7);
      display: flex;
      align-items: flex-start;
      gap: 10px;
      margin-top: 10px;
    }

    .comp-footer-split__checkbox {
      margin-top: 3px;
    }

    .comp-footer-split__submit {
      background-color: var(--text-light);
      color: var(--bg-red);
      font-family: var(--font-heading);
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      border: none;
      padding: 15px;
      cursor: pointer;
      margin-top: 10px;
      transition: background-color 0.3s;
    }

    .comp-footer-split__submit:hover {
      background-color: #f0f0f0;
    }

    /* Right Side: FAQs */
    .comp-footer-split__faq-section {
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 60px 40px;
      flex: 1;
      font-family: var(--font-heading);
    }

    .comp-footer-split__faq-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .comp-footer-split__faq-item {
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }

    .comp-footer-split__faq-link {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 0;
      color: var(--text-light);
      text-decoration: none;
      font-size: 14px;
      font-weight: 400;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .comp-footer-split__faq-link:hover {
      color: #a1a5aa;
    }

    .comp-footer-split__faq-arrow {
      font-size: 18px;
    }
  </style>

  <div class="comp-footer-split__form-section">
    <h2 class="comp-footer-split__title">Schedule A Free<br>Consultation</h2>
    <form class="comp-footer-split__form">
      <div class="comp-footer-split__input-group">
        <input type="text" class="comp-footer-split__input" placeholder="First Name*" required>
        <input type="text" class="comp-footer-split__input" placeholder="Last Name*" required>
      </div>
      <input type="email" class="comp-footer-split__input" placeholder="Email*" required>
      <input type="tel" class="comp-footer-split__input" placeholder="Phone Number*" required>
      <input type="text" class="comp-footer-split__input" placeholder="Location">
      <textarea class="comp-footer-split__textarea" placeholder="How Can We Help You?"></textarea>
      
      <label class="comp-footer-split__disclaimer">
        <input type="checkbox" class="comp-footer-split__checkbox" required>
        <span>By checking this box, you agree to receive text messages from Law Group. You can reply STOP to opt-out at any time. Message and data rates may apply. Message frequency varies. View our Privacy Policy and Terms of Service.</span>
      </label>
      
      <button type="submit" class="comp-footer-split__submit">Book A Free Consultation</button>
    </form>
  </div>

  <div class="comp-footer-split__faq-section">
    <h2 class="comp-footer-split__title">FAQ's</h2>
    <ul class="comp-footer-split__faq-list">
      <li class="comp-footer-split__faq-item">
        <a href="#" class="comp-footer-split__faq-link">
          What Does A Personal Injury Lawyer Do?
          <span class="comp-footer-split__faq-arrow">→</span>
        </a>
      </li>
      <li class="comp-footer-split__faq-item">
        <a href="#" class="comp-footer-split__faq-link">
          When Do You Need To Hire A Car Accident Lawyer?
          <span class="comp-footer-split__faq-arrow">→</span>
        </a>
      </li>
      <li class="comp-footer-split__faq-item">
        <a href="#" class="comp-footer-split__faq-link">
          What Does A Wrongful Death Lawyer Do?
          <span class="comp-footer-split__faq-arrow">→</span>
        </a>
      </li>
      <li class="comp-footer-split__faq-item" style="border-bottom: none; padding-top: 20px;">
        <a href="#" class="comp-footer-split__faq-link" style="font-size: 12px; color: #a1a5aa;">
          View All FAQ Posts →
        </a>
      </li>
    </ul>
  </div>
</div>
```

### Site Footer
- **Category:** Footer, Global
- **Position:** bottom of page
- **Conversion Function:** navigation, trust-building
- **Tags:** dark-theme, logo, contact-info, social-links
- **Reusability:** high

```html
<div class="comp-site-footer">
  <style>
    .comp-site-footer {
      --bg-black: #000000;
      --text-light: #ffffff;
      --text-muted: #a1a5aa;
      --font-heading: 'Montserrat', sans-serif;
      --font-body: 'Arial', sans-serif;
      
      background-color: var(--bg-black);
      color: var(--text-light);
      padding: 60px 20px;
      font-family: var(--font-body);
      text-align: center;
    }

    .comp-site-footer__container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 30px;
    }

    .comp-site-footer__logo-text {
      font-family: var(--font-heading);
      font-size: 24px;
      font-weight: 300;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin: 0;
      line-height: 1.4;
    }

    .comp-site-footer__phone {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--text-light);
      text-decoration: none;
      font-size: 18px;
      font-family: var(--font-heading);
    }

    .comp-site-footer__phone svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    .comp-site-footer__socials {
      display: flex;
      gap: 20px;
    }

    .comp-site-footer__social-link {
      color: var(--text-light);
      text-decoration: none;
      opacity: 0.7;
      transition: opacity 0.3s;
    }

    .comp-site-footer__social-link:hover {
      opacity: 1;
    }

    .comp-site-footer__social-link svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }

    .comp-site-footer__copyright {
      font-size: 12px;
      color: var(--text-muted);
      margin-top: 20px;
    }
  </style>

  <div class="comp-site-footer__container">
    <h2 class="comp-site-footer__logo-text">LAW GROUP<br>ACCIDENT INJURY<br>LAWYERS, PA</h2>
    
    <a href="tel:555-019-8430" class="comp-site-footer__phone">
      <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
      (555) 019-8430
    </a>

    <div class="comp-site-footer__socials">
      <!-- Placeholder SVG icons for social media -->
      <a href="#" class="comp-site-footer__social-link" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg></a>
      <a href="#" class="comp-site-footer__social-link" aria-label="Twitter"><svg viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg></a>
      <a href="#" class="comp-site-footer__social-link" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
      <a href="#" class="comp-site-footer__social-link" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg></a>
    </div>

    <div class="comp-site-footer__copyright">
      © 2026 Law Group Accident Injury Lawyers, PA. All Rights Reserved.
    </div>
  </div>
</div>
```

---

## Page: Button-Default-0.Png

### Contact Us CTA Button
- **Category:** Button
- **Position:** mid page
- **Conversion Function:** direct-response
- **Tags:** cta, button, arrow-icon, dark-theme
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-contact-cta-button">
  <style>
    .comp-contact-cta-button {
      /* Design Tokens */
      --font-sans: 'Montserrat', system-ui, -apple-system, sans-serif;
      --color-text: #ffffff;
      --color-bg: #152738; /* Using a dark background from tokens for visibility */
      --spacing-icon: 16px;
      --font-size: 26px;
      --font-weight: 400;
      --letter-spacing: 2.5px;
      
      /* Presentation wrapper */
      background-color: var(--color-bg);
      padding: 40px;
      display: flex;
      justify-content: flex-start;
    }

    .comp-contact-cta-button .cta-link {
      display: inline-flex;
      align-items: center;
      color: var(--color-text);
      text-decoration: none;
      font-family: var(--font-sans);
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      letter-spacing: var(--letter-spacing);
      text-transform: uppercase;
      transition: opacity 0.2s ease, transform 0.2s ease;
      cursor: pointer;
    }

    .comp-contact-cta-button .cta-link:hover {
      opacity: 0.8;
      transform: translateX(4px);
    }

    .comp-contact-cta-button .arrow-icon {
      margin-left: var(--spacing-icon);
      width: 32px; 
      height: 32px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    
    @media (max-width: 768px) {
      .comp-contact-cta-button .cta-link {
        font-size: 22px;
      }
      .comp-contact-cta-button .arrow-icon {
        width: 28px;
        height: 28px;
        margin-left: 12px;
      }
    }
  </style>
  <a href="#contact" class="cta-link">
    Contact Us
    <svg class="arrow-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 12h16M13 5l7 7-7 7"/>
    </svg>
  </a>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #ffffff`, `--color-bg: #152738`
- Typography: `font-family: 'Montserrat'`, `font-size: 26px`, `font-weight: 400`, `letter-spacing: 2.5px`
- Spacing: `margin-left: 16px`

---

## Page: Button-Default-1.Png

### Contact Us Arrow Button
- **Category:** Button
- **Position:** mid page
- **Conversion Function:** direct-response, lead-gen
- **Tags:** button, cta, arrow-icon, uppercase, letter-spacing, dark-theme-compatible
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-contact-button-arrow">
  <style>
    /* Scoped CSS for this component */
    .comp-contact-button-arrow-container {
      /* Container to simulate the dark background context from the screenshot */
      background-color: #1a1a1a;
      background-image: linear-gradient(135deg, #0a0a0a 0%, #2a2a2a 100%);
      padding: 40px 60px;
      display: flex;
      justify-content: flex-start;
      align-items: center;
      overflow: hidden;
    }

    .comp-contact-button-arrow {
      --color-text: #ffffff;
      --font-sans: 'Montserrat', system-ui, -apple-system, sans-serif;
      --font-size: 30px; /* From typography tokens */
      --font-weight: 400;
      --letter-spacing: 0.18em;
      --transition-speed: 0.3s;
      
      display: inline-flex;
      align-items: center;
      text-decoration: none;
      color: var(--color-text);
      font-family: var(--font-sans);
      cursor: pointer;
      group: hover;
    }

    .comp-contact-button-arrow .btn-text {
      font-size: var(--font-size);
      font-weight: var(--font-weight);
      text-transform: uppercase;
      letter-spacing: var(--letter-spacing);
      margin-right: 18px;
      line-height: 1;
      transition: opacity var(--transition-speed) ease;
    }

    .comp-contact-button-arrow .btn-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform var(--transition-speed) ease;
    }

    .comp-contact-button-arrow .btn-icon svg {
      width: 42px;
      height: 24px;
      stroke: currentColor;
      stroke-width: 2.5;
      stroke-linecap: round;
      stroke-linejoin: round;
      fill: none;
    }

    /* Hover Effects */
    .comp-contact-button-arrow:hover .btn-text {
      opacity: 0.85;
    }

    .comp-contact-button-arrow:hover .btn-icon {
      transform: translateX(6px);
    }

    /* Responsive Adjustments */
    @media (max-width: 768px) {
      .comp-contact-button-arrow-container {
        padding: 30px 20px;
        justify-content: center;
      }
      
      .comp-contact-button-arrow {
        --font-size: 24px; /* Scale down for mobile */
      }
      
      .comp-contact-button-arrow .btn-icon svg {
        width: 34px;
        height: 20px;
      }
    }
  </style>
  
  <div class="comp-contact-button-arrow-container">
    <a href="#contact" class="comp-contact-button-arrow" aria-label="Contact Us">
      <span class="btn-text">Contact Us</span>
      <span class="btn-icon">
        <!-- Custom SVG matching the specific arrow style in the screenshot -->
        <svg viewBox="0 0 44 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M2 12H41M31 2L41 12L31 22" />
        </svg>
      </span>
    </a>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `--color-text: #ffffff` (from `primitive.color.neutral.n200`)
- Typography: `--font-sans: 'Montserrat'`, `--font-size: 30px` (from `font-size-30`), `--font-weight: 400`
- Spacing: `margin-right: 18px` for gap between text and icon.

---

## Page: Button-Default-2.Png

### Slider Navigation Button - Previous
- **Category:** Navigation Control
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** slider-control, carousel-nav, button, icon-only, red-theme
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-slider-nav-button-prev">
  <style>
    .comp-slider-nav-button-prev {
      /* Design Tokens */
      --bg-primary: #c22c24; /* Extracted from tokens: --color-bg-3 */
      --icon-color: #ffffff; /* Extracted from tokens: --color-neutral-100 */
      
      /* Component sizing based on provided crop aspect ratio */
      width: 134px;
      height: 328px;
      display: inline-block;
    }
    
    .comp-slider-nav-button-prev .nav-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      background-color: var(--bg-primary);
      border: none;
      cursor: pointer;
      transition: filter 0.2s ease;
      padding: 0;
      margin: 0;
    }

    .comp-slider-nav-button-prev .nav-btn:hover,
    .comp-slider-nav-button-prev .nav-btn:focus {
      filter: brightness(0.9);
      outline: none;
    }

    .comp-slider-nav-button-prev .nav-btn svg {
      width: 80px;
      height: 80px;
      color: var(--icon-color);
    }

    /* Responsive adjustments for smaller screens */
    @media (max-width: 768px) {
      .comp-slider-nav-button-prev {
        width: 60px;
        height: 120px;
      }
      .comp-slider-nav-button-prev .nav-btn svg {
        width: 36px;
        height: 36px;
      }
    }
  </style>
  <button class="nav-btn" aria-label="Previous Slide">
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M44 24H6M6 24L24 6M6 24L24 42" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `--bg-primary: #c22c24`, `--icon-color: #ffffff`
- Spacing: Custom dimensions to match the specific UI crop provided.
- Typography: N/A (Icon only)

---

## Page: Button.Png

### Call to Action Button
- **Category:** Direct Response
- **Position:** mid page
- **Conversion Function:** lead-gen
- **Tags:** button, cta, contact
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-cta-button-wrapper">
  <style>
    /* Scoped CSS for this component only */
    .comp-cta-button-wrapper {
      /* Design Tokens */
      --color-bg: #ffffff;
      --color-primary: #c22c24; /* From wp--preset--color--primary */
      --color-text-light: #ffffff;
      --font-sans: 'Montserrat', sans-serif;
      --font-size-btn: 24px;
      --line-height-btn: 28.8px;
      --radius-sm: 5px;
      --shadow-sm: rgba(0, 0, 0, 0.2) 0px 3px 3px 0px;
      
      /* Layout matching the 1000x200 blank canvas provided */
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      max-width: 1000px;
      height: 200px;
      background-color: var(--color-bg);
      margin: 0 auto;
      box-sizing: border-box;
    }

    .comp-cta-button-wrapper .btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--color-primary);
      color: var(--color-text-light);
      font-family: var(--font-sans);
      font-size: var(--font-size-btn);
      font-weight: 600;
      line-height: var(--line-height-btn);
      text-transform: uppercase;
      text-decoration: none;
      padding: 18px 45px;
      border-radius: var(--radius-sm);
      box-shadow: var(--shadow-sm);
      transition: background-color 0.3s ease, transform 0.2s ease;
      cursor: pointer;
      border: none;
    }

    .comp-cta-button-wrapper .btn-primary:hover {
      background-color: #a3251e; /* Darkened primary for hover state */
      transform: translateY(-2px);
    }

    .comp-cta-button-wrapper .btn-primary:active {
      transform: translateY(0);
    }

    /* Responsive adjustments */
    @media (max-width: 768px) {
      .comp-cta-button-wrapper {
        height: auto;
        padding: 40px 20px;
      }
      .comp-cta-button-wrapper .btn-primary {
        width: 100%;
        font-size: 20px;
        padding: 15px 20px;
      }
    }
  </style>
  
  <!-- HTML structure -->
  <a href="#contact" class="btn-primary">Contact Us</a>
</div>
```

---

## Page: Contact

### Contact Hero Form
- **Category:** Hero, Contact Form
- **Position:** above fold
- **Conversion Function:** lead-gen
- **Tags:** mobile-responsive, dark-theme, form
- **Reusability:** high

```html
<div class="comp-contact-hero">
  <style>
    .comp-contact-hero {
      --font-heading: 'Cinzel', serif;
      --font-body: 'Montserrat', sans-serif;
      --color-white: #ffffff;
      --color-red: #c22c24;
      --color-dark: #081421;
      position: relative;
      background-image: url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2000');
      background-size: cover;
      background-position: center;
      color: var(--color-white);
      font-family: var(--font-body);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    .comp-contact-hero::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(150, 20, 20, 0.85) 100%);
      z-index: 1;
    }
    
    /* Mobile Header */
    .comp-contact-hero-mobile-header {
      display: none;
      position: relative;
      z-index: 10;
      padding: 20px;
      justify-content: space-between;
      align-items: center;
      background: rgba(0,0,0,0.5);
    }
    .comp-contact-hero-mobile-header .logo {
      display: flex;
      flex-direction: column;
      font-family: var(--font-heading);
    }
    .comp-contact-hero-mobile-header .logo-main {
      font-size: 20px;
      line-height: 1;
    }
    .comp-contact-hero-mobile-header .logo-sub {
      font-size: 8px;
      font-family: var(--font-body);
      letter-spacing: 0.5px;
    }
    .comp-contact-hero-mobile-header .actions {
      display: flex;
      gap: 10px;
    }
    .comp-contact-hero-mobile-header .icon-btn {
      width: 36px;
      height: 36px;
      border: 1px solid var(--color-white);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--color-white);
      background: transparent;
    }
    .comp-contact-hero-mobile-header .icon-btn svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    .comp-contact-hero-content {
      position: relative;
      z-index: 2;
      max-width: 800px;
      margin: auto;
      padding: 80px 20px;
      text-align: center;
      width: 100%;
      box-sizing: border-box;
    }
    .comp-contact-hero h1 {
      font-family: var(--font-heading);
      font-size: 45px;
      font-weight: 400;
      margin-bottom: 40px;
      letter-spacing: 1px;
    }
    .comp-contact-hero form {
      display: flex;
      flex-direction: column;
      gap: 20px;
      text-align: left;
    }
    .comp-contact-hero .form-row {
      display: flex;
      gap: 20px;
    }
    .comp-contact-hero .form-group {
      flex: 1;
    }
    .comp-contact-hero input,
    .comp-contact-hero textarea {
      width: 100%;
      background: transparent;
      border: 1px solid rgba(255,255,255,0.6);
      color: var(--color-white);
      padding: 15px 20px;
      font-family: var(--font-body);
      font-size: 16px;
      box-sizing: border-box;
      outline: none;
    }
    .comp-contact-hero input:focus,
    .comp-contact-hero textarea:focus {
      border-color: var(--color-white);
    }
    .comp-contact-hero input::placeholder,
    .comp-contact-hero textarea::placeholder {
      color: rgba(255,255,255,0.8);
    }
    .comp-contact-hero textarea {
      height: 150px;
      resize: vertical;
    }
    .comp-contact-hero .checkbox-group {
      display: flex;
      align-items: flex-start;
      gap: 15px;
      font-size: 12px;
      color: rgba(255,255,255,0.7);
      line-height: 1.5;
      margin-top: 10px;
    }
    .comp-contact-hero .checkbox-group input {
      width: 16px;
      height: 16px;
      margin-top: 2px;
      flex-shrink: 0;
      cursor: pointer;
    }
    .comp-contact-hero .checkbox-group a {
      color: var(--color-white);
      text-decoration: none;
      font-weight: 600;
    }
    .comp-contact-hero button {
      background: var(--color-white);
      color: var(--color-red);
      border: none;
      padding: 20px;
      font-size: 16px;
      font-weight: 600;
      font-family: var(--font-body);
      letter-spacing: 2px;
      cursor: pointer;
      text-transform: uppercase;
      transition: background 0.3s;
      margin-top: 10px;
    }
    .comp-contact-hero button:hover {
      background: #f0f0f0;
    }
    
    /* Desktop Nav Bar */
    .comp-contact-hero-nav {
      position: relative;
      z-index: 2;
      background: rgba(0,0,0,0.6);
      border-top: 1px solid rgba(255,255,255,0.1);
      padding: 20px 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: auto;
    }
    .comp-contact-hero-nav .logo {
      display: flex;
      flex-direction: column;
      font-family: var(--font-heading);
    }
    .comp-contact-hero-nav .logo-main {
      font-size: 24px;
      line-height: 1;
    }
    .comp-contact-hero-nav .logo-main span {
      font-size: 32px;
    }
    .comp-contact-hero-nav .logo-sub {
      font-size: 9px;
      font-family: var(--font-body);
      letter-spacing: 0.5px;
    }
    .comp-contact-hero-nav ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      gap: 30px;
    }
    .comp-contact-hero-nav a {
      color: var(--color-white);
      text-decoration: none;
      font-size: 13px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .comp-contact-hero-nav .actions {
      display: flex;
      gap: 15px;
    }
    .comp-contact-hero-nav .icon-btn {
      width: 40px;
      height: 40px;
      border: 1px solid rgba(255,255,255,0.5);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--color-white);
      text-decoration: none;
      transition: border-color 0.3s;
    }
    .comp-contact-hero-nav .icon-btn:hover {
      border-color: var(--color-white);
    }
    .comp-contact-hero-nav .icon-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    @media (max-width: 768px) {
      .comp-contact-hero-mobile-header {
        display: flex;
      }
      .comp-contact-hero-nav {
        display: none;
      }
      .comp-contact-hero .form-row {
        flex-direction: column;
        gap: 20px;
      }
      .comp-contact-hero h1 {
        font-size: 32px;
        margin-bottom: 30px;
      }
      .comp-contact-hero-content {
        padding: 40px 20px;
      }
    }
  </style>
  
  <div class="comp-contact-hero-mobile-header">
    <div class="logo">
      <div class="logo-main"><span>D</span>OLMAN</div>
      <div class="logo-sub">LAW GROUP</div>
    </div>
    <div class="actions">
      <button class="icon-btn">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      </button>
      <button class="icon-btn">
        <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
      </button>
      <button class="icon-btn">
        <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
      </button>
    </div>
  </div>

  <div class="comp-contact-hero-content">
    <h1>SCHEDULE A FREE CONSULTATION</h1>
    <form>
      <div class="form-row">
        <div class="form-group">
          <input type="text" placeholder="First Name*" required>
        </div>
        <div class="form-group">
          <input type="text" placeholder="Last Name*" required>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <input type="email" placeholder="Email*" required>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <input type="tel" placeholder="Phone Number*" required>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <input type="text" placeholder="Location">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <textarea placeholder="How Can We Help you?"></textarea>
        </div>
      </div>
      <label class="checkbox-group">
        <input type="checkbox" required>
        <span>By checking this box, you agree to receive SMS text messages from [Company Name] regarding your case inquiry, as well as reminders and updates. Message frequency varies. Message and data rates may apply. Reply HELP for help or STOP to unsubscribe at any time. See our <a href="#">Privacy Policy</a> and <a href="#">SMS Terms</a> for details.</span>
      </label>
      <button type="submit">BOOK A FREE CONSULTATION</button>
    </form>
  </div>

  <div class="comp-contact-hero-nav">
    <div class="logo">
      <div class="logo-main"><span>D</span>OLMAN</div>
      <div class="logo-sub">LAW GROUP</div>
    </div>
    <ul>
      <li><a href="#">DANGEROUS DRUGS</a></li>
      <li><a href="#">CHEMICAL EXPOSURE</a></li>
      <li><a href="#">DEFECTIVE PRODUCTS</a></li>
      <li><a href="#">OTHER LAWSUITS</a></li>
      <li><a href="#">PERSONAL INJURY</a></li>
      <li><a href="#">ABOUT US</a></li>
      <li><a href="#">CONTACT</a></li>
    </ul>
    <div class="actions">
      <a href="#" class="icon-btn">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      </a>
      <a href="#" class="icon-btn">
        <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Office Selector
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** local-seo
- **Reusability:** medium

```html
<div class="comp-office-selector">
  <style>
    .comp-office-selector {
      --font-heading: 'Cinzel', serif;
      --font-body: 'Montserrat', sans-serif;
      --color-dark: #152738;
      --color-gray: #f4f4f5;
      --color-text: #404040;
      padding: 80px 40px;
      max-width: 1200px;
      margin: 0 auto;
      font-family: var(--font-body);
      color: var(--color-dark);
    }
    .comp-office-selector h2 {
      font-family: var(--font-heading);
      font-size: 45px;
      font-weight: 400;
      margin: 0 0 40px 0;
      padding-bottom: 20px;
      border-bottom: 1px solid #d1d5db;
      letter-spacing: 1px;
    }
    .comp-office-selector-grid {
      display: grid;
      grid-template-columns: 300px 1fr;
      gap: 80px;
      align-items: start;
    }
    .comp-office-selector select {
      width: 100%;
      padding: 15px 20px;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 1px;
      font-family: var(--font-body);
      border: none;
      background-color: var(--color-gray);
      appearance: none;
      background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23000000%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
      background-repeat: no-repeat;
      background-position: right 20px top 50%;
      background-size: 10px auto;
      cursor: pointer;
      color: var(--color-dark);
    }
    .comp-office-selector-details {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 40px;
    }
    .comp-office-selector-item h3 {
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 3px;
      text-transform: uppercase;
      margin: 0 0 15px 0;
      color: var(--color-dark);
    }
    .comp-office-selector-item p {
      font-size: 16px;
      line-height: 1.6;
      margin: 0;
      color: var(--color-text);
      font-weight: 300;
    }
    
    @media (max-width: 768px) {
      .comp-office-selector {
        padding: 40px 20px;
      }
      .comp-office-selector h2 {
        font-size: 32px;
      }
      .comp-office-selector-grid {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      .comp-office-selector-details {
        grid-template-columns: 1fr;
        gap: 30px;
      }
    }
  </style>
  
  <h2>SELECT AN OFFICE</h2>
  <div class="comp-office-selector-grid">
    <div>
      <select>
        <option>CLEARWATER</option>
        <option>TAMPA</option>
        <option>ORLANDO</option>
      </select>
    </div>
    <div class="comp-office-selector-details">
      <div class="comp-office-selector-item">
        <h3>ADDRESS</h3>
        <p>800 N Belcher RD, Clearwater, FL 33765</p>
      </div>
      <div class="comp-office-selector-item">
        <h3>PHONE</h3>
        <p>(866) 426-1037</p>
      </div>
      <div class="comp-office-selector-item">
        <h3>BUSINESS HOURS</h3>
        <p>Mon – Fri | 24 Hours</p>
      </div>
    </div>
  </div>
</div>
```

### Testimonial Carousel
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** review-widget
- **Reusability:** high

```html
<div class="comp-testimonial">
  <style>
    .comp-testimonial {
      --font-heading: 'Cinzel', serif;
      --font-body: 'Montserrat', sans-serif;
      --color-white: #ffffff;
      --color-accent: #b99476;
      background: linear-gradient(180deg, #c22c24 0%, #9e2019 100%);
      color: var(--color-white);
      padding: 100px 20px;
      text-align: center;
      position: relative;
      overflow: hidden;
      font-family: var(--font-body);
    }
    .comp-testimonial::before {
      content: '“';
      position: absolute;
      top: 40%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 400px;
      font-family: 'Times New Roman', serif;
      color: rgba(255,255,255,0.08);
      line-height: 1;
      z-index: 1;
      pointer-events: none;
    }
    .comp-testimonial-content {
      position: relative;
      z-index: 2;
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-testimonial-sub {
      font-size: 11px;
      letter-spacing: 4px;
      text-transform: uppercase;
      margin-bottom: 15px;
      display: block;
      font-weight: 600;
    }
    .comp-testimonial h2 {
      font-family: var(--font-heading);
      font-size: 45px;
      font-weight: 400;
      margin: 0 0 30px 0;
      letter-spacing: 2px;
    }
    .comp-testimonial-stars {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-bottom: 30px;
    }
    .comp-testimonial-stars svg {
      width: 20px;
      height: 20px;
      fill: var(--color-accent);
    }
    .comp-testimonial p {
      font-size: 18px;
      line-height: 1.6;
      font-weight: 300;
      margin-bottom: 40px;
      max-width: 700px;
      margin-left: auto;
      margin-right: auto;
    }
    .comp-testimonial p strong {
      font-weight: 600;
    }
    .comp-testimonial-author {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
      font-family: var(--font-heading);
      font-size: 20px;
      letter-spacing: 2px;
    }
    .comp-testimonial-author svg {
      width: 24px;
      height: 24px;
      fill: var(--color-white);
    }
    .comp-testimonial-nav {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 100%;
      left: 0;
      display: flex;
      justify-content: space-between;
      padding: 0 40px;
      box-sizing: border-box;
      z-index: 3;
      pointer-events: none;
    }
    .comp-testimonial-nav button {
      background: none;
      border: none;
      color: var(--color-white);
      cursor: pointer;
      pointer-events: auto;
      padding: 10px;
      transition: opacity 0.3s;
    }
    .comp-testimonial-nav button:hover {
      opacity: 0.7;
    }
    .comp-testimonial-nav svg {
      width: 40px;
      height: 40px;
      fill: currentColor;
    }
    
    @media (max-width: 768px) {
      .comp-testimonial {
        padding: 60px 20px;
      }
      .comp-testimonial h2 {
        font-size: 32px;
      }
      .comp-testimonial p {
        font-size: 16px;
      }
      .comp-testimonial-nav {
        padding: 0 10px;
      }
      .comp-testimonial-nav svg {
        width: 30px;
        height: 30px;
      }
    }
  </style>
  
  <div class="comp-testimonial-nav">
    <button aria-label="Previous">
      <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
    </button>
    <button aria-label="Next">
      <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
    </button>
  </div>

  <div class="comp-testimonial-content">
    <span class="comp-testimonial-sub">CLIENT SUCCESS STORIES</span>
    <h2>TESTIMONIALS</h2>
    
    <div class="comp-testimonial-stars">
      <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
    </div>
    
    <p><strong>Glad I chose [Company Name] Accident Injury Lawyers, PA.</strong> Hiring [Lawyer Name] is the best decision you could make if you are injured in an accident. He resolved my case quickly (it only took about 4 1/2 months) and it was a pleasure to deal with the staff. The communication was great as I always knew what to expect with each stage of the process.</p>
    
    <div class="comp-testimonial-author">
      <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>
      <span>— ANNE</span>
    </div>
  </div>
</div>
```

### Location Map
- **Category:** Location Map
- **Position:** below fold
- **Conversion Function:** local-seo
- **Tags:** map
- **Reusability:** medium

```html
<div class="comp-location-map">
  <style>
    .comp-location-map {
      width: 100%;
      height: 400px;
      background-image: url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000');
      background-size: cover;
      background-position: center;
      position: relative;
      border-top: 5px solid #c22c24;
    }
    .comp-location-map-overlay {
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(173, 216, 230, 0

---

## Page: Desktop-Dark.Png

### Header Navigation
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** desktop-menu, logo, search, contact-icons
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --bg-color: #081421; /* Dark background from tokens */
      --text-color: #ffffff;
      --hover-color: #b99476; /* Accent gold */
      --font-sans: 'Montserrat', system-ui, -apple-system, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-sans);
      padding: 15px 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }

    .comp-header-nav .logo {
      display: flex;
      flex-direction: column;
      text-decoration: none;
      color: var(--text-color);
    }

    .comp-header-nav .logo-main {
      font-family: var(--font-serif);
      font-size: 20px;
      font-weight: 400;
      letter-spacing: 1px;
      line-height: 1.2;
    }

    .comp-header-nav .logo-sub {
      font-size: 10px;
      letter-spacing: 2px;
      color: #a1a5aa;
    }

    .comp-header-nav .nav-links {
      display: flex;
      gap: 30px;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .comp-header-nav .nav-links li a {
      color: var(--text-color);
      text-decoration: none;
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 1px;
      text-transform: uppercase;
      transition: color 0.3s ease;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      line-height: 1.4;
    }

    .comp-header-nav .nav-links li a:hover {
      color: var(--hover-color);
    }

    .comp-header-nav .actions {
      display: flex;
      gap: 15px;
      align-items: center;
    }

    .comp-header-nav .icon-btn {
      background: transparent;
      border: 1px solid rgba(255,255,255,0.3);
      border-radius: 50%;
      width: 40px;
      height: 40px;
      display: flex;
      justify-content: center;
      align-items: center;
      color: var(--text-color);
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .comp-header-nav .icon-btn:hover {
      border-color: var(--hover-color);
      color: var(--hover-color);
    }

    .comp-header-nav .icon-btn svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    @media (max-width: 1024px) {
      .comp-header-nav .nav-links {
        display: none; /* Hide on smaller screens for hamburger */
      }
    }
  </style>

  <a href="#" class="logo">
    <span class="logo-main">[LAW GROUP]</span>
    <span class="logo-sub">ACCIDENT INJURY LAWYERS</span>
  </a>

  <ul class="nav-links">
    <li><a href="#">DANGEROUS<br>DRUGS</a></li>
    <li><a href="#">CHEMICAL<br>EXPOSURE</a></li>
    <li><a href="#">DEFECTIVE<br>PRODUCTS</a></li>
    <li><a href="#">OTHER<br>LAWSUITS</a></li>
    <li><a href="#">PERSONAL<br>INJURY</a></li>
    <li><a href="#">ABOUT<br>US</a></li>
    <li><a href="#">CONTACT</a></li>
  </ul>

  <div class="actions">
    <button class="icon-btn" aria-label="Search">
      <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
    </button>
    <button class="icon-btn" aria-label="Call Us">
      <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
    </button>
  </div>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** direct-response
- **Tags:** hero-image, large-typography, cta-button
- **Reusability:** medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      --font-sans: 'Montserrat', system-ui, -apple-system, sans-serif;
      --text-color: #ffffff;
      --accent-color: #b99476;
      
      position: relative;
      height: 80vh;
      min-height: 600px;
      display: flex;
      align-items: center;
      padding: 0 5%;
      background-color: #1a1a1a; /* Fallback */
      overflow: hidden;
    }

    .comp-hero-section .bg-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      z-index: 1;
      opacity: 0.7; /* Darken image for text readability */
    }

    .comp-hero-section .overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 100%);
      z-index: 2;
    }

    .comp-hero-section .content {
      position: relative;
      z-index: 3;
      max-width: 800px;
      color: var(--text-color);
    }

    .comp-hero-section h1 {
      font-family: var(--font-serif);
      font-size: clamp(40px, 6vw, 80px);
      font-weight: 300;
      line-height: 1.1;
      margin: 0 0 30px 0;
      text-transform: uppercase;
      letter-spacing: 2px;
    }

    .comp-hero-section h1 span {
      color: var(--accent-color);
      display: block;
    }

    .comp-hero-section .cta-btn {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      color: var(--text-color);
      text-decoration: none;
      font-family: var(--font-sans);
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
      border-bottom: 1px solid var(--text-color);
      padding-bottom: 5px;
      transition: all 0.3s ease;
    }

    .comp-hero-section .cta-btn:hover {
      color: var(--accent-color);
      border-color: var(--accent-color);
      gap: 15px;
    }

    .comp-hero-section .cta-btn svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
      transition: transform 0.3s ease;
    }
  </style>

  <img src="/images/hero-lawyers.jpg" alt="Two lawyers standing in office" class="bg-image">
  <div class="overlay"></div>
  
  <div class="content">
    <h1>
      <span>OUR FIGHT.</span>
      YOUR VICTORY.
    </h1>
    <a href="#" class="cta-btn">
      CONTACT US
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    </a>
  </div>
</div>
```

### Stats & Trust Bar
- **Category:** Trust Badge Bar
- **Position:** below fold
- **Conversion Function:** trust-building, urgency
- **Tags:** statistics, red-background, cta
- **Reusability:** high

```html
<div class="comp-stats-bar">
  <style>
    .comp-stats-bar {
      --bg-color: #c22c24; /* Primary Red */
      --text-color: #ffffff;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      background-color: var(--bg-color);
      color: var(--text-color);
      padding: 60px 5%;
      position: relative;
    }

    .comp-stats-bar .container {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      gap: 40px;
      justify-content: space-between;
      align-items: center;
    }

    .comp-stats-bar .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 30px 40px;
      flex: 1;
      min-width: 60%;
    }

    .comp-stats-bar .stat-item {
      text-align: center;
      border-right: 1px solid rgba(255,255,255,0.2);
      padding-right: 20px;
    }
    
    .comp-stats-bar .stat-item:nth-child(4n) {
      border-right: none;
    }

    .comp-stats-bar .stat-number {
      font-family: var(--font-serif);
      font-size: clamp(32px, 4vw, 48px);
      font-weight: 400;
      margin-bottom: 10px;
      display: block;
    }

    .comp-stats-bar .stat-label {
      font-family: var(--font-sans);
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 1px;
      text-transform: uppercase;
      opacity: 0.9;
      line-height: 1.4;
    }

    .comp-stats-bar .trust-text {
      flex: 0 1 300px;
      font-family: var(--font-sans);
      font-size: 24px;
      font-weight: 300;
      line-height: 1.4;
      text-align: right;
    }

    .comp-stats-bar .trust-text strong {
      font-weight: 600;
    }

    .comp-stats-bar .cta-container {
      width: 100%;
      text-align: center;
      margin-top: 50px;
      padding-top: 40px;
      border-top: 1px solid rgba(255,255,255,0.2);
    }

    .comp-stats-bar .cta-link {
      color: var(--text-color);
      text-decoration: none;
      font-family: var(--font-serif);
      font-size: 24px;
      letter-spacing: 2px;
      display: inline-flex;
      align-items: center;
      gap: 15px;
      transition: opacity 0.3s ease;
    }

    .comp-stats-bar .cta-link:hover {
      opacity: 0.8;
    }

    @media (max-width: 1024px) {
      .comp-stats-bar .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .comp-stats-bar .stat-item:nth-child(2n) {
        border-right: none;
      }
      .comp-stats-bar .trust-text {
        text-align: center;
        flex: 1 1 100%;
        margin-top: 30px;
      }
    }

    @media (max-width: 600px) {
      .comp-stats-bar .stats-grid {
        grid-template-columns: 1fr;
      }
      .comp-stats-bar .stat-item {
        border-right: none;
        border-bottom: 1px solid rgba(255,255,255,0.2);
        padding-bottom: 20px;
        padding-right: 0;
      }
      .comp-stats-bar .stat-item:last-child {
        border-bottom: none;
      }
    }
  </style>

  <div class="container">
    <div class="stats-grid">
      <div class="stat-item">
        <span class="stat-number">$6.7M</span>
        <span class="stat-label">WRONGFUL DEATH</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">$5M</span>
        <span class="stat-label">CAR ACCIDENT</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">$3.2M</span>
        <span class="stat-label">BRAIN INJURY</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">$3.85M</span>
        <span class="stat-label">TRUCK ACCIDENT</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">400+</span>
        <span class="stat-label">SETTLEMENTS THAT<br>BEAT PRE-TRIAL<br>OFFER</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">$400+</span>
        <span class="stat-label">MILLION IN<br>SETTLEMENTS</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">40K</span>
        <span class="stat-label">THOUSANDS OF<br>CLIENTS HELPED</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">120+</span>
        <span class="stat-label">COMBINED YEARS<br>EXPERIENCE</span>
      </div>
    </div>

    <div class="trust-text">
      skillfully,<br>relentlessly,<br>and<br>compassionately<br>devoted to its<br>clients to<br>achieve <strong>true<br>justice.</strong>
    </div>

    <div class="cta-container">
      <a href="#" class="cta-link">
        BOOK YOUR FREE CONSULTATION &rarr;
      </a>
    </div>
  </div>
</div>
```

### Content Section (Award-Winning)
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** credibility, education
- **Tags:** text-content, awards-list, two-column
- **Reusability:** medium

```html
<div class="comp-content-awards">
  <style>
    .comp-content-awards {
      --bg-color: #ffffff;
      --text-main: #404040;
      --heading-color: #152738;
      --accent-red: #c22c24;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      background-color: var(--bg-color);
      padding: 100px 5%;
      color: var(--text-main);
      font-family: var(--font-sans);
    }

    .comp-content-awards .container {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      gap: 80px;
      align-items: flex-start;
    }

    .comp-content-awards .text-column {
      flex: 1;
      max-width: 600px;
    }

    .comp-content-awards h2 {
      font-family: var(--font-serif);
      color: var(--heading-color);
      font-size: 32px;
      font-weight: 400;
      line-height: 1.3;
      margin-bottom: 30px;
      text-transform: uppercase;
    }

    .comp-content-awards p {
      font-size: 14px;
      line-height: 1.8;
      margin-bottom: 20px;
      color: #666666;
    }

    .comp-content-awards .list-grid {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 15px;
      margin-top: 30px;
      margin-bottom: 30px;
    }

    .comp-content-awards .list-item {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      font-size: 13px;
      color: #666666;
    }

    .comp-content-awards .list-item::before {
      content: '→';
      color: var(--text-main);
    }

    .comp-content-awards .awards-column {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 40px;
      position: relative;
      padding-left: 40px;
    }

    /* Vertical line for awards */
    .comp-content-awards .awards-column::before {
      content: '';
      position: absolute;
      left: 19px;
      top: 10px;
      bottom: 10px;
      width: 1px;
      background-color: #e0e0e0;
    }

    .comp-content-awards .award-item {
      position: relative;
    }

    .comp-content-awards .award-item::before {
      content: '';
      position: absolute;
      left: -24px;
      top: 8px;
      width: 7px;
      height: 7px;
      background-color: var(--accent-red);
      border-radius: 50%;
    }

    .comp-content-awards .award-title {
      font-family: var(--font-serif);
      font-size: 20px;
      color: var(--heading-color);
      margin-bottom: 5px;
      text-transform: uppercase;
    }

    .comp-content-awards .award-desc {
      font-size: 13px;
      color: #666666;
      font-style: italic;
    }

    .comp-content-awards .view-history {
      display: inline-block;
      margin-top: 20px;
      color: var(--accent-red);
      text-decoration: none;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    @media (max-width: 1024px) {
      .comp-content-awards .container {
        flex-direction: column;
      }
      .comp-content-awards .text-column,
      .comp-content-awards .awards-column {
        max-width: 100%;
      }
    }

    @media (max-width: 600px) {
      .comp-content-awards .list-grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="container">
    <div class="text-column">
      <h2>AWARD-WINNING<br>PERSONAL INJURY & MASS<br>TORT LAWYERS</h2>
      <p>If you suffered serious injuries because of someone else's negligence, carelessness, or recklessness, you're probably facing considerable medical bills and other associated expenses. Because of your pain and medical issues, you've probably lost time at work, which means you may be missing paychecks and falling behind on other bills. You need to find a skilled personal injury and mass tort lawyer now.</p>
      <p>If you're searching for "experienced personal injury lawyers near me," or you have questions about bringing a mass tort claim, you've come to the right place!</p>
      <p>Our Florida personal injury lawyers and mass tort lawyers serve clients throughout Florida. No matter where you live, you can rest assured knowing that you have a dedicated mass tort or personal injury attorney nearby. Simply find the nearest [Law Group] office and reach out by phone or online for a free case evaluation.</p>
      
      <h2 style="font-size: 24px; margin-top: 40px;">THE [LAW GROUP]<br>DIFFERENCE</h2>
      <p>Our personal injury and mass tort attorneys are known as fighters who get the best results possible for every client. Our experienced legal team handles many different areas of personal injury law, including complicated nationwide mass tort cases.</p>
      <p>We will meet with you one-on-one to discuss your case for free, regardless of your type of accident or injury.</p>
      <p>An experienced and compassionate lawyer will work directly with you to properly handle your claim and meet all your needs.</p>
      <p>Our dedicated legal team will act quickly to identify all potential sources of compensation and aggressively pursue the maximum compensation you deserve.</p>
      <p>After suffering a personal injury, you can contact us when you need a:</p>
      
      <div class="list-grid">
        <div class="list-item">Car accident lawyer</div>
        <div class="list-item">Truck accident lawyer</div>
        <div class="list-item">Motorcycle accident lawyer</div>
      </div>

      <p>Or maybe you have been harmed by a dangerous product, drug, or medical device. Our mass tort lawyers can help you file a legal claim such as:</p>

      <div class="list-grid">
        <div class="list-item">Suboxone lawsuit</div>
        <div class="list-item">Toxic baby food autism lawsuit</div>
        <div class="list-item">Roblox lawsuit</div>
      </div>

      <p>Throughout your injury claim, you can feel comfortable knowing that you owe us nothing until we recover compensation for you.</p>
    </div>

    <div class="awards-column">
      <div class="award-item">
        <div class="award-title">FLORIDA TRENDS LEGAL ELITE 2014, 2019, 2020, & 2022</div>
        <div class="award-desc">Selected By Fellow Florida Bar Members</div>
      </div>
      <div class="award-item">
        <div class="award-title">TOP 100 LAWYERS</div>
        <div class="award-desc">National Trial Lawyers</div>
      </div>
      <div class="award-item">
        <div class="award-title">CLIENTS CHOICE FOR PERSONAL INJURY</div>
        <div class="award-desc">Avvo.com</div>
      </div>
      <div class="award-item">
        <div class="award-title">BEST LAWYERS OF 2022</div>
        <div class="award-desc">Best Lawyers</div>
      </div>
      <div class="award-item">
        <div class="award-title">FLORIDA SUPER LAWYER '13, '14, '15, '16, '17, '18 & '19</div>
        <div class="award-desc">"Up and Comer" Florida Trend's Magazine</div>
      </div>
      <div class="award-item">
        <div class="award-title">MULTI-MILLION DOLLAR ADVOCATES FORUM</div>
        <div class="award-desc">Lifetime Member</div>
      </div>
      
      <a href="#" class="view-history">VIEW OUR FULL HISTORY &rarr;</a>
    </div>
  </div>
</div>
```

### Results / Case Studies
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** case-results, grid, cards
- **Reusability:** high

```html
<div class="comp-results-grid">
  <style>
    .comp-results-grid {
      --bg-color: #f4f4f5; /* Light gray */
      --card-bg: #ffffff;
      --text-dark: #152738;
      --text-light: #666666;
      --accent-red: #c22c24;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      background-color: var(--bg-color);
      padding: 80px 5%;
      font-family: var(--font-sans);
    }

    .comp-results-grid .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      max-width: 1400px;
      margin: 0 auto 50px auto;
      border-bottom: 1px solid #d1d5db;
      padding-bottom: 20px;
    }

    .comp-results-grid h2 {
      font-family: var(--font-serif);
      font-size: 36px;
      color: var(--text-dark);
      font-weight: 400;
      margin: 0;
    }

    .comp-results-grid select {
      padding: 10px 30px 10px 10px;
      border: none;
      background-color: transparent;
      font-family: var(--font-sans);
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--text-dark);
      cursor: pointer;
      appearance: none;
      background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23152738%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
      background-repeat: no-repeat;
      background-position: right 10px top 50%;
      background-size: 10px auto;
    }

    .comp-results-grid .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 30px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .comp-results-grid .card {
      background-color: var(--card-bg);
      padding: 40px 30px;
      position: relative;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    }

    /* Red corner triangle */
    .comp-results-grid .card::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 0;
      height: 0;
      border-style: solid;
      border-width: 0 30px 30px 0;
      border-color: transparent var(--accent-red) transparent transparent;
    }

    .comp-results-grid .card-type {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--text-dark);
      margin-bottom: 15px;
      font-weight: 600;
    }

    .comp-results-grid .card-amount {
      font-family: var(--font-serif);
      font-size: 38px;
      color: var(--accent-red);
      margin-bottom: 20px;
      display: block;
    }

    .comp-results-grid .card-desc {
      font-size: 13px;
      color: var(--text-light);
      line-height: 1.6;
    }

    .comp-results-grid .footer {
      text-align: center;
      max-width: 800px;
      margin: 50px auto 0 auto;
    }

    .comp-results-grid .disclaimer {
      font-size: 12px;
      color: var(--text-light);
      margin-bottom: 20px;
      line-height: 1.5;
    }

    .comp-results-grid .view-more {
      color: var(--accent-red);
      text-decoration: none;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    @media (max-width: 768px) {
      .comp-results-grid .header {
        flex-direction: column;
        align-items: flex-start;
        gap: 20px;
      }
    }
  </style>

  <div class="header">
    <h2>RESULTS WE GET – CASE STUDIES</h2>
    <select>
      <option>SELECT TITLE</option>
    </select>
  </div>

  <div class="grid">
    <div class="card">
      <div class="card-type">BURN INJURIES</div>
      <div class="card-amount">$5,000,000</div>
      <div class="card-desc">Car Accident Resulting In Burn Injuries</div>
    </div>
    <div class="card">
      <div class="card-type">TRAUMATIC BRAIN INJURY</div>
      <div class="card-amount">$2,250,000</div>
      <div class="card-desc">Physical assault due to negligent security at an apartment complex resulting in a traumatic brain injury.</div>
    </div>
    <div class="card">
      <div class="card-type">CAR ACCIDENT</div>
      <div class="card-amount">$1,875,000</div>
      <div class="card-desc">Car accident with disputed liability. Client underwent a one-level cervical fusion and suffered a mild traumatic brain injury.</div>
    </div>
    <div class="card">
      <div class="card-type">TRUCK ACCIDENT</div>
      <div class="card-amount">$1,750,000.00</div>
      <div class="card-desc">Shoulder Surgery With Mild TBI</div>
    </div>
    <div class="card">
      <div class="card-type">MOTORCYCLE ACCIDENT</div>
      <div class="card-amount">$1,150,000</div>
      <div class="card-desc">Motorcycle accident caused by at-fault driver making an illegal left turn. Our client sustained a fractured elbow and multiple fractures to his left hand resulting in two surgeries and road rash.</div>
    </div>
    <div class="card">
      <div class="card-type">MOTORCYCLE ACCIDENT</div>
      <div class="card-amount">$1,000,000.00</div>
      <div class="card-desc">Motorcycle Accident Caused a TBI</div>
    </div>
  </div>

  <div class="footer">
    <p class="disclaimer">DISCLAIMER: These case results do not constitute a guarantee, warranty, or prediction regarding the outcome of your legal matter.</p>
    <a href="#" class="view-more">VIEW MORE CASE STUDIES &rarr;</a>
  </div>
</div>
```

### Cases We Take
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, navigation
- **Tags:** dark-theme, grid, lawsuit-types
- **Reusability:** high

```html
<div class="comp-cases-grid">
  <style>
    .comp-cases-grid {
      --bg-main: #152738; /* Dark blue */
      --bg-card: #1a2f42; /* Slightly lighter blue for cards */
      --text-light: #a1a5aa;
      --text-white: #ffffff;
      --accent-gold: #b99476;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      background-color: var(--bg-main);
      padding: 80px 5%;
      font-family: var(--font-sans);
    }

    .comp-cases-grid h2 {
      font-family: var(--font-serif);
      font-size: 36px;
      color: var(--text-white);
      text-align: center;
      font-weight: 400;
      margin-bottom: 50px;
      letter-spacing: 1px;
    }

    .comp-cases-grid .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 30px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .comp-cases-grid .card {
      background-color: var(--bg-card);
      padding: 50px 40px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .comp-cases-grid .card h3 {
      font-family: var(--font-serif);
      font-size: 22px;
      color: var(--accent-gold);
      font-weight: 400;
      margin-bottom: 20px;
      line-height: 1.3;
      text-transform: uppercase;
    }

    .comp-cases-grid .card p {
      font-size: 13px;
      color: var(--text-light);
      line-height: 1.8;
      margin-bottom: 30px;
      flex-grow: 1;
    }

    .comp-cases-grid .read-more {
      color: var(--text-white);
      text-decoration: none;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: color 0.3s ease;
    }

    .comp-cases-grid .read-more:hover {
      color: var(--accent-gold);
    }

    .comp-cases-grid .view-all {
      text-align: center;
      margin-top: 60px;
    }

    .comp-cases-grid .view-all a {
      color: var(--text-white);
      text-decoration: none;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
    }

    @media (max-width: 768px) {
      .comp-cases-grid .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <h2>CASES WE TAKE</h2>

  <div class="grid">
    <div class="card">
      <h3>FIREFIGHTING FOAM AFFF LAWSUIT (JUNE 2025)</h3>
      <p>For decades, firefighters, including military and civilian units, used Aqueous Film-Forming Foam (AFFF) to suppress fires. AFFF was also used in fires and training exercises across multiple organizations. Unfortunately, many of the chemicals found in AFFF can build up in the body over time, negatively impacting overall human health. If you were exposed to these [...]</p>
      <a href="#" class="read-more">READ MORE &rarr;</a>
    </div>
    <div class="card">
      <h3>ROBLOX SEXUAL ABUSE LAWSUIT & CHILD EXPLOITATION CLAIMS</h3>
      <p>We Represent Roblox Sexual Abuse Victims and Victims of Child Exploitation or Grooming Why is Roblox Getting Sued? Lax safety measures and inadequate moderation allow online predators free access to engage in child sexual exploitation and grooming Legally Reviewed by [Attorney Name] [Attorney Name] is a national mass tort attorney who primarily focuses on representing [...]</p>
      <a href="#" class="read-more">READ MORE &rarr;</a>
    </div>
    <div class="card">
      <h3>OZEMPIC LAWSUIT LAWYER – JANUARY 2026</h3>
      <p>Articles and advertisements for the prescription drug Ozempic are all over the web, television, print, and more. You may see remarkable weight loss stories featuring some celebrities who easily dropped a lot of weight by taking Ozempic. However, many horror stories illustrate serious Ozempic side effects and the medical issues that can accompany this product. [...]</p>
      <a href="#" class="read-more">READ MORE &rarr;</a>
    </div>
    <div class="card">
      <h3>BABY FOOD AUTISM LAWSUIT – DECEMBER 2025 UPDATE</h3>
      <p>We Represent Children With Autism Spectrum Disorder Who Were Exposed to Heavy Metals in Baby Foods Legally Reviewed & Fact-Checked This page was written and fact checked by [Attorney Name]. [Attorney Name] has been a licensed attorney for twenty years and has collected over $250 Million in compensation for injured clients. Further, [Attorney Name] is actively involved [...]</p>
      <a href="#" class="read-more">READ MORE &rarr;</a>
    </div>
    <div class="card">
      <h3>SUBOXONE TOOTH DECAY LAWSUIT</h3>
      <p>Legally Reviewed This article has been reviewed, fact-checked, and updated by [Attorney Name] and [Partner Name]. [Attorney Name] and [Partner Name] have a combined 45 years of experience practicing law and have represented over 10,000 clients who sustained injuries as a result of negligence. [Attorney Name] and [Partner Name] focus much of their practice on mass tort litigation handling [...]</p>
      <a href="#" class="read-more">READ MORE &rarr;</a>
    </div>
    <div class="card">
      <h3>HAIR RELAXER CANCER LAWSUIT</h3>
      <p>Every day, many women turn to hair relaxers to get the straight hair they dream of. They often use chemical straightening products to break the bonds between the twisted protein levels at the hair's core and reform them while the hair remains straight. African American women, who may be more likely to have naturally curly [...]</p>
      <a href="#" class="read-more">READ MORE &rarr;</a>
    </div>
    <div class="card">
      <h3>BARD POWER PORT LAWSUIT (APRIL 2026 UPDATE)</h3>
      <p>Lawsuits against Bard Access Systems, Inc., and its parent company, Becton, Dickinson & Co., are being filed for failure to inform and warn patients and healthcare professionals about the potential risks associated with the Bard Power Port. The nationwide Bard Power Port Lawsuit involves patients who have reported dangerous conditions, such as blood clots and [...]</p>
      <a href="#" class="read-more">READ MORE &rarr;</a>
    </div>
    <div class="card">
      <h3>DETENTION CENTER AND REFORMATORY SCHOOL SEXUAL ABUSE LAWSUITS</h3>
      <p>The juvenile justice system in the United States has its roots in reformatory schools, which later motivated the development of detention centers for young offenders. These types of facilities were meant to accommodate the needs of a younger population and deter them from a life of crime using strong discipline. Instead, many such institutions became [...]</p>
      <a href="#" class="read-more">READ MORE &rarr;</a>
    </div>
  </div>

  <div class="view-all">
    <a href="#">VIEW ALL PRACTICE AREAS &rarr;</a>
  </div>
</div>
```

### Video / About Section
- **Category:** Trust-Building
- **Position:** mid page
- **Conversion Function:** credibility
- **Tags:** video-thumbnail, dark-theme, split-layout
- **Reusability:** medium

```html
<div class="comp-video-about">
  <style>
    .comp-video-about {
      --bg-color: #081421; /* Very dark blue/black */
      --text-white: #ffffff;
      --text-light: #a1a5aa;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      background-color: var(--bg-color);
      padding: 100px 5%;
      display: flex;
      align-items: center;
      gap: 60px;
      font-family: var(--font-sans);
    }

    .comp-video-about .video-container {
      flex: 1;
      position: relative;
      aspect-ratio: 16/9;
      background-color: #1a1a1a;
      border: 1px solid rgba(255,255,255,0.1);
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
    }

    /* Placeholder for video thumbnail */
    .comp-video-about .video-container::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: linear-gradient(45deg, #152738, #081421);
      opacity: 0.5;
    }

    .comp-video-about .play-btn {
      position: relative;
      z-index: 2;
      width: 80px;
      height: 80px;
      border: 2px solid var(--text-white);
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      background: transparent;
      transition: transform 0.3s ease;
    }

    .comp-video-about .video-container:hover .play-btn {
      transform: scale(1.1);
    }

    .comp-video-about .play-btn svg {
      width: 30px;
      height: 30px;
      fill: var(--text-white);
      margin-left: 5px; /* optical alignment */
    }

    .comp-video-about .text-content {
      flex: 1;
      max-width: 600px;
    }

    .comp-video-about h2 {
      font-family: var(--font-serif);
      font-size: clamp(32px, 4vw, 48px);
      color: var(--text-white);
      font-weight: 400;
      line-height: 1.2;
      margin-bottom: 20px;
    }

    .comp-video-about h3 {
      font-family: var(--font-serif);
      font-size: 18px;
      color: var(--text-white);
      font-weight: 400;
      margin-bottom: 30px;
      letter-spacing: 1px;
    }

    .comp-video-about p {
      font-size: 14px;
      color: var(--text-light);
      line-height: 1.8;
      margin-bottom: 20px;
    }

    .comp-video-about .read-story {
      display: inline-block;
      margin-top: 20px;
      color: var(--text-white);
      text-decoration: none;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
    }

    @media (max-width: 1024px) {
      .comp-video-about {
        flex-direction: column;
      }
      .comp-video-about .video-container {
        width: 100%;
      }
    }
  </style>

  <div class="video-container">
    <div class="play-btn">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </div>
  </div>

  <div class="text-content">
    <h2>HI, I'M,<br>[ATTORNEY NAME]</h2>
    <h3>I HAVE A VERY PERSONAL REASON FOR WANTING TO HELP YOU.</h3>
    <p>I've been in your shoes. When I was 14, my father got in a serious car accident—and the lawyer he hired off a magazine advertisement was incompetent.</p>
    <p>Since then, I've been devoted to giving you the service I wish my family had back then. For me, it's personal. I've helped create the very law firm I wish my father had hired. And I devote my life to giving you the service I wish he had.</p>
    <a href="#" class="read-story">READ MY STORY &rarr;</a>
  </div>
</div>
```

### Testimonials
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** red-background, stars, quote
- **Reusability:** medium

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-color: #c22c24; /* Primary Red */
      --text-color: #ffffff;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      background-color: var(--bg-color);
      color: var(--text-color);
      padding: 80px 5%;
      text-align: center;
      font-family: var(--font-sans);
    }

    .comp-testimonials .subtitle {
      font-size: 10px;
      letter-spacing: 3px;
      text-transform: uppercase;
      margin-bottom: 10px;
      display: block;
      opacity: 0.9;
    }

    .comp-testimonials h2 {
      font-family: var(--font-serif);
      font-size: 36px;
      font-weight: 400;
      margin-bottom: 30px;
      letter-spacing: 2px;
    }

    .comp-testimonials .stars {
      color: #fff300; /* Yellow stars */
      font-size: 20px;
      margin-bottom: 30px;
      letter-spacing: 5px;
    }

    .comp-testimonials .quote {
      max-width: 800px;
      margin: 0 auto 40px auto;
      font-size: 16px;
      line-height: 1.8;
      font-weight: 300;
    }

    .comp-testimonials .quote strong {
      font-weight: 600;
    }

    .comp-testimonials .author {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
      font-family: var(--font-serif);
      font-size: 18px;
      letter-spacing: 1px;
    }

    .comp-testimonials .author-icon {
      width: 30px;
      height: 30px;
      background-color: var(--text-color);
      color: var(--bg-color);
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      font-family: var(--font-sans);
      font-weight: bold;
      font-size: 14px;
    }

    .comp-testimonials .nav-arrows {
      display: flex;
      justify-content: space-between;
      max-width: 1000px;
      margin: -60px auto 0 auto;
      position: relative;
      z-index: 10;
      pointer-events: none; /* Let clicks pass through to content if needed, but buttons should be clickable */
    }

    .comp-testimonials .arrow-btn {
      background: transparent;
      border: none;
      color: var(--text-color);
      font-size: 30px;
      cursor: pointer;
      pointer-events: auto;
      opacity: 0.7;
      transition: opacity 0.3s;
    }

    .comp-testimonials .arrow-btn:hover {
      opacity: 1;
    }

    @media (max-width: 768px) {
      .comp-testimonials .nav-arrows {
        margin-top: 20px;
        justify-content: center;
        gap: 40px;
      }
    }
  </style>

  <span class="subtitle">CLIENT SUCCESS STORIES</span>
  <h2>TESTIMONIALS</h2>
  
  <div class="stars">★★★★★</div>

  <div class="quote">
    <strong>Took away all the hassle with the insurance company.</strong> Attorney [Name] took care of all the hassles and paperwork I was being sent by the Insurance Companies. This allowed me to treat with the doctors and focus on getting better. They handled all the doctor's bill and even got them reduced to put more money in my pocket.
  </div>

  <div class="author">
    <div class="author-icon">G</div>
    — BRYAN
  </div>

  <div class="nav-arrows">
    <button class="arrow-btn" aria-label="Previous">&larr;</button>
    <button class="arrow-btn" aria-label="Next">&rarr;</button>
  </div>
</div>
```

### Reasons to Choose Us (Accordion)
- **Category:** FAQ Accordion
- **Position:** lower page
- **Conversion Function:** education, credibility
- **Tags:** numbered-list, dropdown, white-background
- **Reusability:** medium

```html
<div class="comp-reasons-accordion">
  <style>
    .comp-reasons-accordion {
      --bg-color: #ffffff;
      --text-dark: #152738;
      --text-light: #666666;
      --border-color: #e5e7eb;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      background-color: var(--bg-color);
      padding: 100px 5%;
      font-family: var(--font-sans);
    }

    .comp-reasons-accordion .container {
      max-width: 1000px;
      margin: 0 auto;
    }

    .comp-reasons-accordion .subtitle {
      text-align: center;
      font-size: 10px;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: var(--text-light);
      margin-bottom: 15px;
      display: block;
    }

    .comp-reasons-accordion h2 {
      text-align: center;
      font-family: var(--font-serif);
      font-size: 32px;
      color: var(--text-dark);
      font-weight: 400;
      margin-bottom: 60px;
      line-height: 1.3;
    }

    .comp-reasons-accordion .accordion-item {
      border-top: 1px solid var(--border-color);
      padding: 30px 0;
      display: flex;
      align-items: center;
      gap: 30px;
      cursor: pointer;
    }

    .comp-reasons-accordion .accordion-item:last-child {
      border-bottom: 1px solid var(--border-color);
    }

    .comp-reasons-accordion .number {
      font-family: var(--font-serif);
      font-size: 24px;
      color: var(--text-light);
      min-width: 40px;
    }

    .comp-reasons-accordion .title {
      font-family: var(--font-serif);
      font-size: 18px;
      color: var(--text-dark);
      flex-grow: 1;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .comp-reasons-accordion .icon {
      color: var(--text-light);
      font-size: 20px;
    }

    @media (max-width: 768px) {
      .comp-reasons-accordion .accordion-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
        position: relative;
      }
      .comp-reasons-accordion .icon {
        position: absolute;
        right: 0;
        top: 30px;
      }
    }
  </style>

  <div class="container">
    <span class="subtitle">HERE ARE THE TOP 5 REASONS YOU SHOULD</span>
    <h2>PARTNER WITH [LAW GROUP]<br>ACCIDENT INJURY LAWYERS</h2>

    <div class="accordion-item">
      <div class="number">#1 —</div>
      <div class="title">MANY TV FIRMS ARE SETTLEMENT MILLS— WE'RE LITIGATION BULLDOGS</div>
      <div class="icon">∨</div>
    </div>
    
    <div class="accordion-item">
      <div class="number">#2 —</div>
      <div class="title">QUALITY OVER QUANTITY</div>
      <div class="icon">∨</div>
    </div>

    <div class="accordion-item">
      <div class="number">#3 —</div>
      <div class="title">WE HAVE THE FINANCIAL RESOURCES TO LEVEL THE PLAYING FIELD WITH THE INSURANCE COMPANIES</div>
      <div class="icon">∨</div>
    </div>

    <div class="accordion-item">
      <div class="number">#4 —</div>
      <div class="title">WE MAKE SURE YOU GET THE MEDICAL CARE YOU NEED, EVEN IF YOU CAN'T AFFORD IT NOW</div>
      <div class="icon">∨</div>
    </div>

    <div class="accordion-item">
      <div class="number">#5 —</div>
      <div class="title">OUR FIRM'S MISSION STEMS FROM A STORY JUST LIKE YOURS</div>
      <div class="icon">∨</div>
    </div>
  </div>
</div>
```

### Footer
- **Category:** Footer
- **Position:** bottom
- **Conversion Function:** navigation, credibility
- **Tags:** dark-theme, logo, social-icons, legal-links
- **Reusability:** high

```html
<div class="comp-footer">
  <style>
    .comp-footer {
      --bg-color: #081421; /* Very dark blue/black */
      --text-main: #ffffff;
      --text-muted: #a1a5aa;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      background-color: var(--bg-color);
      color: var(--text-main);
      padding: 80px 5% 40px 5%;
      font-family: var(--font-sans);
    }

    .comp-footer .container {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 40px;
    }

    .comp-footer .logo-area {
      max-width: 400px;
    }

    .comp-footer h2 {
      font-family: var(--font-serif);
      font-size: 32px;
      font-weight: 400;
      line-height: 1.3;
      margin-bottom: 30px;
      letter-spacing: 1px;
    }

    .comp-footer .phone {
      font-size: 14px;
      color: var(--text-muted);
      margin-bottom: 30px;
    }

    .comp-footer .phone strong {
      color: var(--text-main);
    }

    .comp-footer .social-icons

---

## Page: Desktop-Light.Png

<!-- RECONSTRUCTION FAILED: Gemini blocked: unknown -->

---

## Page: Dolmanlaw-Com-Logo.Png

### Double Line Graphic Divider
- **Category:** Graphic Element / Divider
- **Position:** Any
- **Conversion Function:** visual-separation, branding
- **Tags:** divider, graphic, brand-element, responsive
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="comp-double-line-divider">
  <style>
    .comp-double-line-divider {
      /* Design Tokens */
      --color-primary-red: #c22c24; /* Mapped from --color-bg-3 / primary brand color */
      --color-bg-white: #ffffff;
      
      /* Component Variables */
      --line-thickness: 4px;
      --divider-height: 120px; /* Estimated based on image aspect ratio */
      
      width: 100%;
      background-color: var(--color-bg-white);
      display: block;
      box-sizing: border-box;
    }

    .comp-double-line-divider .divider-box {
      width: 100%;
      height: var(--divider-height);
      border-top: var(--line-thickness) solid var(--color-primary-red);
      border-bottom: var(--line-thickness) solid var(--color-primary-red);
      box-sizing: border-box;
    }

    /* Responsive adjustments if needed, though this scales naturally */
    @media (max-width: 768px) {
      .comp-double-line-divider .divider-box {
        height: 80px; /* Slightly smaller gap on mobile */
        border-top-width: 3px;
        border-bottom-width: 3px;
      }
    }
  </style>
  
  <div class="divider-box" aria-hidden="true"></div>
</div>
```

**Design Tokens Used:**
- Colors: `--color-primary-red: #c22c24`, `--color-bg-white: #ffffff`
- Spacing/Sizing: `height: 120px`, `border-width: 4px`

---

## Page: Full-Page.Png

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --primary: #0048ff;
      --accent: #b99476;
      --text-light: #ffffff;
      --font-heading: 'Cinzel', serif;
      --font-body: 'Montserrat', sans-serif;
      position: relative;
      width: 100%;
      height: 700px;
      background-color: #1a1a1a;
      background-image: url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2000');
      background-size: cover;
      background-position: center 20%;
      display: flex;
      align-items: center;
      padding: 0 5%;
      box-sizing: border-box;
    }
    .comp-hero-section::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0) 100%);
      z-index: 1;
    }
    .comp-hero-content {
      position: relative;
      z-index: 2;
      max-width: 800px;
      padding-top: 100px;
    }
    .comp-hero-arrow {
      margin-bottom: 20px;
    }
    .comp-hero-arrow svg {
      width: 24px;
      height: 24px;
      stroke: var(--accent);
      stroke-width: 2;
      fill: none;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .comp-hero-title {
      font-family: var(--font-heading);
      font-size: 64px;
      line-height: 1.1;
      font-weight: 400;
      margin: 0 0 30px 0;
      letter-spacing: 1px;
    }
    .comp-hero-title .line-accent {
      color: var(--accent);
      display: block;
    }
    .comp-hero-title .line-light {
      color: var(--text-light);
      display: block;
    }
    .comp-hero-cta {
      display: inline-flex;
      align-items: center;
      color: var(--text-light);
      font-family: var(--font-body);
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 2px;
      text-decoration: none;
      text-transform: uppercase;
      transition: opacity 0.3s ease;
    }
    .comp-hero-cta:hover {
      opacity: 0.8;
    }
    .comp-hero-cta svg {
      margin-left: 12px;
      width: 18px;
      height: 18px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    @media (max-width: 768px) {
      .comp-hero-section { height: 500px; background-position: center; }
      .comp-hero-section::before { background: rgba(0,0,0,0.6); }
      .comp-hero-title { font-size: 42px; }
      .comp-hero-content { padding-top: 0; }
    }
  </style>
  <div class="comp-hero-content">
    <div class="comp-hero-arrow">
      <svg viewBox="0 0 24 24"><path d="M12 4v16m0 0l-6-6m6 6l6-6"/></svg>
    </div>
    <h1 class="comp-hero-title">
      <span class="line-accent">OUR FIGHT.</span>
      <span class="line-light">YOUR VICTORY.</span>
    </h1>
    <a href="#" class="comp-hero-cta">
      CONTACT US
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>
  </div>
</div>
```

```html
<div class="comp-stats-grid">
  <style>
    .comp-stats-grid {
      --bg-color: #c22c24;
      --text-color: #ffffff;
      --font-sans: 'Montserrat', sans-serif;
      --font-serif: 'Cinzel', serif;
      background-color: var(--bg-color);
      color: var(--text-color);
      padding: 80px 5%;
      font-family: var(--font-sans);
      box-sizing: border-box;
    }
    .comp-stats-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      gap: 60px;
      align-items: center;
    }
    .comp-stats-items {
      flex: 2;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0;
      text-align: center;
    }
    .comp-stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 30px 15px;
      border-right: 1px solid rgba(255,255,255,0.15);
      border-bottom: 1px solid rgba(255,255,255,0.15);
    }
    .comp-stat-item:nth-child(4n) { border-right: none; }
    .comp-stat-item:nth-last-child(-n+4) { border-bottom: none; }
    
    .comp-stat-number {
      font-size: 45px;
      font-weight: 300;
      margin-bottom: 8px;
      line-height: 1;
    }
    .comp-stat-label {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 1px;
      opacity: 0.9;
      line-height: 1.4;
      max-width: 150px;
    }
    .comp-stats-quote {
      flex: 1;
      font-size: 30px;
      font-weight: 300;
      line-height: 1.4;
      text-align: right;
      min-width: 300px;
    }
    .comp-stats-footer {
      width: 100%;
      text-align: center;
      margin-top: 60px;
    }
    .comp-stats-cta {
      color: var(--text-color);
      text-decoration: none;
      font-family: var(--font-serif);
      font-size: 24px;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      transition: opacity 0.3s ease;
    }
    .comp-stats-cta:hover {
      opacity: 0.8;
    }
    .comp-stats-cta svg {
      width: 24px;
      height: 24px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    @media (max-width: 1024px) {
      .comp-stats-items { grid-template-columns: repeat(2, 1fr); }
      .comp-stat-item:nth-child(2n) { border-right: none; }
      .comp-stat-item:nth-child(4n) { border-right: none; }
      .comp-stat-item:nth-last-child(-n+2) { border-bottom: none; }
      .comp-stat-item:nth-last-child(-n+4) { border-bottom: 1px solid rgba(255,255,255,0.15); }
      .comp-stat-item:nth-last-child(-n+2) { border-bottom: none; }
      .comp-stats-quote { text-align: center; margin-top: 20px; }
    }
    @media (max-width: 600px) {
      .comp-stats-items { grid-template-columns: 1fr; }
      .comp-stat-item { border-right: none !important; border-bottom: 1px solid rgba(255,255,255,0.15) !important; }
      .comp-stat-item:last-child { border-bottom: none !important; }
      .comp-stats-quote { font-size: 24px; min-width: 100%; }
      .comp-stats-cta { font-size: 18px; }
    }
  </style>
  <div class="comp-stats-container">
    <div class="comp-stats-items">
      <div class="comp-stat-item">
        <div class="comp-stat-number">$6.7M</div>
        <div class="comp-stat-label">WRONGFUL DEATH</div>
      </div>
      <div class="comp-stat-item">
        <div class="comp-stat-number">$5M</div>
        <div class="comp-stat-label">CAR ACCIDENT</div>
      </div>
      <div class="comp-stat-item">
        <div class="comp-stat-number">$3.2M</div>
        <div class="comp-stat-label">BRAIN INJURY</div>
      </div>
      <div class="comp-stat-item">
        <div class="comp-stat-number">$3.85M</div>
        <div class="comp-stat-label">TRUCK ACCIDENT</div>
      </div>
      <div class="comp-stat-item">
        <div class="comp-stat-number">400+</div>
        <div class="comp-stat-label">SETTLEMENTS THAT BEAT PRE-TRIAL OFFER</div>
      </div>
      <div class="comp-stat-item">
        <div class="comp-stat-number">$400+</div>
        <div class="comp-stat-label">MILLION IN SETTLEMENTS</div>
      </div>
      <div class="comp-stat-item">
        <div class="comp-stat-number">40K</div>
        <div class="comp-stat-label">THOUSANDS OF CLIENTS HELPED</div>
      </div>
      <div class="comp-stat-item">
        <div class="comp-stat-number">120+</div>
        <div class="comp-stat-label">COMBINED YEARS EXPERIENCE</div>
      </div>
    </div>
    <div class="comp-stats-quote">
      skillfully,<br>relentlessly,<br>and<br>compassionately<br>devoted to its<br>clients to<br>achieve true<br>justice.
    </div>
  </div>
  <div class="comp-stats-footer">
    <a href="#" class="comp-stats-cta">
      BOOK YOUR FREE CONSULTATION
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>
  </div>
</div>
```

```html
<div class="comp-content-hub">
  <style>
    .comp-content-hub {
      --font-sans: 'Montserrat', sans-serif;
      --font-serif: 'Cinzel', serif;
      --color-text: #666666;
      --color-heading: #152738;
      --color-red: #c22c24;
      --color-gold: #b99476;
      --bg-color: #ffffff;
      background-color: var(--bg-color);
      padding: 100px 5%;
      font-family: var(--font-sans);
      color: var(--color-text);
      box-sizing: border-box;
    }
    .comp-ch-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      gap: 80px;
    }
    .comp-ch-left {
      flex: 1.2;
    }
    .comp-ch-right {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .comp-ch-title {
      font-family: var(--font-serif);
      font-size: 32px;
      color: var(--color-heading);
      margin: 0 0 30px 0;
      line-height: 1.3;
      font-weight: 400;
    }
    .comp-ch-paragraph {
      font-size: 14px;
      line-height: 1.8;
      margin-bottom: 25px;
    }
    .comp-ch-list {
      list-style: none;
      padding: 0;
      margin: 20px 0 30px 0;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 15px;
    }
    .comp-ch-list li {
      font-size: 13px;
      display: flex;
      align-items: flex-start;
      gap: 10px;
    }
    .comp-ch-list li svg {
      width: 16px;
      height: 16px;
      fill: none;
      stroke: var(--color-gold);
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      flex-shrink: 0;
      margin-top: 2px;
    }
    
    /* Timeline */
    .comp-ch-timeline {
      position: relative;
      width: 100%;
      margin-top: 20px;
      display: flex;
      flex-direction: column;
    }
    .comp-ch-timeline::before {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      left: 50%;
      width: 1px;
      background-color: #e5e7eb;
      transform: translateX(-50%);
    }
    .comp-ch-timeline-item {
      display: flex;
      width: 100%;
      margin-bottom: 40px;
      position: relative;
    }
    .comp-ch-timeline-item:last-child {
      margin-bottom: 0;
    }
    .comp-ch-timeline-content {
      width: 50%;
      padding-right: 40px;
      text-align: right;
      box-sizing: border-box;
    }
    .comp-ch-timeline-item:nth-child(even) .comp-ch-timeline-content {
      margin-left: 50%;
      padding-right: 0;
      padding-left: 40px;
      text-align: left;
    }
    .comp-ch-timeline-dot {
      position: absolute;
      left: 50%;
      top: 5px;
      width: 8px;
      height: 8px;
      background-color: var(--color-red);
      border-radius: 50%;
      transform: translateX(-50%);
      z-index: 2;
    }
    .comp-ch-award-title {
      font-family: var(--font-serif);
      font-size: 18px;
      color: var(--color-heading);
      margin: 0 0 8px 0;
      line-height: 1.3;
    }
    .comp-ch-award-desc {
      font-size: 12px;
      margin: 0;
      color: var(--color-text);
    }
    .comp-ch-cta-wrapper {
      text-align: center;
      margin-top: 60px;
    }
    .comp-ch-cta {
      font-size: 13px;
      font-weight: 600;
      color: var(--color-red);
      text-decoration: none;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .comp-ch-cta svg {
      width: 16px;
      height: 16px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    @media (max-width: 992px) {
      .comp-ch-container { flex-direction: column; gap: 60px; }
      .comp-ch-list { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 768px) {
      .comp-ch-list { grid-template-columns: 1fr; }
      .comp-ch-timeline::before { left: 10px; }
      .comp-ch-timeline-content { width: 100%; padding-left: 40px !important; padding-right: 

---

## Page: Hero.Png

```html
<!-- Component Name: comp-hero-law-firm -->
<!-- Category: Hero -->
<!-- Position: above fold -->
<!-- Conversion Function: trust-building, direct-response -->
<!-- Tags: hero, dark-theme, sticky-chat, accessibility-widget, serif-headings -->
<!-- Reusability: high -->

<div class="comp-hero-law-firm">
  <style>
    .comp-hero-law-firm {
      --color-primary: #0048ff;
      --color-accent: #c49a6c; /* Adjusted gold/tan for visual match */
      --color-white: #ffffff;
      --color-black: #000000;
      --color-red: #c22c24;
      --color-chat-bg: #85a3c6; /* Muted blue for chat widget */
      --font-serif: 'Cinzel', 'Times New Roman', Times, serif;
      --font-sans: 'Montserrat', system-ui, -apple-system, sans-serif;
      
      position: relative;
      width: 100%;
      height: 100vh;
      min-height: 700px;
      background-color: var(--color-black);
      font-family: var(--font-sans);
      overflow: hidden;
    }

    /* Background Image & Overlays */
    .comp-hero-law-firm::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      /* Placeholder image representing a law firm team */
      background-image: url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2000');
      background-size: cover;
      background-position: center 20%;
      filter: grayscale(100%);
      z-index: 0;
    }

    .comp-hero-law-firm::after {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.1) 100%);
      z-index: 1;
    }

    /* Navigation */
    .comp-hero-law-firm .hero-nav {
      position: relative;
      z-index: 10;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 25px 50px;
      border-bottom: 1px solid rgba(255,255,255,0.15);
    }

    .comp-hero-law-firm .nav-logo {
      display: flex;
      align-items: center;
      color: var(--color-white);
      text-decoration: none;
    }

    .comp-hero-law-firm .logo-mark {
      font-family: var(--font-serif);
      font-size: 42px;
      line-height: 1;
      margin-right: 12px;
    }

    .comp-hero-law-firm .logo-text {
      display: flex;
      flex-direction: column;
    }

    .comp-hero-law-firm .logo-text .line1 {
      font-family: var(--font-serif);
      font-size: 18px;
      letter-spacing: 1px;
      line-height: 1.1;
    }

    .comp-hero-law-firm .logo-text .line2 {
      font-size: 10px;
      color: rgba(255,255,255,0.7);
      letter-spacing: 0.5px;
    }

    .comp-hero-law-firm .nav-links {
      display: flex;
      gap: 35px;
      align-items: center;
    }

    .comp-hero-law-firm .nav-item {
      display: flex;
      flex-direction: column;
      color: var(--color-white);
      text-decoration: none;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.5px;
      transition: opacity 0.2s;
    }

    .comp-hero-law-firm .nav-item:hover {
      opacity: 0.7;
    }

    .comp-hero-law-firm .nav-line-1,
    .comp-hero-law-firm .nav-line-2 {
      line-height: 1.3;
    }

    .comp-hero-law-firm .nav-actions {
      display: flex;
      gap: 15px;
    }

    .comp-hero-law-firm .icon-btn {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      border: 1px solid var(--color-white);
      background: transparent;
      color: var(--color-white);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s;
    }

    .comp-hero-law-firm .icon-btn:hover {
      background: rgba(255,255,255,0.1);
    }

    .comp-hero-law-firm .phone-btn {
      background-color: var(--color-white);
      color: var(--color-black);
    }

    .comp-hero-law-firm .phone-btn:hover {
      background-color: #f0f0f0;
    }

    /* Main Content */
    .comp-hero-law-firm .content-wrapper {
      position: relative;
      z-index: 10;
      display: flex;
      height: calc(100% - 100px);
      padding: 0 50px;
      align-items: center;
    }

    .comp-hero-law-firm .decorative-line {
      width: 4px;
      height: 450px;
      background-color: var(--color-white);
      margin-right: 50px;
    }

    .comp-hero-law-firm .text-container {
      position: relative;
      padding-left: 20px;
    }

    .comp-hero-law-firm .abstract-shape {
      position: absolute;
      top: -60px;
      left: -40px;
      width: 320px;
      height: 420px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 0 210px 210px 0;
      z-index: -1;
    }

    .comp-hero-law-firm .curved-arrow {
      position: absolute;
      top: -90px;
      left: 120px;
      width: 120px;
      height: 120px;
      z-index: 0;
    }

    .comp-hero-law-firm .heading-gold {
      font-family: var(--font-serif);
      color: var(--color-accent);
      font-size: 110px;
      font-weight: 400;
      line-height: 1.05;
      margin: 0;
      letter-spacing: -2px;
    }

    .comp-hero-law-firm .heading-white {
      font-family: var(--font-serif);
      color: var(--color-white);
      font-size: 110px;
      font-weight: 400;
      line-height: 1.05;
      margin: 0 0 40px 0;
      letter-spacing: -2px;
    }

    .comp-hero-law-firm .cta-link {
      color: var(--color-white);
      text-decoration: none;
      font-size: 18px;
      font-weight: 600;
      letter-spacing: 3px;
      display: inline-flex;
      align-items: center;
      text-transform: uppercase;
      transition: opacity 0.2s;
    }

    .comp-hero-law-firm .cta-link:hover {
      opacity: 0.8;
    }

    .comp-hero-law-firm .cta-link .arrow {
      margin-left: 15px;
      font-size: 24px;
      font-weight: 300;
    }

    /* Floating Widgets */
    .comp-hero-law-firm .widget-accessibility {
      position: fixed;
      bottom: 40px;
      left: 40px;
      width: 50px;
      height: 50px;
      background-color: var(--color-primary);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 100;
      cursor: pointer;
      border: 2px solid var(--color-white);
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    }

    .comp-hero-law-firm .widget-accessibility svg {
      width: 26px;
      height: 26px;
      fill: var(--color-white);
    }

    .comp-hero-law-firm .widget-chat-container {
      position: fixed;
      bottom: 40px;
      right: 40px;
      z-index: 100;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
    }

    .comp-hero-law-firm .chat-popup {
      background-color: var(--color-white);
      border-radius: 8px;
      width: 340px;
      margin-bottom: 25px;
      position: relative;
      box-shadow: 0 12px 30px rgba(0,0,0,0.25);
      overflow: visible;
    }

    .comp-hero-law-firm .chat-popup::after {
      content: '';
      position: absolute;
      bottom: -12px;
      right: 25px;
      border-width: 12px 12px 0;
      border-style: solid;
      border-color: var(--color-white) transparent transparent transparent;
    }

    .comp-hero-law-firm .chat-popup-top {
      background-color: var(--color-chat-bg);
      padding: 25px 20px;
      border-radius: 8px 8px 0 0;
      position: relative;
    }

    .comp-hero-law-firm .chat-close {
      position: absolute;
      top: 12px;
      right: 15px;
      background: none;
      border: none;
      color: var(--color-white);
      font-size: 24px;
      cursor: pointer;
      line-height: 1;
      opacity: 0.8;
    }

    .comp-hero-law-firm .chat-close:hover {
      opacity: 1;
    }

    .comp-hero-law-firm .chat-header {
      display: flex;
      align-items: center;
    }

    .comp-hero-law-firm .chat-avatar {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      border: 3px solid var(--color-white);
      margin-right: 15px;
      object-fit: cover;
    }

    .comp-hero-law-firm .chat-text {
      color: var(--color-white);
    }

    .comp-hero-law-firm .chat-text strong {
      display: block;
      font-size: 18px;
      margin-bottom: 6px;
      font-weight: 700;
    }

    .comp-hero-law-firm .chat-text p {
      font-size: 14px;
      margin: 0;
      line-height: 1.4;
      opacity: 0.9;
    }

    .comp-hero-law-firm .chat-popup-bottom {
      padding: 20px;
      background-color: var(--color-white);
      border-radius: 0 0 8px 8px;
    }

    .comp-hero-law-firm .chat-btn {
      width: 100%;
      background-color: var(--color-red);
      color: var(--color-white);
      border: none;
      padding: 15px;
      border-radius: 4px;
      font-weight: 700;
      font-size: 15px;
      cursor: pointer;
      transition: background-color 0.2s;
    }

    .comp-hero-law-firm .chat-btn:hover {
      background-color: #a8251e;
    }

    .comp-hero-law-firm .chat-trigger {
      width: 65px;
      height: 65px;
      background-color: var(--color-chat-bg);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      position: relative;
      box-shadow: 0 6px 16px rgba(0,0,0,0.2);
    }

    .comp-hero-law-firm .chat-trigger svg {
      width: 34px;
      height: 34px;
      fill: var(--color-white);
    }

    .comp-hero-law-firm .chat-badge {
      position: absolute;
      top: -10px;
      right: -10px;
      background-color: var(--color-red);
      color: var(--color-white);
      font-size: 13px;
      font-weight: 700;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 2px solid var(--color-white);
    }

    /* Responsive */
    @media (max-width: 1200px) {
      .comp-hero-law-firm .nav-links {
        display: none; /* Simplify nav for smaller screens */
      }
      .comp-hero-law-firm .heading-gold,
      .comp-hero-law-firm .heading-white {
        font-size: 80px;
      }
    }

    @media (max-width: 768px) {
      .comp-hero-law-firm .hero-nav {
        padding: 20px;
      }
      .comp-hero-law-firm .content-wrapper {
        padding: 0 20px;
      }
      .comp-hero-law-firm .decorative-line {
        height: 300px;
        margin-right: 20px;
      }
      .comp-hero-law-firm .heading-gold,
      .comp-hero-law-firm .heading-white {
        font-size: 55px;
      }
      .comp-hero-law-firm .abstract-shape {
        width: 220px;
        height: 320px;
        top: -40px;
      }
      .comp-hero-law-firm .curved-arrow {
        width: 80px;
        height: 80px;
        top: -60px;
        left: 80px;
      }
      .comp-hero-law-firm .widget-chat-container {
        bottom: 20px;
        right: 20px;
      }
      .comp-hero-law-firm .widget-accessibility {
        bottom: 20px;
        left: 20px;
      }
      .comp-hero-law-firm .chat-popup {
        width: 300px;
      }
    }
  </style>

  <!-- Navigation -->
  <header class="hero-nav">
    <a href="#" class="nav-logo">
      <div class="logo-mark">D</div>
      <div class="logo-text">
        <span class="line1">COMPANY NAME</span>
        <span class="line2">Accident Injury Lawyers, PA</span>
      </div>
    </a>
    
    <nav class="nav-links">
      <a href="#" class="nav-item">
        <span class="nav-line-1">DANGEROUS</span>
        <span class="nav-line-2">DRUGS</span>
      </a>
      <a href="#" class="nav-item">
        <span class="nav-line-1">CHEMICAL</span>
        <span class="nav-line-2">EXPOSURE</span>
      </a>
      <a href="#" class="nav-item">
        <span class="nav-line-1">DEFECTIVE</span>
        <span class="nav-line-2">PRODUCTS</span>
      </a>
      <a href="#" class="nav-item">
        <span class="nav-line-1">OTHER</span>
        <span class="nav-line-2">LAWSUITS</span>
      </a>
      <a href="#" class="nav-item">
        <span class="nav-line-1">PERSONAL</span>
        <span class="nav-line-2">INJURY</span>
      </a>
      <a href="#" class="nav-item" style="justify-content: center;">
        <span class="nav-line-1">ABOUT</span>
        <span class="nav-line-2">US</span>
      </a>
      <a href="#" class="nav-item" style="justify-content: center;">
        <span class="nav-line-1">CONTACT</span>
      </a>
    </nav>

    <div class="nav-actions">
      <button class="icon-btn search-btn" aria-label="Search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px;">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
      </button>
      <button class="icon-btn phone-btn" aria-label="Call Us">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px;">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
        </svg>
      </button>
    </div>
  </header>

  <!-- Main Content -->
  <main class="content-wrapper">
    <div class="decorative-line"></div>
    <div class="text-container">
      <div class="abstract-shape"></div>
      
      <svg class="curved-arrow" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 20 C 40 20, 60 40, 70 80" stroke="var(--color-accent)" stroke-width="2" fill="none" />
        <polyline points="55,70 70,80 75,60" stroke="var(--color-accent)" stroke-width="2" fill="none" />
      </svg>

      <h1 class="heading-gold">OUR FIGHT.</h1>
      <h2 class="heading-white">YOUR VICTORY.</h2>
      
      <a href="#" class="cta-link">
        CONTACT US <span class="arrow">→</span>
      </a>
    

---

## Page: Home

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** direct-response, branding
- **Tags:** hero, background-image, cta, split-text
- **Reusability:** high

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --primary: #c22c24;
      --secondary: #081421;
      --accent: #b99476;
      --text-light: #ffffff;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      position: relative;
      width: 100%;
      height: 80vh;
      min-height: 600px;
      display: flex;
      align-items: center;
      background-color: #1a1a1a;
      background-image: linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 100%), url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2000');
      background-size: cover;
      background-position: center;
      font-family: var(--font-sans);
    }
    .comp-hero-section * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .comp-hero-section .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 24px;
      width: 100%;
    }
    .comp-hero-section .hero-content {
      max-width: 600px;
    }
    .comp-hero-section h1 {
      font-family: var(--font-serif);
      font-size: clamp(40px, 5vw, 64px);
      line-height: 1.1;
      font-weight: 400;
      margin-bottom: 40px;
      letter-spacing: 1px;
    }
    .comp-hero-section h1 .line-1 {
      color: var(--accent);
      display: block;
    }
    .comp-hero-section h1 .line-2 {
      color: var(--text-light);
      display: block;
    }
    .comp-hero-section .btn {
      display: inline-flex;
      align-items: center;
      color: var(--text-light);
      text-decoration: none;
      font-size: 16px;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
      border-bottom: 1px solid var(--text-light);
      padding-bottom: 4px;
      transition: color 0.3s, border-color 0.3s;
    }
    .comp-hero-section .btn:hover {
      color: var(--accent);
      border-color: var(--accent);
    }
    .comp-hero-section .btn svg {
      margin-left: 8px;
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
  </style>
  <div class="container">
    <div class="hero-content">
      <h1>
        <span class="line-1">OUR FIGHT.</span>
        <span class="line-2">YOUR VICTORY.</span>
      </h1>
      <a href="#" class="btn">
        CONTACT US 
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Stats & Trust Bar
- **Category:** Trust Badge Bar
- **Position:** above fold
- **Conversion Function:** trust-building, urgency
- **Tags:** stats, grid, cta, split-layout
- **Reusability:** high

```html
<div class="comp-stats-bar">
  <style>
    .comp-stats-bar {
      --primary: #c22c24;
      --secondary: #081421;
      --text-light: #ffffff;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      display: flex;
      flex-direction: column;
      width: 100%;
      font-family: var(--font-sans);
    }
    .comp-stats-bar * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    @media (min-width: 992px) {
      .comp-stats-bar {
        flex-direction: row;
      }
    }
    .comp-stats-bar .stats-section {
      background-color: var(--primary);
      background-image: linear-gradient(rgba(194, 44, 36, 0.9), rgba(194, 44, 36, 0.9)), url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1000');
      background-size: cover;
      background-position: center;
      color: var(--text-light);
      padding: 60px 24px;
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-stats-bar .stats-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 40px;
      max-width: 800px;
      width: 100%;
      margin-bottom: 40px;
    }
    @media (min-width: 768px) {
      .comp-stats-bar .stats-grid {
        grid-template-columns: repeat(4, 1fr);
      }
    }
    .comp-stats-bar .stat-item {
      text-align: center;
      position: relative;
    }
    .comp-stats-bar .stat-item:not(:last-child)::after {
      content: '';
      position: absolute;
      right: -20px;
      top: 10%;
      height: 80%;
      width: 1px;
      background-color: rgba(255,255,255,0.2);
      display: none;
    }
    @media (min-width: 768px) {
      .comp-stats-bar .stat-item:not(:last-child)::after {
        display: block;
      }
      .comp-stats-bar .stat-item:nth-child(4n)::after {
        display: none;
      }
    }
    .comp-stats-bar .stat-number {
      font-family: var(--font-serif);
      font-size: clamp(32px, 4vw, 45px);
      font-weight: 400;
      margin-bottom: 8px;
    }
    .comp-stats-bar .stat-label {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
      opacity: 0.9;
      line-height: 1.4;
    }
    .comp-stats-bar .cta-link {
      color: var(--text-light);
      text-decoration: none;
      font-size: 18px;
      font-weight: 500;
      letter-spacing: 1px;
      display: inline-flex;
      align-items: center;
      transition: opacity 0.3s;
    }
    .comp-stats-bar .cta-link:hover {
      opacity: 0.8;
    }
    .comp-stats-bar .cta-link svg {
      margin-left: 8px;
      width: 20px;
      height: 20px;
    }
    .comp-stats-bar .quote-section {
      background-color: var(--secondary);
      color: var(--text-light);
      padding: 60px 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
    }
    @media (min-width: 992px) {
      .comp-stats-bar .quote-section {
        width: 35%;
        padding: 60px;
        text-align: right;
        justify-content: flex-end;
      }
    }
    .comp-stats-bar .quote-text {
      font-family: var(--font-sans);
      font-size: clamp(20px, 2vw, 26px);
      font-weight: 300;
      line-height: 1.5;
      max-width: 400px;
    }
  </style>
  
  <div class="stats-section">
    <div class="stats-grid">
      <div class="stat-item">
        <div class="stat-number">$6.7M</div>
        <div class="stat-label">WRONGFUL DEATH</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">$5M</div>
        <div class="stat-label">CAR ACCIDENT</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">$3.2M</div>
        <div class="stat-label">BRAIN INJURY</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">$3.85M</div>
        <div class="stat-label">TRUCK ACCIDENT</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">400+</div>
        <div class="stat-label">SETTLEMENTS THAT BEAT PRE-TRIAL OFFER</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">$400+</div>
        <div class="stat-label">MILLION IN SETTLEMENTS</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">40K</div>
        <div class="stat-label">THOUSANDS OF CLIENTS HELPED</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">120+</div>
        <div class="stat-label">COMBINED YEARS EXPERIENCE</div>
      </div>
    </div>
    <a href="#" class="cta-link">
      BOOK YOUR FREE CONSULTATION 
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>
  </div>
  
  <div class="quote-section">
    <div class="quote-text">
      skillfully, relentlessly, and compassionately devoted to its clients to achieve true justice.
    </div>
  </div>
</div>
```

### Featured In Bar
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** social-proof, credibility
- **Tags:** logos, featured-in, red-background
- **Reusability:** high

```html
<div class="comp-featured-bar">
  <style>
    .comp-featured-bar {
      --primary: #c22c24;
      --text-light: #ffffff;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      
      background-color: var(--primary);
      padding: 24px;
      border-top: 1px solid rgba(255,255,255,0.2);
      font-family: var(--font-sans);
    }
    .comp-featured-bar * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .comp-featured-bar .container {
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
    }
    @media (min-width: 768px) {
      .comp-featured-bar .container {
        flex-direction: row;
        justify-content: center;
        flex-wrap: wrap;
      }
    }
    .comp-featured-bar .label {
      color: var(--text-light);
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
      margin-right: 16px;
    }
    .comp-featured-bar .logos {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 24px;
    }
    .comp-featured-bar .logo-placeholder {
      color: var(--text-light);
      font-family: 'Times New Roman', serif;
      font-size: 20px;
      font-weight: bold;
      opacity: 0.9;
    }
    .comp-featured-bar .logo-placeholder.sans {
      font-family: var(--font-sans);
      font-weight: 800;
      letter-spacing: -1px;
    }
  </style>
  <div class="container">
    <span class="label">FEATURED IN</span>
    <div class="logos">
      <span class="logo-placeholder sans">Inc.</span>
      <span class="logo-placeholder">Forbes</span>
      <span class="logo-placeholder sans">Entrepreneur</span>
      <span class="logo-placeholder">People</span>
      <span class="logo-placeholder sans" style="font-style: italic;">HUFFPOST</span>
      <span class="logo-placeholder sans" style="letter-spacing: 2px;">WIRED</span>
      <span class="logo-placeholder sans">Bloomberg</span>
      <span class="logo-placeholder" style="font-family: 'Old English Text MT', serif;">The Washington Post</span>
    </div>
  </div>
</div>
```

### Content Section (Award-Winning...)
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** text-image-split, content, list
- **Reusability:** medium

```html
<div class="comp-content-split">
  <style>
    .comp-content-split {
      --secondary: #081421;
      --accent: #b99476;
      --text-dark: #000000;
      --text-muted: #404040;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      padding: 80px 24px;
      background-color: #ffffff;
      font-family: var(--font-sans);
      color: var(--text-dark);
    }
    .comp-content-split * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .comp-content-split .container {
      max-width: 1280px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr;
      gap: 60px;
    }
    @media (min-width: 992px) {
      .comp-content-split .container {
        grid-template-columns: 1fr 1fr;
      }
    }
    .comp-content-split .content-col {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .comp-content-split h2 {
      font-family: var(--font-serif);
      font-size: clamp(32px, 3vw, 45px);
      font-weight: 400;
      color: var(--secondary);
      line-height: 1.2;
      margin-bottom: 16px;
    }
    .comp-content-split p {
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-muted);
    }
    .comp-content-split .accent-text {
      color: var(--accent);
    }
    .comp-content-split .list-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
      margin-top: 16px;
    }
    @media (min-width: 600px) {
      .comp-content-split .list-grid {
        grid-template-columns: 1fr 1fr;
      }
    }
    .comp-content-split .list-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 15px;
      color: var(--text-muted);
    }
    .comp-content-split .list-item svg {
      width: 16px;
      height: 16px;
      margin-top: 4px;
      flex-shrink: 0;
      color: var(--text-dark);
    }
    .comp-content-split .image-col img {
      width: 100%;
      height: auto;
      object-fit: cover;
      border-radius: 4px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }
  </style>
  <div class="container">
    <div class="content-col">
      <h2>AWARD-WINNING PERSONAL INJURY & MASS TORT LAWYERS</h2>
      <p>If you suffered serious injuries because of someone else's negligence, carelessness, or recklessness, you're probably facing considerable medical bills and other associated expenses. Because of your pain and medical issues, you've probably lost time at work, which means you may be missing paychecks and falling behind on other bills. You need to find a skilled personal injury and mass tort lawyer now.</p>
      <p>If you're searching for "experienced personal injury lawyers near me," or you have questions about bringing a mass tort claim, you've come to the right place!</p>
      <p>Our <span class="accent-text">[State] personal injury lawyers</span> and <span class="accent-text">mass tort lawyers</span> serve clients throughout [State]. No matter where you live, you can rest assured knowing that you have a dedicated mass tort or personal injury attorney nearby. Simply find the nearest [Company Name] office and reach out by phone or online for a free case evaluation.</p>
      
      <h2 style="margin-top: 24px; font-size: clamp(28px, 2.5vw, 36px);">THE [COMPANY NAME] DIFFERENCE</h2>
      <p>Our personal injury and mass tort attorneys are known as fighters who get the best results possible for every client. Our experienced legal team handles many different areas of personal injury law, including complicated nationwide mass tort cases.</p>
      <p>We will meet with you one-on-one to discuss your case for free, regardless of your type of accident or injury.</p>
      <p>An experienced and compassionate lawyer will work directly with you to properly handle your claim and meet all your needs.</p>
      <p>Our dedicated legal team will act quickly to identify all potential sources of compensation and aggressively pursue the maximum compensation you deserve.</p>
      <p>After suffering a personal injury, you can contact us when you need a:</p>
      
      <div class="list-grid">
        <div class="list-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          <span class="accent-text">Car accident lawyer</span>
        </div>
        <div class="list-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          <span class="accent-text">Motorcycle accident lawyer</span>
        </div>
        <div class="list-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          <span class="accent-text">Truck accident lawyer</span>
        </div>
      </div>
      
      <p style="margin-top: 16px;">Or maybe you have been harmed by a dangerous product, drug, or medical device. Our mass tort lawyers can help you file a legal claim such as:</p>
      
      <div class="list-grid">
        <div class="list-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          <span class="accent-text">Suboxone lawsuit</span>
        </div>
        <div class="list-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          <span class="accent-text">Toxic baby food autism lawsuit</span>
        </div>
        <div class="list-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          <span class="accent-text">Roblox lawsuit</span>
        </div>
      </div>
      
      <p style="margin-top: 16px;">Throughout your injury claim, you can feel comfortable knowing that you owe us nothing until we recover compensation for you.</p>
    </div>
    <div class="image-col">
      <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=1000" alt="Legal Team in Office">
    </div>
  </div>
</div>
```

### Awards Timeline
- **Category:** Trust-Building
- **Position:** mid page
- **Conversion Function:** credibility, social-proof
- **Tags:** awards, timeline, list
- **Reusability:** medium

```html
<div class="comp-awards-timeline">
  <style>
    .comp-awards-timeline {
      --primary: #c22c24;
      --secondary: #081421;
      --text-dark: #000000;
      --text-muted: #666666;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      padding: 60px 24px;
      background-color: #ffffff;
      font-family: var(--font-sans);
    }
    .comp-awards-timeline * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .comp-awards-timeline .container {
      max-width: 1000px;
      margin: 0 auto;
      position: relative;
    }
    .comp-awards-timeline .timeline-line {
      position: absolute;
      left: 50%;
      top: 0;
      bottom: 0;
      width: 1px;
      background-color: #e0e0e0;
      transform: translateX(-50%);
      display: none;
    }
    @media (min-width: 768px) {
      .comp-awards-timeline .timeline-line {
        display: block;
      }
    }
    .comp-awards-timeline .award-item {
      display: flex;
      flex-direction: column;
      margin-bottom: 40px;
      position: relative;
    }
    @media (min-width: 768px) {
      .comp-awards-timeline .award-item {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
      }
      .comp-awards-timeline .award-item:nth-child(odd) .award-content {
        text-align: right;
        padding-right: 40px;
        margin-left: 0;
        margin-right: 50%;
      }
      .comp-awards-timeline .award-item:nth-child(even) .award-content {
        text-align: left;
        padding-left: 40px;
        margin-left: 50%;
        margin-right: 0;
      }
    }
    .comp-awards-timeline .award-content {
      width: 100%;
      padding: 20px 0;
    }
    .comp-awards-timeline .award-title {
      font-family: var(--font-serif);
      font-size: 20px;
      color: var(--secondary);
      margin-bottom: 8px;
      text-transform: uppercase;
    }
    .comp-awards-timeline .award-desc {
      font-size: 14px;
      color: var(--text-muted);
    }
    .comp-awards-timeline .timeline-dot {
      display: none;
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 8px;
      height: 8px;
      background-color: var(--primary);
      border-radius: 50%;
    }
    @media (min-width: 768px) {
      .comp-awards-timeline .timeline-dot {
        display: block;
      }
    }
    .comp-awards-timeline .view-all {
      text-align: center;
      margin-top: 40px;
    }
    .comp-awards-timeline .view-all a {
      color: var(--primary);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      display: inline-flex;
      align-items: center;
    }
    .comp-awards-timeline .view-all a svg {
      margin-left: 8px;
      width: 16px;
      height: 16px;
    }
  </style>
  <div class="container">
    <div class="timeline-line"></div>
    
    <div class="award-item">
      <div class="award-content">
        <div class="award-title">[STATE] TRENDS LEGAL ELITE 2014, 2019, 2020, & 2022</div>
        <div class="award-desc">Selected By Fellow [State] Bar Members</div>
      </div>
      <div class="timeline-dot"></div>
    </div>
    
    <div class="award-item">
      <div class="award-content">
        <div class="award-title">BEST LAWYERS OF 2022</div>
        <div class="award-desc">Best Lawyers</div>
      </div>
      <div class="timeline-dot"></div>
    </div>
    
    <div class="award-item">
      <div class="award-content">
        <div class="award-title">TOP 100 LAWYERS</div>
        <div class="award-desc">National Trial Lawyers</div>
      </div>
      <div class="timeline-dot"></div>
    </div>
    
    <div class="award-item">
      <div class="award-content">
        <div class="award-title">[STATE] SUPER LAWYER '13, '14, '15, '16, '17, '18 & '19</div>
        <div class="award-desc">"Up and Comer" [State] Trend's Magazine</div>
      </div>
      <div class="timeline-dot"></div>
    </div>
    
    <div class="award-item">
      <div class="award-content">
        <div class="award-title">CLIENTS CHOICE FOR PERSONAL INJURY</div>
        <div class="award-desc">Avvo.com</div>
      </div>
      <div class="timeline-dot"></div>
    </div>
    
    <div class="award-item">
      <div class="award-content">
        <div class="award-title">MULTI-MILLION DOLLAR ADVOCATES FORUM</div>
        <div class="award-desc">Lifetime Member</div>
      </div>
      <div class="timeline-dot"></div>
    </div>
    
    <div class="view-all">
      <a href="#">VIEW OUR FULL HISTORY <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
    </div>
  </div>
</div>
```

### Results / Case Studies
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** social-proof, credibility
- **Tags:** case-studies, grid, cards, light-bg
- **Reusability:** high

```html
<div class="comp-results-grid">
  <style>
    .comp-results-grid {
      --primary: #c22c24;
      --secondary: #081421;
      --bg-light: #f4f4f5;
      --text-dark: #000000;
      --text-muted: #666666;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      padding: 80px 24px;
      background-color: var(--bg-light);
      font-family: var(--font-sans);
    }
    .comp-results-grid * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .comp-results-grid .container {
      max-width: 1280px;
      margin: 0 auto;
    }
    .comp-results-grid .header {
      display: flex;
      flex-direction: column;
      gap: 20px;
      margin-bottom: 40px;
    }
    @media (min-width: 768px) {
      .comp-results-grid .header {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
      }
    }
    .comp-results-grid h2 {
      font-family: var(--font-serif);
      font-size: clamp(28px, 3vw, 36px);
      color: var(--secondary);
      font-weight: 400;
    }
    .comp-results-grid .select-wrapper {
      position: relative;
      width: 100%;
      max-width: 300px;
    }
    .comp-results-grid select {
      width: 100%;
      padding: 12px 16px;
      appearance: none;
      background: transparent;
      border: none;
      border-bottom: 1px solid #ccc;
      font-family: var(--font-sans);
      font-size: 14px;
      color: var(--text-dark);
      cursor: pointer;
    }
    .comp-results-grid .select-wrapper::after {
      content: '▼';
      position: absolute;
      right: 16px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 10px;
      pointer-events: none;
    }
    .comp-results-grid .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }
    @media (min-width: 768px) {
      .comp-results-grid .grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (min-width: 1024px) {
      .comp-results-grid .grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    .comp-results-grid .card {
      background: #ffffff;
      padding: 40px 30px;
      position: relative;
      box-shadow: 0 4px 20px rgba(0,0,0,0.05);
      overflow: hidden;
    }
    .comp-results-grid .card::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 40px;
      height: 40px;
      background: linear-gradient(225deg, var(--primary) 50%, transparent 50%);
    }
    .comp-results-grid .card-category {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--text-muted);
      margin-bottom: 12px;
      font-weight: 600;
    }
    .comp-results-grid .card-amount {
      font-family: var(--font-serif);
      font-size: 32px;
      color: var(--primary);
      margin-bottom: 16px;
    }
    .comp-results-grid .card-desc {
      font-size: 14px;
      line-height: 1.6;
      color: var(--text-muted);
    }
    .comp-results-grid .footer {
      text-align: center;
      margin-top: 60px;
    }
    .comp-results-grid .disclaimer {
      font-size: 12px;
      color: var(--text-muted);
      margin-bottom: 24px;
      max-width: 800px;
      margin-left: auto;
      margin-right: auto;
    }
    .comp-results-grid .view-more {
      color: var(--primary);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      display: inline-flex;
      align-items: center;
    }
    .comp-results-grid .view-more svg {
      margin-left: 8px;
      width: 16px;
      height: 16px;
    }
  </style>
  <div class="container">
    <div class="header">
      <h2>RESULTS WE GET – CASE STUDIES</h2>
      <div class="select-wrapper">
        <select>
          <option>SELECT TITLE</option>
        </select>
      </div>
    </div>
    
    <div class="grid">
      <div class="card">
        <div class="card-category">BURN INJURIES</div>
        <div class="card-amount">$5,000,000</div>
        <div class="card-desc">Car Accident Resulting In Burn Injuries</div>
      </div>
      <div class="card">
        <div class="card-category">TRAUMATIC BRAIN INJURY</div>
        <div class="card-amount">$2,250,000</div>
        <div class="card-desc">Physical assault due to negligent security at an apartment complex resulting in a traumatic brain injury</div>
      </div>
      <div class="card">
        <div class="card-category">CAR ACCIDENT</div>
        <div class="card-amount">$1,875,000</div>
        <div class="card-desc">Car accident with disputed liability. Client underwent a one-level cervical fusion and suffered a mild traumatic brain injury.</div>
      </div>
      <div class="card">
        <div class="card-category">TRUCK ACCIDENT</div>
        <div class="card-amount">$1,750,000.00</div>
        <div class="card-desc">Shoulder Surgery With Mild TBI</div>
      </div>
      <div class="card">
        <div class="card-category">MOTORCYCLE ACCIDENT</div>
        <div class="card-amount">$1,150,000</div>
        <div class="card-desc">Motorcycle accident caused by at-fault driver making an illegal left turn. Our client sustained a fractured elbow and multiple fractures to his left hand resulting in two surgeries and road rash.</div>
      </div>
      <div class="card">
        <div class="card-category">MOTORCYCLE ACCIDENT</div>
        <div class="card-amount">$1,000,000.00</div>
        <div class="card-desc">Motorcycle Accident Caused a TBI</div>
      </div>
    </div>
    
    <div class="footer">
      <p class="disclaimer">DISCLAIMER: These case results do not constitute a guarantee, warranty, or prediction regarding the outcome of your legal matter.</p>
      <a href="#" class="view-more">VIEW MORE CASE STUDIES <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
    </div>
  </div>
</div>
```

### Cases We Take
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** practice-areas, grid, dark-theme
- **Reusability:** high

```html
<div class="comp-cases-grid">
  <style>
    .comp-cases-grid {
      --secondary: #081421;
      --card-bg: #152738;
      --accent: #b99476;
      --text-light: #ffffff;
      --text-muted: #a1a5aa;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      padding: 80px 24px;
      background-color: var(--secondary);
      font-family: var(--font-sans);
      color: var(--text-light);
    }
    .comp-cases-grid * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .comp-cases-grid .container {
      max-width: 1280px;
      margin: 0 auto;
    }
    .comp-cases-grid h2 {
      font-family: var(--font-serif);
      font-size: clamp(32px, 3vw, 45px);
      text-align: center;
      margin-bottom: 60px;
      font-weight: 400;
    }
    .comp-cases-grid .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }
    @media (min-width: 768px) {
      .comp-cases-grid .grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    .comp-cases-grid .card {
      background-color: var(--card-bg);
      padding: 40px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      border: 1px solid rgba(255,255,255,0.05);
      transition: transform 0.3s;
    }
    .comp-cases-grid .card:hover {
      transform: translateY(-5px);
    }
    .comp-cases-grid .card-title {
      font-family: var(--font-serif);
      font-size: 20px;
      color: var(--accent);
      margin-bottom: 20px;
      line-height: 1.4;
      text-transform: uppercase;
    }
    .comp-cases-grid .card-desc {
      font-size: 14px;
      line-height: 1.6;
      color: var(--text-muted);
      margin-bottom: 24px;
      flex-grow: 1;
    }
    .comp-cases-grid .read-more {
      color: var(--text-light);
      text-decoration: none;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
      display: inline-flex;
      align-items: center;
    }
    .comp-cases-grid .read-more svg {
      margin-left: 8px;
      width: 14px;
      height: 14px;
    }
    .comp-cases-grid .footer {
      text-align: center;
      margin-top: 60px;
    }
    .comp-cases-grid .view-all {
      color: var(--text-light);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      display: inline-flex;
      align-items: center;
    }
    .comp-cases-grid .view-all svg {
      margin-left: 8px;
      width: 16px;
      height: 16px;
    }
  </style>
  <div class="container">
    <h2>CASES WE TAKE</h2>
    
    <div class="grid">
      <div class="card">
        <div class="card-title">FIREFIGHTING FOAM AFFF LAWSUIT (JUNE 2025)</div>
        <div class="card-desc">For decades, firefighters, including military and civilian units, used Aqueous Film-Forming Foam (AFFF) to suppress fires. AFFF was also used in fires and training exercises across multiple organizations. Unfortunately, many of the chemicals found in AFFF can build up in the body over time, negatively impacting overall human health. If you were exposed to these [...]</div>
        <a href="#" class="read-more">READ MORE <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
      </div>
      
      <div class="card">
        <div class="card-title">ROBLOX SEXUAL ABUSE LAWSUIT & CHILD EXPLOITATION CLAIMS</div>
        <div class="card-desc">We Represent Roblox Sexual Abuse Victims and Victims of Child Exploitation or Grooming Why is Roblox Getting Sued? Lax safety measures and inadequate moderation allow online predators free access to engage in child sexual exploitation and grooming Legally Reviewed by [Lawyer Name] [Lawyer Name] is a national mass tort attorney who primarily focuses on representing [...]</div>
        <a href="#" class="read-more">READ MORE <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
      </div>
      
      <div class="card">
        <div class="card-title">OZEMPIC LAWSUIT LAWYER – JANUARY 2026</div>
        <div class="card-desc">Articles and advertisements for the prescription drug Ozempic are all over the web, television, print, and more. You may see remarkable weight loss stories featuring some celebrities who easily dropped a lot of weight by taking Ozempic. However, many horror stories illustrate serious Ozempic side effects and the medical issues that can accompany this product. [...]</div>
        <a href="#" class="read-more">READ MORE <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
      </div>
      
      <div class="card">
        <div class="card-title">BABY FOOD AUTISM LAWSUIT – DECEMBER 2025 UPDATE</div>
        <div class="card-desc">We Represent Children With Autism Spectrum Disorder Who Were Exposed to Heavy Metals in Baby Foods Legally Reviewed & Fact-Checked This page was written and fact checked by [Lawyer Name] [Lawyer Name] has been a licensed attorney for twenty years and has collected over $250 Million in compensation for injured clients. Further, [Lawyer Name] is actively involved [...]</div>
        <a href="#" class="read-more">READ MORE <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
      </div>
      
      <div class="card">
        <div class="card-title">SUBOXONE TOOTH DECAY LAWSUIT</div>
        <div class="card-desc">Legally Reviewed This article has been reviewed, fact-checked, and updated by [Lawyer Name] and [Lawyer Name]. [Lawyer Name] and [Lawyer Name] have a combined 45 years of experience practicing law and have represented over 10,000 clients who sustained injuries as a result of negligence. [Lawyer Name] and [Lawyer Name] focus much of their practice on mass tort litigation handling [...]</div>
        <a href="#" class="read-more">READ MORE <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
      </div>
      
      <div class="card">
        <div class="card-title">HAIR RELAXER CANCER LAWSUIT</div>
        <div class="card-desc">Every day, many women turn to hair relaxers to get the straight hair they dream of. They often use chemical straightening products to break the bonds between the twisted protein levels at the hair's core and reform them while the hair remains straight. African American women, who may be more likely to have naturally curly [...]</div>
        <a href="#" class="read-more">READ MORE <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
      </div>
      
      <div class="card">
        <div class="card-title">BARD POWER PORT LAWSUIT (APRIL 2026 UPDATE)</div>
        <div class="card-desc">Lawsuits against Bard Access Systems, Inc., and its parent company, Becton, Dickinson & Co., are being filed for failure to inform and warn patients and healthcare professionals about the potential risks associated with the Bard Power Port. The nationwide Bard Power Port Lawsuit involves patients who have reported dangerous conditions, such as blood clots and [...]</div>
        <a href="#" class="read-more">READ MORE <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
      </div>
      
      <div class="card">
        <div class="card-title">DETENTION CENTER AND REFORMATORY SCHOOL SEXUAL ABUSE LAWSUITS</div>
        <div class="card-desc">The juvenile justice system in the United States has its roots in reformatory schools, which later motivated the development of detention centers for young offenders. These types of facilities were meant to accommodate the needs of a younger population and deter them from a life of crime using strong discipline. Instead, many such institutions became [...]</div>
        <a href="#" class="read-more">READ MORE <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
      </div>
    </div>
    
    <div class="footer">
      <a href="#" class="view-all">VIEW ALL PRACTICE AREAS <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
    </div>
  </div>
</div>
```

### Video / About Split
- **Category:** Trust-Building
- **Position:** mid page
- **Conversion Function:** education, credibility
- **Tags:** split-layout, video, about
- **Reusability:** medium

```html
<div class="comp-video-split">
  <style>
    .comp-video-split {
      --secondary: #081421;
      --accent: #b99476;
      --text-light: #ffffff;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      display: flex;
      flex-direction: column;
      width: 100%;
      font-family: var(--font-sans);
    }
    .comp-video-split * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    @media (min-width: 992px) {
      .comp-video-split {
        flex-direction: row;
      }
    }
    .comp-video-split .text-col {
      background-color: var(--secondary);
      color: var(--text-light);
      padding: 80px 24px;
      flex: 1;
      display: flex;
      flex

---

## Page: Locations

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** mobile-responsive, hero-image, breadcrumbs, cta-button
- **Reusability:** high

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --primary-red: #c22c24;
      --text-white: #ffffff;
      --font-sans: 'Montserrat', system-ui, -apple-system, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      position: relative;
      width: 100%;
      min-height: 300px;
      display: flex;
      align-items: center;
      background-color: #1a1a1a;
      overflow: hidden;
      font-family: var(--font-sans);
    }

    .comp-hero-section__bg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 1;
      opacity: 0.6;
    }

    .comp-hero-section__overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(194,44,36,0.7) 100%);
      z-index: 2;
    }

    .comp-hero-section__container {
      position: relative;
      z-index: 3;
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 20px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: flex-start;
      gap: 20px;
    }

    .comp-hero-section__content {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .comp-hero-section__title {
      color: var(--text-white);
      font-family: var(--font-serif);
      font-size: 45px;
      font-weight: 400;
      margin: 0;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    .comp-hero-section__breadcrumbs {
      color: var(--text-white);
      font-size: 14px;
      font-weight: 300;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .comp-hero-section__breadcrumbs a {
      color: var(--text-white);
      text-decoration: none;
      transition: opacity 0.3s ease;
    }

    .comp-hero-section__breadcrumbs a:hover {
      opacity: 0.8;
    }

    .comp-hero-section__breadcrumbs span {
      opacity: 0.7;
    }

    .comp-hero-section__cta {
      background-color: var(--primary-red);
      color: var(--text-white);
      text-decoration: none;
      padding: 15px 30px;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      transition: background-color 0.3s ease;
      border: none;
      cursor: pointer;
    }

    .comp-hero-section__cta:hover {
      background-color: #a0201a;
    }

    @media (min-width: 768px) {
      .comp-hero-section {
        min-height: 400px;
      }
      .comp-hero-section__container {
        flex-direction: row;
        align-items: center;
      }
      .comp-hero-section__title {
        font-size: 58px;
      }
    }
  </style>

  <img class="comp-hero-section__bg" src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2000" alt="Lawyer standing in front of courthouse" />
  <div class="comp-hero-section__overlay"></div>
  
  <div class="comp-hero-section__container">
    <div class="comp-hero-section__content">
      <h1 class="comp-hero-section__title">Areas We Serve</h1>
      <div class="comp-hero-section__breadcrumbs">
        <a href="#">Home</a>
        <span>&gt;</span>
        <span>Areas We Serve</span>
      </div>
    </div>
    <a href="#" class="comp-hero-section__cta">
      Book a Free Consultation 
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
    </a>
  </div>
</div>
```

### Service Area Hub
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** navigation, local-seo
- **Tags:** mobile-responsive, tabs, grid-layout, location-cards
- **Reusability:** high

```html
<div class="comp-service-areas">
  <style>
    .comp-service-areas {
      --primary-red: #c22c24;
      --text-dark: #000000;
      --text-gray: #a1a5aa;
      --bg-light: #f4f4f5;
      --bg-white: #ffffff;
      --font-sans: 'Montserrat', system-ui, -apple-system, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      background-color: var(--bg-light);
      padding: 60px 20px;
      font-family: var(--font-sans);
    }

    .comp-service-areas__container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-service-areas__tabs {
      display: flex;
      gap: 30px;
      border-bottom: 1px solid #d1d5db;
      margin-bottom: 40px;
      overflow-x: auto;
      padding-bottom: 15px;
      scrollbar-width: none; /* Firefox */
    }
    
    .comp-service-areas__tabs::-webkit-scrollbar {
      display: none; /* Chrome/Safari */
    }

    .comp-service-areas__tab {
      background: none;
      border: none;
      font-family: var(--font-serif);
      font-size: 20px;
      color: var(--text-gray);
      cursor: pointer;
      padding: 0;
      text-transform: uppercase;
      letter-spacing: 1px;
      white-space: nowrap;
      transition: color 0.3s ease;
    }

    .comp-service-areas__tab--active {
      color: var(--primary-red);
    }

    .comp-service-areas__grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }

    .comp-service-areas__card {
      background-color: var(--bg-white);
      padding: 30px;
      position: relative;
      text-decoration: none;
      display: block;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .comp-service-areas__card:hover {
      transform: translateY(-5px);
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    .comp-service-areas__card::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 0;
      height: 0;
      border-top: 40px solid var(--primary-red);
      border-left: 40px solid transparent;
    }

    .comp-service-areas__card-title {
      font-family: var(--font-serif);
      color: var(--primary-red);
      font-size: 24px;
      margin: 0 0 10px 0;
      text-transform: uppercase;
    }

    .comp-service-areas__card-subtitle {
      color: var(--text-dark);
      font-size: 16px;
      margin: 0;
      font-weight: 400;
    }

    @media (min-width: 768px) {
      .comp-service-areas__grid {
        grid-template-columns: repeat(3, 1fr);
        gap: 30px;
      }
      .comp-service-areas__tabs {
        gap: 50px;
      }
      .comp-service-areas__tab {
        font-size: 24px;
      }
    }
  </style>

  <div class="comp-service-areas__container">
    <div class="comp-service-areas__tabs">
      <button class="comp-service-areas__tab comp-service-areas__tab--active">Florida</button>
      <button class="comp-service-areas__tab">New York</button>
      <button class="comp-service-areas__tab">Texas</button>
    </div>

    <div class="comp-service-areas__grid">
      <a href="#" class="comp-service-areas__card">
        <h3 class="comp-service-areas__card-title">[City One]</h3>
        <p class="comp-service-areas__card-subtitle">Personal Injury Lawyer</p>
      </a>
      <a href="#" class="comp-service-areas__card">
        <h3 class="comp-service-areas__card-title">[City Two]</h3>
        <p class="comp-service-areas__card-subtitle">Personal Injury Lawyer</p>
      </a>
      <a href="#" class="comp-service-areas__card">
        <h3 class="comp-service-areas__card-title">[City Three]</h3>
        <p class="comp-service-areas__card-subtitle">Personal Injury Lawyer</p>
      </a>
    </div>
  </div>
</div>
```

### Trust Badge Grid
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** trust-building, credibility
- **Tags:** mobile-responsive, grid-layout, awards, badges
- **Reusability:** high

```html
<div class="comp-awards-grid">
  <style>
    .comp-awards-grid {
      --text-dark: #000000;
      --bg-white: #ffffff;
      --border-color: #000000;
      --font-sans: 'Montserrat', system-ui, -apple-system, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      background-color: var(--bg-white);
      padding: 80px 20px;
      font-family: var(--font-sans);
      text-align: center;
    }

    .comp-awards-grid__container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-awards-grid__title {
      font-family: var(--font-serif);
      font-size: 36px;
      color: var(--text-dark);
      margin: 0 0 50px 0;
      font-weight: 400;
      text-transform: uppercase;
      letter-spacing: 2px;
    }

    .comp-awards-grid__items {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }

    .comp-awards-grid__card {
      border: 1px solid var(--border-color);
      padding: 40px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    .comp-awards-grid__icon {
      width: 60px;
      height: 60px;
      margin-bottom: 20px;
    }

    .comp-awards-grid__card-title {
      font-family: var(--font-serif);
      font-size: 18px;
      font-weight: 700;
      margin: 0 0 5px 0;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .comp-awards-grid__card-year {
      font-size: 18px;
      font-weight: 700;
      margin: 0 0 15px 0;
    }

    .comp-awards-grid__card-desc {
      font-size: 14px;
      font-weight: 300;
      margin: 0;
      line-height: 1.5;
      max-width: 200px;
    }

    @media (min-width: 768px) {
      .comp-awards-grid__items {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (min-width: 1024px) {
      .comp-awards-grid__items {
        grid-template-columns: repeat(4, 1fr);
      }
      .comp-awards-grid__title {
        font-size: 45px;
      }
    }
  </style>

  <div class="comp-awards-grid__container">
    <h2 class="comp-awards-grid__title">Awards</h2>
    
    <div class="comp-awards-grid__items">
      <!-- Card 1 -->
      <div class="comp-awards-grid__card">
        <svg class="comp-awards-grid__icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 15L58 35H78L62 48L68 68L50 55L32 68L38 48L22 35H42L50 15Z" fill="#000"/>
          <path d="M10 50C10 72 28 90 50 90C72 90 90 72 90 50" stroke="#000" stroke-width="2" stroke-linecap="round"/>
          <path d="M20 30C15 40 15 60 25 75" stroke="#000" stroke-width="2" stroke-linecap="round"/>
          <path d="M80 30C85 40 85 60 75 75" stroke="#000" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <h3 class="comp-awards-grid__card-title">Top 40 Lawyers</h3>
        <p class="comp-awards-grid__card-year">2014</p>
        <p class="comp-awards-grid__card-desc">American Society of Legal Advocates</p>
      </div>
      
      <!-- Card 2 -->
      <div class="comp-awards-grid__card">
        <svg class="comp-awards-grid__icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 15L58 35H78L62 48L68 68L50 55L32 68L38 48L22 35H42L50 15Z" fill="#000"/>
          <path d="M10 50C10 72 28 90 50 90C72 90 90 72 90 50" stroke="#000" stroke-width="2" stroke-linecap="round"/>
          <path d="M20 30C15 40 15 60 25 75" stroke="#000" stroke-width="2" stroke-linecap="round"/>
          <path d="M80 30C85 40 85 60 75 75" stroke="#000" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <h3 class="comp-awards-grid__card-title">Top 40 Lawyers</h3>
        <p class="comp-awards-grid__card-year">2014</p>
        <p class="comp-awards-grid__card-desc">American Society of Legal Advocates</p>
      </div>

      <!-- Card 3 -->
      <div class="comp-awards-grid__card">
        <svg class="comp-awards-grid__icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 15L58 35H78L62 48L68 68L50 55L32 68L38 48L22 35H42L50 15Z" fill="#000"/>
          <path d="M10 50C10 72 28 90 50 90C72 90 90 72 90 50" stroke="#000" stroke-width="2" stroke-linecap="round"/>
          <path d="M20 30C15 40 15 60 25 75" stroke="#000" stroke-width="2" stroke-linecap="round"/>
          <path d="M80 30C85 40 85 60 75 75" stroke="#000" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <h3 class="comp-awards-grid__card-title">Top 40 Lawyers</h3>
        <p class="comp-awards-grid__card-year">2014</p>
        <p class="comp-awards-grid__card-desc">American Society of Legal Advocates</p>
      </div>

      <!-- Card 4 -->
      <div class="comp-awards-grid__card">
        <svg class="comp-awards-grid__icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 15L58 35H78L62 48L68 68L50 55L32 68L38 48L22 35H42L50 15Z" fill="#000"/>
          <path d="M10 50C10 72 28 90 50 90C72 90 90 72 90 50" stroke="#000" stroke-width="2" stroke-linecap="round"/>
          <path d="M20 30C15 40 15 60 25 75" stroke="#000" stroke-width="2" stroke-linecap="round"/>
          <path d="M80 30C85 40 85 60 75 75" stroke="#000" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <h3 class="comp-awards-grid__card-title">Top 40 Lawyers</h3>
        <p class="comp-awards-grid__card-year">2014</p>
        <p class="comp-awards-grid__card-desc">American Society of Legal Advocates</p>
      </div>
      
      <!-- Card 5 -->
      <div class="comp-awards-grid__card">
        <svg class="comp-awards-grid__icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 15L58 35H78L62 48L68 68L50 55L32 68L38 48L22 35H42L50 15Z" fill="#000"/>
          <path d="M10 50C10 72 28 90 50 90C72 90 90 72 90 50" stroke="#000" stroke-width="2" stroke-linecap="round"/>
          <path d="M20 30C15 40 15 60 25 75" stroke="#000" stroke-width="2" stroke-linecap="round"/>
          <path d="M80 30C85 40 85 60 75 75" stroke="#000" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <h3 class="comp-awards-grid__card-title">Top 40 Lawyers</h3>
        <p class="comp-awards-grid__card-year">2014</p>
        <p class="comp-awards-grid__card-desc">American Society of Legal Advocates</p>
      </div>

      <!-- Card 6 -->
      <div class="comp-awards-grid__card">
        <svg class="comp-awards-grid__icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 15L58 35H78L62 48L68 68L50 55L32 68L38 48L22 35H42L50 15Z" fill="#000"/>
          <path d="M10 50C10 72 28 90 50 90C72 90 90 72 90 50" stroke="#000" stroke-width="2" stroke-linecap="round"/>
          <path d="M20 30C15 40 15 60 25 75" stroke="#000" stroke-width="2" stroke-linecap="round"/>
          <path d="M80 30C85 40 85 60 75 75" stroke="#000" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <h3 class="comp-awards-grid__card-title">Top 40 Lawyers</h3>
        <p class="comp-awards-grid__card-year">2014</p>
        <p class="comp-awards-grid__card-desc">American Society of Legal Advocates</p>
      </div>
    </div>
  </div>
</div>
```

### Review Carousel
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof, trust-building
- **Tags:** mobile-responsive, dark-theme, testimonials, slider
- **Reusability:** high

```html
<div class="comp-testimonial-slider">
  <style>
    .comp-testimonial-slider {
      --bg-dark: #152738;
      --text-white: #ffffff;
      --accent-gold: #b99476;
      --font-sans: 'Montserrat', system-ui, -apple-system, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      background-color: var(--bg-dark);
      padding: 80px 20px;
      position: relative;
      overflow: hidden;
      font-family: var(--font-sans);
      text-align: center;
      color: var(--text-white);
    }

    .comp-testimonial-slider__bg-quote {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 300px;
      font-family: serif;
      color: rgba(255,255,255,0.03);
      line-height: 1;
      z-index: 1;
      pointer-events: none;
    }

    .comp-testimonial-slider__container {
      position: relative;
      z-index: 2;
      max-width: 800px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .comp-testimonial-slider__subtitle {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 4px;
      color: var(--text-white);
      opacity: 0.7;
      margin: 0 0 10px 0;
    }

    .comp-testimonial-slider__title {
      font-family: var(--font-serif);
      font-size: 36px;
      font-weight: 400;
      margin: 0 0 30px 0;
      letter-spacing: 2px;
    }

    .comp-testimonial-slider__stars {
      display: flex;
      gap: 10px;
      margin-bottom: 30px;
      color: var(--accent-gold);
    }

    .comp-testimonial-slider__star {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    .comp-testimonial-slider__content-wrapper {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      gap: 20px;
    }

    .comp-testimonial-slider__nav-btn {
      background: none;
      border: none;
      color: var(--text-white);
      cursor: pointer;
      padding: 10px;
      transition: opacity 0.3s ease;
      display: none; /* Hidden on mobile, shown on desktop */
    }

    .comp-testimonial-slider__nav-btn:hover {
      opacity: 0.7;
    }

    .comp-testimonial-slider__quote {
      font-size: 16px;
      line-height: 1.8;
      font-weight: 300;
      margin: 0 0 30px 0;
      max-width: 600px;
    }

    .comp-testimonial-slider__quote strong {
      font-weight: 600;
    }

    .comp-testimonial-slider__author-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
    }

    .comp-testimonial-slider__author-icon {
      width: 30px;
      height: 30px;
      fill: var(--text-white);
    }

    .comp-testimonial-slider__author-name {
      font-family: var(--font-serif);
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 2px;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    
    .comp-testimonial-slider__author-name::before {
      content: '';
      display: block;
      width: 30px;
      height: 1px;
      background-color: var(--text-white);
    }

    .comp-testimonial-slider__mobile-nav {
      display: flex;
      justify-content: center;
      gap: 40px;
      margin-top: 30px;
    }

    @media (min-width: 768px) {
      .comp-testimonial-slider__title {
        font-size: 45px;
      }
      .comp-testimonial-slider__nav-btn {
        display: block;
      }
      .comp-testimonial-slider__mobile-nav {
        display: none;
      }
    }
  </style>

  <div class="comp-testimonial-slider__bg-quote">"</div>
  
  <div class="comp-testimonial-slider__container">
    <p class="comp-testimonial-slider__subtitle">Client Success Stories</p>
    <h2 class="comp-testimonial-slider__title">TESTIMONIALS</h2>
    
    <div class="comp-testimonial-slider__stars">
      <!-- 5 Stars -->
      <svg class="comp-testimonial-slider__star" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg class="comp-testimonial-slider__star" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg class="comp-testimonial-slider__star" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg class="comp-testimonial-slider__star" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg class="comp-testimonial-slider__star" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
    </div>

    <div class="comp-testimonial-slider__content-wrapper">
      <button class="comp-testimonial-slider__nav-btn" aria-label="Previous testimonial">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
      </button>
      
      <div>
        <p class="comp-testimonial-slider__quote">
          <strong>Glad I chose [Law Firm Name] Accident Injury Lawyers, PA.</strong> Hiring [Attorney Name] is the best decision you could make if you are injured in an accident. He resolved my case quickly (it only took about 4 1/2 months) and it was a pleasure to deal with the staff. The communication was great as I always knew what to expect with each stage of the process.
        </p>
        
        <div class="comp-testimonial-slider__author-wrapper">
          <svg class="comp-testimonial-slider__author-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L14.5 9.5H22L16 14L18.5 21.5L12 17L5.5 21.5L8 14L2 9.5H9.5L12 2Z" />
          </svg>
          <span class="comp-testimonial-slider__author-name">ANNE</span>
        </div>
      </div>

      <button class="comp-testimonial-slider__nav-btn" aria-label="Next testimonial">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
      </button>
    </div>

    <div class="comp-testimonial-slider__mobile-nav">
      <button class="comp-testimonial-slider__nav-btn" style="display: block;" aria-label="Previous testimonial">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
      </button>
      <button class="comp-testimonial-slider__nav-btn" style="display: block;" aria-label="Next testimonial">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
      </button>
    </div>
  </div>
</div>
```

### Emergency Callout
- **Category:** Emergency Callout
- **Position:** below fold
- **Conversion Function:** direct-response, urgency
- **Tags:** mobile-responsive, cta-banner, tap-to-call
- **Reusability:** high

```html
<div class="comp-cta-banner">
  <style>
    .comp-cta-banner {
      --bg-red: #c22c24;
      --text-white: #ffffff;
      --text-dark: #000000;
      --font-sans: 'Montserrat', system-ui, -apple-system, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      background-color: var(--bg-red);
      padding: 60px 20px;
      position: relative;
      overflow: hidden;
      font-family: var(--font-sans);
    }

    .comp-cta-banner__bg-graphic {
      position: absolute;
      right: -5%;
      bottom: -10%;
      height: 120%;
      opacity: 0.15;
      pointer-events: none;
      z-index: 1;
    }

    .comp-cta-banner__container {
      position: relative;
      z-index: 2;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 25px;
    }

    .comp-cta-banner__title {
      font-family: var(--font-serif);
      color: var(--text-white);
      font-size: 32px;
      font-weight: 400;
      margin: 0;
      line-height: 1.2;
      text-transform: uppercase;
      max-width: 800px;
    }

    .comp-cta-banner__button {
      background-color: var(--text-white);
      color: var(--text-dark);
      text-decoration: none;
      padding: 15px 30px;
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      display: inline-block;
      transition: background-color 0.3s ease, color 0.3s ease;
      border: none;
      cursor: pointer;
    }

    .comp-cta-banner__button:hover {
      background-color: #f0f0f0;
    }

    .comp-cta-banner__phone {
      color: var(--text-white);
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin: 0;
    }

    .comp-cta-banner__phone a {
      color: var(--text-white);
      text-decoration: none;
    }

    @media (min-width: 768px) {
      .comp-cta-banner {
        padding: 80px 20px;
      }
      .comp-cta-banner__title {
        font-size: 45px;
      }
      .comp-cta-banner__bg-graphic {
        right: 5%;
        height: 150%;
        bottom: -20%;
      }
    }
  </style>

  <!-- Placeholder for the scales of justice silhouette -->
  <svg class="comp-cta-banner__bg-graphic" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M100 20L100 180M100 40L40 80M100 40L160 80M40 80L40 120M160 80L160 120M20 120L60 120M140 120L180 120M30 120C30 140 50 140 50 120M150 120C150 140 170 140 170 120M70 180L130 180" stroke="#000" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>

  <div class="comp-cta-banner__container">
    <h2 class="comp-cta-banner__title">BOOK YOUR FREECONSULTATION OR CALL TODAY!</h2>
    <a href="#" class="comp-cta-banner__button">BOOK YOUR FREE CONSULTATION</a>
    <p class="comp-cta-banner__phone">OR CALL US ON <a href="tel:833-552-7274">833-552-7274</a></p>
  </div>
</div>
```

### Location Map
- **Category:** Location Map
- **Position:** below fold
- **Conversion Function:** local-seo, navigation
- **Tags:** mobile-responsive, google-maps, embed
- **Reusability:** high

```html
<div class="comp-location-map">
  <style>
    .comp-location-map {
      width: 100%;
      height: 400px; /* Adjust based on visual */
      background-color: #e5e3df; /* Map placeholder color */
      position: relative;
    }
    
    .comp-location-map iframe {
      width: 100%;
      height: 100%;
      border: 0;
    }
  </style>
  
  <!-- Using a generic map embed as placeholder -->
  <iframe 
    src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d13902341.36567523!2d-90.0!3d30.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus" 
    allowfullscreen="" 
    loading="lazy" 
    referrerpolicy="no-referrer-when-downgrade">
  </iframe>
</div>
```

### Footer
- **Category:** Footer
- **Position:** bottom
- **Conversion Function:** navigation, credibility
- **Tags:** mobile-responsive, dark-theme, social-links, legal-links
- **Reusability:** high

```html
<div class="comp-site-footer">
  <style>
    .comp-site-footer {
      --bg-dark: #081421;
      --text-white: #ffffff;
      --text-gray: #a1a5aa;
      --font-sans: 'Montserrat', system-ui, -apple-system, sans-serif;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      
      background-color: var(--bg-dark);
      color: var(--text-white);
      padding: 60px 20px 30px;
      font-family: var(--font-sans);
      text-align: center;
    }

    .comp-site-footer__container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 40px;
    }

    .comp-site-footer__logo-text {
      font-family: var(--font-serif);
      font-size: 24px;
      font-weight: 400;
      line-height: 1.3;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin: 0;
      max-width: 400px;
    }

    .comp-site-footer__logo-img {
      max-width: 250px;
      height: auto;
      margin-bottom: 15px;
    }

    .comp-site-footer__contact {
      font-size: 16px;
      font-weight: 300;
    }

    .comp-site-footer__contact a {
      color: var(--text-white);
      text-decoration: none;
    }

    .comp-site-footer__socials {
      display: flex;
      gap: 20px;
      justify-content: center;
    }

    .comp-site-footer__social-link {
      color: var(--text-white);
      text-decoration: none;
      transition: opacity 0.3s ease;
    }

    .comp-site-footer__social-link:hover {
      opacity: 0.7;
    }

    .comp-site-footer__social-icon {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    .comp-site-footer__bottom {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid rgba(255,255,255,0.1);
      font-size: 12px;
      color: var(--text-gray);
      display: flex;
      flex-direction: column;
      gap: 10px;
      align-items: center;
    }

    .comp-site-footer__links {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 15px;
    }

    .comp-site-footer__links a {
      color: var(--text-gray);
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .comp-site-footer__links a:hover {
      color: var(--text-white);
    }

    .comp-site-footer__links span {
      color: rgba(255,255,255,0.2);
    }

    @media (min-width: 768px) {
      .comp-site-footer {
        text-align: left;
      }
      .comp-site-footer__container {
        flex-direction: row;
        justify-content: space-between;
        align-items: flex-start;
      }
      .comp-site-footer__brand {
        flex: 1;
      }
      .comp-site-footer__logo-text {
        font-size: 30px;
      }
      .comp-site-footer__bottom {
        flex-direction: row;
        justify-content: space-between;
      }
    }
  </style>

  <div class="comp-site-footer__container">
    <div class="comp-site-footer__brand">
      <!-- Using text as placeholder for the logo graphic shown in mobile view -->
      <h2 class="comp-site-footer__logo-text">[Law Firm Name]<br>ACCIDENT INJURY<br>LAWYERS, PA</h2>
    </div>
    
    <div style="display: flex; flex-direction: column; gap: 20px; align-items: center;">
      <div class="comp-site-footer__contact">
        <strong>P:</strong> <a href="tel:833-552-7274">833-552-7274</a>
      </div>

      <div class="comp-site-footer__socials">
        <a href="#" class="comp-site-footer__social-link" aria-label="TikTok">
          <svg class="comp-site-footer__social-icon" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
        </a>
        <a href="#" class="comp-site-footer__social-link" aria-label="X (Twitter)">
          <svg class="comp-site-footer__social-icon" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
        </a>
        <a href="#" class="comp-site-footer__social-link" aria-label="Facebook">
          <svg class="comp-site-footer__social-icon" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
        </a>
        <a href="#" class="comp-site-footer__social-link" aria-label="LinkedIn">
          <svg class="comp-site-footer__social-icon" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
        </a>
        <a href="#" class="comp-site-footer__social-link" aria-label="Instagram">
          <svg class="comp-site-footer__social-icon" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
        </a>
        <a href="#" class="comp-site-footer__social-link" aria-label="YouTube">
          <svg class="comp-site-footer__social-icon" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
        </a>
        <a href="#" class="comp-site-footer__social-link" aria-label="Pinterest">
          <svg class="comp-site-footer__social-icon" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.25 2.66 7.9 6.44 9.34-.09-.79-.17-2 .04-2.87.19-.79 1.23-5.22 1.23-5.22s-.31-.63-.31-1.56c0-1.46.85-2.56 1.9-2.56.89 0 1.32.67 1.32 1.47 0 .9-.57 2.24-.87 3.48-.25 1.04.52 1.89 1.54 1.89 1.85 0 3.27-1.95 3.27-4.76 0-2.49-1.79-4.23-4.35-4.23-2.97 0-4.71 2.23-4.71 4.52 0 .89.34 1.85.77 2.37.08.1.1.19.07.3-.09.38-.3 1.22-.34 1.39-.05.22-.18.27-.41.16-1.53-.72-2.49-2.98-2.49-4.8 0-3.91 2.84-7.5 8.2-7.5 4.3 0 7.64 3.07 7.64 7.16 0 4.28-2.69 7.72-6.43 7.72-1.26 0-2.44-.65-2.85-1.42l-.77 2.94c-.28 1.07-1.04 2.4-1.55 3.21A9.95 9.95 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg>
        </a>
      </div>
    </div>
  </div>

  <div class="comp-site-footer__bottom">
    <div>© 2026 [Law Firm Name] Accident Injury Lawyers, PA ® All Rights Reserved.</div>
    <div class="comp-site-footer__links">
      <a href="#">Disclaimer</a>
      <span>|</span>
      <a href="#">Privacy Policy</a>
      <span>|</span>
      <a href="#">Your Privacy Choices</a>
      <span>|</span>
      <a href="#">Sitemap</a>
    </div>
  </div>
</div>
```

---

## Page: Mobile-Dark.Png

### Header Navigation
- **Category:** Header
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** mobile-responsive, dark-theme, sticky-bar, tap-to-call
- **Reusability:** high

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --bg-color: #152738;
      --text-color: #ffffff;
      --icon-color: #ffffff;
      --border-color: rgba(255, 255, 255, 0.1);
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-color);
      color: var(--text-color);
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: sticky;
      top: 0;
      z-index: 100;
      border-bottom: 1px solid var(--border-color);
    }

    .comp-header-nav .logo-container {
      display: flex;
      flex-direction: column;
    }

    .comp-header-nav .logo-main {
      font-family: 'Cinzel', 'Times New Roman', serif;
      font-size: 22px;
      font-weight: 600;
      letter-spacing: 1px;
      line-height: 1.2;
      text-transform: uppercase;
    }

    .comp-header-nav .logo-sub {
      font-size: 10px;
      font-weight: 300;
      letter-spacing: 0.5px;
      color: #a1a5aa;
      text-transform: uppercase;
    }

    .comp-header-nav .actions {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .comp-header-nav .icon-btn {
      background: transparent;
      border: 1px solid var(--border-color);
      border-radius: 50%;
      width: 40px;
      height: 40px;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      color: var(--icon-color);
      padding: 0;
    }

    .comp-header-nav .icon-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    @media (min-width: 768px) {
      .comp-header-nav {
        padding: 20px 40px;
      }
      .comp-header-nav .logo-main {
        font-size: 28px;
      }
      .comp-header-nav .logo-sub {
        font-size: 12px;
      }
      .comp-header-nav .icon-btn {
        width: 45px;
        height: 45px;
      }
      .comp-header-nav .icon-btn svg {
        width: 20px;
        height: 20px;
      }
    }
  </style>

  <div class="logo-container">
    <div class="logo-main">[Law Firm Name]</div>
    <div class="logo-sub">Accident Injury Lawyers, PA</div>
  </div>

  <div class="actions">
    <button class="icon-btn" aria-label="Search">
      <svg viewBox="0 0 24 24">
        <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
      </svg>
    </button>
    <button class="icon-btn" aria-label="Call Us">
      <svg viewBox="0 0 24 24">
        <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
      </svg>
    </button>
    <button class="icon-btn" aria-label="Menu">
      <svg viewBox="0 0 24 24">
        <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
      </svg>
    </button>
  </div>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** urgency, direct-response
- **Tags:** mobile-responsive, hero-image, cta-button
- **Reusability:** medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --text-color: #ffffff;
      --overlay-color: rgba(0, 0, 0, 0.5);
      position: relative;
      height: 60vh;
      min-height: 400px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: var(--text-color);
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      overflow: hidden;
    }

    .comp-hero-section .bg-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      z-index: 1;
    }

    .comp-hero-section .overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%);
      z-index: 2;
    }

    .comp-hero-section .content {
      position: relative;
      z-index: 3;
      padding: 20px;
      max-width: 800px;
    }

    .comp-hero-section h1 {
      font-family: 'Cinzel', 'Times New Roman', serif;
      font-size: 45px;
      font-weight: 400;
      line-height: 1.1;
      margin: 0 0 20px 0;
      text-transform: uppercase;
      letter-spacing: 2px;
    }

    .comp-hero-section .cta-link {
      display: inline-flex;
      align-items: center;
      color: var(--text-color);
      text-decoration: none;
      font-size: 16px;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
      border-bottom: 1px solid transparent;
      transition: border-color 0.3s ease;
    }

    .comp-hero-section .cta-link:hover {
      border-color: var(--text-color);
    }

    .comp-hero-section .cta-link svg {
      width: 20px;
      height: 20px;
      margin-left: 10px;
      fill: currentColor;
    }

    @media (min-width: 768px) {
      .comp-hero-section h1 {
        font-size: 64px;
      }
      .comp-hero-section .cta-link {
        font-size: 18px;
      }
    }
  </style>

  <img src="/images/hero-lawyers-group.jpg" alt="Group of professional lawyers" class="bg-image" />
  <div class="overlay"></div>
  
  <div class="content">
    <h1>Our Fight.<br>Your Victory.</h1>
    <a href="#contact" class="cta-link">
      Contact Us
      <svg viewBox="0 0 24 24">
        <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </svg>
    </a>
  </div>
</div>
```

### Statistics Grid
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** trust-building, social-proof
- **Tags:** mobile-responsive, stats-grid, brand-colors
- **Reusability:** high

```html
<div class="comp-stats-grid">
  <style>
    .comp-stats-grid {
      --bg-color: #c22c24;
      --text-color: #ffffff;
      --border-color: rgba(255, 255, 255, 0.3);
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      padding: 40px 20px;
    }

    .comp-stats-grid .grid-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      max-width: 1000px;
      margin: 0 auto;
    }

    .comp-stats-grid .stat-item {
      padding: 30px 15px;
      text-align: center;
      display: flex;
      flex-direction: column;
      justify-content: center;
      border-bottom: 1px dotted var(--border-color);
    }

    .comp-stats-grid .stat-item:nth-child(odd) {
      border-right: 1px dotted var(--border-color);
    }

    .comp-stats-grid .stat-item:nth-last-child(-n+2) {
      border-bottom: none;
    }

    .comp-stats-grid .stat-value {
      font-family: 'Cinzel', 'Times New Roman', serif;
      font-size: 36px;
      font-weight: 400;
      margin-bottom: 10px;
      line-height: 1;
    }

    .comp-stats-grid .stat-label {
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 1px;
      text-transform: uppercase;
      line-height: 1.4;
    }

    @media (min-width: 768px) {
      .comp-stats-grid .grid-container {
        grid-template-columns: repeat(3, 1fr);
      }
      .comp-stats-grid .stat-item {
        border-bottom: 1px dotted var(--border-color);
        border-right: 1px dotted var(--border-color);
      }
      .comp-stats-grid .stat-item:nth-child(3n) {
        border-right: none;
      }
      .comp-stats-grid .stat-item:nth-last-child(-n+3) {
        border-bottom: none;
      }
      .comp-stats-grid .stat-value {
        font-size: 48px;
      }
      .comp-stats-grid .stat-label {
        font-size: 14px;
      }
    }
  </style>

  <div class="grid-container">
    <div class="stat-item">
      <div class="stat-value">$6.7M</div>
      <div class="stat-label">Wrongful<br>Death</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">$5M</div>
      <div class="stat-label">Car Accident</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">$3.2M</div>
      <div class="stat-label">Brain Injury</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">$3.85M</div>
      <div class="stat-label">Truck Accident</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">400+</div>
      <div class="stat-label">Settlements<br>That Beat Pre-<br>Trial Offer</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">$400+</div>
      <div class="stat-label">Million In<br>Settlements</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">40K</div>
      <div class="stat-label">Thousands Of<br>Clients Helped</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">120+</div>
      <div class="stat-label">Combined<br>Years<br>Experience</div>
    </div>
  </div>
</div>
```

### CTA Banner
- **Category:** Emergency Callout
- **Position:** mid page
- **Conversion Function:** direct-response, lead-gen
- **Tags:** mobile-responsive, full-width-cta
- **Reusability:** high

```html
<div class="comp-cta-banner">
  <style>
    .comp-cta-banner {
      --bg-color: #c12c24;
      --text-color: #ffffff;
      background-color: var(--bg-color);
      padding: 25px 20px;
      text-align: center;
      font-family: 'Cinzel', 'Times New Roman', serif;
    }

    .comp-cta-banner a {
      color: var(--text-color);
      text-decoration: none;
      font-size: 18px;
      font-weight: 400;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.3s ease;
    }

    .comp-cta-banner a:hover {
      opacity: 0.8;
    }

    .comp-cta-banner svg {
      width: 20px;
      height: 20px;
      margin-left: 10px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    @media (min-width: 768px) {
      .comp-cta-banner a {
        font-size: 24px;
      }
    }
  </style>

  <a href="#consultation">
    Book Your Free Consultation
    <svg viewBox="0 0 24 24">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  </a>
</div>
```

### Quote Section
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** credibility, trust-building
- **Tags:** mobile-responsive, dark-theme, typography-focus
- **Reusability:** medium

```html
<div class="comp-quote-section">
  <style>
    .comp-quote-section {
      --bg-color: #152738;
      --text-color: #ffffff;
      position: relative;
      background-color: var(--bg-color);
      color: var(--text-color);
      padding: 60px 30px;
      text-align: center;
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      overflow: hidden;
    }

    .comp-quote-section .bg-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.15;
      z-index: 1;
    }

    .comp-quote-section .content {
      position: relative;
      z-index: 2;
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-quote-section p {
      font-size: 26px;
      font-weight: 300;
      line-height: 1.4;
      margin: 0;
    }

    @media (min-width: 768px) {
      .comp-quote-section {
        padding: 100px 40px;
      }
      .comp-quote-section p {
        font-size: 36px;
      }
    }
  </style>

  <img src="/images/courthouse-columns-bg.jpg" alt="Courthouse columns" class="bg-image" />
  
  <div class="content">
    <p>skillfully, relentlessly, and compassionately devoted to its clients to achieve true justice.</p>
  </div>
</div>
```

### Featured In Section
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** social-proof, credibility
- **Tags:** mobile-responsive, brand-colors
- **Reusability:** medium

```html
<div class="comp-featured-in">
  <style>
    .comp-featured-in {
      --bg-color: #c22c24;
      --text-color: #ffffff;
      position: relative;
      background-color: var(--bg-color);
      padding: 40px 20px;
      text-align: center;
      overflow: hidden;
    }

    .comp-featured-in .bg-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.2;
      z-index: 1;
      mix-blend-mode: multiply;
    }

    .comp-featured-in .content {
      position: relative;
      z-index: 2;
    }

    .comp-featured-in h2 {
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      color: var(--text-color);
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 2px;
      text-transform: uppercase;
      margin: 0;
    }

    @media (min-width: 768px) {
      .comp-featured-in {
        padding: 60px 20px;
      }
      .comp-featured-in h2 {
        font-size: 24px;
      }
    }
  </style>

  <img src="/images/city-building-bg.jpg" alt="City building" class="bg-image" />
  
  <div class="content">
    <h2>Featured In</h2>
    <!-- Logos would typically go here based on standard patterns, but screenshot only shows header -->
  </div>
</div>
```

### Main Content Section
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** education, SEO
- **Tags:** mobile-responsive, text-heavy, custom-bullets
- **Reusability:** high

```html
<div class="comp-main-content">
  <style>
    .comp-main-content {
      --bg-color: #ffffff;
      --text-color: #404040;
      --heading-color: #152738;
      --accent-color: #b99476;
      background-color: var(--bg-color);
      color: var(--text-color);
      padding: 60px 20px;
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
      line-height: 1.6;
      font-size: 16px;
    }

    .comp-main-content .container {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-main-content h2 {
      font-family: 'Cinzel', 'Times New Roman', serif;
      color: var(--heading-color);
      font-size: 32px;
      font-weight: 400;
      line-height: 1.2;
      margin: 0 0 30px 0;
      text-transform: uppercase;
    }

    .comp-main-content h3 {
      font-family: 'Cinzel', 'Times New Roman', serif;
      color: var(--heading-color);
      font-size: 24px;
      font-weight: 400;
      line-height: 1.3;
      margin: 40px 0 20px 0;
      text-transform: uppercase;
    }

    .comp-main-content p {
      margin: 0 0 20px 0;
      font-weight: 300;
    }

    .comp-main-content a {
      color: var(--accent-color);
      text-decoration: none;
      transition: opacity 0.3s ease;
    }

    .comp-main-content a:hover {
      opacity: 0.8;
    }

    .comp-main-content .custom-list {
      list-style: none;
      padding: 0;
      margin: 0 0 30px 0;
      display: grid;
      grid-template-columns: 1fr;
      gap: 15px;
    }

    .comp-main-content .custom-list li {
      position: relative;
      padding-left: 30px;
      font-weight: 300;
    }

    .comp-main-content .custom-list li::before {
      content: '→';
      position: absolute;
      left: 0;
      top: 0;
      color: var(--heading-color);
      font-family: system-ui;
      font-weight: 300;
    }

    .comp-main-content .custom-list li a {
      color: var(--accent-color);
    }

    @media (min-width: 768px) {
      .comp-main-content {
        padding: 80px 40px;
      }
      .comp-main-content h2 {
        font-size: 45px;
      }
      .comp-main-content h3 {
        font-size: 32px;
      }
      .comp-main-content .custom-list {
        grid-template-columns: 1fr 1fr;
      }
    }
  </style>

  <div class="container">
    <h2>Award-Winning Personal Injury & Mass Tort Lawyers</h2>
    
    <p>If you suffered serious injuries because of someone else's negligence, carelessness, or recklessness, you're probably facing considerable medical bills and other associated expenses. Because of your pain and medical issues, you've probably lost time at work, which means you may be missing paychecks and falling behind on other bills. You need to find a skilled personal injury and mass tort lawyer now.</p>
    
    <p>If you're searching for "experienced personal injury lawyers near me," or you have questions about bringing a mass tort claim, you've come to the right place!</p>
    
    <p>Our <a href="#">Florida personal injury lawyers</a> and <a href="#">mass tort lawyers</a> serve clients throughout Florida. No matter where you live, you can rest assured knowing that you have a dedicated mass tort or personal injury attorney nearby. Simply find the nearest [Law Firm Name] office and reach out by phone or online for a free case evaluation.</p>

    <h3>The [Law Firm Name] Difference</h3>
    
    <p>Our personal injury and mass tort attorneys are known as fighters who get the best results possible for every client. Our experienced legal team handles many different areas of personal injury law, including complicated nationwide mass tort cases.</p>
    
    <p>We will meet with you one-on-one to discuss your case for free, regardless of your type of accident or injury.</p>
    
    <p>An experienced and compassionate lawyer will work directly with you to properly handle your claim and meet all your needs.</p>
    
    <p>Our dedicated legal team will act quickly to identify all potential sources of compensation and aggressively pursue the maximum compensation you deserve.</p>
    
    <p>After suffering a personal injury, you can contact us when you need a:</p>

    <ul class="custom-list">
      <li><a href="#">Car accident lawyer</a></li>
      <li><a href="#">Motorcycle accident lawyer</a></li>
      <li><a href="#">Truck accident lawyer</a></li>
    </ul>

    <p>Or maybe you have been harmed by a dangerous product, drug, or medical device. Our mass tort lawyers can help you file a legal claim such as:</p>

    <ul class="custom-list">
      <li><a href="#">Suboxone lawsuit</a></li>
      <li><a href="#">Toxic baby food autism lawsuit</a></li>
      <li><a href="#">Roblox lawsuit</a></li>
    </ul>

    <p>Throughout your injury claim, you can feel comfortable knowing that you owe us nothing until we recover compensation for you.</p>
  </div>
</div>
```

### Awards Timeline Section
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** credibility, social-proof
- **Tags:** mobile-responsive, timeline-layout
- **Reusability:** medium

```html
<div class="comp-awards-timeline">
  <style>
    .comp-awards-timeline {
      --bg-color: #ffffff;
      --text-color: #404040;
      --heading-color: #152738;
      --accent-color: #c22c24;
      --line-color: #e0e0e0;
      background-color: var(--bg-color);
      padding: 40px 20px 80px;
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
    }

    .comp-awards-timeline .container {
      max-width: 600px;
      margin: 0 auto;
    }

    .comp-awards-timeline .timeline-row {
      display: grid;
      grid-template-columns: 1fr 30px 1fr;
      gap: 15px;
      margin-bottom: 30px;
      align-items: center;
    }

    .comp-awards-timeline .timeline-center {
      position: relative;
      display: flex;
      justify-content: center;
      height: 100%;
      min-height: 80px;
    }

    .comp-awards-timeline .timeline-center::before {
      content: '';
      position: absolute;
      top: -30px;
      bottom: -30px;
      width: 1px;
      background-color: var(--line-color);
      z-index: 1;
    }

    .comp-awards-timeline .timeline-row:first-child .timeline-center::before {
      top: 0;
    }

    .comp-awards-timeline .timeline-row:last-child .timeline-center::before {
      bottom: 0;
    }

    .comp-awards-timeline .dot {
      width: 12px;
      height: 12px;
      background-color: var(--accent-color);
      border-radius: 50%;
      z-index: 2;
      position: relative;
      margin-top: 10px;
    }

    .comp-awards-timeline .timeline-content {
      font-size: 14px;
      line-height: 1.4;
    }

    .comp-awards-timeline .timeline-left {
      text-align: right;
    }

    .comp-awards-timeline .timeline-right {
      text-align: left;
    }

    .comp-awards-timeline h4 {
      font-family: 'Cinzel', 'Times New Roman', serif;
      color: var(--heading-color);
      font-size: 16px;
      font-weight: 600;
      margin: 0 0 5px 0;
      text-transform: uppercase;
    }

    .comp-awards-timeline p {
      margin: 0;
      color: var(--text-color);
      font-weight: 300;
    }

    .comp-awards-timeline .cta-container {
      text-align: center;
      margin-top: 50px;
    }

    .comp-awards-timeline .cta-link {
      color: var(--accent-color);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      display: inline-flex;
      align-items: center;
    }

    .comp-awards-timeline .cta-link:hover {
      text-decoration: underline;
    }

    @media (min-width: 768px) {
      .comp-awards-timeline h4 {
        font-size: 18px;
      }
      .comp-awards-timeline .timeline-content {
        font-size: 16px;
      }
    }
  </style>

  <div class="container">
    <div class="timeline-row">
      <div class="timeline-content timeline-left">
        <h4>Florida<br>Trends Legal<br>Elite 2014, 2019,<br>2020, & 2022</h4>
        <p>Selected By Fellow<br>Florida Bar<br>Members</p>
      </div>
      <div class="timeline-center"><div class="dot"></div></div>
      <div class="timeline-content timeline-right"></div>
    </div>

    <div class="timeline-row">
      <div class="timeline-content timeline-left"></div>
      <div class="timeline-center"><div class="dot"></div></div>
      <div class="timeline-content timeline-right">
        <h4>Best Lawyers<br>Of 2022</h4>
        <p>Best Lawyers</p>
      </div>
    </div>

    <div class="timeline-row">
      <div class="timeline-content timeline-left">
        <h4>Top 100<br>Lawyers</h4>
        <p>National Trial<br>Lawyers</p>
      </div>
      <div class="timeline-center"><div class="dot"></div></div>
      <div class="timeline-content timeline-right"></div>
    </div>

    <div class="timeline-row">
      <div class="timeline-content timeline-left"></div>
      <div class="timeline-center"><div class="dot"></div></div>
      <div class="timeline-content timeline-right">
        <h4>Florida Super<br>Lawyer '13, '14,<br>'15, '16, '17, '18 &<br>'19</h4>
        <p>"Up and Comer"<br>Florida Trend's<br>Magazine</p>
      </div>
    </div>

    <div class="timeline-row">
      <div class="timeline-content timeline-left">
        <h4>Clients<br>Choice For<br>Personal<br>Injury</h4>
        <p>Avvo.com</p>
      </div>
      <div class="timeline-center"><div class="dot"></div></div>
      <div class="timeline-content timeline-right"></div>
    </div>

    <div class="timeline-row">
      <div class="timeline-content timeline-left"></div>
      <div class="timeline-center"><div class="dot"></div></div>
      <div class="timeline-content timeline-right">
        <h4>Multi-<br>Million<br>Dollar<br>Advocates<br>Forum</h4>
        <p>Lifetime Member</p>
      </div>
    </div>

    <div class="cta-container">
      <a href="#history" class="cta-link">View Our Full History →</a>
    </div>
  </div>
</div>
```

### Case Studies Section
- **Category:** Before/After Gallery
- **Position:** mid page
- **Conversion Function:** social-proof, credibility
- **Tags:** mobile-responsive, card-layout, dynamic-content
- **Reusability:** high

```html
<div class="comp-case-studies">
  <style>
    .comp-case-studies {
      --bg-color: #f4f4f5;
      --card-bg: #ffffff;
      --text-color: #404040;
      --heading-color: #152738;
      --accent-color: #c22c24;
      --border-color: #d1d5db;
      background-color: var(--bg-color);
      padding: 60px 20px;
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
    }

    .comp-case-studies .container {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-case-studies h2 {
      font-family: 'Cinzel', 'Times New Roman', serif;
      color: var(--heading-color);
      font-size: 28px;
      font-weight: 400;
      text-align: center;
      margin: 0 0 30px 0;
      text-transform: uppercase;
    }

    .comp-case-studies .filter-container {
      margin-bottom: 40px;
      text-align: center;
    }

    .comp-case-studies select {
      width: 100%;
      max-width: 300px;
      padding: 12px 15px;
      font-family: 'Montserrat', system-ui, sans-serif;
      font-size: 14px;
      color: var(--text-color);
      border: none;
      border-bottom: 1px solid var(--border-color);
      background-color: transparent;
      appearance: none;
      border-radius: 0;
      text-transform: uppercase;
      letter-spacing: 1px;
      background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23404040%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
      background-repeat: no-repeat;
      background-position: right 10px top 50%;
      background-size: 10px auto;
      cursor: pointer;
    }

    .comp-case-studies .card-list {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .comp-case-studies .card {
      background-color: var(--card-bg);
      padding: 30px;
      position: relative;
      overflow: hidden;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    }

    .comp-case-studies .card::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 0;
      height: 0;
      border-style: solid;
      border-width: 0 40px 40px 0;
      border-color: transparent var(--accent-color) transparent transparent;
    }

    .comp-case-studies .card-category {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-color);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 10px;
    }

    .comp-case-studies .card-amount {
      font-family: 'Cinzel', 'Times New Roman', serif;
      font-size: 32px;
      color: var(--accent-color);
      margin: 0 0 15px 0;
      font-weight: 400;
    }

    .comp-case-studies .card-desc {
      font-size: 14px;
      line-height: 1.6;
      color: var(--text-color);
      font-weight: 300;
      margin: 0;
    }

    .comp-case-studies .disclaimer {
      font-size: 12px;
      color: var(--text-color);
      text-align: center;
      margin: 40px 0 20px;
      font-weight: 300;
      line-height: 1.5;
    }

    .comp-case-studies .cta-container {
      text-align: center;
    }

    .comp-case-studies .cta-link {
      color: var(--accent-color);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    .comp-case-studies .cta-link:hover {
      text-decoration: underline;
    }

    @media (min-width: 768px) {
      .comp-case-studies h2 {
        font-size: 36px;
      }
      .comp-case-studies .card-amount {
        font-size: 40px;
      }
      .comp-case-studies .card-desc {
        font-size: 16px;
      }
    }
  </style>

  <div class="container">
    <h2>Results We Get – Case Studies</h2>
    
    <div class="filter-container">
      <select aria-label="Select Case Study Category">
        <option>Select Title</option>
        <option>Burn Injuries</option>
        <option>Traumatic Brain Injury</option>
        <option>Car Accident</option>
      </select>
    </div>

    <div class="card-list">
      <div class="card">
        <div class="card-category">Burn Injuries</div>
        <div class="card-amount">$5,000,000</div>
        <p class="card-desc">Car Accident Resulting in Burn Injuries</p>
      </div>

      <div class="card">
        <div class="card-category">Traumatic Brain Injury</div>
        <div class="card-amount">$2,250,000</div>
        <p class="card-desc">Physical assault due to negligent security at an apartment complex resulting in a traumatic brain injury</p>
      </div>

      <div class="card">
        <div class="card-category">Car Accident</div>
        <div class="card-amount">$1,875,000</div>
        <p class="card-desc">Car accident with disputed liability. Client underwent a one-level cervical fusion and suffered a mild traumatic brain injury.</p>
      </div>

      <div class="card">
        <div class="card-category">Truck Accident</div>
        <div class="card-amount">$1,750,000.00</div>
        <p class="card-desc">Shoulder Surgery With Mild TBI</p>
      </div>

      <div class="card">
        <div class="card-category">Motorcycle Accident</div>
        <div class="card-amount">$1,150,000</div>
        <p class="card-desc">Motorcycle accident caused by at-fault driver making an illegal left turn. Our client sustained a fractured elbow and multiple fractures to his left hand resulting in two surgeries and road rash.</p>
      </div>

      <div class="card">
        <div class="card-category">Motorcycle Accident</div>
        <div class="card-amount">$1,000,000.00</div>
        <p class="card-desc">Motorcycle Accident Caused a TBI</p>
      </div>
    </div>

    <p class="disclaimer">DISCLAIMER: These case results do not constitute a guarantee, warranty, or prediction regarding the outcome of your legal matter.</p>
    
    <div class="cta-container">
      <a href="#more-cases" class="cta-link">View More Case Studies →</a>
    </div>
  </div>
</div>
```

### Cases We Take Section
- **Category:** Service Grid
- **Position:** below fold
- **Conversion Function:** education, navigation
- **Tags:** mobile-responsive, dark-theme, card-layout
- **Reusability:** high

```html
<div class="comp-cases-we-take">
  <style>
    .comp-cases-we-take {
      --bg-color: #152738;
      --card-bg: #203141;
      --text-color: #ffffff;
      --heading-color: #b99476;
      --body-text: #d1d5db;
      background-color: var(--bg-color);
      padding: 60px 20px;
      font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
    }

    .comp-cases-we-take .container {
      max-width: 800px;
      margin: 0 auto;
    }

    .comp-cases-we-take h2 {
      font-family: 'Cinzel', 'Times New Roman', serif;
      color: var(--text-color);
      font-size: 32px;
      font-weight: 400;
      text-align: center;
      margin: 0 0 40px 0;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .comp-cases-we-take .card-list {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .comp-cases-we-take .card {
      background-color: var(--card-bg);
      padding: 30px;
      border-radius: 2px;
    }

    .comp-cases-we-take .card h3 {
      font-family: 'Cinzel', 'Times New Roman', serif;
      color: var(--heading-color);
      font-size: 20px;
      font-weight: 400;
      margin: 0 0 15px 0;
      line-height: 1.3;
      text-transform: uppercase;
    }

    .comp-cases-we-take .card p {
      color: var(--body-text);
      font-size: 14px;
      line-height: 1.6;
      font-weight: 300;
      margin: 0 0 20px 0;
    }

    .comp-cases-we-take .read-more {
      color: var(--text-color);
      text-decoration: none;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      display: inline-flex;
      align-items: center;
      transition: color 0.3s ease;
    }

    .comp-cases-we-take .read-more:hover {
      color: var(--heading-color);
    }

    @media (min-width: 768px) {
      .comp-cases-we-take h2 {
        font-size: 40px;
      }
      .comp-cases-we-take .card h3 {
        font-size: 24px;
      }
      .comp-cases-we-take .card p {
        font-size: 16px;
      }
    }
  </style>

  <div class="container">
    <h2>Cases We Take</h2>
    
    <div class="card-list">
      <div class="card">
        <h3>Firefighting Foam AFFF Lawsuit (June 2025)</h3>
        <p>For decades, firefighters, including military and civilian units, used Aqueous Film-Forming Foam (AFFF) to suppress fires. AFFF was also used in fires and training exercises across multiple organizations. Unfortunately, many of the chemicals found in AFFF can build up in the body over time, negatively impacting overall human health. If you were exposed to these [...]</p>
        <a href="#read-more" class="read-more">Read More →</a>
      </div>

      <div class="card">
        <h3>Roblox Sexual Abuse Lawsuit & Child Exploitation Claims</h3>
        <p>We Represent Roblox Sexual Abuse Victims and Victims of Child Exploitation or Grooming Why is Roblox Getting Sued? Lax safety measures and inadequate moderation allow online predators free access to engage in child sexual exploitation and grooming. Legally Reviewed by [Attorney Name] [Attorney Name] is a national mass tort attorney who primarily focuses on representing [...]</p>
        <a href="#read-more" class="read-more">Read More →</a>
      </div>

      <div class="card">
        <h3>Ozempic Lawsuit Lawyer – January 2026</h3>
        <p>Articles and advertisements for the prescription drug Ozempic are all over the web, television, print, and more. You may see remarkable weight loss stories featuring some celebrities who easily dropped a lot of weight. However, [...]</p>
        <a href="#read-more" class="read-more">Read More →</a>
      </div>
    </div>
  </div>
</div>
```

---

## Page: Mobile-Light.Png

### Header Navigation
- **Category:** Header
- **Position:** Top
- **Conversion Function:** Navigation, direct-response (phone)
- **Tags:** mobile-responsive, dark-theme, sticky-bar
- **Reusability:** High

```html
<div class="comp-header-nav">
  <style>
    .comp-header-nav {
      --bg-color: #081421;
      --text-color: #ffffff;
      --font-sans: 'Montserrat', sans-serif;
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-sans);
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px 20px;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .comp-header-nav .logo {
      display: flex;
      flex-direction: column;
    }
    .comp-header-nav .logo-main {
      font-size: 24px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      line-height: 1.2;
    }
    .comp-header-nav .logo-sub {
      font-size: 10px;
      font-weight: 300;
      letter-spacing: 0.5px;
      color: #a1a5aa;
    }
    .comp-header-nav .actions {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    .comp-header-nav .icon-btn {
      background: transparent;
      border: 1px solid rgba(255,255,255,0.3);
      border-radius: 50%;
      width: 40px;
      height: 40px;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      color: var(--text-color);
    }
    .comp-header-nav .icon-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }
  </style>
  <div class="logo">
    <span class="logo-main">[Law Firm]</span>
    <span class="logo-sub">Accident Injury Lawyers, PA</span>
  </div>
  <div class="actions">
    <button class="icon-btn" aria-label="Search">
      <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
    </button>
    <button class="icon-btn" aria-label="Call Us">
      <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
    </button>
    <button class="icon-btn" aria-label="Menu">
      <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
    </button>
  </div>
</div>
```

### Hero Section
- **Category:** Hero
- **Position:** Above fold
- **Conversion Function:** Trust-building, direct-response
- **Tags:** hero-image, typography-focus
- **Reusability:** Medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --bg-overlay: rgba(0, 0, 0, 0.6);
      --text-gold: #b99476;
      --text-white: #ffffff;
      --font-serif: 'Cinzel', serif;
      --font-sans: 'Montserrat', sans-serif;
      position: relative;
      height: 400px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      background-color: #152738; /* Fallback */
      overflow: hidden;
    }
    .comp-hero-section .bg-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      z-index: 1;
      opacity: 0.5; /* Simulating the dark overlay */
    }
    .comp-hero-section .content {
      position: relative;
      z-index: 2;
      padding: 0 20px;
    }
    .comp-hero-section h1 {
      font-family: var(--font-serif);
      font-size: 42px;
      font-weight: 400;
      line-height: 1.2;
      margin: 0 0 20px 0;
    }
    .comp-hero-section h1 .line1 {
      color: var(--text-gold);
      display: block;
    }
    .comp-hero-section h1 .line2 {
      color: var(--text-white);
      display: block;
    }
    .comp-hero-section .cta-link {
      font-family: var(--font-sans);
      color: var(--text-white);
      text-decoration: none;
      font-size: 16px;
      font-weight: 500;
      letter-spacing: 2px;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      text-transform: uppercase;
    }
    .comp-hero-section .cta-link svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
  </style>
  <img class="bg-image" src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1600" alt="Legal Team" />
  <div class="content">
    <h1>
      <span class="line1">OUR FIGHT.</span>
      <span class="line2">YOUR VICTORY.</span>
    </h1>
    <a href="#" class="cta-link">
      CONTACT US 
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    </a>
  </div>
</div>
```

### Statistics Grid
- **Category:** Service Grid
- **Position:** Mid page
- **Conversion Function:** Social-proof, credibility
- **Tags:** stats-grid, red-theme
- **Reusability:** High

```html
<div class="comp-stats-grid">
  <style>
    .comp-stats-grid {
      --bg-color: #c22c24;
      --text-color: #ffffff;
      --border-color: rgba(255, 255, 255, 0.3);
      --font-serif: 'Cinzel', serif;
      --font-sans: 'Montserrat', sans-serif;
      background-color: var(--bg-color);
      color: var(--text-color);
      display: grid;
      grid-template-columns: 1fr 1fr;
      padding: 40px 20px;
    }
    .comp-stats-grid .stat-item {
      padding: 30px 15px;
      text-align: center;
      border-bottom: 1px dotted var(--border-color);
    }
    .comp-stats-grid .stat-item:nth-child(odd) {
      border-right: 1px dotted var(--border-color);
    }
    .comp-stats-grid .stat-item:nth-last-child(-n+2) {
      border-bottom: none;
    }
    .comp-stats-grid .stat-value {
      font-family: var(--font-serif);
      font-size: 36px;
      font-weight: 400;
      margin-bottom: 10px;
      display: block;
    }
    .comp-stats-grid .stat-label {
      font-family: var(--font-sans);
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 1px;
      text-transform: uppercase;
      line-height: 1.4;
      display: block;
    }
  </style>
  <div class="stat-item">
    <span class="stat-value">$6.7M</span>
    <span class="stat-label">WRONGFUL<br>DEATH</span>
  </div>
  <div class="stat-item">
    <span class="stat-value">$5M</span>
    <span class="stat-label">CAR ACCIDENT</span>
  </div>
  <div class="stat-item">
    <span class="stat-value">$3.2M</span>
    <span class="stat-label">BRAIN INJURY</span>
  </div>
  <div class="stat-item">
    <span class="stat-value">$3.85M</span>
    <span class="stat-label">TRUCK ACCIDENT</span>
  </div>
  <div class="stat-item">
    <span class="stat-value">400+</span>
    <span class="stat-label">SETTLEMENTS<br>THAT BEAT PRE-<br>TRIAL OFFER</span>
  </div>
  <div class="stat-item">
    <span class="stat-value">$400+</span>
    <span class="stat-label">MILLION IN<br>SETTLEMENTS</span>
  </div>
  <div class="stat-item">
    <span class="stat-value">40K</span>
    <span class="stat-label">THOUSANDS OF<br>CLIENTS HELPED</span>
  </div>
  <div class="stat-item">
    <span class="stat-value">120+</span>
    <span class="stat-label">COMBINED<br>YEARS<br>EXPERIENCE</span>
  </div>
</div>
```

### CTA Banner
- **Category:** Emergency Callout
- **Position:** Mid page
- **Conversion Function:** Direct-response
- **Tags:** cta-banner, full-width
- **Reusability:** High

```html
<div class="comp-cta-banner">
  <style>
    .comp-cta-banner {
      --bg-color: #c12c24;
      --text-color: #ffffff;
      --font-serif: 'Cinzel', serif;
      background-color: var(--bg-color);
      padding: 25px 20px;
      text-align: center;
    }
    .comp-cta-banner a {
      color: var(--text-color);
      text-decoration: none;
      font-family: var(--font-serif);
      font-size: 18px;
      letter-spacing: 1px;
      display: inline-flex;
      align-items: center;
      gap: 10px;
    }
  </style>
  <a href="#">
    BOOK YOUR FREE CONSULTATION &rarr;
  </a>
</div>
```

### Mission Quote
- **Category:** Trust Badge Bar
- **Position:** Mid page
- **Conversion Function:** Trust-building
- **Tags:** quote, dark-theme
- **Reusability:** Medium

```html
<div class="comp-mission-quote">
  <style>
    .comp-mission-quote {
      --bg-color: #152738;
      --text-color: #ffffff;
      --font-sans: 'Montserrat', sans-serif;
      background-color: var(--bg-color);
      color: var(--text-color);
      padding: 60px 30px;
      text-align: center;
    }
    .comp-mission-quote p {
      font-family: var(--font-sans);
      font-size: 26px;
      font-weight: 300;
      line-height: 1.4;
      margin: 0;
    }
  </style>
  <p>skillfully, relentlessly, and compassionately devoted to its clients to achieve true justice.</p>
</div>
```

### Featured In Banner
- **Category:** Trust Badge Bar
- **Position:** Mid page
- **Conversion Function:** Credibility
- **Tags:** logo-strip, background-image
- **Reusability:** Medium

```html
<div class="comp-featured-in">
  <style>
    .comp-featured-in {
      --bg-color: #c22c24;
      --text-color: #ffffff;
      --font-sans: 'Montserrat', sans-serif;
      position: relative;
      background-color: var(--bg-color);
      padding: 40px 20px 80px 20px;
      text-align: center;
      overflow: hidden;
    }
    .comp-featured-in .bg-pattern {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.15;
      mix-blend-mode: multiply;
    }
    .comp-featured-in h3 {
      position: relative;
      z-index: 2;
      color: var(--text-color);
      font-family: var(--font-sans);
      font-size: 16px;
      font-weight: 600;
      letter-spacing: 2px;
      margin: 0;
    }
  </style>
  <img class="bg-pattern" src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600" alt="Building Architecture" />
  <h3>FEATURED IN</h3>
</div>
```

### Main Content Block
- **Category:** Text Content
- **Position:** Mid page
- **Conversion Function:** Education, SEO
- **Tags:** text-heavy, list-links
- **Reusability:** High

```html
<div class="comp-content-block">
  <style>
    .comp-content-block {
      --bg-color: #ffffff;
      --heading-color: #152738;
      --text-color: #404040;
      --link-color: #b99476;
      --font-serif: 'Cinzel', serif;
      --font-sans: 'Montserrat', sans-serif;
      background-color: var(--bg-color);
      padding: 60px 20px;
      color: var(--text-color);
      font-family: var(--font-sans);
    }
    .comp-content-block h2 {
      font-family: var(--font-serif);
      color: var(--heading-color);
      font-size: 32px;
      font-weight: 400;
      line-height: 1.2;
      margin-top: 0;
      margin-bottom: 30px;
    }
    .comp-content-block h3 {
      font-family: var(--font-serif);
      color: var(--heading-color);
      font-size: 24px;
      font-weight: 400;
      line-height: 1.3;
      margin-top: 40px;
      margin-bottom: 20px;
    }
    .comp-content-block p {
      font-size: 15px;
      line-height: 1.6;
      margin-bottom: 20px;
      font-weight: 300;
    }
    .comp-content-block a.text-link {
      color: var(--link-color);
      text-decoration: none;
    }
    .comp-content-block .link-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 30px;
      margin-bottom: 30px;
    }
    .comp-content-block .link-item {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      color: var(--link-color);
      text-decoration: none;
      font-size: 15px;
      line-height: 1.4;
    }
    .comp-content-block .link-item svg {
      width: 16px;
      height: 16px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      margin-top: 3px;
      flex-shrink: 0;
    }
    @media (max-width: 480px) {
      .comp-content-block .link-grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
  
  <h2>AWARD-<br>WINNING<br>PERSONAL<br>INJURY & MASS<br>TORT LAWYERS</h2>
  
  <p>If you suffered serious injuries because of someone else's negligence, carelessness, or recklessness, you're probably facing considerable medical bills and other associated expenses. Because of your pain and medical issues, you've probably lost time at work, which means you may be missing paychecks and falling behind on other bills. You need to find a skilled personal injury and mass tort lawyer now.</p>
  
  <p>If you're searching for "experienced personal injury lawyers near me," or you have questions about bringing a mass tort claim, you've come to the right place!</p>
  
  <p>Our <a href="#" class="text-link">Florida personal injury lawyers</a> and <a href="#" class="text-link">mass tort lawyers</a> serve clients throughout Florida. No matter where you live, you can rest assured knowing that you have a dedicated mass tort or personal injury attorney nearby. Simply find the nearest [Law Firm] office and reach out by phone or online for a free case evaluation.</p>
  
  <h3>THE [LAW FIRM] DIFFERENCE</h3>
  
  <p>Our personal injury and mass tort attorneys are known as fighters who get the best results possible for every client. Our experienced legal team handles many different areas of personal injury law, including complicated nationwide mass tort cases.</p>
  
  <p>We will meet with you one-on-one to discuss your case for free, regardless of your type of accident or injury.</p>
  
  <p>An experienced and compassionate lawyer will work directly with you to properly handle your claim and meet all your needs.</p>
  
  <p>Our dedicated legal team will act quickly to identify all potential sources of compensation and aggressively pursue the maximum compensation you deserve.</p>
  
  <p>After suffering a personal injury, you can contact us when you need a:</p>
  
  <div class="link-grid">
    <a href="#" class="link-item">
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      Car accident lawyer
    </a>
    <a href="#" class="link-item">
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      Motorcycle accident lawyer
    </a>
    <a href="#" class="link-item">
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      Truck accident lawyer
    </a>
  </div>
  
  <p>Or maybe you have been harmed by a dangerous product, drug, or medical device. Our mass tort lawyers can help you file a legal claim such as:</p>
  
  <div class="link-grid">
    <a href="#" class="link-item">
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      Suboxone lawsuit
    </a>
    <a href="#" class="link-item">
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      Toxic baby food autism lawsuit
    </a>
    <a href="#" class="link-item" style="grid-column: 2;">
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      Roblox lawsuit
    </a>
  </div>
  
  <p>Throughout your injury claim, you can feel comfortable knowing that you owe us nothing until we recover compensation for you.</p>
</div>
```

### Awards Timeline
- **Category:** Trust Badge Bar
- **Position:** Mid page
- **Conversion Function:** Credibility, trust-building
- **Tags:** timeline, awards
- **Reusability:** Medium

```html
<div class="comp-awards-timeline">
  <style>
    .comp-awards-timeline {
      --bg-color: #ffffff;
      --text-color: #404040;
      --heading-color: #152738;
      --accent-color: #c22c24;
      --line-color: #d1d5db;
      --font-serif: 'Cinzel', serif;
      --font-sans: 'Montserrat', sans-serif;
      background-color: var(--bg-color);
      padding: 40px 20px;
      font-family: var(--font-sans);
    }
    .comp-awards-timeline .timeline-container {
      position: relative;
      max-width: 400px;
      margin: 0 auto;
      padding: 20px 0;
    }
    .comp-awards-timeline .timeline-line {
      position: absolute;
      left: 50%;
      top: 0;
      bottom: 0;
      width: 1px;
      background-color: var(--line-color);
      transform: translateX(-50%);
    }
    .comp-awards-timeline .timeline-item {
      display: flex;
      width: 100%;
      margin-bottom: 40px;
      position: relative;
    }
    .comp-awards-timeline .timeline-item.left {
      justify-content: flex-start;
    }
    .comp-awards-timeline .timeline-item.right {
      justify-content: flex-end;
    }
    .comp-awards-timeline .timeline-content {
      width: calc(50% - 20px);
    }
    .comp-awards-timeline .timeline-item.left .timeline-content {
      text-align: right;
      padding-right: 15px;
    }
    .comp-awards-timeline .timeline-item.right .timeline-content {
      text-align: left;
      padding-left: 15px;
    }
    .comp-awards-timeline .timeline-dot {
      position: absolute;
      left: 50%;
      top: 5px;
      width: 8px;
      height: 8px;
      background-color: var(--accent-color);
      border-radius: 50%;
      transform: translateX(-50%);
    }
    .comp-awards-timeline h4 {
      font-family: var(--font-serif);
      color: var(--heading-color);
      font-size: 16px;
      font-weight: 600;
      margin: 0 0 5px 0;
      line-height: 1.2;
    }
    .comp-awards-timeline p {
      font-size: 12px;
      color: var(--text-color);
      margin: 0;
      line-height: 1.4;
    }
    .comp-awards-timeline .view-history {
      display: block;
      text-align: center;
      color: var(--accent-color);
      font-family: var(--font-sans);
      font-weight: 600;
      font-size: 14px;
      text-decoration: none;
      margin-top: 40px;
      letter-spacing: 1px;
    }
  </style>
  
  <div class="timeline-container">
    <div class="timeline-line"></div>
    
    <div class="timeline-item left">
      <div class="timeline-content">
        <h4>FLORIDA<br>TRENDS LEGAL<br>ELITE 2014, 2019,<br>2020, & 2022</h4>
        <p>Selected By Fellow Florida Bar Members</p>
      </div>
      <div class="timeline-dot"></div>
    </div>
    
    <div class="timeline-item right">
      <div class="timeline-content">
        <h4>BEST LAWYERS<br>OF 2022</h4>
        <p>Best Lawyers</p>
      </div>
      <div class="timeline-dot"></div>
    </div>
    
    <div class="timeline-item left">
      <div class="timeline-content">
        <h4>TOP 100<br>LAWYERS</h4>
        <p>National Trial Lawyers</p>
      </div>
      <div class="timeline-dot"></div>
    </div>
    
    <div class="timeline-item right">
      <div class="timeline-content">
        <h4>FLORIDA SUPER<br>LAWYER '13, '14,<br>'15, '16, '17, '18 &<br>'19</h4>
        <p>"Up and Comer"<br>Florida Trend's Magazine</p>
      </div>
      <div class="timeline-dot"></div>
    </div>
    
    <div class="timeline-item left">
      <div class="timeline-content">
        <h4>CLIENTS<br>CHOICE FOR<br>PERSONAL<br>INJURY</h4>
        <p>Avvo.com</p>
      </div>
      <div class="timeline-dot"></div>
    </div>
    
    <div class="timeline-item right">
      <div class="timeline-content">
        <h4>MULTI-<br>MILLION<br>DOLLAR<br>ADVOCATES<br>FORUM</h4>
        <p>Lifetime Member</p>
      </div>
      <div class="timeline-dot"></div>
    </div>
  </div>
  
  <a href="#" class="view-history">VIEW OUR FULL HISTORY &rarr;</a>
</div>
```

### Case Studies Section
- **Category:** Review Carousel / Results
- **Position:** Lower mid page
- **Conversion Function:** Social-proof, credibility
- **Tags:** case-studies, cards
- **Reusability:** High

```html
<div class="comp-case-studies-section">
  <style>
    .comp-case-studies-section {
      --bg-color: #f4f4f5;
      --card-bg: #ffffff;
      --heading-color: #152738;
      --amount-color: #c22c24;
      --text-color: #666666;
      --font-serif: 'Cinzel', serif;
      --font-sans: 'Montserrat', sans-serif;
      background-color: var(--bg-color);
      padding: 60px 20px;
      font-family: var(--font-sans);
    }
    .comp-case-studies-section h2 {
      font-family: var(--font-serif);
      color: var(--heading-color);
      font-size: 28px;
      font-weight: 400;
      text-align: center;
      margin-top: 0;
      margin-bottom: 30px;
    }
    .comp-case-studies-section .filter-select {
      width: 100%;
      padding: 15px;
      border: none;
      border-bottom: 1px solid #d1d5db;
      background: transparent;
      font-family: var(--font-sans);
      font-size: 14px;
      color: var(--heading-color);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 40px;
      appearance: none;
      background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23152738%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
      background-repeat: no-repeat;
      background-position: right 10px top 50%;
      background-size: 10px auto;
    }
    .comp-case-studies-section .case-card {
      background-color: var(--card-bg);
      padding: 30px;
      margin-bottom: 20px;
      position: relative;
      box-shadow: 0 2px 10px rgba(0,0,0,0.03);
    }
    .comp-case-studies-section .case-card::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 0;
      height: 0;
      border-top: 35px solid var(--amount-color);
      border-left: 35px solid transparent;
    }
    .comp-case-studies-section .case-type {
      font-size: 12px;
      font-weight: 600;
      color: var(--heading-color);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 10px;
      display: block;
    }
    .comp-case-studies-section .case-amount {
      font-family: var(--font-serif);
      font-size: 32px;
      color: var(--amount-color);
      margin-bottom: 15px;
      display: block;
    }
    .comp-case-studies-section .case-desc {
      font-size: 14px;
      color: var(--text-color);
      line-height: 1.6;
      margin: 0;
    }
    .comp-case-studies-section .disclaimer {
      font-size: 12px;
      color: var(--text-color);
      text-align: center;
      margin-top: 40px;
      margin-bottom: 30px;
      line-height: 1.5;
    }
    .comp-case-studies-section .view-more {
      display: block;
      text-align: center;
      color: var(--amount-color);
      font-weight: 600;
      font-size: 14px;
      text-decoration: none;
      letter-spacing: 1px;
      text-transform: uppercase;
    }
  </style>
  
  <h2>RESULTS WE GET &ndash; CASE<br>STUDIES</h2>
  
  <select class="filter-select">
    <option>SELECT TITLE</option>
  </select>
  
  <div class="case-card">
    <span class="case-type">BURN INJURIES</span>
    <span class="case-amount">$5,000,000</span>
    <p class="case-desc">Car Accident Resulting in Burn Injuries</p>
  </div>
  
  <div class="case-card">
    <span class="case-type">TRAUMATIC BRAIN INJURY</span>
    <span class="case-amount">$2,250,000</span>
    <p class="case-desc">Physical assault due to negligent security at an apartment complex resulting in a traumatic brain injury</p>
  </div>
  
  <div class="case-card">
    <span class="case-type">CAR ACCIDENT</span>
    <span class="case-amount">$1,875,000</span>
    <p class="case-desc">Car accident with disputed liability. Client underwent a one-level cervical fusion and suffered a mild traumatic brain injury.</p>
  </div>
  
  <div class="case-card">
    <span class="case-type">TRUCK ACCIDENT</span>
    <span class="case-amount">$1,750,000.00</span>
    <p class="case-desc">Shoulder Surgery With Mild TBI</p>
  </div>
  
  <div class="case-card">
    <span class="case-type">MOTORCYCLE ACCIDENT</span>
    <span class="case-amount">$1,150,000</span>
    <p class="case-desc">Motorcycle accident caused by at-fault driver making an illegal left turn. Our client sustained a fractured elbow and multiple fractures to his left hand resulting in two surgeries and road rash.</p>
  </div>
  
  <div class="case-card">
    <span class="case-type">MOTORCYCLE ACCIDENT</span>
    <span class="case-amount">$1,000,000.00</span>
    <p class="case-desc">Motorcycle Accident Caused a TBI</p>
  </div>
  
  <p class="disclaimer">DISCLAIMER: These case results do not constitute a guarantee, warranty, or prediction regarding the outcome of your legal matter.</p>
  
  <a href="#" class="view-more">VIEW MORE CASE STUDIES &rarr;</a>
</div>
```

### Cases We Take Section
- **Category:** Service Grid
- **Position:** Bottom
- **Conversion Function:** Education, SEO
- **Tags:** dark-theme, service-cards
- **Reusability:** High

```html
<div class="comp-cases-we-take">
  <style>
    .comp-cases-we-take {
      --bg-color: #152738;
      --card-bg: #203141;
      --heading-color: #ffffff;
      --card-heading: #b99476;
      --text-color: #a1a5aa;
      --font-serif: 'Cinzel', serif;
      --font-sans: 'Montserrat', sans-serif;
      background-color: var(--bg-color);
      padding: 60px 20px;
      font-family: var(--font-sans);
    }
    .comp-cases-we-take h2 {
      font-family: var(--font-serif);
      color: var(--heading-color);
      font-size: 28px;
      font-weight: 400;
      text-align: center;
      margin-top: 0;
      margin-bottom: 40px;
    }
    .comp-cases-we-take .case-card {
      background-color: var(--card-bg);
      padding: 30px;
      margin-bottom: 20px;
    }
    .comp-cases-we-take .case-card h3 {
      font-family: var(--font-serif);
      color: var(--card-heading);
      font-size: 18px;
      font-weight: 400;
      line-height: 1.3;
      margin-top: 0;
      margin-bottom: 15px;
    }
    .comp-cases-we-take .case-card p {
      color: var(--text-color);
      font-size: 14px;
      line-height: 1.6;
      margin-bottom: 20px;
      font-weight: 300;
    }
    .comp-cases-we-take .read-more {
      color: var(--heading-color);
      font-size: 12px;
      font-weight: 600;
      text-decoration: none;
      letter-spacing: 1px;
      text-transform: uppercase;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
  </style>
  
  <h2>CASES WE TAKE</h2>
  
  <div class="case-card">
    <h3>FIREFIGHTING FOAM AFFF<br>LAWSUIT (JUNE 2025)</h3>
    <p>For decades, firefighters, including military and civilian units, used Aqueous Film-Forming Foam (AFFF) to suppress fires. AFFF was also used in fires and training exercises across multiple organizations. Unfortunately, many of the chemicals found in AFFF can build up in the body over time, negatively impacting overall human health. If you were exposed to these [...]</p>
    <a href="#" class="read-more">READ MORE &rarr;</a>
  </div>
  
  <div class="case-card">
    <h3>ROBLOX SEXUAL ABUSE<br>LAWSUIT & CHILD<br>EXPLOITATION CLAIMS</h3>
    <p>We Represent Roblox Sexual Abuse Victims and Victims of Child Exploitation or Grooming Why is Roblox Getting Sued? Lax safety measures and inadequate moderation allow online predators free access to engage in child sexual exploitation and grooming Legally Reviewed by [Lawyer Name] [Lawyer Name] is a national mass tort attorney who primarily focuses on representing [...]</p>
    <a href="#" class="read-more">READ MORE &rarr;</a>
  </div>
  
  <div class="case-card">
    <h3>OZEMPIC LAWSUIT LAWYER<br>&ndash; JANUARY 2026</h3>
    <p>Articles and advertisements for the prescription drug Ozempic are all over the web, television, print, and more. You may see remarkable weight loss stories featuring some celebrities who easily dropped a lot of weight by taking [...]</p>
  </div>
</div>
```

---

## Page: Nav.Png

### Main Navigation Bar
- **Category:** Navigation
- **Position:** top
- **Conversion Function:** navigation, direct-response
- **Tags:** desktop-nav, search-button, tap-to-call, dark-theme
- **Reusability:** high

```html
<div class="comp-main-navigation">
  <style>
    .comp-main-navigation {
      --bg-color: #0a0a0a; /* Dark background to match the image's overall tone */
      --text-color: #ffffff;
      --font-serif: 'Cinzel', 'Times New Roman', serif;
      --btn-size: 48px;
      
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 24px 48px;
      background-color: var(--bg-color);
      font-family: var(--font-serif);
      width: 100%;
      box-sizing: border-box;
      /* Adding a subtle dark gradient to mimic the overlay effect in the original */
      background-image: linear-gradient(to bottom, rgba(0,0,0,0.9), rgba(0,0,0,0.7));
    }

    .comp-main-navigation .nav-links {
      display: flex;
      list-style: none;
      margin: 0;
      padding: 0;
      gap: 45px;
      align-items: center;
    }

    .comp-main-navigation .nav-links a {
      color: var(--text-color);
      text-decoration: none;
      font-size: 15px;
      font-weight: 600;
      line-height: 1.3;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      display: block;
      text-align: left;
      transition: opacity 0.2s ease;
    }

    .comp-main-navigation .nav-links a:hover {
      opacity: 0.7;
    }

    .comp-main-navigation .nav-actions {
      display: flex;
      gap: 16px;
      align-items: center;
    }

    .comp-main-navigation .btn-icon {
      width: var(--btn-size);
      height: var(--btn-size);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
      text-decoration: none;
    }

    .comp-main-navigation .btn-search {
      background: transparent;
      border: 1px solid var(--text-color);
      color: var(--text-color);
    }

    .comp-main-navigation .btn-search:hover {
      background: rgba(255, 255, 255, 0.1);
    }

    .comp-main-navigation .btn-phone {
      background: var(--text-color);
      border: none;
      color: #000000;
    }

    .comp-main-navigation .btn-phone:hover {
      background: #e0e0e0;
    }

    .comp-main-navigation .btn-icon svg {
      width: 20px;
      height: 20px;
      stroke-width: 2.5;
    }

    @media (max-width: 1200px) {
      .comp-main-navigation .nav-links {
        gap: 30px;
      }
    }

    @media (max-width: 1024px) {
      .comp-main-navigation {
        padding: 16px 24px;
      }
      .comp-main-navigation .nav-links {
        gap: 20px;
      }
      .comp-main-navigation .nav-links a {
        font-size: 13px;
      }
    }

    @media (max-width: 768px) {
      .comp-main-navigation {
        flex-direction: column;
        gap: 20px;
        padding: 20px;
      }
      .comp-main-navigation .nav-links {
        flex-wrap: wrap;
        justify-content: center;
        gap: 16px;
      }
      .comp-main-navigation .nav-links a {
        text-align: center;
      }
      .comp-main-navigation .nav-links a br {
        display: none; /* Flatten on mobile for better fit */
      }
      .comp-main-navigation .nav-links a::after {
        content: ' '; /* Replace br with space on mobile */
      }
    }
  </style>
  
  <ul class="nav-links">
    <li><a href="#">DANGEROUS<br>DRUGS</a></li>
    <li><a href="#">CHEMICAL<br>EXPOSURE</a></li>
    <li><a href="#">DEFECTIVE<br>PRODUCTS</a></li>
    <li><a href="#">OTHER<br>LAWSUITS</a></li>
    <li><a href="#">PERSONAL<br>INJURY</a></li>
    <li><a href="#">ABOUT<br>US</a></li>
    <li><a href="#">CONTACT</a></li>
  </ul>
  
  <div class="nav-actions">
    <button class="btn-icon btn-search" aria-label="Search">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
    </button>
    <a href="tel:5551234567" class="btn-icon btn-phone" aria-label="Call Us">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
      </svg>
    </a>
  </div>
</div>
```

---

## Page: Other

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** direct-response, branding
- **Tags:** hero-image, call-to-action, serif-typography
- **Reusability:** medium

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --text-light: #ffffff;
      --accent-color: #b99476;
      --font-heading: 'Cinzel', serif;
      --font-body: 'Montserrat', sans-serif;
      position: relative;
      width: 100%;
      height: 80vh;
      min-height: 600px;
      display: flex;
      align-items: center;
      background-color: #000;
      overflow: hidden;
      font-family: var(--font-body);
    }
    .comp-hero-section .bg-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.6;
      z-index: 1;
    }
    .comp-hero-section .overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 100%);
      z-index: 2;
    }
    .comp-hero-section .content-container {
      position: relative;
      z-index: 3;
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 24px;
      width: 100%;
    }
    .comp-hero-section h1 {
      font-family: var(--font-heading);
      font-size: clamp(40px, 5vw, 64px);
      font-weight: 300;
      line-height: 1.2;
      color: var(--text-light);
      margin: 0 0 32px 0;
      letter-spacing: -1px;
    }
    .comp-hero-section h1 span {
      color: var(--accent-color);
      display: block;
    }
    .comp-hero-section .cta-button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--text-light);
      text-decoration: none;
      font-size: 16px;
      font-weight: 500;
      letter-spacing: 1px;
      text-transform: uppercase;
      border-bottom: 1px solid var(--text-light);
      padding-bottom: 4px;
      transition: opacity 0.3s ease;
    }
    .comp-hero-section .cta-button:hover {
      opacity: 0.8;
    }
    @media (max-width: 768px) {
      .comp-hero-section {
        height: 60vh;
        min-height: 400px;
      }
      .comp-hero-section .overlay {
        background: rgba(0,0,0,0.6);
      }
    }
  </style>
  <img class="bg-image" src="/images/hero-lawyers.jpg" alt="Team of Lawyers" />
  <div class="overlay"></div>
  <div class="content-container">
    <h1>
      <span>OUR FIGHT.</span>
      YOUR VICTORY.
    </h1>
    <a href="#" class="cta-button">
      CONTACT US 
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>
  </div>
</div>
```

### Stats & Trust Bar
- **Category:** Trust Badge Bar
- **Position:** below fold
- **Conversion Function:** trust-building, social-proof
- **Tags:** statistics, grid-layout, red-theme
- **Reusability:** high

```html
<div class="comp-stats-bar">
  <style>
    .comp-stats-bar {
      --bg-color: #c22c24;
      --text-color: #ffffff;
      --border-color: rgba(255,255,255,0.2);
      --font-heading: 'Cinzel', serif;
      --font-body: 'Montserrat', sans-serif;
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: var(--font-body);
      padding: 60px 24px;
    }
    .comp-stats-bar .container {
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 48px;
    }
    .comp-stats-bar .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 32px;
      text-align: center;
    }
    .comp-stats-bar .stat-item {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 16px;
      border-right: 1px solid var(--border-color);
      border-bottom: 1px solid var(--border-color);
    }
    .comp-stats-bar .stat-item:nth-child(4n) { border-right: none; }
    .comp-stats-bar .stat-item:nth-last-child(-n+4) { border-bottom: none; }
    
    .comp-stats-bar .stat-value {
      font-size: clamp(32px, 4vw, 45px);
      font-weight: 300;
      margin: 0;
    }
    .comp-stats-bar .stat-label {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin: 0;
      opacity: 0.9;
    }
    .comp-stats-bar .cta-container {
      text-align: center;
      padding-top: 24px;
    }
    .comp-stats-bar .cta-link {
      color: var(--text-color);
      text-decoration: none;
      font-size: 16px;
      font-weight: 500;
      letter-spacing: 1px;
      text-transform: uppercase;
    }
    .comp-stats-bar .cta-link:hover {
      text-decoration: underline;
    }
    .comp-stats-bar .mission-text {
      font-family: var(--font-heading);
      font-size: clamp(24px, 3vw, 32px);
      font-weight: 300;
      line-height: 1.4;
      text-align: center;
      max-width: 800px;
      margin: 0 auto;
      padding-top: 48px;
      border-top: 1px solid var(--border-color);
    }
    
    @media (min-width: 1024px) {
      .comp-stats-bar .container {
        flex-direction: row;
        align-items: center;
      }
      .comp-stats-bar .left-col {
        flex: 2;
        border-right: 1px solid var(--border-color);
        padding-right: 48px;
      }
      .comp-stats-bar .right-col {
        flex: 1;
        padding-left: 48px;
      }
      .comp-stats-bar .mission-text {
        padding-top: 0;
        border-top: none;
        text-align: left;
      }
    }
    @media (max-width: 767px) {
      .comp-stats-bar .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .comp-stats-bar .stat-item:nth-child(2n) { border-right: none; }
      .comp-stats-bar .stat-item:nth-child(4n) { border-right: none; }
      .comp-stats-bar .stat-item:nth-last-child(-n+4) { border-bottom: 1px solid var(--border-color); }
      .comp-stats-bar .stat-item:nth-last-child(-n+2) { border-bottom: none; }
    }
  </style>
  <div class="container">
    <div class="left-col">
      <div class="stats-grid">
        <div class="stat-item">
          <p class="stat-value">$6.7M</p>
          <p class="stat-label">WRONGFUL DEATH</p>
        </div>
        <div class="stat-item">
          <p class="stat-value">$5M</p>
          <p class="stat-label">CAR ACCIDENT</p>
        </div>
        <div class="stat-item">
          <p class="stat-value">$3.2M</p>
          <p class="stat-label">BRAIN INJURY</p>
        </div>
        <div class="stat-item">
          <p class="stat-value">$3.85M</p>
          <p class="stat-label">TRUCK ACCIDENT</p>
        </div>
        <div class="stat-item">
          <p class="stat-value">400+</p>
          <p class="stat-label">SETTLEMENTS THAT BEAT PRE-TRIAL OFFER</p>
        </div>
        <div class="stat-item">
          <p class="stat-value">$400+</p>
          <p class="stat-label">MILLION IN SETTLEMENTS</p>
        </div>
        <div class="stat-item">
          <p class="stat-value">40K</p>
          <p class="stat-label">THOUSANDS OF CLIENTS HELPED</p>
        </div>
        <div class="stat-item">
          <p class="stat-value">120+</p>
          <p class="stat-label">COMBINED YEARS EXPERIENCE</p>
        </div>
      </div>
      <div class="cta-container">
        <a href="#" class="cta-link">BOOK YOUR FREE CONSULTATION &rarr;</a>
      </div>
    </div>
    <div class="right-col">
      <p class="mission-text">skillfully, relentlessly, and compassionately devoted to its clients to achieve true justice.</p>
    </div>
  </div>
</div>
```

### Featured In Logos
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** credibility
- **Tags:** logos, as-seen-on, red-theme
- **Reusability:** high

```html
<div class="comp-featured-logos">
  <style>
    .comp-featured-logos {
      --bg-color: #b3251e; /* Slightly darker red for contrast */
      --text-color: #ffffff;
      background-color: var(--bg-color);
      padding: 24px;
      border-top: 1px solid rgba(255,255,255,0.1);
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }
    .comp-featured-logos .container {
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 32px;
    }
    .comp-featured-logos .label {
      font-family: 'Montserrat', sans-serif;
      color: var(--text-color);
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
    }
    .comp-featured-logos .logos {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 24px;
      opacity: 0.9;
    }
    .comp-featured-logos .logo-placeholder {
      font-family: 'Cinzel', serif;
      color: var(--text-color);
      font-size: 20px;
      font-weight: bold;
    }
    @media (max-width: 768px) {
      .comp-featured-logos .container {
        flex-direction: column;
        gap: 16px;
      }
    }
  </style>
  <div class="container">
    <span class="label">FEATURED IN</span>
    <div class="logos">
      <span class="logo-placeholder">Inc.</span>
      <span class="logo-placeholder">Forbes</span>
      <span class="logo-placeholder">Entrepreneur</span>
      <span class="logo-placeholder">People</span>
      <span class="logo-placeholder">HUFFPOST</span>
      <span class="logo-placeholder">WIRED</span>
      <span class="logo-placeholder">Bloomberg</span>
      <span class="logo-placeholder">The Washington Post</span>
    </div>
  </div>
</div>
```

### Main Content Area (About)
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** education, SEO
- **Tags:** two-column, text-image, list-links
- **Reusability:** high

```html
<div class="comp-about-content">
  <style>
    .comp-about-content {
      --text-dark: #000000;
      --text-muted: #404040;
      --accent-color: #c22c24;
      --font-heading: 'Cinzel', serif;
      --font-body: 'Montserrat', sans-serif;
      background-color: #ffffff;
      padding: 80px 24px;
      font-family: var(--font-body);
      color: var(--text-muted);
    }
    .comp-about-content .container {
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 64px;
    }
    .comp-about-content .text-col {
      flex: 1;
    }
    .comp-about-content .image-col {
      flex: 1;
    }
    .comp-about-content h2 {
      font-family: var(--font-heading);
      font-size: clamp(32px, 4vw, 45px);
      font-weight: 400;
      color: var(--text-dark);
      line-height: 1.2;
      margin: 0 0 32px 0;
    }
    .comp-about-content p {
      font-size: 16px;
      line-height: 1.6;
      margin: 0 0 24px 0;
    }
    .comp-about-content .highlight {
      color: var(--accent-color);
    }
    .comp-about-content .link-list {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin: 32px 0;
      list-style: none;
      padding: 0;
    }
    .comp-about-content .link-list li {
      display: flex;
      align-items: flex-start;
      gap: 8px;
    }
    .comp-about-content .link-list a {
      color: var(--accent-color);
      text-decoration: none;
      font-size: 16px;
    }
    .comp-about-content .link-list a:hover {
      text-decoration: underline;
    }
    .comp-about-content .link-list svg {
      margin-top: 4px;
      flex-shrink: 0;
    }
    .comp-about-content img {
      width: 100%;
      height: auto;
      object-fit: cover;
      border-radius: 4px;
    }
    @media (min-width: 1024px) {
      .comp-about-content .container {
        flex-direction: row;
      }
    }
    @media (max-width: 600px) {
      .comp-about-content .link-list {
        grid-template-columns: 1fr;
      }
    }
  </style>
  <div class="container">
    <div class="text-col">
      <h2>AWARD-WINNING PERSONAL INJURY & MASS TORT LAWYERS</h2>
      <p>If you suffered serious injuries because of someone else's negligence, carelessness, or recklessness, you're probably facing considerable medical bills and other associated expenses. Because of your pain and medical issues, you've probably lost time at work, which means you may be missing paychecks and falling behind on other bills. You need to find a skilled personal injury and mass tort lawyer now.</p>
      <p>If you're searching for "experienced personal injury lawyers near me," or you have questions about bringing a mass tort claim, you've come to the right place!</p>
      <p>Our <span class="highlight">Florida personal injury lawyers</span> and <span class="highlight">mass tort lawyers</span> serve clients throughout Florida. No matter where you live, you can rest assured knowing that you have a dedicated mass tort or personal injury attorney nearby. Simply find the nearest [Law Firm Name] office and reach out by phone or online for a free case evaluation.</p>
      
      <h2 style="font-size: 32px; margin-top: 48px;">THE [LAW FIRM NAME] DIFFERENCE</h2>
      <p>Our personal injury and mass tort attorneys are known as fighters who get the best results possible for every client. Our experienced legal team handles many different areas of personal injury law, including complicated nationwide mass tort cases.</p>
      <p>We will meet with you one-on-one to discuss your case for free, regardless of your type of accident or injury.</p>
      <p>An experienced and compassionate lawyer will work directly with you to properly handle your claim and meet all your needs.</p>
      <p>Our dedicated legal team will act quickly to identify all potential sources of compensation and aggressively pursue the maximum compensation you deserve.</p>
      <p>After suffering a personal injury, you can contact us when you need a:</p>
      
      <ul class="link-list">
        <li>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          <a href="#">Car accident lawyer</a>
        </li>
        <li>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          <a href="#">Motorcycle accident lawyer</a>
        </li>
        <li>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          <a href="#">Truck accident lawyer</a>
        </li>
      </ul>
      
      <p>Or maybe you have been harmed by a dangerous product, drug, or medical device. Our mass tort lawyers can help you file a legal claim such as:</p>
      
      <ul class="link-list">
        <li>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          <a href="#">Suboxone lawsuit</a>
        </li>
        <li>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          <a href="#">Toxic baby food autism lawsuit</a>
        </li>
        <li>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          <a href="#">Roblox lawsuit</a>
        </li>
      </ul>
      
      <p>Throughout your injury claim, you can feel comfortable knowing that you owe us nothing until we recover compensation for you.</p>
    </div>
    <div class="image-col">
      <img src="/images/lawyer-team-office.jpg" alt="Lawyers in office" />
    </div>
  </div>
</div>
```

### Awards Timeline
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** credibility
- **Tags:** timeline, awards, staggered-list
- **Reusability:** medium

```html
<div class="comp-awards-timeline">
  <style>
    .comp-awards-timeline {
      --text-dark: #000000;
      --text-muted: #666666;
      --accent-color: #c22c24;
      --line-color: #e0e0e0;
      --font-heading: 'Cinzel', serif;
      --font-body: 'Montserrat', sans-serif;
      background-color: #ffffff;
      padding: 60px 24px;
      font-family: var(--font-body);
    }
    .comp-awards-timeline .container {
      max-width: 800px;
      margin: 0 auto;
      position: relative;
    }
    .comp-awards-timeline .timeline-line {
      position: absolute;
      left: 50%;
      top: 0;
      bottom: 0;
      width: 1px;
      background-color: var(--line-color);
      transform: translateX(-50%);
    }
    .comp-awards-timeline .timeline-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 40px;
      position: relative;
      width: 100%;
    }
    .comp-awards-timeline .timeline-content {
      width: 45%;
    }
    .comp-awards-timeline .timeline-item.left .timeline-content {
      text-align: right;
      padding-right: 30px;
    }
    .comp-awards-timeline .timeline-item.right {
      justify-content: flex-end;
    }
    .comp-awards-timeline .timeline-item.right .timeline-content {
      text-align: left;
      padding-left: 30px;
    }
    .comp-awards-timeline .timeline-dot {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 8px;
      height: 8px;
      background-color: var(--accent-color);
      border-radius: 50%;
      z-index: 2;
    }
    .comp-awards-timeline h3 {
      font-family: var(--font-heading);
      font-size: 20px;
      font-weight: 400;
      color: var(--text-dark);
      margin: 0 0 8px 0;
      line-height: 1.3;
    }
    .comp-awards-timeline p {
      font-size: 14px;
      color: var(--text-muted);
      margin: 0;
    }
    .comp-awards-timeline .view-all {
      text-align: center;
      margin-top: 40px;
    }
    .comp-awards-timeline .view-all a {
      color: var(--accent-color);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    @media (max-width: 768px) {
      .comp-awards-timeline .timeline-line {
        left: 20px;
      }
      .comp-awards-timeline .timeline-item {
        justify-content: flex-end;
      }
      .comp-awards-timeline .timeline-content {
        width: calc(100% - 50px);
      }
      .comp-awards-timeline .timeline-item.left .timeline-content,
      .comp-awards-timeline .timeline-item.right .timeline-content {
        text-align: left;
        padding: 0;
      }
      .comp-awards-timeline .timeline-dot {
        left: 20px;
      }
    }
  </style>
  <div class="container">
    <div class="timeline-line"></div>
    
    <div class="timeline-item left">
      <div class="timeline-content">
        <h3>FLORIDA TRENDS LEGAL ELITE 2014, 2019, 2020, & 2022</h3>
        <p>Selected By Fellow Florida Bar Members</p>
      </div>
      <div class="timeline-dot"></div>
    </div>
    
    <div class="timeline-item right">
      <div class="timeline-content">
        <h3>BEST LAWYERS OF 2022</h3>
        <p>Best Lawyers</p>
      </div>
      <div class="timeline-dot"></div>
    </div>
    
    <div class="timeline-item left">
      <div class="timeline-content">
        <h3>TOP 100 LAWYERS</h3>
        <p>National Trial Lawyers</p>
      </div>
      <div class="timeline-dot"></div>
    </div>
    
    <div class="timeline-item right">
      <div class="timeline-content">
        <h3>FLORIDA SUPER LAWYER '13, '14, '15, '16, '17, '18 & '19</h3>
        <p>"Up and Comer" Florida Trend's Magazine</p>
      </div>
      <div class="timeline-dot"></div>
    </div>
    
    <div class="timeline-item left">
      <div class="timeline-content">
        <h3>CLIENTS CHOICE FOR PERSONAL INJURY</h3>
        <p>Avvo.com</p>
      </div>
      <div class="timeline-dot"></div>
    </div>
    
    <div class="timeline-item right">
      <div class="timeline-content">
        <h3>MULTI- MILLION DOLLAR ADVOCATES FORUM</h3>
        <p>Lifetime Member</p>
      </div>
      <div class="timeline-dot"></div>
    </div>
    
    <div class="view-all">
      <a href="#">VIEW OUR FULL HISTORY &rarr;</a>
    </div>
  </div>
</div>
```

### Case Studies Section
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** social-proof, direct-response
- **Tags:** grid-cards, results, light-theme
- **Reusability:** high

```html
<div class="comp-case-studies">
  <style>
    .comp-case-studies {
      --bg-color: #f4f4f5;
      --card-bg: #ffffff;
      --text-dark: #000000;
      --text-muted: #666666;
      --accent-color: #c22c24;
      --font-heading: 'Cinzel', serif;
      --font-body: 'Montserrat', sans-serif;
      background-color: var(--bg-color);
      padding: 80px 24px;
      font-family: var(--font-body);
    }
    .comp-case-studies .container {
      max-width: 1280px;
      margin: 0 auto;
    }
    .comp-case-studies .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 48px;
      flex-wrap: wrap;
      gap: 24px;
    }
    .comp-case-studies h2 {
      font-family: var(--font-heading);
      font-size: clamp(32px, 4vw, 45px);
      font-weight: 400;
      color: var(--text-dark);
      margin: 0;
    }
    .comp-case-studies .filter-select {
      padding: 12px 24px;
      border: 1px solid #ccc;
      background-color: transparent;
      font-family: var(--font-body);
      font-size: 14px;
      min-width: 200px;
      outline: none;
    }
    .comp-case-studies .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 24px;
    }
    .comp-case-studies .card {
      background-color: var(--card-bg);
      padding: 40px 32px;
      position: relative;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    }
    .comp-case-studies .card::after {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      border-top: 30px solid var(--accent-color);
      border-left: 30px solid transparent;
    }
    .comp-case-studies .card-category {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--text-dark);
      font-weight: 600;
      margin: 0 0 16px 0;
    }
    .comp-case-studies .card-amount {
      font-family: var(--font-heading);
      font-size: 36px;
      color: var(--accent-color);
      margin: 0 0 16px 0;
      font-weight: 400;
    }
    .comp-case-studies .card-desc {
      font-size: 14px;
      color: var(--text-muted);
      line-height: 1.6;
      margin: 0;
    }
    .comp-case-studies .disclaimer {
      text-align: center;
      font-size: 12px;
      color: var(--text-muted);
      margin-top: 48px;
      max-width: 800px;
      margin-left: auto;
      margin-right: auto;
    }
    .comp-case-studies .view-more {
      text-align: center;
      margin-top: 24px;
    }
    .comp-case-studies .view-more a {
      color: var(--accent-color);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    @media (max-width: 768px) {
      .comp-case-studies .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
  <div class="container">
    <div class="header">
      <h2>RESULTS WE GET – CASE STUDIES</h2>
      <select class="filter-select">
        <option>SELECT TITLE</option>
      </select>
    </div>
    
    <div class="grid">
      <div class="card">
        <p class="card-category">BURN INJURIES</p>
        <p class="card-amount">$5,000,000</p>
        <p class="card-desc">Car Accident Resulting in Burn Injuries</p>
      </div>
      <div class="card">
        <p class="card-category">TRAUMATIC BRAIN INJURY</p>
        <p class="card-amount">$2,250,000</p>
        <p class="card-desc">Physical assault due to negligent security at an apartment complex resulting in a traumatic brain injury</p>
      </div>
      <div class="card">
        <p class="card-category">CAR ACCIDENT</p>
        <p class="card-amount">$1,875,000</p>
        <p class="card-desc">Car accident with disputed liability. Client underwent a one-level cervical fusion and suffered a mild traumatic brain injury.</p>
      </div>
      <div class="card">
        <p class="card-category">TRUCK ACCIDENT</p>
        <p class="card-amount">$1,750,000.00</p>
        <p class="card-desc">Shoulder Surgery With Mild TBI</p>
      </div>
      <div class="card">
        <p class="card-category">MOTORCYCLE ACCIDENT</p>
        <p class="card-amount">$1,150,000</p>
        <p class="card-desc">Motorcycle accident caused by at-fault driver making an illegal left turn. Our client sustained a fractured elbow and multiple fractures to his left hand resulting in two surgeries and road rash.</p>
      </div>
      <div class="card">
        <p class="card-category">MOTORCYCLE ACCIDENT</p>
        <p class="card-amount">$1,000,000.00</p>
        <p class="card-desc">Motorcycle Accident Caused a TBI</p>
      </div>
    </div>
    
    <p class="disclaimer">DISCLAIMER: These case results do not constitute a guarantee, warranty, or prediction regarding the outcome of your legal matter.</p>
    <div class="view-more">
      <a href="#">VIEW MORE CASE STUDIES &rarr;</a>
    </div>
  </div>
</div>
```

### Cases We Take
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** dark-theme, grid-cards, practice-areas
- **Reusability:** high

```html
<div class="comp-cases-we-take">
  <style>
    .comp-cases-we-take {
      --bg-color: #152738;
      --card-bg: #203141;
      --text-light: #ffffff;
      --text-muted: #a1a5aa;
      --accent-color: #b99476;
      --font-heading: 'Cinzel', serif;
      --font-body: 'Montserrat', sans-serif;
      background-color: var(--bg-color);
      padding: 80px 24px;
      font-family: var(--font-body);
    }
    .comp-cases-we-take .container {
      max-width: 1280px;
      margin: 0 auto;
    }
    .comp-cases-we-take h2 {
      font-family: var(--font-heading);
      font-size: clamp(32px, 4vw, 45px);
      font-weight: 400;
      color: var(--text-light);
      text-align: center;
      margin: 0 0 64px 0;
    }
    .comp-cases-we-take .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
      gap: 24px;
    }
    .comp-cases-we-take .card {
      background-color: var(--card-bg);
      padding: 48px 32px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-cases-we-take .card h3 {
      font-family: var(--font-heading);
      font-size: 24px;
      font-weight: 400;
      color: var(--accent-color);
      margin: 0 0 24px 0;
      line-height: 1.3;
    }
    .comp-cases-we-take .card p {
      font-size: 14px;
      color: var(--text-muted);
      line-height: 1.6;
      margin: 0 0 32px 0;
      flex-grow: 1;
    }
    .comp-cases-we-take .read-more {
      color: var(--text-light);
      text-decoration: none;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .comp-cases-we-take .read-more:hover {
      color: var(--accent-color);
    }
    .comp-cases-we-take .view-all {
      text-align: center;
      margin-top: 64px;
    }
    .comp-cases-we-take .view-all a {
      color: var(--text-light);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .comp-cases-we-take .view-all a:hover {
      color: var(--accent-color);
    }
    @media (max-width: 768px) {
      .comp-cases-we-take .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
  <div class="container">
    <h2>CASES WE TAKE</h2>
    <div class="grid">
      <div class="card">
        <h3>FIREFIGHTING FOAM AFFF LAWSUIT (JUNE 2025)</h3>
        <p>For decades, firefighters, including military and civilian units, used Aqueous Film-Forming Foam (AFFF) to suppress fires. AFFF was also used in fires and training exercises across multiple organizations. Unfortunately, many of the chemicals found in AFFF can build up in the body over time, negatively impacting overall human health. If you were exposed to these [...]</p>
        <a href="#" class="read-more">READ MORE &rarr;</a>
      </div>
      <div class="card">
        <h3>ROBLOX SEXUAL ABUSE LAWSUIT & CHILD EXPLOITATION CLAIMS</h3>
        <p>We Represent Roblox Sexual Abuse Victims and Victims of Child Exploitation or Grooming Why is Roblox Getting Sued? Lax safety measures and inadequate moderation allow online predators free access to engage in child sexual exploitation and grooming Legally Reviewed by [Attorney Name] [Law Firm Name] is a national mass tort attorney who primarily focuses on representing [...]</p>
        <a href="#" class="read-more">READ MORE &rarr;</a>
      </div>
      <div class="card">
        <h3>OZEMPIC LAWSUIT LAWYER – JANUARY 2026</h3>
        <p>Articles and advertisements for the prescription drug Ozempic are all over the web, television, print, and more. You may see remarkable weight loss stories featuring some celebrities who easily dropped a lot of weight by taking Ozempic. However, many horror stories illustrate serious Ozempic side effects and the medical issues that can accompany this product. [...]</p>
        <a href="#" class="read-more">READ MORE &rarr;</a>
      </div>
      <div class="card">
        <h3>BABY FOOD AUTISM LAWSUIT – DECEMBER 2025 UPDATE</h3>
        <p>We Represent Children With Autism Spectrum Disorder Who Were Exposed to Heavy Metals in Baby Foods Legally Reviewed & Fact-Checked This page was written and fact checked by [Attorney Name] [Attorney Name] has been a licensed attorney for twenty years and has collected over $250 Million in compensation for injured clients. Further, [Attorney Name] is actively involved [...]</p>
        <a href="#" class="read-more">READ MORE &rarr;</a>
      </div>
      <div class="card">
        <h3>SUBOXONE TOOTH DECAY LAWSUIT</h3>
        <p>Legally Reviewed This article has been reviewed, fact-checked, and updated by [Attorney Name] and [Attorney Name]. [Attorney Name] and [Attorney Name] have a combined 45 years of experience practicing law and have represented over 10,000 clients who sustained injuries as a result of negligence. [Attorney Name] and [Attorney Name] focus much of their practice on mass tort litigation handling [...]</p>
        <a href="#" class="read-more">READ MORE &rarr;</a>
      </div>
      <div class="card">
        <h3>HAIR RELAXER CANCER LAWSUIT</h3>
        <p>Every day, many women turn to hair relaxers to get the straight hair they dream of. They often use chemical straightening products to break the bonds between the twisted protein levels at the hair's core and reform them while the hair remains straight. African American women, who may be more likely to have naturally curly [...]</p>
        <a href="#" class="read-more">READ MORE &rarr;</a>
      </div>
    </div>
    <div class="view-all">
      <a href="#">VIEW ALL PRACTICE AREAS &rarr;</a>
    </div>
  </div>
</div>
```

### Video/Story Section
- **Category:** Trust-First Homepage
- **Position:** mid page
- **Conversion Function:** trust-building, personal-connection
- **Tags:** video-placeholder, two-column, beige-theme
- **Reusability:** medium

```html
<div class="comp-story-video">
  <style>
    .comp-story-video {
      --bg-color: #b99476;
      --text-dark: #000000;
      --text-light: #ffffff;
      --font-heading: 'Cinzel', serif;
      --font-body: 'Montserrat', sans-serif;
      background-color: var(--bg-color);
      font-family: var(--font-body);
    }
    .comp-story-video .container {
      display: flex;
      flex-direction: column;
    }
    .comp-story-video .video-col {
      background-color: #1a1a1a;
      min-height: 400px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    .comp-story-video .play-btn {
      width: 80px;
      height: 80px;
      border: 2px solid var(--text-light);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.3s ease;
    }
    .comp-story-video .play-btn:hover {
      transform: scale(1.1);
    }
    .comp-story-video .play-btn svg {
      width: 30px;
      height: 30px;
      fill: var(--text-light);
      margin-left: 5px;
    }
    .comp-story-video .text-col {
      padding: 60px 24px;
      color: var(--text-dark);
    }
    .comp-story-video .text-content {
      max-width: 600px;
      margin: 0 auto;
    }
    .comp-story-video h2 {
      font-family: var(--font-heading);
      font-size: clamp(32px, 4vw, 45px);
      font-weight: 400;
      margin: 0 0 16px 0;
      line-height: 1.2;
    }
    .comp-story-video h3 {
      font-size: 18px;
      font-weight: 600;
      margin: 0 0 24px 0;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .comp-story-video p {
      font-size: 15px;
      line-height: 1.6;
      margin: 0 0 24px 0;
    }
    .comp-story-video .read-story {
      color: var(--text-dark);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    @media (min-width: 1024px) {
      .comp-story-video .container {
        flex-direction: row;
      }
      .comp-story-video .video-col {
        flex: 1;
        min-height: 600px;
      }
      .comp-story-video .text-col {
        flex: 1;
        display: flex;
        align-items: center;
        padding: 80px;
      }
      .comp-story-video .text-content {
        margin: 0;
      }
    }
  </style>
  <div class="container">
    <div class="video-col">
      <div class="play-btn">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
      </div>
    </div>
    <div class="text-col">
      <div class="text-content">
        <h2>HI, I'M,<br>[ATTORNEY NAME]</h2>
        <h3>I HAVE A VERY PERSONAL REASON FOR WANTING TO HELP YOU.</h3>
        <p>I've been in your shoes. When I was 14, my father got in a serious car accident—and the lawyer he hired off a magazine advertisement was incompetent.</p>
        <p>Since then, I've been devoted to giving you the service I wish my family had back then. For me, it's personal. I've helped create the very law firm I wish my father had hired. And I devote my life to giving you the service I wish he had.</p>
        <a href="#" class="read-story">READ MY STORY &rarr;</a>
      </div>
    </div>
  </div>
</div>
```

### Testimonials Slider
- **Category:** Review Carousel
- **Position:** below fold
- **Conversion Function:** social-proof
- **Tags:** testimonials, red-theme, slider
- **Reusability:** high

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-color: #c22c24;
      --text-light: #ffffff;
      --font-heading: 'Cinzel', serif;
      --font-body: 'Montserrat', sans-serif;
      background-color: var(--bg-color);
      padding: 80px 24px;
      color: var(--text-light);
      font-family: var(--font-body);
      text-align: center;
      position: relative;
    }
    .comp-testimonials .container {
      max-width: 800px;
      margin: 0 auto;
    }
    .comp-testimonials .subtitle {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin: 0 0 8px 0;
    }
    .comp-testimonials h2 {
      font-family: var(--font-heading);
      font-size: clamp(32px, 4vw, 45px);
      font-weight: 400;
      margin: 0 0 24px 0;
    }
    .comp-testimonials .stars {
      color: #ffaa23;
      font-size: 24px;
      margin-bottom: 32px;
      letter-spacing: 4px;
    }
    .comp-testimonials .quote {
      font-size: 16px;
      line-height: 1.6;
      margin: 0 0 32px 0;
      font-weight: 300;
    }
    .comp-testimonials .author {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      font-weight: 600;
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .comp-testimonials .author-logo {
      width: 24px;
      height: 24px;
      background-color: #fff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #000;
      font-weight: bold;
      font-size: 14px;
    }
    .comp-testimonials .nav-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      color: var(--text-light);
      font-size: 32px;
      cursor: pointer;
      opacity: 0.7;
      transition: opacity 0.3s;
    }
    .comp-testimonials .nav-arrow:hover {
      opacity: 1;
    }
    .comp-testimonials .nav-prev { left: 24px; }
    .comp-testimonials .nav-next { right: 24px; }
    
    @media (max-width: 768px) {
      .comp-testimonials .nav-arrow {
        display: none; /* Hide arrows on mobile, assume swipe */
      }
    }
  </style>
  <button class="nav-arrow nav-prev">&larr;</button>
  <button class="nav-arrow nav-next">&rarr;</button>
  <div class="container">
    <p class="subtitle">CLIENT SUCCESS STORIES</p>
    <h2>TESTIMONIALS</h2>
    <div class="stars">★★★★★</div>
    <p class="quote"><strong>Took away all the hassle with the insurance company.</strong> [Law Firm Name] took care of all the hassles and paperwork I was being sent by the Insurance Companies. This allowed me to treat with the doctors and focus on getting better. They handled all the doctor's bill and even got them reduced to put more money in my pocket.</p>
    <div class="author">
      <div class="author-logo">G</div>
      - BRYAN
    </div>
  </div>
</div>
```

### Reasons Accordion
- **Category:** FAQ Accordion
- **Position:** below fold
- **Conversion Function:** education, trust-building
- **Tags:** accordion, list, white-theme
- **Reusability:** high

```html
<div class="comp-reasons-accordion">
  <style>
    .comp-reasons-accordion {
      --bg-color: #ffffff;
      --text-dark: #000000;
      --text-muted: #666666;
      --border-color: #e0e0e0;
      --font-heading: 'Cinzel', serif;
      --font-body: 'Montserrat', sans-serif;
      background-color: var(--bg-color);
      padding: 80px 24px;
      font-family: var(--font-body);
    }
    .comp-reasons-accordion .container {
      max-width: 1000px;
      margin: 0 auto;
    }
    .comp-reasons-accordion .subtitle {
      text-align: center;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: var(--text-muted);
      margin: 0 0 16px 0;
    }
    .comp-reasons-accordion h2 {
      font-family: var(--font-heading);
      font-size: clamp(28px, 4vw, 36px);
      font-weight: 400;
      color: var(--text-dark);
      text-align: center;
      margin: 0 0 64px 0;
      line-height: 1.3;
    }
    .comp-reasons-accordion .accordion-list {
      display: flex;
      flex-direction: column;
    }
    .comp-reasons-accordion .accordion-item {
      border-bottom: 1px solid var(--border-color);
      padding: 24px 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
    }
    .comp-reasons-accordion .accordion-item:first-child {
      border-top: 1px solid var(--border-color);
    }
    .comp-reasons-accordion .item-content {
      display: flex;
      align-items: center;
      gap: 24px;
    }
    .comp-reasons-accordion .item-number

---

## Page: Privacy

```html
<div class="comp-privacy-hero">
  <style>
    .comp-privacy-hero {
      --bg-color: #c22c24;
      --text-color: #ffffff;
      --accent-color: #b99476;
      --font-heading: 'Cinzel', Georgia, serif;
      --font-body: 'Montserrat', system-ui, -apple-system, sans-serif;
      
      background-color: var(--bg-color);
      color: var(--text-color);
      padding: 60px 5%;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      font-family: var(--font-body);
    }
    .comp-privacy-hero-left {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }
    .comp-privacy-hero-title {
      font-family: var(--font-heading);
      font-size: 45px;
      font-weight: 400;
      margin: 0;
      letter-spacing: 1px;
      text-transform: uppercase;
    }
    .comp-privacy-hero-breadcrumbs {
      font-size: 14px;
      color: rgba(255, 255, 255, 0.8);
    }
    .comp-privacy-hero-breadcrumbs a {
      color: rgba(255, 255, 255, 0.8);
      text-decoration: none;
      transition: color 0.2s;
    }
    .comp-privacy-hero-breadcrumbs a:hover {
      color: var(--text-color);
      text-decoration: underline;
    }
    .comp-privacy-hero-btn {
      background-color: transparent;
      color: var(--text-color);
      border: 1px solid var(--text-color);
      padding: 16px 32px;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      transition: background-color 0.3s, color 0.3s;
      white-space: nowrap;
    }
    .comp-privacy-hero-btn:hover {
      background-color: var(--text-color);
      color: var(--bg-color);
    }
    
    @media (max-width: 768px) {
      .comp-privacy-hero {
        flex-direction: column;
        align-items: flex-start;
        gap: 30px;
        padding: 40px 5%;
      }
      .comp-privacy-hero-title {
        font-size: 36px;
      }
    }
  </style>
  
  <div class="comp-privacy-hero-left">
    <h1 class="comp-privacy-hero-title">PRIVACY POLICY</h1>
    <div class="comp-privacy-hero-breadcrumbs">
      <a href="#">Home</a> &gt; Privacy Policy
    </div>
  </div>
  
  <a href="#" class="comp-privacy-hero-btn">BOOK A FREE CONSULTATION &rarr;</a>
</div>
```

```html
<div class="comp-privacy-content-layout">
  <style>
    .comp-privacy-content-layout {
      --text-main: #404040;
      --text-heading: #000000;
      --link-color: #b99476;
      --sidebar-bg: #081421;
      --sidebar-text: #ffffff;
      --btn-red: #c22c24;
      --font-heading: 'Cinzel', Georgia, serif;
      --font-body: 'Montserrat', system-ui, -apple-system, sans-serif;
      
      display: grid;
      grid-template-columns: 1fr 380px;
      gap: 60px;
      padding: 60px 5%;
      max-width: 1400px;
      margin: 0 auto;
      font-family: var(--font-body);
      color: var(--text-main);
      line-height: 1.7;
    }
    
    /* Main Content Styles */
    .comp-privacy-main {
      font-size: 15px;
    }
    .comp-privacy-main h2, .comp-privacy-main h3 {
      font-family: var(--font-heading);
      color: var(--text-heading);
      font-weight: 400;
      margin-top: 45px;
      margin-bottom: 20px;
      line-height: 1.3;
    }
    .comp-privacy-main h2 {
      font-size: 30px;
      text-transform: uppercase;
    }
    .comp-privacy-main h3 {
      font-size: 22px;
      text-transform: uppercase;
    }
    .comp-privacy-main p {
      margin-bottom: 20px;
    }
    .comp-privacy-main a {
      color: var(--link-color);
      text-decoration: none;
      transition: opacity 0.2s;
    }
    .comp-privacy-main a:hover {
      opacity: 0.8;
      text-decoration: underline;
    }
    .comp-privacy-main ul, .comp-privacy-main ol {
      margin-bottom: 25px;
      padding-left: 20px;
    }
    .comp-privacy-main li {
      margin-bottom: 12px;
    }
    .comp-privacy-date {
      font-weight: 600;
      margin-bottom: 30px;
      color: var(--text-heading);
      font-size: 14px;
    }
    
    /* Table of Contents */
    .comp-privacy-toc {
      margin: 50px 0;
    }
    .comp-privacy-toc h2 {
      margin-top: 0;
      margin-bottom: 25px;
    }
    .comp-privacy-toc ol {
      list-style-type: decimal;
      padding-left: 20px;
    }
    .comp-privacy-toc li {
      color: var(--link-color);
      margin-bottom: 10px;
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .comp-privacy-toc li span {
      color: var(--text-main);
    }
    
    .comp-privacy-short-note {
      font-style: italic;
      margin-bottom: 20px;
      color: #666666;
    }

    /* Sidebar Styles */
    .comp-privacy-sidebar {
      position: sticky;
      top: 40px;
      display: flex;
      flex-direction: column;
      gap: 30px;
      height: fit-content;
    }
    .comp-privacy-sidebar-btn-container {
      background-color: var(--btn-red);
      padding: 40px 30px;
      text-align: center;
    }
    .comp-privacy-sidebar-btn {
      display: block;
      background-color: #ffffff;
      color: var(--btn-red);
      padding: 16px 20px;
      text-decoration: none;
      font-weight: 600;
      font-size: 14px;
      text-transform: uppercase;
      transition: background-color 0.3s;
      letter-spacing: 0.5px;
    }
    .comp-privacy-sidebar-btn:hover {
      background-color: #f4f4f5;
    }
    
    .comp-privacy-faq-box {
      background-color: var(--sidebar-bg);
      color: var(--sidebar-text);
      padding: 40px 30px;
    }
    .comp-privacy-faq-title {
      font-family: var(--font-heading);
      font-size: 24px;
      text-align: center;
      margin-top: 0;
      margin-bottom: 30px;
      font-weight: 400;
      letter-spacing: 1px;
    }
    .comp-privacy-faq-item {
      border-top: 1px solid rgba(255,255,255,0.15);
      padding: 20px 0;
    }
    .comp-privacy-faq-item:last-child {
      border-bottom: 1px solid rgba(255,255,255,0.15);
    }
    .comp-privacy-faq-question {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      line-height: 1.5;
      padding-right: 10px;
    }
    .comp-privacy-faq-icon {
      font-size: 10px;
      margin-left: 15px;
      margin-top: 4px;
      transition: transform 0.3s ease;
    }
    .comp-privacy-faq-answer {
      font-size: 13px;
      color: #a1a5aa;
      margin-top: 15px;
      line-height: 1.6;
      display: none;
    }
    .comp-privacy-faq-item.active .comp-privacy-faq-answer {
      display: block;
    }
    .comp-privacy-faq-item.active .comp-privacy-faq-icon {
      transform: rotate(180deg);
    }
    .comp-privacy-faq-readmore {
      display: inline-block;
      margin-top: 15px;
      color: #ffffff;
      text-decoration: none;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .comp-privacy-faq-readmore:hover {
      text-decoration: underline;
    }

    @media (max-width: 1024px) {
      .comp-privacy-content-layout {
        grid-template-columns: 1fr;
      }
      .comp-privacy-sidebar {
        position: static;
        margin-top: 40px;
      }
    }
  </style>

  <div class="comp-privacy-main">
    <div class="comp-privacy-date">Last updated April 22, 2026</div>
    
    <p>Thank you for visiting [Company Name] ("Company," "we," "us," or "our"). We are committed

---

## Page: Services

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** navigation, direct-response
- **Tags:** hero-image, breadcrumbs, cta-button
- **Reusability:** high

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --bg-overlay: rgba(0, 0, 0, 0.6);
      --text-light: #ffffff;
      --primary-red: #c22c24;
      --font-serif: Georgia, "Times New Roman", Times, serif;
      --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      
      position: relative;
      width: 100%;
      height: 400px;
      display: flex;
      align-items: flex-end;
      background-image: url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2000');
      background-size: cover;
      background-position: center 20%;
      font-family: var(--font-sans);
    }

    .comp-hero-section::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 100%);
      z-index: 1;
    }

    .comp-hero-section .container {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 20px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }

    .comp-hero-section .content-left {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .comp-hero-section h1 {
      font-family: var(--font-serif);
      font-size: 48px;
      font-weight: 400;
      color: var(--text-light);
      margin: 0;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    .comp-hero-section .breadcrumbs {
      font-size: 14px;
      color: rgba(255, 255, 255, 0.7);
      display: flex;
      gap: 8px;
      align-items: center;
    }

    .comp-hero-section .breadcrumbs a {
      color: rgba(255, 255, 255, 0.7);
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .comp-hero-section .breadcrumbs a:hover {
      color: var(--text-light);
    }

    .comp-hero-section .cta-button {
      background-color: var(--primary-red);
      color: var(--text-light);
      padding: 15px 30px;
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 1px;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      transition: background-color 0.3s ease;
    }

    .comp-hero-section .cta-button:hover {
      background-color: #a0241d;
    }

    .comp-hero-section .cta-button svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    @media (max-width: 768px) {
      .comp-hero-section {
        height: 300px;
      }
      .comp-hero-section .container {
        flex-direction: column;
        align-items: flex-start;
        gap: 20px;
      }
      .comp-hero-section h1 {
        font-size: 36px;
      }
    }
  </style>

  <div class="container">
    <div class="content-left">
      <h1>Legal Services</h1>
      <div class="breadcrumbs">
        <a href="#">Home</a>
        <span>&gt;</span>
        <span>Legal Services</span>
      </div>
    </div>
    <a href="#" class="cta-button">
      BOOK A FREE CONSULTATION
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </a>
  </div>
</div>
```

### Cases We Take Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** image-cards, grid-layout, service-links
- **Reusability:** high

```html
<div class="comp-cases-grid">
  <style>
    .comp-cases-grid {
      --text-dark: #081421;
      --text-light: #ffffff;
      --font-serif: Georgia, "Times New Roman", Times, serif;
      --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      
      padding: 80px 20px;
      background-color: #ffffff;
      font-family: var(--font-sans);
    }

    .comp-cases-grid .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-cases-grid h2 {
      font-family: var(--font-serif);
      font-size: 36px;
      font-weight: 400;
      color: var(--text-dark);
      margin: 0 0 40px 0;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .comp-cases-grid .grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
    }

    .comp-cases-grid .card {
      position: relative;
      display: block;
      overflow: hidden;
      aspect-ratio: 16 / 9;
      text-decoration: none;
      background-color: #f4f4f5;
    }

    .comp-cases-grid .card img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }

    .comp-cases-grid .card:hover img {
      transform: scale(1.05);
    }

    .comp-cases-grid .card-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 60%);
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      padding: 30px;
    }

    .comp-cases-grid .card-title {
      font-family: var(--font-serif);
      font-size: 24px;
      font-weight: 400;
      color: var(--text-light);
      margin: 0;
      text-transform: uppercase;
      letter-spacing: 1px;
      max-width: 80%;
      line-height: 1.3;
    }

    .comp-cases-grid .card-icon {
      color: var(--text-light);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .comp-cases-grid .card-icon svg {
      width: 24px;
      height: 24px;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
      fill: none;
      transition: transform 0.3s ease;
    }

    .comp-cases-grid .card:hover .card-icon svg {
      transform: translateX(5px);
    }

    @media (max-width: 768px) {
      .comp-cases-grid {
        padding: 50px 20px;
      }
      .comp-cases-grid .grid {
        grid-template-columns: 1fr;
      }
      .comp-cases-grid .card-title {
        font-size: 20px;
      }
    }
  </style>

  <div class="container">
    <h2>Cases We Take</h2>
    <div class="grid">
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1562184552-997c461abbe6?auto=format&fit=crop&q=80&w=800" alt="Car Accident">
        <div class="card-overlay">
          <h3 class="card-title">Car Accident<br>Lawyer</h3>
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
        </div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800" alt="Motorcycle Accident">
        <div class="card-overlay">
          <h3 class="card-title">Motorcycle<br>Accident Lawyer</h3>
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
        </div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=800" alt="Pedestrian Accident">
        <div class="card-overlay">
          <h3 class="card-title">Pedestrian<br>Accident Lawyer</h3>
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
        </div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800" alt="Bicycle Accident">
        <div class="card-overlay">
          <h3 class="card-title">Bicycle Accident<br>Lawyer</h3>
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
        </div>
      </a>
    </div>
  </div>
</div>
```

### I Was In An Accident Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** image-cards, 3-col-grid, solid-cta-card
- **Reusability:** high

```html
<div class="comp-accident-grid">
  <style>
    .comp-accident-grid {
      --text-dark: #081421;
      --text-light: #ffffff;
      --primary-red: #c22c24;
      --bg-light: #f4f4f5;
      --font-serif: Georgia, "Times New Roman", Times, serif;
      --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      
      padding: 80px 20px;
      background-color: var(--bg-light);
      font-family: var(--font-sans);
    }

    .comp-accident-grid .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-accident-grid h2 {
      font-family: var(--font-serif);
      font-size: 36px;
      font-weight: 400;
      color: var(--text-dark);
      margin: 0 0 40px 0;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .comp-accident-grid .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }

    .comp-accident-grid .card {
      position: relative;
      display: block;
      overflow: hidden;
      aspect-ratio: 4 / 3;
      text-decoration: none;
      background-color: #e0e0e0;
    }

    .comp-accident-grid .card img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }

    .comp-accident-grid .card:hover img {
      transform: scale(1.05);
    }

    .comp-accident-grid .card-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 70%);
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      padding: 25px;
    }

    .comp-accident-grid .card-title {
      font-family: var(--font-serif);
      font-size: 20px;
      font-weight: 400;
      color: var(--text-light);
      margin: 0;
      text-transform: uppercase;
      letter-spacing: 1px;
      max-width: 85%;
      line-height: 1.3;
    }

    .comp-accident-grid .card-icon {
      color: var(--text-light);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .comp-accident-grid .card-icon svg {
      width: 20px;
      height: 20px;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
      fill: none;
      transition: transform 0.3s ease;
    }

    .comp-accident-grid .card:hover .card-icon svg {
      transform: translateX(5px);
    }

    .comp-accident-grid .card-cta {
      background-color: var(--primary-red);
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      padding: 25px;
      text-decoration: none;
      transition: background-color 0.3s ease;
    }

    .comp-accident-grid .card-cta:hover {
      background-color: #a0241d;
    }

    .comp-accident-grid .card-cta .card-title {
      font-size: 24px;
    }

    @media (max-width: 992px) {
      .comp-accident-grid .grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .comp-accident-grid {
        padding: 50px 20px;
      }
      .comp-accident-grid .grid {
        grid-template-columns: 1fr;
      }
    }
  </style>

  <div class="container">
    <h2>I Was In An Accident</h2>
    <div class="grid">
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=600" alt="Florida Personal Injury Protection">
        <div class="card-overlay">
          <h3 class="card-title">Florida Personal<br>Injury Protection<br>Lawyer</h3>
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
        </div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600" alt="Spinal Cord Injury">
        <div class="card-overlay">
          <h3 class="card-title">Spinal Cord Injury<br>Lawyer</h3>
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
        </div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=600" alt="Back and Neck Injury">
        <div class="card-overlay">
          <h3 class="card-title">Back and Neck<br>Injury Lawyer</h3>
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
        </div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600" alt="Birth Injury">
        <div class="card-overlay">
          <h3 class="card-title">Birth Injury Lawyer</h3>
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
        </div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=600" alt="Traumatic Brain Injury">
        <div class="card-overlay">
          <h3 class="card-title">Traumatic Brain<br>Injury Lawyer</h3>
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
        </div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1583324113626-70df0f4deaab?auto=format&fit=crop&q=80&w=600" alt="Burn Injury">
        <div class="card-overlay">
          <h3 class="card-title">Burn Injury Lawyer</h3>
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
        </div>
      </a>
      <a href="#" class="card">
        <img src="https://images.unsplash.com/photo-1584820927498-cafe4c148a0e?auto=format&fit=crop&q=80&w=600" alt="Slip and Fall">
        <div class="card-overlay">
          <h3 class="card-title">Slip and Fall Injury<br>Lawyer</h3>
          <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
        </div>
      </a>
      <a href="#" class="card card-cta">
        <h3 class="card-title">Book a Free<br>Consultation</h3>
        <div class="card-icon"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
      </a>
    </div>
  </div>
</div>
```

### Stats & Trust Section
- **Category:** Trust-Building
- **Position:** mid page
- **Conversion Function:** social-proof, credibility
- **Tags:** statistics, grid, red-background
- **Reusability:** medium

```html
<div class="comp-stats-trust">
  <style>
    .comp-stats-trust {
      --bg-color: #c22c24;
      --text-light: #ffffff;
      --font-serif: Georgia, "Times New Roman", Times, serif;
      --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      
      background-color: var(--bg-color);
      background-image: url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2000');
      background-size: cover;
      background-position: center;
      background-blend-mode: multiply;
      padding: 100px 20px;
      color: var(--text-light);
      font-family: var(--font-sans);
    }

    .comp-stats-trust .container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      gap: 60px;
      align-items: center;
    }

    .comp-stats-trust .stats-grid {
      flex: 1;
      display: grid;
      grid-template-columns: 1fr 1fr;
    }

    .comp-stats-trust .stat-item {
      padding: 40px 20px;
      text-align: center;
      border-bottom: 1px dotted rgba(255, 255, 255, 0.4);
    }

    .comp-stats-trust .stat-item:nth-child(odd) {
      border-right: 1px dotted rgba(255, 255, 255, 0.4);
    }

    .comp-stats-trust .stat-item:nth-last-child(-n+2) {
      border-bottom: none;
    }

    .comp-stats-trust .stat-number {
      font-family: var(--font-serif);
      font-size: 48px;
      font-weight: 400;
      margin: 0 0 10px 0;
      letter-spacing: 1px;
    }

    .comp-stats-trust .stat-label {
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin: 0;
      color: rgba(255, 255, 255, 0.9);
    }

    .comp-stats-trust .trust-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      text-align: right;
    }

    .comp-stats-trust .trust-text {
      font-size: 32px;
      font-weight: 300;
      line-height: 1.4;
      margin: 0 0 40px 0;
      max-width: 500px;
    }

    .comp-stats-trust .cta-link {
      font-family: var(--font-serif);
      font-size: 20px;
      color: var(--text-light);
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      text-transform: uppercase;
      letter-spacing: 1px;
      transition: opacity 0.3s ease;
    }

    .comp-stats-trust .cta-link:hover {
      opacity: 0.8;
    }

    .comp-stats-trust .cta-link svg {
      width: 20px;
      height: 20px;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
      fill: none;
    }

    @media (max-width: 992px) {
      .comp-stats-trust .container {
        flex-direction: column;
        gap: 50px;
      }
      .comp-stats-trust .trust-content {
        align-items: center;
        text-align: center;
      }
      .comp-stats-trust .stat-item {
        padding: 30px 15px;
      }
      .comp-stats-trust .stat-number {
        font-size: 36px;
      }
    }
  </style>

  <div class="container">
    <div class="stats-grid">
      <div class="stat-item">
        <div class="stat-number">$6.7M</div>
        <div class="stat-label">Wrongful Death</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">$5M</div>
        <div class="stat-label">Car Accident</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">$3.2M</div>
        <div class="stat-label">Brain Injury</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">$3.85M</div>
        <div class="stat-label">Truck Accident</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">400+</div>
        <div class="stat-label">Settlements That<br>Beat Pre-Trial Offer</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">$400+</div>
        <div class="stat-label">Million In<br>Settlements</div>
      </div>
    </div>
    <div class="trust-content">
      <p class="trust-text">skillfully, relentlessly, and compassionately devoted to its clients to achieve true justice.</p>
      <a href="#" class="cta-link">
        BOOK YOUR FREE CONSULTATION
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
  </div>
</div>
```

### Featured In Bar
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** credibility, social-proof
- **Tags:** logos, as-seen-in
- **Reusability:** high

```html
<div class="comp-featured-logos">
  <style>
    .comp-featured-logos {
      --bg-color: #b3241d; /* Slightly darker red than the section above */
      --text-light: #ffffff;
      --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      
      background-color: var(--bg-color);
      padding: 30px 20px;
      font-family: var(--font-sans);
    }

    .comp-featured-logos .container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 40px;
      flex-wrap: wrap;
    }

    .comp-featured-logos .label {
      color: var(--text-light);
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .comp-featured-logos .logos {
      display: flex;
      align-items: center;
      gap: 40px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .comp-featured-logos .logo-item {
      height: 30px;
      opacity: 0.9;
      filter: brightness(0) invert(1); /* Makes black logos white */
    }

    @media (max-width: 768px) {
      .comp-featured-logos .container {
        flex-direction: column;
        gap: 20px;
      }
      .comp-featured-logos .logos {
        gap: 20px;
      }
      .comp-featured-logos .logo-item {
        height: 24px;
      }
    }
  </style>

  <div class="container">
    <div class="label">FEATURED IN</div>
    <div class="logos">
      <!-- Using generic text SVGs as placeholders for logos to maintain self-containment -->
      <svg class="logo-item" viewBox="0 0 100 30" width="100" height="30"><text x="0" y="22" font-family="Arial" font-size="24" font-weight="bold" fill="#000">Inc.</text></svg>
      <svg class="logo-item" viewBox="0 0 120 30" width="120" height="30"><text x="0" y="22" font-family="Georgia" font-size="24" font-weight="bold" fill="#000">Forbes</text></svg>
      <svg class="logo-item" viewBox="0 0 180 30" width="180" height="30"><text x="0" y="22" font-family="Arial" font-size="22" font-weight="bold" fill="#000">Entrepreneur</text></svg>
      <svg class="logo-item" viewBox="0 0 100 30" width="100" height="30"><text x="0" y="22" font-family="Georgia" font-size="24" font-style="italic" fill="#000">People</text></svg>
      <svg class="logo-item" viewBox="0 0 160 30" width="160" height="30"><text x="0" y="22" font-family="Arial" font-size="24" font-weight="900" fill="#000">HUFFPOST</text></svg>
    </div>
  </div>
</div>
```

### Practice Areas List
- **Category:** Service Area Hub
- **Position:** mid page
- **Conversion Function:** navigation, seo
- **Tags:** multi-column-list, text-links
- **Reusability:** medium

```html
<div class="comp-practice-areas">
  <style>
    .comp-practice-areas {
      --text-dark: #081421;
      --text-gray: #666666;
      --accent-gold: #b99476;
      --font-serif: Georgia, "Times New Roman", Times, serif;
      --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      
      padding: 80px 20px;
      background-color: #ffffff;
      font-family: var(--font-sans);
    }

    .comp-practice-areas .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .comp-practice-areas h2 {
      font-family: var(--font-serif);
      font-size: 36px;
      font-weight: 400;
      color: var(--text-dark);
      text-align: center;
      margin: 0 0 50px 0;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .comp-practice-areas .list-container {
      column-count: 3;
      column-gap: 40px;
    }

    .comp-practice-areas .list-item {
      break-inside: avoid;
      margin-bottom: 12px;
      display: flex;
      align-items: flex-start;
      font-size: 15px;
      color: var(--text-gray);
      line-height: 1.4;
    }

    .comp-practice-areas .list-item::before {
      content: '•';
      color: var(--accent-gold);
      font-size: 20px;
      line-height: 1;
      margin-right: 10px;
      margin-top: -2px;
    }

    .comp-practice-areas .list-item a {
      color: inherit;
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .comp-practice-areas .list-item a:hover {
      color: var(--accent-gold);
    }

    @media (max-width: 992px) {
      .comp-practice-areas .list-container {
        column-count: 2;
      }
    }

    @media (max-width: 600px) {
      .comp-practice-areas .list-container {
        column-count: 1;
      }
      .comp-practice-areas h2 {
        font-size: 28px;
      }
    }
  </style>

  <div class="container">
    <h2>Select From Our Other Practice Areas</h2>
    <div class="list-container">
      <div class="list-item"><a href="#">Daily Harvest Lawsuit</a></div>
      <div class="list-item"><a href="#">Defective Medications and Bad Drugs</a></div>
      <div class="list-item"><a href="#">Distracted Drivers</a></div>
      <div class="list-item"><a href="#">DUI Victim Attorney</a></div>
      <div class="list-item"><a href="#">Elmiron Lawsuit</a></div>
      <div class="list-item"><a href="#">Firefighting Foam (AFFF) Lawsuit</a></div>
      <div class="list-item"><a href="#">Hair Relaxer Lawsuit</a></div>
      <div class="list-item"><a href="#">Hip Orthopedic Device Recall</a></div>
      <div class="list-item"><a href="#">HMOs Managed Care Abuse</a></div>
      <div class="list-item"><a href="#">Hotel and Motel Human Trafficking</a></div>
      <div class="list-item"><a href="#">Human Trafficking</a></div>
      <div class="list-item"><a href="#">Hurricane Damage</a></div>
      <div class="list-item"><a href="#">Insurance Bad Faith</a></div>
      <div class="list-item"><a href="#">Lyft Accidents</a></div>
      <div class="list-item"><a href="#">Lyft Sexual Assault</a></div>
      <div class="list-item"><a href="#">Maritime Law</a></div>
      
      <div class="list-item"><a href="#">Medical Malpractice</a></div>
      <div class="list-item"><a href="#">Mesothelioma Lawsuit</a></div>
      <div class="list-item"><a href="#">Mounjaro Lawsuit</a></div>
      <div class="list-item"><a href="#">Nursing Home Abuse</a></div>
      <div class="list-item"><a href="#">Oil Rig Injuries</a></div>
      <div class="list-item"><a href="#">Omegle Sexual Abuse Claims</a></div>
      <div class="list-item"><a href="#">Opioid Lawsuit</a></div>
      <div class="list-item"><a href="#">Ozempic Lawsuit</a></div>
      <div class="list-item"><a href="#">Paraquat Lawsuit</a></div>
      <div class="list-item"><a href="#">Premises Liability</a></div>
      <div class="list-item"><a href="#">Property Damage</a></div>
      <div class="list-item"><a href="#">Protecting Workers vs Employers</a></div>
      <div class="list-item"><a href="#">Qui Tam Litigation</a></div>
      <div class="list-item"><a href="#">Rosemead High School Abuse</a></div>
      <div class="list-item"><a href="#">Roundup Lawsuit</a></div>
      <div class="list-item"><a href="#">Sexual Abuse</a></div>
      <div class="list-item"><a href="#">Stone Fabrication Worker Silicosis</a></div>

      <div class="list-item"><a href="#">Southern Baptist Sex Abuse</a></div>
      <div class="list-item"><a href="#">Skylight Falls</a></div>
      <div class="list-item"><a href="#">Suboxone Tooth Decay</a></div>
      <div class="list-item"><a href="#">Tepezza Lawsuit</a></div>
      <div class="list-item"><a href="#">Termite Damage Claims</a></div>
      <div class="list-item"><a href="#">Train Accidents</a></div>
      <div class="list-item"><a href="#">Tylenol Autism & ADHD</a></div>
      <div class="list-item"><a href="#">Uber Accident</a></div>
      <div class="list-item"><a href="#">Uber Sexual Assaults</a></div>
      <div class="list-item"><a href="#">Uloric Medication Lawsuit</a></div>
      <div class="list-item"><a href="#">Veterans Disability Claims</a></div>
      <div class="list-item"><a href="#">Workers' Compensation</a></div>
      <div class="list-item"><a href="#">Wrongful Death</a></div>
      <div class="list-item"><a href="#">Youth Social Media Harm</a></div>
      <div class="list-item"><a href="#">Zantac Lawsuit</a></div>
    </div>
  </div>
</div>
```

### Testimonials Section
- **Category:** Review Carousel
- **Position:** below fold
- **Conversion Function:** social-proof, trust-building
- **Tags:** dark-theme, stars, quote
- **Reusability:** high

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-dark: #081421;
      --text-light: #ffffff;
      --accent-gold: #b99476;
      --font-serif: Georgia, "Times New Roman", Times, serif;
      --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      
      background-color: var(--bg-dark);
      padding: 100px 20px;
      color: var(--text-light);
      font-family: var(--font-sans);
      position: relative;
      overflow: hidden;
    }

    .comp-testimonials::before {
      content: '”';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-family: var(--font-serif);
      font-size: 400px;
      color: rgba(255, 255, 255, 0.03);
      line-height: 1;
      z-index: 1;
    }

    .comp-testimonials .container {
      position: relative;
      z-index: 2;
      max-width: 800px;
      margin: 0 auto;
      text-align: center;
    }

    .comp-testimonials .subtitle {
      color: var(--accent-gold);
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
      margin: 0 0 10px 0;
    }

    .comp-testimonials h2 {
      font-family: var(--font-serif);
      font-size: 36px;
      font-weight: 400;
      margin: 0 0 30px 0;
      letter-spacing: 2px;
    }

    .comp-testimonials .stars {
      color: var(--accent-gold);
      margin-bottom: 30px;
      display: flex;
      justify-content: center;
      gap: 5px;
    }

    .comp-testimonials .stars svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    .comp-testimonials .quote {
      font-size: 16px;
      font-weight: 300;
      line-height: 1.6;
      margin: 0 0 40px 0;
      color: rgba(255, 255, 255, 0.9);
    }

    .comp-testimonials .quote strong {
      font-weight: 600;
      color: var(--text-light);
    }

    .comp-testimonials .author-container {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
    }

    .comp-testimonials .author-icon {
      color: var(--text-light);
    }

    .comp-testimonials .author-icon svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }

    .comp-testimonials .author-name {
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    .comp-testimonials .nav-arrows {
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      transform: translateY(-50%);
      display: flex;
      justify-content: space-between;
      padding: 0 40px;
      pointer-events: none;
    }

    .comp-testimonials .arrow {
      pointer-events: auto;
      background: none;
      border: none;
      color: var(--text-light);
      cursor: pointer;
      padding: 10px;
      transition: opacity 0.3s ease;
    }

    .comp-testimonials .arrow:hover {
      opacity: 0.7;
    }

    .comp-testimonials .arrow svg {
      width: 30px;
      height: 30px;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
      fill: none;
    }

    @media (max-width: 768px) {
      .comp-testimonials .nav-arrows {
        position: static;
        transform: none;
        justify-content: center;
        gap: 40px;
        margin-top: 40px;
        padding: 0;
      }
      .comp-testimonials h2 {
        font-size: 28px;
      }
    }
  </style>

  <div class="container">
    <div class="subtitle">CLIENT SUCCESS STORIES</div>
    <h2>TESTIMONIALS</h2>
    
    <div class="stars">
      <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
    </div>

    <p class="quote">
      <strong>Glad I chose [Law Firm Name] Accident Injury Lawyers, PA.</strong> Hiring [Attorney Name] is the best decision you could make if you are injured in an accident. He resolved my case quickly (it only took about 4 1/2 months) and it was a pleasure to deal with the staff. The communication was great as I always knew what to expect with each stage of the process.
    </p>

    <div class="author-container">
      <div class="author-icon">
        <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>
      </div>
      <div class="author-name">— ANNE</div>
    </div>
  </div>

  <div class="nav-arrows">
    <button class="arrow" aria-label="Previous">
      <svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
    </button>
    <button class="arrow" aria-label="Next">
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </button>
  </div>
</div>
```

### CTA Section
- **Category:** Emergency Callout
- **Position:** below fold
- **Conversion Function:** lead-gen, direct-response
- **Tags:** red-background, button, phone-number, illustration
- **Reusability:** high

```html
<div class="comp-cta-section">
  <style>
    .comp-cta-section {
      --bg-color: #c22c24;
      --text-light: #ffffff;
      --text-dark: #000000;
      --font-serif: Georgia, "Times New Roman", Times, serif;
      --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      
      background-color: var(--bg-color);
      padding: 60px 20px;
      color: var(--text-light);
      font-family: var(--font-sans);
      position: relative;
      overflow: hidden;
    }

    .comp-cta-section .container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      z-index: 2;
    }

    .comp-cta-section .content {
      max-width: 600px;
    }

    .comp-cta-section h2 {
      font-family: var(--font-serif);
      font-size: 36px;
      font-weight: 400;
      margin: 0 0 30px 0;
      letter-spacing: 1px;
      line-height: 1.2;
    }

    .comp-cta-section .actions {
      display: flex;
      flex-direction: column;
      gap: 15px;
      align-items: flex-start;
    }

    .comp-cta-section .btn {
      background-color: var(--text-light);
      color: var(--text-dark);
      padding: 15px 30px;
      text-decoration: none;
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 1px;
      text-transform: uppercase;
      transition: background-color 0.3s ease;
    }

    .comp-cta-section .btn:hover {
      background-color: #f0f0f0;
    }

    .comp-cta-section .phone-link {
      color: var(--text-light);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    .comp-cta-section .phone-link:hover {
      text-decoration: underline;
    }

    .comp-cta-section .illustration {
      position: absolute;
      right: 10%;
      bottom: -20px;
      height: 120%;
      opacity: 0.9;
      pointer-events: none;
    }

    .comp-cta-section .illustration svg {
      height: 100%;
      width: auto;
      fill: #081421; /* Dark blue silhouette */
    }

    @media (max-width: 992px) {
      .comp-cta-section .illustration {
        right: -10%;
        opacity: 0.3;
      }
    }

    @media (max-width: 768px) {
      .comp-cta-section {
        padding: 50px 20px;
      }
      .comp-cta-section h2 {
        font-size: 28px;
      }
      .comp-cta-section .illustration {
        display: none;
      }
    }
  </style>

  <div class="container">
    <div class="content">
      <h2>BOOK YOUR FREE CONSULTATION OR CALL TODAY!</h2>
      <div class="actions">
        <a href="#" class="btn">BOOK YOUR FREE CONSULTATION</a>
        <a href="tel:8335527274" class="phone-link">OR CALL US ON 833-552-7274</a>
      </div>
    </div>
  </div>
  
  <div class="illustration">
    <!-- Simplified Lady Justice Silhouette SVG -->
    <svg viewBox="0 0 200 400" preserveAspectRatio="xMidYMax meet">
      <path d="M100,50 C110,50 115,60 115,70 C115,80 105,90 95,90 C85,

---

## Page: Tablet-Dark.Png

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --bg-overlay: rgba(0, 0, 0, 0.5);
      --text-light: #ffffff;
      --font-serif: 'Cinzel', Georgia, serif;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      position: relative;
      background-image: url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1600');
      background-size: cover;
      background-position: center;
      min-height: 700px;
      display: flex;
      flex-direction: column;
      color: var(--text-light);
      font-family: var(--font-sans);
    }
    .comp-hero-section::before {
      content: '';
      position: absolute;
      inset: 0;
      background: var(--bg-overlay);
    }
    .comp-hero-header {
      position: relative;
      z-index: 10;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 30px 40px;
    }
    .comp-hero-logo {
      font-family: var(--font-serif);
      font-size: 28px;
      font-weight: 400;
      letter-spacing: 1px;
      line-height: 1.1;
    }
    .comp-hero-logo span {
      display: block;
      font-size: 10px;
      font-family: var(--font-sans);
      font-weight: 300;
      letter-spacing: 2px;
      text-transform: uppercase;
    }
    .comp-hero-nav {
      display: flex;
      gap: 15px;
    }
    .comp-hero-icon {
      width: 45px;
      height: 45px;
      border: 1px solid rgba(255,255,255,0.4);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background-color 0.3s;
    }
    .comp-hero-icon:hover {
      background-color: rgba(255,255,255,0.1);
    }
    .comp-hero-icon svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .comp-hero-content {
      position: relative;
      z-index: 10;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 40px;
      max-width: 800px;
    }
    .comp-hero-title {
      font-family: var(--font-serif);
      font-size: 64px;
      font-weight: 300;
      line-height: 1.1;
      margin: 0 0 40px 0;
      letter-spacing: -1px;
    }
    .comp-hero-link {
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      text-decoration: none;
      color: var(--text-light);
    }
    .comp-hero-link svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
    @media (max-width: 768px) {
      .comp-hero-title { font-size: 48px; }
      .comp-hero-header { padding: 20px; }
      .comp-hero-content { padding: 20px; }
    }
  </style>
  
  <header class="comp-hero-header">
    <div class="comp-hero-logo">
      [COMPANY NAME]
      <span>Accident Injury Lawyers, PA</span>
    </div>
    <div class="comp-hero-nav">
      <div class="comp-hero-icon">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      </div>
      <div class="comp-hero-icon">
        <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
      </div>
      <div class="comp-hero-icon">
        <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
      </div>
    </div>
  </header>

  <div class="comp-hero-content">
    <h1 class="comp-hero-title">OUR FIGHT.<br>YOUR VICTORY.</h1>
    <a href="#" class="comp-hero-link">
      CONTACT US 
      <svg viewBox="0 0 24 24"><path d="M5 13h11.17l-4.88 4.88c-.39.39-.39 1.03 0 1.42.39.39 1.02.39 1.41 0l6.59-6.59c.39-.39.39-1.02 0-1.41l-6.58-6.6c-.39-.39-1.02-.39-1.41 0-.39.39-.39 1.02 0 1.41L16.17 11H5c-.55 0-1 .45-1 1s.45 1 1 1z"/></svg>
    </a>
  </div>
</div>
```

```html
<div class="comp-stats-grid">
  <style>
    .comp-stats-grid {
      --bg-color: #c22c24;
      --text-color: #ffffff;
      --font-serif: 'Cinzel', Georgia, serif;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      background-color: var(--bg-color);
      color: var(--text-color);
      padding: 80px 40px;
      font-family: var(--font-sans);
      text-align: center;
    }
    .comp-stats-container {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 60px 20px;
      margin-bottom: 60px;
      max-width: 1200px;
      margin-left: auto;
      margin-right: auto;
    }
    .comp-stats-item {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-stats-item:not(:nth-child(4n))::after {
      content: '';
      position: absolute;
      right: -10px;
      top: 10%;
      height: 80%;
      border-right: 1px dotted rgba(255,255,255,0.4);
    }
    .comp-stats-value {
      font-family: var(--font-serif);
      font-size: 48px;
      font-weight: 300;
      margin-bottom: 15px;
      line-height: 1;
    }
    .comp-stats-label {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
      line-height: 1.5;
      max-width: 150px;
    }
    .comp-stats-cta {
      font-size: 18px;
      font-family: var(--font-serif);
      letter-spacing: 2px;
      display: inline-flex;
      align-items: center;
      gap: 15px;
      cursor: pointer;
      text-decoration: none;
      color: var(--text-color);
      text-transform: uppercase;
    }
    .comp-stats-cta svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
    @media (max-width: 900px) {
      .comp-stats-container { grid-template-columns: repeat(2, 1fr); gap: 40px 20px; }
      .comp-stats-item:not(:nth-child(4n))::after { display: none; }
      .comp-stats-item:not(:nth-child(2n))::after {
        content: '';
        position: absolute;
        right: -10px;
        top: 10%;
        height: 80%;
        border-right: 1px dotted rgba(255,255,255,0.4);
        display: block;
      }
    }
    @media (max-width: 480px) {
      .comp-stats-container { grid-template-columns: 1fr; }
      .comp-stats-item:not(:nth-child(2n))::after { display: none; }
    }
  </style>
  
  <div class="comp-stats-container">
    <div class="comp-stats-item">
      <div class="comp-stats-value">$6.7M</div>
      <div class="comp-stats-label">WRONGFUL DEATH</div>
    </div>
    <div class="comp-stats-item">
      <div class="comp-stats-value">$5M</div>
      <div class="comp-stats-label">CAR ACCIDENT</div>
    </div>
    <div class="comp-stats-item">
      <div class="comp-stats-value">$3.2M</div>
      <div class="comp-stats-label">BRAIN INJURY</div>
    </div>
    <div class="comp-stats-item">
      <div class="comp-stats-value">$3.85M</div>
      <div class="comp-stats-label">TRUCK ACCIDENT</div>
    </div>
    <div class="comp-stats-item">
      <div class="comp-stats-value">400+</div>
      <div class="comp-stats-label">SETTLEMENTS THAT BEAT PRE-TRIAL OFFER</div>
    </div>
    <div class="comp-stats-item">
      <div class="comp-stats-value">$400+</div>
      <div class="comp-stats-label">MILLION IN SETTLEMENTS</div>
    </div>
    <div class="comp-stats-item">
      <div class="comp-stats-value">40K</div>
      <div class="comp-stats-label">THOUSANDS OF CLIENTS HELPED</div>
    </div>
    <div class="comp-stats-item">
      <div class="comp-stats-value">120+</div>
      <div class="comp-stats-label">COMBINED YEARS EXPERIENCE</div>
    </div>
  </div>

  <a href="#" class="comp-stats-cta">
    BOOK YOUR FREE CONSULTATION 
    <svg viewBox="0 0 24 24"><path d="M5 13h11.17l-4.88 4.88c-.39.39-.39 1.03 0 1.42.39.39 1.02.39 1.41 0l6.59-6.59c.39-.39.39-1.02 0-1.41l-6.58-6.6c-.39-.39-1.02-.39-1.41 0-.39.39-.39 1.02 0 1.41L16.17 11H5c-.55 0-1 .45-1 1s.45 1 1 1z"/></svg>
  </a>
</div>
```

```html
<div class="comp-mission-quote">
  <style>
    .comp-mission-quote {
      --bg-red: #c22c24;
      --bg-blue: #152738;
      --text-color: #ffffff;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      display: flex;
      flex-direction: column;
      font-family: var(--font-sans);
    }
    .comp-mission-main {
      background: linear-gradient(to right, var(--bg-red) 70%, var(--bg-blue) 70%);
      padding: 100px 40px;
      color: var(--text-color);
      position: relative;
    }
    .comp-mission-text {
      font-size: 32px;
      font-weight: 300;
      line-height: 1.5;
      max-width: 900px;
      margin: 0 auto;
      text-align: center;
    }
    .comp-mission-featured {
      background-color: var(--bg-red);
      padding: 40px;
      color: var(--text-color);
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
      border-top: 1px solid rgba(255,255,255,0.1);
      background-image: repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.03) 10px, rgba(0,0,0,0.03) 20px);
    }
    .comp-mission-featured-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 40px;
    }
    @media (max-width: 768px) {
      .comp-mission-main { background: var(--bg-red); padding: 60px 20px; }
      .comp-mission-text { font-size: 24px; }
      .comp-mission-featured-inner { flex-direction: column; align-items: flex-start; }
    }
  </style>
  
  <div class="comp-mission-main">
    <div class="comp-mission-text">
      skillfully, relentlessly, and compassionately devoted to its clients to achieve true justice.
    </div>
  </div>
  
  <div class="comp-mission-featured">
    <div class="comp-mission-featured-inner">
      <span>FEATURED IN</span>
      <!-- Logos would go here -->
    </div>
  </div>
</div>
```

```html
<div class="comp-main-content">
  <style>
    .comp-main-content {
      --bg-color: #ffffff;
      --text-dark: #000000;
      --text-gray: #404040;
      --accent-red: #c22c24;
      --font-serif: 'Cinzel', Georgia, serif;
      --font-sans: 'Montserrat', system-ui, sans-serif;
      background-color

---

## Page: Tablet-Light.Png

### Hero Section
- **Category:** Hero, Header
- **Position:** above fold
- **Conversion Function:** brand-awareness, navigation
- **Tags:** hero-image, transparent-header, call-to-action
- **Reusability:** high

```html
<div class="comp-hero-section">
  <style>
    .comp-hero-section {
      --bg-dark: #081421;
      --text-light: #ffffff;
      --font-serif: 'Cinzel', serif;
      --font-sans: 'Montserrat', sans-serif;
      position: relative;
      width: 100%;
      height: 600px;
      background-color: var(--bg-dark);
      background-image: url('https://placehold.co/1200x800/081421/333333?text=Lawyers+in+Office');
      background-size: cover;
      background-position: center;
      color: var(--text-light);
      font-family: var(--font-sans);
    }
    .comp-hero-section::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0, 0, 0, 0.4);
    }
    .comp-hero-section .header {
      position: relative;
      z-index: 10;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 40px;
    }
    .comp-hero-section .logo {
      display: flex;
      flex-direction: column;
    }
    .comp-hero-section .logo-main {
      font-family: var(--font-serif);
      font-size: 24px;
      font-weight: 600;
      letter-spacing: 1px;
    }
    .comp-hero-section .logo-sub {
      font-size: 10px;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }
    .comp-hero-section .nav-icons {
      display: flex;
      gap: 15px;
    }
    .comp-hero-section .icon-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      color: white;
      cursor: pointer;
    }
    .comp-hero-section .icon-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }
    .comp-hero-section .hero-content {
      position: relative;
      z-index: 10;
      display: flex;
      flex-direction: column;
      justify-content: center;
      height: calc(100% - 100px);
      padding: 0 40px;
      max-width: 800px;
    }
    .comp-hero-section .hero-title {
      font-family: var(--font-serif);
      font-size: 64px;
      font-weight: 300;
      line-height: 1.1;
      margin: 0 0 20px 0;
    }
    .comp-hero-section .hero-link {
      color: var(--text-light);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 2px;
      display: flex;
      align-items: center;
      gap: 10px;
      text-transform: uppercase;
    }
    @media (max-width: 768px) {
      .comp-hero-section .header { padding: 15px 20px; }
      .comp-hero-section .hero-content { padding: 0 20px; }
      .comp-hero-section .hero-title { font-size: 42px; }
    }
  </style>
  
  <header class="header">
    <div class="logo">
      <span class="logo-main">[LAW FIRM NAME]</span>
      <span class="logo-sub">Accident Injury Lawyers, PA</span>
    </div>
    <div class="nav-icons">
      <button class="icon-btn" aria-label="Search">
        <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      </button>
      <button class="icon-btn" aria-label="Call">
        <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
      </button>
      <button class="icon-btn" aria-label="Menu">
        <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
      </button>
    </div>
  </header>

  <div class="hero-content">
    <h1 class="hero-title">OUR FIGHT.<br>YOUR VICTORY.</h1>
    <a href="#" class="hero-link">CONTACT US &rarr;</a>
  </div>
</div>
```

### Stats Grid Section
- **Category:** Trust Badge Bar, Service Grid
- **Position:** mid page
- **Conversion Function:** social-proof, credibility
- **Tags:** statistics, grid-layout, red-theme
- **Reusability:** medium

```html
<div class="comp-stats-section">
  <style>
    .comp-stats-section {
      --bg-red: #c22c24;
      --text-light: #ffffff;
      --font-serif: 'Cinzel', serif;
      --font-sans: 'Montserrat', sans-serif;
      background-color: var(--bg-red);
      color: var(--text-light);
      padding: 60px 20px;
      font-family: var(--font-sans);
      text-align: center;
    }
    .comp-stats-section .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 40px 20px;
      max-width: 1000px;
      margin: 0 auto 40px auto;
    }
    .comp-stats-section .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .comp-stats-section .stat-number {
      font-family: var(--font-serif);
      font-size: 48px;
      font-weight: 300;
      margin-bottom: 10px;
      line-height: 1;
    }
    .comp-stats-section .stat-label {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
      line-height: 1.4;
    }
    .comp-stats-section .cta-link {
      display: inline-block;
      color: var(--text-light);
      text-decoration: none;
      font-size: 16px;
      font-weight: 400;
      letter-spacing: 1px;
      text-transform: uppercase;
      border-bottom: 1px solid transparent;
      transition: border-color 0.3s;
    }
    .comp-stats-section .cta-link:hover {
      border-color: var(--text-light);
    }
    @media (max-width: 768px) {
      .comp-stats-section .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .comp-stats-section .stat-number { font-size: 36px; }
    }
  </style>
  
  <div class="stats-grid">
    <div class="stat-item">
      <div class="stat-number">$6.7M</div>
      <div class="stat-label">WRONGFUL<br>DEATH</div>
    </div>
    <div class="stat-item">
      <div class="stat-number">$5M</div>
      <div class="stat-label">CAR ACCIDENT</div>
    </div>
    <div class="stat-item">
      <div class="stat-number">$3.2M</div>
      <div class="stat-label">BRAIN INJURY</div>
    </div>
    <div class="stat-item">
      <div class="stat-number">$3.85M</div>
      <div class="stat-label">TRUCK<br>ACCIDENT</div>
    </div>
    <div class="stat-item">
      <div class="stat-number">400+</div>
      <div class="stat-label">SETTLEMENTS<br>THAT BEAT PRE-<br>TRIAL OFFER</div>
    </div>
    <div class="stat-item">
      <div class="stat-number">$400+</div>
      <div class="stat-label">MILLION IN<br>SETTLEMENTS</div>
    </div>
    <div class="stat-item">
      <div class="stat-number">40K</div>
      <div class="stat-label">THOUSANDS OF<br>CLIENTS HELPED</div>
    </div>
    <div class="stat-item">
      <div class="stat-number">120+</div>
      <div class="stat-label">COMBINED<br>YEARS<br>EXPERIENCE</div>
    </div>
  </div>
  
  <a href="#" class="cta-link">BOOK YOUR FREE CONSULTATION &rarr;</a>
</div>
```

### Mission Statement Section
- **Category:** Text Block
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** mission-statement, dark-theme, typography
- **Reusability:** high

```html
<div class="comp-mission-section">
  <style>
    .comp-mission-section {
      --bg-dark: #081421;
      --text-light: #ffffff;
      --font-sans: 'Montserrat', sans-serif;
      background-color: var(--bg-dark);
      color: var(--text-light);
      padding: 80px 40px;
      text-align: center;
      font-family: var(--font-sans);
    }
    .comp-mission-section .mission-text {
      max-width: 900px;
      margin: 0 auto;
      font-size: 32px;
      font-weight: 300;
      line-height: 1.4;
    }
    @media (max-width: 768px) {
      .comp-mission-section { padding: 60px 20px; }
      .comp-mission-section .mission-text { font-size: 24px; }
    }
  </style>
  
  <div class="mission-text">
    skillfully, relentlessly, and compassionately devoted to its clients to achieve true justice.
  </div>
</div>
```

### Featured In Section
- **Category:** Trust Badge Bar
- **Position:** mid page
- **Conversion Function:** credibility, social-proof
- **Tags:** logos, red-theme, textured-background
- **Reusability:** medium

```html
<div class="comp-featured-section">
  <style>
    .comp-featured-section {
      --bg-red: #c22c24;
      --text-light: #ffffff;
      --font-sans: 'Montserrat', sans-serif;
      background-color: var(--bg-red);
      /* Simulating the subtle diagonal texture */
      background-image: repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.03) 10px, rgba(0,0,0,0.03) 20px);
      color: var(--text-light);
      padding: 40px 20px;
      font-family: var(--font-sans);
      min-height: 150px;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      padding-left: 10%;
    }
    .comp-featured-section .featured-title {
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
    }
    /* Placeholder for logos that would typically follow */
  </style>
  
  <div class="featured-title">FEATURED IN</div>
</div>
```

### Main Content & Awards Section
- **Category:** Service Area Hub, Split Layout
- **Position:** mid page
- **Conversion Function:** education, credibility
- **Tags:** text-heavy, awards-list, two-column
- **Reusability:** low

```html
<div class="comp-content-awards">
  <style>
    .comp-content-awards {
      --bg-light: #ffffff;
      --text-dark: #000000;
      --text-gray: #404040;
      --accent-red: #c22c24;
      --font-serif: 'Cinzel', serif;
      --font-sans: 'Montserrat', sans-serif;
      background-color: var(--bg-light);
      color: var(--text-dark);
      padding: 80px 40px;
      font-family: var(--font-sans);
      display: flex;
      gap: 60px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-content-awards .content-col {
      flex: 2;
    }
    .comp-content-awards .awards-col {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .comp-content-awards h2 {
      font-family: var(--font-serif);
      font-size: 36px;
      font-weight: 400;
      line-height: 1.2;
      margin-top: 0;
      margin-bottom: 20px;
    }
    .comp-content-awards p {
      color: var(--text-gray);
      font-size: 14px;
      line-height: 1.6;
      margin-bottom: 20px;
    }
    .comp-content-awards .list-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
      margin-top: 20px;
    }
    .comp-content-awards .list-item {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      font-size: 14px;
      color: var(--text-gray);
    }
    .comp-content-awards .list-item svg {
      width: 16px;
      height: 16px;
      fill: var(--text-gray);
      margin-top: 3px;
      flex-shrink: 0;
    }
    
    .comp-content-awards .award-item {
      position: relative;
      padding-left: 30px;
      margin-bottom: 40px;
    }
    .comp-content-awards .award-item::before {
      content: '';
      position: absolute;
      left: 0;
      top: 8px;
      width: 8px;
      height: 8px;
      background-color: var(--accent-red);
      border-radius: 50%;
    }
    .comp-content-awards .awards-col::before {
      content: '';
      position: absolute;
      left: 3px;
      top: 10px;
      bottom: 10px;
      width: 1px;
      background-color: #eee;
      z-index: 0;
    }
    .comp-content-awards .awards-container {
      position: relative;
    }
    .comp-content-awards .award-title {
      font-family: var(--font-serif);
      font-size: 20px;
      margin-bottom: 5px;
      text-transform: uppercase;
    }
    .comp-content-awards .award-desc {
      font-size: 12px;
      color: var(--text-gray);
    }
    .comp-content-awards .history-link {
      color: var(--accent-red);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      display: inline-block;
      margin-top: 20px;
      text-align: center;
      width: 100%;
    }

    @media (max-width: 900px) {
      .comp-content-awards {
        flex-direction: column;
        padding: 40px 20px;
      }
      .comp-content-awards .list-grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
  
  <div class="content-col">
    <h2>AWARD-WINNING<br>PERSONAL INJURY & MASS TORT LAWYERS</h2>
    <p>If you suffered serious injuries because of someone else's negligence, carelessness, or recklessness, you're probably facing considerable medical bills and other associated expenses. Because of your pain and medical issues, you've probably lost time at work, which means you may be missing paychecks and falling behind on other bills. You need to find a skilled personal injury and mass tort lawyer now.</p>
    <p>If you're searching for "experienced personal injury lawyers near me," or you have questions about bringing a mass tort claim, you've come to the right place!</p>
    <p>Our [State] personal injury lawyers and mass tort lawyers serve clients throughout [State]. No matter where you live, you can rest assured knowing that you have a dedicated mass tort or personal injury attorney nearby. Simply find the nearest [Law Firm Name] office and reach out by phone or online for a free case evaluation.</p>
    
    <h2>THE [LAW FIRM NAME] DIFFERENCE</h2>
    <p>Our personal injury and mass tort attorneys are known as fighters who get the best results possible for every client. Our experienced legal team handles many different areas of personal injury law, including complicated nationwide mass tort cases.</p>
    <p>We will meet with you one-on-one to discuss your case for free, regardless of your type of accident or injury.</p>
    <p>An experienced and compassionate lawyer will work directly with you to properly handle your claim and meet all your needs.</p>
    <p>Our dedicated legal team will act quickly to identify all potential sources of compensation and aggressively pursue the maximum compensation you deserve.</p>
    <p>After suffering a personal injury, you can contact us when you need a:</p>
    
    <div class="list-grid">
      <div class="list-item">
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" fill="none"/></svg>
        <span>Car accident lawyer</span>
      </div>
      <div class="list-item">
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" fill="none"/></svg>
        <span>Motorcycle accident lawyer</span>
      </div>
      <div class="list-item">
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" fill="none"/></svg>
        <span>Truck accident lawyer</span>
      </div>
    </div>
    
    <p style="margin-top:20px;">Or maybe you have been harmed by a dangerous product, drug, or medical device. Our mass tort lawyers can help you file a legal claim such as:</p>
    
    <div class="list-grid">
      <div class="list-item">
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" fill="none"/></svg>
        <span>Suboxone lawsuit</span>
      </div>
      <div class="list-item">
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" fill="none"/></svg>
        <span>Roblox lawsuit</span>
      </div>
      <div class="list-item">
        <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" fill="none"/></svg>
        <span>Toxic baby food autism lawsuit</span>
      </div>
    </div>
    
    <p style="margin-top:20px;">Throughout your injury claim, you can feel comfortable knowing that you owe us nothing until we recover compensation for you.</p>
  </div>
  
  <div class="awards-col">
    <div class="awards-container">
      <div class="award-item">
        <div class="award-title">[STATE] TRENDS LEGAL ELITE 2014, 2019, 2020, & 2022</div>
        <div class="award-desc">Selected By Fellow Florida Bar Members</div>
      </div>
      <div class="award-item">
        <div class="award-title">BEST LAWYERS OF 2022</div>
        <div class="award-desc">Best Lawyers</div>
      </div>
      <div class="award-item">
        <div class="award-title">TOP 100 LAWYERS</div>
        <div class="award-desc">National Trial Lawyers</div>
      </div>
      <div class="award-item">
        <div class="award-title">[STATE] SUPER LAWYER '13, '14, '15, '16, '17, '18 & '19</div>
        <div class="award-desc">"Up and Comer" Florida Trend's Magazine</div>
      </div>
      <div class="award-item">
        <div class="award-title">CLIENT'S CHOICE FOR PERSONAL INJURY</div>
        <div class="award-desc">Avvo.com</div>
      </div>
      <div class="award-item">
        <div class="award-title">MULTI-MILLION DOLLAR ADVOCATES FORUM</div>
        <div class="award-desc">Lifetime Member</div>
      </div>
    </div>
    <a href="#" class="history-link">VIEW OUR FULL HISTORY &rarr;</a>
  </div>
</div>
```

### Case Studies Section
- **Category:** Service Grid, Portfolio
- **Position:** mid page
- **Conversion Function:** social-proof, direct-response
- **Tags:** case-studies, grid-cards, amounts
- **Reusability:** high

```html
<div class="comp-case-studies">
  <style>
    .comp-case-studies {
      --bg-light: #f4f4f5;
      --card-bg: #ffffff;
      --text-dark: #000000;
      --text-gray: #666666;
      --accent-red: #c22c24;
      --font-serif: 'Cinzel', serif;
      --font-sans: 'Montserrat', sans-serif;
      background-color: var(--bg-light);
      padding: 80px 40px;
      font-family: var(--font-sans);
    }
    .comp-case-studies .header-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      max-width: 1200px;
      margin: 0 auto 40px auto;
      border-bottom: 1px solid #ddd;
      padding-bottom: 20px;
    }
    .comp-case-studies h2 {
      font-family: var(--font-serif);
      font-size: 24px;
      font-weight: 400;
      margin: 0;
      color: var(--text-dark);
    }
    .comp-case-studies select {
      padding: 10px;
      border: none;
      background: transparent;
      font-family: var(--font-sans);
      font-size: 14px;
      color: var(--text-gray);
      outline: none;
      cursor: pointer;
    }
    .comp-case-studies .grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 30px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .comp-case-studies .card {
      background-color: var(--card-bg);
      padding: 40px 30px;
      position: relative;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    }
    .comp-case-studies .card::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 0;
      height: 0;
      border-style: solid;
      border-width: 0 40px 40px 0;
      border-color: transparent var(--accent-red) transparent transparent;
    }
    .comp-case-studies .card-category {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--text-dark);
      margin-bottom: 10px;
    }
    .comp-case-studies .card-amount {
      font-family: var(--font-serif);
      font-size: 36px;
      color: var(--accent-red);
      margin-bottom: 15px;
    }
    .comp-case-studies .card-desc {
      font-size: 14px;
      color: var(--text-gray);
      line-height: 1.6;
    }
    .comp-case-studies .disclaimer {
      max-width: 1200px;
      margin: 40px auto 20px auto;
      font-size: 12px;
      color: var(--text-gray);
      text-align: center;
    }
    .comp-case-studies .view-more {
      display: block;
      text-align: center;
      color: var(--accent-red);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      margin-top: 20px;
    }
    @media (max-width: 768px) {
      .comp-case-studies { padding: 40px 20px; }
      .comp-case-studies .header-row { flex-direction: column; align-items: flex-start; gap: 15px; }
      .comp-case-studies .grid { grid-template-columns: 1fr; }
    }
  </style>
  
  <div class="header-row">
    <h2>RESULTS WE GET – CASE STUDIES</h2>
    <select>
      <option>SELECT TITLE</option>
    </select>
  </div>
  
  <div class="grid">
    <div class="card">
      <div class="card-category">BURN INJURIES</div>
      <div class="card-amount">$5,000,000</div>
      <div class="card-desc">Car Accident Resulting in Burn Injuries</div>
    </div>
    <div class="card">
      <div class="card-category">TRAUMATIC BRAIN INJURY</div>
      <div class="card-amount">$2,250,000</div>
      <div class="card-desc">Physical assault due to negligent security at an apartment complex resulting in a traumatic brain injury</div>
    </div>
    <div class="card">
      <div class="card-category">CAR ACCIDENT</div>
      <div class="card-amount">$1,875,000</div>
      <div class="card-desc">Car accident with disputed liability. Client underwent a one-level cervical fusion and suffered a mild traumatic brain injury.</div>
    </div>
    <div class="card">
      <div class="card-category">TRUCK ACCIDENT</div>
      <div class="card-amount">$1,750,000.00</div>
      <div class="card-desc">Shoulder Surgery With Mild TBI</div>
    </div>
    <div class="card">
      <div class="card-category">MOTORCYCLE ACCIDENT</div>
      <div class="card-amount">$1,150,000</div>
      <div class="card-desc">Motorcycle accident caused by at-fault driver making an illegal left turn. Our client sustained a fractured elbow and multiple fractures to his left hand resulting in two surgeries and road rash.</div>
    </div>
    <div class="card">
      <div class="card-category">MOTORCYCLE ACCIDENT</div>
      <div class="card-amount">$1,000,000.00</div>
      <div class="card-desc">Motorcycle Accident Caused a TBI</div>
    </div>
  </div>
  
  <div class="disclaimer">
    DISCLAIMER: These case results do not constitute a guarantee, warranty, or prediction regarding the outcome of your legal matter.
  </div>
  
  <a href="#" class="view-more">VIEW MORE CASE STUDIES &rarr;</a>
</div>
```

### Cases We Take Section
- **Category:** Service Area Hub, List
- **Position:** mid page
- **Conversion Function:** education, navigation
- **Tags:** practice-areas, dark-theme, text-list
- **Reusability:** medium

```html
<div class="comp-cases-we-take">
  <style>
    .comp-cases-we-take {
      --bg-dark: #152738;
      --bg-card: rgba(255,255,255,0.05);
      --text-light: #ffffff;
      --text-gold: #b99476;
      --text-gray: #a1a5aa;
      --font-serif: 'Cinzel', serif;
      --font-sans: 'Montserrat', sans-serif;
      background-color: var(--bg-dark);
      padding: 80px 40px;
      font-family: var(--font-sans);
    }
    .comp-cases-we-take .section-title {
      font-family: var(--font-serif);
      color: var(--text-light);
      text-align: center;
      font-size: 24px;
      font-weight: 400;
      margin-bottom: 40px;
      letter-spacing: 1px;
    }
    .comp-cases-we-take .cases-list {
      max-width: 1000px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .comp-cases-we-take .case-item {
      background-color: var(--bg-card);
      padding: 40px;
      border-radius: 4px;
    }
    .comp-cases-we-take .case-title {
      font-family: var(--font-serif);
      color: var(--text-gold);
      font-size: 20px;
      margin-bottom: 15px;
      text-transform: uppercase;
    }
    .comp-cases-we-take .case-desc {
      color: var(--text-gray);
      font-size: 14px;
      line-height: 1.6;
      margin-bottom: 20px;
    }
    .comp-cases-we-take .read-more {
      color: var(--text-light);
      text-decoration: none;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
    }
    .comp-cases-we-take .view-all {
      display: block;
      text-align: center;
      color: var(--text-light);
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-top: 40px;
    }
    @media (max-width: 768px) {
      .comp-cases-we-take { padding: 40px 20px; }
      .comp-cases-we-take .case-item { padding: 20px; }
    }
  </style>
  
  <div class="section-title">CASES WE TAKE</div>
  
  <div class="cases-list">
    <div class="case-item">
      <div class="case-title">FIREFIGHTING FOAM AFFF LAWSUIT (JUNE 2025)</div>
      <div class="case-desc">For decades, firefighters, including military and civilian units, used Aqueous Film-Forming Foam (AFFF) to suppress fires. AFFF was also used in fires and training exercises across multiple organizations. Unfortunately, many of the chemicals found in AFFF can build up in the body over time, negatively impacting overall human health. If you were exposed to these [...]</div>
      <a href="#" class="read-more">READ MORE &rarr;</a>
    </div>
    <div class="case-item">
      <div class="case-title">ROBLOX SEXUAL ABUSE LAWSUIT & CHILD EXPLOITATION CLAIMS</div>
      <div class="case-desc">We Represent Roblox Sexual Abuse Victims and Victims of Child Exploitation or Grooming Why is Roblox Getting Sued? Lax safety measures and inadequate moderation allow online predators free access to engage in child sexual exploitation and grooming Legally Reviewed by [Attorney Name] [Attorney Name] is a national mass tort attorney who primarily focuses on representing [...]</div>
      <a href="#" class="read-more">READ MORE &rarr;</a>
    </div>
    <div class="case-item">
      <div class="case-title">OZEMPIC LAWSUIT LAWYER – JANUARY 2026</div>
      <div class="case-desc">Articles and advertisements for the prescription drug Ozempic are all over the web, television, print, and more. You may see remarkable weight loss stories featuring some celebrities who easily dropped a lot of weight by taking Ozempic. However, many horror stories illustrate serious Ozempic side effects and the medical issues that can accompany this product. [...]</div>
      <a href="#" class="read-more">READ MORE &rarr;</a>
    </div>
    <div class="case-item">
      <div class="case-title">BABY FOOD AUTISM LAWSUIT – DECEMBER 2025 UPDATE</div>
      <div class="case-desc">We Represent Children With Autism Spectrum Disorder Who Were Exposed to Heavy Metals in Baby Foods Legally Reviewed & Fact-Checked This page was written and fact checked by [Attorney Name]. [Attorney Name] has been a licensed attorney for twenty years and has collected over $250 Million in compensation for injured clients. Further, [Attorney Name] is actively involved [...]</div>
      <a href="#" class="read-more">READ MORE &rarr;</a>
    </div>
    <div class="case-item">
      <div class="case-title">SUBOXONE TOOTH DECAY LAWSUIT</div>
      <div class="case-desc">Legally Reviewed This article has been reviewed, fact-checked, and updated by [Attorney Name] and [Attorney Name]. [Attorney Name] and [Attorney Name] have a combined 45 years of experience practicing law and have represented over 10,000 clients who sustained injuries as a result of negligence. [Attorney Name] and [Attorney Name] focus much of their practice on mass tort litigation handling [...]</div>
      <a href="#" class="read-more">READ MORE &rarr;</a>
    </div>
    <div class="case-item">
      <div class="case-title">HAIR RELAXER CANCER LAWSUIT</div>
      <div class="case-desc">Every day, many women turn to hair relaxers to get the straight hair they dream of. They often use chemical straightening products to break the bonds between the twisted protein levels at the hair's core and reform them while the hair remains straight. African American women, who may be more likely to have naturally curly [...]</div>
      <a href="#" class="read-more">READ MORE &rarr;</a>
    </div>
    <div class="case-item">
      <div class="case-title">BARD POWER PORT LAWSUIT (APRIL 2026 UPDATE)</div>
      <div class="case-desc">Lawsuits against Bard Access Systems, Inc., and its parent company, Becton, Dickinson & Co., are being filed for failure to inform and warn patients and healthcare professionals about the potential risks associated with the Bard Power Port. The nationwide Bard Power Port Lawsuit involves patients who have reported dangerous conditions, such as blood clots and [...]</div>
      <a href="#" class="read-more">READ MORE &rarr;</a>
    </div>
    <div class="case-item">
      <div class="case-title">DETENTION CENTER AND REFORMATORY SCHOOL SEXUAL ABUSE LAWSUITS</div>
      <div class="case-desc">The juvenile justice system in the United States has its roots in reformatory schools, which later motivated the development of detention centers for young offenders. These types of facilities were meant to accommodate the needs of a younger population and deter them from a life of crime using strong discipline. Instead, many such institutions became [...]</div>
      <a href="#" class="read-more">READ MORE &rarr;</a>
    </div>
  </div>
  
  <a href="#" class="view-all">VIEW ALL PRACTICE AREAS &rarr;</a>
</div>
```

### Attorney Bio & Video Split Section
- **Category:** Split Layout, Video
- **Position:** mid page
- **Conversion Function:** trust-building, personal-connection
- **Tags:** bio, video-thumbnail, dark-theme
- **Reusability:** medium

```html
<div class="comp-bio-video">
  <style>
    .comp-bio-video {
      --bg-dark: #081421;
      --text-light: #ffffff;
      --text-gray: #a1a5aa;
      --font-serif: 'Cinzel', serif;
      --font-sans: 'Montserrat', sans-serif;
      display: flex;
      background-color: var(--bg-dark);
      font-family: var(--font-sans);
    }
    .comp-bio-video .bio-col {
      flex: 1;
      padding: 80px 60px;
      color: var(--text-light);
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .comp-bio-video .video-col {
      flex: 1;
      background-image: url('https://placehold.co/800x800/333/666?text=Attorney+Video');
      background-size: cover;
      background-position: center;
      position: relative;
      min-height: 400px;
    }
    .comp-bio-video .play-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 80px;
      height: 80px;
      border-radius: 50%;
      border: 2px solid white;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(0,0,0,0.3);
      cursor: pointer;
    }
    .comp-bio-video .play-btn svg {
      width: 30px;
      height: 30px;
      fill: white;
      margin-left: 5px;
    }
    .comp-bio-video h2 {
      font-family: var(--font-serif);
      font-size: 28px;
      font-weight: 400;
      margin: 0 0 10px 0;
    }
    .comp-bio-video h3 {
      font-family: var(--font-serif);
      font-size: 18px;
      font-weight: 400;
      margin: 0 0 20px 0;
      line-height: 1.4;
    }
    .comp-bio-video p {
      color: var(--text-gray);
      font-size: 14px;
      line-height: 1.6;
      margin-bottom: 20px;
    }
    .comp-bio-video .read-story {
      color: var(--text-light);
      text-decoration: none;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-top: 10px;
    }
    @media (max-width: 900px) {
      .comp-bio-video { flex-direction: column-reverse; }
      .comp-bio-video .bio-col { padding: 40px 20px; }
    }
  </style>
  
  <div class="bio-col">
    <h2>HI, I'M,<br>[ATTORNEY NAME]</h2>
    <h3>I HAVE A VERY PERSONAL REASON FOR WANTING TO HELP YOU.</h3>
    <p>I've been in your shoes. When I was 14, my father got in a serious car accident—and the lawyer he hired off a magazine advertisement was incompetent.</p>
    <p>Since then, I've been devoted to giving you the service I wish my family had back then. For me, it's personal. I've helped create the very law firm I wish my father had hired. And I devote my life to giving you the service I wish he had.</p>
    <a href="#" class="read-story">READ MY STORY &rarr;</a>
  </div>
  
  <div class="video-col">
    <div class="play-btn">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </div>
  </div>
</div>
```

### Testimonials Section
- **Category:** Review Carousel
- **Position:** mid page
- **Conversion Function:** social-proof, trust-building
- **Tags:** testimonials, red-theme, stars
- **Reusability:** high

```html
<div class="comp-testimonials">
  <style>
    .comp-testimonials {
      --bg-red: #c22c24;
      --text-light: #ffffff;
      --text-gold: #b99476;
      --font-serif: 'Cinzel', serif;
      --font-sans: 'Montserrat', sans-serif;
      background-color: var(--bg-red);
      color: var(--text-light);
      padding: 80px 40px;
      text-align: center;
      font-family: var(--font-sans);
      position: relative;
    }
    .comp-testimonials .pre-title {
      font-size: 12px;
      letter-spacing: 2px;
      text-transform: uppercase;
      margin-bottom: 10px;
    }
    .comp-testimonials .title {
      font-family: var(--font-serif);
      font-size: 36px;
      font-weight: 400;
      margin-bottom: 20px;
    }
    .comp-testimonials .stars {
      color: var(--text-gold);
      font-size: 24px;
      margin-bottom: 30px;
    }
    .comp-testimonials .quote {
      font-size: 16px;
      line-height: 1.6;
      max-width: 800px;
      margin: 0 auto 30px auto;
    }
    .comp-testimonials .author-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      font-family: var(--font-serif);
      font-size: 18px;
    }
    .comp-testimonials .google-icon {
      width: 24px;
      height: 24px;
      background: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #4285F4;
      font-weight: bold;
      font-family: sans-serif;
    }
    .comp-testimonials .nav-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: transparent;
      border: none;
      color: white;
      font-size: 40px;
      cursor: pointer;
      opacity: 0.7;
    }
    .comp-testimonials .nav-arrow:hover { opacity: 1; }
    .comp-testimonials .nav-prev { left: 40px; }
    .comp-testimonials .nav-next { right: 40px; }
    
    @media (max-width: 768px) {
      .comp-testimonials { padding: 60px 20px; }
      .comp-testimonials .nav-arrow { display: none; } /* Hide arrows on mobile, assume swipe */
    }
  </style>
  
  <button class="nav-arrow nav-prev">&larr;</button>
  <button class="nav-arrow nav-next">&rarr;</button>
  
  <div class="pre-title">CLIENT SUCCESS STORIES</div>
  <div class="title">TESTIMONIALS</div>
  
  <div class="stars">★★★★★</div>
  
  <div class="quote">
    <strong>Took away all the hassle with the insurance company.</strong> [Attorney Name] took care of all the hassles and paperwork I was being sent by the Insurance Companies. This allowed me to treat with the doctors and focus on getting better. They handled all the doctor's bill and even got them reduced to put more money in my pocket.
  </div>
  
  <div class="author-row">
    <div class="google-icon">G</div>
    <span>— Bryan</span>
  </div>
</div>
```

### Top 5 Reasons Accordion Section
- **Category:** FAQ Accordion, List
- **Position:** lower page
- **Conversion Function:** education, persuasion
- **Tags:** accordion, numbered-list, light-theme
- **Reusability:** medium

```html
<div class="comp-reasons-accordion">
  <style>
    .comp-reasons-accordion {
      --bg-light: #ffffff;
      --text-dark: #000000;
      --text-gray: #666666;
      --font-serif: 'Cinzel', serif;
      --font-sans: 'Montserrat', sans-serif;
      background-color: var(--bg-light);
      color: var(--text-dark);
      padding: 80px 40px;
      font-family: var(--font-sans);
      max-width: 1000px;
      margin: 0 auto;
    }
    .comp-reasons-accordion .section-title {
      text-align: center;
      margin-bottom: 40px;
    }
    .comp-reasons-accordion .pre-title {
      font-size: 12px;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: var(--text-gray);
      margin-bottom: 10px;
    }
    .comp-reasons-accordion h2 {
      font-family: var(--font-serif);
      font-size: 28px;
      font-weight: 400;
      line-height: 1.3;
      margin: 0;
    }
    .comp-reasons-accordion .accordion-list {
      display: flex;
      flex-direction: column;
    }
    .comp-reasons-accordion .accordion-item {
      display: flex;
      align-items: center;
      padding: 30px 0;
      border-bottom: 1px solid #ddd;
      cursor: pointer;
    }
    .comp-reasons-accordion .accordion-item:first-child {
      border-top: 1px solid #ddd;
    }
    .comp-reasons-accordion .item-num {
      font-family: var(--font-serif);
      font-size: 24px;
      width: 60px;
      flex-shrink: 0;
    }
    .comp-reasons-accordion .item-text {
      font-family: var(--font-serif);
      font-size: 18px;
      flex-grow: 1;
      text-transform: uppercase;
      padding-right: 2

---

## Page: Wide-Dark.Png

```html
<div class="comp-header">
  <style>
    .comp-header {
      --text-light: #ffffff;
      --font-sans: 'Montserrat', sans-serif;
      position: absolute;
      top: 0; left: 0; right: 0;
      z-index: 100;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px 48px;
      font-family: var(--font-sans);
      background: linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%);
    }
    .comp-header .logo { 
      font-size: 20px; 
      font-weight: 700; 
      color: var(--text-light); 
      text-transform: uppercase; 
      letter-spacing: 1px; 
      display: flex;
      flex-direction: column;
      line-height: 1.2;
    }
    .comp-header .logo span { font-size: 10px; font-weight: 400; letter-spacing: 0; }
    .comp-header .nav-links { display: flex; gap: 24px; }
    .comp-header .nav-links a { color: var(--text-light); text-decoration: none; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; }
    .comp-header .actions { display: flex; gap: 16px; align-items: center; }
    .comp-header .icon-btn { background: transparent; border: 1px solid rgba(255,255,255,0.5); border-radius: 50%; width: 36px; height: 36px; display: flex; justify-content: center; align-items: center; color: var(--text-light); cursor: pointer; }
    @media (max-width: 1024px) { .comp-header .nav-links { display: none; } }
    @media (max-width: 768px) { .comp-header { padding: 16px 24px; } }
  </style>
  <div class="logo">
    [COMPANY] LAW GROUP
    <span>ACCIDENT INJURY LAWYERS, PA</span>
  </div>
  <nav class="nav-links">
    <a href="#">Dangerous Drugs</a>
    <a href="#">Chemical Exposure</a>
    <a href="#">Defective Products</a>
    <a href="#">Other Lawsuits</a>


---

## Page: Wide-Light.Png

<!-- RECONSTRUCTION FAILED: Gemini blocked: unknown -->