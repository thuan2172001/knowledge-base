# Plan: Update UI Theme, Typography & Layout (Ionic-style)

**Date:** 2026-04-15  
**Status:** Planning  
**Priority:** High  
**Scope:** Global UI/UX redesign for Knowledge Base docs

---

## Context

Current state: Basic Docusaurus setup with green theme. Goal: Match Ionic Framework's modern, professional UI/UX with improved typography hierarchy, layout spacing, and visual hierarchy.

Reference: Ionic docs (ionicframework.com) - clean white theme, professional typography, excellent spacing, responsive sidebar.

---

## Objectives

1. **Typography** - Implement professional font pairing (heading/body)
2. **Color Theme** - Modern, minimal color palette (Ionic-inspired)
3. **Layout** - Improve spacing, readability, visual hierarchy
4. **Components** - Enhance navbar, sidebar, content area, footer
5. **Responsive** - Better mobile/tablet experience
6. **Dark Mode** - Seamless dark theme support

---

## Key Changes Breakdown

### 1. Typography & Font Pairing
**File:** `src/css/custom.css`

- **Headings:** Inter or Poppins (clean, professional)
- **Body:** System font stack optimized for readability
- **Font sizes:** Establish proper hierarchy (h1-h6, paragraph, code)
- **Line height:** 1.6 for body (better readability)
- **Letter spacing:** Refined for headers
- **Font weights:** Clear distinction between levels

**Implementation:**
- Add `@import` for Google Fonts (Inter or Poppins)
- Update `:root` CSS variables for font families
- Define typography scale (h1: 2.5rem, h2: 2rem, etc.)
- Set responsive font sizes (mobile vs desktop)

---

### 2. Color Theme & Palette
**File:** `docusaurus.config.js`, `src/css/custom.css`

**Light Mode:**
- Primary: Modern blue/green (like Ionic's approach)
- Text: Dark gray (#1a1a1a) for WCAG AA contrast
- Backgrounds: Clean white (#ffffff), subtle grays
- Borders: Minimal, light gray (#e8e8e8)
- Accents: Highlight color for interactive elements

**Dark Mode:**
- Background: Deep dark (#0f0f0f or #1a1a1a)
- Text: Light gray (#e8e8e8)
- Surfaces: Slightly lighter (#2a2a2a)
- Borders: Subtle dark borders

**Implementation:**
- Define comprehensive color palette in `:root`
- Use CSS variables for all colors
- Update `--ifm-color-*` for Docusaurus defaults
- Apply to navbar, sidebar, content, footer

---

### 3. Layout & Spacing
**File:** `src/css/custom.css`

- **Content max-width:** 1200px (optimal reading line length)
- **Spacing scale:** 0.5rem, 1rem, 1.5rem, 2rem, 3rem, 4rem
- **Navbar:** Better padding, icon spacing
- **Sidebar:** Improved item spacing, hover states
- **Content:** Better margins, heading spacing
- **Footer:** Already improved, but sync with design system

---

### 4. Component Enhancements

#### A. Navbar
- Higher padding/height for better touch targets
- Improved logo styling
- Better navbar item spacing
- Refined hover states

#### B. Sidebar
- Larger click targets (44px minimum)
- Better spacing between items
- Improved active state styling
- Smooth transitions on hover

#### C. Content Area
- Better max-width constraint
- Improved code block styling
- Better table styling
- Better blockquote styling

#### D. Footer
- Already updated (from previous work)
- Ensure font sizing matches new typography scale

---

### 5. Responsive Design
- Mobile: Stack layout, larger text, proper touch targets
- Tablet: Optimized sidebar width
- Desktop: Full layout with proper spacing

---

## Implementation Steps

### Phase 1: Typography Foundation
1. Import Google Fonts (Inter or Poppins)
2. Define typography CSS variables
3. Update body, heading, code styles
4. Test across browser zoom levels

### Phase 2: Color Palette
1. Define comprehensive color variables
2. Update Docusaurus theme config
3. Apply to all components
4. Test dark mode

### Phase 3: Layout & Spacing
1. Define spacing scale in CSS variables
2. Update component spacing
3. Test responsive behavior
4. Verify readability

### Phase 4: Component Polish
1. Enhance navbar styling
2. Improve sidebar UX
3. Polish content area
4. Refine footer (sync with new system)

### Phase 5: Testing & Refinement
1. Visual regression testing
2. Accessibility audit (WCAG AA compliance)
3. Mobile device testing
4. Dark mode verification
5. Performance check

---

## Files to Modify

```
src/css/custom.css                    # Main typography & theme
docusaurus.config.js                  # Color config, navbar items
docs/content/**/*.md                  # Content won't change, but layout will look different
```

---

## Design System Values

### Typography Scale
```
h1: 2.5rem (40px)
h2: 2rem (32px)
h3: 1.75rem (28px)
h4: 1.5rem (24px)
h5: 1.25rem (20px)
h6: 1rem (16px)
body: 1rem (16px)
small: 0.875rem (14px)
```

### Spacing Scale
```
xs: 0.5rem (8px)
sm: 1rem (16px)
md: 1.5rem (24px)
lg: 2rem (32px)
xl: 3rem (48px)
2xl: 4rem (64px)
```

### Color Palette (Example)
```
Primary: #0066cc (professional blue)
Success: #2e8555 (keep green from original)
Text: #1a1a1a (light mode)
Bg: #ffffff (light mode)
Border: #e8e8e8 (light mode)
```

---

## Acceptance Criteria

✅ Typography matches professional design (Ionic-style)  
✅ Color palette is cohesive across light/dark modes  
✅ Spacing is consistent using defined scale  
✅ All components have proper hover/active states  
✅ Mobile responsive (320px - 768px - 1200px+ tested)  
✅ WCAG AA compliance for color contrast  
✅ Font loading performance optimized  
✅ Dark mode works seamlessly  
✅ No layout shifts or CLS issues  
✅ All interactive elements have minimum 44x44px touch target  

---

## Notes

- Use Google Fonts (Inter/Poppins) for consistent performance
- Leverage Docusaurus CSS variables for maximum compatibility
- Test on real devices, not just browser emulation
- Consider system preferences (prefers-reduced-motion, prefers-color-scheme)
- Document final design system for future consistency
