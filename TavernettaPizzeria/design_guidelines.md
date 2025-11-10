# La Tavernetta Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from premium hospitality brands (Airbnb, high-end restaurant sites) combined with Italian luxury food brands. Focus on creating an immersive, appetite-inducing experience that communicates authenticity and craftsmanship.

**Core Principle**: Warm, inviting darkness with strategic lighting—like stepping into a rustic Italian trattoria at night with candlelit tables.

---

## Typography System

**Primary Font**: Playfair Display (Google Fonts)
- Hero headlines: 700 weight, 4xl-6xl sizes
- Section headings: 600 weight, 3xl-4xl sizes
- Subheadings: 500 weight, xl-2xl sizes

**Secondary Font**: Inter (Google Fonts)
- Body text: 400 weight, base-lg sizes
- Menu items: 500 weight, lg size
- Prices: 600 weight, lg-xl sizes
- Navigation: 500 weight, sm-base sizes

**Italian Accent Font**: Cormorant Garamond for special phrases and decorative elements

---

## Layout & Spacing System

**Tailwind Spacing Units**: Consistently use 4, 6, 8, 12, 16, 20, 24, 32 for all spacing
- Component padding: p-8 to p-12 (mobile), p-16 to p-24 (desktop)
- Section spacing: py-20 (mobile), py-32 (desktop)
- Card gaps: gap-6 to gap-8
- Element margins: mb-4, mb-6, mb-8 for content hierarchy

**Container Strategy**:
- Full-width sections with inner max-w-7xl
- Menu content: max-w-6xl
- Text content: max-w-4xl

---

## Hero Section

**Layout**: Full viewport height (min-h-screen) with layered composition
- Background: Large, high-quality image of wood-fired pizza being pulled from oven, or rustic Italian kitchen scene with warm lighting
- Overlay: Subtle dark gradient for text legibility
- Logo: Centered, large (h-32 to h-40)
- Headline: "Autentična Italijanska Kuhinja" or similar, below logo
- Subheadline: Brief description of wood-fired pizzas and Italian tradition
- CTA Buttons: Two blurred-background buttons ("Pogledaj Meni" primary, "Poruči Dostavu" secondary) with ample spacing between
- Bottom element: Scroll indicator or operating hours badge

---

## Navigation

**Desktop**: Horizontal nav bar, fixed on scroll with blur backdrop
- Logo left, menu items center, CTA button right
- Items: Home, Meni, O Nama, Kontakt, Poruči (button)

**Mobile**: Hamburger menu with full-screen overlay
- Large menu items with generous spacing (py-6)
- Logo remains visible when menu open

---

## Menu Section (Core Feature)

**Category Tabs**: Horizontal scrollable tabs
- Pizza 32cm, Pizza 42cm, Paste, Salate, Sendviči, Prilozi

**Menu Item Cards**: 2-column grid (desktop), 1-column (mobile)
- Each card contains:
  - Item name (Playfair Display, large)
  - Ingredients list (Inter, smaller, subtle)
  - Price (prominent, right-aligned)
  - Small decorative element (leaf icon, separator line)
- Popular items badge: "Najpopularnije" flag on Capricciosa, Diavola, etc.

**Special Callout**: Featured pizza showcase card (larger, with placeholder for pizza image) highlighting signature item

---

## About Section

**Multi-Column Layout**: 2-column on desktop
- Left: Large image of wood-fired oven or rustic interior
- Right: Story content with:
  - Heading: "Naša Priča"
  - Text blocks describing Italian authenticity, wood-fired tradition
  - Key highlights in icon-text pairs:
    - Wood-fired oven icon + "Peć na drva"
    - Italian flag icon + "Autentični recepti"
    - Clock icon + "Od 2019. godine"

---

## Location & Hours Section

**Split Layout**: 2-column (desktop), stacked (mobile)
- Left column:
  - "Radno Vreme" heading
  - Two subsections: "Lokal" and "Dostava"
  - Clean table/list format for hours
  - Contact info (phone, email) with icons
- Right column:
  - Embedded Google Maps (rounded corners, shadow)
  - Address with location pin icon

---

## Footer

**Rich Footer**: 3-column layout (desktop), stacked (mobile)
- Column 1: Logo, tagline "Duh Italije u Beogradu"
- Column 2: Quick links (Meni, O Nama, Kontakt, Politika Privatnosti)
- Column 3: Social media icons (Instagram, Facebook), Wolt delivery badge
- Bottom bar: PIB/MB info, copyright, "Made with ❤️ in Belgrade"

---

## Component Library

**Buttons**:
- Primary: Large (px-8 py-4), rounded-lg, blur backdrop when over images
- Secondary: Outlined version
- Icon buttons: For social media, navigation

**Cards**:
- Menu cards: Subtle border, hover lift effect (translate-y-1)
- Feature cards: For highlights, with icon, title, description

**Icons**: Heroicons (outline style for navigation, solid for accents)

**Forms** (if contact form added):
- Input fields: Rounded, subtle border, focus states
- Textarea for messages
- Submit button matches primary button style

---

## Images Strategy

**Required Images**:
1. **Hero**: Wood-fired pizza or oven scene (1920x1080 min)
2. **About Section**: Interior or oven detail (1200x800)
3. **Menu Featured**: 1-2 hero pizza shots for special items
4. **Background Textures**: Subtle wood grain or rustic patterns (optional overlays)

**Image Treatment**: Warm filter overlay, slight vignette, consistent saturation levels

---

## Animations

**Minimal & Purposeful**:
- Fade-in on scroll for sections (subtle, once)
- Hover lift on menu cards
- Smooth scroll to sections
- Nav blur transition on scroll

**No carousels, no auto-playing animations**—keep it classy and performant.

---

## Responsive Breakpoints

- Mobile: Base styles (single column)
- Tablet: md: (2-column grids where appropriate)
- Desktop: lg: (full multi-column layouts, max 3 columns)

---

This creates a warm, inviting, premium experience that honors La Tavernetta's Italian heritage while providing clear menu information and easy ordering paths.