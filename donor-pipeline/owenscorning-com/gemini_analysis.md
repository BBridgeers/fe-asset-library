## Page: Insulation Solutions Suite (Desktop)

### Top Navigation Bar
- **Category:** Global Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** header, desktop, search-bar, language-selector
- **Reusability:** high

**Reconstructed HTML:**
```html
<header class="w-full bg-white border-b border-gray-200">
  <div class="max-w-container mx-auto px-6 h-16 flex items-center justify-between">
    <div class="flex items-center gap-8">
      <a href="#" class="block w-12 h-12 bg-primary rounded-sm flex items-center justify-center text-white font-bold text-xs">
        LOGO
      </a>
      <nav class="hidden lg:flex items-center gap-6">
        <a href="#" class="text-sm text-neutral-50 hover:text-primary transition-colors">Commercial</a>
        <a href="#" class="text-sm text-neutral-50 hover:text-primary transition-colors">Industrial</a>
        <a href="#" class="text-sm text-neutral-50 hover:text-primary transition-colors">Residential</a>
        <a href="#" class="text-sm text-neutral-50 hover:text-primary transition-colors">Other Applications</a>
        <a href="#" class="text-sm text-neutral-50 hover:text-primary transition-colors">Get Started</a>
      </nav>
    </div>
    <div class="flex items-center gap-4">
      <div class="relative hidden md:block">
        <input type="text" placeholder="SEARCH" class="w-48 h-8 pl-3 pr-8 border border-gray-300 text-xs uppercase focus:outline-none focus:border-primary">
        <button class="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </button>
      </div>
    </div>
  </div>
  <div class="max-w-container mx-auto px-6 py-2 flex items-center justify-between border-t border-gray-100 text-xs text-gray-500">
    <div class="flex items-center gap-2">
      <a href="#" class="hover:text-primary">Insulation</a>
      <span>></span>
    </div>
    <button class="flex items-center gap-2 hover:text-primary font-bold text-neutral-50">
      <img src="https://placehold.co/20x15" alt="US Flag" class="w-4 h-3 object-cover border border-gray-200">
      United States - English
      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
    </button>
  </div>
</header>
```

**Design Tokens Used:**
- Colors: `bg-white`, `border-gray-200`, `bg-primary`, `text-white`, `text-neutral-50`, `hover:text-primary`, `border-gray-300`, `text-gray-500`, `border-gray-100`
- Spacing: `h-16`, `px-6`, `gap-8`, `gap-6`, `gap-4`, `w-48`, `h-8`, `pl-3`, `pr-8`, `py-2`, `gap-2`
- Typography: `text-sm`, `text-xs`, `uppercase`, `font-bold`

### Hero Section
- **Category:** Hero Banner
- **Position:** above fold
- **Conversion Function:** education, branding
- **Tags:** hero, text-heavy, blueprint-background
- **Reusability:** medium

**Reconstructed HTML:**
```html
<section class="relative w-full bg-white overflow-hidden py-16 lg:py-24">
  <div class="absolute inset-0 z-0 opacity-20 pointer-events-none">
    <!-- Placeholder for blueprint background image -->
    <img src="https://placehold.co/1920x600/f8f8f8/e0e0e0?text=Blueprint+Pattern" alt="" class="w-full h-full object-cover">
  </div>
  <div class="max-w-container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center justify-end">
    <div class="lg:w-1/2 bg-white/90 p-8 lg:p-12 backdrop-blur-sm">
      <h1 class="text-40 lg:text-6xl font-font3 font-bold uppercase leading-none text-neutral-200 mb-2">
        INSULATION<br>
        <span class="text-primary">SOLUTIONS SUITE</span>
      </h1>
      <p class="text-16 text-neutral-50 mt-6 leading-relaxed max-w-xl">
        With a rich heritage in developing innovative insulating solutions, [Company Name] is a leader in thermal, moisture, fire, and acoustic solutions for many of the world's greatest buildings. Our Education in Insulation® help you in designing the right solution for your project to meet design performance and code requirements. Building Science isn't a part-time job for us. It's everything we do.
      </p>
    </div>
  </div>
</section>
```

**Design Tokens Used:**
- Colors: `bg-white`, `text-neutral-200`, `text-primary`, `text-neutral-50`, `bg-white/90`
- Spacing: `py-16`, `lg:py-24`, `px-6`, `p-8`, `lg:p-12`, `mb-2`, `mt-6`, `max-w-xl`
- Typography: `text-40`, `lg:text-6xl`, `font-font3`, `font-bold`, `uppercase`, `leading-none`, `text-16`, `leading-relaxed`

### The Latest Articles Grid
- **Category:** Content Grid
- **Position:** mid page
- **Conversion Function:** education, engagement
- **Tags:** article-grid, cards, image-top
- **Reusability:** high

**Reconstructed HTML:**
```html
<section class="w-full bg-white py-16">
  <div class="max-w-container mx-auto px-6">
    <h2 class="text-40 font-font3 font-bold uppercase text-neutral-200 mb-8">THE LATEST</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      
      <!-- Article Card 1 -->
      <article class="flex flex-col group cursor-pointer">
        <div class="relative h-48 overflow-hidden mb-4">
          <img src="https://placehold.co/600x400" alt="Mineral Wool Wall" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
          <div class="absolute bottom-0 left-0 bg-white p-2">
            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg>
          </div>
        </div>
        <div class="text-xs text-gray-500 mb-2 uppercase tracking-wide">Fire • Commercial • Blog</div>
        <h3 class="text-21 font-bold text-neutral-200 mb-3 leading-tight group-hover:text-primary transition-colors">Mineral Wool Wall Insulation & Fire Safety</h3>
        <p class="text-14 text-neutral-50 mb-4 flex-grow">Commercial wall insulation is key to fire safety. See how [Product Name] mineral wool delivers thermal performance, code compliance, and long-term protection.</p>
        <a href="#" class="text-14 font-bold text-neutral-50 flex items-center gap-1 group-hover:text-primary transition-colors">
          Read more <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        </a>
      </article>

      <!-- Article Card 2 -->
      <article class="flex flex-col group cursor-pointer">
        <div class="relative h-48 overflow-hidden mb-4">
          <img src="https://placehold.co/600x400" alt="Stone Wool" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
          <div class="absolute bottom-0 left-0 bg-white p-2">
            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg>
          </div>
        </div>
        <div class="text-xs text-gray-500 mb-2 uppercase tracking-wide">Fire • Commercial • Blog</div>
        <h3 class="text-21 font-bold text-neutral-200 mb-3 leading-tight group-hover:text-primary transition-colors">Stone Wool Versus Slag Wool Insulation</h3>
        <p class="text-14 text-neutral-50 mb-4 flex-grow">Learn the difference between stone wool & slag wool insulation, how each is made & why mineral wool performance depends on proper application & testing.</p>
        <a href="#" class="text-14 font-bold text-neutral-50 flex items-center gap-1 group-hover:text-primary transition-colors">
          Read more <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        </a>
      </article>

      <!-- Article Card 3 -->
      <article class="flex flex-col group cursor-pointer">
        <div class="relative h-48 overflow-hidden mb-4">
          <img src="https://placehold.co/600x400" alt="Commercial Roof" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
          <div class="absolute bottom-0 left-0 bg-white p-2">
            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg>
          </div>
        </div>
        <div class="text-xs text-gray-500 mb-2 uppercase tracking-wide">Moisture • Commercial • Blog</div>
        <h3 class="text-21 font-bold text-neutral-200 mb-3 leading-tight group-hover:text-primary transition-colors">7 Key Factors for Selecting Commercial Roof Insulation</h3>
        <p class="text-14 text-neutral-50 mb-4 flex-grow">Learn seven key considerations for commercial roof insulation selection. Find out how the overall roof enclosure affects the choice of insulation material.</p>
        <a href="#" class="text-14 font-bold text-neutral-50 flex items-center gap-1 group-hover:text-primary transition-colors">
          Read more <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        </a>
      </article>

    </div>
  </div>
</section>
```

**Design Tokens Used:**
- Colors: `bg-white`, `text-neutral-200`, `text-primary`, `text-gray-500`, `text-neutral-50`
- Spacing: `py-16`, `px-6`, `mb-8`, `gap-8`, `h-48`, `mb-4`, `p-2`, `mb-2`, `mb-3`, `gap-1`
- Typography: `text-40`, `font-font3`, `font-bold`, `uppercase`, `text-xs`, `tracking-wide`, `text-21`, `leading-tight`, `text-14`

### Solution Suite Features Grid
- **Category:** Feature Grid
- **Position:** mid page
- **Conversion Function:** education, navigation
- **Tags:** feature-list, icon-headers, mixed-content
- **Reusability:** high

**Reconstructed HTML:**
```html
<section class="w-full bg-white py-16 border-t border-gray-200">
  <div class="max-w-container mx-auto px-6">
    <h2 class="text-40 font-font3 font-bold uppercase text-neutral-200 mb-12">SOLUTION SUITE FEATURES</h2>
    
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-x-12 gap-y-16">
      
      <!-- Column 1: Fire -->
      <div class="flex flex-col gap-8">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 border-2 border-black flex items-center justify-center rounded-sm">
            <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"></path></svg>
          </div>
          <div>
            <h3 class="text-21 font-bold text-neutral-200">Fire</h3>
            <a href="#" class="text-14 text-neutral-50 flex items-center gap-1 hover:text-primary transition-colors">Explore Fire <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></a>
          </div>
        </div>
        
        <!-- Sub-article 1 -->
        <article class="group cursor-pointer">
          <div class="relative h-40 overflow-hidden mb-4">
            <img src="https://placehold.co/400x250" alt="Stone Wool" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
            <div class="absolute bottom-0 left-0 bg-white p-1.5">
               <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg>
            </div>
          </div>
          <div class="text-xs text-gray-500 mb-1 uppercase tracking-wide">Fire • Commercial • Blog</div>
          <h4 class="text-18 font-bold text-neutral-200 mb-2 leading-tight group-hover:text-primary transition-colors">Stone Wool Versus Slag Wool Insulation</h4>
          <a href="#" class="text-13 font-bold text-neutral-50 flex items-center gap-1 group-hover:text-primary transition-colors">Read more <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></a>
        </article>

        <hr class="border-gray-200">

        <!-- List Item 1 -->
        <a href="#" class="flex items-start gap-4 group">
          <div class="mt-1"><svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg></div>
          <div>
            <div class="text-xs text-gray-500 mb-1 uppercase tracking-wide">Fire • Industrial • Webinar</div>
            <h4 class="text-16 font-bold text-neutral-200 leading-tight group-hover:text-primary transition-colors">LNG Pool Fire Suppression & Cryogenic Liquid Spill Protection</h4>
          </div>
        </a>

        <hr class="border-gray-200">

        <!-- List Item 2 -->
        <a href="#" class="flex items-start gap-4 group">
          <div class="mt-1"><svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg></div>
          <div>
            <div class="text-xs text-gray-500 mb-1 uppercase tracking-wide">Fire • Commercial • Blog</div>
            <h4 class="text-16 font-bold text-neutral-200 leading-tight group-hover:text-primary transition-colors">[Product Name]®, the Workhorse in Perimeter Fire Containment, Celebrates 90 Years</h4>
          </div>
        </a>
      </div>

      <!-- Column 2: Sustainability -->
      <div class="flex flex-col gap-8">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 border-2 border-black flex items-center justify-center rounded-sm">
            <svg class="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <div>
            <h3 class="text-21 font-bold text-neutral-200">Sustainability</h3>
            <a href="#" class="text-14 text-neutral-50 flex items-center gap-1 hover:text-primary transition-colors">Explore Sustainability <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></a>
          </div>
        </div>
        
        <!-- Sub-article 1 -->
        <article class="group cursor-pointer">
          <div class="relative h-40 overflow-hidden mb-4">
            <img src="https://placehold.co/400x250" alt="Sustainability Aerial" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
            <div class="absolute bottom-0 left-0 bg-white p-1.5">
               <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg>
            </div>
          </div>
          <div class="text-xs text-gray-500 mb-1 uppercase tracking-wide">Sustainability • Commercial • Blog</div>
          <h4 class="text-18 font-bold text-neutral-200 mb-2 leading-tight group-hover:text-primary transition-colors">Regulations and roofs: Next generation insulation and sustainable VRA design</h4>
          <a href="#" class="text-13 font-bold text-neutral-50 flex items-center gap-1 group-hover:text-primary transition-colors">Read more <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></a>
        </article>

        <hr class="border-gray-200">

        <!-- List Item 1 -->
        <a href="#" class="flex items-start gap-4 group">
          <div class="mt-1"><svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg></div>
          <div>
            <div class="text-xs text-gray-500 mb-1 uppercase tracking-wide">Sustainability • Commercial • Blog</div>
            <h4 class="text-16 font-bold text-neutral-200 leading-tight group-hover:text-primary transition-colors">Redesigning insulation for improved sustainability, carbon footprint</h4>
          </div>
        </a>

        <hr class="border-gray-200">

        <!-- List Item 2 -->
        <a href="#" class="flex items-start gap-4 group">
          <div class="mt-1"><svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg></div>
          <div>
            <div class="text-xs text-gray-500 mb-1 uppercase tracking-wide">Sustainability • Commercial • Blog</div>
            <h4 class="text-16 font-bold text-neutral-200 leading-tight group-hover:text-primary transition-colors">Breaking Down the Claims: A Look at Product Labels and Certifications</h4>
          </div>
        </a>
      </div>

      <!-- Column 3: Moisture -->
      <div class="flex flex-col gap-8">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 border-2 border-black flex items-center justify-center rounded-sm">
            <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
          </div>
          <div>
            <h3 class="text-21 font-bold text-neutral-200">Moisture</h3>
            <a href="#" class="text-14 text-neutral-50 flex items-center gap-1 hover:text-primary transition-colors">Explore Moisture <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></a>
          </div>
        </div>
        
        <!-- Sub-article 1 -->
        <article class="group cursor-pointer">
          <div class="relative h-40 overflow-hidden mb-4">
            <img src="https://placehold.co/400x250" alt="Pipes" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
            <div class="absolute bottom-0 left-0 bg-white p-1.5">
               <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg>
            </div>
          </div>
          <div class="text-xs text-gray-500 mb-1 uppercase tracking-wide">Moisture • Industrial • Blog</div>
          <h4 class="text-18 font-bold text-neutral-200 mb-2 leading-tight group-hover:text-primary transition-colors">Specifying Insulation to Support Longevity in Chilled Water Systems</h4>
          <a href="#" class="text-13 font-bold text-neutral-50 flex items-center gap-1 group-hover:text-primary transition-colors">Read more <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></a>
        </article>

        <hr class="border-gray-200">

        <!-- List Item 1 -->
        <a href="#" class="flex items-start gap-4 group">
          <div class="mt-1"><svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg></div>
          <div>
            <div class="text-xs text-gray-500 mb-1 uppercase tracking-wide">Moisture • Industrial • Webinar</div>
            <h4 class="text-16 font-bold text-neutral-200 leading-tight group-hover:text-primary transition-colors">Chilled Water Systems Webinar</h4>
          </div>
        </a>

        <hr class="border-gray-200">

        <!-- List Item 2 -->
        <a href="#" class="flex items-start gap-4 group">
          <div class="mt-1"><svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg></div>
          <div>
            <div class="text-xs text-gray-500 mb-1 uppercase tracking-wide">Moisture • Industrial • Blog</div>
            <h4 class="text-16 font-bold text-neutral-200 leading-tight group-hover:text-primary transition-colors">Designing chilled water insulation systems to mitigate regional conditions</h4>
          </div>
        </a>
      </div>

    </div>
  </div>
</section>
```

**Design Tokens Used:**
- Colors: `bg-white`, `border-gray-200`, `text-neutral-200`, `border-black`, `text-primary`, `text-neutral-50`, `text-black`, `text-gray-500`
- Spacing: `py-16`, `px-6`, `mb-12`, `gap-x-12`, `gap-y-16`, `gap-8`, `gap-4`, `w-16`, `h-16`, `w-8`, `h-8`, `gap-1`, `h-40`, `mb-4`, `p-1.5`, `mb-1`, `mb-2`, `mt-1`
- Typography: `text-40`, `font-font3`, `font-bold`, `uppercase`, `text-21`, `text-14`, `text-xs`, `tracking-wide`, `text-18`, `leading-tight`, `text-13`, `text-16`

### Additional Resources Section
- **Category:** Resource Links
- **Position:** lower page
- **Conversion Function:** education, navigation
- **Tags:** resource-list, icon-headers, mixed-content
- **Reusability:** medium

**Reconstructed HTML:**
```html
<section class="w-full bg-white py-8 pb-16">
  <div class="max-w-container mx-auto px-6">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-x-12 gap-y-16">
      
      <!-- Column 1: Webinars -->
      <div class="flex flex-col gap-8">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 border-2 border-black flex items-center justify-center rounded-sm">
            <svg class="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
          </div>
          <div>
            <h3 class="text-21 font-bold text-neutral-200">Webinars</h3>
            <a href="#" class="text-14 text-neutral-50 flex items-center gap-1 hover:text-primary transition-colors">Explore our Webinars <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></a>
          </div>
        </div>
        
        <!-- Sub-article 1 -->
        <article class="group cursor-pointer">
          <div class="relative h-40 overflow-hidden mb-4">
            <img src="https://placehold.co/400x250" alt="Industrial Tanks" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
            <div class="absolute bottom-0 left-0 bg-white p-1.5">
               <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
            </div>
          </div>
          <div class="text-xs text-gray-500 mb-1 uppercase tracking-wide">Fire • Industrial • Webinar</div>
          <h4 class="text-18 font-bold text-neutral-200 mb-2 leading-tight group-hover:text-primary transition-colors">LNG Pool Fire Suppression & Cryogenic Liquid Spill Protection</h4>
          <a href="#" class="text-13 font-bold text-neutral-50 flex items-center gap-1 group-hover:text-primary transition-colors">Read more <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></a>
        </article>

        <hr class="border-gray-200">

        <!-- List Item 1 -->
        <a href="#" class="flex items-start gap-4 group">
          <div class="mt-1"><svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg></div>
          <div>
            <div class="text-xs text-gray-500 mb-1 uppercase tracking-wide">Fire • Industrial • Webinar</div>
            <h4 class="text-16 font-bold text-neutral-200 leading-tight group-hover:text-primary transition-colors">Passive Fire Protection Systems Webinar</h4>
          </div>
        </a>

        <hr class="border-gray-200">

        <!-- List Item 2 -->
        <a href="#" class="flex items-start gap-4 group">
          <div class="mt-1"><svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg></div>
          <div>
            <div class="text-xs text-gray-500 mb-1 uppercase tracking-wide">Moisture • Industrial • Webinar</div>
            <h4 class="text-16 font-bold text-neutral-200 leading-tight group-hover:text-primary transition-colors">Chilled Water Systems Webinar</h4>
          </div>
        </a>
      </div>

      <!-- Column 2: Learning -->
      <div class="flex flex-col gap-8">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 border-2 border-black flex items-center justify-center rounded-sm">
            <svg class="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
          </div>
          <div>
            <h3 class="text-21 font-bold text-neutral-200">Learning</h3>
            <a href="#" class="text-14 text-neutral-50 flex items-center gap-1 hover:text-primary transition-colors">Explore Learning Center <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></a>
          </div>
        </div>
      </div>
      
      <!-- Column 3: Empty for layout balance -->
      <div class="hidden lg:block"></div>

    </div>
  </div>
</section>
```

**Design Tokens Used:**
- Colors: `bg-white`, `border-black`, `text-black`, `text-neutral-200`, `text-neutral-50`, `text-primary`, `text-gray-500`, `border-gray-200`
- Spacing: `py-8`, `pb-16`, `px-6`, `gap-x-12`, `gap-y-16`, `gap-8`, `gap-4`, `w-16`, `h-16`, `w-8`, `h-8`, `gap-1`, `h-40`, `mb-4`, `p-1.5`, `mb-1`, `mb-2`, `mt-1`
- Typography: `text-21`, `font-bold`, `text-14`, `text-xs`, `uppercase`, `tracking-wide`, `text-18`, `leading-tight`, `text-13`, `text-16`

### Contact Us Callout
- **Category:** CTA Banner
- **Position:** lower page
- **Conversion Function:** lead-gen, direct-response
- **Tags:** contact-info, text-center, large-phone
- **Reusability:** high

**Reconstructed HTML:**
```html
<section class="w-full bg-white py-16 border-t border-gray-200">
  <div class="max-w-3xl mx-auto px-6 text-center">
    <h2 class="text-40 font-font3 font-bold uppercase text-neutral-200 mb-6">CONTACT US</h2>
    <p class="text-16 text-neutral-50 mb-8 leading-relaxed">
      Our Building Science Center would love to get to know you. Give us a call or email and tell us about yourself and your project. Please note that certain resource intensive services are available only for qualifying projects or with certain basis of design specification requirements.
    </p>
    <div class="text-40 font-bold text-primary mb-6">
      1-800-[COMPANY-PHONE]
    </div>
    <div class="flex flex-wrap justify-center gap-8">
      <a href="#" class="flex items-center gap-2 text-primary font-bold uppercase hover:text-neutral-200 transition-colors">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path></svg>
        EMAIL US
      </a>
      <a href="#" class="flex items-center gap-2 text-primary font-bold uppercase hover:text-neutral-200 transition-colors">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path></svg>
        CALL US
      </a>
    </div>
  </div>
</section>
```

**Design Tokens Used:**
- Colors: `bg-white`, `border-gray-200`, `text-neutral-200`, `text-neutral-50`, `text-primary`, `hover:text-neutral-200`
- Spacing: `py-16`, `max-w-3xl`, `px-6`, `mb-6`, `mb-8`, `gap-8`, `gap-2`
- Typography: `text-center`, `text-40`, `font-font3`, `font-bold`, `uppercase`, `text-16`, `leading-relaxed`

### Global Footer
- **Category:** Footer
- **Position:** bottom
- **Conversion Function:** navigation, credibility
- **Tags:** fat-footer, multi-column, social-links, legal
- **Reusability:** high

**Reconstructed HTML:**
```html
<footer class="w-full bg-neutral-400 pt-16 pb-8">
  <div class="max-w-container mx-auto px-6">
    <h2 class="text-28 font-font3 font-bold uppercase text-neutral-200 mb-12">INSULATION</h2>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
      
      <!-- Column 1 -->
      <div>
        <h3 class="text-16 font-bold text-neutral-200 mb-4">Commercial</h3>
        <ul class="space-y-3">
          <li><a href="#" class="text-14 text-neutral-50 hover:text-primary transition-colors">Commercial Home</a></li>
          <li><a href="#" class="text-14 text-neutral-50 hover:text-primary transition-colors">Commercial Products</a></li>
          <li><a href="#" class="text-14 text-neutral-50 hover:text-primary transition-colors">Enclosure Solutions</a></li>
          <li><a href="#" class="text-14 text-neutral-50 hover:text-primary transition-colors">Mechanical Insulation Solutions</a></li>
          <li><a href="#" class="text-14 text-neutral-50 hover:text-primary transition-colors">Find a Commercial Sales Rep</a></li>
        </ul>
      </div>

      <!-- Column 2 -->
      <div>
        <h3 class="text-16 font-bold text-neutral-200 mb-4">Industrial</h3>
        <ul class="space-y-3">
          <li><a href="#" class="text-14 text-neutral-50 hover:text-primary transition-colors">Industrial Home</a></li>
          <li><a href="#" class="text-14 text-neutral-50 hover:text-primary transition-colors">Industrial Products</a></li>
          <li><a href="#" class="text-14 text-neutral-50 hover:text-primary transition-colors">Find a Sales or Service Rep</a></li>
        </ul>
      </div>

      <!-- Column 3 -->
      <div>
        <h3 class="text-16 font-bold text-neutral-200 mb-4">Residential</h3>
        <ul class="space-y-3">
          <li><a href="#" class="text-14 text-neutral-50 hover:text-primary transition-colors">Residential Home</a></li>
          <li><a href="#" class="text-14 text-neutral-50 hover:text-primary transition-colors">Residential Products</a></li>
          <li><a href="#" class="text-14 text-neutral-50 hover:text-primary transition-colors">Find a Professional</a></li>
          <li><a href="#" class="text-14 text-neutral-50 hover:text-primary transition-colors">Find an HVAC Professional</a></li>
          <li><a href="#" class="text-14 text-neutral-50 hover:text-primary transition-colors">Find a Distributor</a></li>
          <li><a href="#" class="text-14 text-neutral-50 hover:text-primary transition-colors">Find a Retail Store</a></li>
        </ul>
      </div>

      <!-- Column 4 & 5 (Socials) -->
      <div class="lg:col-span-2">
        <h3 class="text-16 font-bold text-neutral-200 mb-4">Follow [Company Name]</h3>
        
        <div class="mb-6">
          <h4 class="text-14 font-bold text-neutral-50 mb-2">Commercial & Industrial</h4>
          <div class="flex gap-4">
            <a href="#" class="text-neutral-200 hover:text-primary"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
            <a href="#" class="text-neutral-200 hover:text-primary"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg></a>
            <a href="#" class="text-neutral-200 hover:text-primary"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></a>
            <a href="#" class="text-neutral-200 hover:text-primary"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
            <a href="#" class="text-neutral-200 hover:text-primary"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
          </div>
        </div>

        <div class="mb-6">
          <h4 class="text-14 font-bold text-neutral-50 mb-2">Residential</h4>
          <div class="flex gap-4">
            <a href="#" class="text-neutral-200 hover:text-primary"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
            <a href="#" class="text-neutral-200 hover:text-primary"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69