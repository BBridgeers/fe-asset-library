## Page: Desktop Light

### Header Navigation
- **Category:** Header Navigation
- **Position:** above fold
- **Conversion Function:** navigation, trust-building
- **Tags:** header, logo, trust-badge, desktop
- **Reusability:** high

**Reconstructed HTML:**
```html
<header class="w-full bg-white border-b border-neutral-500/20">
  <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 h-[80px] flex items-center justify-between">
    <!-- Logo Area -->
    <div class="flex items-center">
      <a href="#" class="flex items-center gap-2" aria-label="[Company Name] Home">
        <svg class="h-8 w-auto text-neutral-100" viewBox="0 0 100 30" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <!-- Placeholder for GoDaddy Logo -->
          <path d="M15 15a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0zm-2 0a5.5 5.5 0 1 0-11 0 5.5 5.5 0 0 0 11 0zM25 10v10h-2V10h2zm10 0v10h-2V10h2zm10 0v10h-2V10h2zm10 0v10h-2V10h2zm10 0v10h-2V10h2z" />
        </svg>
      </a>
    </div>

    <!-- Trust Badge Area -->
    <div class="hidden sm:flex items-center gap-2 text-13 text-neutral-200">
      <span class="font-bold text-neutral-100">Excellent</span>
      <span>4.5 out of 5</span>
      <div class="flex items-center gap-1 text-[#00b67a]">
        <!-- Trustpilot Star Icon Placeholder -->
        <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        <span class="font-bold text-neutral-100 ml-1">Trustpilot</span>
      </div>
    </div>
  </div>
</header>
```

**Design Tokens Used:**
- Colors: `bg-white`, `text-neutral-100`, `text-neutral-200`, `border-neutral-500/20`
- Spacing: `h-[80px]`, `px-4`, `sm:px-6`, `lg:px-8`, `gap-2`, `ml-1`
- Typography: `text-13`, `font-bold`

### Domain Sale Hero
- **Category:** Hero, Domain Sale Banner
- **Position:** above fold
- **Conversion Function:** direct-response, lead-gen
- **Tags:** hero, domain-sale, call-to-action, centered
- **Reusability:** medium

**Reconstructed HTML:**
```html
<section class="relative w-full bg-primary min-h-[300px] flex flex-col items-center justify-start pt-12 pb-24 px-4 sm:px-6 lg:px-8">
  
  <!-- Main Card -->
  <div class="relative z-10 w-full max-w-[800px] bg-white rounded-md shadow-md p-8 sm:p-12 text-center mt-8">
    
    <h1 class="text-32 font-bold text-neutral-100 mb-4 tracking-tight">
      www.[domain-name].com
    </h1>
    
    <p class="text-16 text-neutral-200 mb-8">
      This domain is registered, but may still be available.
    </p>
    
    <button class="inline-flex items-center justify-center px-8 py-3 text-14 font-bold text-white bg-neutral-100 hover:bg-neutral-200 transition-colors duration-150 rounded-md min-w-[200px]">
      Get this domain
    </button>
    
  </div>
  
  <!-- Background extension to match design -->
  <div class="absolute top-0 left-0 w-full h-[200px] bg-primary z-0"></div>
</section>
```

**Design Tokens Used:**
- Colors: `bg-primary`, `bg-white`, `text-neutral-100`, `text-neutral-200`, `bg-neutral-100`, `hover:bg-neutral-200`, `text-white`
- Spacing: `min-h-[300px]`, `pt-12`, `pb-24`, `p-8`, `sm:p-12`, `mb-4`, `mb-8`, `px-8`, `py-3`, `mt-8`
- Typography: `text-32`, `font-bold`, `text-16`, `text-14`
- Borders/Shadows: `rounded-md`, `shadow-md`

### Footer Simple
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, credibility
- **Tags:** footer, minimal, legal-links, powered-by
- **Reusability:** high

**Reconstructed HTML:**
```html
<footer class="w-full bg-white border-t border-neutral-500/20 py-8 px-4 sm:px-6 lg:px-8">
  <div class="max-w-container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
    
    <!-- Powered By Section -->
    <div class="flex items-center gap-2 text-13 text-neutral-400">
      <span>Powered By</span>
      <div class="flex items-center gap-2">
        <!-- Afternic Logo Placeholder -->
        <svg class="h-6 w-auto text-neutral-100" viewBox="0 0 100 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
           <path d="M10 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0zm20 0a5 5 0 1 1-10 0 5 5 0 0 1 10 0z" />
        </svg>
        <span class="text-11.2373 text-neutral-200 border-l border-neutral-500/50 pl-2">A <strong>GoDaddy</strong> Brand</span>
      </div>
    </div>

    <!-- Legal Links -->
    <div class="flex flex-wrap items-center justify-center gap-4 text-13 text-secondary hover:text-primary transition-colors">
      <a href="#" class="hover:underline decoration-1 underline-offset-2">Do not share my personal information</a>
      <span class="text-neutral-500 hidden sm:inline">|</span>
      <a href="#" class="hover:underline decoration-1 underline-offset-2">Privacy Settings</a>
    </div>
    
  </div>
</footer>
```

**Design Tokens Used:**
- Colors: `bg-white`, `border-neutral-500/20`, `text-neutral-400`, `text-neutral-100`, `text-neutral-200`, `text-secondary`, `hover:text-primary`
- Spacing: `py-8`, `px-4`, `gap-6`, `gap-2`, `pl-2`, `gap-4`
- Typography: `text-13`, `text-11.2373`, `font-bold`

---

## Page: Mobile Light

*(Note: The mobile layout uses the same structural components as desktop, but relies on Tailwind's responsive utility classes which are already included in the Desktop HTML above. The primary differences are stacking order and padding, which are handled by `flex-col`, `sm:flex-row`, `px-4`, etc.)*

### Mobile Header Navigation
- **Category:** Header Navigation
- **Position:** above fold
- **Conversion Function:** navigation, trust-building
- **Tags:** header, logo, trust-badge, mobile
- **Reusability:** high

**Reconstructed HTML:**
```html
<header class="w-full bg-white border-b border-neutral-500/20">
  <div class="px-4 py-4 flex flex-col items-center justify-center gap-3">
    <!-- Logo Area -->
    <a href="#" class="flex items-center justify-center" aria-label="[Company Name] Home">
      <svg class="h-8 w-auto text-neutral-100" viewBox="0 0 100 30" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <!-- Placeholder for GoDaddy Logo -->
        <path d="M15 15a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0zm-2 0a5.5 5.5 0 1 0-11 0 5.5 5.5 0 0 0 11 0zM25 10v10h-2V10h2zm10 0v10h-2V10h2zm10 0v10h-2V10h2zm10 0v10h-2V10h2zm10 0v10h-2V10h2z" />
      </svg>
    </a>

    <!-- Trust Badge Area (Stacked for mobile) -->
    <div class="flex items-center justify-center gap-2 text-13 text-neutral-200">
      <span class="font-bold text-neutral-100">Excellent</span>
      <span>4.5 out of 5</span>
      <div class="flex items-center gap-1 text-[#00b67a]">
        <!-- Trustpilot Star Icon Placeholder -->
        <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        <span class="font-bold text-neutral-100 ml-1 text-11.2373">Trustpilot</span>
      </div>
    </div>
  </div>
</header>
```

**Design Tokens Used:**
- Colors: `bg-white`, `border-neutral-500/20`, `text-neutral-100`, `text-neutral-200`
- Spacing: `px-4`, `py-4`, `gap-3`, `gap-2`, `gap-1`
- Typography: `text-13`, `text-11.2373`, `font-bold`

### Mobile Domain Sale Hero
- **Category:** Hero, Domain Sale Banner
- **Position:** above fold
- **Conversion Function:** direct-response, lead-gen
- **Tags:** hero, domain-sale, call-to-action, centered, mobile
- **Reusability:** medium

**Reconstructed HTML:**
```html
<section class="relative w-full bg-primary flex flex-col items-center justify-start pt-8 pb-16 px-4">
  
  <!-- Main Card -->
  <div class="relative z-10 w-full max-w-[90%] bg-white rounded-md shadow-md p-6 text-center mt-4">
    
    <h1 class="text-24 sm:text-32 font-bold text-neutral-100 mb-3 tracking-tight break-words">
      www.[domain-name].com
    </h1>
    
    <p class="text-14 sm:text-16 text-neutral-200 mb-6">
      This domain is registered, but may still be available.
    </p>
    
    <button class="w-full inline-flex items-center justify-center px-6 py-3 text-14 font-bold text-white bg-neutral-100 hover:bg-neutral-200 transition-colors duration-150 rounded-md">
      Get this domain
    </button>
    
  </div>
  
</section>
```

**Design Tokens Used:**
- Colors: `bg-primary`, `bg-white`, `text-neutral-100`, `text-neutral-200`, `bg-neutral-100`, `text-white`
- Spacing: `pt-8`, `pb-16`, `px-4`, `p-6`, `mt-4`, `mb-3`, `mb-6`, `py-3`
- Typography: `text-24`, `text-14`, `font-bold`
- Borders/Shadows: `rounded-md`, `shadow-md`

### Mobile Footer Simple
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, credibility
- **Tags:** footer, minimal, legal-links, powered-by, mobile
- **Reusability:** high

**Reconstructed HTML:**
```html
<footer class="w-full bg-white border-t border-neutral-500/20 py-8 px-4">
  <div class="flex flex-col items-center justify-center gap-6 text-center">
    
    <!-- Powered By Section -->
    <div class="flex flex-col items-center gap-2 text-13 text-neutral-400">
      <span>Powered By</span>
      <div class="flex flex-col items-center gap-1 mt-1">
        <!-- Afternic Logo Placeholder -->
        <svg class="h-6 w-auto text-neutral-100" viewBox="0 0 100 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
           <path d="M10 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0zm20 0a5 5 0 1 1-10 0 5 5 0 0 1 10 0z" />
        </svg>
        <span class="text-11.2373 text-neutral-200 mt-1">A <strong>GoDaddy</strong> Brand</span>
      </div>
    </div>

    <!-- Legal Links -->
    <div class="flex flex-col items-center justify-center gap-3 text-13 text-secondary">
      <a href="#" class="hover:underline decoration-1 underline-offset-2">Do not share my personal information</a>
      <a href="#" class="hover:underline decoration-1 underline-offset-2">Privacy Settings</a>
    </div>
    
  </div>
</footer>
```

**Design Tokens Used:**
- Colors: `bg-white`, `border-neutral-500/20`, `text-neutral-400`, `text-neutral-100`, `text-neutral-200`, `text-secondary`
- Spacing: `py-8`, `px-4`, `gap-6`, `gap-2`, `gap-1`, `mt-1`, `gap-3`
- Typography: `text-13`, `text-11.2373`, `font-bold`

---
*(Note: The Tablet and Wide screenshots utilize the exact same responsive components defined in the Desktop Light section. The Tailwind classes `sm:`, `md:`, and `lg:` handle the layout adjustments across these breakpoints automatically.)*