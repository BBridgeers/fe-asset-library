## Page: Homepage

### Navigation Bar
- **Category:** Header Navigation
- **Position:** above fold
- **Conversion Function:** navigation
- **Tags:** sticky, logo, links
- **Reusability:** high

**Reconstructed HTML:**
```html
<nav class="bg-white border-b-4 border-accent">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between h-24">
      <div class="flex-shrink-0 flex items-center">
        <img class="h-16 w-auto" src="[Logo URL]" alt="[Company Name] Logo">
      </div>
      <div class="hidden sm:ml-6 sm:flex sm:space-x-8 items-center">
        <a href="#" class="border-transparent text-neutral-100 hover:text-accent inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium uppercase tracking-wider">Home</a>
        <a href="#" class="border-transparent text-accent hover:text-accent inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium uppercase tracking-wider">About Us</a>
        <a href="#" class="border-transparent text-neutral-100 hover:text-accent inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium uppercase tracking-wider">Services</a>
        <a href="#" class="border-transparent text-neutral-100 hover:text-accent inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium uppercase tracking-wider">Portfolio</a>
        <a href="#" class="border-transparent text-neutral-100 hover:text-accent inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium uppercase tracking-wider">Blog</a>
      </div>
    </div>
  </div>
</nav>
```

**Design Tokens Used:**
- Colors: `bg-white`, `border-accent`, `text-neutral-100`, `text-accent`
- Spacing: `h-24`, `px-4`, `sm:px-6`, `lg:px-8`, `sm:ml-6`, `sm:space-x-8`, `px-1`, `pt-1`
- Typography: `text-sm`, `font-medium`, `uppercase`, `tracking-wider`

### Hero Section
- **Category:** Hero Banner
- **Position:** above fold
- **Conversion Function:** lead-gen, trust-building
- **Tags:** background-image, form, headline
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="relative bg-neutral-200">
  <div class="absolute inset-0">
    <img class="w-full h-full object-cover" src="[Hero Image URL]" alt="Roofing House">
    <div class="absolute inset-0 bg-neutral-50 mix-blend-multiply opacity-50" aria-hidden="true"></div>
  </div>
  <div class="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
    <div class="md:w-1/2 text-white">
      <h1 class="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
        Local & Family-Owned Roofing Contractor In <span class="text-accent">[City]</span>
      </h1>
      <p class="mt-6 text-xl max-w-3xl">
        With over 23 years of experience, [Company Name] delivers reliable roof replacement and repair services built for Texas weather. Our team is committed to honest service, clear communication, and long-lasting results.
      </p>
    </div>
    
    <div class="md:w-1/3 mt-10 md:mt-0 bg-white rounded-xl shadow-xl p-8">
      <h2 class="text-2xl font-bold text-center mb-2">Schedule your <span class="uppercase">Free</span></h2>
      <h3 class="text-xl text-center mb-6">Roof Inspection / Estimate Today!</h3>
      <form action="#" method="POST" class="space-y-4">
        <div>
          <label for="first-name" class="block text-sm font-medium text-neutral-100">First Name *</label>
          <div class="mt-1">
            <input type="text" name="first-name" id="first-name" class="shadow-sm focus:ring-accent focus:border-accent block w-full sm:text-sm border-neutral-300 rounded-md border p-2">
          </div>
        </div>
        <div>
          <label for="last-name" class="block text-sm font-medium text-neutral-100">Last name *</label>
          <div class="mt-1">
            <input type="text" name="last-name" id="last-name" class="shadow-sm focus:ring-accent focus:border-accent block w-full sm:text-sm border-neutral-300 rounded-md border p-2">
          </div>
        </div>
        <div>
          <label for="address" class="block text-sm font-medium text-neutral-100">Address *</label>
          <div class="mt-1">
            <input type="text" name="address" id="address" class="shadow-sm focus:ring-accent focus:border-accent block w-full sm:text-sm border-neutral-300 rounded-md border p-2">
          </div>
        </div>
        <div>
          <label for="phone" class="block text-sm font-medium text-neutral-100">Phone</label>
          <div class="mt-1 flex rounded-md shadow-sm">
            <span class="inline-flex items-center px-3 rounded-l-md border border-r-0 border-neutral-300 bg-neutral-50 text-neutral-100 sm:text-sm">
              🇺🇸
            </span>
            <input type="tel" name="phone" id="phone" class="flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-r-md focus:ring-accent focus:border-accent sm:text-sm border-neutral-300 border">
          </div>
        </div>
        
        <div class="flex items-start">
          <div class="flex items-center h-5">
            <input id="marketing" name="marketing" type="checkbox" class="focus:ring-accent h-4 w-4 text-accent border-neutral-300 rounded">
          </div>
          <div class="ml-3 text-xs">
            <label for="marketing" class="font-medium text-neutral-100">By checking this box, I consent to receive marketing and promotional messages, including special offers, discounts, among others. Message frequency may vary. Message and Data rates apply. Reply HELP for help or STOP to opt-out.</label>
          </div>
        </div>
        
        <div class="flex items-start">
          <div class="flex items-center h-5">
            <input id="transactional" name="transactional" type="checkbox" class="focus:ring-accent h-4 w-4 text-accent border-neutral-300 rounded">
          </div>
          <div class="ml-3 text-xs">
            <label for="transactional" class="font-medium text-neutral-100">By checking this box, I consent to receive transactional messages related to my account, or services I have requested. This message may include appointment reminders, and account notifications among others. Message frequency may vary. Message and Data rates apply. Reply HELP for help or STOP to opt-out.</label>
          </div>
        </div>

        <div>
          <button type="submit" class="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-black hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent">
            Schedule FREE Estimate
          </button>
        </div>
      </form>
      <div class="mt-4 text-center">
        <a href="#" class="text-xs text-neutral-100 underline">Privacy Policy</a>
      </div>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-neutral-200`, `bg-neutral-50`, `text-white`, `text-accent`, `bg-white`, `text-neutral-100`, `border-neutral-300`, `bg-black`, `hover:bg-neutral-200`
- Spacing: `py-24`, `px-4`, `sm:py-32`, `sm:px-6`, `lg:px-8`, `mt-10`, `md:mt-0`, `p-8`, `mb-2`, `mb-6`, `space-y-4`, `mt-1`, `p-2`, `px-3`, `py-2`, `ml-3`, `py-3`, `mt-4`
- Typography: `text-4xl`, `font-extrabold`, `tracking-tight`, `sm:text-5xl`, `lg:text-6xl`, `text-xl`, `text-2xl`, `font-bold`, `uppercase`, `text-sm`, `font-medium`, `text-xs`, `underline`
- Border Radius: `rounded-xl`, `rounded-md`, `rounded-l-md`, `rounded-none`, `rounded-r-md`, `rounded`, `rounded-full`
- Shadows: `shadow-xl`, `shadow-sm`

### Value Proposition Banner
- **Category:** Trust Banner
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** gradient, columns
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="bg-gradient-to-r from-accent to-pink-300 py-12">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
      <div class="border-l-2 border-white/30 pl-6">
        <h3 class="text-xl font-bold mb-2 uppercase tracking-wider">Local</h3>
        <p class="text-sm opacity-90">Serving the [City] community for 23 years.</p>
      </div>
      <div class="border-l-2 border-white/30 pl-6">
        <h3 class="text-xl font-bold mb-2 uppercase tracking-wider">Residential</h3>
        <p class="text-sm opacity-90">We are trained, professional residential roofing experts who understand we're servicing homes - not houses.</p>
      </div>
      <div class="border-l-2 border-white/30 pl-6">
        <h3 class="text-xl font-bold mb-2 uppercase tracking-wider">Trusted</h3>
        <p class="text-sm opacity-90">As your local storm roofing experts, we have a 5-Star rating on Google and received the Angie's List Super Service award eleven years in-a-row and we're still counting!</p>
      </div>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-gradient-to-r`, `from-accent`, `to-pink-300`, `text-white`, `border-white/30`
- Spacing: `py-12`, `px-4`, `sm:px-6`, `lg:px-8`, `gap-8`, `pl-6`, `mb-2`
- Typography: `text-xl`, `font-bold`, `uppercase`, `tracking-wider`, `text-sm`

### Meet the Team Section
- **Category:** Team Showcase
- **Position:** mid page
- **Conversion Function:** trust-building
- **Tags:** grid, cards, images
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="bg-white py-24">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-16">
      <h2 class="text-4xl font-serif text-accent mb-8">Meet the Team</h2>
      <div class="w-24 h-1 bg-black mx-auto mb-8"></div>
      <img src="[Logo URL]" alt="[Company Name] Logo" class="h-16 mx-auto">
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <!-- Team Member 1 -->
      <div class="bg-neutral-50 flex flex-col h-full">
        <img src="[Team Member 1 Image URL]" alt="Sales Associate" class="w-full h-64 object-cover">
        <div class="p-6 flex-grow">
          <p class="text-sm text-neutral-100 mb-1">Sales Associate</p>
          <h3 class="text-xl font-bold mb-4">[Name]</h3>
          <p class="text-sm text-neutral-100">
            [Name] works closely with homeowners to provide honest guidance, clear communication, and ensure every home is treated with care and attention. Dedicated to continuing the values the company was built on, learning from his father's commitment to quality and customer satisfaction.
          </p>
        </div>
      </div>

      <!-- Team Member 2 -->
      <div class="bg-neutral-50 flex flex-col h-full">
        <img src="[Team Member 2 Image URL]" alt="Owner" class="w-full h-64 object-cover object-top">
        <div class="p-6 flex-grow">
          <p class="text-sm text-neutral-100 mb-1">Owner</p>
          <h3 class="text-xl font-bold mb-4">[Name]</h3>
          <p class="text-sm text-neutral-100">
            [Name] started [Company Name] in 2003 and continues to stay actively involved in every project. Passionate about delivering honest service and high-quality roofing work homeowners can trust.
          </p>
        </div>
      </div>

      <!-- Team Member 3 -->
      <div class="bg-neutral-50 flex flex-col h-full">
        <img src="[Team Member 3 Image URL]" alt="Crew" class="w-full h-64 object-cover">
        <div class="p-6 flex-grow">
          <p class="text-sm text-neutral-100 mb-1">Crew(s)</p>
          <h3 class="text-xl font-bold mb-4">Roofing Installation Specialist</h3>
          <p class="text-sm text-neutral-100">
            Our crew's are made up of skilled professionals who take pride in their work, delivering reliable installations with precision, care, and attention to detail on every home.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-white`, `text-accent`, `bg-black`, `bg-neutral-50`, `text-neutral-100`
- Spacing: `py-24`, `px-4`, `sm:px-6`, `lg:px-8`, `mb-16`, `mb-8`, `mx-auto`, `gap-8`, `h-full`, `w-full`, `h-64`, `p-6`, `mb-1`, `mb-4`
- Typography: `text-4xl`, `font-serif`, `text-sm`, `text-xl`, `font-bold`

### Google Reviews Widget
- **Category:** Trust Badge
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** widget, logo
- **Reusability:** low

**Reconstructed HTML:**
```html
<div class="bg-white py-12 text-center">
  <img src="[Google Logo URL]" alt="Google" class="h-8 mx-auto mb-4">
  <div class="inline-flex items-center bg-neutral-50 rounded-full px-4 py-2 text-sm text-neutral-100 border border-neutral-300">
    <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
    Free Google Reviews Widget
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-white`, `bg-neutral-50`, `text-neutral-100`, `border-neutral-300`
- Spacing: `py-12`, `mb-4`, `mx-auto`, `px-4`, `py-2`, `mr-2`
- Typography: `text-sm`
- Border Radius: `rounded-full`

### Company Overview Section
- **Category:** Value Proposition
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** icons, grid, light-background
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="bg-[#f4f4ec] py-24">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h2 class="text-3xl font-medium text-neutral-200 mb-6 uppercase tracking-wider">Your [City] Residential<br>Roofing Company</h2>
    <p class="text-neutral-100 max-w-4xl mx-auto mb-16">
      Residential roofing is our specialty, integrity is our promise.<br>
      We are a consumer advocate company specializing in inspection of damaged roofs, emergency roof repair, insurance claims assistance, and quality roof installation.<br><br>
      Our trained, professional, local roofers are skilled in all roofing types and take pride in providing the best possible service from start to finish. When you're in need of roof repairs or a full-service replacement, we've got you covered.
    </p>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
      <!-- Feature 1 -->
      <div class="flex flex-col items-center">
        <div class="text-accent mb-4">
          <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <h3 class="text-lg font-medium text-neutral-200 mb-4 uppercase tracking-wider">Professionally<br>Qualified</h3>
        <p class="text-sm text-neutral-100">
          We have the skills and experience to complete your roofing job, punctually and professionally, with the attention and personal service our customers have come to expect.
        </p>
      </div>

      <!-- Feature 2 -->
      <div class="flex flex-col items-center">
        <div class="text-accent mb-4">
          <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        </div>
        <h3 class="text-lg font-medium text-neutral-200 mb-4 uppercase tracking-wider">Personalized Services<br>For Honest Pricing</h3>
        <p class="text-sm text-neutral-100">
          Whether you've recently fallen victim to hail or wind damage, or you are maintaining the integrity of your home over time, we customize our services so you get the amount of service you need.
        </p>
      </div>

      <!-- Feature 3 -->
      <div class="flex flex-col items-center">
        <div class="text-accent mb-4">
          <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path></svg>
        </div>
        <h3 class="text-lg font-medium text-neutral-200 mb-4 uppercase tracking-wider">5-Year Workmanship<br>Guarantee</h3>
        <p class="text-sm text-neutral-100">
          At [Company Name] our customers receive complete roof installations that meet the highest standards of quality and durability.<br><br>
          In addition, your home will have a 5-year guarantee on all workmanship.
        </p>
      </div>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-[#f4f4ec]`, `text-neutral-200`, `text-neutral-100`, `text-accent`
- Spacing: `py-24`, `px-4`, `sm:px-6`, `lg:px-8`, `mb-6`, `mb-16`, `mx-auto`, `gap-12`, `mb-4`
- Typography: `text-3xl`, `font-medium`, `uppercase`, `tracking-wider`, `text-lg`, `text-sm`

### Partner Logos Section
- **Category:** Trust Badge Bar
- **Position:** lower page
- **Conversion Function:** credibility
- **Tags:** logos, grid
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="bg-white py-16">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h2 class="text-2xl font-medium text-neutral-200 mb-12 uppercase tracking-wider">Preferred Quality Contractors:</h2>
    <div class="flex flex-wrap justify-center items-center gap-12 md:gap-24">
      <img src="[CertainTeed Logo URL]" alt="CertainTeed" class="h-12 object-contain">
      <img src="[GAF Logo URL]" alt="GAF" class="h-24 object-contain">
      <img src="[Atlas Logo URL]" alt="Atlas Roofing" class="h-24 object-contain">
      <img src="[Owens Corning Logo URL]" alt="Owens Corning" class="h-24 object-contain">
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-white`, `text-neutral-200`
- Spacing: `py-16`, `px-4`, `sm:px-6`, `lg:px-8`, `mb-12`, `gap-12`, `md:gap-24`, `h-12`, `h-24`
- Typography: `text-2xl`, `font-medium`, `uppercase`, `tracking-wider`

### Pre-Footer Contact Bar
- **Category:** Emergency Callout
- **Position:** above footer
- **Conversion Function:** direct-response
- **Tags:** gradient, icons, contact-info
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="bg-gradient-to-r from-pink-300 via-accent to-pink-300 py-8">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-white divide-y md:divide-y-0 md:divide-x divide-white/30">
      
      <!-- Call Us -->
      <div class="flex items-center justify-center md:justify-start pt-4 md:pt-0 pl-0 md:pl-8">
        <svg class="w-6 h-6 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
        <div>
          <h4 class="text-lg font-medium uppercase tracking-wider">Call Us</h4>
          <p class="text-sm opacity-90">Tel: <a href="tel:[Phone]" class="underline">[Phone]</a> | Fax: [Fax]</p>
        </div>
      </div>

      <!-- Email Us -->
      <div class="flex items-center justify-center md:justify-start pt-4 md:pt-0 pl-0 md:pl-8">
        <svg class="w-6 h-6 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
        <div>
          <h4 class="text-lg font-medium uppercase tracking-wider">Email Us</h4>
          <p class="text-sm opacity-90"><a href="mailto:[Email]" class="underline">[Email]</a></p>
        </div>
      </div>

      <!-- Opening Hours -->
      <div class="flex items-center justify-center md:justify-start pt-4 md:pt-0 pl-0 md:pl-8">
        <svg class="w-6 h-6 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <div>
          <h4 class="text-lg font-medium uppercase tracking-wider">Opening Hours</h4>
          <p class="text-sm opacity-90">Mon - Fri: 9am - 6pm</p>
        </div>
      </div>

    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-gradient-to-r`, `from-pink-300`, `via-accent`, `to-pink-300`, `text-white`, `divide-white/30`
- Spacing: `py-8`, `px-4`, `sm:px-6`, `lg:px-8`, `gap-8`, `pt-4`, `md:pt-0`, `pl-0`, `md:pl-8`, `mr-4`
- Typography: `text-lg`, `font-medium`, `uppercase`, `tracking-wider`, `text-sm`, `underline`

### Footer
- **Category:** Footer
- **Position:** bottom
- **Conversion Function:** navigation, credibility
- **Tags:** dark-theme, links, social
- **Reusability:** high

**Reconstructed HTML:**
```html
<footer class="bg-neutral-200 text-neutral-400 py-16">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
      
      <!-- Column 1 -->
      <div>
        <h4 class="text-lg font-medium mb-6 uppercase tracking-wider">Over 20 Years<br>Experience</h4>
        <p class="text-sm text-neutral-300 mb-4">
          Contact us for more information or to receive a free estimate and consultation on your [City] roofing job.
        </p>
        <p class="text-sm text-neutral-300">
          We are highly rated and welcome you to read our Angie's List Reviews and Ratings.
        </p>
      </div>

      <!-- Column 2 -->
      <div>
        <h4 class="text-lg font-medium mb-6 uppercase tracking-wider">Our Services</h4>
        <ul class="text-sm text-neutral-300 space-y-2">
          <li>- Full Roof Replacement</li>
          <li>- Roof Inspections</li>
          <li>- Roof Maintenance</li>
          <li>- Hail Damage Repair</li>
          <li>- Wind Damage Repair</li>
          <li>- Insurance Assistance</li>
          <li>- Attic Ventilation</li>
          <li>- Carpentry</li>
        </ul>
      </div>

      <!-- Column 3 -->
      <div>
        <h4 class="text-lg font-medium mb-6 uppercase tracking-wider">Visit Us</h4>
        <p class="text-sm text-neutral-300">
          [Street Address]<br>
          [Suite/Apt]<br>
          [City, State Zip]
        </p>
      </div>

    </div>

    <div class="mt-16 pt-8 border-t border-neutral-100 flex flex-col items-center">
      <div class="flex space-x-4 mb-4">
        <!-- Social Icons (Placeholders) -->
        <a href="#" class="w-8 h-8 bg-accent flex items-center justify-center rounded-sm text-white">G+</a>
        <a href="#" class="w-8 h-8 bg-blue-600 flex items-center justify-center rounded-sm text-white">f</a>
        <a href="#" class="w-8 h-8 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 flex items-center justify-center rounded-sm text-white">ig</a>
        <a href="#" class="w-8 h-8 bg-black flex items-center justify-center rounded-sm text-white">tk</a>
        <a href="#" class="w-8 h-8 bg-red-600 flex items-center justify-center rounded-sm text-white">yelp</a>
      </div>
      <p class="text-sm text-neutral-300">© 2026 by [Company Name]</p>
    </div>
  </div>
</footer>
<div class="bg-neutral-500 py-4 text-center">
  <a href="#" class="text-xs text-neutral-300 underline">Privacy Policy</a>
</div>
```

**Design Tokens Used:**
- Colors: `bg-neutral-200`, `text-neutral-400`, `text-neutral-300`, `border-neutral-100`, `bg-accent`, `bg-black`, `bg-neutral-500`
- Spacing: `py-16`, `px-4`, `sm:px-6`, `lg:px-8`, `gap-12`, `mb-6`, `mb-4`, `space-y-2`, `mt-16`, `pt-8`, `space-x-4`, `w-8`, `h-8`, `py-4`
- Typography: `text-lg`, `font-medium`, `uppercase`, `tracking-wider`, `text-sm`, `text-xs`, `underline`
- Border Radius: `rounded-sm`

---

## Page: About Us

### About Us Content Section
- **Category:** Text Content
- **Position:** mid page
- **Conversion Function:** education, trust-building
- **Tags:** light-background, text-heavy, image
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="bg-[#f4f4ec] py-24">
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h2 class="text-3xl font-medium text-neutral-200 mb-8 uppercase tracking-wider">About Us</h2>
    
    <p class="text-neutral-100 mb-6">
      [Founder Name] founded [Company Name] in 2003 with just a pickup truck and an extension ladder. What started as a small local business has grown into a proud family-owned roofing company serving the [City] community. Today, [Founder Name] works alongside his son, [Son Name], continuing the company's commitment to honesty, quality workmanship, and personal service.
    </p>
    
    <p class="text-neutral-100 mb-16">
      Our team specializes in residential roof repairs and replacements, ensuring every project is completed with care and attention to detail. We treat every home as if it were our own - a commitment that has helped us become a 5-star contractor on Google and earn the Angie's List Super Service Award for 10 consecutive years.
    </p>

    <div class="flex flex-col md:flex-row justify-center items-center gap-12 mb-16">
      
      <!-- Left Features -->
      <div class="flex flex-col gap-12 text-right">
        <div>
          <div class="flex justify-end mb-2 text-accent">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <h4 class="text-xs font-medium text-neutral-100 uppercase tracking-wider">Superior Materials &<br>Workmanship</h4>
        </div>
        <div>
          <div class="flex justify-end mb-2 text-accent">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <h4 class="text-xs font-medium text-neutral-100 uppercase tracking-wider">Personalized Services For<br>Every Roofing Project</h4>
        </div>
      </div>

      <!-- Center Image -->
      <div class="w-full md:w-auto">
        <img src="[Family Photo URL]" alt="[Founder Name] and Family" class="w-full max-w-sm mx-auto shadow-lg">
        <p class="text-xs text-neutral-100 mt-2">[Founder Name] and Family</p>
      </div>

      <!-- Right Features -->
      <div class="flex flex-col gap-12 text-left">
        <div>
          <div class="flex justify-start mb-2 text-accent">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <h4 class="text-xs font-medium text-neutral-100 uppercase tracking-wider">Insurance Claims<br>Assistance</h4>
        </div>
        <div>
          <div class="flex justify-start mb-2 text-accent">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <h4 class="text-xs font-medium text-neutral-100 uppercase tracking-wider">5-Star Google<br>Contractor</h4>
        </div>
      </div>

    </div>

    <p class="text-neutral-100 mb-16">
      Our trusted team has built a reputation for the high quality and integrity with which they execute each and every project. The majority of our projects are referral based and continue to build a roster of satisfied customers.
    </p>

    <div class="w-full h-px bg-neutral-300 mb-16"></div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-16">
      <div>
        <h3 class="text-xl font-medium text-neutral-200 mb-4 uppercase tracking-wider">Location</h3>
        <p class="text-sm text-neutral-100">
          [Company Name] provides quality roofing services to [City] and surrounding areas for 23 consecutive years. We are proud of our reputation as quality residential roofers who put customer service first.
        </p>
      </div>
      <div>
        <h3 class="text-xl font-medium text-neutral-200 mb-4 uppercase tracking-wider">Contact Us Today!</h3>
        <p class="text-sm text-neutral-100 mb-4">
          At [Company Name] we provide <strong>free inspections!</strong>
        </p>
        <p class="text-sm text-neutral-100">
          Call [Company Name], your [City] roofing company!
        </p>
      </div>
    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-[#f4f4ec]`, `text-neutral-200`, `text-neutral-100`, `text-accent`, `bg-neutral-300`
- Spacing: `py-24`, `px-4`, `sm:px-6`, `lg:px-8`, `mb-8`, `mb-6`, `mb-16`, `gap-12`, `mb-2`, `mt-2`, `gap-16`, `mb-4`
- Typography: `text-3xl`, `font-medium`, `uppercase`, `tracking-wider`, `text-xs`, `text-xl`, `text-sm`
- Shadows: `shadow-lg`

### Call to Action Grid
- **Category:** CTA Grid
- **Position:** lower page
- **Conversion Function:** navigation, direct-response
- **Tags:** image-cards, hover-effects
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="bg-[#f4f4ec] pb-24">
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      
      <!-- Card 1 -->
      <a href="#" class="group block relative overflow-hidden shadow-md">
        <div class="bg-accent text-white text-center py-3 z-10 relative">
          <h3 class="text-lg font-medium uppercase tracking-wider">Work We've Done</h3>
        </div>
        <img src="[House Image URL]" alt="Work Example" class="w-full h-48 object-cover transition duration-400 group-hover:scale-105">
      </a>

      <!-- Card 2 -->
      <a href="#" class="group block relative overflow-hidden shadow-md md:-mt-12">
        <div class="bg-accent text-white text-center py-3 z-10 relative">
          <h3 class="text-lg font-medium uppercase tracking-wider">Contact Us</h3>
        </div>
        <img src="[Laptop Image URL]" alt="Contact Us" class="w-full h-48 object-cover transition duration-400 group-hover:scale-105">
      </a>

      <!-- Card 3 -->
      <a href="#" class="group block relative overflow-hidden shadow-md">
        <div class="bg-accent text-white text-center py-3 z-10 relative">
          <h3 class="text-lg font-medium uppercase tracking-wider">Testimonials</h3>
        </div>
        <img src="[Thank You Card Image URL]" alt="Testimonials" class="w-full h-48 object-cover transition duration-400 group-hover:scale-105">
      </a>

    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-[#f4f4ec]`, `bg-accent`, `text-white`
- Spacing: `pb-24`, `px-4`, `sm:px-6`, `lg:px-8`, `gap-8`, `py-3`, `h-48`, `md:-mt-12`
- Typography: `text-lg`, `font-medium`, `uppercase`, `tracking-wider`
- Shadows: `shadow-md`
- Transitions: `transition`, `duration-400`

---

## Page: Services

### Services Header
- **Category:** Page Header
- **Position:** top
- **Conversion Function:** education
- **Tags:** text-heavy, light-background
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="bg-white pt-16 pb-8">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <p class="text-sm font-medium text-neutral-100 mb-2">Explore our services and get in touch</p>
    <h1 class="text-4xl font-medium text-neutral-200">Our Services</h1>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-white`, `text-neutral-100`, `text-neutral-200`
- Spacing: `pt-16`, `pb-8`, `px-4`, `sm:px-6`, `lg:px-8`, `mb-2`
- Typography: `text-sm`, `font-medium`, `text-4xl`

### Service Grid
- **Category:** Service Grid
- **Position:** mid page
- **Conversion Function:** education, navigation
- **Tags:** cards, images
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="bg-white pb-16">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      
      <!-- Service 1 -->
      <div>
        <img src="[Service 1 Image URL]" alt="Custom Project" class="w-full h-48 object-cover mb-4">
        <p class="text-xs text-neutral-100 mb-1">01.</p>
        <h3 class="text-xl font-medium text-neutral-200 mb-3">Custom Project</h3>
        <p class="text-sm text-neutral-100">
          Explore tailored solutions designed to meet your unique requirements. We collaborate closely to understand your vision and deliver exceptional results that align perfectly with your goals.
        </p>
      </div>

      <!-- Service 2 -->
      <div>
        <img src="[Service 2 Image URL]" alt="Personal Solution Planning" class="w-full h-48 object-cover mb-4">
        <p class="text-xs text-neutral-100 mb-1">02.</p>
        <h3 class="text-xl font-medium text-neutral-200 mb-3">Personal Solution Planning</h3>
        <p class="text-sm text-neutral-100">
          Receive dedicated support to map out strategies for your individual needs. Our approach focuses on understanding your situation and crafting a clear, actionable plan for success.
        </p>
      </div>

      <!-- Service 3 -->
      <div>
        <img src="[Service 3 Image URL]" alt="Expert Guidance Package" class="w-full h-48 object-cover mb-4">
        <p class="text-xs text-neutral-100 mb-1">03.</p>
        <h3 class="text-xl font-medium text-neutral-200 mb-3">Expert Guidance Package</h3>
        <p class="text-sm text-neutral-100">
          Benefit from our in-depth knowledge and experience to navigate complex challenges. This package provides strategic insights and recommendations to empower your decision-making.
        </p>
      </div>

    </div>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-white`, `text-neutral-100`, `text-neutral-200`
- Spacing: `pb-16`, `px-4`, `sm:px-6`, `lg:px-8`, `gap-8`, `h-48`, `mb-4`, `mb-1`, `mb-3`
- Typography: `text-xs`, `text-xl`, `font-medium`, `text-sm`

### Service Inquiry Form
- **Category:** Contact Form
- **Position:** lower page
- **Conversion Function:** lead-gen
- **Tags:** form, light-background
- **Reusability:** high

**Reconstructed HTML:**
```html
<div class="bg-[#f4f4ec] py-16">
  <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2 class="text-3xl font-medium text-neutral-200 mb-4">Service Inquiry</h2>
    <p class="text-sm text-neutral-100 mb-8">
      Fill in the form below to let us know which service you're interested in and how we can help - we'll get back to you as soon as possible.
    </p>

    <form action="#" method="POST" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label for="first-name" class="block text-sm text-neutral-200 mb-1">First name *</label>
          <input type="text" name="first-name" id="first-name" class="block w-full border-neutral-300 border p-2 bg-white focus:ring-accent focus:border-accent sm:text-sm">
        </div>
        <div>
          <label for="last-name" class="block text-sm text-neutral-200 mb-1">Last name *</label>
          <input type="text" name="last-name" id="last-name" class="block w-full border-neutral-300 border p-2 bg-white focus:ring-accent focus:border-accent sm:text-sm">
        </div>
      </div>

      <div>
        <label for="phone" class="block text-sm text-neutral-200 mb-1">Phone number *</label>
        <div class="flex">
          <span class="inline-flex items-center px-3 border border-r-0 border-neutral-300 bg-white text-neutral-100 sm:text-sm">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
          </span>
          <input type="tel" name="phone" id="phone" class="flex-1 block w-full border-neutral-300 border p-2 bg-white focus:ring-accent focus:border-accent sm:text-sm">
        </div>
      </div>

      <div>
        <label for="service" class="block text-sm text-neutral-200 mb-1">Which service are you interested in?</label>
        <select id="service" name="service" class="block w-full border-neutral-300 border p-2 bg-white focus:ring-accent focus:border-accent sm:text-sm">
          <option></option>
          <option>Custom Project</option>
          <option>Personal Solution Planning</option>
          <option>Expert Guidance Package</option>
        </select>
      </div>

      <div>
        <label for="message" class="block text-sm text-neutral-200 mb-1">Add a message or tell us more about what you need</label>
        <input type="text" name="message" id="message" class="block w-full border-neutral-300 border p-2 bg-white focus:ring-accent focus:border-accent sm:text-sm">
      </div>

      <div>
        <button type="submit" class="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium text-white bg-accent hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent">
          Send Request
        </button>
      </div>
    </form>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-[#f4f4ec]`, `text-neutral-200`, `text-neutral-100`, `border-neutral-300`, `bg-white`, `bg-accent`, `text-white`, `hover:bg-red-700`
- Spacing: `py-16`, `px-4`, `sm:px-6`, `lg:px-8`, `mb-4`, `mb-8`, `space-y-6`, `gap-6`, `mb-1`, `p-2`, `px-3`, `ml-1`, `py-3`
- Typography: `text-3xl`, `font-medium`, `text-sm`

---

## Page: Portfolio

### Review Carousel
- **Category:** Testimonial Slider
- **Position:** mid page
- **Conversion Function:** social-proof
- **Tags:** background-image, overlay, carousel
- **Reusability:** medium

**Reconstructed HTML:**
```html
<div class="relative h-[600px] bg-neutral-200 flex items-center justify-center">
  <div class="absolute inset-0">
    <img class="w-full h-full object-cover" src="[Roof Aerial Image URL]" alt="Completed Roof">
    <div class="absolute inset-0 bg-black opacity-20" aria-hidden="true"></div>
  </div>
  
  <div class="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <div class="bg-blue-800/80 p-12 backdrop-blur-sm">
      <p class="text-xl font-bold text-white leading-relaxed mb-6">
        "Five stars for [Founder Name] and [Company Name]. They did a great job with my roof replacement. [Founder Name] and his team were responsive, completed the work in a timely manner, and cleaned up after they were done. I would recommend [Company Name] to anyone looking to replace their roof in [City]."
      </p>
      <p class="text-white italic">
        — [Customer Name], [Date]
      </p>
    </div>
  </div>

  <!-- Carousel Controls -->
  <button class="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/30 hover:bg-white/50 p-2 text-white">
    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
  </button>
  <button class="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/30 hover:bg-white/50 p-2 text-white">
    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
  </button>

  <!-- Carousel Indicators -->
  <div class="absolute bottom-6 left-0 right-0 flex justify-center space-x-2">
    <button class="w-3 h-3 bg-primary"></button>
    <button class="w-3 h-3 bg-white"></button>
    <button class="w-3 h-3 bg-white"></button>
    <button class="w-3 h-3 bg-white"></button>
    <button class="w-3 h-3 bg-white"></button>
    <button class="w-3 h-3 bg-white"></button>
    <button class="w-3 h-3 bg-white"></button>
    <button class="w-3 h-3 bg-white"></button>
    <button class="w-3 h-3 bg-white"></button>
  </div>
</div>
```

**Design Tokens Used:**
- Colors: `bg-neutral-200`, `bg-black`, `bg-blue-800/80`, `text-white`, `bg-white/30`, `hover:bg-white/50`, `bg-primary`, `bg-white`
- Spacing: `h-[600px]`, `px-4`, `sm:px-6`, `lg:px-8`, `p-12`, `mb-6`, `left-4`, `top-1/2`, `p-2`, `right-4`, `bottom-6`, `space-x-2`, `w-3`, `h-3`, `w-8`, `h-8`
- Typography: `text-xl`, `font-bold`, `leading-relaxed`, `italic`
- Effects: `opacity-20`, `backdrop-blur-sm`, `transform`, `-translate-y-1/2`