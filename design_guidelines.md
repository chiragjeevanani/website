# E-Commerce Platform Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern e-commerce leaders (Shopify, Etsy, contemporary Amazon) with emphasis on visual product presentation, seamless shopping flow, and professional admin interfaces.

**Core Principles**: Product-first visual hierarchy, frictionless checkout experience, trustworthy design language, clear administrative workflows.

---

## Typography System

**Font Families** (via Google Fonts):
- **Primary (UI)**: Inter - Clean, modern sans-serif for interface elements, buttons, navigation
- **Headings**: Poppins - Bold, impactful for product titles and section headers
- **Body/Description**: Inter - Optimal readability for product descriptions and content

**Type Scale**:
- Hero/Page Titles: text-4xl to text-6xl (Poppins, font-bold)
- Product Titles: text-xl to text-2xl (Poppins, font-semibold)
- Section Headers: text-2xl to text-3xl (Poppins, font-semibold)
- Body Text: text-base (Inter, font-normal)
- Small/Meta: text-sm (Inter, font-medium)
- Buttons/CTAs: text-base (Inter, font-semibold)

---

## Layout System

**Spacing Units**: Consistent tailwind spacing using **4, 6, 8, 12, 16, 20, 24** units
- Component padding: p-4, p-6, p-8
- Section spacing: py-12, py-16, py-20 (desktop), py-8, py-12 (mobile)
- Grid gaps: gap-4, gap-6, gap-8
- Element margins: mb-4, mb-6, mb-8

**Container Strategy**:
- Full-width sections: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
- Product grids: max-w-7xl
- Checkout/Forms: max-w-4xl
- Content sections: max-w-6xl

**Grid Systems**:
- Product catalog: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Admin dashboard stats: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Checkout: lg:grid-cols-3 (2 cols form, 1 col summary)

---

## Component Library

### Navigation
**Public Header**: Full-width, sticky navigation with logo (left), search bar (center), cart icon + user menu (right). Height: h-16 to h-20. Include category dropdown/mega-menu for product browsing.

**Admin Sidebar**: Fixed left sidebar (w-64) with dashboard icon navigation, collapsible on mobile (hamburger menu).

### Product Components

**Product Card**: 
- Image container: aspect-square with object-cover
- Content padding: p-4
- Stack: Image → Title (2 lines, truncate) → Price (large, bold) → Add to Cart button (full-width)
- Hover: Subtle lift (transform + shadow)

**Product Gallery**:
- Main image: Large viewport (aspect-square or 4:3)
- Thumbnail strip below: 4-6 thumbnails, horizontal scroll on mobile
- Grid layout alternative for desktop: Main image (2/3 width) + thumbnail grid (1/3)

**Product Detail Layout**:
- Two-column: lg:grid-cols-2
- Left: Image gallery
- Right: Title, price, stock indicator, description, quantity selector, add-to-cart CTA

### Cart & Checkout

**Cart Drawer/Page**:
- Item row: Thumbnail (small) + Title/Details + Quantity controls + Price + Remove
- Sticky footer: Subtotal + Checkout button

**Checkout Flow**:
- Three-column layout (lg): Shipping form (col-span-2) + Order summary sidebar (col-span-1, sticky)
- Progress indicator: Step badges (Shipping → Payment → Confirm)
- Form inputs: Grouped sections with clear labels, generous padding

### Admin Dashboard

**Stats Cards**: 
- Four-column grid with large numbers (text-4xl), labels below, icons top-right
- Card padding: p-6 to p-8
- Subtle border, rounded corners

**Data Tables**:
- Striped rows for readability
- Action buttons (Edit, Delete, View) right-aligned
- Sortable headers, pagination controls below
- Mobile: Card layout instead of table

**Product Management**:
- Image upload: Drag-and-drop zone + file input, preview thumbnails grid
- Form layout: Two-column for desktop (details left, pricing/stock right)

### Forms & Inputs

- Input height: h-12
- Padding: px-4, py-3
- Border radius: rounded-lg
- Labels: text-sm font-medium mb-2
- Error messages: text-sm text-red-600 mt-1
- Buttons: h-12, px-8, rounded-lg, full-width on mobile

### Buttons

**Primary CTA**: Large (px-8 py-3), rounded-lg, font-semibold
**Secondary**: Outlined variant, same sizing
**Icon buttons**: Square (h-10 w-10), rounded-full for cart/user
**Buttons on images**: Backdrop blur (backdrop-blur-sm), semi-transparent background

### Status Badges
- Pill shape: rounded-full, px-3 py-1, text-xs font-medium
- Order statuses: Distinct visual treatment per status

---

## Page-Specific Layouts

### Homepage
- **Hero**: Full-width with large product imagery/lifestyle photo, centered text overlay (h1 + subtitle + CTA), height: min-h-[70vh]
- **Featured Products**: 3-4 column grid, section header with "View All" link
- **Category Showcase**: 2-3 column grid with category cards (image + label overlay)
- **Trust Indicators**: Icon row (Free Shipping, Returns, Support)

### Product Listing
- **Filters Sidebar**: Desktop left sidebar (w-64), mobile drawer. Category checkboxes, price range, sort dropdown
- **Product Grid**: Main area, responsive columns
- **Top Bar**: Search results count + sort dropdown + view toggle (grid/list)

### Order History/Details
- **Order Cards**: Timeline-style with order number, date, status badge, items preview
- **Order Detail**: Two sections - Items table + Shipping/Payment info cards

---

## Icons
**Library**: Heroicons (via CDN) - consistent, modern iconography
- Navigation: Shopping cart, user circle, search, menu
- Product: Star (ratings), heart (wishlist), plus/minus (quantity)
- Admin: Chart, users, box, settings
- Status: Check circle, clock, truck (shipping)

---

## Images

**Hero Section**: Large lifestyle/product photography showcasing featured products or brand aesthetic. Use high-quality e-commerce photography with products in context. Dimensions: 1920x1080 minimum.

**Product Images**: Square format (1:1 ratio), white/neutral backgrounds for catalog, lifestyle shots in gallery. Multiple angles per product.

**Category Banners**: Wide format (16:9 or 21:9) with subtle product imagery or textures.

**Placement**: Homepage hero, category pages, product detail galleries, about/story sections.