```html
## Page: Home

### Hero Banner
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** direct-response
- **Tags:** hero, full-width, image-background, cta
- **Reusability:** high

**Reconstructed HTML:**
```html
<section class="relative w-full h-[600px] bg-neutral-900 flex items-center justify-center overflow-hidden">
  <!-- Background Image Placeholder -->
  <div class="absolute inset-0 bg-cover bg-center opacity-50" style="background-image: url('https://placehold.co/1920x600/1a1a1a/333333?text=Hero+Image');"></div>
  
  <div class="relative z-10 text-center px-4 max-w-4xl mx-auto">
    <h1 class="text-60 font-sans font-extrabold text-neutral-100 mb-4 tracking-[-3px] leading-[62.4px] uppercase">
      [New Product Name]<br>
      [Product Category]
    </h1>
    <p class="text-19 font-sans font-semibold text-neutral-100 mb-8 leading-[26.6px]">
      [Value Proposition Statement]. [Secondary Benefit].
    </p>
    <a href="#" class="inline-block bg-primary hover:bg-primary-600 text-neutral-100 font-sans font-bold text-16 py-3 px-8 transition-colors uppercase tracking-wider">
      Shop Now
    </a>
  </div>
  
  <!-- Carousel Indicators -->
  <div class="absolute bottom-6 left-0 right-0 flex justify-center space-x-2">
    <button class="w-3 h-3 rounded-full bg-neutral-100 opacity-100" aria-label="Slide 1"></button>
    <button class="w-3 h-3 rounded-full bg-neutral-100 opacity-50 hover:opacity-100 transition-opacity" aria-label="Slide 2"></button>
    <button class="w-3 h-3 rounded-full bg-neutral-100 opacity-50 hover:opacity-100 transition-opacity" aria-label="Slide 3"></button>
    <button class="w-3 h-3 rounded-full bg-neutral-100 opacity-50 hover:opacity-100 transition-opacity" aria-label="Slide 4"></button>
  </div>
</section>
```

**Design Tokens Used:**
- Colors: `bg-neutral-900`, `text-neutral-100`, `bg-primary`, `hover:bg-primary-600`
- Spacing: `h-[600px]`, `px-4`, `max-w-4xl`, `mx-auto`, `mb-4`, `mb-8`, `py-3`, `px-8`, `bottom-6`, `space-x-2`, `w-3`, `h-3`
- Typography: `text-60`, `font-sans`, `font-extrabold`, `tracking-[-3px]`, `leading-[62.4px]`, `uppercase`, `text-19`, `font-semibold`, `leading-[26.6px]`, `text-16`, `font-bold`, `tracking-wider`

### Category Navigation Grid
- **Category:** Navigation Grid
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** grid, icons, categories, quick-links
- **Reusability:** high

**Reconstructed HTML:**
```html
<section class="bg-neutral-500 py-12 border-b border-neutral-400">
  <div class="max-w-7xl mx-auto px-4">
    <div class="text-center mb-8">
      <h2 class="text-24 font-sans font-bold text-neutral-50 inline-block">Ready to browse?</h2>
      <span class="text-16 font-sans text-neutral-300 ml-2">Select a [Product Type] category below.</span>
    </div>
    
    <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
      <!-- Category Item 1 -->
      <a href="#" class="flex flex-col items-center justify-center p-4 bg-background hover:shadow-sm transition-shadow border border-transparent hover:border-neutral-400 group">
        <div class="w-16 h-16 mb-3 bg-neutral-600 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
          <!-- Icon Placeholder -->
          <svg class="w-8 h-8 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
        </div>
        <span class="text-14 font-sans text-neutral-50 text-center leading-tight">[Category 1]</span>
      </a>
      
      <!-- Category Item 2 -->
      <a href="#" class="flex flex-col items-center justify-center p-4 bg-background hover:shadow-sm transition-shadow border border-transparent hover:border-neutral-400 group">
        <div class="w-16 h-16 mb-3 bg-neutral-600 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
          <svg class="w-8 h-8 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z"></path></svg>
        </div>
        <span class="text-14 font-sans text-neutral-50 text-center leading-tight">[Category 2]</span>
      </a>

      <!-- Category Item 3 -->
      <a href="#" class="flex flex-col items-center justify-center p-4 bg-background hover:shadow-sm transition-shadow border border-transparent hover:border-neutral-400 group">
        <div class="w-16 h-16 mb-3 bg-neutral-600 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
          <svg class="w-8 h-8 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"></path></svg>
        </div>
        <span class="text-14 font-sans text-neutral-50 text-center leading-tight">[Category 3]</span>
      </a>

      <!-- Category Item 4 -->
      <a href="#" class="flex flex-col items-center justify-center p-4 bg-background hover:shadow-sm transition-shadow border border-transparent hover:border-neutral-400 group">
        <div class="w-16 h-16 mb-3 bg-neutral-600 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
          <svg class="w-8 h-8 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"></path></svg>
        </div>
        <span class="text-14 font-sans text-neutral-50 text-center leading-tight">[Category 4]</span>
      </a>
      
      <!-- Repeat for other categories... -->
      <a href="#" class="flex flex-col items-center justify-center p-4 bg-background hover:shadow-sm transition-shadow border border-transparent hover:border-neutral-400 group">
        <div class="w-16 h-16 mb-3 bg-neutral-600 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
          <svg class="w-8 h-8 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
        </div>
        <span class="text-14 font-sans text-neutral-50 text-center leading-tight">[Category 5]</span>
      </a>
      
      <a href="#" class="flex flex-col items-center justify-center p-4 bg-background hover:shadow-sm transition-shadow border border-transparent hover:border-neutral-400 group">
        <div class="w-16 h-16 mb-3 bg-neutral-600 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
          <svg class="w-8 h-8 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
        </div>
        <span class="text-14 font-sans text-neutral-50 text-center leading-tight">[Category 6]</span>
      </a>
      
      <a href="#" class="flex flex-col items-center justify-center p-4 bg-background hover:shadow-sm transition-shadow border border-transparent hover:border-neutral-400 group">
        <div class="w-16 h-16 mb-3 bg-neutral-600 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
          <svg class="w-8 h-8 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
        </div>
        <span class="text-14 font-sans text-neutral-50 text-center leading-tight">[Category 7]</span>
      </a>
      
      <a href="#" class="flex flex-col items-center justify-center p-4 bg-background hover:shadow-sm transition-shadow border border-transparent hover:border-neutral-400 group">
        <div class="w-16 h-16 mb-3 bg-neutral-600 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
          <svg class="w-8 h-8 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
        </div>
        <span class="text-14 font-sans text-neutral-50 text-center leading-tight">[Category 8]</span>
      </a>
    </div>
  </div>
</section>
```

**Design Tokens Used:**
- Colors: `bg-neutral-500`, `border-neutral-400`, `text-neutral-50`, `text-neutral-300`, `bg-background`, `bg-neutral-600`
- Spacing: `py-12`, `max-w-7xl`, `mx-auto`, `px-4`, `mb-8`, `ml-2`, `grid`, `gap-4`, `p-4`, `w-16`, `h-16`, `mb-3`, `w-8`, `h-8`
- Typography: `text-24`, `font-sans`, `font-bold`, `text-16`, `text-14`, `leading-tight`

### Feature Mosaic
- **Category:** Feature Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** mosaic, image-grid, features, hover-effects
- **Reusability:** medium

**Reconstructed HTML:**
```html
<section class="py-16 bg-background">
  <div class="max-w-7xl mx-auto px-4">
    <div class="text-center mb-12">
      <h2 class="text-40 font-sans font-extrabold text-neutral-50 mb-4 tracking-[-2px] leading-[41.6px]">[Years] Years of Innovation</h2>
      <p class="text-18 font-sans text-neutral-300">[Brand Promise Statement]. Explore a world of innovations.</p>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <!-- Large Feature (Spans 2 rows on desktop) -->
      <div class="relative group overflow-hidden md:row-span-2 lg:col-span-1 bg-neutral-900 min-h-[400px] md:min-h-full">
        <div class="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style="background-image: url('https://placehold.co/600x800/27455c/ffffff?text=Feature+1');"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-neutral-50/80 to-transparent"></div>
        <div class="absolute bottom-0 left-0 p-8 w-full">
          <h3 class="text-28 font-sans font-bold text-neutral-100 mb-2 leading-tight">[Feature Headline 1]</h3>
          <p class="text-16 font-sans text-neutral-100 opacity-90">[Feature Subtext 1]</p>
        </div>
      </div>
      
      <!-- Top Right Feature -->
      <div class="relative group overflow-hidden bg-neutral-900 min-h-[250px]">
        <div class="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style="background-image: url('https://placehold.co/600x400/3860be/ffffff?text=Feature+2');"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-neutral-50/80 to-transparent"></div>
        <div class="absolute bottom-0 left-0 p-6 w-full">
          <h3 class="text-24 font-sans font-bold text-neutral-100 mb-1 leading-tight">[Feature Headline 2]</h3>
          <p class="text-14 font-sans text-neutral-100 opacity-90">[Feature Subtext 2]</p>
        </div>
      </div>
      
      <!-- Top Far Right Feature -->
      <div class="relative group overflow-hidden bg-neutral-900 min-h-[250px]">
        <div class="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style="background-image: url('https://placehold.co/600x400/1a1a1a/ffffff?text=Feature+3');"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-neutral-50/80 to-transparent"></div>
        <div class="absolute bottom-0 left-0 p-6 w-full">
          <h3 class="text-24 font-sans font-bold text-neutral-100 mb-1 leading-tight">[Feature Headline 3]</h3>
          <p class="text-14 font-sans text-neutral-100 opacity-90">[Feature Subtext 3]</p>
        </div>
      </div>
      
      <!-- Bottom Right Feature -->
      <div class="relative group overflow-hidden bg-neutral-900 min-h-[250px]">
        <div class="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style="background-image: url('https://placehold.co/600x400/555555/ffffff?text=Feature+4');"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-neutral-50/80 to-transparent"></div>
        <div class="absolute bottom-0 left-0 p-6 w-full">
          <h3 class="text-24 font-sans font-bold text-neutral-100 mb-1 leading-tight">[Feature Headline 4]</h3>
          <p class="text-14 font-sans text-neutral-100 opacity-90">[Feature Subtext 4]</p>
        </div>
      </div>
      
      <!-- Bottom Far Right Feature -->
      <div class="relative group overflow-hidden bg-neutral-900 min-h-[250px]">
        <div class="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style="background-image: url('https://placehold.co/600x400/d90114/ffffff?text=Feature+5');"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-neutral-50/80 to-transparent"></div>
        <div class="absolute bottom-0 left-0 p-6 w-full">
          <h3 class="text-24 font-sans font-bold text-neutral-100 mb-1 leading-tight">[Feature Headline 5]</h3>
          <p class="text-14 font-sans text-neutral-100 opacity-90">[Feature Subtext 5]</p>
        </div>
      </div>
    </div>
  </div>
</section>
```

**Design Tokens Used:**
- Colors: `bg-background`, `text-neutral-50`, `text-neutral-300`, `bg-neutral-900`, `text-neutral-100`
- Spacing: `py-16`, `max-w-7xl`, `mx-auto`, `px-4`, `mb-12`, `mb-4`, `grid`, `gap-4`, `p-8`, `p-6`, `mb-2`, `mb-1`
- Typography: `text-40`, `font-sans`, `font-extrabold`, `tracking-[-2px]`, `leading-[41.6px]`, `text-18`, `text-28`, `font-bold`, `leading-tight`, `text-16`, `text-24`, `text-14`

### Persona Selector
- **Category:** Interactive Content
- **Position:** mid page
- **Conversion Function:** segmentation
- **Tags:** persona, tabs, dynamic-content, image-background
- **Reusability:** medium

**Reconstructed HTML:**
```html
<section class="py-16 bg-background">
  <div class="max-w-7xl mx-auto px-4">
    <div class="text-center mb-12">
      <h2 class="text-40 font-sans font-extrabold text-neutral-50 mb-4 tracking-[-2px] leading-[41.6px]">Innovations for Your Life Experiences</h2>
      <p class="text-18 font-sans text-neutral-300">[Brand Name] protects you during life's ups and downs.</p>
    </div>
    
    <div class="relative bg-neutral-500 rounded-sm overflow-hidden">
      <!-- Dynamic Background Image -->
      <div class="absolute inset-0 bg-cover bg-center opacity-40" style="background-image: url('https://placehold.co/1200x600/e6e6e6/555555?text=Persona+Background');"></div>
      
      <div class="relative z-10 p-8 md:p-16 max-w-2xl">
        <h3 class="text-38 font-sans font-extrabold text-neutral-50 mb-6 tracking-[-1.9px]">"I'm a [Persona Type]."</h3>
        <p class="text-16 font-sans text-neutral-300 mb-8 leading-relaxed">
          With [Brand Name]'s selection of lock products and innovative solutions, it's never been easier to keep your family healthy and safe.
        </p>
        <a href="#" class="inline-block bg-primary hover:bg-primary-600 text-neutral-100 font-sans font-bold text-14 py-3 px-6 transition-colors uppercase tracking-wider">
          Solutions for [Persona Type]
        </a>
      </div>
      
      <!-- Persona Tabs -->
      <div class="relative z-10 bg-background border-t border-neutral-400 flex flex-wrap justify-center md:justify-between px-4 py-6">
        <!-- Active Tab -->
        <button class="flex flex-col items-center p-2 w-1/3 md:w-auto group relative">
          <div class="absolute -top-10 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[10px] border-b-background"></div>
          <div class="w-16 h-16 rounded-full overflow-hidden border-2 border-primary mb-2">
            <img src="https://placehold.co/100x100/d9d9d9/555555?text=P1" alt="Persona 1" class="w-full h-full object-cover">
          </div>
          <span class="text-14 font-sans font-bold text-neutral-50 text-center leading-tight">I'm a [Persona 1].</span>
        </button>
        
        <!-- Inactive Tabs -->
        <button class="flex flex-col items-center p-2 w-1/3 md:w-auto group opacity-60 hover:opacity-100 transition-opacity">
          <div class="w-16 h-16 rounded-full overflow-hidden border-2 border-transparent group-hover:border-neutral-400 mb-2">
            <img src="https://placehold.co/100x100/d9d9d9/555555?text=P2" alt="Persona 2" class="w-full h-full object-cover">
          </div>
          <span class="text-14 font-sans font-bold text-neutral-50 text-center leading-tight">I rent short-term.</span>
        </button>
        
        <button class="flex flex-col items-center p-2 w-1/3 md:w-auto group opacity-60 hover:opacity-100 transition-opacity">
          <div class="w-16 h-16 rounded-full overflow-hidden border-2 border-transparent group-hover:border-neutral-400 mb-2">
            <img src="https://placehold.co/100x100/d9d9d9/555555?text=P3" alt="Persona 3" class="w-full h-full object-cover">
          </div>
          <span class="text-14 font-sans font-bold text-neutral-50 text-center leading-tight">My lock broke.</span>
        </button>
        
        <button class="flex flex-col items-center p-2 w-1/3 md:w-auto group opacity-60 hover:opacity-100 transition-opacity">
          <div class="w-16 h-16 rounded-full overflow-hidden border-2 border-transparent group-hover:border-neutral-400 mb-2">
            <img src="https://placehold.co/100x100/d9d9d9/555555?text=P4" alt="Persona 4" class="w-full h-full object-cover">
          </div>
          <span class="text-14 font-sans font-bold text-neutral-50 text-center leading-tight">I'm remodeling.</span>
        </button>
        
        <button class="flex flex-col items-center p-2 w-1/3 md:w-auto group opacity-60 hover:opacity-100 transition-opacity">
          <div class="w-16 h-16 rounded-full overflow-hidden border-2 border-transparent group-hover:border-neutral-400 mb-2">
            <img src="https://placehold.co/100x100/d9d9d9/555555?text=P5" alt="Persona 5" class="w-full h-full object-cover">
          </div>
          <span class="text-14 font-sans font-bold text-neutral-50 text-center leading-tight">I manage rentals.</span>
        </button>
        
        <button class="flex flex-col items-center p-2 w-1/3 md:w-auto group opacity-60 hover:opacity-100 transition-opacity">
          <div class="w-16 h-16 rounded-full overflow-hidden border-2 border-transparent group-hover:border-neutral-400 mb-2">
            <img src="https://placehold.co/100x100/d9d9d9/555555?text=P6" alt="Persona 6" class="w-full h-full object-cover">
          </div>
          <span class="text-14 font-sans font-bold text-neutral-50 text-center leading-tight">I want a smart home.</span>
        </button>
      </div>
    </div>
  </div>
</section>
```

**Design Tokens Used:**
- Colors: `bg-background`, `text-neutral-50`, `text-neutral-300`, `bg-neutral-500`, `bg-primary`, `text-neutral-100`, `border-neutral-400`, `border-primary`
- Spacing: `py-16`, `max-w-7xl`, `mx-auto`, `px-4`, `mb-12`, `mb-4`, `p-8`, `md:p-16`, `max-w-2xl`, `mb-6`, `mb-8`, `py-3`, `px-6`, `py-6`, `p-2`, `w-16`, `h-16`, `mb-2`
- Typography: `text-40`, `font-sans`, `font-extrabold`, `tracking-[-2px]`, `leading-[41.6px]`, `text-18`, `text-38`, `tracking-[-1.9px]`, `text-16`, `leading-relaxed`, `text-14`, `font-bold`, `uppercase`, `tracking-wider`, `leading-tight`

### Testimonial / Story Cards
- **Category:** Social Proof
- **Position:** lower page
- **Conversion Function:** trust-building
- **Tags:** stories, cards, two-column, images
- **Reusability:** high

**Reconstructed HTML:**
```html
<section class="py-16 bg-background">
  <div class="max-w-7xl mx-auto px-4">
    <div class="text-center mb-12">
      <h2 class="text-40 font-sans font-extrabold text-neutral-50 mb-4 tracking-[-2px] leading-[41.6px]">[Brand Name] Stories</h2>
      <p class="text-18 font-sans text-neutral-300">Professional designers, architects, builders, and homeowners and their experience with [Brand Name] products.</p>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Story Card 1 -->
      <div class="flex flex-col text-center">
        <div class="w-full h-[300px] bg-neutral-200 mb-6 overflow-hidden">
          <img src="https://placehold.co/800x600/d9d9d9/555555?text=Story+1" alt="Story 1" class="w-full h-full object-cover">
        </div>
        <h3 class="text-24 font-sans font-bold text-neutral-50 mb-4">[Customer Name / Project]</h3>
        <p class="text-16 font-sans text-neutral-300 mb-6 px-4">
          Meet [Name] and [Name], design duo and married couple determined to create spaces people love coming home to.
        </p>
        <a href="#" class="text-16 font-sans text-neutral-50 underline hover:text-primary transition-colors">
          See More Designer Stories
        </a>
      </div>
      
      <!-- Story Card 2 -->
      <div class="flex flex-col text-center">
        <div class="w-full h-[300px] bg-neutral-200 mb-6 overflow-hidden">
          <img src="https://placehold.co/800x600/d9d9d9/555555?text=Story+2" alt="Story 2" class="w-full h-full object-cover">
        </div>
        <h3 class="text-24 font-sans font-bold text-neutral-50 mb-4">[Customer Name / Project]</h3>
        <p class="text-16 font-sans text-neutral-300 mb-6 px-4">
          Second-generation designers and third-generation builders, [Name] and [Name] of [Company] aim to create spaces where life can be enjoyed.
        </p>
        <a href="#" class="text-16 font-sans text-neutral-50 underline hover:text-primary transition-colors">
          See More Designer Stories
        </a>
      </div>
    </div>
  </div>
</section>
```

**Design Tokens Used:**
- Colors: `bg-background`, `text-neutral-50`, `text-neutral-300`, `bg-neutral-200`, `hover:text-primary`
- Spacing: `py-16`, `max-w-7xl`, `mx-auto`, `px-4`, `mb-12`, `mb-4`, `grid`, `gap-8`, `h-[300px]`, `mb-6`
- Typography: `text-40`, `font-sans`, `font-extrabold`, `tracking-[-2px]`, `leading-[41.6px]`, `text-18`, `text-24`, `font-bold`, `text-16`, `underline`

### Newsletter Signup CTA
- **Category:** CTA Banner
- **Position:** above footer
- **Conversion Function:** lead-gen
- **Tags:** signup, newsletter, product-image, split-layout
- **Reusability:** high

**Reconstructed HTML:**
```html
<section class="py-16 bg-neutral-500">
  <div class="max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
    <div class="w-full md:w-1/3 mb-8 md:mb-0 flex justify-center">
      <!-- Product Group Image Placeholder -->
      <img src="https://placehold.co/400x300/transparent/333333?text=Products" alt="Products" class="max-w-full h-auto">
    </div>
    
    <div class="w-full md:w-2/3 md:pl-12 flex flex-col md:flex-row items-center md:items-start justify-between">
      <div class="mb-6 md:mb-0 md:mr-8 text-center md:text-left">
        <h2 class="text-24 font-sans font-bold text-neutral-50 mb-2">Sign Up and WIN!</h2>
        <p class="text-14 font-sans text-neutral-300 max-w-md">
          Sign up for [Brand Name] updates to stay informed about new products, promotions, latest trends and styles, and you'll be entered to win one of our latest products.
        </p>
      </div>
      
      <a href="#" class="whitespace-nowrap bg-primary hover:bg-primary-600 text-neutral-100 font-sans font-bold text-14 py-3 px-8 transition-colors uppercase tracking-wider text-center">
        Sign Me Up!
      </a>
    </div>
  </div>
</section>
```

**Design Tokens Used:**
- Colors: `bg-neutral-500`, `text-neutral-50`, `text-neutral-300`, `bg-primary`, `text-neutral-100`
- Spacing: `py-16`, `max-w-5xl`, `mx-auto`, `px-4`, `mb-8`, `md:pl-12`, `mb-6`, `md:mr-8`, `py-3`, `px-8`
- Typography: `text-24`, `font-sans`, `font-bold`, `text-14`, `uppercase`, `tracking-wider`, `text-center`

### Global Footer
- **Category:** Footer
- **Position:** bottom
- **Conversion Function:** navigation
- **Tags:** dark-theme, multi-column, links, social
- **Reusability:** high

**Reconstructed HTML:**
```html
<footer class="bg-neutral-50 pt-16 pb-8">
  <div class="max-w-7xl mx-auto px-4">
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
      <!-- Column 1 -->
      <div>
        <h4 class="text-16 font-sans font-bold text-neutral-100 mb-4">Products</h4>
        <ul class="space-y-2">
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">UNITE Access Control</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Deadbolts</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Knobs</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Handlesets</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Levers</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Electronic</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Security Sets</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Light Commercial</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Parts & Accessories</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Padlocks</a></li>
        </ul>
        <h4 class="text-16 font-sans font-bold text-neutral-100 mt-6 mb-4">Safe Lock</h4>
      </div>
      
      <!-- Column 2 -->
      <div>
        <h4 class="text-16 font-sans font-bold text-neutral-100 mb-4">Smart Locks</h4>
        <ul class="space-y-2 mb-6">
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Smart Locks Basics</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Compare Smart Locks</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Works With</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">App</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Browse Smart Locks</a></li>
        </ul>
        <h4 class="text-16 font-sans font-bold text-neutral-100 mb-4">SmartCodes</h4>
        <ul class="space-y-2">
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Smartcode955</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Smartcode917</a></li>
        </ul>
      </div>
      
      <!-- Column 3 -->
      <div>
        <h4 class="text-16 font-sans font-bold text-neutral-100 mb-4">Innovation</h4>
        <ul class="space-y-2 mb-6">
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Smartkey Security®</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Kwikslide™ Technology</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Halifax™ LED Door Handle</a></li>
        </ul>
        <h4 class="text-16 font-sans font-bold text-neutral-100 mb-4">Style</h4>
        <ul class="space-y-2">
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Contemporary</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Traditional</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Transitional</a></li>
        </ul>
      </div>
      
      <!-- Column 4 -->
      <div>
        <h4 class="text-16 font-sans font-bold text-neutral-100 mb-4">Support</h4>
        <ul class="space-y-2">
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Warranty</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Register Your Product</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Ask a Question</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Case Lookup</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Customer Service</a></li>
        </ul>
      </div>
      
      <!-- Column 5 -->
      <div>
        <h4 class="text-16 font-sans font-bold text-neutral-100 mb-4">About [Brand Name]</h4>
        <ul class="space-y-2 mb-6">
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">About Us</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">News & Press</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Company History</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Sustainability</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Community</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Investor Relations</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Careers</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Smart Security Blog</a></li>
        </ul>
      </div>
      
      <!-- Column 6 -->
      <div>
        <h4 class="text-16 font-sans font-bold text-neutral-100 mb-4">News & Press</h4>
        <ul class="space-y-2">
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Press Releases</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Press Kits</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Media Contacts</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Media Coverage</a></li>
          <li><a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Distributor Wholesaler Inquiry</a></li>
        </ul>
      </div>
    </div>
    
    <!-- Social & Legal -->
    <div class="border-t border-neutral-300 pt-8 flex flex-col items-center">
      <div class="flex space-x-6 mb-6">
        <!-- Social Icons Placeholders -->
        <a href="#" class="text-neutral-400 hover:text-neutral-100"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
        <a href="#" class="text-neutral-400 hover:text-neutral-100"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></a>
        <a href="#" class="text-neutral-400 hover:text-neutral-100"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>
        <a href="#" class="text-neutral-400 hover:text-neutral-100"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg></a>
        <a href="#" class="text-neutral-400 hover:text-neutral-100"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg></a>
      </div>
      
      <div class="flex flex-wrap justify-center space-x-4 md:space-x-6 mb-4">
        <a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Web Accessibility</a>
        <a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Privacy Policy</a>
        <a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Supplier Code of Conduct</a>
        <a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Terms of Use</a>
        <a href="#" class="text-14 font-sans text-neutral-400 hover:text-neutral-100 transition-colors">Sitemap</a>
      </div>
      
      <p class="text-14 font-sans text-neutral-400">© [Year] [Company Name]</p>
    </div>
  </div>
</footer>
```

**Design Tokens Used:**
- Colors: `bg-neutral-50`, `text-neutral-100`, `text-neutral-400`, `hover:text-neutral-100`, `border-neutral-300`
- Spacing: `pt-16`, `pb-8`, `max-w-7xl`, `mx-auto`, `px-4`, `grid`, `gap-8`, `mb-12`, `mb-4`, `space-y-2`, `mt-6`, `mb-6`, `pt-8`, `space-x-6`, `w-6`, `h-6`, `space-x-4`, `md:space-x-6`
- Typography: `text-16`, `font-sans`, `font-bold`, `text-14`

---

## Page: Deadbolts

### Category Header
- **Category:** Page Header
- **Position:** top
- **Conversion Function:** navigation
- **Tags:** title, tabs, filter
- **Reusability:** high

**Reconstructed HTML:**
```html
<section class="pt-12 pb-6 bg-background border-b border-neutral-400">
  <div class="max-w-7xl mx-auto px-4">
    <h1 class="text-60 font-sans font-extrabold text-neutral-50 mb-8 tracking-[-3px] leading-[62.4px] text-center">Deadbolts</h1>
    
    <div class="flex flex-col md:flex-row justify-between items-center border-b border-neutral-400">
      <div class="flex space-x-8 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
        <button class="text-16 font-sans font-bold text-neutral-50 border-b-2 border-primary pb-2 whitespace-nowrap">Deadbolt Types</button>
        <button class="text-16 font-sans text-neutral-300 hover:text-neutral-50 pb-2 whitespace-nowrap transition-colors">Superior Security</button>
        <button class="text-16 font-sans text-neutral-300 hover:text-neutral-50 pb-2 whitespace-nowrap transition-colors">Featured Deadbolts</button>
      </div>
      
      <a href="#" class="mt-4 md:mt-0 bg-primary hover:bg-primary-600 text-neutral-100 font-sans font-bold text-14 py-2 px-6 transition-colors uppercase tracking-wider whitespace-nowrap">
        Browse All Deadbolts
      </a>
    </div>
  </div>
</section>
```

**Design Tokens Used:**
- Colors: `bg-background`, `border-neutral-400`, `text-neutral-50`, `border-primary`, `text-neutral-300`, `hover:text-neutral-50`, `bg-primary`, `text-neutral-100`
- Spacing: `pt-12`, `pb-6`, `max-w-7xl`, `mx-auto`, `px-4`, `mb-8`, `space-x-8`, `pb-2`, `mt-4`, `py-2`, `px-6`
- Typography: `text-60`, `font-sans`, `font-extrabold`, `tracking-[-3px]`, `leading-[62.4px]`, `text-center`, `text-16`, `font-bold`, `text-14`, `uppercase`, `tracking-wider`

### Product Type Grid
- **Category:** Product Grid
- **Position:** upper mid page
- **Conversion Function:** navigation
- **Tags:** product-cards, split-layout, image-left
- **Reusability:** high

**Reconstructed HTML:**
```html
<section class="py-12 bg-neutral-500">
  <div class="max-w-7xl mx-auto px-4">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      
      <!-- Type Card 1 -->
      <div class="bg-background flex flex-col md:flex-row h-full border border-neutral-400 hover:shadow-md transition-shadow">
        <div class="w-full md:w-1/2 bg-neutral-600 flex items-center justify-center p-4">
          <img src="https://placehold.co/300x400/d9d9d9/555555?text=Mechanical" alt="Mechanical Deadbolt" class="max-h-full object-contain">
        </div>
        <div class="w-full md:w-1/2 p-6 flex flex-col justify-between">
          <div>
            <h3 class="text-24 font-sans font-bold text-neutral-50 mb-4 leading-tight">Mechanical Deadbolts</h3>
            <div class="flex items-center mb-4">
              <span class="w-3 h-3 rounded-full bg-primary mr-2"></span>
              <span class="text-14 font-sans text-neutral-300">Mechanical only</span>
            </div>
            <p class="text-14 font-sans text-neutral-300 mb-6">Durable, rigorously tested traditional deadbolts.</p>
          </div>
          <a href="#" class="inline-block border border-neutral-50 text-neutral-50 hover:bg-neutral-50 hover:text-neutral-100 font-sans font-bold text-14 py-2 px-6 transition-colors uppercase tracking-wider text-center">
            Browse
          </a>
        </div>
      </div>
      
      <!-- Type Card 2 -->
      <div class="bg-background flex flex-col md:flex-row h-full border border-neutral-400 hover:shadow-md transition-shadow">
        <div class="w-full md:w-1/2 bg-neutral-600 flex items-center justify-center p-4">
          <img src="https://placehold.co/300x400/d9d9d9/555555?text=Keyless" alt="Keyless Entry Deadbolt" class="max-h-full object-contain">
        </div>
        <div class="w-full md:w-1/2 p-6 flex flex-col justify-between">
          <div>
            <h3 class="text-24 font-sans font-bold text-neutral-50 mb-4 leading-tight">Keyless Entry Deadbolts</h3>
            <div class="flex items-center mb-4">
              <span class="w-3 h-4 bg-primary mr-2 rounded-sm"></span>
              <span class="text-14 font-sans text-neutral-300">Electronic</span>
            </div>
            <p class="text-14 font-sans text-neutral-300 mb-6">[Brand Name] offers the convenience of keyless entry.</p>
          </div>
          <a href="#" class="inline-block border border-neutral-50 text-neutral-50 hover:bg-neutral-50 hover:text-neutral-100 font-sans font-bold text-14 py-2 px-6 transition-colors uppercase tracking-wider text-center">
            Browse
          </a>
        </div>
      </div>
      
      <!-- Type Card 3 -->
      <div class="bg-background flex flex-col md:flex-row h-full border border-neutral-400 hover:shadow-md transition-shadow">
        <div class="w-full md:w-1/2 bg-neutral-50 flex items-center justify-center p-4">
