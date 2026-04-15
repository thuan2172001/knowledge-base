# Plan: Fix Header Alignment & Right Sidebar (TOC) UI/UX

**Date:** 2026-04-15  
**Status:** Planning  
**Priority:** High  
**Scope:** Header layout alignment + Table of Contents sidebar optimization

---

## Context & Problems

From visual inspection (screenshot):

### Problem 1: Header Misalignment
- Header navbar appears offset/not aligned properly
- Logo and title don't align with main content width
- Navbar inner wrapper may have incorrect max-width constraint
- Horizontal padding inconsistent with content area

### Problem 2: Right Sidebar (Table of Contents) UI/UX Issues
- TOC styling appears basic/not integrated with design system
- TOC positioning may cause horizontal scroll issues
- TOC not properly responsive on mobile
- TOC styling doesn't match new Ionic-style theme
- No proper sticky/fixed positioning
- Text contrast or readability issues

---

## Root Causes (Analysis)

### Header Issues
1. `.navbar__inner` has `max-width: 100%` but may not align with content grid
2. Navbar padding may not match article padding
3. Docusaurus layout grid not properly constrained
4. Logo spacing issues

### TOC Issues
1. `.table-of-contents` styling too basic
2. No sticky positioning for better UX
3. Not using new color variables
4. No custom scrollbar styling
5. Mobile view: TOC might be hidden or overflow issues
6. Font sizing doesn't match design hierarchy

---

## Solution Design

### 1. Header Alignment Fix
**File:** `src/css/custom.css`, `docusaurus.config.js`

**Steps:**
1. Constrain navbar to content max-width (1200px)
2. Align navbar padding with article padding
3. Use flexbox properly for navbar items distribution
4. Ensure navbar inner uses same width constraints as content

**Implementation approach:**
```css
/* Create navbar-content wrapper */
.navbar__inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--spacing-sm) var(--spacing-md);
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Container for consistent width across site */
.navbar-container {
  width: 100%;
  display: flex;
  justify-content: center;
}
```

**Expected result:**
- Navbar aligns perfectly with content area
- Logo and title align with article
- All navbar items aligned horizontally properly

---

### 2. Table of Contents (Right Sidebar) Enhancement
**File:** `src/css/custom.css`

**Current issues to fix:**
1. **Styling** - Apply new design system colors
2. **Positioning** - Add sticky positioning for scroll
3. **Typography** - Match typography hierarchy
4. **Responsive** - Hide on mobile (< 1024px)
5. **Scrolling** - Custom scrollbar styling
6. **Spacing** - Better padding/margins
7. **Links** - Proper active state styling

**Implementation approach:**

#### A. Enhanced TOC Styling
```css
.table-of-contents {
  /* Positioning */
  position: sticky;
  top: 100px; /* Below navbar */
  max-height: calc(100vh - 120px);
  overflow-y: auto;
  
  /* Styling */
  background-color: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: var(--spacing-md);
  
  /* Typography */
  font-size: 0.875rem;
  line-height: 1.6;
  
  /* Responsive */
  @media (max-width: 1024px) {
    display: none;
  }
}
```

#### B. TOC Links Enhancement
```css
.table-of-contents li {
  margin-bottom: var(--spacing-xs);
  padding-left: var(--spacing-sm);
  transition: all 0.2s ease;
}

.table-of-contents a {
  color: var(--color-text-secondary);
  text-decoration: none;
  display: block;
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: 4px;
  transition: all 0.2s ease;
}

.table-of-contents a:hover {
  color: var(--color-primary);
  background-color: var(--color-bg-muted);
  padding-left: var(--spacing-md);
}

.table-of-contents a.active {
  color: var(--color-primary);
  font-weight: var(--fw-semibold);
  background-color: var(--ifm-color-primary-lightest);
  border-left: 3px solid var(--color-primary);
  padding-left: calc(var(--spacing-sm) - 3px);
}
```

#### C. Custom Scrollbar Styling
```css
.table-of-contents::-webkit-scrollbar {
  width: 6px;
}

.table-of-contents::-webkit-scrollbar-track {
  background: var(--color-bg-muted);
  border-radius: 3px;
}

.table-of-contents::-webkit-scrollbar-thumb {
  background: var(--color-border);
  border-radius: 3px;
}

.table-of-contents::-webkit-scrollbar-thumb:hover {
  background: var(--color-primary);
}

/* Firefox */
.table-of-contents {
  scrollbar-color: var(--color-primary) var(--color-bg-muted);
  scrollbar-width: thin;
}
```

#### D. Dark Mode TOC
```css
html[data-theme='dark'] .table-of-contents {
  background-color: #1f1f1f;
  border-color: #2d2d2d;
}

html[data-theme='dark'] .table-of-contents a {
  color: #b0b0b0;
}

html[data-theme='dark'] .table-of-contents a:hover {
  color: #3399ff;
  background-color: rgba(51, 153, 255, 0.1);
}
```

---

## Files to Modify

```
src/css/custom.css        # Main CSS updates
                          # - Navbar inner max-width constraint
                          # - TOC sticky positioning & styling
                          # - TOC scrollbar customization
                          # - TOC active states
                          # - Dark mode TOC
                          # - Responsive TOC (hide on mobile)

docusaurus.config.js      # May need adjustments for layout
                          # - Verify max-width settings
                          # - Check container constraints
```

---

## Implementation Strategy

### Phase 1: Header Alignment (Quick Win)
1. Fix `.navbar__inner` width constraints
2. Align navbar padding with content padding
3. Verify navbar items spacing
4. Test on desktop & mobile

### Phase 2: TOC Enhancement (UX Improvement)
1. Add sticky positioning
2. Enhance styling with design variables
3. Add proper hover/active states
4. Custom scrollbar styling
5. Dark mode support
6. Responsive hiding (mobile)

### Phase 3: Testing & Polish
1. Visual regression testing
2. Cross-browser testing (scroll behavior)
3. Mobile responsive verification
4. Dark mode verification
5. Accessibility check (TOC navigation)

---

## Acceptance Criteria

✅ Header navbar fully aligned with content area  
✅ Navbar items properly spaced and aligned  
✅ TOC sticky positioned when scrolling  
✅ TOC styling matches new design system  
✅ TOC hidden on mobile (< 1024px)  
✅ TOC scrollbar styled & smooth  
✅ Active section highlighted in TOC  
✅ Hover states smooth & obvious  
✅ Dark mode TOC looks polished  
✅ No horizontal scroll issues  
✅ WCAG AA color contrast maintained  
✅ Touch targets >= 44px on mobile  

---

## CSS Variables to Use

```css
/* Already defined */
--color-primary, --color-primary-light
--color-text, --color-text-secondary
--color-bg, --color-bg-alt, --color-bg-muted
--color-border
--content-max-width: 1200px
--spacing-xs, --spacing-sm, --spacing-md, --spacing-lg
--fw-semibold
```

---

## Design Specifications

### Header/Navbar
- **Max-width:** 1200px (sync with content)
- **Padding:** var(--spacing-md) (consistent)
- **Height:** Auto (flexible)
- **Alignment:** Flex, space-between

### Table of Contents
- **Position:** Sticky, top 100px
- **Max-height:** calc(100vh - 120px)
- **Width:** Auto (~250px natural)
- **Font-size:** 0.875rem (14px)
- **Line-height:** 1.6
- **Border:** 1px solid --color-border
- **Border-radius:** 8px
- **Padding:** var(--spacing-md)
- **Responsive:** Hidden < 1024px

### TOC Links
- **Padding:** var(--spacing-xs) var(--spacing-sm)
- **Border-radius:** 4px
- **Hover:** Color change + bg change + indent right
- **Active:** Left border (3px), bold text, bg highlight

---

## Notes

1. **Docusaurus Grid Layout**
   - Verify main content wrapper structure
   - Ensure navbar doesn't conflict with grid
   - TOC may be in `aside` or separate container

2. **Sticky Positioning**
   - Browser support: All modern browsers
   - Top value should account for navbar height (~60px + gap)

3. **Scrollbar Styling**
   - Webkit (Chrome, Safari, Edge)
   - Firefox (scrollbar-color, scrollbar-width)
   - Falls back gracefully

4. **Responsive Behavior**
   - Desktop (1024px+): TOC visible
   - Tablet (768px - 1024px): TOC hidden
   - Mobile (< 768px): TOC hidden

5. **Performance**
   - Sticky positioning is performant
   - No scroll event listeners needed
   - Custom scrollbar CSS has no perf impact

---

## Questions to Clarify

1. What's the exact navbar height? (appears ~50-60px)
2. Should TOC be hidden on tablet too? (currently < 1024px)
3. Any preferences for TOC width?
4. Should TOC show current section indicator?
5. Smooth scroll behavior desired?

---

## Estimated Effort

- **Phase 1 (Header):** 30 minutes
- **Phase 2 (TOC):** 45 minutes
- **Phase 3 (Testing):** 30 minutes
- **Total:** ~2 hours

---

**Next Step:** Proceed with implementation or request clarification
