# Web Deployment Setup - Complete Guide

## Overview

Your team learning repository now has:
- ✅ **Docusaurus** - Static site generator for documentation
- ✅ **GitHub Actions** - Automated CI/CD pipeline
- ✅ **Vercel** - Free hosting and deployment platform
- ✅ **PR-based workflow** - Review required before publishing

## What Gets Deployed

When you push to `main` branch:
1. GitHub Actions automatically builds the documentation
2. Tests verify everything works
3. **Requires PR approval** to merge
4. After merge, deploys to Vercel instantly
5. Available at: `https://your-domain.vercel.app`

## Setup Checklist

### Phase 1: Immediate Actions (10 mins)

- [ ] Create Vercel account at https://vercel.com (sign in with GitHub)
- [ ] Create GitHub account if you don't have one
- [ ] Have repository admin access

### Phase 2: Vercel Configuration (5 mins)

1. **Import Repository**
   - Go to vercel.com → New Project
   - Select your GitHub repository
   - Framework: Docusaurus-2
   - Root Directory: `docs-website`
   - Click Deploy

2. **Get Credentials**
   - Go to Vercel Account → Settings → Tokens
   - Create token: "GitHub Actions"
   - Save `VERCEL_TOKEN`
   - Also note your `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`

### Phase 3: GitHub Secrets (5 mins)

1. Go to GitHub → Repository Settings → Secrets and variables → Actions
2. Create 3 new secrets:
   - `VERCEL_TOKEN` = [your token from Vercel]
   - `VERCEL_ORG_ID` = [your org ID]
   - `VERCEL_PROJECT_ID` = [your project ID]

### Phase 4: Branch Protection (5 mins)

1. GitHub → Settings → Branches
2. Add Branch protection rule for `main`:
   - Require pull request reviews (1+ approval)
   - Require status checks to pass
   - Select "build" and "test" checks

## How It Works

### Standard Workflow

```
User creates PR
    ↓
GitHub Actions builds & tests
    ↓
Team reviews code
    ↓
Approval required ✓
    ↓
Merge to main
    ↓
GitHub Actions deploys
    ↓
Site updates automatically ✅
```

### Deployment Process

```
1. Push to main branch
   └─ GitHub Actions trigger

2. Build Documentation
   └─ npm run build
   └─ Generates static HTML

3. Run Tests
   └─ Verify build succeeded

4. Deploy to Vercel
   └─ Upload build files
   └─ Update live site

5. Notification
   └─ Comment on PR with live link
```

## Files Created

### Documentation Files
- `docs-website/` - Complete Docusaurus project
  - `package.json` - Dependencies
  - `docusaurus.config.js` - Main configuration
  - `sidebars.js` - Navigation structure
  - `docs/` - Documentation files

### Configuration Files
- `.github/workflows/deploy-docs.yml` - GitHub Actions workflow
- `vercel.json` - Vercel configuration
- `.cursor/docs/DEPLOYMENT_GUIDE.md` - Detailed deployment instructions

### Content
- `learning-materials/articles/zkp-fundamentals/` - Example ZKP reference (600+ lines)

## Local Development

### First Time Setup

```bash
cd docs-website
npm install
npm start
```

Visit http://localhost:3000 to see your site locally.

### Making Changes

1. Edit markdown files in `learning-materials/`, `slides/`, or `resources/`
2. Changes appear live in browser (auto-reload)
3. Test build: `npm run build`
4. Commit and push when ready

## Publishing Workflow

### Step-by-Step

```bash
# 1. Create branch for your work
git checkout -b feature/add-new-topic

# 2. Add content (create files in learning-materials/, slides/, etc)
# 3. Test locally
npm run build

# 4. Commit changes
git add .
git commit -m "Add: New topic description"

# 5. Push to GitHub
git push origin feature/add-new-topic

# 6. Create Pull Request on GitHub
# - Go to github.com/thuan2172001/zkp-documents
# - Click "Compare & pull request"
# - Fill in description
# - Assign reviewers

# 7. Wait for CI/CD to pass ✓
# - GitHub Actions runs tests
# - Build status shown in PR

# 8. Get approval
# - Team members review
# - Request changes or approve
# - Need ≥1 approval

# 9. Merge to main
# - Click "Merge pull request"
# - GitHub Actions auto-deploys

# 10. Live! 🎉
# - Site updates at your-domain.vercel.app
```

## Example Content

### Adding an Article

```bash
# Create folder
mkdir -p learning-materials/articles/my-topic

# Create README.md
cat > learning-materials/articles/my-topic/README.md << 'EOF'
# My Topic Title

**Author:** Your Name  
**Date:** 2026-04-15  
**Level:** Beginner  

## Content

Your content here...
EOF

# Create PR and merge
```

### File Structure Example

```
learning-materials/articles/my-topic/
├── README.md              # Main content
├── section-1.md          # Optional subsections
├── section-2.md
└── attachments/
    ├── diagram.png
    └── reference.pdf
```

## Important Notes

### Environment Variables

- Update `docusaurus.config.js` → `url` with your domain
- When deployed to Vercel, this becomes your site URL
- Example: `https://team-learning.vercel.app`

### Naming Conventions

- Files: `snake_case` (e.g., `learning_guide.md`)
- Folders: `dash-case` (e.g., `my-topic-name/`)

### Branch Protection Rules

These are now enforced:
- ✓ All PRs require review
- ✓ Must pass CI/CD checks
- ✓ 1+ approval required before merge
- ✓ Auto-deploy happens after merge

## Troubleshooting

### Build Fails

1. Check GitHub Actions logs
2. Run `npm run build` locally to debug
3. Common issues:
   - Markdown syntax errors → Fix and commit
   - Missing dependencies → Run `npm install`
   - File path issues → Check relative paths

### Site Not Updating

1. Hard refresh browser (Cmd+Shift+R / Ctrl+Shift+F5)
2. Check Vercel dashboard for deployment status
3. Wait 30 seconds for Vercel to process

### CI/CD Not Running

1. Verify workflow file exists: `.github/workflows/deploy-docs.yml`
2. Check branch protection rules
3. Ensure secrets are configured

## Next Steps

1. **Complete Setup**
   - [ ] Vercel project created
   - [ ] GitHub secrets configured
   - [ ] Branch protection enabled

2. **Test Deployment**
   - [ ] Make small test change
   - [ ] Create PR and verify CI/CD runs
   - [ ] Get approval and merge
   - [ ] Verify site updates

3. **Start Adding Content**
   - [ ] Create articles in `learning-materials/articles/`
   - [ ] Add terminology in `learning-materials/terms/`
   - [ ] Upload slides to `slides/presentations/`
   - [ ] Share site URL with team

## Live Site URL

After deployment to Vercel, your site will be at:

```
https://your-project.vercel.app
```

**Update this in:**
1. `docusaurus.config.js` → `url` field
2. GitHub README
3. Team communications

## Additional Resources

- [Docusaurus Docs](https://docusaurus.io)
- [Vercel Docs](https://vercel.com/docs)
- [GitHub Actions Docs](https://docs.github.com/en/actions)
- `.cursor/docs/DEPLOYMENT_GUIDE.md` - Detailed guide
- `.cursor/docs/TEMPLATE_GUIDE.md` - Content guidelines

## Support

For issues:
1. Check GitHub Actions workflow logs
2. Review Vercel deployment dashboard
3. Read DEPLOYMENT_GUIDE.md for detailed steps
4. Consult documentation links above

---

**Your documentation site is now ready for team collaboration with automatic deployment! 🚀**

**What's Next:**
1. ✅ Complete setup steps above
2. ✅ Test with first PR
3. ✅ Invite team to start adding content
4. ✅ Share the live link
