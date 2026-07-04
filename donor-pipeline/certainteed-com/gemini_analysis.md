## Page: Article Page

### Header Navigation
- **Category:** Global Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** header, navigation, logo, utility-nav, mobile-responsive
- **Reusability:** high

**Reconstructed HTML:**
```html
<header class="w-full bg-white border-b border-neutral-500">
  <!-- Utility Nav -->
  <div class="bg-neutral-50 text-neutral-200 text-14 py-2 px-4 flex justify-end items-center space-x-4">
    <a href="#" class="flex items-center hover:text-primary-300 transition-colors">
      <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
      Add location
    </a>
    <div class="flex items-center">
      <img src="https://placehold.co/20x15" alt="US Flag" class="mr-1">
      <span class="cursor-pointer hover:text-primary-300 transition-colors">US | EN</span>
    </div>
    <a href="#" class="border border-neutral-200 px-3 py-1 hover:bg-neutral-200 hover:text-neutral-50 transition-colors">WHERE TO BUY</a>
    <a href="#" class="bg-primary text-white px-3 py-1 font-bold hover:bg-primary-600 transition-colors">FIND A PRO</a>
  </div>

  <!-- Main Nav -->
  <div class="container mx-auto px-4 py-4 flex justify-between items-center">
    <a href="#" class="flex items-center">
      <img src="https://placehold.co/200x50?text=[Company+Logo]" alt="[Company Name]" class="h-10">
    </a>
    
    <!-- Desktop Menu -->
    <nav class="hidden md:flex space-x-8 items-center">
      <a href="#" class="text-neutral-50 hover:text-primary transition-colors font-medium">Documents</a>
      <a href="#" class="text-neutral-50 hover:text-primary transition-colors font-medium">About Us</a>
      <a href="#" class="text-neutral-50 hover:text-primary transition-colors font-medium">For Professionals</a>
      <button class="text-primary hover:text-primary-600 transition-colors">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
      </button>
    </nav>

    <!-- Mobile Menu Button -->
    <button class="md:hidden text-primary">
      <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
    </button>
  </div>
</header>
```

**Design Tokens Used:**
- Colors: `bg-white`, `border-neutral-500`, `bg-neutral-50`, `text-neutral-200`, `hover:text-primary-300`, `bg-primary`, `text-white`, `hover:bg-primary-600`, `text-neutral-50`, `hover:text-primary`
- Spacing: `py-2`, `px-4`, `space-x-4`, `mr-1`, `px-3`, `py-1`, `py-4`, `space-x-8`, `h-10`, `w-4`, `h-4`, `w-6`, `h-6`, `w-8`, `h-8`
- Typography: `text-14`, `font-bold`, `font-medium`

### Breadcrumbs
- **Category:** Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** breadcrumbs, secondary-nav
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="bg-white border-b border-neutral-500 py-2 px-4 md:px-8">
  <div class="container mx-auto text-14 text-neutral-400 uppercase tracking-wider">
    <a href="#" class="hover:text-primary transition-colors font-bold text-primary">NEWSROOM</a>
    <span class="mx-2">></span>
    <span>[ARTICLE TITLE]</span>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-white`, `border-neutral-500`, `text-neutral-400`, `hover:text-primary`, `text-primary`
- Spacing: `py-2`, `px-4`, `md:px-8`, `mx-2`
- Typography: `text-14`, `uppercase`, `tracking-wider`, `font-bold`

### Article Hero Image
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** engagement
- **Tags:** hero, image, title-overlay
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="relative w-full h-[400px] md:h-[500px] lg:h-[600px] bg-neutral-800 overflow-hidden">
  <img src="https://placehold.co/1920x1080" alt="Hero Image" class="w-full h-full object-cover object-center">
  <div class="absolute inset-0 bg-black/30"></div>
  <div class="absolute inset-0 flex items-center">
    <div class="container mx-auto px-4 md:px-8">
      <h1 class="text-white text-40 md:text-48 lg:text-64 font-bold leading-tight max-w-3xl drop-shadow-lg">
        [Company Name] Expands Serviceable Geography of Offsite Construction Solution
      </h1>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-neutral-800`, `bg-black/30`, `text-white`
- Spacing: `h-[400px]`, `md:h-[500px]`, `lg:h-[600px]`, `px-4`, `md:px-8`, `max-w-3xl`
- Typography: `text-40`, `md:text-48`, `lg:text-64`, `font-bold`, `leading-tight`
- Effects: `drop-shadow-lg`

### Article Content Layout
- **Category:** Content
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** article, text-heavy, sidebar, two-column
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="container mx-auto px-4 md:px-8 py-12 md:py-16 flex flex-col lg:flex-row gap-12">
  
  <!-- Main Content Column -->
  <div class="lg:w-2/3 space-y-6 text-18 text-neutral-50 leading-relaxed">
    <p class="font-bold text-24">
      [PRODUCT NAME]™ expands to the Southeast U.S.
    </p>
    
    <p>
      <strong>[CITY], [STATE] ([Date])</strong> – <a href="#" class="text-primary hover:underline">[Company Name]®</a>, a leading North American manufacturer of sustainable building materials, has announced an expansion to its serviceable geography for its offsite construction solution, <a href="#" class="text-primary hover:underline">[PRODUCT NAME]™</a> ([ACRONYM]), into the southeast region, one of the fastest-growing regions for new home construction.
    </p>

    <p>
      Launched in 2023, [PRODUCT NAME] is a panelized construction system that brings greater speed, precision, and performance to the residential construction industry by delivering fully assembled wall, floor, and roof panels manufactured in a controlled environment. This offsite approach helps streamline construction timelines, gives builders greater control over costs and schedules, and addresses persistent labor and skilled trade shortages.
    </p>

    <!-- Inline Image -->
    <div class="my-8 flex flex-col md:flex-row gap-6 items-start">
      <div class="md:w-1/2">
        <p>
          With this expansion, [PRODUCT NAME] is now available across all states east of the Mississippi River, including the newly added Southeast states of Alabama, South Carolina, Georgia, Florida, Tennessee, Kentucky, and Mississippi. These join an already robust coverage area including Connecticut, Delaware, Illinois, Indiana, Maine, Maryland, Massachusetts, Michigan, New Hampshire, New Jersey, North Carolina, Ohio, Pennsylvania, Rhode Island, Vermont, Virginia, Washington D.C., and West Virginia.
        </p>
      </div>
      <div class="md:w-1/2">
        <img src="https://placehold.co/600x400" alt="Construction Site" class="w-full h-auto rounded-sm shadow-md">
      </div>
    </div>

    <p>
      “We’re proud to announce the expansion of the serviceable geography of [PRODUCT NAME] to every state east of the Mississippi River,” said [Spokesperson Name], [Title], [Company Name] Offsite Solutions. “This growing footprint allows us to better support builders by offering proven solutions that reduce jobsite delays, lower costs, and meet rising demand for more resilient housing. We’re seeing real momentum in this category and expect continued 200%+ growth in the year ahead.”
    </p>

    <p>
      Built for both performance and practicality, [PRODUCT NAME] offers a comprehensive solution, from structural engineering through on-site installation. Its panelized wall, roof, and floor systems are factory-constructed to exact specifications, minimizing variability and enhancing durability. Delivered to the jobsite fully insulated and weathertight, these panels enable completion of the home’s building envelope in just days, cutting the overall building cycle by 30–50% compared to traditional on-site construction.
    </p>

    <p>
      By streamlining construction and reducing on-site labor needs, the system delivers long-term value to homeowners, offering homes that are up to 50% more energy efficient than those built with traditional methods. [PRODUCT NAME] is a full-service solution with comprehensive support from [Company Name]’s building science experts throughout the entire process - from the design, to permitting, manufacturing, and installation. Backed by [Company Name]’s warranty and expert support, the system integrates efficiency, sustainability, and resilience into one cohesive solution, setting a new standard for the future of residential construction.
    </p>

    <p>
      [PRODUCT NAME] has already been deployed across a diverse range of projects, from ADUs to luxury single-family homes to low-rise multifamily buildings, in both suburban and urban markets, demonstrating the system’s flexibility, performance benefits, and growing appeal across residential typologies. With the substantial growth of [ACRONYM] projects in 2025, [Company Name] is continuing to scale [PRODUCT NAME] to meet the evolving needs of residential builders.
    </p>

    <p>
      For more information, please visit <a href="#" class="text-primary hover:underline">www.[companywebsite].com/[product-page]</a>.
    </p>

    <div class="pt-8 border-t border-neutral-500 mt-8">
      <h3 class="font-bold text-18 mb-2">About [Company Name]</h3>
      <p class="text-16">
        With innovative building solutions made possible through its comprehensive offering of interior and exterior products, [Company Name] is transforming how the industry builds. As leaders in building science and sustainable construction, [Company Name] makes it easier than ever to create high-performance, energy-efficient places to live, work and play, so that together we can make the world a better home.
      </p>
      <p class="text-16 mt-4">
        A subsidiary of [Parent Company], one of the world’s largest and oldest building products companies, [Company Name] has more than 6,900 employees and more than 60 manufacturing facilities throughout the United States and Canada. <a href="#" class="text-primary hover:underline">www.[companywebsite].com</a>
      </p>
    </div>

    <div class="pt-8 border-t border-neutral-500 mt-8">
      <h3 class="font-bold text-18 mb-2">About [Parent Company]</h3>
      <p class="text-16">
        Worldwide leader in light and sustainable construction, [Parent Company] designs, manufactures and distributes materials and services for the construction and industrial markets. Its integrated solutions for the renovation of public and private buildings, light construction and the decarbonization of construction and industry are developed through a continuous innovation process and provide sustainability and performance. The Group, celebrating its 360th anniversary in 2025, remains more committed than ever to its purpose “MAKING THE WORLD A BETTER HOME”.
      </p>
      <ul class="list-none font-bold text-16 mt-4 space-y-1">
        <li>€46.6 billion in sales in 2024</li>
        <li>More than 161,000 employees, locations in 80 countries</li>
        <li>Committed to achieving net zero carbon emissions by 2050</li>
      </ul>
    </div>
  </div>

  <!-- Sidebar Column -->
  <div class="lg:w-1/3">
    <div class="bg-bg p-8 rounded-md shadow-sm sticky top-8 text-center">
      <h4 class="font-bold text-18 mb-4 underline">Media Contact:</h4>
      <p class="text-16 mb-2">[PR Agency Name]</p>
      <p class="text-16 mb-4">[Phone Number]</p>
      <a href="mailto:pr@[agency].com" class="text-primary hover:underline text-16 break-all">pr@[agency].com</a>

      <h4 class="font-bold text-18 mt-8 mb-4">For information regarding products contact Sales Support:</h4>
      <p class="text-16 font-bold">[Sales Phone Number]</p>
    </div>
  </div>

</div>
```

**Design Tokens Used:**
- Colors: `text-neutral-50`, `text-primary`, `border-neutral-500`, `bg-bg`
- Spacing: `px-4`, `md:px-8`, `py-12`, `md:py-16`, `gap-12`, `space-y-6`, `my-8`, `gap-6`, `pt-8`, `mt-8`, `mt-4`, `space-y-1`, `p-8`, `mb-4`, `mb-2`
- Typography: `text-18`, `text-24`, `font-bold`, `leading-relaxed`, `text-16`, `underline`
- Effects: `rounded-sm`, `shadow-md`, `shadow-sm`

### Global Footer
- **Category:** Footer
- **Position:** below fold
- **Conversion Function:** navigation, trust-building
- **Tags:** footer, links, newsletter, social, legal
- **Reusability:** high

**Reconstructed HTML:**
```html
<footer class="bg-bg border-t border-neutral-500 pt-16 pb-8">
  <div class="container mx-auto px-4 md:px-8">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
      
      <!-- Logo & Social -->
      <div class="lg:col-span-1 flex flex-col items-start">
        <img src="https://placehold.co/200x50?text=[Company+Logo]" alt="[Company Name]" class="h-10 mb-6">
        <div class="flex space-x-4">
          <a href="#" class="text-primary hover:text-primary-600 transition-colors">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
          <a href="#" class="text-primary hover:text-primary-600 transition-colors">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
          </a>
          <a href="#" class="text-primary hover:text-primary-600 transition-colors">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
          </a>
          <a href="#" class="text-primary hover:text-primary-600 transition-colors">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm0 19.5c-4.142 0-7.5-3.358-7.5-7.5s3.358-7.5 7.5-7.5 7.5 3.358 7.5 7.5-3.358 7.5-7.5 7.5zm3.5-11.5c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2zm-7 0c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2zm3.5 8c2.485 0 4.5-2.015 4.5-4.5h-9c0 2.485 2.015 4.5 4.5 4.5z"/></svg>
          </a>
          <a href="#" class="text-primary hover:text-primary-600 transition-colors">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/></svg>
          </a>
        </div>
      </div>

      <!-- Get in Touch -->
      <div class="lg:col-span-1">
        <h4 class="font-bold text-18 mb-4">Get in Touch</h4>
        <ul class="space-y-2 text-14 text-neutral-50">
          <li><a href="#" class="hover:text-primary transition-colors">Warranty & Claims</a></li>
        </ul>
        <a href="#" class="inline-block mt-4 border border-primary text-primary px-6 py-2 font-bold hover:bg-primary hover:text-white transition-colors text-14">CONTACT US</a>
      </div>

      <!-- For Pros -->
      <div class="lg:col-span-1">
        <h4 class="font-bold text-18 mb-4">For Pros</h4>
        <ul class="space-y-2 text-14 text-neutral-50">
          <li><a href="#" class="hover:text-primary transition-colors">Contractor Credential Programs</a></li>
          <li><a href="#" class="hover:text-primary transition-colors">Education</a></li>
          <li><a href="#" class="hover:text-primary transition-colors">Pro Center</a></li>
        </ul>
      </div>

      <!-- Quick Links -->
      <div class="lg:col-span-1">
        <h4 class="font-bold text-18 mb-4">Quick Links</h4>
        <ul class="space-y-2 text-14 text-neutral-50">
          <li><a href="#" class="hover:text-primary transition-colors">Sustainability</a></li>
          <li><a href="#" class="hover:text-primary transition-colors">Careers</a></li>
          <li><a href="#" class="hover:text-primary transition-colors">Cookie Settings</a></li>
        </ul>
      </div>

      <!-- Newsletter -->
      <div class="lg:col-span-1">
        <h4 class="font-bold text-18 mb-4">Subscribe to Our Newsletter</h4>
        <p class="text-14 text-neutral-50 mb-4">Stay up-to-date with the latest news and updates from [Company Name]! Sign up for our newsletter today</p>
        <a href="#" class="inline-flex items-center text-14 font-bold hover:text-primary transition-colors uppercase tracking-wider">
          CHOOSE SUBSCRIPTION
          <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        </a>
      </div>
    </div>

    <!-- Parent Company Logo -->
    <div class="flex justify-end mb-8">
      <img src="https://placehold.co/150x40?text=[Parent+Company]" alt="[Parent Company]" class="h-10">
    </div>
  </div>

  <!-- Legal Bar -->
  <div class="bg-primary text-white py-4">
    <div class="container mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center text-12.8 md:text-14">
      <div class="flex flex-wrap gap-4 mb-4 md:mb-0">
        <a href="#" class="hover:underline">Privacy Policy</a>
        <a href="#" class="hover:underline">Terms of Use</a>
        <a href="#" class="hover:underline">California Privacy Rights Statement</a>
        <a href="#" class="hover:underline">Do Not Sell or Share My Personal Information</a>
      </div>
      <div>
        © 2026 [Company Name], LLC. All rights reserved.
      </div>
    </div>
  </div>
</footer>
```

**Design Tokens Used:**
- Colors: `bg-bg`, `border-neutral-500`, `text-primary`, `hover:text-primary-600`, `text-neutral-50`, `hover:text-primary`, `border-primary`, `hover:bg-primary`, `hover:text-white`, `bg-primary`, `text-white`
- Spacing: `pt-16`, `pb-8`, `px-4`, `md:px-8`, `gap-8`, `mb-12`, `mb-6`, `space-x-4`, `w-6`, `h-6`, `mb-4`, `space-y-2`, `mt-4`, `px-6`, `py-2`, `ml-1`, `w-4`, `h-4`, `mb-8`, `py-4`, `gap-4`, `mb-4`, `md:mb-0`
- Typography: `font-bold`, `text-18`, `text-14`, `uppercase`, `tracking-wider`, `text-12.8`, `md:text-14`

---

## Page: About Us

### Hero Section - About Us
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** trust-building
- **Tags:** hero, image-background, typography-heavy
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
  <img src="https://placehold.co/1920x1080" alt="Beautiful Home Exterior" class="w-full h-full object-cover object-center">
  <div class="absolute inset-0 bg-black/40"></div>
  <div class="absolute inset-0 flex items-center">
    <div class="container mx-auto px-4 md:px-8">
      <div class="max-w-2xl">
        <h1 class="text-white text-48 md:text-64 font-bold leading-tight mb-6 drop-shadow-lg">
          Aiming to Make the World a Better Home
        </h1>
        <p class="text-white text-18 md:text-24 leading-relaxed drop-shadow-md">
          [Company Name]® is North America’s leading brand of exterior and interior building products. We are a subsidiary of [Parent Company], one of the world’s largest, oldest, and most respected companies.
        </p>
      </div>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-black/40`, `text-white`
- Spacing: `h-[500px]`, `md:h-[600px]`, `lg:h-[700px]`, `px-4`, `md:px-8`, `max-w-2xl`, `mb-6`
- Typography: `text-48`, `md:text-64`, `font-bold`, `leading-tight`, `text-18`, `md:text-24`, `leading-relaxed`
- Effects: `drop-shadow-lg`, `drop-shadow-md`

### History Callout Section
- **Category:** Callout
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** split-layout, brand-color-bg, vintage-image
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="w-full bg-primary text-white relative overflow-hidden">
  <!-- Decorative background pattern (simulated with CSS) -->
  <div class="absolute inset-0 opacity-10" style="background-image: linear-gradient(45deg, #ffffff 25%, transparent 25%, transparent 75%, #ffffff 75%, #ffffff), linear-gradient(45deg, #ffffff 25%, transparent 25%, transparent 75%, #ffffff 75%, #ffffff); background-size: 20px 20px; background-position: 0 0, 10px 10px;"></div>
  
  <div class="container mx-auto px-4 md:px-8 py-16 md:py-24 relative z-10 flex flex-col md:flex-row items-center gap-12">
    <div class="md:w-1/2">
      <h2 class="text-40 md:text-48 font-bold mb-6">Making History</h2>
      <p class="text-18 mb-8 leading-relaxed">
        In 1904, [Founder Name] began manufacturing asphalt roof shingles. His slogan: Quality Made Certain, Satisfaction Guaranteed. Could he have imagined where that would lead...?
      </p>
      <a href="#" class="inline-block bg-white text-primary px-8 py-3 font-bold text-14 uppercase tracking-wider hover:bg-neutral-200 transition-colors">
        EXPLORE OUR STORY
      </a>
    </div>
    <div class="md:w-1/2 flex justify-center">
      <img src="https://placehold.co/600x200?text=Vintage+Logo" alt="Vintage Company Logo" class="max-w-full h-auto drop-shadow-lg">
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-primary`, `text-white`, `bg-white`, `text-primary`, `hover:bg-neutral-200`
- Spacing: `px-4`, `md:px-8`, `py-16`, `md:py-24`, `gap-12`, `mb-6`, `mb-8`, `px-8`, `py-3`
- Typography: `text-40`, `md:text-48`, `font-bold`, `text-18`, `leading-relaxed`, `text-14`, `uppercase`, `tracking-wider`
- Effects: `drop-shadow-lg`

### Core Values Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** icon-grid, three-column, light-bg
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="bg-bg py-16 md:py-24">
  <div class="container mx-auto px-4 md:px-8">
    <h2 class="text-primary text-40 md:text-48 font-bold mb-16 text-center md:text-left">Looking Forward</h2>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
      <!-- Value 1 -->
      <div class="flex flex-col items-start">
        <div class="text-primary mb-6">
          <svg class="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
        </div>
        <h3 class="text-primary text-32 font-bold mb-4">Building Science</h3>
        <p class="text-neutral-50 text-16 leading-relaxed">
          Expertise that helps enhance energy efficiency, safety, comfort, and control in the built environment. That’s [Company Name] Building Science, at your service.
        </p>
      </div>

      <!-- Value 2 -->
      <div class="flex flex-col items-start">
        <div class="text-primary mb-6">
          <svg class="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
        </div>
        <h3 class="text-primary text-32 font-bold mb-4">Sensible Solutions</h3>
        <p class="text-neutral-50 text-16 leading-relaxed mb-8">
          Residential or commercial. Most practical to most fanciful. From concept to construction, we offer a comprehensive portfolio of innovative products, backed by in-house, informed support.
        </p>
        <a href="#" class="bg-primary text-white px-8 py-3 font-bold text-14 uppercase tracking-wider hover:bg-primary-600 transition-colors mt-auto">
          LEARN MORE
        </a>
      </div>

      <!-- Value 3 -->
      <div class="flex flex-col items-start">
        <div class="text-primary mb-6">
          <svg class="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        </div>
        <h3 class="text-primary text-32 font-bold mb-4">Sustainability</h3>
        <p class="text-neutral-50 text-16 leading-relaxed">
          Building a more sustainable, comfortable, and safer future for all is built in to our high-performance solutions.
        </p>
      </div>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-bg`, `text-primary`, `text-neutral-50`, `bg-primary`, `text-white`, `hover:bg-primary-600`
- Spacing: `py-16`, `md:py-24`, `px-4`, `md:px-8`, `mb-16`, `gap-12`, `mb-6`, `w-16`, `h-16`, `mb-4`, `mb-8`, `px-8`, `py-3`, `mt-auto`
- Typography: `text-40`, `md:text-48`, `font-bold`, `text-32`, `text-16`, `leading-relaxed`, `text-14`, `uppercase`, `tracking-wider`

### Culture Feature Section
- **Category:** Callout
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** overlapping-images, split-layout, brand-culture
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="container mx-auto px-4 md:px-8 py-16 md:py-24">
  <div class="flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
    
    <!-- Text Content -->
    <div class="lg:w-5/12 bg-bg-2 p-12 md:p-16 lg:pr-32 rounded-sm relative z-10">
      <h2 class="text-40 md:text-48 font-bold mb-6 text-neutral-50 leading-tight">A Culture of Leadership</h2>
      <p class="text-18 text-neutral-50 mb-8 leading-relaxed">
        When your parent company has been going strong since 1665, it only makes sense to uphold the values that have worked for so long and for so many.
      </p>
      <a href="#" class="inline-block bg-primary text-white px-8 py-3 font-bold text-14 uppercase tracking-wider hover:bg-primary-600 transition-colors">
        WHAT WE VALUE
      </a>
    </div>

    <!-- Image Collage -->
    <div class="lg:w-7/12 relative lg:-ml-24 flex justify-center lg:justify-end gap-4">
      <img src="https://placehold.co/300x400" alt="Employees working" class="w-1/3 object-cover rounded-sm shadow-lg transform -rotate-6 translate-y-8">
      <img src="https://placehold.co/300x400" alt="Diverse team" class="w-1/3 object-cover rounded-sm shadow-lg z-10">
      <img src="https://placehold.co/300x400" alt="Worker on roof" class="w-1/3 object-cover rounded-sm shadow-lg transform rotate-6 translate-y-4">
    </div>

  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-bg-2`, `text-neutral-50`, `bg-primary`, `text-white`, `hover:bg-primary-600`
- Spacing: `px-4`, `md:px-8`, `py-16`, `md:py-24`, `gap-12`, `lg:gap-0`, `p-12`, `md:p-16`, `lg:pr-32`, `mb-6`, `mb-8`, `px-8`, `py-3`, `lg:-ml-24`, `gap-4`, `translate-y-8`, `translate-y-4`
- Typography: `text-40`, `md:text-48`, `font-bold`, `leading-tight`, `text-18`, `leading-relaxed`, `text-14`, `uppercase`, `tracking-wider`
- Effects: `rounded-sm`, `shadow-lg`, `-rotate-6`, `rotate-6`

### Locations Callout
- **Category:** Callout
- **Position:** lower page
- **Conversion Function:** trust-building
- **Tags:** image-left, text-right, simple-cta
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="container mx-auto px-4 md:px-8 py-16 md:py-24">
  <div class="flex flex-col md:flex-row items-center gap-12">
    
    <div class="md:w-1/2">
      <img src="https://placehold.co/800x600" alt="Corporate Headquarters" class="w-full h-auto rounded-sm shadow-md">
    </div>

    <div class="md:w-1/2 md:pl-8">
      <h2 class="text-primary text-40 md:text-48 font-bold mb-6">Here We Are</h2>
      <p class="text-18 text-neutral-50 mb-8 leading-relaxed">
        The United States. Canada. More than 6,300 employees. Over 60 manufacturing facilities. Throughout North America, we’re never too far from where you are.
      </p>
      <a href="#" class="inline-block bg-primary text-white px-8 py-3 font-bold text-14 uppercase tracking-wider hover:bg-primary-600 transition-colors">
        SEE ALL LOCATIONS
      </a>
    </div>

  </div>
</div>
```

**Design Tokens Used:**
- Colors: `text-primary`, `text-neutral-50`, `bg-primary`, `text-white`, `hover:bg-primary-600`
- Spacing: `px-4`, `md:px-8`, `py-16`, `md:py-24`, `gap-12`, `md:pl-8`, `mb-6`, `mb-8`, `px-8`, `py-3`
- Typography: `text-40`, `md:text-48`, `font-bold`, `text-18`, `leading-relaxed`, `text-14`, `uppercase`, `tracking-wider`
- Effects: `rounded-sm`, `shadow-md`

---

## Page: Homepage / Main Landing

### Hero Section - Main
- **Category:** Hero
- **Position:** above fold
- **Conversion Function:** direct-response
- **Tags:** large-typography, background-image, value-prop
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="relative w-full h-[600px] md:h-[800px] bg-neutral-800 overflow-hidden">
  <img src="https://placehold.co/1920x1080" alt="Dark moody house exterior" class="w-full h-full object-cover object-center">
  <div class="absolute inset-0 bg-black/50"></div>
  <div class="absolute inset-0 flex items-center">
    <div class="container mx-auto px-4 md:px-8">
      <div class="max-w-3xl">
        <h1 class="text-white text-48 md:text-64 font-bold leading-tight mb-6 drop-shadow-lg">
          Built for Protection. Built for Confidence. Built for Resilience.
        </h1>
        <p class="text-white text-18 md:text-24 leading-relaxed drop-shadow-md">
          Whole-home systems engineered to work together for exceptional compatibility, flexibility, and durability.
        </p>
      </div>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-neutral-800`, `bg-black/50`, `text-white`
- Spacing: `h-[600px]`, `md:h-[800px]`, `px-4`, `md:px-8`, `max-w-3xl`, `mb-6`
- Typography: `text-48`, `md:text-64`, `font-bold`, `leading-tight`, `text-18`, `md:text-24`, `leading-relaxed`
- Effects: `drop-shadow-lg`, `drop-shadow-md`

### Project Types Banner
- **Category:** Navigation
- **Position:** mid page
- **Conversion Function:** navigation
- **Tags:** split-cards, image-cards, hover-effects
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="bg-primary pt-16 pb-24 relative overflow-hidden">
  <!-- Decorative background lines -->
  <div class="absolute inset-0 opacity-20 pointer-events-none" style="background-image: linear-gradient(90deg, transparent 99%, rgba(255,255,255,0.5) 100%); background-size: 10% 100%;"></div>

  <div class="container mx-auto px-4 md:px-8 relative z-10">
    <div class="flex flex-col lg:flex-row gap-8 items-center">
      
      <div class="lg:w-1/3 mb-8 lg:mb-0">
        <h2 class="text-white text-40 md:text-48 font-bold leading-tight">
          Built for every project—from dream homes to cutting-edge commercial spaces.
        </h2>
      </div>

      <div class="lg:w-2/3 flex flex-col sm:flex-row gap-6 w-full">
        <!-- Residential Card -->
        <a href="#" class="group relative block w-full sm:w-1/2 h-[300px] overflow-hidden rounded-sm shadow-lg">
          <img src="https://placehold.co/600x400" alt="Residential Home" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div class="absolute bottom-0 left-0 p-6 w-full flex justify-between items-center">
            <span class="text-white font-bold text-18">Residential Solutions</span>
            <svg class="w-6 h-6 text-white transform transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </div>
        </a>

        <!-- Commercial Card -->
        <a href="#" class="group relative block w-full sm:w-1/2 h-[300px] overflow-hidden rounded-sm shadow-lg">
          <img src="https://placehold.co/600x400" alt="Commercial Building" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div class="absolute bottom-0 left-0 p-6 w-full flex justify-between items-center">
            <span class="text-white font-bold text-18">Commercial Solutions</span>
            <svg class="w-6 h-6 text-white transform transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </div>
        </a>
      </div>

    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-primary`, `text-white`, `bg-gradient-to-t`, `from-black/80`, `via-black/20`, `to-transparent`
- Spacing: `pt-16`, `pb-24`, `px-4`, `md:px-8`, `gap-8`, `mb-8`, `lg:mb-0`, `gap-6`, `h-[300px]`, `p-6`, `w-6`, `h-6`
- Typography: `text-40`, `md:text-48`, `font-bold`, `leading-tight`, `text-18`
- Effects: `rounded-sm`, `shadow-lg`, `transition-transform`, `duration-500`, `group-hover:scale-105`, `group-hover:translate-x-2`

### Interactive House Diagram
- **Category:** Interactive Widget
- **Position:** mid page
- **Conversion Function:** education
- **Tags:** hotspot-image, interactive, full-width
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="bg-white py-16 md:py-24">
  <div class="container mx-auto px-4 md:px-8 text-center max-w-4xl mb-12">
    <h2 class="text-primary text-40 md:text-48 font-bold mb-6">This is the house that science built.</h2>
    <p class="text-18 text-neutral-50 leading-relaxed">
      Every layer matters. We make sure every layer performs. Our comprehensive science-driven solutions work together to take on the weather—and the wear and tear of life.
    </p>
  </div>

  <div class="w-full relative max-w-[1600px] mx-auto">
    <img src="https://placehold.co/1600x800" alt="Cutaway house diagram" class="w-full h-auto">
    
    <!-- Hotspots (Positions are illustrative) -->
    <button class="absolute top-[20%] left-[60%] w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors group" aria-label="hotspot">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4"></path></svg>
    </button>
    
    <button class="absolute top-[30%] left-[45%] w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors group" aria-label="hotspot">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4"></path></svg>
    </button>

    <button class="absolute top-[40%] left-[70%] w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors group" aria-label="hotspot">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4"></path></svg>
    </button>

    <button class="absolute top-[50%] left-[20%] w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors group" aria-label="hotspot">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4"></path></svg>
    </button>

    <button class="absolute top-[60%] left-[40%] w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors group" aria-label="hotspot">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4"></path></svg>
    </button>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-white`, `text-primary`, `text-neutral-50`, `hover:bg-primary`, `hover:text-white`
- Spacing: `py-16`, `md:py-24`, `px-4`, `md:px-8`, `max-w-4xl`, `mb-12`, `mb-6`, `max-w-[1600px]`, `mx-auto`, `w-8`, `h-8`, `w-5`, `h-5`
- Typography: `text-40`, `md:text-48`, `font-bold`, `text-18`, `leading-relaxed`
- Effects: `rounded-full`, `shadow-md`, `transition-colors`

### Visualizer Tool Promo
- **Category:** Callout
- **Position:** mid page
- **Conversion Function:** engagement
- **Tags:** split-layout, tool-promo, light-bg
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="bg-bg py-16 md:py-24">
  <div class="container mx-auto px-4 md:px-8">
    <div class="flex flex-col md:flex-row items-center bg-white shadow-lg rounded-sm overflow-hidden">
      
      <div class="md:w-1/2 relative">
        <img src="https://placehold.co/800x600" alt="Home Visualizer Interface" class="w-full h-full object-cover">
        <!-- Simulated UI overlay line -->
        <div class="absolute top-0 bottom-0 left-1/2 w-0.5 bg-white shadow-sm"></div>
      </div>

      <div class="md:w-1/2 p-12 md:p-16 lg:p-24">
        <h2 class="text-primary text-40 md:text-48 font-bold mb-6 leading-tight">Built for head-turning homes.</h2>
        <p class="text-18 text-neutral-50 mb-8 leading-relaxed">
          ColorView AI Home Visualizer lets you see [Company Name] roofing and siding on your home. Compare styles and colors in just a few minutes.
        </p>
        <a href="#" class="inline-block bg-primary text-white px-8 py-3 font-bold text-14 uppercase tracking-wider hover:bg-primary-600 transition-colors">
          START DESIGNING
        </a>
      </div>

    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-bg`, `bg-white`, `text-primary`, `text-neutral-50`, `text-white`, `hover:bg-primary-600`
- Spacing: `py-16`, `md:py-24`, `px-4`, `md:px-8`, `p-12`, `md:p-16`, `lg:p-24`, `mb-6`, `mb-8`, `px-8`, `py-3`, `w-0.5`
- Typography: `text-40`, `md:text-48`, `font-bold`, `leading-tight`, `text-18`, `leading-relaxed`, `text-14`, `uppercase`, `tracking-wider`
- Effects: `shadow-lg`, `rounded-sm`, `shadow-sm`

### Product Categories Grid (Masonry-style)
- **Category:** Service Grid
- **Position:** lower page
- **Conversion Function:** navigation
- **Tags:** masonry, image-grid, category-links
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="bg-primary py-16 md:py-24 relative overflow-hidden">
  <!-- Decorative background lines -->
  <div class="absolute inset-0 opacity-20 pointer-events-none" style="background-image: linear-gradient(90deg, transparent 99%, rgba(255,255,255,0.5) 100%); background-size: 20% 100%;"></div>

  <div class="container mx-auto px-4 md:px-8 relative z-10">
    <div class="flex flex-col lg:flex-row gap-8">
      
      <!-- Intro Text -->
      <div class="lg:w-1/4 lg:pr-8 mb-8 lg:mb-0">
        <h2 class="text-white text-40 md:text-48 font-bold leading-tight mb-6">Built for success. Backed by support.</h2>
        <p class="text-white text-16 leading-relaxed">
          [Company Name] solutions are built for your vision. Residential or commercial. New builds, renovations, or repairs. Interiors and all six sides. Everything you need is right here.
        </p>
      </div>

      <!-- Grid -->
      <div class="lg:w-3/4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        
        <!-- Item 1 -->
        <a href="#" class="group relative block h-[250px] overflow-hidden rounded-sm">
          <img src="https://placehold.co/400x300" alt="Residential Roofing" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
          <div class="absolute bottom-4 right-4 bg-white px-4 py-2 flex items-center gap-2 shadow-md">
            <span class="text-14 font-bold text-neutral-50 uppercase tracking-wider">RESIDENTIAL ROOFING</span>
            <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </div>
        </a>

        <!-- Item 2 -->
        <a href="#" class="group relative block h-[250px] overflow-hidden rounded-sm">
          <img src="https://placehold.co/400x300" alt="Siding & Trim" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
          <div class="absolute bottom-4 right-4 bg-white px-4 py-2 flex items-center gap-2 shadow-md">
            <span class="text-14 font-bold text-neutral-50 uppercase tracking-wider">SIDING & TRIM</span>
            <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </div>
        </a>

        <!-- Item 3 (Spans 2 cols on tablet/desktop) -->
        <a href="#" class="group relative block h-[250px] sm:col-span-2 md:col-span-2 overflow-hidden rounded-sm">
          <img src="https://placehold.co/800x300" alt="Drywall" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
          <div class="absolute bottom-4 right-4 bg-white px-4 py-2 flex items-center gap-2 shadow-md">
            <span class="text-14 font-bold text-neutral-50 uppercase tracking-wider">DRYWALL</span>
            <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </div>
        </a>

        <!-- Item 4 (Tall) -->
        <a href="#" class="group relative block h-[516px] row-span-2 overflow-hidden rounded-sm">
          <img src="https://placehold.co/400x600" alt="Specialty Ceilings" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
          <div class="absolute bottom-4 right-4 bg-white px-4 py-2 flex items-center gap-2 shadow-md">
            <span class="text-14 font-bold text-neutral-50 uppercase tracking-wider">SPECIALTY CEILINGS</span>
            <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </div>
        </a>

        <!-- Item 5 -->
        <a href="#" class="group relative block h-[250px] overflow-hidden rounded-sm">
          <img src="https://placehold.co/400x300" alt="Ceilings & Walls" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
          <div class="absolute bottom-4 right-4 bg-white px-4 py-2 flex items-center gap-2 shadow