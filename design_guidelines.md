# تصميم موقع عقاري - مخطط الخير

## Design Approach: Reference-Based (Real Estate Industry Leaders)

Drawing inspiration from Airbnb's property cards, Zillow's filtering system, and modern Middle Eastern real estate platforms. The design combines professional real estate aesthetics with Arabic cultural design principles.

## Core Design Principles
- **Arabic-First Design**: Full RTL support with Arabic typography hierarchy
- **Visual Trust**: Professional imagery and clean layouts to establish credibility
- **Efficient Discovery**: Intuitive filtering and sorting for quick property browsing
- **Mobile-First**: Optimized for Saudi Arabia's mobile-heavy audience

---

## Color Palette

**Light Mode:**
- Primary: 212 90% 45% (Deep blue - trust and professionalism)
- Secondary: 35 85% 55% (Warm gold accent - luxury and value)
- Background: 0 0% 98% (Soft white)
- Surface: 0 0% 100% (Pure white cards)
- Text Primary: 220 20% 15% (Dark slate)
- Text Secondary: 220 15% 45% (Medium gray)
- Success: 145 65% 45% (Green for "متاح")
- Border: 220 15% 88% (Light borders)

**Dark Mode:**
- Primary: 212 80% 60% (Lighter blue)
- Secondary: 35 75% 65% (Lighter gold)
- Background: 220 25% 8% (Deep dark blue-gray)
- Surface: 220 20% 12% (Elevated dark cards)
- Text Primary: 0 0% 95% (Near white)
- Text Secondary: 220 10% 70% (Light gray)

---

## Typography

**Arabic Fonts (Google Fonts):**
- Primary: 'Tajawal' (700 for headings, 500 for subheadings, 400 for body)
- Secondary: 'Cairo' (600 for buttons and labels)

**Hierarchy:**
- Hero Heading: text-5xl md:text-6xl font-bold
- Section Headings: text-3xl md:text-4xl font-bold
- Card Titles: text-xl md:text-2xl font-semibold
- Body Text: text-base md:text-lg
- Labels/Meta: text-sm font-medium
- Price Display: text-2xl md:text-3xl font-bold

---

## Layout System

**Spacing Units:** Tailwind units of 3, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6 md:p-8
- Section spacing: py-16 md:py-24
- Card gaps: gap-6 md:gap-8
- Form spacing: space-y-4

**Container Strategy:**
- Max width: max-w-7xl mx-auto
- Side padding: px-4 md:px-6 lg:px-8
- Property grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

---

## Component Library

### Hero Section
- Full-width background with property imagery overlay
- Centered Arabic headline with gradient text effect
- Search bar with instant filtering (area, price, location)
- Floating stats cards (total properties, areas covered)
- Height: min-h-[70vh]

### Property Cards
- Aspect ratio 4:3 image with overlay badge (متاح/محجوز/مباع)
- Right-aligned text layout (RTL)
- Icon-based property specs (area, street, direction icons via Heroicons)
- Price prominently displayed in top-left
- Hover effect: gentle lift (translate-y-1) with shadow enhancement
- WhatsApp quick action button on hover

### Filter System
- Sticky filter bar below hero
- Dual range sliders (area: 64-1324 m², price: 550K-3.8M SAR)
- Dropdown selects: location, facing direction, availability
- Sort dropdown: price/area ascending/descending
- Reset filters button
- Show results count

### Admin Dashboard
- Sidebar navigation with icons (العقارات، إضافة عقار، الإعدادات)
- Data table with inline editing
- Drag-and-drop image uploader with instant preview
- Quick status toggle (متاح ↔ محجوز ↔ مباع)
- Bulk actions (delete, export)
- Analytics cards (total listings, views, inquiries)

### Contact Elements
- Floating WhatsApp button (bottom-left for RTL)
- Call-to-action section with blurred background
- Social media icon bar (TikTok, Instagram, Snapchat)
- Newsletter signup with WhatsApp integration

---

## Images

**Hero Section:**
- Large aerial view of modern Saudi residential development
- Professional architectural photography with blue sky
- Subtle overlay gradient (from transparent to primary/20)

**Property Cards:**
- 4:3 ratio professional property photos
- Consistent lighting and angles
- Placeholder: Modern Saudi villa/land imagery

**CTA Sections:**
- Background: Panoramic Riyadh skyline at golden hour
- Backdrop blur on text containers

---

## Interactions & Animations

**Minimal Approach:**
- Card hover: smooth scale(1.02) and shadow expansion over 200ms
- Filter changes: 150ms ease-out transitions
- Page transitions: fade-in content on scroll (intersection observer)
- Button hovers: background opacity changes only
- No autoplay carousels or distracting motion

---

## Arabic RTL Specifics

- Direction: `dir="rtl"` on html element
- Text alignment: text-right as default
- Flex/Grid: Use `flex-row-reverse` and `justify-end` appropriately
- Icons: Mirror directional icons (arrows, chevrons)
- Number formatting: ١٢٣,٤٥٦ or 123,456 based on user preference
- Currency: Always include "ر.س" (SAR) after numbers

---

## Dark Mode Implementation

- Consistent across all pages including forms and inputs
- Toggle in header (sun/moon icon)
- Input fields: darker backgrounds with lighter borders
- Cards: elevated with subtle border-top accent in primary color
- Preserve image vibrancy with proper overlays