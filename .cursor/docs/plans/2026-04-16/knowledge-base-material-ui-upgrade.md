# Knowledge Base UI Upgrade - Material UI Integration

## Overview
Upgrade Knowledge Base documentation UI from vanilla Docusaurus to Material UI (MUI) design system, matching the professional, modern aesthetic of [docusaurus-material-ui-template](https://github.com/namnguyenthanhwork/docusaurus-material-ui-template).

## Current State
- Docusaurus v3 with classic theme
- Prism highlighting (github/dracula themes)
- Basic vanilla CSS styling
- No component library
- Simple navbar/footer

## Target State
- Modern Material UI design
- Enhanced visual hierarchy
- Professional typography & spacing
- Consistent component library
- Dark/Light mode with proper MUI theming
- Improved search experience (local search with Vietnamese support)
- Blog plugin ready (for future use)

## Minimal Plan

### Phase 1: Dependencies & Configuration
- Add MUI packages: `@mui/material`, `@mui/icons-material`, `@emotion/react`, `@emotion/styled`
- Add styling: `docusaurus-plugin-sass`, `@fontsource/roboto`
- Add search: `@easyops-cn/docusaurus-search-local`
- Update `package.json` with dependencies
- Update `docusaurus.config.js`:
  - Switch theme from `prismThemes.github/dracula` to `prismThemes.oneDark`
  - Add SASS support via plugin
  - Add local search plugin with Vietnamese language support
  - Prepare blog plugin (disabled by default)
- Create `.cursor/docs/notes/2026-04-16/mui-setup.md` to track setup

### Phase 2: Theme & Styling Structure
- Create `src/scss/sources.scss` - Main SCSS entry point
- Create MUI theme customization:
  - `src/theme/colors.scss` - Color palette (primary, secondary, success, error, warning, info)
  - `src/theme/typography.scss` - Font sizing, weights (Roboto family)
  - `src/theme/spacing.scss` - Spacing scale (8px base)
- Refactor `src/css/custom.css` to SCSS:
  - Move to `src/css/custom.scss`
  - Import MUI theme variables
  - Maintain existing customizations
- Create `src/components/` structure (prepare for Phase 3)

### Phase 3: Component Customization via Swizzle
- Swizzle key Docusaurus components:
  - `Navbar` - MUI AppBar + Drawer (mobile)
  - `Footer` - MUI Container + Grid layout
  - `NavbarItem` - MUI MenuItem/Button styling
  - `DocCard` - MUI Card component
- Create custom components in `src/theme/components/`
- Ensure color mode (light/dark) integration with MUI

### Phase 4: Search & Enhancement Plugins
- Configure `@easyops-cn/docusaurus-search-local`:
  - Enable local indexing (no external service)
  - Vietnamese language support
  - Keyboard shortcut (`Ctrl+K` / `Cmd+K`)
  - Limit results to 8 items
  - Highlight search terms
- Prepare blog plugin structure (disabled initially)
- Add ideal-image plugin for image optimization

### Phase 5: Testing & Validation
- Local dev test: `npm start`
- Check all pages render correctly
- Verify dark/light mode toggle
- Test search functionality
- Validate responsive design on mobile
- Check navbar/footer styling

### Phase 6: Deployment & Branch
- Create `.cursor/docs/plans/2026-04-16/deployment-config.md` for env vars
- Checkout to new branch: `feature/material-ui-upgrade`
- Commit all changes with conventional commits
- Push to remote with `git push -u origin feature/material-ui-upgrade`
- Create PR for review

## Key Decisions
- **Swizzle Strategy**: Only swizzle essential components (Navbar, Footer, DocCard) to minimize maintenance overhead
- **SCSS over CSS**: Better theme management and variable reuse
- **Local Search**: No external API dependency, supports Vietnamese text
- **MUI v6**: Latest stable version (as per template)
- **Blog Plugin**: Keep disabled initially, enable later if needed
- **Backwards Compatibility**: Preserve existing markdown structure and URLs

## Success Criteria
- All pages render without errors
- Navigation works smoothly
- Search is functional and fast
- Dark/light mode toggle works
- Mobile responsive (tested on <768px)
- Build completes without warnings
- PR approved and ready to merge

## Potential Risks & Mitigations
| Risk | Mitigation |
|------|-----------|
| Component overrides break on Docusaurus updates | Use minimal swizzle, pin versions |
| SCSS compilation issues | Test build locally first |
| Search indexing slow | Use `hashed: true` to cache index |
| Color mode flash on load | Add script to detect user preference early |
| MUI theme conflicts with Docusaurus defaults | Create isolated theme file, test thoroughly |

## Estimated Scope
- **Time**: 2-3 hours total
- **Files to modify**: ~8 files
- **Files to create**: ~12 new files (config, themes, components)
- **Dependencies**: ~6 new packages
- **Breaking changes**: None (backward compatible)

## Notes
- Reference: [docusaurus-material-ui-template GitHub](https://github.com/namnguyenthanhwork/docusaurus-material-ui-template)
- Current template uses MUI v6.3.1 and Docusaurus v3.7.0
- Roboto font included via `@fontsource/roboto`
- oneDark theme recommended for professional look
