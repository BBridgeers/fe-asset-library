## Page: Homepage

### Navigation Bar
- **Category:** Header Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** sticky, dropdowns, search, cart, mobile-responsive
- **Reusability:** high

**Reconstructed HTML:**
```html
<nav class="bg-white border-b border-neutral-600 sticky top-0 z-50">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between h-20 items-center">
      <div class="flex-shrink-0 flex items-center">
        <a href="#" class="text-primary-600 font-bold text-2xl tracking-tight">
          [Company Name]
        </a>
      </div>
      <div class="hidden md:flex space-x-8 items-center">
        <div class="relative group">
          <button class="text-neutral-500 hover:text-primary-600 font-medium text-base flex items-center">
            Products
            <svg class="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
          </button>
        </div>
        <div class="relative group">
          <button class="text-neutral-500 hover:text-primary-600 font-medium text-base flex items-center">
            Smart Locks
            <svg class="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
          </button>
        </div>
        <div class="relative group">
          <button class="text-neutral-500 hover:text-primary-600 font-medium text-base flex items-center">
            Style
            <svg class="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
          </button>
        </div>
        <div class="relative group">
          <button class="text-neutral-500 hover:text-primary-600 font-medium text-base flex items-center">
            Support
            <svg class="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
          </button>
        </div>
        <a href="#" class="text-neutral-500 hover:text-primary-600 font-medium text-base">Trade Pros</a>
        <a href="#" class="text-neutral-500 hover:text-primary-600 font-medium text-base">Pin & Tumbler</a>
      </div>
      <div class="flex items-center space-x-4">
        <a href="#" class="hidden md:inline-flex items-center justify-center px-6 py-2 border border-primary-600 text-base font-medium rounded-full text-primary-600 bg-white hover:bg-primary-50 transition-colors">
          Where To Buy
        </a>
        <div class="flex items-center space-x-3">
          <button class="text-neutral-500 hover:text-primary-600 p-2">
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
          </button>
          <button class="text-neutral-500 hover:text-primary-600 p-2">
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
          </button>
          <button class="text-neutral-500 hover:text-primary-600 p-2">
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</nav>
```

**Design Tokens Used:**
- Colors: `bg-white`, `border-neutral-600`, `text-primary-600`, `text-neutral-500`, `hover:text-primary-600`, `border-primary-600`, `hover:bg-primary-50`
- Spacing: `h-20`, `px-4`, `sm:px-6`, `lg:px-8`, `space-x-8`, `space-x-4`, `px-6`, `py-2`, `space-x-3`, `p-2`, `ml-1`
- Typography: `font-bold`, `text-2xl`, `tracking-tight`, `font-medium`, `text-base`

### Hero Carousel
- **Category:** Hero Banner
- **Position:** above fold
- **Conversion Function:** direct-response, education
- **Tags:** carousel, image-background, cta-button
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="relative bg-neutral-100 overflow-hidden h-[500px] md:h-[600px]">
  <div class="absolute inset-0">
    <img src="https://placehold.co/1920x600/e2e8f0/64748b?text=Hero+Image" alt="Smart Lock on Door" class="w-full h-full object-cover" />
  </div>
  <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
    <div class="bg-primary-600/90 backdrop-blur-sm p-8 md:p-12 max-w-lg text-white">
      <h1 class="text-40 font-bold leading-tight mb-4">
        Simplicity <span class="font-normal italic">has arrived.</span>
      </h1>
      <p class="text-18 mb-8">
        [Company Name] upgrades your door with advanced security and smart access.
      </p>
      <a href="#" class="inline-block border border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white hover:text-primary-600 transition-colors">
        Learn More
      </a>
    </div>
  </div>
  
  <!-- Carousel Controls -->
  <button class="absolute left-4 top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white p-2 rounded-full text-neutral-800 transition-colors">
    <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
  </button>
  <button class="absolute right-4 top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white p-2 rounded-full text-neutral-800 transition-colors">
    <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
  </button>
  
  <!-- Indicators -->
  <div class="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
    <button class="w-2.5 h-2.5 rounded-full bg-neutral-800"></button>
    <button class="w-2.5 h-2.5 rounded-full bg-neutral-400"></button>
    <button class="w-2.5 h-2.5 rounded-full bg-neutral-400"></button>
    <button class="w-2.5 h-2.5 rounded-full bg-neutral-400"></button>
    <button class="w-2.5 h-2.5 rounded-full bg-neutral-400"></button>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-neutral-100`, `bg-primary-600/90`, `text-white`, `border-white`, `hover:bg-white`, `hover:text-primary-600`, `bg-white/50`, `text-neutral-800`, `bg-neutral-800`, `bg-neutral-400`
- Spacing: `h-[500px]`, `md:h-[600px]`, `p-8`, `md:p-12`, `mb-4`, `mb-8`, `px-8`, `py-3`, `p-2`, `space-x-2`, `w-2.5`, `h-2.5`
- Typography: `text-40`, `font-bold`, `leading-tight`, `font-normal`, `italic`, `text-18`, `font-medium`

### Category Navigation Bar
- **Category:** Secondary Navigation
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** horizontal-scroll, category-links
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="bg-white border-b border-neutral-600">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex overflow-x-auto py-4 space-x-8 md:justify-center hide-scrollbar">
      <a href="#" class="text-neutral-500 hover:text-primary-600 font-medium whitespace-nowrap">Smart Locks</a>
      <a href="#" class="text-neutral-500 hover:text-primary-600 font-medium whitespace-nowrap">Electronic Locks</a>
      <a href="#" class="text-neutral-500 hover:text-primary-600 font-medium whitespace-nowrap">Door Knobs</a>
      <a href="#" class="text-neutral-500 hover:text-primary-600 font-medium whitespace-nowrap">Door Levers</a>
      <a href="#" class="text-neutral-500 hover:text-primary-600 font-medium whitespace-nowrap">Handlesets</a>
      <a href="#" class="text-neutral-500 hover:text-primary-600 font-medium whitespace-nowrap">Deadbolts</a>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-white`, `border-neutral-600`, `text-neutral-500`, `hover:text-primary-600`
- Spacing: `py-4`, `space-x-8`
- Typography: `font-medium`, `whitespace-nowrap`

### Feature Collection Banner
- **Category:** Promotional Banner
- **Position:** mid page
- **Conversion Function:** education, direct-response
- **Tags:** split-layout, image-text, rounded-corners
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
  <div class="bg-bg2 rounded-r3 overflow-hidden flex flex-col md:flex-row items-center">
    <div class="p-8 md:p-12 md:w-1/2">
      <div class="mb-6">
        <h2 class="text-32 font-bold text-primary-600 mb-2">pin & tumbler</h2>
        <p class="text-sm text-neutral-500 uppercase tracking-widest">A STUDIO BY [Company Name]</p>
      </div>
      <p class="text-18 text-neutral-500 mb-8 leading-relaxed">
        The Aspect Collection is the latest limited release from Pin & Tumbler™, our new design and innovation studio. Crafted for modern interiors that crave quiet impact, The Aspect Collection fuses bold, architectural forms with warmth and ease.
      </p>
      <a href="#" class="inline-block bg-primary-600 text-white px-8 py-3 rounded-full font-medium hover:bg-primary-700 transition-colors">
        Explore Now
      </a>
    </div>
    <div class="md:w-1/2 h-64 md:h-auto self-stretch">
      <img src="https://placehold.co/800x600/e2e8f0/64748b?text=Collection+Image" alt="Modern Door Hardware" class="w-full h-full object-cover" />
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-bg2`, `text-primary-600`, `text-neutral-500`, `bg-primary-600`, `text-white`, `hover:bg-primary-700`
- Spacing: `py-12`, `p-8`, `md:p-12`, `mb-6`, `mb-2`, `mb-8`, `px-8`, `py-3`, `h-64`
- Typography: `text-32`, `font-bold`, `text-sm`, `uppercase`, `tracking-widest`, `text-18`, `leading-relaxed`, `font-medium`
- Radius: `rounded-r3`, `rounded-full`

### Product Carousel Section
- **Category:** Product Grid
- **Position:** mid page
- **Conversion Function:** direct-response
- **Tags:** product-cards, horizontal-scroll, pricing
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
  <h2 class="text-36 text-primary-600 mb-8">Shop Smart Locks</h2>
  
  <div class="flex space-x-6 overflow-x-auto pb-8 hide-scrollbar">
    <!-- Lifestyle Image Card -->
    <div class="flex-none w-80 md:w-96 relative rounded-lg overflow-hidden group">
      <img src="https://placehold.co/400x500/e2e8f0/64748b?text=Lifestyle" alt="Person using smart lock" class="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105" />
      <div class="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
        <a href="#" class="text-white font-medium underline underline-offset-4 hover:text-primary-200">See More</a>
      </div>
    </div>
    
    <!-- Product Card 1 -->
    <div class="flex-none w-72 bg-neutral-400 rounded-lg p-6 flex flex-col relative group">
      <button class="absolute top-4 right-4 text-neutral-500 hover:text-primary-600">
        <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
      </button>
      <div class="h-48 flex items-center justify-center mb-6">
        <img src="https://placehold.co/200x200/f5f5f5/64748b?text=Lock" alt="Smart Lock" class="max-h-full object-contain mix-blend-multiply" />
      </div>
      <div class="mt-auto">
        <h3 class="text-18 font-bold text-neutral-50 mb-1">[Company Name] Encode Plus™ Smart WiFi Deadbolt</h3>
        <p class="text-sm text-neutral-500 mb-4 uppercase tracking-wide">CENTURY TRIM</p>
        <div class="flex justify-between items-end">
          <p class="text-neutral-500">From <span class="font-bold text-neutral-50">$329</span></p>
          <div class="flex space-x-1">
            <div class="w-4 h-4 rounded-full bg-neutral-800 border border-neutral-600"></div>
            <div class="w-4 h-4 rounded-full bg-black border border-neutral-600 ring-1 ring-primary-600 ring-offset-1"></div>
            <div class="w-4 h-4 rounded-full bg-neutral-400 border border-neutral-600"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Product Card 2 -->
    <div class="flex-none w-72 bg-neutral-400 rounded-lg p-6 flex flex-col relative group">
      <button class="absolute top-4 right-4 text-neutral-500 hover:text-primary-600">
        <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
      </button>
      <div class="h-48 flex items-center justify-center mb-6">
        <img src="https://placehold.co/200x200/f5f5f5/64748b?text=Lock" alt="Smart Lock" class="max-h-full object-contain mix-blend-multiply" />
      </div>
      <div class="mt-auto">
        <h3 class="text-18 font-bold text-neutral-50 mb-1">[Company Name] Encode Plus™ Smart WiFi Deadbolt</h3>
        <p class="text-sm text-neutral-500 mb-4 uppercase tracking-wide">CAMELOT TRIM</p>
        <div class="flex justify-between items-end">
          <p class="text-neutral-500">From <span class="font-bold text-neutral-50">$329</span></p>
          <div class="flex space-x-1">
            <div class="w-4 h-4 rounded-full bg-neutral-800 border border-neutral-600"></div>
            <div class="w-4 h-4 rounded-full bg-black border border-neutral-600"></div>
            <div class="w-4 h-4 rounded-full bg-neutral-400 border border-neutral-600"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `text-primary-600`, `bg-neutral-400`, `text-neutral-500`, `hover:text-primary-600`, `text-neutral-50`, `bg-neutral-800`, `border-neutral-600`, `bg-black`, `ring-primary-600`, `text-white`, `hover:text-primary-200`
- Spacing: `py-12`, `mb-8`, `space-x-6`, `pb-8`, `w-80`, `md:w-96`, `p-6`, `w-72`, `top-4`, `right-4`, `h-48`, `mb-6`, `mb-1`, `mb-4`, `space-x-1`, `w-4`, `h-4`
- Typography: `text-36`, `font-medium`, `underline`, `underline-offset-4`, `text-18`, `font-bold`, `text-sm`, `uppercase`, `tracking-wide`
- Radius: `rounded-lg`, `rounded-full`

### Filter & Display Section
- **Category:** Interactive Filter
- **Position:** mid page
- **Conversion Function:** navigation, education
- **Tags:** dropdown-filters, visual-selector
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="bg-neutral-400 py-16">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h2 class="text-32 font-medium mb-8">Shop our best sellers by <span class="font-bold italic">finish.</span></h2>
    
    <div class="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
      <div class="relative w-full sm:w-64">
        <select class="w-full appearance-none bg-white border border-neutral-600 text-neutral-50 py-3 px-4 pr-8 rounded focus:outline-none focus:ring-1 focus:ring-primary-600">
          <option>Matte Black</option>
          <option>Satin Nickel</option>
          <option>Aged Bronze</option>
        </select>
        <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-neutral-500">
          <svg class="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
        </div>
      </div>
      
      <div class="relative w-full sm:w-64">
        <select class="w-full appearance-none bg-white border border-neutral-600 text-neutral-50 py-3 px-4 pr-8 rounded focus:outline-none focus:ring-1 focus:ring-primary-600">
          <option>Levers</option>
          <option>Knobs</option>
          <option>Deadbolts</option>
        </select>
        <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-neutral-500">
          <svg class="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
        </div>
      </div>
    </div>

    <div class="flex items-center justify-center space-x-8">
      <button class="text-neutral-500 hover:text-primary-600">
        <svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 19l-7-7 7-7"></path></svg>
      </button>
      
      <div class="flex space-x-8 items-end">
        <img src="https://placehold.co/100x100/f5f5f5/64748b?text=Lever" alt="Lever" class="h-16 object-contain opacity-50" />
        <img src="https://placehold.co/120x120/f5f5f5/64748b?text=Lever" alt="Lever" class="h-20 object-contain opacity-75" />
        <div class="text-center">
          <img src="https://placehold.co/200x200/f5f5f5/64748b?text=Lever" alt="Lever" class="h-32 object-contain mb-4" />
          <p class="text-sm font-bold text-neutral-50">Accent Lever Hall & Closet Lock with Camelot Trim</p>
          <p class="text-xs text-neutral-500">with Camelot Trim</p>
        </div>
        <img src="https://placehold.co/120x120/f5f5f5/64748b?text=Lever" alt="Lever" class="h-20 object-contain opacity-75" />
        <img src="https://placehold.co/100x100/f5f5f5/64748b?text=Lever" alt="Lever" class="h-16 object-contain opacity-50" />
      </div>

      <button class="text-neutral-500 hover:text-primary-600">
        <svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5l7 7-7 7"></path></svg>
      </button>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-neutral-400`, `bg-white`, `border-neutral-600`, `text-neutral-50`, `focus:ring-primary-600`, `text-neutral-500`, `hover:text-primary-600`
- Spacing: `py-16`, `mb-8`, `space-y-4`, `sm:space-y-0`, `sm:space-x-4`, `mb-12`, `w-full`, `sm:w-64`, `py-3`, `px-4`, `pr-8`, `px-2`, `space-x-8`, `h-16`, `h-20`, `h-32`, `mb-4`
- Typography: `text-32`, `font-medium`, `font-bold`, `italic`, `text-sm`, `text-xs`
- Radius: `rounded`

### Quiz Callout Banner
- **Category:** Interactive CTA
- **Position:** mid page
- **Conversion Function:** lead-gen, education
- **Tags:** split-layout, illustration, rounded-corners
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
  <div class="bg-neutral-400 rounded-r3 overflow-hidden flex flex-col md:flex-row items-center relative">
    <div class="p-8 md:p-12 md:w-1/2 z-10">
      <h2 class="text-36 font-medium text-neutral-50 mb-4 leading-tight">
        Which <span class="font-bold italic">smart lock</span> is right for my home?
      </h2>
      <p class="text-18 text-neutral-500 mb-8">
        You're just a few clicks away from finding your perfect match.
      </p>
      <a href="#" class="inline-block border border-primary-600 text-primary-600 px-8 py-3 rounded-full font-medium hover:bg-primary-50 transition-colors bg-white">
        Take the Quiz
      </a>
    </div>
    <div class="md:w-1/2 h-64 md:h-auto md:absolute md:right-0 md:top-0 md:bottom-0">
      <img src="https://placehold.co/800x600/e2e8f0/64748b?text=Smart+Watch+Unlock" alt="Unlocking door with smartwatch" class="w-full h-full object-cover object-right" />
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-neutral-400`, `text-neutral-50`, `text-neutral-500`, `border-primary-600`, `text-primary-600`, `hover:bg-primary-50`, `bg-white`
- Spacing: `py-12`, `p-8`, `md:p-12`, `mb-4`, `mb-8`, `px-8`, `py-3`, `h-64`
- Typography: `text-36`, `font-medium`, `leading-tight`, `font-bold`, `italic`, `text-18`
- Radius: `rounded-r3`, `rounded-full`

### Support Grid Section
- **Category:** Navigation Grid
- **Position:** lower page
- **Conversion Function:** support, navigation
- **Tags:** grid, large-buttons, icon-cards
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
  <h2 class="text-36 text-primary-600 text-center mb-12">
    Support made <span class="font-bold italic">simple.</span>
  </h2>
  
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
    <a href="#" class="bg-bg4 text-white p-12 text-center rounded hover:bg-primary-700 transition-colors flex flex-col items-center justify-center min-h-[200px]">
      <h3 class="text-24 font-medium">How to & Installation Center</h3>
    </a>
    
    <a href="#" class="bg-primary-600 text-white p-12 text-center rounded hover:bg-primary-700 transition-colors flex flex-col items-center justify-center min-h-[200px]">
      <h3 class="text-24 font-medium">Frequently Asked Questions</h3>
    </a>
    
    <a href="#" class="bg-neutral-800 text-white p-12 text-center rounded hover:bg-neutral-900 transition-colors flex flex-col items-center justify-center min-h-[200px]">
      <h3 class="text-24 font-medium">Warranty Information</h3>
    </a>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `text-primary-600`, `bg-bg4`, `text-white`, `hover:bg-primary-700`, `bg-primary-600`, `bg-neutral-800`, `hover:bg-neutral-900`
- Spacing: `py-16`, `mb-12`, `gap-6`, `p-12`, `min-h-[200px]`
- Typography: `text-36`, `font-bold`, `italic`, `text-24`, `font-medium`
- Radius: `rounded`

### Blog/Inspiration Section
- **Category:** Content Grid
- **Position:** lower page
- **Conversion Function:** education, engagement
- **Tags:** image-cards, blog-preview
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
  <h2 class="text-36 text-primary-600 text-center mb-12">
    Design and <span class="font-bold italic">inspiration.</span>
  </h2>
  
  <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
    <!-- Article 1 -->
    <div class="bg-neutral-400 rounded-lg overflow-hidden flex flex-col">
      <div class="p-8 text-center flex-grow flex flex-col justify-center items-center">
        <h3 class="text-24 text-neutral-50 mb-6">The ultimate guide on how to make a smart home.</h3>
        <a href="#" class="inline-block border border-neutral-500 text-neutral-50 px-6 py-2 rounded-full text-sm font-medium hover:bg-neutral-50 hover:text-white transition-colors">
          Read More
        </a>
      </div>
      <img src="https://placehold.co/600x400/e2e8f0/64748b?text=Smart+Home" alt="Man in kitchen with smart speaker" class="w-full h-64 object-cover" />
    </div>
    
    <!-- Article 2 -->
    <div class="bg-neutral-400 rounded-lg overflow-hidden flex flex-col">
      <div class="p-8 text-center flex-grow flex flex-col justify-center items-center">
        <h3 class="text-24 text-neutral-50 mb-6">Natural materials to weave into your home decor.</h3>
        <a href="#" class="inline-block border border-neutral-500 text-neutral-50 px-6 py-2 rounded-full text-sm font-medium hover:bg-neutral-50 hover:text-white transition-colors">
          Read More
        </a>
      </div>
      <img src="https://placehold.co/600x400/e2e8f0/64748b?text=Home+Decor" alt="Natural home decor elements" class="w-full h-64 object-cover" />
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `text-primary-600`, `bg-neutral-400`, `text-neutral-50`, `border-neutral-500`, `hover:bg-neutral-50`, `hover:text-white`
- Spacing: `py-16`, `mb-12`, `gap-8`, `p-8`, `mb-6`, `px-6`, `py-2`, `h-64`
- Typography: `text-36`, `font-bold`, `italic`, `text-24`, `text-sm`, `font-medium`
- Radius: `rounded-lg`, `rounded-full`

### Newsletter Signup
- **Category:** Lead Generation
- **Position:** above footer
- **Conversion Function:** lead-gen
- **Tags:** form, email-capture, split-layout
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="bg-neutral-400 py-16 border-t border-neutral-600">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex flex-col md:flex-row md:items-start md:space-x-12">
      <div class="md:w-1/2 mb-8 md:mb-0">
        <h2 class="text-36 text-primary-600 mb-4">Unlock the latest</h2>
        <p class="text-16 text-neutral-500">
          Never miss a beat - get product updates, promotions, style trends and security tips sent right to your inbox. You may unsubscribe at any time by following the instructions in our privacy statement.
        </p>
      </div>
      
      <div class="md:w-1/2 md:border-l md:border-neutral-600 md:pl-12">
        <form class="space-y-4">
          <div>
            <input type="email" placeholder="Email Address*" class="w-full border border-neutral-600 px-4 py-3 rounded focus:outline-none focus:ring-1 focus:ring-primary-600 bg-white text-neutral-50" required>
          </div>
          <p class="text-xs text-neutral-500 leading-relaxed">
            By clicking Sign Up, you agree to receive emails from [Company Name]. You also acknowledge that you have read our <a href="#" class="text-primary-600 underline">Privacy Statement</a> and agree to the <a href="#" class="text-primary-600 underline">Terms of Use</a>. You may unsubscribe at any time by clicking the link listed at the bottom of our emails or by following the instructions in our Privacy Statement.
          </p>
          <button type="submit" class="bg-primary-600 text-white px-8 py-3 rounded-full font-medium hover:bg-primary-700 transition-colors">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-neutral-400`, `border-neutral-600`, `text-primary-600`, `text-neutral-500`, `bg-white`, `text-neutral-50`, `focus:ring-primary-600`, `text-white`, `hover:bg-primary-700`
- Spacing: `py-16`, `md:space-x-12`, `mb-8`, `md:mb-0`, `mb-4`, `md:pl-12`, `space-y-4`, `px-4`, `py-3`, `px-8`
- Typography: `text-36`, `text-16`, `text-xs`, `leading-relaxed`, `underline`, `font-medium`
- Radius: `rounded`, `rounded-full`

### Footer
- **Category:** Global Footer
- **Position:** bottom
- **Conversion Function:** navigation, credibility
- **Tags:** multi-column, dark-theme, social-links
- **Reusability:** high

**Reconstructed HTML:**
```html
<footer class="bg-bg4 text-white pt-16 pb-8">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
      
      <div>
        <h4 class="text-sm font-bold uppercase tracking-wider mb-6">All Products</h4>
        <ul class="space-y-3 text-sm text-neutral-600">
          <li><a href="#" class="hover:text-white transition-colors">Deadbolts</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Door Knobs</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Door Levers</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Electronic Locks</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Handlesets</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Keyed Entry Combo packs</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Smart Locks</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Pin & Tumbler Studio</a></li>
        </ul>
      </div>

      <div>
        <h4 class="text-sm font-bold uppercase tracking-wider mb-6">All Smart Locks</h4>
        <ul class="space-y-3 text-sm text-neutral-600">
          <li><a href="#" class="hover:text-white transition-colors">[Company Name] Sense Pro</a></li>
          <li><a href="#" class="hover:text-white transition-colors">[Company Name] Encode Plus</a></li>
          <li><a href="#" class="hover:text-white transition-colors">[Company Name] Encode</a></li>
          <li><a href="#" class="hover:text-white transition-colors">[Company Name] Encode Lever</a></li>
          <li><a href="#" class="hover:text-white transition-colors">[Company Name] Arrive</a></li>
          <li><a href="#" class="hover:text-white transition-colors">[Company Name] Connect</a></li>
          <li><a href="#" class="hover:text-white transition-colors">[Company Name] Smart Locks Works With</a></li>
          <li><a href="#" class="hover:text-white transition-colors">[Company Name] Home App</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Get Help Deciding</a></li>
        </ul>
      </div>

      <div>
        <h4 class="text-sm font-bold uppercase tracking-wider mb-6">Style Overview</h4>
        <ul class="space-y-3 text-sm text-neutral-600">
          <li><a href="#" class="hover:text-white transition-colors">Contemporary</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Traditional</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Transitional</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Design & Inspiration</a></li>
          <li><a href="#" class="hover:text-white transition-colors">[Company Name] Custom</a></li>
        </ul>
      </div>

      <div>
        <h4 class="text-sm font-bold uppercase tracking-wider mb-6">All Support</h4>
        <ul class="space-y-3 text-sm text-neutral-600">
          <li><a href="#" class="hover:text-white transition-colors">How to Program your [Company Name] Lock</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Manuals & Guides</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Video Tutorials</a></li>
          <li><a href="#" class="hover:text-white transition-colors">FAQs</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Shipping and Returns</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Warranty</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Contact [Company Name] Residential</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Understanding Security Grades</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Product Registration</a></li>
        </ul>
      </div>

      <div>
        <h4 class="text-sm font-bold uppercase tracking-wider mb-6">About Us</h4>
        <ul class="space-y-3 text-sm text-neutral-600 mb-8">
          <li><a href="#" class="hover:text-white transition-colors">Blog</a></li>
          <li><a href="#" class="hover:text-white transition-colors">News & Events</a></li>
          <li><a href="#" class="hover:text-white transition-colors">Media Coverage</a></li>
        </ul>
        
        <h4 class="text-sm font-bold uppercase tracking-wider mb-6">Trade Pros</h4>
        <a href="#" class="inline-block bg-primary-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-primary-700 transition-colors">
          Where To Buy
        </a>
      </div>
    </div>

    <div class="border-t border-neutral-600/30 pt-8 flex flex-col md:flex-row justify-between items-center">
      <div class="text-xs text-neutral-600 mb-4 md:mb-0 space-y-2">
        <div class="flex space-x-4">
          <a href="#" class="hover:text-white transition-colors">Terms of Use</a>
          <span class="text-neutral-600">|</span>
          <a href="#" class="hover:text-white transition-colors">Terms of Purchase</a>
          <span class="text-neutral-600">|</span>
          <a href="#" class="hover:text-white transition-colors">Privacy Statement</a>
          <span class="text-neutral-600">|</span>
          <a href="#" class="hover:text-white transition-colors">Cookie Policy</a>
          <span class="text-neutral-600">|</span>
          <a href="#" class="hover:text-white transition-colors">Vulnerability Disclosure</a>
        </div>
        <p>[Company Name]® is an Allegion™ company.</p>
        <p>© 2026 [Company Name], All Rights Reserved</p>
      </div>
      
      <div class="flex items-center space-x-6">
        <div class="flex space-x-4">
          <a href="#" class="text-neutral-600 hover:text-white transition-colors">
            <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </a>
          <a href="#" class="text-neutral-600 hover:text-white transition-colors">
            <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
          </a>
          <a href="#" class="text-neutral-600 hover:text-white transition-colors">
            <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.951-7.252 4.168 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.592 0 12.017 0z"/></svg>
          </a>
          <a href="#" class="text-neutral-600 hover:text-white transition-colors">
            <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
          </a>
        </div>
        <img src="https://placehold.co/150x50/003767/ffffff?text=Allegion+Logo" alt="Allegion Logo" class="h-8" />
      </div>
    </div>
  </div>
</footer>
```

**Design Tokens Used:**
- Colors: `bg-bg4`, `text-white`, `text-neutral-600`, `hover:text-white`, `bg-primary-600`, `hover:bg-primary-700`, `border-neutral-600/30`
- Spacing: `pt-16`, `pb-8`, `gap-8`, `mb-16`, `mb-6`, `space-y-3`, `mb-8`, `px-6`, `py-2`, `pt-8`, `mb-4`, `md:mb-0`, `space-y-2`, `space-x-4`, `space-x-6`, `h-5`, `w-5`, `h-8`
- Typography: `text-sm`, `font-bold`, `uppercase`, `tracking-wider`, `font-medium`, `text-xs`

## Page: Deadbolts Category

### Category Header
- **Category:** Page Header
- **Position:** above fold
- **Conversion Function:** education
- **Tags:** text-heavy, split-layout
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col md:flex-row items-center">
  <div class="md:w-1/2 pr-8 mb-8 md:mb-0">
    <h1 class="text-40 font-medium mb-6">Deadbolts</h1>
    <p class="text-18 text-neutral-500 leading-relaxed">
      With advanced security features, premium metal construction and an industry-leading 1-inch deadbolt lock, [Company Name] mechanical and electronic deadbolts are made to give you peace of mind. Explore deadbolt finishes, styles and functions below.
    </p>
  </div>
  <div class="md:w-1/2">
    <img src="https://placehold.co/800x500/e2e8f0/64748b?text=Deadbolt+on+Door" alt="Brass deadbolt on a glass door" class="w-full h-auto object-cover rounded" />
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `text-neutral-500`
- Spacing: `py-16`, `pr-8`, `mb-8`, `md:mb-0`, `mb-6`
- Typography: `text-40`, `font-medium`, `text-18`, `leading-relaxed`
- Radius: `rounded`

### Subcategory Tabs
- **Category:** Navigation Tabs
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** horizontal-tabs, descriptive-tabs
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="bg-neutral-400 border-b border-neutral-600">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex flex-col md:flex-row">
      <button class="flex-1 py-6 px-4 text-center border-b-4 border-primary-600 bg-white">
        <h3 class="text-16 font-bold mb-2">Mechanical Deadbolts</h3>
        <p class="text-sm text-neutral-500">Traditional keyed mechanical deadbolts: single cylinder, double cylinder, one-sided and more.</p>
      </button>
      <button class="flex-1 py-6 px-4 text-center border-b-4 border-transparent hover:bg-white/50 transition-colors">
        <h3 class="text-16 font-bold mb-2">Electronic Deadbolts</h3>
        <p class="text-sm text-neutral-500">Keypad or touchscreen electronic door locks for keyless access with programmable codes.</p>
      </button>
      <button class="flex-1 py-6 px-4 text-center border-b-4 border-transparent hover:bg-white/50 transition-colors">
        <h3 class="text-16 font-bold mb-2">Smart Deadbolts</h3>
        <p class="text-sm text-neutral-500">Connected deadbolts designed to work with various smart home technologies.</p>
      </button>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-neutral-400`, `border-neutral-600`, `border-primary-600`, `bg-white`, `text-neutral-500`, `border-transparent`, `hover:bg-white/50`
- Spacing: `py-6`, `px-4`, `mb-2`
- Typography: `text-16`, `font-bold`, `text-sm`

### Product Grid (Simple)
- **Category:** Product Grid
- **Position:** mid page
- **Conversion Function:** direct-response
- **Tags:** grid, minimal-cards, image-focused
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
  <div class="flex justify-between items-center mb-8">
    <p class="text-sm text-neutral-500">Available Designs in this Finish</p>
    <div class="relative w-64">
      <select class="w-full appearance-none bg-white border border-neutral-600 text-neutral-50 py-2 px-4 pr-8 rounded focus:outline-none focus:ring-1 focus:ring-primary-600">
        <option>Satin Nickel</option>
      </select>
      <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-neutral-500">
        <svg class="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
      </div>
    </div>
  </div>

  <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
    <!-- Item 1 -->
    <div class="bg-neutral-400 rounded p-6 flex flex-col items-center text-center hover:shadow-md transition-shadow">
      <img src="https://placehold.co/150x200/f5f5f5/64748b?text=Deadbolt" alt="Addison Trim" class="h-32 object-contain mb-6 mix-blend-multiply" />
      <h4 class="text-16 font-bold mb-1">Single Cylinder Deadbolt</h4>
      <p class="text-xs text-neutral-500 uppercase tracking-wide">ADDISON TRIM</p>
    </div>
    
    <!-- Item 2 -->
    <div class="bg-neutral-400 rounded p-6 flex flex-col items-center text-center hover:shadow-md transition-shadow">
      <img src="https://placehold.co/150x200/f5f5f5/64748b?text=Deadbolt" alt="Brookshire Trim" class="h-32 object-contain mb-6 mix-blend-multiply" />
      <h4 class="text-16 font-bold mb-1">Single Cylinder Deadbolt</h4>
      <p class="text-xs text-neutral-500 uppercase tracking-wide">BROOKSHIRE TRIM</p>
    </div>

    <!-- Item 3 -->
    <div class="bg-neutral-400 rounded p-6 flex flex-col items-center text-center hover:shadow-md transition-shadow">
      <img src="https://placehold.co/150x200/f5f5f5/64748b?text=Deadbolt" alt="Camelot Trim" class="h-32 object-contain mb-6 mix-blend-multiply" />
      <h4 class="text-16 font-bold mb-1">Single Cylinder Deadbolt</h4>
      <p class="text-xs text-neutral-500 uppercase tracking-wide">CAMELOT TRIM</p>
    </div>

    <!-- Item 4 -->
    <div class="bg-neutral-400 rounded p-6 flex flex-col items-center text-center hover:shadow-md transition-shadow">
      <img src="https://placehold.co/150x200/f5f5f5/64748b?text=Deadbolt" alt="Century Trim" class="h-32 object-contain mb-6 mix-blend-multiply" />
      <h4 class="text-16 font-bold mb-1">Single Cylinder Deadbolt</h4>
      <p class="text-xs text-neutral-500 uppercase tracking-wide">CENTURY TRIM</p>
    </div>
    
    <!-- View All Card -->
    <a href="#" class="bg-white border border-neutral-600 rounded p-6 flex flex-col items-center justify-center text-center hover:border-primary-600 transition-colors min-h-[250px]">
      <span class="text-16 font-bold text-primary-600 underline underline-offset-4">Shop All Mechanical Deadbolts</span>
    </a>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `text-neutral-500`, `bg-white`, `border