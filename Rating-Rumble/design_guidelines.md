# Design Guidelines: Tinder-Style Rating Application

## Design Approach

**Reference-Based Approach**: Tinder-inspired dating app aesthetic
- Card-based swipe interface with smooth animations
- Clean, minimalist layouts prioritizing visual hierarchy
- Modern, friendly interaction patterns
- Mobile-first responsive design

## Typography

**Font Families** (via Google Fonts CDN):
- Primary: Inter (400, 500, 600, 700) - UI elements, body text, ratings
- Accent: Poppins (600, 700) - Headers, person names

**Type Scale**:
- Person Names: text-2xl to text-3xl, font-bold (Poppins)
- Category Labels: text-sm, font-medium, uppercase, tracking-wide
- Ratings/Scores: text-4xl to text-5xl, font-bold (prominent display)
- Body Text: text-base, font-normal
- Comments: text-sm, italic
- Leaderboard Entries: text-lg, font-semibold

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16
- Card padding: p-6 to p-8
- Section spacing: space-y-6 to space-y-8
- Button spacing: px-8, py-4
- Form gaps: gap-4 to gap-6

**Container Strategy**:
- Main swipe area: max-w-md mx-auto (centered mobile-style card)
- Leaderboard: max-w-4xl mx-auto (wider dashboard view)
- Full viewport height: min-h-screen with flex centering

## Core Components

### 1. Swipe Card Interface
- Large card (400-500px height) with rounded-3xl corners
- Person name prominently at top with VIP badge if applicable
- Photo placeholder area (280-320px height) with gradient overlay
- Card sits centered with subtle shadow (shadow-2xl)
- Swipe gesture area fills majority of viewport

### 2. Rating Interface (within card or modal)
- Four horizontal rating sliders (Apparence, Humour, Intelligence, Personnalité)
- Each slider: 1-10 scale with incremental dots/markers visible
- Real-time score display (large numbers) beside each slider
- Star or heart iconography (Heroicons) for visual appeal
- Comment textarea below ratings: min-h-24, rounded borders
- Submit button: Full-width, rounded-full, prominent

### 3. Navigation Header
- Fixed top bar with app title centered
- Leaderboard icon/button (top-right)
- Back button when in leaderboard view (top-left)
- Height: h-16, subtle border-bottom

### 4. Action Buttons (Swipe Controls)
- Two circular buttons below card: Skip & Rate
- Size: w-16 h-16 to w-20 h-20
- Icons: Heroicons (x-mark for skip, heart/star for rate)
- Floating above background with shadow
- Positioned: gap-8 between buttons, centered horizontally

### 5. Leaderboard Dashboard
- Tabbed navigation: "Général", "Apparence", "Humour", "Intelligence", "Personnalité"
- Tabs: Horizontal scroll on mobile, pill-style active state
- List items: Ranked cards with:
  - Position number (large, accent)
  - Person name with VIP badge
  - Overall/category score (prominent)
  - Mini bar chart showing all 4 category scores
  - Comment preview (truncated, expandable)
- Top 3 podium visualization with larger cards
- Alternating row backgrounds for readability

### 6. VIP Badge Component
- Small pill badge: "VIP" text
- Positioned: Absolute top-right of card or inline with name
- Size: px-3 py-1, text-xs, rounded-full

### 7. Progress Indicator
- Shows "Person X of 39" at bottom of swipe view
- Small progress bar showing completion percentage
- Text: text-sm, centered

## Layout Patterns

### Swipe View (Main Screen)
```
[Fixed Header: Logo + Leaderboard Button]
[Centered Card Container]
  [Person Card with photo placeholder]
[Action Buttons: Skip | Rate]
[Progress Indicator]
```

### Rating Modal/View
```
[Person Name + VIP Badge]
[Photo (if shown)]
[Rating Slider: Apparence 1-10]
[Rating Slider: Humour 1-10]
[Rating Slider: Intelligence 1-10]
[Rating Slider: Personnalité 1-10]
[Comment Textarea]
[Submit Button]
```

### Leaderboard View
```
[Header with Back Button]
[Category Tabs: Scrollable]
[Top 3 Podium Cards - Special Layout]
[Ranked List Items 4+]
  - #4 [Name] [VIP?] [Score] [Mini Chart] [Comment]
  - #5 [Name] [VIP?] [Score] [Mini Chart] [Comment]
  ...
```

## Icons
**Library**: Heroicons (via CDN)
- heart: Rating/like action
- x-mark: Skip action
- star: VIP indicator, rating display
- chart-bar: Leaderboard navigation
- arrow-left: Back navigation
- trophy: Top rankings

## Responsive Behavior
- Mobile (base): Single column, full-width cards (max-w-md)
- Tablet (md:): Same layout, larger card dimensions
- Desktop (lg:): Card remains centered mobile-style, leaderboard expands to 2-column grid for list items

## Images
**Photo Placeholders**: 
- Gradient backgrounds with initials or silhouette icon
- Aspect ratio: 4:3 or 1:1
- Positioned: Top portion of swipe card
- Size: w-full, h-64 to h-80

No actual photos needed initially - use gradient placeholders with person initials centered.

## Animation Strategy (Minimal)
- Card swipe: Transform translateX with spring physics
- Rating submission: Subtle scale bounce on card
- Tab switching: Smooth fade transition
- Avoid excessive animations - keep interface snappy