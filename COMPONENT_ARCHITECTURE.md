# 🏗️ Component Architecture

## Component Tree

```
Index.tsx (Main Page)
│
├── ScrollProgress (Fixed top)
│   └── Animated progress bar
│
├── Navbar (Sticky header)
│   ├── Logo
│   ├── Navigation links
│   └── Mobile menu
│
├── Hero (Full screen)
│   ├── Background image
│   ├── Parallax title
│   ├── CTA buttons (magnetic)
│   └── Scroll indicator
│
├── RestaurantStory (Scroll animation)
│   └── Stacked cards reveal
│
├── EnhancedMenuHighlights ⭐ NEW
│   ├── MenuFilters
│   │   └── Filter chips (6 options)
│   ├── Grid Layout
│   │   └── MenuCard[] (flip cards)
│   │       ├── Front: Image + price
│   │       └── Back: Details + ingredients
│   └── CTA button
│
├── EnhancedReservation ⭐ NEW
│   ├── Progress Indicator (3 steps)
│   ├── Step 1: Details
│   │   ├── PartySizeSelector
│   │   │   ├── Quick buttons (1,2,4,6)
│   │   │   ├── Custom counter
│   │   │   └── Visual guest icons
│   │   ├── Date picker
│   │   ├── Time dropdown
│   │   └── Contact form
│   ├── Step 2: Preferences
│   │   ├── OccasionSelector
│   │   │   └── 6 occasion cards
│   │   └── Special requests
│   ├── Step 3: Confirmation
│   │   └── Booking summary card
│   └── Step 4: Success
│       └── Celebration screen
│
├── RestaurantShowcase
├── RestaurantFeatures
├── Testimonials
├── ChefSection
├── Footer
│
└── FloatingActionButton ⭐ NEW (Fixed bottom-right)
    ├── Main FAB
    └── Quick actions (3)
        ├── Call
        ├── Reserve
        └── Menu
```

---

## Component Relationships

### Data Flow

```
EnhancedMenuHighlights
  ├─ useState: activeFilters[]
  ├─ menuItems (static data)
  │
  ├─▶ MenuFilters
  │    ├─ Props: activeFilters, onFilterChange
  │    └─ Emits: filter toggle events
  │
  └─▶ MenuCard (multiple)
       └─ Props: dish data + flags

EnhancedReservation
  ├─ useState: step (1-4)
  ├─ useState: formData {}
  │
  ├─▶ PartySizeSelector
  │    ├─ Props: size, onSizeChange
  │    └─ Emits: guest count updates
  │
  └─▶ OccasionSelector
       ├─ Props: selected, onSelect
       └─ Emits: occasion changes
```

---

## State Management

### Local Component State

```typescript
// Menu Section
activeFilters: string[]        // Current active filters
filteredItems: MenuItem[]      // Computed filtered list

// Reservation Section
step: number                   // Current wizard step (1-4)
formData: ReservationData      // All form fields
{
  name: string
  email: string
  phone: string
  date: string
  time: string
  guests: number
  occasion: string
  specialRequests: string
}

// Individual Components
isFlipped: boolean            // MenuCard flip state
isExpanded: boolean           // FAB expansion state
scrollProgress: number        // Scroll percentage
```

---

## Props Interfaces

### MenuCard
```typescript
interface MenuCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  tags?: string[];
  ingredients?: string[];
  isChefsPick?: boolean;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  isSeasonal?: boolean;
}
```

### MenuFilters
```typescript
interface MenuFiltersProps {
  activeFilters: string[];
  onFilterChange: (filters: string[]) => void;
}
```

### OccasionSelector
```typescript
interface OccasionSelectorProps {
  selected: string;
  onSelect: (occasion: string) => void;
}
```

### PartySizeSelector
```typescript
interface PartySizeSelectorProps {
  size: number;
  onSizeChange: (size: number) => void;
}
```

---

## Event Flow

### Menu Interaction
```
User clicks filter chip
  ↓
MenuFilters.onClick()
  ↓
onFilterChange(newFilters)
  ↓
EnhancedMenuHighlights updates state
  ↓
filteredItems recalculated
  ↓
MenuCard components re-render
  ↓
Staggered animation plays
```

### Card Flip
```
User clicks MenuCard
  ↓
onClick() toggles isFlipped
  ↓
CSS transform: rotateY(180deg)
  ↓
700ms animation
  ↓
Back side visible
```

### Reservation Flow
```
User fills Step 1
  ↓
Clicks "Next"
  ↓
nextStep() increments step
  ↓
Step 2 slides in
  ↓
User selects occasion
  ↓
onSelect() updates formData
  ↓
Clicks "Next"
  ↓
Step 3 shows preview
  ↓
User clicks "Submit"
  ↓
Form validation
  ↓
handleSubmit()
  ↓
Success animation (Step 4)
```

---

## Styling Architecture

### CSS Layers
```css
@layer base {
  /* Reset + base styles */
}

@layer components {
  /* Reusable component classes */
  .button-primary
  .glass-card-enhanced
  .restaurant-chip
}

@layer utilities {
  /* Animation utilities */
  .fade-in-up
  .reveal-scale
  .slide-in-left
}
```

### Animation System
```
Keyframes defined → CSS classes → Applied via className
```

### Responsive Strategy
```
Mobile First (default)
  ↓
sm: 640px  (tablets)
  ↓
md: 768px  (small laptops)
  ↓
lg: 1024px (desktops)
  ↓
xl: 1280px (large screens)
```

---

## Performance Optimizations

### Rendering
- ✅ React.memo for expensive components
- ✅ useState for local state only
- ✅ Computed values (filteredItems)
- ✅ Event handler memoization

### Animations
- ✅ CSS transforms (GPU accelerated)
- ✅ No layout thrashing
- ✅ RequestAnimationFrame for scroll
- ✅ Passive event listeners

### Bundle Size
- ✅ Tree-shaking enabled
- ✅ Code splitting (routes)
- ✅ Lazy loading potential
- ✅ Minimal dependencies

---

## Accessibility Tree

```
<main>
  <section aria-label="Menu">
    <div role="group" aria-label="Filters">
      <button role="button">Filter</button>
    </div>
    <div role="grid" aria-label="Dishes">
      <article role="gridcell">
        <button aria-label="View details">
          Menu Card
        </button>
      </article>
    </div>
  </section>

  <section aria-label="Reservation">
    <form>
      <fieldset aria-label="Step 1">
        <legend>Basic Information</legend>
        <input aria-label="Name" />
      </fieldset>
    </form>
  </section>
</main>
```

---

## File Dependencies

```
Index.tsx
  ↓ imports
  ├─ Hero.tsx
  ├─ EnhancedMenuHighlights.tsx
  │   ├─ MenuFilters.tsx
  │   │   └─ lucide-react
  │   └─ MenuCard.tsx
  │       └─ lucide-react
  ├─ EnhancedReservation.tsx
  │   ├─ OccasionSelector.tsx
  │   │   └─ lucide-react
  │   ├─ PartySizeSelector.tsx
  │   │   └─ lucide-react
  │   └─ sonner (toast)
  ├─ ScrollProgress.tsx
  └─ FloatingActionButton.tsx
      └─ lucide-react

All components use:
  - React
  - TypeScript
  - Tailwind classes
  - index.css utilities
```

---

## Testing Strategy

### Unit Tests (Future)
```typescript
// MenuFilters.test.tsx
test('filters update on click')
test('active state applies correctly')
test('icons animate on selection')

// MenuCard.test.tsx
test('card flips on click')
test('badges render conditionally')
test('ingredients display correctly')

// EnhancedReservation.test.tsx
test('wizard progresses through steps')
test('form validates required fields')
test('success screen shows after submit')
```

### Integration Tests
```typescript
test('menu filters affect card display')
test('reservation flow completes')
test('form data persists across steps')
```

### E2E Tests
```typescript
test('user can filter and view dish details')
test('user can complete full booking flow')
test('mobile navigation works')
```

---

## Deployment Architecture

```
Development
  ↓
npm run build
  ↓
Vite bundles
  ↓
dist/
  ├─ index.html
  ├─ assets/
  │   ├─ index-[hash].js
  │   ├─ index-[hash].css
  │   └─ images/
  └─ ...
  ↓
Deploy to hosting
  ↓
CDN distribution
```

---

## Future Architecture Considerations

### Backend Integration
```
Frontend (React)
  ↓ API calls
Backend (Node/Express/etc)
  ↓ Database queries
PostgreSQL/MongoDB
```

### State Management (if scaled)
```
Redux/Zustand for global state
  ├─ User session
  ├─ Cart (if ordering)
  ├─ Reservations
  └─ Preferences
```

### Real-time Features
```
WebSocket connection
  ↓ Live updates
  ├─ Table availability
  ├─ Booking confirmations
  └─ Kitchen status
```

---

**This architecture is designed for**:
- 📈 Scalability
- 🔧 Maintainability
- ⚡ Performance
- ♿ Accessibility
- 🎨 Extensibility

Ready to grow with your restaurant! 🍽️
