# Design System

## Colors

### Brand
- `--color-brand`: #6366f1 (Primary action, selection, current state)
- `--color-brand-dark`: #4f46e5 (Hover state)
- `--color-brand-light`: #818cf8 (Active state, accents)

### Neutrals
- `--color-surface`: #0f172a (Background)
- `--color-surface-light`: #1e293b (Cards, panels, sidebar)
- `--color-surface-lighter`: #334155 (Borders, dividers)
- `--color-ink`: #f8fafc (Primary text)
- `--color-muted`: #94a3b8 (Secondary text, placeholders)

### Semantic
- `--color-accent`: #06b6d4 (Secondary accent, used sparingly)
- Success: emerald-400 / emerald-500/10
- Warning: amber-400 / amber-500/10
- Error: red-400 / red-500/10
- Info: blue-400 / blue-500/10

## Typography

### Font Stack
`Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`

### Scale (fixed rem)
- xs: 0.75rem (12px) — captions, labels
- sm: 0.875rem (14px) — secondary text
- base: 1rem (16px) — body
- lg: 1.125rem (18px) — subheadings
- xl: 1.25rem (20px) — section titles
- 2xl: 1.5rem (24px) — page titles
- 3xl: 1.875rem (30px) — hero (marketing only)
- 4xl: 2.25rem (36px) — hero (marketing only)
- 5xl: 3rem (48px) — hero (marketing only)

### Weights
- font-medium: 500 — labels, secondary
- font-semibold: 600 — headings, buttons
- font-bold: 700 — primary headings, stats

### Line Height
- leading-tight: 1.25 — headings
- leading-relaxed: 1.625 — body text

## Spacing

### Scale (4px base)
- 1: 0.25rem (4px)
- 2: 0.5rem (8px)
- 3: 0.75rem (12px)
- 4: 1rem (16px)
- 5: 1.25rem (20px)
- 6: 1.5rem (24px)
- 8: 2rem (32px)
- 10: 2.5rem (40px)
- 12: 3rem (48px)
- 16: 4rem (64px)

## Components

### Buttons
- Primary: `bg-brand hover:bg-brand-dark text-white rounded-xl px-4 py-3 font-semibold`
- Secondary: `border border-surface-lighter text-muted hover:text-ink hover:bg-surface-light/50 rounded-xl px-4 py-3 font-semibold`
- Sizes: sm (py-2 px-4), md (py-3 px-6), lg (py-4 px-8)
- States: default, hover (scale 1.02), active (scale 0.98), disabled (opacity-50)

### Cards
- Standard: `bg-surface-light border border-surface-lighter rounded-xl p-6`
- Interactive: hover:border-brand/30 transition-all

### Inputs
- `bg-surface border border-surface-lighter rounded-xl px-4 py-3 text-ink placeholder-muted focus:ring-2 focus:ring-brand/50 focus:border-brand outline-none`

### Badges
- Success: `bg-emerald-500/10 text-emerald-400 rounded-full px-2 py-1 text-xs font-medium`
- Warning: `bg-amber-500/10 text-amber-400 rounded-full px-2 py-1 text-xs font-medium`
- Error: `bg-red-500/10 text-red-400 rounded-full px-2 py-1 text-xs font-medium`

### Tables
- Header: `border-b border-surface-lighter text-muted font-medium`
- Row: `border-b border-surface-lighter/50 hover:bg-surface-lighter/30 transition-colors`
- Cell: `py-3 px-4`

## Motion

### Duration
- Fast: 150ms (micro-interactions, hover)
- Normal: 200ms (transitions, reveals)
- Slow: 300ms (page transitions, modals)

### Easing
- easeOut: `cubic-bezier(0, 0, 0.2, 1)` — most transitions
- easeInOut: `cubic-bezier(0.4, 0, 0.2, 1)` — bidirectional

### Patterns
- Fade in: opacity 0 → 1
- Slide up: y: 8px → 0, opacity 0 → 1
- Scale: scale 0.98 → 1 (buttons)

### Reduced Motion
All animations respect `@media (prefers-reduced-motion: reduce)`.

## Layout

### Grid
- Dashboard stats: `grid-cols-1 sm:grid-cols-2 xl:grid-cols-4`
- Cards: `grid-cols-1 md:grid-cols-2 xl:grid-cols-3`
- Features: `grid-cols-1 md:grid-cols-3`

### Container
- Max width: 7xl (1280px)
- Padding: px-4 sm:px-6 lg:px-8

### Z-Index Scale
- Dropdown: 10
- Sticky header: 30
- Modal overlay: 40
- Sidebar mobile: 50

## Icons

- Library: Heroicons (outline style)
- Stroke width: 1.5px
- Size: w-5 h-5 (20px) for UI, w-6 h-6 (24px) for hero
- Color: inherits from text color

## Accessibility

- Contrast ratio: ≥ 4.5:1 for body text, ≥ 3:1 for large text
- Focus visible: outline-none replaced with ring-2 focus states
- Keyboard navigation: all interactive elements reachable
- Screen reader: aria-labels on icon-only buttons
