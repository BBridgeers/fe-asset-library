## Page: Desktop

### GoDaddy Promo Banner
- **Category:** Promo Banner
- **Position:** above fold
- **Conversion Function:** direct-response
- **Tags:** promo, banner, sticky-top, external-link
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="w-full bg-white border-b border-gray-200 py-2 px-4 flex justify-center items-center text-sm">
  <div class="flex items-center gap-4">
    <div class="flex items-center gap-1">
      <svg class="w-4 h-4 text-gray-600" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
      </svg>
      <span class="font-bold text-gray-800 text-xs tracking-tight">GoDaddy</span>
      <span class="text-gray-500 text-[10px] uppercase tracking-wider ml-1">Payments</span>
    </div>
    <span class="text-gray-700">Get a $399 Smart Terminal POS for free. Pay as low as 0% credit card fees.</span>
    <a href="#" class="border border-gray-300 rounded px-3 py-1 text-gray-700 hover:bg-gray-50 transition-colors">Get It Now</a>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-white`, `text-gray-700`, `border-gray-200`
- Spacing: `py-2`, `px-4`, `gap-4`
- Typography: `text-sm`

### Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** hero, dark-theme, background-image, coming-soon
- **Reusability:** medium

**Reconstructed HTML:**
```html
<section class="relative w-full h-[600px] bg-[#161616] flex flex-col items-center justify-center overflow-hidden">
  <!-- Background Image Overlay (Simulated) -->
  <div class="absolute inset-0 bg-black/40 z-0"></div>
  
  <!-- Content -->
  <div class="relative z-10 flex flex-col items-center text-center w-full max-w-4xl px-4">
    <h2 class="text-white text-[26px] font-bold tracking-[4px] uppercase mb-32 font-sans">
      [Company Name]
    </h2>
    
    <h1 class="text-white text-[62px] font-normal font-font3 leading-[74.4px]">
      Launching Soon
    </h1>
  </div>
</section>
```

**Design Tokens Used:**
- Colors: `bg-[#161616]`, `text-white`
- Spacing: `h-[600px]`, `mb-32`
- Typography: `text-[26px]`, `tracking-[4px]`, `text-[62px]`, `font-font3`

### Subscribe Section
- **Category:** Lead Gen
- **Position:** mid page
- **Conversion Function:** lead-gen
- **Tags:** newsletter, form, dark-theme
- **Reusability:** high

**Reconstructed HTML:**
```html
<section class="w-full bg-[#161616] py-24 flex flex-col items-center justify-center px-4">
  <div class="max-w-2xl w-full text-center">
    <h2 class="text-white text-[44px] font-normal font-font3 mb-4 leading-[52.8px]">
      Subscribe
    </h2>
    
    <p class="text-[#bfbfbf] text-[16px] font-sans mb-8">
      Sign up to be the first to get updates.
    </p>
    
    <form class="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-xl mx-auto">
      <div class="flex-grow">
        <input 
          type="email" 
          placeholder="Email" 
          class="w-full bg-transparent border border-white rounded-[4px] text-[#bfbfbf] text-[16px] px-4 py-[14px] focus:outline-none focus:ring-1 focus:ring-white"
          required
        >
      </div>
      <button 
        type="submit" 
        class="bg-white text-black font-sans text-[14px] font-bold uppercase tracking-wider px-8 py-[14px] rounded-[4px] hover:bg-gray-100 transition-colors whitespace-nowrap"
      >
        Sign Up
      </button>
    </form>
  </div>
</section>
```

**Design Tokens Used:**
- Colors: `bg-[#161616]`, `text-white`, `text-[#bfbfbf]`, `border-white`
- Spacing: `py-24`, `gap-4`, `px-4`, `py-[14px]`
- Typography: `text-[44px]`, `font-font3`, `text-[16px]`, `text-[14px]`

### Cookie Consent Modal
- **Category:** Utility
- **Position:** overlay
- **Conversion Function:** compliance
- **Tags:** modal, cookie-consent, floating
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="fixed bottom-8 right-8 max-w-md bg-[#6f6f6f] rounded-[7px] shadow-[rgba(0,0,0,0.3)_0px_2px_6px_0px] p-6 z-50">
  <h3 class="text-white text-[18px] font-sans mb-2">
    This website uses cookies.
  </h3>
  <p class="text-white text-[14px] font-sans mb-6 leading-relaxed">
    We use cookies to analyze website traffic and optimize your website experience. By accepting our use of cookies, your data will be aggregated with all other user data.
  </p>
  <button class="w-full bg-white text-black font-sans text-[12px] font-bold uppercase tracking-[0.852px] py-3 rounded-[4px] hover:bg-gray-100 transition-colors">
    Accept
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `bg-[#6f6f6f]`, `text-white`
- Spacing: `p-6`, `mb-2`, `mb-6`, `py-3`
- Typography: `text-[18px]`, `text-[14px]`, `text-[12px]`, `tracking-[0.852px]`
- Shadows: `shadow-[rgba(0,0,0,0.3)_0px_2px_6px_0px]`
- Radius: `rounded-[7px]`, `rounded-[4px]`

### Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation
- **Tags:** footer, dark-theme, minimal
- **Reusability:** high

**Reconstructed HTML:**
```html
<footer class="w-full bg-[#161616] py-8 px-8 flex flex-col md:flex-row justify-between items-center border-t border-gray-800">
  <div class="text-[#7f8080] text-[14px] font-sans mb-4 md:mb-0">
    Copyright © 2024 [Company Name] - All Rights Reserved.
  </div>
  
  <div class="flex flex-col items-end">
    <span class="text-[#7f8080] text-[12px] font-sans mb-1">Powered by</span>
    <div class="flex items-center gap-1 text-white font-bold text-lg">
      <svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
      <span>GoDaddy</span>
      <span class="font-normal">Airo</span>
    </div>
  </div>
</footer>
```

**Design Tokens Used:**
- Colors: `bg-[#161616]`, `text-[#7f8080]`, `text-white`
- Spacing: `py-8`, `px-8`
- Typography: `text-[14px]`, `text-[12px]`

---

## Page: Mobile

### Mobile GoDaddy Promo Banner
- **Category:** Promo Banner
- **Position:** above fold
- **Conversion Function:** direct-response
- **Tags:** promo, banner, sticky-top, mobile
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="w-full bg-white border-b border-gray-200 py-2 px-2 flex justify-center items-center text-xs text-center">
  <div class="flex items-center justify-center gap-2 flex-wrap">
    <div class="flex items-center gap-1">
      <svg class="w-3 h-3 text-gray-600" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
      </svg>
      <span class="font-bold text-gray-800 text-[10px] tracking-tight">GoDaddy</span>
      <span class="text-gray-500 text-[8px] uppercase tracking-wider">Payments</span>
    </div>
    <span class="text-gray-700">Free POS device (up to $399) | <a href="#" class="text-blue-600 underline">Get It Now</a></span>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-white`, `text-gray-700`
- Spacing: `py-2`, `px-2`
- Typography: `text-xs`

### Mobile Hero Section
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** hero, dark-theme, background-image, coming-soon, mobile
- **Reusability:** medium

**Reconstructed HTML:**
```html
<section class="relative w-full h-[400px] bg-[#161616] flex flex-col items-center justify-center overflow-hidden">
  <!-- Background Image Overlay (Simulated) -->
  <div class="absolute inset-0 bg-black/40 z-0"></div>
  
  <!-- Content -->
  <div class="relative z-10 flex flex-col items-center text-center w-full px-4">
    <h2 class="text-white text-[18px] font-bold tracking-[4px] uppercase mb-16 font-sans">
      [Company Name]
    </h2>
    
    <h1 class="text-white text-[35px] font-normal font-font3 leading-[42px]">
      Launching Soon
    </h1>
  </div>
</section>
```

**Design Tokens Used:**
- Colors: `bg-[#161616]`, `text-white`
- Spacing: `h-[400px]`, `mb-16`
- Typography: `text-[18px]`, `tracking-[4px]`, `text-[35px]`, `font-font3`

### Mobile Subscribe Section
- **Category:** Lead Gen
- **Position:** mid page
- **Conversion Function:** lead-gen
- **Tags:** newsletter, form, dark-theme, mobile
- **Reusability:** high

**Reconstructed HTML:**
```html
<section class="w-full bg-[#161616] py-16 flex flex-col items-center justify-center px-4">
  <div class="w-full text-center">
    <h2 class="text-white text-[32px] font-normal font-font3 mb-4 leading-[38.4px]">
      Subscribe
    </h2>
    
    <p class="text-[#bfbfbf] text-[14px] font-sans mb-6">
      Sign up to be the first to get updates.
    </p>
    
    <form class="flex flex-col gap-4 w-full max-w-sm mx-auto">
      <input 
        type="email" 
        placeholder="Email" 
        class="w-full bg-transparent border border-white rounded-[4px] text-[#bfbfbf] text-[16px] px-4 py-[12px] focus:outline-none focus:ring-1 focus:ring-white"
        required
      >
      <button 
        type="submit" 
        class="w-full bg-white text-black font-sans text-[14px] font-bold uppercase tracking-wider py-[12px] rounded-[4px] hover:bg-gray-100 transition-colors"
      >
        Sign Up
      </button>
    </form>
  </div>
</section>
```

**Design Tokens Used:**
- Colors: `bg-[#161616]`, `text-white`, `text-[#bfbfbf]`, `border-white`
- Spacing: `py-16`, `gap-4`, `px-4`, `py-[12px]`
- Typography: `text-[32px]`, `font-font3`, `text-[14px]`, `text-[16px]`

### Mobile Cookie Consent Modal
- **Category:** Utility
- **Position:** overlay
- **Conversion Function:** compliance
- **Tags:** modal, cookie-consent, floating, mobile, bottom-sheet
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="fixed bottom-0 left-0 right-0 w-full bg-[#6f6f6f] rounded-t-[7px] shadow-[rgba(0,0,0,0.3)_0px_-2px_6px_0px] p-4 z-50">
  <h3 class="text-white text-[16px] font-sans mb-2">
    This website uses cookies.
  </h3>
  <p class="text-white text-[12px] font-sans mb-4 leading-relaxed">
    We use cookies to analyze website traffic and optimize your website experience. By accepting our use of cookies, your data will be aggregated with all other user data.
  </p>
  <button class="w-full bg-white text-black font-sans text-[12px] font-bold uppercase tracking-[0.852px] py-3 rounded-[4px] hover:bg-gray-100 transition-colors">
    Accept
  </button>
</div>
```

**Design Tokens Used:**
- Colors: `bg-[#6f6f6f]`, `text-white`
- Spacing: `p-4`, `mb-2`, `mb-4`, `py-3`
- Typography: `text-[16px]`, `text-[12px]`, `tracking-[0.852px]`
- Shadows: `shadow-[rgba(0,0,0,0.3)_0px_-2px_6px_0px]`
- Radius: `rounded-t-[7px]`, `rounded-[4px]`

### Mobile Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation
- **Tags:** footer, dark-theme, minimal, mobile
- **Reusability:** high

**Reconstructed HTML:**
```html
<footer class="w-full bg-[#161616] py-8 px-4 flex flex-col items-center border-t border-gray-800 text-center">
  <div class="text-[#7f8080] text-[12px] font-sans mb-6">
    Copyright © 2024 [Company Name] - All Rights Reserved.
  </div>
  
  <div class="flex flex-col items-center">
    <span class="text-[#7f8080] text-[10px] font-sans mb-1">Powered by</span>
    <div class="flex items-center gap-1 text-white font-bold text-base">
      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
      <span>GoDaddy</span>
      <span class="font-normal">Airo</span>
    </div>
  </div>
</footer>
```

**Design Tokens Used:**
- Colors: `bg-[#161616]`, `text-[#7f8080]`, `text-white`
- Spacing: `py-8`, `px-4`, `mb-6`
- Typography: `text-[12px]`, `text-[10px]`